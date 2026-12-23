'use strict';
const titles=['Project introduction and physical model','Territorial geology and watershed analysis','Interception scheme and hydrological calculation','Anáschesi — retention landscape','Retention terraces, canals and reservoir plan','Retention landscape sections','Antíchisi — resonance landscape','Theatre and water infrastructure plan','Underground reservoirs and theatre section','Vegetation and dam structure sections','Koilótita — landscape of the excavated void','Dam, overflow canal and redistribution plan','Retention basin construction section','Seasonal maintenance and panorama'];
const galleries={
  athens:titles,
  hydro:['Project introduction and physical models','Historical water infrastructure and river analysis','Canal morphology and adaptive boundary typologies','Urban wetland — plan, model and sections','Tank trench — landscape and construction sections','Network expansion and public engagement'],
  alpine:['Klausenpass — site and project introduction','Runoff analysis, cut-and-fill and alpine ecology','Field observation, terrain interventions and seasonal water storage'],
  children:['Project introduction and urban strategy','Concept diagram and continuous play landscape','Open ramp, park landscape and floor plans','Program strategy, theatre and section A','Continuous interior landscape and spatial configuration','Green membrane façade and section B'],
  lviv:['Board 1 — territorial framework, landscape connections and masterplan','Board 3 — mobility networks, street sections and public space perspectives','Board 4 — urban growth, neighbourhood typologies and detailed plan'],
  'eth-hws':['Campus landscape, masterplan and urban context','HWS building and Stefano-Franscini-Platz','Square access level — open space, planting and landscape sections','Upper access level — landscape plan and spatial organisation'],
  kinmen:['Project introduction and vernacular landscape','Concept, landscape and architectural perspectives','Site and floor plans, structure and construction details','Day and night architectural perspectives']
};
const assets=(i,gallery='athens')=>'assets/'+gallery+'-'+String(i).padStart(2,'0')+'.webp';
const projects=[
{id:'athens',name:'Metaiximio — Athens / Hidden Water',year:'2026',city:'Athens',country:'Greece',category:'academic',type:"Master's thesis",credit:'ETH Zürich · Individual work',description:'A network of hydrological landscapes in former quarries at the mountain–city interface.',role:'Individual landscape and urban design research.',image:2,gallery:'athens'},
{id:'hydro',name:'Hydro Co-Living',year:'2025',city:'Glarus',country:'Switzerland',category:'academic',type:'Landscape & urban design studio',credit:'ETH Zürich · Group work',description:'Reimagining canalised river boundaries as a shared infrastructure for water, energy, ecology and public life.',gallery:'hydro',image:1},
{id:'alpine',name:'Alpine Garden — Dynamic Hydrological Landscape',year:'2024–2025',city:'Klausenpass',country:'Switzerland',category:'academic',type:'Conceptual landscape design',credit:'ETH Zürich · Individual work',description:'A dynamic alpine garden informed by surface runoff, limestone geomorphology and differential erosion.',gallery:'alpine',image:1},
{id:'eth-hws',name:'ETH HWS',year:'2026',city:'Zürich',country:'Switzerland',category:'practice',type:'Competition',credit:'Studio Vulkan Landschaftsarchitektur',description:'Campus landscape and public space design for ETH Zürich at Hönggerberg.',role:'Contributed to BIM / 3D modelling, open space design, rooftop terrace design, water drainage design, site plans, sections and diagrams.',gallery:'eth-hws',image:1},
{id:'banpo',name:'Banpo Park',year:'2026',city:'Seoul',country:'South Korea',category:'practice',type:'Preliminary & detailed design',credit:'Studio Vulkan Landschaftsarchitektur',description:'Riverfront public landscape and open space design.',role:'Contributed 3D modelling, open space design, site plans, sections and diagrams.'},
{id:'lviv',name:'Lviv North',year:'2026',city:'Lviv',country:'Ukraine',category:'practice',type:'Test planning',credit:'Studio Vulkan Landschaftsarchitektur · Team V',description:'A connected green framework for resilient urban growth in northern Lviv.',role:'Contributed to urban and landscape planning during the test-planning process.',gallery:'lviv',image:1},
{id:'klosterplatz',name:'Klosterplatz Solothurn',year:'2026',city:'Solothurn',country:'Switzerland',category:'practice',type:'Competition',credit:'Studio Vulkan Landschaftsarchitektur',description:'Conceptual landscape design for a public square.',role:'Contributed conceptual design and 3D development.'},
{id:'obermuehle',name:'Obermühle Residential Development',year:'2026',city:'',country:'Switzerland',category:'practice',type:'Preliminary & detailed design',credit:'Studio Vulkan Landschaftsarchitektur',description:'Residential open space and plaza design.',role:'Contributed open space design, design development and detailing of a plaza area.'},

{id:'children',name:'Topography of Playground: Future Children Museum',year:'2023',city:'Banqiao',country:'Taiwan',category:'practice',type:'Competition proposal',credit:'CHIEN Architect & Associates · Team project',description:'A continuous park landscape that rises through the museum, linking public space, learning and play.',gallery:'children',image:1},
{id:'kinmen',name:'Island Vista: Kinmen Art Gallery',year:'2022',city:'Kinmen',country:'Taiwan',category:'practice',type:'Competition proposal',credit:'CHIEN Architect & Associates · Team project',description:'A cultural landscape integrating vernacular architecture, a library, an art gallery and the island’s terrain.',gallery:'kinmen',image:4},
{id:'bangkok',name:'Southeast Asian Urbanism Workshop',year:'2020',city:'Bangkok',country:'Thailand',category:'academic',type:'Academic workshop',credit:'NTUT × ARCH.CU',description:'Concept design workshop and urbanism field trip in Bangkok.',role:'Participated in the international concept workshop for urbanism field study.'}
];
const routeFor=p=>p.gallery?'#'+p.id:'#project/'+p.id;
const labelLocation=p=>p.city?[p.city,p.country].join(', '):p.country;
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
let filter='all',view='grid';
function renderIndex(){const root=document.querySelector('#project-index');root.replaceChildren();root.classList.toggle('list',view==='list');const visible=projects.filter(p=>filter==='all'||p.category===filter);document.querySelector('#work-count').textContent=visible.length+' '+(visible.length===1?'entry':'entries');visible.forEach(p=>{const a=node('a','project-card'+(p.image?' has-art':''));a.href=routeFor(p);if(p.image){const thumb=node('div','project-thumb crop thumb-'+p.gallery);const img=node('img');img.src=assets(p.image,p.gallery);img.alt=galleries[p.gallery][p.image-1];img.loading='lazy';thumb.append(img);a.append(thumb)}a.append(node('div','meta',p.type),node('h3','',p.name),node('p','',p.description));const end=node('div','project-end');end.append(node('span','',p.year+' / '+labelLocation(p)),node('span','credit',p.credit));a.append(end);root.append(a)})}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});renderIndex()}));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;document.querySelectorAll('[data-view]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});renderIndex()}));
document.querySelectorAll('[data-plates]').forEach(box=>{const gallery=box.dataset.gallery||'athens';const captions=galleries[gallery];box.dataset.plates.split(',').map(Number).forEach(i=>{const f=node('figure','plate'),b=node('button','zoom');b.dataset.image=i;b.dataset.gallery=gallery;b.setAttribute('aria-label','Open '+captions[i-1]);const im=node('img');im.src=assets(i,gallery);im.alt=captions[i-1];im.loading='lazy';im.width=2048;im.height=1448;b.append(im);const cap=node('figcaption');cap.append(node('span','',captions[i-1]),node('span','',String(i).padStart(2,'0')+' / '+captions.length));f.append(b,cap);box.append(f)})});
const cityData=[
{city:'Zürich',lat:47.38,lon:8.54,dx:-9,dy:-27},
{city:'Solothurn',lat:47.21,lon:7.54,dx:-12,dy:19},
{city:'Glarus',lat:47.04,lon:9.07,dx:12,dy:-18,regional:true},
{city:'Klausenpass',lat:46.87,lon:8.85,dx:12,dy:10,regional:true},
{city:'Athens',lat:37.98,lon:23.73,dx:11,dy:7},
{city:'Lviv',lat:49.84,lon:24.03,dx:10,dy:-18},

{city:'Banqiao',lat:25.01,lon:121.46,dx:12,dy:-21},
{city:'Kinmen',lat:24.44,lon:118.33,dx:-64,dy:13},
{city:'Seoul',lat:37.56,lon:126.98,dx:8,dy:-15},
{city:'Bangkok',lat:13.76,lon:100.50,dx:10,dy:9}
];
const atlasRegions={
  Switzerland:{cities:['Zürich','Solothurn','Glarus','Klausenpass'],country:'Switzerland',lat:47.1,lon:8.4,dx:-10,dy:-23,side:'left'},
  Taiwan:{cities:['Banqiao','Kinmen'],country:'Taiwan',lat:24.7,lon:120.2,dx:-12,dy:13,side:'left'}
};
const atlasBounds={overview:[-16,-10,145,70],swiss:[5.6,45.55,10.75,48.15],taiwan:[116.8,21.9,123.1,26.8]};
let cityFilter='';
function renderAtlas(){
  const root=document.querySelector('#atlas-result');
  root.replaceChildren();
  root.append(node('h2','atlas-result-heading',cityFilter||'All locations'));
  const region=atlasRegions[cityFilter];
  const selected=projects.filter(p=>!cityFilter||(region?p.country===region.country:p.city===cityFilter));
  for(const p of selected){
    const a=node('a','atlas-project');a.href=routeFor(p);
    a.append(node('strong','',p.name),node('span','meta',p.year+' / '+labelLocation(p)+' / '+p.type));
    root.append(a);
  }
  document.querySelectorAll('[data-city]').forEach(b=>{
    const active=b.dataset.city===cityFilter;
    b.classList.toggle('active',active);
    b.setAttribute('aria-pressed',String(active));
  });
  document.querySelectorAll('[data-region]').forEach(b=>{
    const region=atlasRegions[b.dataset.region];
    const active=b.dataset.region===cityFilter||region.cities.includes(cityFilter);
    b.classList.toggle('active',active);
    b.setAttribute('aria-pressed',String(active));
  });
}
function setCity(city){cityFilter=city;renderAtlas()}
function addMapPin(plotId,bounds,c,options={}){
  const [west,south,east,north]=bounds;
  const b=node('button','pin atlas-pin'+(options.region?' cluster-pin':''));
  if(options.region)b.dataset.region=c.city;else b.dataset.city=c.city;
  b.style.left=(c.lon-west)/(east-west)*100+'%';
  b.style.top=(north-c.lat)/(north-south)*100+'%';
  b.setAttribute('aria-label','View projects in '+c.city);
  b.title=c.city;
  const label=node('span','pin-label'+(options.side==='left'?' label-left':''),options.label||c.city);
  label.style.left='calc(50% + '+(options.dx??12)+'px)';
  label.style.top='calc(50% + '+(options.dy??-12)+'px)';
  b.append(label);
  b.onclick=()=>setCity(c.city);
  document.getElementById(plotId).append(b);
}
for(const [name,r] of Object.entries(atlasRegions)){
  addMapPin('geo-plot',atlasBounds.overview,{...r,city:name},{region:true,side:r.side,dx:r.dx,dy:r.dy,label:name});
}
const pinLabels={
  Athens:{dx:12,dy:3},Lviv:{dx:12,dy:-15},Seoul:{dx:12,dy:-17},Bangkok:{dx:-12,dy:6,side:'left'},
  'Zürich':{dx:-3,dy:-26,side:'left'},Solothurn:{dx:-11,dy:-7,side:'left'},
  Glarus:{dx:10,dy:-12},Klausenpass:{dx:-5,dy:9,side:'left'},
  Banqiao:{dx:10,dy:-22},Kinmen:{dx:-11,dy:8,side:'left'}
};
for(const c of cityData){
  const plot=atlasRegions.Switzerland.cities.includes(c.city)?'swiss':atlasRegions.Taiwan.cities.includes(c.city)?'taiwan':'overview';
  const id=plot==='overview'?'geo-plot':'geo-'+plot;
  addMapPin(id,atlasBounds[plot],c,pinLabels[c.city]);
  const list=node('button','',c.city);list.dataset.city=c.city;list.onclick=()=>setCity(c.city);
  document.querySelector('#city-list').append(list);
}
document.querySelector('#atlas-reset').onclick=()=>setCity('');
function renderPractice(id){const p=projects.find(x=>x.id===id&&x.id!=='athens');if(!p){location.hash='#work';return false}const root=document.querySelector('#practice-detail');root.replaceChildren();const head=node('div','practice-heading');head.append(node('div','eyebrow',p.type.toUpperCase()+' / '+p.year),node('h1','',p.name),node('p','project-subtitle',labelLocation(p)));const body=node('div','practice-text'),left=node('div'),right=node('div');left.append(node('div','meta','AFFILIATION'),node('h3','',p.credit),node('p','meta',p.category==='academic'?'ACADEMIC WORKSHOP':'PROFESSIONAL TEAM PROJECT'));right.append(node('h2','',p.description),node('div','meta','PERSONAL CONTRIBUTION'),node('p','',p.role),node('p','note',p.category==='academic'?'Project materials are not included in this edition.':'This is a credited professional team project. Drawings and photographs are not included in this edition.'));const back=node('a','text-link','Return to project index');back.href='#work';right.append(back);body.append(left,right);root.append(head,body);return true}
const pageNames={home:'Landscape & Territorial Research',work:'Project index',atlas:'Project atlas',research:'Research lab',about:'About / CV',athens:'Metaiximio — Athens Hidden Water',project:'Project',lviv:'Lviv North — The Emerald Network','eth-hws':'ETH HWS — colloquium',hydro:'Hydro Co-Living',alpine:'Alpine Garden — Dynamic Hydrological Landscape',children:'Topography of Playground: Future Children Museum',kinmen:'Island Vista: Kinmen Art Gallery'};
function route(){const raw=location.hash.slice(1)||'home';if(raw==='main')return;let [page,sub]=raw.split('/');if(page==='project'&&galleries[sub]){page=sub;sub=undefined}if(!Object.hasOwn(pageNames,page))page='home';if(page==='project'&&!renderPractice(sub))return;
document.querySelectorAll('[data-page]').forEach(el=>el.hidden=el.dataset.page!==page);document.querySelectorAll('[data-nav]').forEach(a=>{const active=(galleries[page]||page==='project'?'work':page)===a.dataset.nav;if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(page==='home'?'Tsung-Wen Chen — '+pageNames[page]:pageNames[page]+' — Tsung-Wen Chen');
if(galleries[page]&&sub){requestAnimationFrame(()=>document.getElementById(sub)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}else window.scrollTo({top:0,behavior:'instant'});}
window.addEventListener('hashchange',route);
document.querySelectorAll('[data-open-academic],[data-open-practice]').forEach(a=>a.addEventListener('click',()=>{filter=a.hasAttribute('data-open-practice')?'practice':'academic';document.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});renderIndex()}));
const dialog=document.querySelector('#viewer'),viewer=document.querySelector('#viewer-image'),viewerBody=document.querySelector('#viewer-body');let current=1,currentGallery='athens',zoomed=false,opener=null;
function setZoom(value){zoomed=value;viewerBody.classList.toggle('zoomed',zoomed);document.querySelector('#zoom-image').textContent=zoomed?'Fit image':'Zoom in';document.querySelector('#zoom-image').setAttribute('aria-pressed',String(zoomed));viewerBody.scrollTop=0;viewerBody.scrollLeft=0}
function showImage(i){const list=galleries[currentGallery];current=Math.max(1,Math.min(list.length,i));setZoom(false);viewer.src=assets(current,currentGallery);viewer.alt=list[current-1];document.querySelector('#viewer-title').textContent=list[current-1];document.querySelector('#viewer-count').textContent='DRAWING '+current+' / '+list.length;document.querySelector('#prev-image').disabled=current<=1;document.querySelector('#next-image').disabled=current>=list.length}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-image]');if(!b)return;opener=b;currentGallery=b.dataset.gallery||'athens';showImage(Number(b.dataset.image));if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden'}});
document.querySelector('#viewer-close').onclick=()=>dialog.close();document.querySelector('#prev-image').onclick=()=>showImage(current-1);document.querySelector('#next-image').onclick=()=>showImage(current+1);document.querySelector('#zoom-image').onclick=()=>setZoom(!zoomed);viewer.onclick=()=>setZoom(!zoomed);viewer.style.cursor='zoom-in';
dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&current>1){e.preventDefault();showImage(current-1)}if(e.key==='ArrowRight'&&current<galleries[currentGallery].length){e.preventDefault();showImage(current+1)}});
document.querySelector('#print-cv').onclick=()=>window.print();
renderIndex();renderAtlas();route();
