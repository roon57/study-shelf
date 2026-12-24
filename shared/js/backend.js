// الاتصال بـ Firebase: دخول مجهول من غير إيميل ولا باسورد، وكل واحد يكتب في سطره هو بس
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getDatabase, ref, set, remove, onValue, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js';

export async function connect(config) {
  const app = initializeApp(config), db = getDatabase(app);
  const { user } = await signInAnonymously(getAuth(app));
  let skew = 0;
  onValue(ref(db, '.info/serverTimeOffset'), s => { skew = s.val() || 0; });
  return {
    uid: user.uid,
    now: () => Date.now() + skew,
    save: (code, me) => set(ref(db, `groups/${code}/${user.uid}`), { ...me, at: serverTimestamp() }),
    leave: code => remove(ref(db, `groups/${code}/${user.uid}`)),
    cheer: (code, to) => set(ref(db, `cheers/${code}/${to}/${user.uid}`), serverTimestamp()),
    // بترجع دالة توقف المتابعة
    watch(code, people, cheers, fail) {
      const a = onValue(ref(db, `groups/${code}`), s => people(s.val() || {}), fail);
      const b = onValue(ref(db, `cheers/${code}`), s => cheers(s.val() || {}), fail);
      return () => { a(); b(); };
    }
  };
}
