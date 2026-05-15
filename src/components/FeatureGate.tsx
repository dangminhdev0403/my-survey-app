import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Sparkles, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { PackageType } from '../types';
import UpgradeModal from './UpgradeModal';

interface FeatureGateProps {
  children: React.ReactNode;
  requiredPackage?: PackageType | PackageType[];
  featureName?: string;
  fallback?: 'lock' | 'blur' | 'hide';
  className?: string;
}

export default function FeatureGate({ 
  children, 
  requiredPackage = 'BASIC_VIP', 
  featureName = 'Tính năng này',
  fallback = 'lock',
  className = ''
}: FeatureGateProps) {
  const { profile } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  // Define package hierarchy
  const packageWeights = {
    'FREE': 0,
    'BASIC_VIP': 1,
    'PRACTICE_VIP': 2,
    'ADVANCED_VIP': 3
  };

  const userPackageWeight = profile?.packageType ? packageWeights[profile.packageType] : 0;
  
  let hasAccess = false;
  
  // Calculate raw access based on package level
  if (Array.isArray(requiredPackage)) {
    hasAccess = requiredPackage.includes(profile?.packageType || 'FREE');
  } else {
    hasAccess = userPackageWeight >= packageWeights[requiredPackage];
  }

  // Force access based on package status/premium status
  const isPremiumActive = profile?.packageStatus === 'ACTIVE' || profile?.premiumStatus === 'active';
  
  // If the required package is not FREE, user MUST have active premium status
  if (requiredPackage !== 'FREE' && !isPremiumActive) {
    // Exception: if it's an array and FREE is in there, maybe they have access as FREE?
    // But usually requiredPackage is a minimum level.
    if (!Array.isArray(requiredPackage) || !requiredPackage.includes('FREE')) {
       hasAccess = false;
    }
  }

  // Debug log for troubleshooting access issues
  // console.log(`[FeatureGate] Access for ${featureName}: ${hasAccess}. Type: ${profile?.packageType}. Status: ${isPremiumActive}`);

  if (hasAccess) return <>{children}</>;

  if (fallback === 'hide') return null;

  return (
    <div className={`relative group/gate ${className}`}>
      {/* Visual Fallback */}
      <div className={fallback === 'blur' ? 'blur-[8px] pointer-events-none opacity-60' : 'pointer-events-none'}>
        {children}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0F1E]/40 to-[#0A0F1E]/90 opacity-0 group-hover/gate:opacity-100 transition-opacity duration-500 rounded-[inherit]" />
        
        <motion.div 
          initial={{ y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl max-w-sm"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/20">
            <Lock className="w-7 h-7 text-white" />
          </div>
          
          <h4 className="text-xl font-display font-black text-white mb-2 tracking-tight">Khu vực Giới hạn</h4>
          <p className="text-slate-300 text-xs font-medium leading-relaxed mb-8">
            Nâng cấp lên gói <span className="text-blue-400 font-bold">{Array.isArray(requiredPackage) ? requiredPackage[0] : requiredPackage}</span> để mở khóa {featureName.toLowerCase()}.
          </p>
          
          <button 
            onClick={() => setModalOpen(true)}
            className="w-full py-4 bg-white text-[#0A0F1E] rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-blue-500 hover:text-white transition-all shadow-xl active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Nâng cấp VIP ngay
          </button>
        </motion.div>
      </div>

      <UpgradeModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        targetPlan={Array.isArray(requiredPackage) ? requiredPackage[0] : requiredPackage}
      />
    </div>
  );
}
