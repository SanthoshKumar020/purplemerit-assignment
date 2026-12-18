'use client';
import {useEffect,useRef,useState} from 'react';
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const TIMES=[];for(let h=0;h<24;h++)for(const m of[0,30])TIMES.push(`${h%12||12}:${m?'30':'00'} ${h<12?'AM':'PM'}`);
const mins=t=>{let[a,b]=t.split(' '),[h,m]=a.split(':').map(Number);if(b==='PM'&&h!==12)h+=12;if(b==='AM'&&h===12)h=0;return h*60+m};
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
const defaultWeek=()=>[
{day:'Monday',on:true,intervals:[{s:'10:00 AM',e:'1:00 PM'},{s:'3:00 PM',e:'6:00 PM'}]},
{day:'Tuesday',on:true,intervals:[{s:'10:00 AM',e:'1:00 PM'},{s:'2:00 PM',e:'6:00 PM'}]},
{day:'Wednesday',on:true,intervals:[{s:'10:00 AM',e:'6:00 PM'}]},
{day:'Thursday',on:true,intervals:[{s:'11:00 AM',e:'1:00 PM'},{s:'2:00 PM',e:'6:00 PM'}]},
{day:'Friday',on:true,intervals:[{s:'10:00 AM',e:'4:00 PM'}]},
{day:'Saturday',on:true,intervals:[{s:'11:00 AM',e:'2:00 PM'}]},
{day:'Sunday',on:false,intervals:[]}];
const editedWeek=()=>defaultWeek().map((d,i)=>i===2?{...d,intervals:[{s:'10:00 AM',e:'2:00 PM'}]}:i===3?{...d,intervals:[{s:'11:00 AM',e:'1:00 PM'}]}:d);
const IMG={landing:'/images/landing.jpg',priya:'/images/priya.jpg',kabir:'/images/kabir.jpg',ananya:'/images/ananya.jpg',karina:'/images/karina.jpg',aanya:'/images/aanya.jpg',banner:'/images/banner.jpg',market:'/images/market.jpg',travel:'/images/travel.jpg',food:'/images/food.jpg'};
const seed=[
{id:1,name:'Priya Sharma',ini:'P',img:'/images/priya-face.jpg',service:'Video · 30 min',kind:'video',handle:'@priya.wellness · First-time booking',when:'Thu, Oct 8 · 4:00 – 4:30 PM',price:1500,status:'pending',respond:'22h',note:'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.'},
{id:2,name:'Rohan Mehta',ini:'R',img:'/images/rohan-face.jpg',service:'Voice · 15 min',kind:'voice',handle:'@rohan.lifts · Booked 2 calls before',when:'Fri, Oct 9 · 11:00 – 11:15 AM',price:800,status:'pending',respond:'40h',note:'Quick fitness Q&A, following up on your last reel.'},
{id:3,name:'Kabir Singh',ini:'K',img:'/images/kabir-face.jpg',service:'Video · 30 min',kind:'video',handle:'@kabir.creates',when:'Today · 4:00 PM',detail:'4:00 – 4:30 PM · Video · 30 min · ₹1,500',dow:'TODAY',dnum:'5',price:1500,status:'upcoming',starts:'Starts in 8 min',note:'Quick review of my content plan.'},
{id:4,name:'Ananya Rao',ini:'A',img:'/images/ananya-face.jpg',service:'Voice · 15 min',kind:'voice',handle:'@ananya.rao',when:'Wed · 6:00 PM',detail:'6:00 – 6:15 PM · Voice · 15 min · ₹800',dow:'WED',dnum:'7',price:800,status:'upcoming',note:'Pricing my first offer.'},
{id:5,name:'Meera Iyer',ini:'M',img:IMG.maya||'/images/maya-avatar.jpg',service:'Video · 30 min',kind:'video',handle:'@meera.iyer',when:'Sat · 12:00 PM',detail:'12:00 – 12:30 PM · Video · 30 min · ₹1,500',dow:'SAT',dnum:'10',price:1500,status:'upcoming',note:'Content plan review.'}];
const COLORS=[['Purple','#592EFF'],['Charcoal','#353241'],['Orange','#F97316'],['Red','#E5484D']];
const FONTS=['Geist','Figtree','DM Sans','Urbanist'];
/* Demo user store (localStorage). Lets the app tell an existing user from a
   new one without a backend yet — see README "Current state". Passwords are
   stored as a simple hash only so they are not plain text in the browser;
   this is NOT production security (real auth moves to Supabase next). */
const LS_USERS='creators.users.v1',LS_SESSION='creators.session.v1';
const hashPw=pw=>{let h=0x811c9dc5;const s='creators-demo:'+pw;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return 'h'+h.toString(16)};
const loadUsers=()=>{try{return JSON.parse(localStorage.getItem(LS_USERS))||[]}catch(e){return[]}};
const saveUsers=u=>{try{localStorage.setItem(LS_USERS,JSON.stringify(u))}catch(e){try{localStorage.setItem(LS_USERS,JSON.stringify(u.map(x=>({...x,photo:null}))))}catch(_){}}};
const normId=id=>(id||'').trim().toLowerCase();
const phoneKey=id=>(id||'').replace(/\D/g,'');
const findUser=id=>{const e=normId(id),ph=phoneKey(id);return loadUsers().find(u=>(u.email&&u.email===e)||(ph.length>=10&&u.phone&&phoneKey(u.phone)===ph))||null};
const upsertUser=patch=>{const users=loadUsers(),key=patch.email?normId(patch.email):null,ph=patch.phone?phoneKey(patch.phone):null;
 const i=users.findIndex(u=>(key&&u.email===key)||(ph&&u.phone&&phoneKey(u.phone)===ph));
 const rec={...(i>=0?users[i]:{createdAt:new Date().toISOString()}),...patch};
 if(patch.email)rec.email=key; if(i>=0)users[i]=rec;else users.push(rec); saveUsers(users); return rec};
const saveSession=s=>{try{s?localStorage.setItem(LS_SESSION,JSON.stringify(s)):localStorage.removeItem(LS_SESSION)}catch(e){}};
const loadSession=()=>{try{return JSON.parse(localStorage.getItem(LS_SESSION))}catch(e){return null}};

