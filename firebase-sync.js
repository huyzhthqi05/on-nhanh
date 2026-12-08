import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, onSnapshot, setDoc, writeBatch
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
    watch: (uid, callback, error) => onSnapshot(attempts(uid), {includeMetadataChanges:true}, snapshot => {
      callback(snapshot.docs.map(item => item.data()), snapshot.metadata);
    }, error),
    save: (uid, attempt) => setDoc(doc(attempts(uid), crypto.randomUUID()), attempt),
    importProgress(uid, records) {
      const batch = writeBatch(db);
      for (const record of records) batch.set(doc(attempts(uid), 'import-'+record.examKey), record);
      return batch.commit();
    }
  };
}
