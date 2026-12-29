'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
function activate(selector, handler) {
  const el = one(selector);
  if (!el) return;
  el.hidden = false;
  el.addEventListener('click',handler);
}
const pick = list => list[Math.floor(Math.random()*list.length)];
const menu = one('details');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menu.open = false;
});
document.addEventListener('focusin', e => {
  if (!menu.contains(e.target)) menu.open = false;
});
menu.querySelector('.directory').addEventListener('click', e => {
  if (e.target.closest('a')) menu.open = false;
});
activate('[data-random]',()=>{
  location.href=pick(all('.directory a').filter(a=>a.pathname!==location.pathname)).href;
});
activate('[data-shuffle]',()=>{
  const items=all('.grid article');
  const grid=one('.grid');
  for(let i=items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  grid.append(...items);
});
const photos=all('.feature figure');
function feature(photo) {
  photos.forEach(item=>item.hidden=item!==photo);
}
// Leave taps, vertical scrolling and pinch zoom to the browser.
function swipePhotos(surface, step) {
  let start;
  surface.addEventListener('touchstart', e=>{
    start = e.touches.length===1 && e.target.closest('img') ? e.touches[0] : null;
  }, {passive:true});
  surface.addEventListener('touchcancel', ()=>{start=null});
  surface.addEventListener('touchend', e=>{
    const from=start;
    start=null;
    if(!from || e.touches.length || window.visualViewport?.scale>1) return;
    const dx=e.changedTouches[0].clientX-from.clientX;
    const dy=e.changedTouches[0].clientY-from.clientY;
    if(Math.abs(dx)<48 || Math.abs(dx)<1.6*Math.abs(dy)) return;
    if(e.cancelable) e.preventDefault();
    step(dx<0 ? 1 : -1);
  }, {passive:false});
}
if(photos.length) {
  feature(pick(photos));
  const step = delta=>feature(photos[(photos.findIndex(p=>!p.hidden)+delta+photos.length)%photos.length]);
  activate('[data-next]',()=>step(1));
  swipePhotos(one('.feature .gallery'),step);
}
const dialog=one('dialog');
const view=one('.view');
swipePhotos(view,delta=>display(index+delta));
let images=all('.zoom');
let index=0;
function display(i) {
  index=(i+images.length)%images.length;
  const link=images[index];
  const image=new Image();
  image.src=link.href;
  image.alt=link.querySelector('img').alt;
  const original=document.createElement('a');
  original.href=link.href;
  original.textContent='Open full-size image ↗︎';
  original.target='_blank';
  original.rel='noopener';
  view.replaceChildren(image, original);
  const count = (index+1)+' / '+images.length;
  one('.controls span').textContent = link.closest('.gala-shots, .gala aside') ? count : count+' · '+image.alt;
  if(!dialog.open) dialog.showModal();
}
images.forEach(link=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||!dialog.showModal) return;
  event.preventDefault();
  images=all('.zoom').filter(a=>!a.closest('[data-entry][hidden]'));
  display(images.indexOf(link));
}));
one('[data-close]').onclick=()=>dialog.close();
one('[data-forward]').onclick=()=>display(index+1);
one('[data-prev]').onclick=()=>display(index-1);
dialog.addEventListener('close',()=>view.replaceChildren());
dialog.addEventListener('click',e=>{ if(e.target===dialog)dialog.close(); });
activate('.egg',()=>{location.href=one('body').classList.contains('404')?one('.brand').href:new URL('404.html',one('.brand').href).href});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('textarea,input,select'))return;
  if(dialog.open) {
    if(e.key==='ArrowRight')display(index+1);
    if(e.key==='ArrowLeft')display(index-1);
    return;
  }
  if(e.key==='Escape'){
    if(menu.open)one('summary').focus();
    menu.open=false;

  }

});
if(one('.search') && typeof archiveText !== 'undefined'){
  const input=one('.search input');
  one('.search').hidden=false;
  const entries=all('.docs li').map((el,i)=>({el,text:(el.textContent+' '+archiveText[i]).toLowerCase()}));
  input.oninput=()=>{
    const terms=input.value.trim().toLowerCase().split(/\s+/);
    entries.forEach(({el,text})=>el.hidden=!terms.every(term=>text.includes(term)));
    const found=entries.filter(item=>!item.el.hidden).length;
    one('output').textContent=found?found+' of '+entries.length:'No matches. Try another term.';
  };
  input.oninput();
}
for (const filter of all('[data-filter]')) {
  const input = filter.querySelector('input');
  if (input.dataset.examples) {
    input.placeholder = 'Try ' + pick(input.dataset.examples.split('|'));
  }
  const items = Array.from(filter.querySelectorAll('[data-item]'));
  const output = filter.querySelector('output');
  input.closest('label').hidden = false;
  const options = filter.querySelector('.log-options');
  const year = options?.querySelector('select');
  if (year) {
    const years = new Set();
    for (const item of items) {
      item.dataset.year = item.querySelector('time').textContent.slice(-4);
      years.add(item.dataset.year);
    }
    for (const value of [...years].sort().reverse()) year.add(new Option(value, value));
    year.addEventListener('change', update);
    options.querySelector('button').addEventListener('click', () => {
      year.value = input.value = '';
      update();
      input.focus();
    });
    options.hidden = false;
  }
  const simplify = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[. ’']/g,'').trim();
  function update() {
    const query = input.value.trim();
    const mic = year && query.match(/^(?:#(\d+(?:\.\d+)?)|(50\.\d+))$/);
    const terms = query.split(/\s+/).map(simplify);
    let total = 0;
    for (const item of items) {
      const text = simplify(item.textContent);
      const matches = mic ? item.id === 'mic-' + (mic[1] || mic[2]) : terms.every(term => text.includes(term));
      item.hidden = !matches || Boolean(year?.value && year.value !== item.dataset.year);
      if (!item.hidden) total++;
    }
    output.textContent = total ? total+' of '+items.length : 'No matches. Try a different spelling or year.';
  }
  input.addEventListener('input', update);
  function jump() {
    const row = document.getElementById(location.hash.slice(1));
    if (!row || !filter.contains(row)) return;
    input.value = '';
    if (year) year.value = '';
    update();
    row.scrollIntoView({block:'center'});
  }
  update();
  window.addEventListener('hashchange', jump);
  jump();
}
const compose=one('#compose');
if (compose) {
  compose.hidden=false;
  compose.elements.topic.value=(new URLSearchParams(location.search).get('topic')||'').slice(0,90);
  compose.onsubmit=event=>{
    event.preventDefault();
    const subject=compose.elements.topic.value.trim();
    const body=compose.elements.message.value.trim();
    if (!subject || !body) return;
    const address=one('.duo a[href^="mailto:"]').href;
    location.href=address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };
}
if(one('.guestbook form')){
  const form=one('form');
  const status=one('[role=status]');
  const key='bchs-guestbook-v1';
  let notes=[];
  try {
    const saved = JSON.parse(localStorage.getItem(key)||'[]');
    if (Array.isArray(saved)) notes = saved.filter(entry => entry && typeof entry.note === 'string');
  } catch {}
  function renderNotes(){
    const container=one('#notes');
    container.replaceChildren();
    notes.forEach(({author,note,date},i)=>{
      const row=document.createElement('blockquote');
      const by=document.createElement('strong');
      const text=document.createElement('p');
      const erase=document.createElement('button');
      by.textContent=author+' · '+date;
      text.textContent=note;
      erase.textContent='Remove';
      erase.onclick=()=>{notes.splice(i,1);save('Entry removed.')};
      row.append(by,text,erase);
      container.append(row);
    });
  }
  function save(message){
    try {localStorage.setItem(key,JSON.stringify(notes));status.textContent=message}
    catch {status.textContent='Storage unavailable. Changes only last until the page closes.'}
    renderNotes();
  }
  form.hidden=false;
  form.onsubmit=e=>{
    e.preventDefault();
    const author=form.elements.author.value.trim(),note=form.elements.note.value.trim();
    if(!author||!note){status.textContent='Please enter a name and a note.';return}
    notes.unshift({author,note,date:new Date().toLocaleDateString()});
    save('Saved in this browser.');
    form.reset();
  };
  renderNotes();
}

// The footer stamp keeps its space while it dodges the mouse.
const stamp = one('.wfb');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
// On touch screens the photo in view gets the desktop color reveal.
const touchScreen = matchMedia('(hover: none), (pointer: coarse)');
const prints = all('.feature .gallery img, .grid article img');
let reveal, revealHeight;
function syncPrints() {
  revealHeight=innerHeight;
  reveal?.disconnect();
  for(const photo of prints) photo.classList.remove('in-color');
  if(!prints.length || !touchScreen.matches || reduceMotion.matches || !window.IntersectionObserver) return;
  reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) entry.target.classList.toggle('in-color',entry.isIntersecting);
  },{rootMargin:'-'+Math.round(innerHeight*.21)+'px 0px'});
  prints.forEach(photo=>reveal.observe(photo));
}
syncPrints();
touchScreen.addEventListener('change',syncPrints);
reduceMotion.addEventListener('change',syncPrints);
// Mobile browser bars resize the viewport continually while scrolling.
if(prints.length) window.addEventListener('resize',()=>{
  if(Math.abs(innerHeight-revealHeight)>120) syncPrints();
});

