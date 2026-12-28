'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const KEY = 'mydigitalos.v1';
  const CATEGORIES = ['Business', 'Education', 'Productivity', 'Assessment', 'AI & Tools'];
  const ICONS = {
    factory:['🏭','#17423c'], education:['🎓','#1c3960'], notes:['📝','#4a2e62'],
    test:['📋','#51401c'], students:['👥','#214d51'], ai:['🤖','#382f66'],
    code:['💻','#1c3e5a'], finance:['💳','#354b2c'], tools:['🛠','#45443d'], web:['🌐','#1b4351'], game:['🎮','#17423c']
  };
  const COLORS = ['#29e49a','#56baff','#ad90ff','#ffca6b','#14b8a6','#fa86b1','#8acb55','#f29465'];
  const EN = {
    workspace:'Workspace',dashboard:'Dashboard',allSoftware:'All software',favorites:'Favorites',activity:'Activity',preferences:'Preferences',settings:'Settings',
    localStorage:'Local workspace',storageOkay:'Browser storage',storageFail:'Storage unavailable',addSoftware:'Add software',personalHub:'PERSONAL SOFTWARE HUB',
    totalSoftware:'Total software',registered:'Registered applications',configured:'Configured URLs',launchReady:'Ready to launch',quickAccess:'Quick access',totalLaunches:'Total launches',recordedLocally:'Recorded locally',
    launchActivity:'Launch activity',launchActivityDesc:'Software launches by day',byCategory:'Software by category',distribution:'Distribution of registered apps',software:'Software',
    recentFirst:'Recently launched',sortName:'Name A–Z',newest:'Newest first',clear:'Clear',recentActivity:'Recent launch activity',historyDesc:'Launches made from this workspace',viewAll:'View all',
    theme:'Appearance',themeDesc:'Choose your dashboard theme.',dark:'Dark',light:'Light',system:'System',language:'Language',languageDesc:'Dashboard language.',
    backup:'Backup and restore',backupDesc:'Export or replace local workspace data using JSON.',export:'Export JSON',import:'Import JSON',reset:'Reset workspace',resetDesc:'Remove all local data and restore default applications.',
    privacyNote:'Data stays in this browser. Do not store passwords or API keys here. This version does not authenticate users or monitor remote server health.',
    footer:'Personal software integration',dialogDesc:'Configure a software shortcut.',appName:'Software name',url:'Website URL',urlHint:'Leave blank if not deployed yet. Only HTTP/HTTPS links.',category:'Category',description:'Description',icon:'Icon',cancel:'Cancel',save:'Save software',search:'Search software...',
    dashboardDesc:'Launch, organize and track your software in one place.',softwareDesc:'Manage all your software shortcuts.',favoritesDesc:'Your frequently used software in one place.',activityDesc:'Explore your launch history on this device.',settingsDesc:'Personalize and back up your workspace.',
    mySoftware:'My software',all:'All',edit:'Edit software',remove:'Delete software',open:'Open',configure:'Set URL',ready:'URL configured',unconfigured:'URL not set',favorite:'Toggle favorite',noApps:'No software found',tryAgain:'Try another search or add software.',noActivity:'No launch activity yet',activityHint:'Open a configured application to start recording launches.',noChart:'No launches yet — your activity will appear here.',
    urlError:'Enter a valid HTTP or HTTPS URL.',nameError:'Name and category are required.',saved:'Software saved.',removed:'Software deleted.',favoriteChanged:'Favorites updated.',deleteConfirm:'Delete this software shortcut?',resetConfirm:'Reset this workspace? All current local data will be removed.',resetDone:'Workspace reset.',importConfirm:'Replace your current workspace with this backup?',importOkay:'Backup restored.',importError:'Invalid backup file. Your current data was not changed.',exportDone:'Backup exported.',storageError:'Browser storage is unavailable. Changes may not survive reload.',launched:'Launch recorded.',blocked:'The browser may have blocked the new tab. Allow pop-ups and retry.',launchLabel:'Launch requested',apps:'apps',launches:'launches',last:'Last',days:'days',noCategory:'No categories yet'
  };
  const HI = {
    workspace:'वर्कस्पेस',dashboard:'डैशबोर्ड',allSoftware:'सभी सॉफ्टवेयर',favorites:'पसंदीदा',activity:'गतिविधि',preferences:'प्राथमिकताएँ',settings:'सेटिंग्स',
    localStorage:'लोकल वर्कस्पेस',storageOkay:'ब्राउज़र स्टोरेज',storageFail:'स्टोरेज उपलब्ध नहीं',addSoftware:'सॉफ्टवेयर जोड़ें',personalHub:'पर्सनल सॉफ्टवेयर हब',
    totalSoftware:'कुल सॉफ्टवेयर',registered:'पंजीकृत एप्लिकेशन',configured:'कॉन्फ़िगर किए गए URL',launchReady:'खोलने के लिए तैयार',quickAccess:'त्वरित पहुँच',totalLaunches:'कुल लॉन्च',recordedLocally:'लोकल रिकॉर्ड',
    launchActivity:'लॉन्च गतिविधि',launchActivityDesc:'प्रतिदिन सॉफ्टवेयर लॉन्च',byCategory:'श्रेणी के अनुसार सॉफ्टवेयर',distribution:'सॉफ्टवेयर का वितरण',software:'सॉफ्टवेयर',
    recentFirst:'हाल में खोले गए',sortName:'नाम A–Z',newest:'नए पहले',clear:'साफ़ करें',recentActivity:'हाल की लॉन्च गतिविधि',historyDesc:'इस वर्कस्पेस से किए गए लॉन्च',viewAll:'सभी देखें',
    theme:'थीम',themeDesc:'डैशबोर्ड की थीम चुनें।',dark:'डार्क',light:'लाइट',system:'सिस्टम',language:'भाषा',languageDesc:'डैशबोर्ड की भाषा।',
    backup:'बैकअप और रीस्टोर',backupDesc:'JSON से लोकल डेटा एक्सपोर्ट या रीस्टोर करें।',export:'JSON एक्सपोर्ट',import:'JSON इम्पोर्ट',reset:'वर्कस्पेस रीसेट',resetDesc:'सभी लोकल डेटा हटाकर डिफ़ॉल्ट सॉफ्टवेयर वापस लाएँ।',
    privacyNote:'डेटा इसी ब्राउज़र में रहता है। यहाँ पासवर्ड या API Key न रखें। यह संस्करण लॉगिन या रिमोट सर्वर की लाइव जाँच नहीं करता है।',
    footer:'पर्सनल सॉफ्टवेयर इंटीग्रेशन',dialogDesc:'सॉफ्टवेयर शॉर्टकट सेट करें।',appName:'सॉफ्टवेयर का नाम',url:'वेबसाइट URL',urlHint:'अभी लाइव न हो तो खाली छोड़ें। सिर्फ HTTP/HTTPS लिंक।',category:'श्रेणी',description:'विवरण',icon:'आइकन',cancel:'रद्द करें',save:'सहेजें',search:'सॉफ्टवेयर खोजें...',
    dashboardDesc:'अपने सॉफ्टवेयर एक जगह से खोलें और व्यवस्थित करें।',softwareDesc:'सभी सॉफ्टवेयर शॉर्टकट प्रबंधित करें।',favoritesDesc:'अपने पसंदीदा सॉफ्टवेयर एक जगह।',activityDesc:'इस डिवाइस की लॉन्च हिस्ट्री देखें।',settingsDesc:'वर्कस्पेस को अनुकूलित करें और बैकअप लें।',
    mySoftware:'मेरे सॉफ्टवेयर',all:'सभी',edit:'सॉफ्टवेयर संपादित करें',remove:'सॉफ्टवेयर हटाएँ',open:'खोलें',configure:'URL सेट करें',ready:'URL सेट है',unconfigured:'URL सेट नहीं है',favorite:'पसंदीदा बदलें',noApps:'कोई सॉफ्टवेयर नहीं मिला',tryAgain:'दूसरी खोज करें या सॉफ्टवेयर जोड़ें।',noActivity:'अभी लॉन्च गतिविधि नहीं है',activityHint:'एक कॉन्फ़िगर सॉफ्टवेयर खोलकर शुरुआत करें।',noChart:'अभी कोई लॉन्च नहीं — गतिविधि यहाँ दिखेगी।',
    urlError:'मान्य HTTP या HTTPS URL दर्ज करें।',nameError:'नाम और श्रेणी आवश्यक हैं।',saved:'सॉफ्टवेयर सहेजा गया।',removed:'सॉफ्टवेयर हटा दिया गया।',favoriteChanged:'पसंदीदा अपडेट हुए।',deleteConfirm:'यह शॉर्टकट हटाएँ?',resetConfirm:'वर्कस्पेस रीसेट करें? सभी वर्तमान लोकल डेटा हट जाएँगे।',resetDone:'वर्कस्पेस रीसेट हो गया।',importConfirm:'वर्तमान वर्कस्पेस को बैकअप से बदलें?',importOkay:'बैकअप रीस्टोर हो गया।',importError:'अमान्य बैकअप। वर्तमान डेटा नहीं बदला।',exportDone:'बैकअप एक्सपोर्ट हुआ।',storageError:'ब्राउज़र स्टोरेज उपलब्ध नहीं है। डेटा रीलोड के बाद नहीं रह सकता।',launched:'लॉन्च रिकॉर्ड किया गया।',blocked:'ब्राउज़र ने नई टैब रोकी हो सकती है। पॉप-अप अनुमति देकर दोबारा आज़माएँ।',launchLabel:'लॉन्च अनुरोध',apps:'सॉफ्टवेयर',launches:'लॉन्च',last:'पिछले',days:'दिन',noCategory:'अभी कोई श्रेणी नहीं है'
  };
  const uid = () => globalThis.crypto?.randomUUID?.() || `app-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const initial = () => ({
    version:1, theme:'dark', language:'en',
    apps:[
      ['factory','FactoryERP','Business','Factory income, expenses and operations.'],
      ['education','Apni Pathashala','Education','YouTube content and teaching automation.'],
      ['notes','Notes Creator','Productivity','Create and organize study materials.'],
      ['test','Test System','Assessment','Question papers and practice tests.'],
      ['students','Student Management','Education','Student records and academic workflows.'],
      ['ai','Personal AI','AI & Tools','Personal AI workspace.']
    ].map(([icon,name,category,description], i)=>({id:'default-'+icon,icon,name,category,description,url:'',favorite:i<2,createdAt:Date.now()+i})),
    history:[]
  });
  function isURL(value) {
    if(!value) return true;
    try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) && !!u.hostname && !u.username && !u.password; }catch{return false;}
  }
  function sanitizeBackup(value) {
    if(!value || value.version!==1 || !Array.isArray(value.apps) || !Array.isArray(value.history) || value.apps.length>1000 || value.history.length>10000) throw Error('Invalid');
    if(!['dark','light','system'].includes(value.theme)||!['en','hi'].includes(value.language)) throw Error('Invalid settings');
    const ids=new Set();
    const str=(x,n,min=0)=>{if(typeof x!=='string'||x.length>n||x.trim().length<min)throw Error('Invalid field');return x.trim()};
    const date=x=>{if(typeof x!=='number'||!Number.isFinite(x)||x<0||x>8640000000000000)throw Error('Invalid date');return x};
    const apps=value.apps.map(a=>{
      if(!a||typeof a.favorite!=='boolean')throw Error('Invalid app');
      const id=str(a.id,100,1);if(ids.has(id))throw Error('Duplicate');ids.add(id);
      const url=str(a.url,1000);if(!isURL(url))throw Error('Invalid URL');
      return {id,name:str(a.name,80,1),category:str(a.category,40,1),description:str(a.description,180),url,icon:Object.hasOwn(ICONS,a.icon)?a.icon:'web',favorite:a.favorite,createdAt:date(a.createdAt)};
    });
    const history=value.history.map(h=>({appId:str(h.appId,100,1),name:str(h.name,80,1),icon:Object.hasOwn(ICONS,h.icon)?h.icon:'web',at:date(h.at)}));
    return {version:1,theme:value.theme,language:value.language,apps,history};
  }
  let storageAvailable=true;
  let state;
  try{const data=localStorage.getItem(KEY);state=data?sanitizeBackup(JSON.parse(data)):initial();localStorage.setItem(KEY,JSON.stringify(state));}
  catch(e){state=initial();storageAvailable=false;}
  let view='dashboard',category='all',period=7,search='',toastTimer;
  const t = key => (state.language==='hi'?HI:EN)[key] || EN[key] || key;
  function notify(key){$('toast').textContent=t(key);$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3200);}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageAvailable=true;}catch{storageAvailable=false;notify('storageError');}}
  function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
  function btn(text,cls,action,id,label){const b=el('button',cls,text);b.type='button';b.dataset.cardAction=action;b.dataset.id=id;b.setAttribute('aria-label',label);b.title=label;return b;}
  function icon(key){const [glyph,bg]=ICONS[key]||ICONS.web;const n=el('div','app-icon',glyph);n.style.setProperty('--iconbg',bg);n.setAttribute('aria-hidden','true');return n;}
  function categoryName(name){if(state.language!=='hi')return name;return ({Business:'व्यवसाय',Education:'शिक्षा',Productivity:'प्रोडक्टिविटी',Assessment:'मूल्यांकन','AI & Tools':'AI और टूल्स'})[name]||name;}
  function applyTheme(){const system=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';const theme=state.theme==='system'?system:state.theme;document.documentElement.dataset.theme=theme;$('themeToggle').textContent=theme==='dark'?'☼':'☾';$('themeSelect').value=state.theme;}
  function applyLanguage(){document.documentElement.lang=state.language;document.querySelectorAll('[data-i18n]').forEach(n=>n.textContent=t(n.dataset.i18n));document.querySelectorAll('[data-placeholder]').forEach(n=>n.placeholder=t(n.dataset.placeholder));$('search').setAttribute('aria-label',t('search'));$('languageSelect').value=state.language;}
  function setView(next,updateHash=true){
    if(!['dashboard','software','favorites','activity','settings'].includes(next))next='dashboard';
    view=next;category='all';search='';$('search').value='';
    if(updateHash&&location.hash!=='#'+next)history.replaceState(null,'','#'+next);
    closeMenu();render();
  }
  function closeMenu(){$('sidebar').classList.remove('open');$('overlay').hidden=true;$('menuBtn').setAttribute('aria-expanded','false');}
  function render(){
    applyTheme();applyLanguage();
    const titleKey=view==='software'?'allSoftware':view;
    $('pageTitle').textContent=t(titleKey);$('breadcrumb').textContent=t(titleKey);$('pageSubtitle').textContent=t(view+'Desc');
    document.querySelectorAll('.nav').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    $('dashboardPanel').hidden=view!=='dashboard';$('launcherPanel').hidden=!['dashboard','software','favorites'].includes(view);$('activityPanel').hidden=!['dashboard','activity'].includes(view);$('settingsPanel').hidden=view!=='settings';$('viewAll').hidden=view==='activity';
    $('storageLabel').textContent=t(storageAvailable?'storageOkay':'storageFail');$('navCount').textContent=state.apps.length;
    if(view==='dashboard'){renderStats();renderCharts();}
    if(['dashboard','software','favorites'].includes(view))renderApps();
    if(['dashboard','activity'].includes(view))renderActivity();
  }
  function renderStats(){
    $('totalApps').textContent=state.apps.length;
    $('configuredApps').textContent=state.apps.filter(a=>a.url).length;
    $('favoriteCount').textContent=state.apps.filter(a=>a.favorite).length;
    $('totalLaunches').textContent=state.history.length;
  }
  const categoryCounts=apps=>{const m=new Map();for(const a of apps)m.set(a.category,(m.get(a.category)||0)+1);return [...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));};
  function renderCharts(){
    const counts=categoryCounts(state.apps),total=state.apps.length;
    $('donutTotal').textContent=total;$('legend').replaceChildren();
    let pos=0;const stops=counts.map(([name,n],i)=>{const start=pos;pos+=n/total*100;const color=COLORS[i%COLORS.length];const row=el('div','legend-item');const dot=el('span','legend-dot');dot.style.background=color;row.append(dot,el('span','',categoryName(name)),el('strong','',String(n)));$('legend').append(row);return color+' '+start+'% '+pos+'%';});
    $('donut').style.background=total?`conic-gradient(${stops.join(',')})`:'var(--border)';
    if(!total)$('legend').append(el('small','',t('noCategory')));
    drawLine();
  }
  const dayKey = d => `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
  function dailySeries(){
    const now=new Date(),days=[];
    for(let i=period-1;i>=0;i--){const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);days.push({key:dayKey(date),label:date.toLocaleDateString(state.language==='hi'?'hi-IN':'en-IN',{day:'numeric',month:'short'}),count:0});}
    const map=new Map(days.map(d=>[d.key,d]));for(const event of state.history){const day=map.get(dayKey(new Date(event.at)));if(day)day.count++;}
    return days;
  }
  function drawLine(){
    if(view!=='dashboard')return;
    const c=$('lineChart'),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
    const dpr=Math.min(2,devicePixelRatio||1);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const x=c.getContext('2d');x.scale(dpr,dpr);
    const css=getComputedStyle(document.documentElement),muted=css.getPropertyValue('--muted').trim(),accent=css.getPropertyValue('--accent').trim(),grid=css.getPropertyValue('--chart-grid').trim();
    const data=dailySeries(),max=Math.max(1,...data.map(d=>d.count)),step=Math.max(1,Math.ceil(max/4)),top=step*4;
    const p={l:30,r:10,t:9,b:25},gw=w-p.l-p.r,gh=h-p.t-p.b;
    x.font='10px system-ui';x.fillStyle=muted;x.textAlign='right';x.textBaseline='middle';
    for(let i=0;i<=4;i++){const y=p.t+gh-i*gh/4;x.strokeStyle=grid;x.beginPath();x.moveTo(p.l,y);x.lineTo(w-p.r,y);x.stroke();x.fillText(String(step*i),p.l-6,y);}
    const pts=data.map((d,i)=>[p.l+i*gw/(data.length-1),p.t+gh-d.count/top*gh]);
    const fill=x.createLinearGradient(0,p.t,0,p.t+gh);fill.addColorStop(0,accent+'55');fill.addColorStop(1,accent+'04');x.beginPath();x.moveTo(pts[0][0],p.t+gh);pts.forEach(([a,b])=>x.lineTo(a,b));x.lineTo(pts.at(-1)[0],p.t+gh);x.closePath();x.fillStyle=fill;x.fill();
    x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.strokeStyle=accent;x.lineWidth=2.3;x.stroke();
    x.fillStyle=accent;pts.forEach(([a,b],i)=>{if(data.length<=14||i%3===0){x.beginPath();x.arc(a,b,3,0,Math.PI*2);x.fill();}});
    x.fillStyle=muted;x.textAlign='center';x.textBaseline='top';const labelStep=Math.max(1,Math.ceil((data.length-1)/5));data.forEach((d,i)=>{if(i%labelStep===0||i===data.length-1){let xx=pts[i][0];xx=Math.max(19,Math.min(w-20,xx));x.fillText(d.label,xx,h-18);}});
    const total=data.reduce((n,d)=>n+d.count,0);$('chartNote').textContent=total?`${t('last')} ${period} ${t('days')} · ${total} ${t('launches')}`:t('noChart');
    c.setAttribute('aria-label',`${t('launchActivity')}: ${data.map(d=>d.label+' '+d.count).join(', ')}`);
  }
  function renderApps(){
    const available=state.apps.filter(a=>view!=='favorites'||a.favorite);const counts=categoryCounts(available);
    $('categories').replaceChildren();
    if(category!=='all'&&!counts.some(([name])=>name===category))category='all';
    const tab=(name,label,count)=>{const b=el('button',category===name?'selected':'',label+' '+count);b.dataset.category=name;b.setAttribute('aria-pressed',String(category===name));$('categories').append(b);};
    tab('all',t('all'),available.length);counts.forEach(([name,count])=>tab(name,categoryName(name),count));
    const q=search.trim().toLocaleLowerCase();
    const result=available.filter(a=>(category==='all'||a.category===category)&&(!q||[a.name,a.description,a.category,categoryName(a.category),a.url].some(s=>s.toLocaleLowerCase().includes(q))));
    const recent=new Map();for(const h of state.history)recent.set(h.appId,Math.max(recent.get(h.appId)||0,h.at));
    const sort=$('sort').value;
    result.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='newest'?b.createdAt-a.createdAt:(recent.get(b.id)||0)-(recent.get(a.id)||0)||a.name.localeCompare(b.name));
    $('launcherTitle').textContent=t(view==='favorites'?'favorites':view==='software'?'allSoftware':'mySoftware');$('softwareCount').textContent=`${result.length} / ${available.length} ${t('apps')}`;$('clearSearch').hidden=!search;
    $('softwareGrid').replaceChildren();
    if(!result.length){const box=el('div','empty');box.append(el('strong','',t('noApps')),el('span','',t('tryAgain')));$('softwareGrid').append(box);return;}
    for(const a of result){
      const card=el('article','app-card');const main=el('div','app-main');const info=el('div','app-info');info.append(el('h3','',a.name),el('p','category',categoryName(a.category)),el('p','description',a.description));
      const tools=el('div','card-tools');const star=btn(a.favorite?'★':'☆',a.favorite?'starred':'','favorite',a.id,t('favorite')+': '+a.name);star.setAttribute('aria-pressed',String(a.favorite));tools.append(star,btn('✎','','edit',a.id,t('edit')+': '+a.name),btn('×','','delete',a.id,t('remove')+': '+a.name));
      main.append(icon(a.icon),info,tools);
      const foot=el('div','app-footer');foot.append(el('span','app-status'+(a.url?' ready':''),t(a.url?'ready':'unconfigured')),btn((a.url?t('open'):t('configure'))+' ↗','open-btn',a.url?'open':'edit',a.id,t(a.url?'open':'configure')+': '+a.name));
      card.append(main,foot);$('softwareGrid').append(card);
    }
  }
  function renderActivity(){
    const list=$('activityList');list.replaceChildren();
    const events=[...state.history].sort((a,b)=>b.at-a.at).slice(0,view==='activity'?10000:5);
    if(!events.length){const empty=el('div','empty');empty.append(el('strong','',t('noActivity')),el('span','',t('activityHint')));list.append(empty);return;}
    for(const h of events){const row=el('div','activity-row');const label=el('div');label.append(el('strong','',h.name),el('small','',t('launchLabel')));const time=el('time','',new Date(h.at).toLocaleString(state.language==='hi'?'hi-IN':'en-IN',{dateStyle:'medium',timeStyle:'short'}));time.dateTime=new Date(h.at).toISOString();row.append(icon(h.icon),label,time);list.append(row);}
  }
  function showDialog(a){
    $('appForm').reset();$('formError').textContent='';$('dialogTitle').textContent=t(a?'edit':'addSoftware');$('appId').value=a?.id||'';$('appName').value=a?.name||'';$('appUrl').value=a?.url||'';$('appCategory').value=a?.category||'';$('appDescription').value=a?.description||'';$('appIcon').value=a?.icon||'web';
    $('categoryOptions').replaceChildren();[...new Set([...CATEGORIES,...state.apps.map(a=>a.category)])].forEach(name=>{const option=el('option');option.value=name;$('categoryOptions').append(option);});$('appDialog').showModal();$('appName').focus();
  }
  $('appForm').addEventListener('submit',e=>{
    e.preventDefault();const name=$('appName').value.trim(),category=$('appCategory').value.trim(),url=$('appUrl').value.trim();if(!name||!category){$('formError').textContent=t('nameError');return;}if(!isURL(url)){$('formError').textContent=t('urlError');return;}
    const id=$('appId').value,existing=state.apps.find(a=>a.id===id);const a={id:existing?.id||uid(),name,category,url,description:$('appDescription').value.trim(),icon:$('appIcon').value,favorite:existing?.favorite||false,createdAt:existing?.createdAt||Date.now()};if(existing)state.apps=state.apps.map(x=>x.id===id?a:x);else state.apps.push(a);
    persist();$('appDialog').close();render();notify('saved');
  });
  function launch(a){
    if(!a.url||!isURL(a.url)){showDialog(a);return;}
    // Open with no opener; then record a launch request, not verified service availability.
    const link=document.createElement('a');link.href=a.url;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove();
    state.history.push({appId:a.id,name:a.name,icon:a.icon,at:Date.now()});if(state.history.length>10000)state.history=state.history.slice(-10000);persist();render();notify('launched');
  }
  $('softwareGrid').addEventListener('click',e=>{
    const b=e.target.closest('[data-card-action]');if(!b)return;const a=state.apps.find(x=>x.id===b.dataset.id);if(!a)return;
    switch(b.dataset.cardAction){
      case 'open':launch(a);break;
      case 'favorite':a.favorite=!a.favorite;persist();render();notify('favoriteChanged');break;
      case 'edit':showDialog(a);break;
      case 'delete':if(confirm(t('deleteConfirm'))){state.apps=state.apps.filter(x=>x.id!==a.id);persist();render();notify('removed');}break;
    }
  });
  document.addEventListener('click',e=>{
    const nav=e.target.closest('[data-view]');if(nav){setView(nav.dataset.view);return;}
    const b=e.target.closest('[data-action]');if(!b)return;
    switch(b.dataset.action){
      case 'add':showDialog();break;
      case 'settings':setView('settings');break;
      case 'activity':setView('activity');break;
      case 'reset':if(confirm(t('resetConfirm'))){state=initial();persist();setView('dashboard');notify('resetDone');}break;
      case 'export':{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const uri=URL.createObjectURL(blob);const link=el('a');link.href=uri;link.download='MyDigitalOS-backup.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(uri),1000);notify('exportDone');break;}
      case 'import':$('importInput').click();break;
    }
  });
  $('importInput').addEventListener('change',async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{if(file.size>8*1024*1024)throw Error('Too large');const imported=sanitizeBackup(JSON.parse(await file.text()));if(confirm(t('importConfirm'))){state=imported;persist();setView('dashboard');notify('importOkay');}}catch{notify('importError');}});
  $('closeDialog').onclick=$('cancelDialog').onclick=()=>$('appDialog').close();
  $('sort').onchange=renderApps;
  $('categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;renderApps();}});
  $('periods').addEventListener('click',e=>{const b=e.target.closest('[data-period]');if(b){period=Number(b.dataset.period);document.querySelectorAll('[data-period]').forEach(x=>x.classList.toggle('selected',x===b));drawLine();}});
  $('search').addEventListener('input',e=>{const v=e.target.value;if(!['dashboard','software','favorites'].includes(view)){setView('software');$('search').value=v;}search=v;renderApps();});
  $('clearSearch').onclick=()=>{search='';$('search').value='';renderApps();$('search').focus();};
  $('themeToggle').onclick=()=>{state.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';persist();render();};
  $('themeSelect').onchange=e=>{state.theme=e.target.value;persist();render();};
  $('languageSelect').onchange=e=>{state.language=e.target.value;persist();render();};
  $('menuBtn').onclick=()=>{const open=$('sidebar').classList.toggle('open');$('overlay').hidden=!open;$('menuBtn').setAttribute('aria-expanded',String(open));};
  $('overlay').onclick=closeMenu;
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('search').focus();}if(e.key==='Escape')closeMenu();});
  window.addEventListener('hashchange',()=>setView(location.hash.slice(1),false));
  matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(state.theme==='system')render();});
  let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(drawLine,70);});
  setView(location.hash.slice(1)||'dashboard',false);
  if(!storageAvailable)notify('storageError');
})();
