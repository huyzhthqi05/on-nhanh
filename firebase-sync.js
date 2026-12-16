import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut,
  EmailAuthProvider, reauthenticateWithCredential, updatePassword
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, onSnapshot, setDoc, writeBatch, getDocs, getDocsFromServer, deleteDoc, getDocFromServer, updateDoc
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

export function connect(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = initializeFirestore(app, {
    localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()})
  });
  const attempts = uid => collection(db, 'users', uid, 'attempts');
  return {
    session: callback => onAuthStateChanged(auth, callback),
    login: (email, password) => signInWithEmailAndPassword(auth, email, password),
    logout: () => signOut(auth),
    async changePassword(uid, currentPassword, newPassword) {
      const user = auth.currentUser;
      if (!user?.email || user.uid !== uid) {
        throw Object.assign(new Error('The signed-in account changed.'), {code:'auth/user-mismatch'});
      }
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      if (auth.currentUser?.uid !== uid) {
        throw Object.assign(new Error('The signed-in account changed.'), {code:'auth/user-mismatch'});
      }
      await updatePassword(user, newPassword);
    },
    watch: (uid, callback, error) => onSnapshot(attempts(uid), {includeMetadataChanges:true}, snapshot => {
      callback(snapshot.docs.map(item => item.data()), snapshot.metadata);
    }, error),
    async readProfile(uid) {
      const snapshot = await getDocFromServer(doc(db, 'users', uid));
      return snapshot.exists() ? snapshot.data() : null;
    },
    saveProfile: (uid, profile) => setDoc(doc(db, 'users', uid), profile),
    async readLeaderboard() {
      const snapshot = await getDocs(collection(db, 'leaderboards'));
      return snapshot.docs.map(entry => ({...entry.data(), uid:entry.id}));
    },
    async readAttempts(uid) {
      const snapshot = await getDocsFromServer(attempts(uid));
      return snapshot.docs.map(entry => entry.data());
    },
    async readRanking(uid) {
      const snapshot = await getDocFromServer(doc(db, 'leaderboards', uid));
      return snapshot.exists() ? snapshot.data() : null;
    },
    updateRanking: (uid, fields) => updateDoc(doc(db, 'leaderboards', uid), fields),
    publishRanking: (uid, entry) => setDoc(doc(db, 'leaderboards', uid), entry),
    leaveRanking: uid => deleteDoc(doc(db, 'leaderboards', uid)),
    save: (uid, attempt) => setDoc(doc(attempts(uid), crypto.randomUUID()), attempt),
    importProgress(uid, records) {
      const batch = writeBatch(db);
      for (const record of records) batch.set(doc(attempts(uid), 'import-'+record.examKey), record);
      return batch.commit();
    }
  };
}
