'use client';
import {useEffect,useRef,useState} from 'react';
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const TIMES=[];for(let h=0;h<24;h++)for(const m of[0,30])TIMES.push(`${h%12||12}:${m?'30':'00'} ${h<12?'AM':'PM'}`);
const mins=t=>{let[a,b]=t.split(' '),[h,m]=a.split(':').map(Number);if(b==='PM'&&h!==12)h+=12;if(b==='AM'&&h===12)h=0;return h*60+m};
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
const defaultWeek=()=>DAYS.map((day,i)=>({day,on:i<6,intervals:i<5?[{s:'10:00 AM',e:'1:00 PM'},{s:'3:00 PM',e:'6:00 PM'}]:i===5?[{s:'11:00 AM',e:'2:00 PM'}]:[]}));
const IMG={landing:'/images/landing.jpg',priya:'/images/priya.jpg',kabir:'/images/kabir.jpg',ananya:'/images/ananya.jpg',karina:'/images/karina.jpg',aanya:'/images/aanya.jpg',banner:'/images/banner.jpg',market:'/images/market.jpg',travel:'/images/travel.jpg',food:'/images/food.jpg'};
const seed=[
{id:1,name:'Priya Sharma',ini:'PS',img:IMG.priya,service:'Video · 30 min',handle:'@priya.wellness · First-time booking',when:'Thu, Oct 8 · 4:00 PM IST',price:1500,status:'pending',respond:'22h',note:'Excited to chat about my wellness routine — first time booking!'},
{id:2,name:'Kabir Mehta',ini:'KM',img:IMG.kabir,service:'Video · 30 min',handle:'@kabir.creates',when:'Today · 4:00 PM',price:999,status:'upcoming',note:'Quick review of my content plan.'},
{id:3,name:'Ananya Iyer',ini:'AI',img:IMG.ananya,service:'Video · 30 min',handle:'@ananya.iyer',when:'Tomorrow, 6:30 PM',price:1799,status:'pending',respond:'31h',note:'Growing my channel and pricing my first offer.'}];
const COLORS=[['Purple','#5B2EFF'],['Charcoal','#353241'],['Orange','#F97316'],['Red','#EF4444']];
const FONTS=['Geist','Figtree','DM Sans','Urbanist'];

