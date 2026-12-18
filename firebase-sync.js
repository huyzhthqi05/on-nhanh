import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut,
  EmailAuthProvider, reauthenticateWithCredential, updatePassword, sendEmailVerification, reload
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, onSnapshot, setDoc, writeBatch, getDocsFromServer, getCountFromServer, getDocFromServer, runTransaction, query, orderBy, documentId, startAfter, limit, serverTimestamp, deleteDoc, updateDoc, deleteField
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

export function connect(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = initializeFirestore(app, {
    localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()})
  });
  const attempts = uid => collection(db, 'users', uid, 'attempts');
  const posts = collection(db, 'forumPosts');
  const forumAdmin=doc(db, 'forumModeration', 'admin');
  const forumDay = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'});
  const dailyPostLimit = 5;
  const comments = postId => collection(db, 'forumPosts', postId, 'comments');
  const watchMessages = (ref, size, callback, error, includeMetadataChanges=false) =>
    onSnapshot(query(ref,orderBy('createdAt','desc'),limit(size)), {includeMetadataChanges}, snapshot=>{
      callback(snapshot.docs.map(entry=>({...entry.data(),id:entry.id})),snapshot.metadata);
    },error);
  const publish = (ref, entry) => setDoc(doc(ref),{...entry,createdAt:serverTimestamp()});
  return {
    watchForumAdmin: (callback,error) =>
      onSnapshot(forumAdmin,snapshot=>callback(snapshot.data()?.uid ?? null),error),
    publishForumAdmin: uid => setDoc(forumAdmin,{uid}),
    watchForumPosts(callback,error) {
      let recent=[];
      let pinned=[];
      function emit() {
        const entries=new Map([...pinned,...recent].map(post=>[post.id,post]));
        callback([...entries.values()].sort((a,b)=>
          (b.pinnedAt?.toMillis() ?? 0)-(a.pinnedAt?.toMillis() ?? 0) ||
          (b.createdAt?.toMillis() ?? 0)-(a.createdAt?.toMillis() ?? 0)));
      }
      const stopRecent=watchMessages(posts,50,items=>{recent=items;emit();},error);
      const stopPinned=onSnapshot(query(posts,orderBy('pinnedAt','desc'),limit(50)),snapshot=>{
        pinned=snapshot.docs.map(entry=>({...entry.data(),id:entry.id}));
        emit();
      },error);
      return ()=>{stopRecent();stopPinned();};
    },
    setForumPostPinned: (postId,pinned) =>
      updateDoc(doc(posts,postId),{pinnedAt:pinned?serverTimestamp():deleteField()}),
    watchForumComments: (postId,callback,error) => watchMessages(comments(postId),100,callback,error,true),
    async readForumCommentCount(postId) {
      const ordered=query(comments(postId),orderBy(documentId()),limit(100));
      let pageQuery=ordered;
      let total=0;
      while (true) {
        const aggregate=await getCountFromServer(pageQuery);
        if (aggregate.data().count<100) return total+aggregate.data().count;

        // The forum rules cap reads at 100 comments per query.
        const page=await getDocsFromServer(pageQuery);
        total+=page.size;
        if (page.size<100) return total;
        pageQuery=query(ordered,startAfter(page.docs.at(-1)));
      }
    },
    deleteForumPost: postId => deleteDoc(doc(posts,postId)),
    sendForumVerification(uid) {
      const user=auth.currentUser;
      if (!user || user.uid!==uid) throw new Error('The signed-in account changed.');
      return sendEmailVerification(user);
    },
    async checkForumVerification(uid) {
      const user=auth.currentUser;
      if (!user || user.uid!==uid) throw new Error('The signed-in account changed.');
      await reload(user);
      if (!user.emailVerified || auth.currentUser?.uid!==uid) return false;
      await user.getIdToken(true);
      return true;
    },
    createForumPost(entry) {
      const postRef = doc(posts);
      const quotaRef = doc(db, 'forumPostQuotas', entry.uid);
      return runTransaction(db, async transaction => {
        const snapshot = await transaction.get(quotaRef);
        const quota = snapshot.data();
        const sameDay = quota && forumDay.format(quota.lastPostAt.toDate()) === forumDay.format(new Date());
        const used = sameDay ? quota.count : 0;
        if (used >= dailyPostLimit) {
          throw Object.assign(new Error('Daily forum post limit reached'),{code:'forum/daily-limit'});
        }
        transaction.set(postRef,{...entry,createdAt:serverTimestamp()});
        transaction.set(quotaRef,{count:used+1,lastPostAt:serverTimestamp(),postId:postRef.id});
        return dailyPostLimit-used-1;
      });
    },
    createForumComment: (postId,entry) => publish(comments(postId),entry),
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
    saveProfile(uid, profile, alias, initialScores) {
      const profileRef = doc(db, 'users', uid);
      const rankingRef = doc(db, 'leaderboards', uid);
      return runTransaction(db, async transaction => {
        const ranking = await transaction.get(rankingRef);
        transaction.set(profileRef, profile);
        if (ranking.exists()) transaction.update(rankingRef, {alias});
        else transaction.set(rankingRef, {completed:0, perfect:0, ...initialScores, alias});
      });
    },
    async readLeaderboard() {
      const snapshot = await getDocsFromServer(collection(db, 'leaderboards'));
      return snapshot.docs.map(entry => ({...entry.data(), uid:entry.id}));
    },
    async readActiveRanking(week) {
      const snapshot=await getDocsFromServer(collection(db, 'leaderboardActivity', week, 'entries'));
      return snapshot.docs.map(entry=>({uid:entry.id,activeMs:entry.data().activeMs}));
    },
    addActiveTime(uid, week, start, end) {
      const ref=doc(db, 'leaderboardActivity', week, 'entries', uid);
      return runTransaction(db, async transaction=>{
        const snapshot=await transaction.get(ref);
        const previous=snapshot.data();
        // Count only the part of this interval that has not already been credited.
        const additional=end-Math.max(start,previous?.through ?? 0);
        if (additional<=0) return;
        transaction.set(ref,{activeMs:(previous?.activeMs ?? 0)+additional,through:end});
      });
    },
    async readWeeklyRanking(week) {
      const snapshot = await getDocsFromServer(collection(db, 'leaderboardWeeks', week, 'entries'));
      return snapshot.docs.map(entry => ({...entry.data(),uid:entry.id}));
    },
    saveWeeklyRanking(uid, week, scores) {
      const ref=doc(db, 'leaderboardWeeks', week, 'entries', uid);
      return runTransaction(db, async transaction => {
        const current=await transaction.get(ref);
        if (!current.exists() || current.data().revision<=scores.revision) transaction.set(ref,scores);
      });
    },
    async readAttempts(uid) {
      const snapshot = await getDocsFromServer(attempts(uid));
      return snapshot.docs.map(entry => entry.data());
    },
    async readRanking(uid) {
      const snapshot = await getDocFromServer(doc(db, 'leaderboards', uid));
      return snapshot.exists() ? snapshot.data() : null;
    },
    updateRanking(uid, scores) {
      const ref = doc(db, 'leaderboards', uid);
      return runTransaction(db, async transaction => {
        const snapshot = await transaction.get(ref);
        if (!snapshot.exists()) throw new Error('Missing leaderboard entry');
        const current = snapshot.data();
        // Attempts are added over time. An older read must not overwrite newer totals.
        transaction.update(ref, {
          completed: Math.max(current.completed, scores.completed),
          perfect: Math.max(current.perfect, scores.perfect)
        });
      });
    },
    save: (uid, attempt) => setDoc(doc(attempts(uid), crypto.randomUUID()), attempt),
    importProgress(uid, records) {
      const batch = writeBatch(db);
      for (const record of records) batch.set(doc(attempts(uid), 'import-'+record.examKey), record);
      return batch.commit();
    }
  };
}