export default function Page(){
 const[screen,setScreen]=useState('landing'),[modal,setModal]=useState(null),[mode,setMode]=useState('join');
 const[method,setMethod]=useState('email'),[identity,setIdentity]=useState(''),[otpNext,setOtpNext]=useState('profile');
 const[toast,setToast]=useState(''),[tab,setTab]=useState('Bookings'),[view,setView]=useState('hero'),[saving,setSaving]=useState(false),[addDemo,setAddDemo]=useState(false),[callState,setCallState]=useState('default'),[afterDecline,setAfterDecline]=useState(false),[menuDemo,setMenuDemo]=useState(false),[notifyCard,setNotifyCard]=useState(null),[homeDemo,setHomeDemo]=useState(false);
 const[week,setWeek]=useState(defaultWeek),[saved,setSaved]=useState(JSON.stringify(defaultWeek()));
 const[unavail,setUnavail]=useState([]),[savedU,setSavedU]=useState('[]');
 const[calls,setCalls]=useState(seed),[copyFrom,setCopyFrom]=useState(null);
 const[showUn,setShowUn]=useState(false),[unsaved,setUnsaved]=useState(null);
 const[decline,setDecline]=useState(null),[drawer,setDrawer]=useState(null),[live,setLive]=useState(null);
 const[profile,setProfile]=useState({first:'',last:'',user:'',photo:null});
 const[site,setSite]=useState({color:COLORS[0],font:'Geist'}),[building,setBuilding]=useState(false);
 const dirty=JSON.stringify(week)!==saved||JSON.stringify(unavail)!==savedU;
 const[toastUndo,setToastUndo]=useState(null),[cancelAll,setCancelAll]=useState(false),[travelling,setTravelling]=useState(true),[notify,setNotify]=useState(true);
 const show=(m,undo)=>{setToast(m);setToastUndo(undo?()=>undo:null);setTimeout(()=>{setToast('');setToastUndo(null)},5000)};
 useEffect(()=>{const d=new URLSearchParams(location.search).get('demo');
  if(!d){const s=loadSession();if(s&&s.identity){setIdentity(s.identity);
   if(s.stage==='dashboard'){setScreen('dashboard');setView('hero')}
   else if(s.stage==='profile'){const u=findUser(s.identity);if(u)setProfile({first:u.first||'',last:u.last||'',user:u.username||'',photo:u.photo||null});setModal('profile')}}
   return}
  if(d==='login'){setMode('signin');setModal('entry')}else if(d==='phone'){setMethod('phone');setModal('entry')}
  else if(d==='profile-filled'){setProfile({first:'Aanya',last:'Kapoor',user:'aanya',photo:IMG.aanya});setModal('profile')}
  else if(d==='otp'){setMethod('phone');setIdentity('+91 98765 43210');setModal('otp')}
  else if(['password','reset','reset-sent','create-password','profile','crop','website'].includes(d)){setIdentity(d==='create-password'?'new.creator@example.com':'aanya@example.com');setModal(d)}
  else if(d==='building'){setModal('website');setBuilding(true)}
  else if(d==='home'){setScreen('dashboard');setTab('Home')}
  else if(['dashboard','availability','calls','decline','unavailable','unsaved','drawer','addhours','copy','copy-again','saving','saved','live','declined','menu','unsaved-pricing','notify','notify-live','bookings'].includes(d)){setScreen('dashboard');
   setView(d==='dashboard'?'hero':d==='calls'||d==='decline'||d==='drawer'||d==='live'||d==='declined'||d==='menu'||d==='bookings'?'calls':'availability');if(d==='live')setCallState('live');if(d==='calls')setCallState('soon');if(d==='menu')setMenuDemo(true);if(d==='notify'||d==='notify-live'){setNotifyCard(d==='notify-live'?'live':'soon');setHomeDemo(true)}
   if(d==='declined'){setCalls(c=>c.map(x=>x.id===1?{...x,status:'declined'}:x));setAfterDecline(true);setToast('Request declined · Priya is refunded ₹1,500');setToastUndo(()=>()=>{setCalls(c=>c.map(x=>x.id===1?{...x,status:'pending'}:x));setAfterDecline(false)})}
   if(d==='decline')setDecline(seed[0]);if(d==='drawer')setDrawer(seed[0]);if(d==='unavailable')setShowUn(true);
   if(d==='addhours')setAddDemo(true);if(d==='copy')setCopyFrom(0);
   if(d==='copy-again'){setWeek(w=>w.map((x,i)=>i<5?{...x,on:true,intervals:defaultWeek()[0].intervals.map(y=>({...y}))}:x));setCopyFrom(1)}
   if(d==='saving'||d==='saved'){setWeek(editedWeek());setSaved(JSON.stringify(editedWeek()));if(d==='saving')setSaving(true);else setToast('Availability saved · Your booked calls stay as they are')}
   if(d==='unsaved'||d==='unsaved-pricing'){setWeek(w=>w.map((x,i)=>i?x:{...x,intervals:[{s:'10:30 AM',e:'1:00 PM'},x.intervals[1]]}));setUnsaved(d==='unsaved-pricing'?'pricing':'Messages')}}},[]);
 const dash=(v='hero',msg)=>{setModal(null);setBuilding(false);setScreen('dashboard');setView(v);if(identity)saveSession({identity,stage:'dashboard'});if(msg)show(msg)};
 const signOut=()=>{saveSession(null);setScreen('landing');setModal(null);setIdentity('');show('Signed out')};
 const save=()=>{if(saving)return false;if(week.some(d=>d.on&&d.intervals.some(iv=>mins(iv.e)<=mins(iv.s)))){show('End time must be after start time');return false}
  setSaving(true);setTimeout(()=>{setSaved(JSON.stringify(week));setSavedU(JSON.stringify(unavail));setSaving(false);show('Availability saved · Your booked calls stay as they are')},1100);return true};
 const discard=()=>{setWeek(JSON.parse(saved));setUnavail(JSON.parse(savedU));show('Changes discarded')};
 const nav=t=>{if(dirty&&view==='availability'&&t!=='Bookings'){setUnsaved(t);return}setTab(t)};
 const switchView=v=>{if(dirty&&view==='availability'&&v!==view){setUnsaved('view:'+v);return}setView(v)};
 const P={modal,setModal,mode,method,setMethod,identity,setIdentity,profile,setProfile,site,setSite,building,setBuilding,dash,show,otpNext,setOtpNext};
 return <div className="frame1440">
  {screen==='landing'?<Landing open={m=>{setMode(m);setMethod('email');setIdentity('');setModal('entry')}} show={show}/>:<div className="dash">
   <Sidebar tab={tab} nav={nav} show={show} signOut={signOut}/>
   <main className="main1100">{homeDemo||tab==='Home'?<Home calls={calls} go={t=>{setHomeDemo(false);setTab(t)}} goView={v=>{setHomeDemo(false);setTab('Bookings');setView(v)}} accept={r=>{setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'upcoming'}:x));show(`Accepted — ${r.name} has been notified`)}} setDecline={setDecline} show={show}/>:tab!=='Bookings'?<ComingSoon tab={tab} go={t=>setTab(t)}/>:
   <Bookings view={view} switchView={switchView} week={week} setWeek={setWeek} unavail={unavail} setUnavail={setUnavail}
    dirty={dirty} save={save} discard={discard} setCopyFrom={setCopyFrom} setShowUn={setShowUn} calls={calls} show={show} setUnsavedPricing={()=>setUnsaved('pricing')}
    accept={r=>{setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'upcoming'}:x));show(`Accepted — ${r.name} has been notified`)}}
    setDecline={setDecline} setDrawer={setDrawer} setLive={setLive} setCancelAll={setCancelAll} travelling={travelling} setTravelling={setTravelling} notify={notify} setNotify={setNotify} saving={saving} addDemo={addDemo} copyFrom={copyFrom} callState={callState} afterDecline={afterDecline} menuDemo={menuDemo} cancelOne={r=>{setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'cancelled'}:x));show(`Call with ${r.name} cancelled · refunded ₹${r.price.toLocaleString('en-IN')}`,()=>setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'upcoming'}:x)))}}/>}</main></div>}
  {modal&&<Auth {...P}/>}
  {copyFrom!==null&&<CopyModal week={week} from={copyFrom} close={()=>setCopyFrom(null)} apply={ts=>{setWeek(w=>w.map((d,i)=>ts.includes(i)?{...d,on:week[copyFrom].on,intervals:week[copyFrom].intervals.map(x=>({...x}))}:d));setCopyFrom(null);show(`Copied ${DAYS[copyFrom]}’s hours to ${ts.map(i=>DAYS[i].slice(0,3)).join(', ')}`)}}/>}
  {showUn&&<UnavailableModal close={()=>setShowUn(false)} add={u=>{setUnavail([...unavail,u]);setShowUn(false);show('Unavailable days blocked')}} show={show} existing={unavail}/>}
  {unsaved&&<div className="overlay"><div className="unsavedmodal"><h2>Save changes to availability?</h2><p>{unsaved==='pricing'?'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.':'You changed your weekly hours. If you leave now, these changes won’t be saved.'}</p>
   <div className="unsavedbtns"><button className="cancelbtn" onClick={()=>{discard();const u=unsaved;setUnsaved(null);if(u.startsWith('view:'))setView(u.slice(5));else if(u!=='pricing')setTab(u)}}>Discard</button>
   <button className="copyconfirm" onClick={()=>{if(save()){const u=unsaved;setUnsaved(null);if(u.startsWith('view:'))setView(u.slice(5));else if(u!=='pricing')setTab(u)}}}>{unsaved==='pricing'?'Save availability':'Save and leave'}</button></div>
   <button className="keepediting" onClick={()=>setUnsaved(null)}>{unsaved==='pricing'?'Stay on Availability':'Keep editing'}</button></div></div>}
  {decline&&<DeclineModal req={decline} close={()=>setDecline(null)} confirm={()=>{setCalls(c=>c.map(x=>x.id===decline.id?{...x,status:'declined'}:x));const r=decline;setDecline(null);setAfterDecline(true);show(`Request declined · ${r.name.split(' ')[0]} is refunded ₹${r.price.toLocaleString('en-IN')}`,()=>{setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'pending'}:x));setAfterDecline(false)})}}/>}
  {drawer&&<Drawer req={drawer} close={()=>setDrawer(null)} accept={()=>{setCalls(c=>c.map(x=>x.id===drawer.id?{...x,status:'upcoming'}:x));setDrawer(null);show(`Accepted — ${drawer.name} has been notified`)}} decline={()=>{setDecline(drawer);setDrawer(null)}} join={()=>{setLive(drawer);setDrawer(null)}}/>}
  {cancelAll&&<div className="overlay" onClick={()=>setCancelAll(false)}><div className="modal560 unsaved" onClick={e=>e.stopPropagation()}><h2>Cancel all upcoming calls?</h2><p>Every upcoming call will be cancelled and each fan refunded in full.</p>
   <div className="rowbtns"><button className="btn48 outline" onClick={()=>setCancelAll(false)}>Keep calls</button>
   <button className="btn48 danger" onClick={()=>{setCalls(c=>c.map(x=>x.status==='upcoming'?{...x,status:'cancelled'}:x));setCancelAll(false);show('All upcoming calls cancelled · fans refunded')}}>Cancel all calls</button></div></div></div>}
  {live&&<LiveCall req={live} close={()=>setLive(null)} show={show}/>}
  {notifyCard&&<div className="notifycard2"><button className="notifyx2" aria-label="Dismiss" title="Dismiss" onClick={()=>setNotifyCard(null)}>×</button>
   <div className="notifytop"><span className="pcircle">K</span><div><small className={notifyCard==='live'?'livered':''}>{notifyCard==='live'?'● LIVE NOW':'STARTS IN 10 MIN'}</small><b>{notifyCard==='live'?'Kabir is waiting — your call has started':'Your call with Kabir is coming up'}</b><p>Kabir Singh · Video · 30 min</p></div></div>
   <div className="notifybtns"><button className="cancelbtn" onClick={()=>{setNotifyCard(null);if(notifyCard!=='live')show('We’ll remind you in 5 minutes')}}>{notifyCard==='live'?'Dismiss':'Remind me in 5 min'}</button>
   <button className={'copyconfirm'+(notifyCard==='live'?' red':'')} onClick={()=>{setNotifyCard(null);setLive(calls[2])}}><KindIcon kind="video"/> {notifyCard==='live'?'Join now':'Open lobby'}</button></div></div>}
  {toast&&<div className="toast"><span className="toastcheck">✓</span>{toast}{toastUndo&&<button onClick={()=>{toastUndo();setToast('');setToastUndo(null)}}>Undo</button>}</div>}
 </div>}

function Landing({open,show}){
 return <div className="landing"><header className="landbar"><div className="logoph" aria-hidden="true"></div>
  <nav>{['Nav 1','Nav 2','Nav 3','Nav 4'].map(x=><a key={x} href="#" onClick={e=>{e.preventDefault();show('Dummy link')}}>{x}</a>)}</nav>
  <div className="landact"><button className="signin" onClick={()=>open('signin')}>Sign In</button><button className="joinbtn" onClick={()=>open('join')}>Join as a Creator</button></div></header>
  <main className="landmain"><div className="eyebrow">PLACEHOLDER EYEBROW TEXT</div>
  <h1>Lo-Fi Dummy Headline Goes Here</h1>
  <p>Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.</p>
  <div className="landcta"><button className="landbtn landbtn-dark" onClick={()=>open('join')}>Get Started</button>
  <button className="landbtn landbtn-light" onClick={()=>show('Dummy link')}>Learn More</button></div>
  <div className="imageph">IMAGE PLACEHOLDER</div></main></div>}