export default function Page(){
 const[screen,setScreen]=useState('landing'),[modal,setModal]=useState(null),[mode,setMode]=useState('join');
 const[method,setMethod]=useState('email'),[identity,setIdentity]=useState(''),[otpNext,setOtpNext]=useState('profile');
 const[toast,setToast]=useState(''),[tab,setTab]=useState('Bookings'),[view,setView]=useState('hero');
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
 useEffect(()=>{const d=new URLSearchParams(location.search).get('demo');if(!d)return;
  if(d==='login'){setMode('signin');setModal('entry')}else if(d==='phone'){setMethod('phone');setModal('entry')}
  else if(d==='profile-filled'){setProfile({first:'Aanya',last:'Kapoor',user:'aanya',photo:IMG.aanya});setModal('profile')}
  else if(d==='otp'){setMethod('phone');setIdentity('+91 98765 43210');setModal('otp')}
  else if(['password','reset','reset-sent','create-password','profile','crop','website'].includes(d)){setIdentity(d==='create-password'?'new.creator@example.com':'aanya@example.com');setModal(d)}
  else if(d==='building'){setModal('website');setBuilding(true)}
  else if(['dashboard','availability','calls','decline','unavailable','unsaved','drawer'].includes(d)){setScreen('dashboard');
   setView(d==='availability'||d==='unavailable'||d==='unsaved'?'availability':d==='dashboard'?'hero':'calls');
   if(d==='decline')setDecline(seed[0]);if(d==='drawer')setDrawer(seed[0]);if(d==='unavailable')setShowUn(true);
   if(d==='unsaved'){setWeek(w=>w.map((x,i)=>i?x:{...x,intervals:[{s:'10:30 AM',e:'1:00 PM'},x.intervals[1]]}));setUnsaved('Messages')}}},[]);
 const dash=(v='hero',msg)=>{setModal(null);setBuilding(false);setScreen('dashboard');setView(v);if(msg)show(msg)};
 const save=()=>{if(week.some(d=>d.on&&d.intervals.some(iv=>mins(iv.e)<=mins(iv.s)))){show('End time must be after start time');return false}
  setSaved(JSON.stringify(week));setSavedU(JSON.stringify(unavail));show('Availability saved · Your booked calls stay as they are');return true};
 const discard=()=>{setWeek(JSON.parse(saved));setUnavail(JSON.parse(savedU));show('Changes discarded')};
 const nav=t=>{if(dirty&&view==='availability'&&t!=='Bookings'){setUnsaved(t);return}setTab(t)};
 const switchView=v=>{if(dirty&&view==='availability'&&v!==view){setUnsaved('view:'+v);return}setView(v)};
 const P={modal,setModal,mode,method,setMethod,identity,setIdentity,profile,setProfile,site,setSite,building,setBuilding,dash,show,otpNext,setOtpNext};
 return <div className="frame1440">
  {screen==='landing'?<Landing open={m=>{setMode(m);setMethod('email');setIdentity('');setModal('entry')}} show={show}/>:<div className="dash">
   <Sidebar tab={tab} nav={nav} show={show}/>
   <main className="main1100">{tab!=='Bookings'?<div className="placeholder"><h1>{tab}</h1><p>Outside assignment scope — Bookings is built out.</p><button className="btn48" onClick={()=>setTab('Bookings')}>Go to Bookings</button></div>:
   <Bookings view={view} switchView={switchView} week={week} setWeek={setWeek} unavail={unavail} setUnavail={setUnavail}
    dirty={dirty} save={save} discard={discard} setCopyFrom={setCopyFrom} setShowUn={setShowUn} calls={calls} show={show} setUnsavedPricing={()=>setUnsaved('pricing')}
    accept={r=>{setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'upcoming'}:x));show(`Accepted — ${r.name} has been notified`)}}
    setDecline={setDecline} setDrawer={setDrawer} setLive={setLive} setCancelAll={setCancelAll} travelling={travelling} setTravelling={setTravelling} notify={notify} setNotify={setNotify}/>}</main></div>}
  {modal&&<Auth {...P}/>}
  {copyFrom!==null&&<CopyModal week={week} from={copyFrom} close={()=>setCopyFrom(null)} apply={ts=>{setWeek(w=>w.map((d,i)=>ts.includes(i)?{...d,on:week[copyFrom].on,intervals:week[copyFrom].intervals.map(x=>({...x}))}:d));setCopyFrom(null);show(`Copied to ${ts.map(i=>DAYS[i].slice(0,3)).join('–')} · skipped Sun (unavailable)`)}}/>}
  {showUn&&<UnavailableModal close={()=>setShowUn(false)} add={u=>{setUnavail([...unavail,u]);setShowUn(false);show('Unavailable days blocked')}} show={show} existing={unavail}/>}
  {unsaved&&<div className="overlay"><div className="modal560 unsaved"><h2>Save changes to availability?</h2><p>{unsaved==='pricing'?'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.':'You changed your weekly hours. If you leave now, these changes won’t be saved.'}</p>
   <div className="rowbtns"><button className="btn48 outline" onClick={()=>{discard();const u=unsaved;setUnsaved(null);if(u.startsWith('view:'))setView(u.slice(5));else if(u!=='pricing')setTab(u)}}>Discard</button>
   <button className="btn48" onClick={()=>{if(save()){const u=unsaved;setUnsaved(null);if(u.startsWith('view:'))setView(u.slice(5));else if(u!=='pricing')setTab(u)}}}>{unsaved==='pricing'?'Save availability':'Save and leave'}</button></div>
   <button className="textlink centerlink" onClick={()=>setUnsaved(null)}>{unsaved==='pricing'?'Stay on Availability':'Keep editing'}</button></div></div>}
  {decline&&<DeclineModal req={decline} close={()=>setDecline(null)} confirm={()=>{setCalls(c=>c.map(x=>x.id===decline.id?{...x,status:'declined'}:x));const r=decline;setDecline(null);show(`Request declined · ${r.name.split(' ')[0]} is refunded ₹${r.price.toLocaleString('en-IN')}`,()=>setCalls(c=>c.map(x=>x.id===r.id?{...x,status:'pending'}:x)))}}/>}
  {drawer&&<Drawer req={drawer} close={()=>setDrawer(null)} accept={()=>{setCalls(c=>c.map(x=>x.id===drawer.id?{...x,status:'upcoming'}:x));setDrawer(null);show(`Accepted — ${drawer.name} has been notified`)}} decline={()=>{setDecline(drawer);setDrawer(null)}} join={()=>{setLive(drawer);setDrawer(null)}}/>}
  {cancelAll&&<div className="overlay" onClick={()=>setCancelAll(false)}><div className="modal560 unsaved" onClick={e=>e.stopPropagation()}><h2>Cancel all upcoming calls?</h2><p>Every upcoming call will be cancelled and each fan refunded in full.</p>
   <div className="rowbtns"><button className="btn48 outline" onClick={()=>setCancelAll(false)}>Keep calls</button>
   <button className="btn48 danger" onClick={()=>{setCalls(c=>c.map(x=>x.status==='upcoming'?{...x,status:'cancelled'}:x));setCancelAll(false);show('All upcoming calls cancelled · fans refunded')}}>Cancel all calls</button></div></div></div>}
  {live&&<LiveCall req={live} close={()=>setLive(null)} show={show}/>}
  {toast&&<div className="toast">{toast}{toastUndo&&<button onClick={()=>{toastUndo();setToast('');setToastUndo(null)}}>Undo</button>}</div>}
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