let returnTimer;
function settleStamp() {
  clearTimeout(returnTimer);
  stamp.removeAttribute('style');
  stamp.classList.remove('dodging','catchable');
}
function dodgeStamp(event) {
  if (event.pointerType !== 'mouse' || reduceMotion.matches || stamp.matches(':focus-visible')) return;
  const home = stamp.parentElement.getBoundingClientRect();
  const margin = 14;
  const maxX = document.documentElement.clientWidth - home.width - margin;
  const maxY = window.innerHeight - home.height - margin;
  if (maxX < margin || maxY < margin) return;
  // Pick a nearby landing spot that stays clear of the pointer and screen edges.
  const options = [];
  for (let i=0; i<12; i++) {
    const angle = i*Math.PI/6;
    const distance = 150 + Math.random()*100;
    const x = Math.min(maxX, Math.max(margin, event.clientX + Math.cos(angle)*distance - home.width/2));
    const y = Math.min(maxY, Math.max(margin, event.clientY + Math.sin(angle)*distance - home.height/2));
    if (Math.hypot(x+home.width/2-event.clientX, y+home.height/2-event.clientY) > 116) options.push({x,y});
  }
  if (!options.length) return;
  const {x,y} = pick(options);
  stamp.classList.add('dodging');
  stamp.style.transform = 'translate('+Math.round(x-home.left)+'px,'+Math.round(y-home.top)+'px) rotate('+(Math.random()*20-10)+'deg)';
  clearTimeout(returnTimer);
  returnTimer = setTimeout(function returnWhenClear() {
    if (stamp.parentElement.matches(':hover')) {
      returnTimer = setTimeout(returnWhenClear, 350);
    } else {
      settleStamp();
    }
  }, 2600);
}
stamp.addEventListener('pointerenter',dodgeStamp);
let stampPointer;
let jumpSide=1;
stamp.addEventListener('touchstart',()=>{stampPointer='touch'}, {passive:true});
stamp.addEventListener('pointercancel',()=>{stampPointer=null});
stamp.addEventListener('pointerdown',event=>{
  stampPointer=event.pointerType;
  if (event.pointerType==='mouse' && !reduceMotion.matches) event.preventDefault();
  dodgeStamp(event);
});
stamp.addEventListener('click',event=>{
  // Safari can deliver a mouse-style click after a touch.
  const pointer = stampPointer || event.pointerType || (touchScreen.matches ? 'touch' : 'mouse');
  stampPointer=null;
  if(!event.detail || reduceMotion.matches || event.metaKey || event.ctrlKey || event.shiftKey) return;
  if(pointer==='mouse') return event.preventDefault();
  if(pointer!=='touch' && pointer!=='pen') return;
  // One dodge per chase. The next tap follows the original credit link.
  if(stamp.classList.contains('catchable')) return;
  const home=stamp.parentElement.getBoundingClientRect();
  const left=home.left-16, right=document.documentElement.clientWidth-home.right-16;
  const direction=Math.min(left,right)>=home.width+8 ? jumpSide : (right>left ? 1 : -1);
  const distance=Math.min(155,direction===1 ? right : left);
  jumpSide=-direction;
  if(distance<home.width+8) return;
  event.preventDefault();
  clearTimeout(returnTimer);
  stamp.classList.add('dodging','catchable');
  stamp.style.transform='translateX('+direction*distance+'px) rotate('+direction*12+'deg)';
  returnTimer=setTimeout(settleStamp,7000);
});
// Keep a touch landing stable through focus, small scrolls and Safari bar changes.
function settleMouseStamp(){
  if(!stamp.classList.contains('catchable')) settleStamp();
}
stamp.addEventListener('focus',settleMouseStamp);
window.addEventListener('resize',settleMouseStamp);
window.addEventListener('scroll',settleMouseStamp,{passive:true});
window.addEventListener('orientationchange',settleStamp);
window.addEventListener('pagehide',settleStamp);
reduceMotion.addEventListener('change',settleStamp);