function Home({calls,go,goView,accept,setDecline,show}){
 const pending=calls.filter(c=>c.status==='pending'),up=calls.filter(c=>c.status==='upcoming');
 const stats=[['Earned from calls · Oct','₹24,300','↗ +18% vs September'],['Upcoming calls',String(up.length),'Next: Today, 4:00 PM'],['Needs your response',String(pending.length),'Expire after 48h'],['Profile views','1,000','↗ +12 from last week']];
 return <div className="homepage"><h1>Good afternoon, Aanya</h1><p>Here’s what’s happening with your page today.</p>
  <section className="statsrow homestats">{stats.map(([a,b,c])=><article key={a}><div className="statinner"><span>{a}</span><b>{b}</b></div><small><em>{c}</em></small></article>)}</section>
  <div className="homegrid"><div className="homeleft">
   <h3 className="sectiontitle">NEEDS YOUR RESPONSE <em>{pending.length}</em></h3>
   {pending.length?pending.map(r=><article className="request184 homereq" key={r.id}><div className="reqtop"><span className="faceavatar"><img src={r.img} alt=""/></span>
    <div className="reqinfo"><b>{r.name}</b><span className="reqservice"><KindIcon kind={r.kind}/>{r.service}</span><small>{r.when}</small></div>
    <div className="reqprice"><strong>₹{r.price.toLocaleString('en-IN')}</strong><span className="respondpill">◷ Respond in {r.respond}</span></div></div>
    <div className="reqfoot"><button className="viewlink" onClick={()=>goView('calls')}>View in Bookings&nbsp;&nbsp;›</button><span className="spacer"/>
    <button className="declinebtn" onClick={()=>setDecline(r)}>Decline</button><button className="acceptbtn" onClick={()=>accept(r)}>Accept</button></div></article>)
   :<section className="sidecard homeempty"><b>All caught up</b><p className="muted">No requests waiting. New fan and brand requests will show up here.</p></section>}
   <h3 className="sectiontitle upcomingtitle">QUICK ACTIONS</h3>
   <div className="homeactions"><button onClick={()=>goView('calls')}><SideIcon n="Bookings"/><span><b>Bookings</b><small>Requests &amp; upcoming calls</small></span>›</button>
   <button onClick={()=>goView('availability')}><SideIcon n="Scheduling Posts"/><span><b>Availability</b><small>Hours, prices &amp; unavailable days</small></span>›</button></div>
  </div><aside className="homeright">
   <section className="nextcall"><div className="nexthead"><span className="nextpill">Next call</span><small>in 2h 15m</small></div>
    <div className="nextperson"><span className="kcircle">K</span><div><b>Kabir Singh</b><small>Today · 4:00 PM · Video · 30 min</small></div></div>
    <button className="joinnow opens" disabled>Opens at 3:50 PM</button><p>You can join 10 minutes before the call.</p></section>
   <section className="sidecard linkcard2"><h3>Your booking link</h3><p className="muted">One link for everyone — bio, stories, emails, media kit.</p>
    <div className="linkrow2"><span>🔗&nbsp; creator.link/aisha</span><button onClick={()=>{navigator.clipboard?.writeText('https://creator.link/aisha').catch(()=>{});show('Link copied — creator.link/aisha')}}>Copy</button></div>
    <button className="previewlink" onClick={()=>show('Booking page preview')}>↗&nbsp; Preview booking page</button></section>
  </aside></div></div>}
function ComingSoon({tab,go}){
 const copy={'Messages':'Fan and brand conversations will live here.','Analytics':'Views, bookings and earnings insights will live here.','Brands & Work':'Brand briefs and collab offers will live here.','DM Automation':'Auto-replies for your DMs will live here.','Scheduling Posts':'Plan and schedule your posts here.','Wallet & Earnings':'Payouts and earnings history will live here.','Learn & Earn':'Guides and creator rewards will live here.'};
 return <div className="homepage"><h1>{tab}</h1><p>{copy[tab]||'This section is on its way.'}</p>
  <section className="sidecard homeempty comingsoon"><span className="soonpill">Coming soon</span><b>{tab} is being built</b>
  <p className="muted">This part of Creators.app isn’t live yet. Bookings and Home are ready to use.</p>
  <div className="homeactions"><button onClick={()=>go('Bookings')}><SideIcon n="Bookings"/><span><b>Go to Bookings</b><small>Requests &amp; upcoming calls</small></span>›</button>
  <button onClick={()=>go('Home')}><SideIcon n="Home"/><span><b>Go to Home</b><small>Today at a glance</small></span>›</button></div></section></div>}