function Sidebar({tab,nav,show}){
 const groups=[['OVERVIEW',[['⌂','Home'],['▦','Bookings'],['✉','Messages'],['↗','Analytics']]],
 ['MAIN',[['◆','Brands & Work',3],['⚡','DM Automation'],['◷','Scheduling Posts']]],
 ['MORE',[['▣','Wallet & Earnings'],['◉','Learn & Earn']]]];
 return <aside className="sidebar"><div className="sidebrand">Creators.app</div>
  <div className="yourweb"><span>YOUR WEBSITE</span><button onClick={()=>{navigator.clipboard?.writeText('https://creators.app/aanya').catch(()=>{});show('Link copied — creators.app/aanya')}}><i><img src={IMG.aanya} alt=""/></i>creators.app/aanya <em>›</em></button></div>
  <nav>{groups.map(([g,items])=><div className="sidegroup" key={g}><div className="grouplabel">{g}</div>
   {items.map(([ic,n,b])=><button key={n} className={tab===n?'on':''} onClick={()=>nav(n)}><span>{ic}</span>{n}{b&&<em className="badge3">{b}</em>}</button>)}</div>)}</nav>
  <div className="sideuser"><span className="avatar42"><img src={IMG.karina} alt="Karina Dang"/></span><div><b>Karina Dang</b><small>karinadang.design@gmail.com</small></div><span>⌄</span></div></aside>}

function Bookings(p){
 if(p.view==='hero')return <div className="bookpage"><Head view={p.view} sw={p.switchView}/>
  <section className="hero390"><div className="herocopy"><div className="heroeyebrow">BOOKINGS · 1:1 CALLS</div>
   <h2>Get paid for your time, and let brands come to you</h2><p>Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
   <button className="getstarted" onClick={()=>p.switchView('availability')}>Set up bookings ↗</button><div className="herocaption">Takes about 3 minutes. Nothing goes live until you share your link.</div></div>
   <div className="nikepill">Nike wants a collab call</div><div className="priyacard"><span className="avatar42"><img src={IMG.priya} alt="Priya Sharma"/></span><div><b>Priya Sharma</b><small>Video · 30 min · Thu 6:00 PM</small></div><strong>₹1,500</strong><div className="priyabtns"><button onClick={()=>p.switchView('calls')}>Decline</button><button className="acc" onClick={()=>p.switchView('calls')}>Accept</button></div></div></section>
  <section className="stepscard"><div className="stepshead"><span><mark>GET STARTED</mark> · 2 STEPS + 2s OPTIONAL</span><span className="stepsprog">0 of 2 done <i><b/></i></span></div><div className="stepscols"><article><em>1</em><div><h3>Set your hours &amp; prices</h3><p>Pick when people can book you and what each call costs — all on one page.</p><button className="btn48 smallbtn" onClick={()=>p.switchView('availability')}>Set hours &amp; prices</button></div></article><article><em>2</em><div><h3>Let AI take brand calls <span className="optpill">Optional</span></h3><p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p></div></article></div></section></div>;
 if(p.view==='availability')return <Availability {...p}/>;
 return <Calls {...p}/>}

function Head({view,sw,save,dirty,pricing}){
 return <header className="pagehead">{view==='availability'&&<button className="backlink" onClick={()=>sw('hero')}>← Bookings</button>}<div><h1>{view==='availability'?'Availability':'Bookings'}</h1>
  <p>{view==='availability'?'Set when people can book you, and what your calls cost.':view==='hero'?'Get booked for 1:1 calls by fans and brands.':'Manage 1:1 call requests from fans and brands, and your upcoming calls.'}</p></div>
  {view==='availability'?<div className="headright"><span className="tzpill">Asia/Kolkata (IST) ⌄</span><button className={'savebeige'+(dirty?' dirty':'')} onClick={save}>Save availability</button></div>:view==='calls'?<button className="managebtn" onClick={()=>sw('availability')}>Manage availability &amp; Pricing</button>:null}
  {view!=='hero'&&<div className="tabs">{view==='availability'?<><button className="on">Availability</button><button onClick={pricing}>🏷 Pricing</button></>
   :<><button className={view==='calls'?'on':''} onClick={()=>sw('calls')}>Calls</button><button onClick={()=>sw('availability')}>Availability</button></>}</div>}</header>}

