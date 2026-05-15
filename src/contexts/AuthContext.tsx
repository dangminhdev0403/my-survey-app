import React, { useState, useEffect } from 'react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getUserProfilePatch } from '../data/localData';
import { UserProfile } from '../types';

const AuthContext = React.createContext<{
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  refreshProfile: () => Promise<void>;
}>({ 
  user: null, 
  profile: null, 
  loading: true, 
  setProfile: () => {},
  refreshProfile: async () => {} 
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Track if we've recently performed an upgrade to prevent accidental downgrades from stale snapshots
  const lastUpgradeTimestamp = React.useRef<number>(0);

  const refreshProfile = async () => {
    if (!user) return;
    const patch = getUserProfilePatch(user.uid);
    if (!patch) return;
    setProfile(prev => prev ? ({ ...prev, ...patch }) : null);
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (u) => {
      console.log('[AuthContext] Auth state changed:', u?.email);
      setUser(u);

      if (u) {
        const patch = getUserProfilePatch(u.uid);
        if (patch) {
          setProfile(prev => (prev ? { ...prev, ...patch } as UserProfile : patch as UserProfile));
        }
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
    };
  }, []);

  // Expose a way to notify the context that an upgrade just happened
  useEffect(() => {
    if (profile?.packageType && profile.packageType !== 'FREE') {
       // Check if this was a change from FREE to something else
       // We don't have previous profile here easily without a ref, 
       // but we can let the UpgradeModal manually set the timestamp
    }
  }, [profile?.packageType]);

  const handleSetProfile: React.Dispatch<React.SetStateAction<UserProfile | null>> = (value) => {
    if (typeof value === 'function') {
      setProfile(prev => {
        const newVal = value(prev);
        if (newVal?.packageType !== 'FREE' && prev?.packageType === 'FREE') {
          console.log("[AuthContext] Leveling up to VIP detected in manual update");
          lastUpgradeTimestamp.current = Date.now();
        }
        return newVal;
      });
    } else {
      if (value?.packageType !== 'FREE' && profile?.packageType === 'FREE') {
        console.log("[AuthContext] Leveling up to VIP detected in manual update");
        lastUpgradeTimestamp.current = Date.now();
      }
      setProfile(value);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, setProfile: handleSetProfile, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => React.useContext(AuthContext);
