/* סטטיסטיקה אנונימית (GoatCounter): בלי עוגיות, בלי שמות. GC = הקוד שנבחר בהרשמה; ריק = לא נשלח דבר */
const GC='mgoatcounter';
/* קבוצות זמן לשאלה: [עד כמה שניות, ערך מייצג לחישוב הממוצע] */
const TB=[[2,1.5],[3,2.5],[4,3.5],[5,4.5],[7,6],[10,8.5],[15,12.5],[20,17.5],[30,25],[45,37],[60,52],[1e9,80]];
const scoreEv=(id,r)=>`${id}-score-${r}`,timeEv=(id,i)=>`${id}-time-${i}`,devEv=(id,g)=>`${id}-dev-${g}`;
/* תחילת הספירה, בשעה עגולה כי GoatCounter סופר לפי שעות */
const T0=new Date('2027-01-01T10:00:00Z');
/* מספר היום לפי השעון המקומי */
const dayNo=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5;
if(!document.documentElement.dataset.stats&&GC){
 const skip=()=>{try{return localStorage.getItem('skipgc')==='t'}catch(e){return false}};
 const send=(p,t,ev)=>{if(skip()||/^(localhost|127\.)/.test(location.hostname)&&!window.gcTest)return;
  const q=new URLSearchParams({p,t,rnd:Math.random().toString(36).slice(2,7)});if(ev){q.set('e','true');q.set('ns','true')}if(navigator.webdriver&&!window.gcTest)q.set('b','153');
  const u=`https://${GC}.goatcounter.com/count?${q}`;if(!(navigator.sendBeacon&&navigator.sendBeacon(u)))new Image().src=u};
 send('/app','כניסה לאפליקציה');
 addEventListener('tirgul:done',e=>{const{id,r,n,t}=e.detail,i=TB.findIndex(b=>t<=b[0]);
  send(scoreEv(id,r),`${id}: ${r} מתוך ${n}`,1);
  setTimeout(()=>send(timeEv(id,i),`${id}: זמן ממוצע לשאלה`,1),600);
  /* מכשירים שונים, בלי מזהה: פעם ביום לכל תרגיל נשלח רק כמה ימים עברו מהפעם הקודמת במכשיר הזה (new = פעם ראשונה, 30 = 30 ומעלה). התאריך עצמו נשמר רק במכשיר */
  const now=new Date();if(skip()||now<T0)return;
  try{const k='tirgul-days',m=JSON.parse(localStorage.getItem(k)||'{}'),d=dayNo(now),g=m[id]==null?'new':Math.min(30,d-m[id]);
   if(g==='new'||g>0){m[id]=d;localStorage.setItem(k,JSON.stringify(m));setTimeout(()=>send(devEv(id,g),`${id}: מכשירים שונים`,1),1200)}}catch(x){}});
}