function Availability(p){
 const upd=(i,patch)=>p.setWeek(w=>w.map((d,j)=>j===i?{...d,...patch}:d));
 const updIv=(i,k,patch)=>p.setWeek(w=>w.map((d,j)=>j===i?{...d,intervals:d.intervals.map((iv,x)=>x===k?{...iv,...patch}:iv)}:d));
 return <div className="bookpage"><Head view="availability" sw={p.switchView} save={p.save} dirty={p.dirty} pricing={()=>p.dirty?p.setUnsavedPricing():p.show('Pricing is set with your hours — save availability to update call prices')}/>
 <div className="availgrid"><section className="availleft"><div className="cardhead"><div><h3>Weekly hours</h3><p>Your regular schedule. You can pause, add hours, or block specific days any time.</p></div></div>
  {p.week.map((d,i)=><div className="dayrow" key={d.day}><label className="switch"><input type="checkbox" checked={d.on} onChange={e=>upd(i,{on:e.target.checked,intervals:e.target.checked&&!d.intervals.length?[{s:'10:00 AM',e:'1:00 PM'}]:d.intervals})}/><i/></label>
   <b className="dayname">{d.day}</b>
   {d.on?<div className="intervals">{d.intervals.map((iv,k)=><div className="interval" key={k}>
     <select aria-label={`${d.day} start time`} value={iv.s} onChange={e=>updIv(i,k,{s:e.target.value})}>{TIMES.map(t=><option key={t}>{t}</option>)}</select><span>–</span>
     <select aria-label={`${d.day} end time`} className={mins(iv.e)<=mins(iv.s)?'bad':''} value={iv.e} onChange={e=>updIv(i,k,{e:e.target.value})}>{TIMES.map(t=><option key={t}>{t}</option>)}</select>
     <button className="iconbtn" title="Remove" aria-label={`Remove ${d.day} hours`} onClick={()=>upd(i,{intervals:d.intervals.filter((_,x)=>x!==k)})}>🗑</button></div>)}
     <button className="addhours" onClick={()=>upd(i,{intervals:[...d.intervals,{s:'7:00 PM',e:'9:00 PM'}]})}>+ Add hours</button></div>
    :<span className="unavailtxt">Unavailable</span>}
   {d.on&&<button className="copybtn" title="Copy hours" aria-label={`Copy ${d.day} hours`} onClick={()=>p.setCopyFrom(i)}>Copy</button>}</div>)}
  <div className="hoursnote">ⓘ Changing hours only affects new bookings — calls already booked stay exactly as they are.</div>
  {p.dirty&&<div className="dirtybar"><span>● Unsaved changes</span><button className="textlink" onClick={p.discard}>Discard</button></div>}
 </section>
 <aside className="availright"><section className="sidecard bartercard"><h3>Barter collaborations</h3><p className="muted">Let brands offer products or services instead of cash for a call.</p><div className="rulerow"><span>Available to you — under 10,000 Instagram followers</span></div></section><section className="sidecard rulescard"><h3>Booking rules</h3>
   {[['Minimum notice','2 hours'],['Buffer between calls','15 min'],['Max bookings / day','6']].map(([a,b])=><div className="rulerow" key={a}><span>{a}</span><b className="rulepill">{b}</b></div>)}
   <button className="resetlink" onClick={()=>p.show('Booking rules reset to recommended')}>Reset to recommended</button></section>
  <section className="sidecard uncard"><h3>Unavailable days</h3><p className="muted" style={{marginBottom:14}}>Block days you’re travelling or taking a break.</p>{p.travelling&&<div className="travrow"><span><small>OCT 15–18</small><b>Travelling</b><small>Unavailable all day</small></span><button aria-label="Remove Travelling unavailable days" title="Remove" onClick={()=>{p.setTravelling(false);p.show('Travelling block removed')}}>×</button></div>}
   {p.unavail.map((u,i)=><div className="datechip" key={i}>{u.date}{u.label?' · '+u.label:''}<button aria-label={`Remove ${u.date}`} title="Remove" onClick={()=>p.setUnavail(p.unavail.filter((_,x)=>x!==i))}>✕</button></div>)}
   <button className="btn48 outline full" onClick={()=>p.setShowUn(true)}>+ Add unavailable days</button></section>
  </aside></div></div>}