// The collections remain fully readable without JavaScript.
for (const controls of all('.browse')) {
  const input = controls.querySelector('input');
  const select = controls.querySelector('select');
  const output = controls.querySelector('output');
  const rows = all('[data-entry]');
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'.]/g,'');
  function filterEntries() {
    const terms = fold(input?.value || '').trim().split(/\s+/);
    let found = 0;
    for (const row of rows) {
      const text = fold(row.textContent+' '+row.dataset.entry+' '+(Array.from(row.querySelectorAll('img'), img=>img.alt).join(' ')));
      row.hidden = !!(select.value && row.dataset.entry !== select.value) || !terms.every(t=>text.includes(t));
      if (!row.hidden) found++;
    }
    for (const group of all('[data-group]')) group.hidden = !group.querySelector('[data-entry]:not([hidden])');
    output.textContent = found ? found+' of '+rows.length : 'No matches. Try another search or reset.';
  }
  function resetEntries() {
    if (input) input.value = '';
    select.value = '';
    filterEntries();
  }
  controls.hidden = false;
  controls.addEventListener('input',filterEntries);
  controls.addEventListener('change',filterEntries);
  controls.querySelector('button').onclick = () => {resetEntries(); (input || select).focus()};
  function revealEntry() {
    const el = document.getElementById(location.hash.slice(1));
    if (el && el.closest('[data-group],[data-entry]')) {
      resetEntries();
      el.scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange',revealEntry);
  for (const bar of all('.yearbar')) bar.addEventListener('click',resetEntries);
  filterEntries();
  revealEntry();
}

// Keep bookmarks from before First Shows had its own page.
if (document.body.classList.contains('baby-gigs') && location.hash === '#first-show') {
  location.replace('../first-shows/index.html#first-show');
}