function SideIcon({n}){
 const P={Home:<><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/></>,
 Bookings:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
 Messages:<><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5Z"/></>,
 Analytics:<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
 'Brands & Work':<><path d="m11 17 2 2a1 1 0 0 0 1.4 0l3.6-3.6a1 1 0 0 0 0-1.4l-2-2M3 12l4.5-4.5L12 12l4.5-4.5L21 12l-4.6 4.6a2 2 0 0 1-2.8 0L12 15l-1.6 1.6a2 2 0 0 1-2.8 0Z"/></>,
 'DM Automation':<><path d="M13 2 4 14h6l-1 8 9-12h-6Z"/></>,
 'Scheduling Posts':<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v4l2.5 1.5"/></>,
 'Wallet & Earnings':<><path d="M3 7a2 2 0 0 1 2-2h13v3M3 7v10a2 2 0 0 0 2 2h16v-9H5a2 2 0 0 1-2-2Z"/><path d="M16.5 14.5h.01"/></>,
 'Learn & Earn':<><path d="M2 5a2 2 0 0 1 2-2h6v16H4a2 2 0 0 0-2 2ZM22 5a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2Z"/></>};
 return <svg className="sideicon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>}
function GlobeIcon({size=15}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/></svg>}
function Sidebar({tab,nav,show,signOut}){
 const groups=[['OVERVIEW',['Home','Bookings','Messages','Analytics']],
 ['MAIN',[['Brands & Work',3],'DM Automation','Scheduling Posts']],
 ['MORE',['Wallet & Earnings','Learn & Earn']]];
 return <aside className="sidebar"><div className="sidebrand"><i aria-hidden="true"></i>Creators.app</div>
  <div className="yourweb"><span>YOUR WEBSITE</span><button onClick={()=>{navigator.clipboard?.writeText('https://creators.app/aanya').catch(()=>{});show('Link copied — creators.app/aanya')}}><i>AK</i>creators.app/aanya <em>›</em></button></div>
  <nav>{groups.map(([g,items])=><div className="sidegroup" key={g}><div className="grouplabel">{g}</div>
   {items.map(it=>{const n=Array.isArray(it)?it[0]:it,b=Array.isArray(it)?it[1]:null;return <button key={n} className={tab===n?'on':''} onClick={()=>nav(n)}><SideIcon n={n}/>{n}{b&&<em className="badge3">{b}</em>}</button>})}</div>)}</nav>
  <div className="sideuser" role="button" tabIndex={0} title="Sign out" onClick={signOut} onKeyDown={e=>e.key==='Enter'&&signOut()}><span className="kdavatar">KD</span><div><b>Karina Dang</b><small>karinadang.design@gmail.com</small></div><span className="sidechevs"><i>⌃</i><i>⌄</i></span></div></aside>}

function Bookings(p){
 if(p.view==='hero')return <div className="bookpage"><Head view={p.view} sw={p.switchView}/>
  <section className="hero390"><span className="herocircle c1" aria-hidden="true"></span><span className="herocircle c2" aria-hidden="true"></span><span className="herocircle c3" aria-hidden="true"></span>
   <div className="herocopy"><div className="heroeyebrow">BOOKINGS · 1:1 CALLS</div>
   <h2>Get paid for your time,<br/>and let brands come to you</h2><p>Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
   <button className="getstarted" onClick={()=>p.switchView('availability')}>Set up bookings <span aria-hidden="true">↗</span></button><div className="herocaption">Takes about 3 minutes. Nothing goes live until you share your link.</div></div>
   <div className="priyacard"><span className="pcircle">P</span><div className="priyainfo"><b>Priya Sharma</b><small>Video · 30 min · Thu 4:00 PM</small></div><strong>₹1,500</strong><div className="priyabtns"><button onClick={()=>p.switchView('calls')}>Decline</button><button className="acc" onClick={()=>p.switchView('calls')}>Accept</button></div></div>
   <div className="nikepill"><SideIcon n="Brands & Work"/>Nike wants a collab call</div></section>
  <section className="stepscard"><div className="stepshead"><span>GET STARTED · 2 STEPS + 2 s OPTIONAL</span><span className="stepsprog"><i></i><i></i>0 of 2 done</span></div><div className="stepscols"><article><em>1</em><h3>Set your hours &amp; prices</h3><p>Pick when people can book you and what each call costs — all on one page.</p><button className="sethoursbtn" onClick={()=>p.switchView('availability')}><SideIcon n="Bookings"/>Set hours &amp; prices</button></article><article><em>2</em><h3>Let AI take brand calls <span className="optpill">Optional</span></h3><p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p></article></div></section></div>;
 if(p.view==='availability')return <Availability {...p}/>;
 return <Calls {...p}/>}

function Head({view,sw,save,dirty,pricing,saving,forceActive}){
 const active=dirty||forceActive;
 return <header className="pagehead">{view==='availability'&&<button className="backlink" onClick={()=>sw('hero')}>←&nbsp;&nbsp;Bookings</button>}<div><h1>{view==='availability'?'Availability':'Bookings'}</h1>
  <p>{view==='availability'?'Set when people can book you, and what your calls cost.':view==='hero'?'Get booked for 1:1 calls by fans and brands.':'Manage 1:1 call requests from fans and brands, and your upcoming calls.'}</p></div>
  {view==='availability'?<div className="headright"><label className="tzpill"><GlobeIcon/><select className="tzselect" aria-label="Timezone" defaultValue="Asia/Kolkata (IST)">{['Asia/Kolkata (IST)','Asia/Dubai (GST)','Europe/London (GMT)','America/New_York (EST)','America/Los_Angeles (PST)'].map(z=><option key={z}>{z}</option>)}</select></label><button className={'savebeige'+(saving?' saving':active?' dirty':'')} disabled={saving||!active} onClick={save}>{saving?<><span className="spinner" aria-hidden="true"></span>Saving...</>:'Save availability'}</button></div>:view==='calls'?<div className="headright callshead"><button className="managebtn" onClick={()=>sw('availability')}><SideIcon n="Bookings"/>Manage availability &amp; Pricing</button><button className="schedulebtn" onClick={()=>sw('availability')}><SideIcon n="Brands & Work"/>Schedule a brand call</button></div>:null}
  </header>}

function TimeMenu({value,day,week,onPick}){
 const base=mins(value),opts=[];for(let m=base-60;m<=base+90;m+=30){if(m<0||m>=1440)continue;const h=Math.floor(m/60),mm=m%60;opts.push(`${h%12||12}:${mm?'30':'00'} ${h<12?'AM':'PM'}`)}
 const inUse=t=>week[day].intervals.some(iv=>mins(iv.s)<=mins(t)&&mins(t)<=mins(iv.e));
 return <div className="timemenu" role="listbox">{opts.map(t=>{const used=inUse(t)&&t!==value;return <button key={t} type="button" disabled={used} className={t===value?'sel':''} onClick={()=>onPick(t)}>{t}{used&&<small>In use</small>}{t===value&&<span>✓</span>}</button>})}
  <div className="timemenufoot">Times already in your hours are greyed out.</div></div>}
function Availability(p){
 const[draft,setDraft]=useState(p.addDemo?{day:0,s:'7:00 PM',e:'9:00 PM',idx:null,open:'s'}:null);
 const[rules,setRules]=useState({'Break between calls':'15 min','Notice before a booking':'24 hours','Book up to':'30 days ahead'});
 const upd=(i,patch)=>p.setWeek(w=>w.map((d,j)=>j===i?{...d,...patch}:d));
 const openAdd=i=>{const ivs=p.week[i].intervals,last=ivs.length?mins(ivs[ivs.length-1].e):540;const fmt=m=>{const h=Math.floor(m/60)%24;return `${h%12||12}:${m%60?'30':'00'} ${h<12?'AM':'PM'}`};setDraft({day:i,s:fmt(last+60),e:fmt(last+180),idx:null,open:null})};
 const confirmDraft=()=>{if(mins(draft.e)<=mins(draft.s)){p.show('End time must be after start time');return}
  const ivs=p.week[draft.day].intervals.filter((_,x)=>x!==draft.idx);
  if(ivs.some(iv=>mins(draft.s)<mins(iv.e)&&mins(draft.e)>mins(iv.s))){p.show('That overlaps hours already on '+DAYS[draft.day]);return}
  upd(draft.day,{on:true,intervals:[...ivs,{s:draft.s,e:draft.e}].sort((a,b)=>mins(a.s)-mins(b.s))});setDraft(null)};
 const fmtIv=iv=>`${iv.e.slice(-2)===iv.s.slice(-2)?iv.s.slice(0,-3):iv.s} – ${iv.e}`;
 return <div className="bookpage availpage"><Head view="availability" sw={p.switchView} save={p.save} dirty={p.dirty} saving={p.saving} forceActive={!!draft||p.copyFrom!==null} pricing={()=>p.dirty?p.setUnsavedPricing():p.show('Pricing is set with your hours — save availability to update call prices')}/>
 <div className="availgrid"><section className="availleft"><div className="cardhead"><h3>Weekly hours</h3><p>Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.</p></div>
  {p.week.map((d,i)=><div className={'dayrow'+(draft&&draft.day===i?' drafting':'')} key={d.day}><label className="switch"><input type="checkbox" checked={d.on} onChange={e=>upd(i,{on:e.target.checked,intervals:e.target.checked&&!d.intervals.length?[{s:'10:00 AM',e:'1:00 PM'}]:d.intervals})}/><i/></label>
   <b className={'dayname'+(d.on?'':' off')}>{d.day}</b>
   <div className="intervals">{d.on&&d.intervals.map((iv,k)=><span className="intervalpill" key={k}><button type="button" onClick={()=>setDraft({day:i,s:iv.s,e:iv.e,idx:k,open:null})}>{fmtIv(iv)}</button><button type="button" className="ivdel" aria-label={`Remove ${d.day} ${fmtIv(iv)}`} title="Remove" onClick={()=>upd(i,{intervals:d.intervals.filter((_,x)=>x!==k)})}>×</button></span>)}
    {d.on&&!(draft&&draft.day===i&&draft.idx===null)&&<button type="button" className="plusbtn" aria-label={`Add hours on ${d.day}`} title="Add hours" onClick={()=>openAdd(i)}>+</button>}
    {!d.on&&<span className="unavailtxt">Unavailable</span>}
    {draft&&draft.day===i&&<div className="draftrow">
     <span className="draftfield"><button type="button" className={'draftbtn'+(draft.open==='s'?' open':'')} onClick={()=>setDraft({...draft,open:draft.open==='s'?null:'s'})}>{draft.s}<span>⌄</span></button>
      {draft.open==='s'&&<TimeMenu value={draft.s} day={i} week={p.week} onPick={t=>setDraft({...draft,s:t,open:null})}/>}</span>
     <span className="draftdash">–</span>
     <span className="draftfield"><button type="button" className={'draftbtn'+(draft.open==='e'?' open':'')} onClick={()=>setDraft({...draft,open:draft.open==='e'?null:'e'})}>{draft.e}<span>⌄</span></button>
      {draft.open==='e'&&<TimeMenu value={draft.e} day={i} week={p.week} onPick={t=>setDraft({...draft,e:t,open:null})}/>}</span>
     <button type="button" className="draftcheck" aria-label="Confirm hours" title="Confirm" onClick={confirmDraft}>✓</button>
     <button type="button" className="draftx" aria-label="Cancel" title="Cancel" onClick={()=>setDraft(null)}>×</button></div>}
   </div>
   <button className={'copybtn'+(p.copyFrom===i?' active':'')} title="Copy hours" aria-label={`Copy ${d.day} hours`} onClick={()=>p.setCopyFrom(i)}>Copy</button></div>)}
  <div className="hoursnote"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 5 5.5v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10v-5Z"/></svg><span>Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</span></div>
  {p.dirty&&!p.saving&&<div className="dirtybar"><span>● Unsaved changes</span><button className="textlink" onClick={p.discard}>Discard</button></div>}
 </section>
 <aside className="availright"><section className="sidecard uncard"><h3>Unavailable days</h3><p className="muted">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
   {p.travelling&&<div className="travrow"><span className="travdate"><small>OCT</small><b>15–18</b></span><span className="travinfo"><b>Travelling</b><small>Unavailable all day</small></span><button aria-label="Remove Travelling unavailable days" title="Remove" onClick={()=>{p.setTravelling(false);p.show('Travelling block removed')}}>×</button></div>}
   {p.unavail.map((u,i)=><div className="travrow" key={i}><span className="travdate"><small>OCT</small><b>{u.range||u.date}</b></span><span className="travinfo"><b>{u.label||'Unavailable'}</b><small>Unavailable all day</small></span><button aria-label={`Remove ${u.label||u.date}`} title="Remove" onClick={()=>p.setUnavail(p.unavail.filter((_,x)=>x!==i))}>×</button></div>)}
   <button className="addunbtn" onClick={()=>p.setShowUn(true)}>Add unavailable days</button></section>
  <section className="sidecard rulescard"><h3>Booking rules</h3><p className="muted">Recommended settings — most creators keep these.</p>
   {[['Break between calls',['5 min','15 min','30 min','1 hour']],['Notice before a booking',['2 hours','12 hours','24 hours','48 hours']],['Book up to',['7 days ahead','14 days ahead','30 days ahead','60 days ahead']]].map(([a,opts])=><div className="rulerow" key={a}><span>{a}</span>
    <select aria-label={a} value={rules[a]} onChange={e=>setRules({...rules,[a]:e.target.value})}>{opts.map(o=><option key={o}>{o}</option>)}</select></div>)}
   <button className="resetlink" onClick={()=>{setRules({'Break between calls':'15 min','Notice before a booking':'24 hours','Book up to':'30 days ahead'});p.show('Booking rules reset to recommended')}}>Reset to recommended</button></section>
  <section className="sidecard bartercard"><h3>Barter collaborations</h3><p className="muted">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
   <div className="barteravail"><span aria-hidden="true">●</span>Available to you — under 10,000 Instagram followers</div>
   <p className="muted barnote">AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.</p></section>
  </aside></div>
  <div className="bookingpill"><GlobeIcon size={17}/><span><small>Your booking page</small><b>creator.link/aisha</b></span>
   <button className="pillcopy" onClick={()=>{navigator.clipboard?.writeText('https://creator.link/aisha').catch(()=>{});p.show('Link copied — creator.link/aisha')}}>Copy</button>
   <button className="pillopen" onClick={()=>p.show('Booking page preview')}>↗&nbsp; Open</button></div></div>}

function KindIcon({kind}){return kind==='voice'
 ?<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>
 :<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 7-3v10l-7-3"/></svg>}
function Calls(p){
 const[menu,setMenu]=useState(p.menuDemo?3:null),[aud,setAud]=useState('Fans');
 const pending=p.calls.filter(c=>c.status==='pending'),up=p.calls.filter(c=>c.status==='upcoming');
 return <div className="bookpage callspage"><Head view="calls" sw={p.switchView}/>
 <section className="statsrow">{['Total live streams','Total video calls','Total audio calls','Total bookings'].map(a=><article key={a}><div className="statinner"><span><i className="radioicon" aria-hidden="true">((•))</i>{a}</span><b>1,000</b></div><small><em>↗ +12</em> from last week</small></article>)}</section>
 <div className="pastrow"><button className="pastcalls" onClick={()=>p.show('Past calls')}>Past calls&nbsp;&nbsp;›</button></div>
 <div className="audtabs" role="tablist">{['Brands','Fans'].map(t=><button key={t} role="tab" aria-selected={aud===t} className={aud===t?'on':''} onClick={()=>setAud(t)}>{t}</button>)}</div>
 <div className="callsgrid"><div className="callsleft">{aud==='Brands'?<><h3 className="sectiontitle">BRAND REQUESTS <em>2</em></h3>
  {[['Nike India','Collab call · 30 min','Budget shared by AI agent · ₹40,000 campaign'],['Zomato','Intro call · 15 min','AI agent summary ready · timeline 2 weeks']].map(([n,sv,nt])=><article className="request184" key={n}><div className="reqtop"><span className="faceavatar"><span className="pcircle">{n[0]}</span></span><div className="reqinfo"><b>{n}</b><span className="reqservice">{sv}</span><small>{nt}</small></div></div><div className="reqfoot"><span className="spacer"/><button className="declinebtn" onClick={()=>p.show('Brand request declined')}>Decline</button><button className="acceptbtn" onClick={()=>p.show('Accepted — '+n+' has been notified')}>Accept</button></div></article>)}</>:<>
 <div className="reqhead"><h3 className="sectiontitle">NEEDS YOUR RESPONSE <em>{pending.length}</em></h3><span>Unanswered requests expire after 48h, or 2h before the call</span></div>
  {pending.map(r=><article className="request184" key={r.id}><div className="reqtop"><span className="faceavatar"><img src={r.img} alt=""/></span>
   <div className="reqinfo"><b>{r.name}</b><span className="reqservice"><KindIcon kind={r.kind}/>{r.service}</span><small>{r.handle}</small></div>
   <div className="reqprice"><strong>₹{r.price.toLocaleString('en-IN')}</strong><span className="respondpill">◷ Respond in {r.respond}</span></div></div>
   <div className="reqdate"><SideIcon n="Bookings"/>{r.when}</div>{r.id===1&&p.callState==='default'&&<div className="reqnote">◷&nbsp; 1 other request for this time · the first one you accept gets the slot</div>}<div className="reqfoot">
   <button className="viewlink" onClick={()=>p.setDrawer(r)}>View details&nbsp;&nbsp;›</button><span className="spacer"/>
   <button className="declinebtn" onClick={()=>p.setDecline(r)}>Decline</button>
   <button className="acceptbtn" onClick={()=>p.accept(r)}>Accept</button></div></article>)}
  <h3 className="sectiontitle upcomingtitle">UPCOMING <em>{up.length}</em></h3>
  <section className="upcomingcard">{up.map((r,i)=><article className="upcomingrow" key={r.id}><div className={'dateblock'+(i===0?' today':'')}><small>{r.dow}</small><b>{r.dnum}</b></div><span className="faceavatar"><img src={r.img} alt=""/></span>
   <div className="upinfo"><b>{r.name}</b><small><KindIcon kind={r.kind}/>{r.detail}</small></div>
   {i===0&&p.callState==='live'?<span className="livepill2">● Live</span>:i===0&&p.callState==='soon'?<span className="startspill">◷ Starts in 8 min</span>:i===0?<span className="startstext">◷ Starts in 2h 15m</span>:null}
   {i===0&&p.callState!=='default'?<button className={'joinbtn2'+(p.callState==='live'?' red':'')} onClick={()=>p.setLive(r)}><KindIcon kind="video"/>{p.callState==='live'?'Join now':'Join'}</button>:i===0?null:<button className="detailsbtn" onClick={()=>p.setDrawer(r)}>Details</button>}
   <span className="menuwrap"><button className="dotsbtn" aria-label={`More options for ${r.name}`} title="More options" onClick={()=>setMenu(menu===r.id?null:r.id)}>···</button>
   {menu===r.id&&<span className="moremenu"><button onClick={()=>{setMenu(null);p.cancelOne(r)}}>Cancel call</button>
   <button onClick={()=>{setMenu(null);p.show(`Reschedule link sent to ${r.name}`)}}>Reschedule</button>
   <button className="danger" onClick={()=>{setMenu(null);p.setCancelAll(true)}}>Cancel all upcoming calls</button></span>}</span></article>)}</section>
  <button className="cancelall" onClick={()=>p.setCancelAll(true)}>Cancel all upcoming calls</button>
  <h3 className="sectiontitle upcomingtitle">BOOKING HISTORY</h3>
  <section className="historycard">{[['Aarav Kapoor','Video · 30 min · Mon, Sep 28','₹1,500'],['Sana Sheikh','Voice · 15 min · Fri, Sep 25','₹800'],['Dev Patel','Video · 30 min · Tue, Sep 22','₹1,500']].map(([n,d,pr])=><div className="historyrow" key={n}><span className="pcircle">{n[0]}</span><div><b>{n}</b><small>{d}</small></div><b>{pr}</b><span className="paidpill">Paid</span></div>)}</section></>}</div>
 <aside className="callsright">{p.afterDecline&&<><div className="summarygrid">
   <section className="summarycard"><span>🔔 Needs your response</span><b>03</b><small>2 from fans · 2 from brands</small></section>
   <section className="summarycard"><span>▦ Upcoming this week</span><b>05</b><small>Next: Today, 4:00 PM</small></section></div>
   <section className="summarycard earned"><span>▣ Earned from calls · Oct</span><b>₹24,300</b><small>+18% vs September</small></section></>}
  <section className="nextcall"><div className="nexthead"><span className="nextpill">{p.callState==='live'?'Live now':'Next call'}</span><small>{p.callState==='live'?'Started 2 min ago':p.callState==='soon'?'in 8 min':'in 2h 15m'}</small></div>
  <div className="nextperson"><span className="kcircle">K</span><div><b>Kabir Singh</b><small>Today · 4:00 PM · Video · 30 min</small></div></div>
  <button className={'joinnow'+(p.callState==='live'?' red':p.callState==='default'?' opens':'')} disabled={p.callState==='default'} onClick={()=>p.setLive(up[0]||p.calls[2])}>{p.callState==='live'?'Join now':p.callState==='soon'?'Join call':'Opens at 3:50 PM'}</button>
  <p>{p.callState==='live'?'Kabir is waiting for you.':p.callState==='soon'?'Check your camera and mic in the lobby before Kabir joins.':'You can join 10 minutes before the call.'}</p></section>
  <section className="sidecard aicard"><span className="sparkle" aria-hidden="true">✦</span><p>Your AI agent spoke with 2 brands — Zomato and Lenskart</p><button className="viewall" onClick={()=>p.show('AI brand call summaries')}>View all&nbsp;&nbsp;›</button></section>
  <section className="sidecard linkcard2"><h3>Your booking link</h3><p className="muted">One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.</p>
   <div className="linkrow2"><span>🔗&nbsp; creator.link/aisha</span><button onClick={()=>{navigator.clipboard?.writeText('https://creator.link/aisha').catch(()=>{});p.show('Link copied — creator.link/aisha')}}>Copy</button></div>
   <button className="previewlink" onClick={()=>p.show('Booking page preview')}>↗&nbsp; Preview booking page</button></section>
  </aside></div></div>}

function Auth(p){
 const back={password:'entry','create-password':'entry',reset:'password','reset-sent':'reset',otp:'entry',crop:'profile',website:'profile'}[p.modal];
 const cls=p.modal==='website'?'modalwebsite':p.modal==='profile'?'modal440 profilecomplete':p.modal==='crop'?'modal440 cropcard':p.modal==='otp'?'modal560 passcard otpcard':p.modal==='entry'?'modal560 entrycard'+(p.method==='phone'?' phonecard':''):p.modal==='password'?'modal560 passcard':p.modal==='create-password'?'modal560 passcard createcard':p.modal==='reset-sent'?'modal560 passcard inboxcard':p.modal==='reset'?'modal560 passcard resetcard':'modal560 pass455';
 return <div className={'overlay authoverlay'+(p.modal==='website'?' websiteoverlay':['password','create-password','reset','reset-sent','profile','crop','otp'].includes(p.modal)?' passoverlay':'')} onClick={()=>!p.building&&p.setModal(null)}><div className={cls} onClick={e=>e.stopPropagation()}>
  {back&&p.modal!=='crop'&&p.modal!=='website'&&!p.building&&<button className="backarrow" aria-label="Go back" title="Back" onClick={()=>p.setModal(back)}>←</button>}
  {p.building?<Building {...p}/>:p.modal==='entry'?<Entry {...p}/>:p.modal==='password'?<Password {...p}/>
  :p.modal==='create-password'?<CreatePw {...p}/>:p.modal==='reset'?<Reset {...p}/>:p.modal==='reset-sent'?<ResetSent {...p}/>
  :p.modal==='otp'?<Otp {...p}/>:p.modal==='profile'?<Profile {...p}/>:p.modal==='crop'?<Crop {...p}/>:<Website {...p}/>}
 </div></div>}

function Entry(p){
 const[err,setErr]=useState(''),[cc,setCc]=useState('+91');
 const submit=e=>{e.preventDefault();const v=p.identity.trim();
  if(p.method==='email'&&!emailOk(v)){setErr('⚠ Please enter a valid email address.');return}
  if(p.method==='phone'&&v.replace(/\D/g,'').length<10){setErr('⚠ Please enter a valid mobile number.');return}
  setErr('');const known=findUser(v);
  if(p.method==='phone'){const full=v.startsWith('+')?v:cc+' '+v;p.setIdentity(full);
   p.setOtpNext(known||p.mode==='signin'?'dashboard':'profile');p.setModal('otp')}
  else{p.setIdentity(normId(v));
   /* Known email = existing user, even from Join. Unknown email follows
      the Sign In / Join intent (Sign In -> existing, Join -> new). */
   p.setModal(known||p.mode==='signin'?'password':'create-password')}};
 const valid=p.method==='email'?emailOk(p.identity):p.identity.replace(/\D/g,'').length>=10;
 const social=(email,provider)=>{p.setIdentity(email);const known=findUser(email);
  if(known||p.mode==='signin'){saveSession({identity:email,stage:'dashboard'});p.dash('hero')}
  else{upsertUser({email,provider});saveSession({identity:email,stage:'profile'});p.setModal('profile')}};
 return <form className="entryform" onSubmit={submit}><div className="entrytop">
  <div className="checkcircle" aria-hidden="true"></div><h2 className="authh">Welcome to Creators.app</h2>
  <p className="authsub">Please sign in or sign up below.</p>
  <div className="labelrow"><label>{p.method==='email'?'Email':'Mobile number'}</label>
   <button type="button" onClick={()=>{p.setMethod(p.method==='email'?'phone':'email');p.setIdentity('');setErr('')}}>
   {p.method==='email'?<><PhoneIcon/>Use Mobile Number</>:<><MailIcon/>Use Email</>}</button></div>
  {p.method==='phone'?<div className="phonewrap"><select className="ccselect" aria-label="Country code" value={cc} onChange={e=>setCc(e.target.value)}>{['+91','+1','+44','+971','+65'].map(c=><option key={c}>{c}</option>)}</select>
  <input aria-label="Mobile number" autoComplete="tel" inputMode="tel" className={'input54'+(err?' error':'')} value={p.identity} placeholder="00000 00000" onChange={e=>{p.setIdentity(e.target.value);setErr('')}} onBlur={()=>{const v=p.identity.trim();if(v&&v.replace(/\D/g,'').length<10)setErr('⚠ Please enter a valid mobile number.')}}/></div>:
  <input aria-label="Email" autoComplete={p.method==='email'?'email':'tel'} inputMode={p.method==='email'?'email':'tel'} className={'input54'+(err?' error':'')} value={p.identity} placeholder={p.method==='email'?'you@email.com':'+91 00000 00000'} onChange={e=>{p.setIdentity(e.target.value);setErr('')}} onBlur={()=>{const v=p.identity.trim();if(v&&p.method==='email'&&!emailOk(v))setErr('⚠ Please enter a valid email address.');if(v&&p.method==='phone'&&v.replace(/\D/g,'').length<10)setErr('⚠ Please enter a valid mobile number.')}}/>}
  {err&&<div className="errtxt">{err}</div>}
  <button className="btn48 full entrybtn" disabled={!p.identity.trim()}>{p.method==='email'?'Continue with Email':'Send Code'}</button></div>
  {p.method==='email'&&<><div className="entrydivider"></div><div className="entrysocial">
   <button type="button" className="socialbtn" onClick={()=>social('aanya@example.com','google')}><GoogleG/>Sign in with Google</button>
   <button type="button" className="socialbtn" onClick={()=>social('aanya@icloud.com','apple')}><Apple/>Sign in with Apple</button></div></>}
 </form>}
function PhoneIcon(){return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>}
function MailIcon(){return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>}
function GoogleG(){return <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>}
function Apple(){return <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.94 3.6 2.88 1.45-.06 2-.93 3.74-.93s2.24.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.81 1.1-1.61 1.56-3.17 1.58-3.25-.03-.02-3.04-1.17-3.07-4.59ZM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64Z"/></svg>}
function Pill({p}){return <div className="idpill"><span>{p.identity}</span><button type="button" onClick={()=>p.setModal('entry')}>Edit</button></div>}
function EyeIcon({off}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>{off&&<path d="m4 4 16 16"/>}</svg>}
function Password(p){
 const[pw,setPw]=useState(''),[show,setShow]=useState(false),[err,setErr]=useState('');
 return <form className="passform pwlogin" onSubmit={e=>{e.preventDefault();
  const u=findUser(p.identity);
  /* Stored user: password must match. No stored user (demo seed
     aanya@example.com): any password works except wrong/incorrect,
     which demonstrates the error state. */
  const bad=u&&u.passwordHash?hashPw(pw)!==u.passwordHash:['wrong','incorrect'].includes(pw.trim().toLowerCase());
  if(bad){setErr('⚠ Incorrect password. Try again or reset it.');return}
  saveSession({identity:p.identity,stage:'dashboard'});p.dash('hero')}}>
  <Pill p={p}/><h2 className="authh left">Enter your password</h2><p className="authsub left">Welcome back! Enter your password to continue.</p>
  <div className={'pwwrap'+(err?' error':'')}><input aria-label="Password" autoComplete="current-password" type={show?'text':'password'} placeholder="Enter your password" value={pw} onChange={e=>{setPw(e.target.value);setErr('')}}/>
  <button type="button" aria-label={show?'Hide password':'Show password'} title={show?'Hide password':'Show password'} onClick={()=>setShow(!show)}><EyeIcon off={show}/></button></div>
  {err&&<div className="errtxt">{err}</div>}
  <div className="forgotrow"><button type="button" className="textlink" onClick={()=>p.setModal('reset')}>Forgot password?</button></div>
  <button className="btn48 full" disabled={!pw}>Log In</button></form>}
function CreatePw(p){
 const[pw,setPw]=useState(''),[show,setShow]=useState(false);
 const ok=pw.length>=8&&/[A-Za-z]/.test(pw)&&/\d/.test(pw)&&/[^A-Za-z0-9]/.test(pw);
 const err=pw&&!ok;
 return <form className="passform" onSubmit={e=>{e.preventDefault();if(!ok)return;
  upsertUser({email:p.identity,passwordHash:hashPw(pw),provider:'email'});
  saveSession({identity:p.identity,stage:'profile'});p.setModal('profile')}}>
  <Pill p={p}/>
  <h2 className="authh left">Create a password</h2><p className="authsub left">You’re creating a new Creators.app account.</p>
  <div className={'pwwrap'+(err?' error':'')}><input aria-label="Create a password" autoComplete="new-password" type={show?'text':'password'} placeholder="Create a password" value={pw} onChange={e=>setPw(e.target.value)}/>
  <button type="button" aria-label={show?'Hide password':'Show password'} title={show?'Hide password':'Show password'} onClick={()=>setShow(!show)}><EyeIcon off={show}/></button></div>
  {err?<div className="errtxt">⚠ Password must be 8+ characters and include a letter, a number, and a symbol.</div>:<div className="helper">Use 8+ characters with a mix of letters, numbers &amp; symbols.</div>}
  <button className="btn48 full" disabled={!ok}>Create Account</button></form>}
function Reset(p){return <div className="passform"><Pill p={p}/><h2 className="authh left">Reset your password</h2>
 <p className="authsub left">We’ll send a reset link to the email above.</p>
 <button className="btn48 full" onClick={()=>p.setModal('reset-sent')}>Send Reset Link</button></div>}
function ResetSent(p){return <div className="passform"><Pill p={p}/><h2 className="authh left">Check your inbox</h2>
 <p className="authsub left">We’ve sent a password reset link to {p.identity}.</p>
 <button className="btn48 full" onClick={()=>p.setModal('password')}>Back to Log In</button>
 <p className="resend">Didn’t get it? <button className="textlink" onClick={()=>p.show('Reset link resent')}>Resend link</button></p></div>}
function Otp(p){
 const[d,setD]=useState(Array(6).fill('')),[err,setErr]=useState(''),[secs,setSecs]=useState(30),refs=useRef([]);
 useEffect(()=>{if(!secs)return;const t=setTimeout(()=>setSecs(secs-1),1000);return()=>clearTimeout(t)},[secs]);
 const change=(i,v)=>{setErr('');v=v.replace(/\D/g,'');const n=[...d];
  if(v.length>1){v.slice(0,6-i).split('').forEach((c,k)=>n[i+k]=c);setD(n);refs.current[Math.min(5,i+v.length)]?.focus();return}
  n[i]=v;setD(n);if(v&&i<5)refs.current[i+1]?.focus()};
 return <div className="otpform"><h2 className="authh left">Enter verification code</h2>
  <p className="authsub left">We sent a 6-digit code to {p.method==='phone'&&p.identity?p.identity:'+91 98765 43210'}.</p>
  <div className="otpboxes">{d.map((x,i)=><input key={i} aria-label={`Digit ${i+1}`} ref={el=>refs.current[i]=el} className={err?'error':''} value={x} inputMode="numeric" autoComplete={i?'off':'one-time-code'}
   onChange={e=>change(i,e.target.value)} onKeyDown={e=>e.key==='Backspace'&&!d[i]&&i&&refs.current[i-1]?.focus()}/>)}</div>
  {err&&<div className="errtxt">{err}</div>}
  <p className="otpresend">Didn’t get a code? {secs?<span>Resend in 00:{String(secs).padStart(2,'0')}</span>:<button className="textlink" onClick={()=>{setSecs(30);setErr('');p.show('New code sent')}}>Resend</button>}</p>
  <button className="btn48 full" disabled={d.some(x=>!x)} onClick={()=>{if(d.join('')!=='123456')return setErr("⚠ That code didn't match. Try again.");
   if(p.otpNext==='dashboard'){saveSession({identity:p.identity,stage:'dashboard'});p.dash('hero')}
   else{upsertUser({phone:p.identity,provider:'phone'});saveSession({identity:p.identity,stage:'profile'});p.setModal('profile')}}}>Verify</button>
  <p className="demo">Demo code: 123456</p></div>}
function Profile(p){
 const f=p.profile,set=(k,v)=>p.setProfile({...f,[k]:v}),[err,setErr]=useState(''),[photoErr,setPhotoErr]=useState(''),[userTouched,setUserTouched]=useState(false);
 const own=findUser(p.identity);
 const takenNames=['aanya','maya','admin','creators','support',...loadUsers().map(u=>u.username).filter(Boolean).filter(n=>!own||n!==own.username)];
 const taken=userTouched&&takenNames.includes(f.user);
 const fieldsFilled=f.first.trim()&&f.last.trim()&&f.user.trim()&&!taken;
 const fn=f.first.trim().toLowerCase().replace(/[^a-z0-9]/g,'')||f.user,ln=f.last.trim().toLowerCase().replace(/[^a-z0-9]/g,'');
 const chips=fn?[`${fn}.${ln||'creator'}`,`${fn}_${ln?ln[0]:'x'}`,`its${fn}`]:[];
 const photo=e=>{const file=e.target.files?.[0];e.target.value='';if(!file)return;
  if(!['image/png','image/jpeg'].includes(file.type)||file.size>5*1024*1024){setPhotoErr({msg:'This file is too large. Please use a PNG or JPG under 5MB.',left:true});return}
  setPhotoErr('');const r=new FileReader();r.onload=()=>{set('photo',r.result);p.setModal('crop')};r.readAsDataURL(file)};
 return <form className="profileform" onSubmit={e=>{e.preventDefault();if(taken)return;if(!f.photo){setPhotoErr('A profile photo is required');return}
  const patch={first:f.first.trim(),last:f.last.trim(),username:f.user,photo:f.photo==='demo'?null:f.photo};
  upsertUser(p.identity&&p.identity.includes('@')?{email:p.identity,...patch}:{phone:p.identity,...patch});
  saveSession({identity:p.identity,stage:'dashboard'});p.setModal('website')}}>
  <h2 className="authh">Complete your profile</h2><p className="authsub">This is how fans will see you.</p>
  <div className={'avatarpick'+(photoErr?' error':'')}>{f.photo&&f.photo!=='demo'?<img src={f.photo} alt="Profile photo"/>:<span aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg></span>}
   {!(f.photo&&f.photo!=='demo')&&<label className="plusbadge" aria-label="Add profile photo">+<input type="file" hidden onChange={photo}/></label>}</div>
  {photoErr&&<div className={'photoerr'+(photoErr.left?' left':'')} role="alert">⚠ {photoErr.msg||photoErr}</div>}
  {f.photo&&f.photo!=='demo'&&<label className="replacephoto">Replace Photo<input type="file" hidden onChange={photo}/></label>}
  <div className="namegrid"><label className="fieldlabel">First Name<input className="input54" placeholder="First name" value={f.first} onChange={e=>set('first',e.target.value)}/></label>
   <label className="fieldlabel">Last Name<input className="input54" placeholder="Last name" value={f.last} onChange={e=>set('last',e.target.value)}/></label></div>
  <label className="fieldlabel usernamefield">Username<input className={'input54'+(taken?' error':'')} placeholder="Choose a username" value={f.user} onChange={e=>{setUserTouched(true);set('user',e.target.value.toLowerCase().replace(/\s/g,''))}}/></label>
  {taken?<><div className="errtxt">⚠ This username is already taken. Try:</div>
   <div className="userchips">{chips.map(c=><button type="button" key={c} onClick={()=>set('user',c)}>{c}</button>)}</div></>:err&&<div className="errtxt">{err}</div>}
  <div className="usernameurl">creators.app/{f.user||'username'}</div>
  <button className={'btn48 full'+(!f.photo&&fieldsFilled?' darkgrey':'')} disabled={!(f.first.trim()&&f.last.trim()&&f.user.trim())}>Continue</button></form>}
function ImgIcon({size}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L6 21"/></svg>}
function Crop(p){
 const[zoom,setZoom]=useState(1.25),[pos,setPos]=useState({x:0,y:0}),[failed,setFailed]=useState(false),drag=useRef(null);
 const src=p.profile.photo&&p.profile.photo!=='demo'?p.profile.photo:IMG.aanya;
 const retry=e=>{const file=e.target.files?.[0];e.target.value='';if(!file)return;
  if(!['image/png','image/jpeg'].includes(file.type)||file.size>5*1024*1024){setFailed(true);return}
  const r=new FileReader();r.onload=()=>{setFailed(false);setPos({x:0,y:0});setZoom(1.25);p.setProfile({...p.profile,photo:r.result})};r.onerror=()=>setFailed(true);r.readAsDataURL(file)};
 if(failed)return <div className="cropform uploadfailed"><h2 className="authh">Upload failed</h2>
  <p className="authsub">Check your connection and try again.</p>
  <div className="failbox"><span className="failicon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg></span>
  <span>Upload failed</span></div>
  <div className="croprow"><button className="cropcancel" onClick={()=>{p.setProfile({...p.profile,photo:''});p.setModal('profile')}}>Cancel</button>
  <label className="btn48 savephoto tryagain">Try Again<input type="file" hidden onChange={retry}/></label></div></div>;
 const save=()=>{const img=new Image();img.onload=()=>{try{
   const S=360,R=280,out=600,c=document.createElement('canvas');c.width=out;c.height=out;const x=c.getContext('2d');
   const cover=Math.max(S/img.naturalWidth,S/img.naturalHeight)*zoom;
   const dw=img.naturalWidth*cover,dh=img.naturalHeight*cover;
   const dx=(S-dw)/2+pos.x,dy=(S-dh)/2+pos.y,k=out/R,off=(S-R)/2;
   x.fillStyle='#fff';x.fillRect(0,0,out,out);
   x.drawImage(img,(dx-off)*k,(dy-off)*k,dw*k,dh*k);
   p.setProfile({...p.profile,photo:c.toDataURL('image/jpeg',.92)});
  }catch(e){if(!p.profile.photo)p.setProfile({...p.profile,photo:'demo'})}
  p.setModal('profile');p.show('Photo saved')};
  img.onerror=()=>setFailed(true);
  img.src=src};
 return <div className="cropform"><h2 className="authh">Crop your photo</h2>
  <p className="authsub">For best results, use a PNG or JPG image at least 300 × 300px.</p>
  <div className="croparea" onPointerDown={e=>{drag.current={x:e.clientX-pos.x,y:e.clientY-pos.y};e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerMove={e=>drag.current&&setPos({x:e.clientX-drag.current.x,y:e.clientY-drag.current.y})} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
   <img src={src} alt="Profile photo" draggable={false} onError={()=>setFailed(true)} style={{transform:`translate(${pos.x}px,${pos.y}px) scale(${zoom})`}}/>
   <div className="cropring"/></div>
  <div className="zoomrow"><ImgIcon size={14}/><input aria-label="Zoom" type="range" min="1" max="2" step=".01" value={zoom} onChange={e=>setZoom(+e.target.value)}/><ImgIcon size={18}/></div>
  <div className="croprow"><button className="cropcancel" onClick={()=>p.setModal('profile')}>Cancel</button>
  <button className="btn48 savephoto" onClick={save}>Save Photo</button></div></div>}
function Website(p){
 const s=p.site;
 const user=p.profile.user||'aanya';
 const tile=(cls='')=><i className={cls}><ImgIcon size={13}/></i>;
 const benefits=[['img','Post exclusive content for your subscribers'],['card','Sell memberships & one-off unlocks'],['link','Replace every other bio link with this one']];
 return <div className="websitepage"><h2 className="websitetitle">Here's your website</h2><p className="websitesub">Preview and customize the look — you can always change this later.</p>
 <div className="websitegrid"><div className="sitepreview" style={{'--theme':s.color[1],fontFamily:`'${s.font}',Inter,sans-serif`}}>
   <div className="browserbar"><span className="dots" aria-hidden="true"><i/><i/><i/></span><span className="urlpill">creators.app/{user}</span></div>
   <div className="previewhead"><span className="on">Home</span><span>Exclusive</span><span className="spacer"/><span className="loginlink">Log In</span><b>Join</b><span className="shareicon" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg></span></div>
   <div className="previewbody">
    <aside className="profilecol">
     <div className="profilecard">
      <div className="profilecover"><img src="/images/maya-cover.jpg" alt="Yoga at sunset"/></div>
      <div className="profileavatar"><img src="/images/maya-avatar.jpg" alt="Maya Chen"/></div>
      <b className="profilename">Maya Chen <span aria-label="verified">⊘</span></b>
      <p className="profilebio">Yoga teacher &amp; wellness coach · slow living advocate. Sharing what's helping me build a life that feels good, one mindful step at a time <a>see more</a></p>
      <div className="profilebtns"><button className="themebtn">Send Enquiry</button><button className="ghostbtn">Connect <span>⌄</span></button></div>
     </div>
     <div className="highlights"><label>Highlights</label><div>{['Yoga','Recipes','Studio','Q&A','Travel','Tips'].map(h=><span key={h}><i/>{h}</span>)}</div></div>
    </aside>
    <section className="previewfeed">
     <div className="previewtabs"><span className="on">All</span><span>Members Only</span><span>Public</span></div>
     <div className="previewsec">Recent</div><div className="previewpinned">☆ Pinned&nbsp;&nbsp;1h ago</div>
     <div className="tilegrid">{tile('big')}{tile()}{tile()}{tile()}<i className="dark">+3</i></div>
     <p className="previewcaption">Sunday market haul + what's in my studio bag this week</p>
     <div className="postmeta">2h ago</div>
     <p className="previewpost">Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies, rest is a practice not a reward, and the...</p>
     <div className="seemore">see more</div>
     <div className="postmeta">5h ago</div>
     <div className="tilegrid second">{tile('big')}{tile()}{tile()}</div>
     <p className="previewcaption">Studio shoot</p>
     <div className="postmeta last">18h ago</div>
    </section>
    <aside className="previewside">
     <div className="liveqa"><small>● UPCOMING EVENT</small><b>Live Q&amp;A: Building a Slow Morning Routine</b><em>Sat, Nov 15 · 8:00 AM</em><span>Set Reminder</span><div className="eventdots"><i className="on"/><i/><i/></div></div>
     <div className="subhead"><span>Subscriptions</span><a>View all ›</a></div>
     <div className="subcard"><span>Community</span><b>₹199<small> /mo</small></b><small>Community posts &amp; Lives</small><button>Subscribe</button></div>
     <div className="subcard"><span>Inner Circle</span><b>₹599<small> /mo</small></b><small>Everything + 1:1 access</small><button>Subscribe</button></div>
    </aside>
   </div><div className="previewscroll" aria-hidden="true"/></div>
  <div className="siteright">
   <div className="makecard"><h2>Make it yours</h2><p>Pick a look for your site. You can change this anytime.</p>
    <label className="flabel">Color</label><div className="swatches">{COLORS.map(c=><button key={c[0]} className={s.color[0]===c[0]?'on':''} onClick={()=>p.setSite({...s,color:c})}><i style={{background:c[1]}}/>{c[0]}</button>)}</div>
    <label className="flabel">Font</label><div className="fontrows">{FONTS.map(f=><button key={f} className={s.font===f?'on':''} style={{fontFamily:`'${f}',Inter,sans-serif`}} onClick={()=>p.setSite({...s,font:f})}><span>Aa</span>{f}</button>)}</div></div>
   <div className="benefitcard">{benefits.map(([icon,text])=><div key={text} className="benefitrow">{icon==='img'?<ImgIcon size={17}/>:icon==='card'?<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>:<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M10 14a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>}<span>{text}</span></div>)}</div>
  </div></div>
 <div className="websiteactions">
  <button className="completebtn" onClick={()=>p.setBuilding(true)}>Complete Building the Website</button>
  <button className="skipbtn" onClick={()=>p.dash('hero','Welcome — your dashboard is ready')}>Skip to Dashboard</button>
 </div></div>}
function Building(p){
 const[pct,setPct]=useState(12);
 useEffect(()=>{if(new URLSearchParams(location.search).get('demo')==='building'){setPct(68);return}
  const t=setInterval(()=>setPct(v=>{if(v>=100){clearInterval(t);setTimeout(()=>p.dash('hero',`Your website is live — creators.app/${p.profile.user||'aanya'}`),400);return 100}return Math.min(100,v+11)}),220);return()=>clearInterval(t)},[]);
 return <div className="building"><div className="buildring" style={{background:`conic-gradient(#592EFF ${pct*3.6}deg,#ECEDE8 0)`}}><span>{pct}%</span></div>
  <h2 className="authh">Building your website</h2><p className="authsub">Publishing creators.app/{p.profile.user||'aanya'}…</p></div>}

function CopyModal({week,from,close,apply}){
 const same=i=>week[i].on===week[from].on&&JSON.stringify(week[i].intervals)===JSON.stringify(week[from].intervals);
 const sameDays=DAYS.map((d,i)=>i).filter(i=>i!==from&&same(i));
 const[targets,setTargets]=useState(()=>{const wk=[0,1,2,3,4].filter(i=>i!==from&&!same(i));return wk.length?wk:[5].filter(i=>i!==from&&!same(i))});
 const toggle=i=>setTargets(t=>t.includes(i)?t.filter(x=>x!==i):[...t,i].sort());
 const fmt=iv=>`${iv.s} – ${iv.e.replace(/ (AM|PM)$/,m=>iv.s.endsWith(m.trim())?'':m)}`;
 const list=arr=>{const n=arr.map(i=>DAYS[i].slice(0,3));return n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0]};
 return <div className="copyoverlay" onClick={close}><div className="copypop" style={{top:Math.min(356+from*72,560)}} onClick={e=>e.stopPropagation()}>
  <h3>Copy {DAYS[from]}’s hours to</h3><p className="copytimes">{week[from].intervals.map(fmt).join(', ')||'Unavailable'}</p>
  {sameDays.length>0&&<div className="samebanner">{list(sameDays)} already have these hours — nothing to copy there.</div>}
  {DAYS.map((d,i)=>i!==from&&<label key={d} className={'copyrow2'+(same(i)?' same':'')}>
   <input type="checkbox" disabled={same(i)} checked={same(i)||targets.includes(i)} onChange={()=>toggle(i)}/><i aria-hidden="true">{(same(i)||targets.includes(i))?'✓':''}</i>{d}
   {same(i)?<small>Same hours</small>:!week[i].on&&<small>Turns it on</small>}</label>)}
  <p className="copyreplace">Replaces the hours on the days you pick.</p>
  <div className="copybtns"><button className="cancelbtn" onClick={close}>Cancel</button>
  <button className="copyconfirm" disabled={!targets.length} onClick={()=>apply(targets)}>{targets.length===1?`Copy to ${DAYS[targets[0]]}`:`Copy to ${targets.length} days`}</button></div></div></div>}
function UnavailableModal({close,add,show,existing}){
 const[start,setStart]=useState(20),[end,setEnd]=useState(22),[label,setLabel]=useState('Goa shoot');
 const[cur,setCur]=useState(new Date(2026,9,1));
 const y=cur.getFullYear(),mo=cur.getMonth(),days=new Date(y,mo+1,0).getDate();
 const first=(new Date(y,mo,1).getDay()+6)%7; // Monday-first
 const isOct=y===2026&&mo===9;
 const blocked=d=>isOct&&d>=15&&d<=18, past=d=>isOct&&d<12;
 const pick=d=>{if(blocked(d)||past(d))return;if(start===null||end!==null||d<start){setStart(d);setEnd(null)}else setEnd(d)};
 const dow=d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(y,mo,d).getDay()];
 const mon=cur.toLocaleString('en',{month:'short'});
 const n=end?end-start+1:1, warn=isOct&&start!==null&&start<=22&&(end||start)>=21;
 return <div className="overlay unoverlay" onClick={close}><div className="unmodal2" onClick={e=>e.stopPropagation()}>
  <button className="unx" aria-label="Close" title="Close" onClick={close}>×</button>
  <h2>Add unavailable days</h2><p className="unsub">Pick the days you’re not available. No one can book you on these days.</p>
  <div className="calbox"><div className="calhead2"><button aria-label="Previous month" onClick={()=>setCur(new Date(y,mo-1,1))}>‹</button>
   <b>{cur.toLocaleString('en',{month:'long',year:'numeric'})}</b>
   <button aria-label="Next month" onClick={()=>setCur(new Date(y,mo+1,1))}>›</button></div>
   <div className="calendar2">{['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=><span key={d} className="caldow2">{d}</span>)}
   {Array(first).fill(0).map((_,i)=><span key={'e'+i}/>)}
   {Array.from({length:days},(_,i)=>i+1).map(d=>{const inR=start!==null&&end!==null&&d>start&&d<end;
    return <button key={d} disabled={blocked(d)||past(d)} className={(d===start?'selstart ':'')+(d===end?'selend ':'')+(inR?'inrange ':'')+(blocked(d)||past(d)?'grey':'')} onClick={()=>pick(d)}>{d}</button>})}</div>
   {isOct&&<p className="calnote">Oct 15–18 is already unavailable (Travelling)</p>}</div>
  {start!==null&&<div className="rangesummary"><SideIcon n="Bookings"/>{dow(start)}, {mon} {start}{end?` – ${dow(end)}, ${mon} ${end}`:''} · {n} day{n>1?'s':''} unavailable</div>}
  <label className="unlabel">Note for yourself (optional)</label>
  <input className="uninput" value={label} onChange={e=>setLabel(e.target.value)} placeholder="e.g. Goa shoot"/>
  {warn&&<div className="warnbox"><b>⚠&nbsp; 2 booked calls fall on these days</b>
   <div className="warnrow"><b>Ananya Rao</b><span>Wed, Oct 21 · 6:00 PM · Voice</span></div>
   <div className="warnrow"><b>Mamaearth</b><span>Thu, Oct 22 · 2:00 PM · Video</span></div>
   <p>These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p></div>}
  <div className="unbtns"><button className="cancelbtn" onClick={close}>Cancel</button>
  <button className="copyconfirm" disabled={start===null} onClick={()=>{const range=end?`${start}–${end}`:`${start}`;if(existing.some(u=>u.range===range))return show('Those days are already blocked');add({date:`OCT ${range}`,range,label})}}>Add unavailable days</button></div></div></div>}
function DeclineModal({req,close,confirm}){
 const[reason,setReason]=useState('I’m not available then'),[msg,setMsg]=useState(''),[sendLink,setSendLink]=useState(true);
 const first=req.name.split(' ')[0];
 return <div className="overlay" onClick={close}><div className="declinemodal2" onClick={e=>e.stopPropagation()}>
  <button className="unx" aria-label="Close" title="Close" onClick={close}>×</button>
  <h2>Decline {first}’s request?</h2><p className="declinesub">{req.when.split(' – ')[0]} PM · {req.service} · ₹{req.price.toLocaleString('en-IN')}</p>
  <label className="unlabel">Reason</label>
  <div className="reasonchips">{['I’m not available then','Not something I offer','Fully booked this week','Other'].map(r=><button type="button" key={r} className={reason===r?'on':''} onClick={()=>setReason(r)}>{r}</button>)}</div>
  <label className="unlabel">Message for {first} <span className="optgrey">(optional)</span></label>
  <p className="msghint">{first} will see this. A short note on why helps.</p>
  <div className="msgwrap"><textarea maxLength={300} placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`} value={msg} onChange={e=>setMsg(e.target.value)}/>
  <span className="charcount2">{msg.length} / 300</span></div>
  <label className="sendlinkrow"><input type="checkbox" checked={sendLink} onChange={e=>setSendLink(e.target.checked)}/><i aria-hidden="true">{sendLink?'✓':''}</i>
   <span><b>Send my booking link so {first} can pick another time</b><small>They’ll see your open times for the next 30 days.</small></span></label>
  <div className="refundnote2"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>{first} gets her ₹{req.price.toLocaleString('en-IN')} back automatically. The slot opens up for others.</div>
  <div className="unbtns"><button className="cancelbtn" onClick={close}>Cancel</button>
  <button className="declineconfirm" onClick={confirm}>Decline request</button></div></div></div>}
function Drawer({req,close,accept,decline,join}){
 const first=req.name.split(' ')[0];
 return <div className="overlay drawerbg" onClick={close}><aside className="drawer500" onClick={e=>e.stopPropagation()}>
  <button className="xbtn" aria-label="Close details" title="Close" onClick={close}>×</button>
  <div className="drawerhead"><span className="draweravatar">{req.ini}</span><div><h2>{req.name}</h2>
   <p className="drawerhandle">{req.handle.split(' · ')[0]} · Fan since Aug 2026</p>
   <div className="drawerpills"><span>{req.id===1?'First-time booking':req.handle.split(' · ')[1]||'Returning fan'}</span>{req.respond&&<span className="amber">◷ Respond in {req.respond}</span>}</div></div></div>
  <div className="drawerrows">
  <div><span className="rowicon"><KindIcon kind={req.kind}/></span><div><small>Call</small><b>{req.service.replace('·','call ·')}</b></div></div>
  <div><span className="rowicon"><SideIcon n="Bookings"/></span><div><small>When</small><b>{req.when}{req.status==='pending'?' IST':''}</b>{req.id===1&&<p>1 other request for this time — the first one you accept gets the slot</p>}</div></div>
  <div><span className="rowicon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></span><div><small>Payment</small><b>₹{req.price.toLocaleString('en-IN')} paid</b><p>Held safely until you accept. Refunded to {first} automatically if you decline.</p></div></div></div>
  <div className="drawermsg"><small>Message from {first}</small><p>“{req.note}”</p></div>
  <div className="drawerfoot">{req.status==='pending'?<><button className="drawerdecline" onClick={decline}>Decline</button>
   <button className="draweraccept" onClick={accept}>Accept</button></>
   :req.status==='upcoming'&&<button className="draweraccept" onClick={join}>Join now</button>}</div></aside></div>}
function LiveCall({req,close,show}){
 const[secs,setSecs]=useState(120),[muted,setMuted]=useState(false),[cam,setCam]=useState(true);
 useEffect(()=>{const t=setInterval(()=>setSecs(s=>s+1),1000);return()=>clearInterval(t)},[]);
 return <div className="overlay dark"><div className="livemodal"><div className="livehead"><span className="livedot">● LIVE</span>
  <b>{req.service} with {req.name}</b><span>{String(Math.floor(secs/60)).padStart(2,'0')}:{String(secs%60).padStart(2,'0')}</span></div>
  <div className="stage"><span className="avatar42 huge"><img src={req.img} alt={req.name}/></span><b>{req.name}</b><small>{cam?'Camera on':'Camera off'} · {muted?'You are muted':'You are unmuted'}</small></div>
  <div className="livecontrols"><button onClick={()=>setMuted(!muted)}>{muted?'Unmute':'Mute'}</button>
  <button onClick={()=>setCam(!cam)}>{cam?'Camera off':'Camera on'}</button>
  <button className="end" onClick={()=>{close();show('Call ended')}}>End call</button></div></div></div>}