function Calls(p){
 const pending=p.calls.filter(c=>c.status==='pending'),up=p.calls.filter(c=>c.status==='upcoming');
 return <div className="bookpage"><Head view="calls" sw={p.switchView}/>
 <section className="statsrow">{[['Pending requests','3','+2 from last week'],['Upcoming calls','5','+12 from last week'],['Earnings this month','₹18,450','+8% from last month'],['Profile views','1,240','+12 from last week']].map(([a,b,c])=><article key={a}><span>{a}</span><b>{b}</b><small>{c}</small></article>)}</section>
 <div className="callsgrid"><div className="callsleft"><div className="reqhead"><h3 className="sectiontitle">NEEDS YOUR RESPONSE <em>2</em></h3><span>Unanswered requests expire after 48h, or 2h before the call</span></div>
  {pending.map(r=><article className="request184" key={r.id}><div className="reqtop"><span className="avatar42"><img src={r.img} alt={r.name}/></span>
   <div><b>{r.name}</b><small>{r.service}</small><small>{r.handle}</small></div>
   <div className="reqprice"><strong>₹{r.price.toLocaleString('en-IN')}</strong><span>◷ Respond in {r.respond}</span></div></div>
   <div className="reqdate">{r.when}</div><p className="notepill">“{r.note}”</p><div className="reqfoot">
   <button className="viewlink" onClick={()=>p.setDrawer(r)}>View details</button>
   <button className="btn48 outline smallbtn" onClick={()=>p.setDecline(r)}>Decline</button>
   <button className="btn48 smallbtn" onClick={()=>p.accept(r)}>Accept</button></div></article>)}
  {p.calls.filter(c=>c.status==='declined').map(r=><div className="declinedrow" key={r.id}>{r.name} · Declined · refunded ₹{r.price.toLocaleString('en-IN')}</div>)}
  <h3 className="sectiontitle">Upcoming <em>3</em></h3>
  {up.map(r=><article className="upcoming88" key={r.id}><div className="dateblock"><small>Today</small><b>4:00</b></div><span className="avatar42"><img src={r.img} alt={r.name}/></span><div><b>{r.name}</b><small>{r.when} · {r.service} · ₹{r.price.toLocaleString('en-IN')}</small></div>
   <span className="startsin">Started 2 min ago</span><button className="btn48 outline smallbtn" onClick={()=>p.setDrawer(r)}>Details</button><button className="iconbtn" aria-label={`More options for ${r.name}`} title="More options">•••</button></article>)}
  <button className="cancelall" onClick={()=>p.setCancelAll(true)}>Cancel all upcoming calls</button></div>
 <aside className="callsright">{p.notify&&<div className="notifycard"><div><b>Upcoming call</b><small>Kabir Mehta · 30 min call · Starts in 15 min</small></div>
   <button onClick={()=>p.setLive(p.calls[1])}>Join</button><button className="notifyx" aria-label="Dismiss notification" onClick={()=>p.setNotify(false)}>×</button></div>}
  <div className="nextcall"><span className="livepill">● Live now</span><h3>Next call</h3>
  <div className="nextperson"><span className="avatar42 light"><img src={IMG.kabir} alt="Kabir Mehta"/></span><div><b>Kabir Mehta</b><small>Today · 4:00 PM · Video · 30 min</small><small>Started 2 min ago</small></div></div>
  <p>Kabir is waiting for you.</p><button className="joinnow" onClick={()=>p.setLive(p.calls[1])}>Join now</button>
  <button className="viewdetails" onClick={()=>p.setDrawer(p.calls[1])}>View details</button></div>
  <section className="sidecard aicard"><p>Your AI agent spoke with 2 brands — Zomato and Lenskart</p><button className="viewlink" onClick={()=>p.show('AI brand call summaries')}>View ›</button></section>
  <section className="sidecard linkcard"><h3>Your booking link</h3><div className="linkrow"><span>creators.app/aanya</span>
   <button onClick={()=>{navigator.clipboard?.writeText('https://creators.app/aanya').catch(()=>{});p.show('Link copied — creators.app/aanya')}}>Copy</button></div>
   <button className="viewlink" onClick={()=>p.show('Booking page preview')}>Preview booking page</button></section></aside></div></div>}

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
 const[err,setErr]=useState('');
 const submit=e=>{e.preventDefault();const v=p.identity.trim();
  if(p.method==='email'&&!emailOk(v)){setErr('⚠ Please enter a valid email address.');return}
  if(p.method==='phone'&&v.replace(/\D/g,'').length<10){setErr('⚠ Please enter a valid mobile number.');return}
  setErr('');if(p.method==='phone'){p.setOtpNext(p.mode==='signin'?'website':'profile');p.setModal('otp')}else p.setModal(p.mode==='signin'?'password':'create-password')};
 const valid=p.method==='email'?emailOk(p.identity):p.identity.replace(/\D/g,'').length>=10;
 return <form className="entryform" onSubmit={submit}><div className="entrytop">
  <div className="checkcircle" aria-hidden="true"></div><h2 className="authh">Welcome to Creators.app</h2>
  <p className="authsub">Please sign in or sign up below.</p>
  <div className="labelrow"><label>{p.method==='email'?'Email':'Mobile number'}</label>
   <button type="button" onClick={()=>{p.setMethod(p.method==='email'?'phone':'email');p.setIdentity('');setErr('')}}>
   {p.method==='email'?<><PhoneIcon/>Use Mobile Number</>:<><MailIcon/>Use Email</>}</button></div>
  <input aria-label={p.method==='email'?'Email':'Mobile number'} autoComplete={p.method==='email'?'email':'tel'} inputMode={p.method==='email'?'email':'tel'} className={'input54'+(err?' error':'')} value={p.identity} placeholder={p.method==='email'?'you@email.com':'+91 00000 00000'} onChange={e=>{p.setIdentity(e.target.value);setErr('')}} onBlur={()=>{const v=p.identity.trim();if(v&&p.method==='email'&&!emailOk(v))setErr('⚠ Please enter a valid email address.');if(v&&p.method==='phone'&&v.replace(/\D/g,'').length<10)setErr('⚠ Please enter a valid mobile number.')}}/>
  {err&&<div className="errtxt">{err}</div>}
  <button className="btn48 full entrybtn" disabled={!p.identity.trim()}>{p.method==='email'?'Continue with Email':'Send Code'}</button></div>
  {p.method==='email'&&<><div className="entrydivider"></div><div className="entrysocial">
   <button type="button" className="socialbtn" onClick={()=>{p.setIdentity('aanya@example.com');p.setModal(p.mode==='signin'?'website':'profile')}}><GoogleG/>Sign in with Google</button>
   <button type="button" className="socialbtn" onClick={()=>{p.setIdentity('aanya@icloud.com');p.setModal(p.mode==='signin'?'website':'profile')}}><Apple/>Sign in with Apple</button></div></>}
 </form>}
