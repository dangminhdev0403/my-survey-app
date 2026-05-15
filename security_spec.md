# Security Specification - DGNL Master

## 1. Data Invariants
- A User document can only be created or modified by the owner (UID match).
- A Transaction can only be created by the authenticated user (userId match).
- Users cannot grant themselves `isAdmin` status.
- Once a transaction is marked `success` or `COMPLETED`, it should ideally be immutable or only modifiable by admins.

## 2. The "Dirty Dozen" Payloads (Attacks)
1. **Identity Spoofing (User)**: Attempt to update `/users/attackerUID` with `isAdmin: true`.
2. **Identity Spoofing (Target)**: Attempt to update `/users/victimUID` as Attacker.
3. **Price Manipulation**: Create a `Transaction` with `amount: "0"` for a `BASIC_VIP` package.
4. **State Shortcutting**: Update own User document to `packageType: "ADVANCED_VIP"` without a valid transaction check (Note: Since we use client-side activation for "1-click", we must at least ensure the fields are correct).
5. **Ghost Fields**: Update User with `unauthorizedField: "hacker"`.
6. **Resource Poisoning**: Create a Transaction with a 1MB string in the `notes` field.
7. **Identity Poisoning (ID)**: Attempt to create a user with a document ID that is a very long string.
8. **PII Leak**: Attempt to list all users as a regular authenticated user.
9. **Relational Sync Failure**: Attempt to update `packageType` to `ADVANCED_VIP` while keeping `premiumStatus` as `none`.
10. **Admin Escalation**: Victim tries to set `isAdmin: true` during profile update.
11. **Transaction Hijacking**: User A tries to create a transaction for User B.
12. **Stale Data Replay**: Update `packageType` without updating `activatedAt`.

## 3. Test Runner (Conceptual) - firestore.rules.test.ts
```typescript
// Conceptual tests
it('should deny users from setting isAdmin to true', async () => {
  const db = getAuthedFirestore({ uid: 'user1' });
  await assertFails(updateDoc(doc(db, 'users', 'user1'), { isAdmin: true }));
});

it('should deny users from updating other profiles', async () => {
  const db = getAuthedFirestore({ uid: 'user1' });
  await assertFails(updateDoc(doc(db, 'users', 'user2'), { name: 'New Name' }));
});

it('should deny creating transaction for another user', async () => {
  const db = getAuthedFirestore({ uid: 'user1' });
  await assertFails(addDoc(collection(db, 'transactions'), { userId: 'user2', amount: '349.000' }));
});
```
