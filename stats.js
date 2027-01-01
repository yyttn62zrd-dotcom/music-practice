/* סטטיסטיקה אנונימית (GoatCounter): בלי עוגיות, בלי שמות. GC = הקוד שנבחר בהרשמה; ריק = לא נשלח דבר */
const GC='mgoatcounter';
/* קבוצות זמן לשאלה: [עד כמה שניות, ערך מייצג לחישוב הממוצע] */
const TB=[[2,1.5],[3,2.5],[4,3.5],[5,4.5],[7,6],[10,8.5],[15,12.5],[20,17.5],[30,25],[45,37],[60,52],[1e9,80]];
const scoreEv=(id,r)=>`${id}-score-${r}`,timeEv=(id,i)=>`${id}-time-${i}`;
if(!document.documentElement.dataset.stats&&GC){
 const skip=()=>{try{return localStorage.getItem('skipgc')==='t'}catch(e){return false}};
 const send=(p,t,ev)=>{if(skip()||/^(localhost|127\.)/.test(location.hostname)&&!window.gcTest)return;
  const q=new URLSearchParams({p,t,rnd:Math.random().toString(36).slice(2,7)});if(ev){q.set('e','true');q.set('ns','true')}if(navigator.webdriver&&!window.gcTest)q.set('b','153');
  const u=`https://${GC}.goatcounter.com/count?${q}`;if(!(navigator.sendBeacon&&navigator.sendBeacon(u)))new Image().src=u};
 send('/app','כניסה לאפליקציה');
 addEventListener('tirgul:done',e=>{const{id,r,n,t}=e.detail,i=TB.findIndex(b=>t<=b[0]);
  send(scoreEv(id,r),`${id}: ${r} מתוך ${n}`,1);
  setTimeout(()=>send(timeEv(id,i),`${id}: זמן ממוצע לשאלה`,1),600)});
}