function PhoneIcon(){return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>}
function MailIcon(){return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>}
function GoogleG(){return <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>}
function Apple(){return <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.94 3.6 2.88 1.45-.06 2-.93 3.74-.93s2.24.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.81 1.1-1.61 1.56-3.17 1.58-3.25-.03-.02-3.04-1.17-3.07-4.59ZM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64Z"/></svg>}
function Pill({p}){return <div className="idpill"><span>{p.identity}</span><button type="button" onClick={()=>p.setModal('entry')}>Edit</button></div>}
function EyeIcon({off}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>{off&&<path d="m4 4 16 16"/>}</svg>}
function Password(p){
 const[pw,setPw]=useState(''),[show,setShow]=useState(false),[err,setErr]=useState('');
 return <form className="passform pwlogin" onSubmit={e=>{e.preventDefault();if(['wrong','incorrect'].includes(pw.trim().toLowerCase())){setErr('⚠ Incorrect password. Try again or reset it.');return}p.setModal('website')}}>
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
 return <form className="passform" onSubmit={e=>{e.preventDefault();if(ok)p.setModal('profile')}}>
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
  <button className="btn48 full" disabled={d.some(x=>!x)} onClick={()=>d.join('')==='123456'?p.setModal(p.otpNext==='website'?'website':'profile'):setErr("⚠ That code didn't match. Try again.")}>Verify</button>
  <p className="demo">Demo code: 123456</p></div>}
function Profile(p){
 const f=p.profile,set=(k,v)=>p.setProfile({...f,[k]:v}),[err,setErr]=useState(''),[photoErr,setPhotoErr]=useState('');
 const taken=['aanya','maya','admin','creators','support'].includes(f.user);
 const fieldsFilled=f.first.trim()&&f.last.trim()&&f.user.trim()&&!taken;
 const fn=f.first.trim().toLowerCase().replace(/[^a-z0-9]/g,'')||f.user,ln=f.last.trim().toLowerCase().replace(/[^a-z0-9]/g,'');
 const chips=fn?[`${fn}.${ln||'creator'}`,`${fn}_${ln?ln[0]:'x'}`,`its${fn}`]:[];
 const photo=e=>{const file=e.target.files?.[0];e.target.value='';if(!file)return;
  if(!['image/png','image/jpeg'].includes(file.type)||file.size>5*1024*1024){setPhotoErr({msg:'This file is too large. Please use a PNG or JPG under 5MB.',left:true});return}
  setPhotoErr('');const r=new FileReader();r.onload=()=>{set('photo',r.result);p.setModal('crop')};r.readAsDataURL(file)};
 return <form className="profileform" onSubmit={e=>{e.preventDefault();if(taken)return;if(!f.photo){setPhotoErr('A profile photo is required');return}p.setModal('website')}}>
  <h2 className="authh">Complete your profile</h2><p className="authsub">This is how fans will see you.</p>
  <div className={'avatarpick'+(photoErr?' error':'')}>{f.photo&&f.photo!=='demo'?<img src={f.photo} alt="Profile photo"/>:<span aria-hidden="true"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7A7A7A" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg></span>}
   {!(f.photo&&f.photo!=='demo')&&<label className="plusbadge" aria-label="Add profile photo">+<input type="file" hidden onChange={photo}/></label>}</div>
  {photoErr&&<div className={'photoerr'+(photoErr.left?' left':'')} role="alert">⚠ {photoErr.msg||photoErr}</div>}
  {f.photo&&f.photo!=='demo'&&<label className="replacephoto">Replace Photo<input type="file" hidden onChange={photo}/></label>}
  <div className="namegrid"><label className="fieldlabel">First Name<input className="input54" placeholder="First name" value={f.first} onChange={e=>set('first',e.target.value)}/></label>
   <label className="fieldlabel">Last Name<input className="input54" placeholder="Last name" value={f.last} onChange={e=>set('last',e.target.value)}/></label></div>
  <label className="fieldlabel usernamefield">Username<input className={'input54'+(taken?' error':'')} placeholder="Choose a username" value={f.user} onChange={e=>set('user',e.target.value.toLowerCase().replace(/\s/g,''))}/></label>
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
 return <div className="building"><div className="buildring" style={{background:`conic-gradient(#5B2EFF ${pct*3.6}deg,#ECEDE8 0)`}}><span>{pct}%</span></div>
  <h2 className="authh">Building your website</h2><p className="authsub">Publishing creators.app/{p.profile.user||'aanya'}…</p></div>}

function CopyModal({week,from,close,apply}){
 const[targets,setTargets]=useState([1,2,3,4,5].filter(i=>i!==from&&week[i].on));
 const toggle=i=>setTargets(t=>t.includes(i)?t.filter(x=>x!==i):[...t,i]);
 return <div className="overlay" onClick={close}><div className="modal560 copymodal" onClick={e=>e.stopPropagation()}>
  <h2>Copy {DAYS[from]}’s hours to</h2>
  {DAYS.map((d,i)=>i!==from&&<label key={d} className={'copyrow'+(i===6?' disabled':'')}>
   <input type="checkbox" disabled={i===6} checked={targets.includes(i)} onChange={()=>toggle(i)}/>{d}{i===6&&<small>Unavailable</small>}</label>)}
  <div className="rowbtns"><button className="btn48 outline" onClick={close}>Cancel</button>
  <button className="btn48" disabled={!targets.length} onClick={()=>apply(targets)}>Apply</button></div></div></div>}
function UnavailableModal({close,add,show,existing}){
 const[date,setDate]=useState(''),[end,setEnd]=useState(''),[label,setLabel]=useState('');
 const now=new Date(),[cur,setCur]=useState(new Date(now.getFullYear(),now.getMonth(),1));
 const days=new Date(cur.getFullYear(),cur.getMonth()+1,0).getDate(),first=new Date(cur.getFullYear(),cur.getMonth(),1).getDay();
 const iso=d=>`${cur.getFullYear()}-${String(cur.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
 const pick=d=>{const v=iso(d);if(!date||end||v<date){setDate(v);setEnd('')}else setEnd(v)};
 return <div className="overlay" onClick={close}><div className="modal560 unmodal" onClick={e=>e.stopPropagation()}>
  <h2>Add unavailable days</h2><p>Fans won’t be able to book you on these days.</p>
  <div className="calhead"><button onClick={()=>setCur(new Date(cur.getFullYear(),cur.getMonth()-1,1))}>‹</button>
   <b>{cur.toLocaleString('en',{month:'long',year:'numeric'})}</b>
   <button onClick={()=>setCur(new Date(cur.getFullYear(),cur.getMonth()+1,1))}>›</button></div>
  <div className="calendar">{['S','M','T','W','T','F','S'].map((d,i)=><span key={i} className="caldow">{d}</span>)}
   {Array(first).fill(0).map((_,i)=><span key={'e'+i}/>)}
   {Array.from({length:days},(_,i)=>i+1).map(d=>{const v=iso(d),past=v<now.toISOString().slice(0,10);return <button key={d} disabled={past} className={v===date||v===end?'on':date&&end&&v>date&&v<end?'range':''} onClick={()=>pick(d)}>{d}</button>})}</div>
  {date&&<p className="rangetxt">{end?`${date} – ${end}`:`${date} · pick an end date for a range`}</p>}
  <label className="flabel">Reason (optional)</label>
  <input className="input54" placeholder="e.g. Holiday" value={label} onChange={e=>setLabel(e.target.value)}/>
  <div className="rowbtns"><button className="btn48 outline" onClick={close}>Cancel</button>
  <button className="btn48" disabled={!date} onClick={()=>{const v=end?`${date} – ${end}`:date;if(existing.some(u=>u.date===v))return show('That date is already blocked');add({date:v,label})}}>Block days</button></div></div></div>}
function DeclineModal({req,close,confirm}){
 const[reason,setReason]=useState('I’m unavailable at this time'),[msg,setMsg]=useState('');
 return <div className="overlay" onClick={close}><div className="modal560 declinemodal" onClick={e=>e.stopPropagation()}>
  <h2>Decline {req.name.split(' ')[0]}’s request?</h2><p>{req.when} · {req.service} · ₹{req.price.toLocaleString('en-IN')}</p>
  <label className="flabel">Reason</label><div className="reasonchips">{['I’m unavailable at this time','Not the right fit','Other'].map(r=><button type="button" key={r} className={reason===r?'on':''} onClick={()=>setReason(r)}>{r}</button>)}</div>
  <label className="flabel">Message <span className="muted">(optional)</span></label>
  <textarea maxLength={300} placeholder="Add a message (optional)…" value={msg} onChange={e=>setMsg(e.target.value)}/>
  <div className="charcount">{msg.length}/300</div>
  <div className="refundnote">{req.name.split(' ')[0]} will be notified and refunded ₹{req.price.toLocaleString('en-IN')} automatically.</div>
  <div className="rowbtns"><button className="btn48 outline" onClick={close}>Cancel</button>
  <button className="btn48 danger" onClick={confirm}>Decline request</button></div></div></div>}
function Drawer({req,close,accept,decline,join}){
 return <div className="overlay drawerbg" onClick={close}><aside className="drawer500" onClick={e=>e.stopPropagation()}>
  <button className="xbtn" aria-label="Close details" title="Close" onClick={close}>✕</button><span className="avatar42 big"><img src={req.img} alt={req.name}/></span>
  <h2>{req.name}</h2><p className="muted">{req.handle} · Fan since Aug 2026</p>
  <div className="drawerpills"><span>First-time booking</span>{req.respond&&<span className="amber">◷ Respond in {req.respond}</span>}</div>
  <div className="drawerrows">
  <div><span>Call</span><b>{req.service.replace('·','call ·')}</b></div>
  <div><span>When</span><b>{req.when}</b><small>1 other request for this time — the first one you accept gets the slot</small></div>
  <div><span>Payment</span><b>₹{req.price.toLocaleString('en-IN')} paid</b><small>Held safely until you accept. Refunded to {req.name.split(' ')[0]} automatically if you decline.</small></div>
  <div><span>Status</span><b>{req.status[0].toUpperCase()+req.status.slice(1)}</b></div></div>
  <h3>Message from {req.name.split(' ')[0]}</h3><p className="notebox">“{req.note}”</p>
  {req.status==='pending'?<div className="rowbtns"><button className="btn48 outline" onClick={decline}>Decline</button>
  <button className="btn48" onClick={accept}>Accept</button></div>
  :req.status==='upcoming'&&<div className="rowbtns"><button className="btn48 danger" onClick={join}>Join now</button></div>}</aside></div>}
function LiveCall({req,close,show}){
 const[secs,setSecs]=useState(120),[muted,setMuted]=useState(false),[cam,setCam]=useState(true);
 useEffect(()=>{const t=setInterval(()=>setSecs(s=>s+1),1000);return()=>clearInterval(t)},[]);
 return <div className="overlay dark"><div className="livemodal"><div className="livehead"><span className="livedot">● LIVE</span>
  <b>{req.service} with {req.name}</b><span>{String(Math.floor(secs/60)).padStart(2,'0')}:{String(secs%60).padStart(2,'0')}</span></div>
  <div className="stage"><span className="avatar42 huge"><img src={req.img} alt={req.name}/></span><b>{req.name}</b><small>{cam?'Camera on':'Camera off'} · {muted?'You are muted':'You are unmuted'}</small></div>
  <div className="livecontrols"><button onClick={()=>setMuted(!muted)}>{muted?'Unmute':'Mute'}</button>
  <button onClick={()=>setCam(!cam)}>{cam?'Camera off':'Camera on'}</button>
  <button className="end" onClick={()=>{close();show('Call ended')}}>End call</button></div></div></div>}
