{
/* ================= Announcement bar (under the nav) =================
   TO TURN IT OFF: set on:false below (or delete the line), commit, deploy.
   TO TURN IT ON:  set on:true.
   Text: edit the three strings. "highlight" is the black box in the middle.
   mobileHomeOnly: true = on phones (760px and below) the bar shows on the home page only, so it
   doesn't push content down on other pages. Set false to show it on every page on mobile too.
   Desktop always shows it everywhere. */
const ANNOUNCEMENT = {
  on: true,
  mobileHomeOnly: true,
  before: 'Winter Sale',
  highlight: 'Extra 10% Off · Code WINTER10',  // placeholder code, not wired to checkout
  after: 'New In'
};
/* ================= Promo banner (home page, directly under "New in") =================
   TO TURN IT OFF: set on:false (or delete the block), commit, deploy. Nothing is rendered when off.
   TO TURN IT ON:  set on:true.
   Images: drop files in img/promo/ and point to them below.
     desktop: wide crop, 2400 x 1000 px (12:5), used above 760px wide
     mobile:  tall crop, 1200 x 1500 px (4:5), used at 760px and below
   Keep the subject in the middle: edges are cropped on other screen shapes.
   label = small text above the title (use '' for none). link = any site link e.g. '#shop', '#t-shirts'. */
const PROMO = {
  on: true,
  label: 'Winter Sale',
  title: 'Circle. Square.\nTriangle. Repeat.',  // \n = line break
  desktop: 'img/promo-desktop.jpg',
  mobile: 'img/promo-desktop.jpg',   // no mobile crop yet: reuses the desktop image
  mobileFocus: '20%',                // horizontal focus point when the image is cropped on phones (0% left, 100% right)
  alt: '',
  link: '#shop'
};
/* Scroll speed for both bars, in pixels per second (higher = faster) */
const BAR_SPEED = 30;
/* Thin bar ABOVE the nav (half the nav's height). Same on/off idea: on:true / on:false.
   "text" repeats across the bar, split by "sep". */
const TOPBAR = {
  on: false,  // switched off for now; set to true to bring it back
  text: 'Winter Sale is live | Extra 10% Off',
  sep: '+info'
};

/* ================= Catalogue (placeholder content: swap for real products) =================
   Categories: rename freely; ids are used in links (#t-shirts etc).
   Products: when real photos exist, add images:['a.jpg','b.jpg',...]; the first is the main
   image and the second is shown when a card is hovered. */
const CATEGORIES = [
  {id:'t-shirts',    name:'T-shirts'},
  {id:'sweats',      name:'Sweats'},
  {id:'accessories', name:'Accessories'}
];
const CLOTHING = ['XS','S','M','L','XL'];
const I = n => `img/${n}.jpg`;
/* Product copy (made up for now: replace with the real details) */
const TEE = {material:'100% organic cotton, 220gsm heavyweight jersey', madeIn:'Portugal', fit:'Relaxed fit with dropped shoulders. True to size, size down for a closer fit. Model is 6ft 1in and wears size M.'};
const COPY = {
  'circle-tee':   {...TEE, desc:'A heavyweight tee built around one bold shape. The Circle graphic is screen printed by hand in thick, flat ink that softens with every wash, on a dense organic cotton jersey that holds its shape.'},
  'square-tee':   {...TEE, desc:'Clean lines, solid colour, no fuss. The Square Tee pairs a crisp hand-screen-printed block with a boxy, dropped-shoulder cut in heavyweight organic cotton.'},
  'triangle-tee': {...TEE, desc:'The third shape in the set. A sharp Triangle graphic printed in flat, opaque ink on our heavyweight organic cotton tee, cut relaxed for everyday wear.'},
  'circle-sweat': {desc:'Our signature crewneck. A heavyweight brushed-back fleece with the Circle graphic printed big across the chest, finished with ribbed cuffs and hem that keep their shape wash after wash.',
                   material:'100% organic cotton, 450gsm brushed-back fleece', madeIn:'Portugal',
                   fit:'Relaxed, slightly cropped body with dropped shoulders. True to size, size up for an oversized look. Model is 6ft 1in and wears size M.'},
  'logo-hoodie':  {desc:'The ONOMONO wordmark, printed loud. A heavyweight hoodie in dense brushed-back fleece with a double-layered hood, kangaroo pocket and flat drawcords. Made to be worn hard and kept for years.',
                   material:'100% organic cotton, 480gsm brushed-back fleece', madeIn:'Portugal',
                   fit:'Boxy, oversized fit with dropped shoulders. True to size, size down for a regular fit. Model is 6ft 1in and wears size M.'},
  'logo-cap':     {desc:'A six-panel cap in heavy cotton twill with the ONOMONO wordmark embroidered on the front. Unstructured crown, curved peak and an adjustable strap at the back.',
                   material:'100% cotton twill', madeIn:'Portugal', fit:'One size, adjustable strap fits 54 to 60cm.'},
  'circle-beanie':{desc:'A chunky rib-knit beanie with a woven Circle label on the turn-up. Soft, warm and built to keep its shape through winter after winter.',
                   material:'100% merino wool, rib knit', madeIn:'Portugal', fit:'One size. Wear it slouched or with the cuff turned up.'},
  'logo-socks':   {desc:'Heavyweight crew socks with the ONOMONO wordmark knitted into the leg. Cushioned sole, reinforced heel and toe.',
                   material:'80% organic cotton, 18% polyamide, 2% elastane', madeIn:'Portugal', fit:'One size, fits UK 6 to 11.'},
  'logo-tote':    {desc:'An everyday carry-all in heavy cotton canvas, with the ONOMONO wordmark screen printed on both sides. Long handles sit comfortably on the shoulder and the flat base takes a laptop with room to spare.',
                   material:'100% cotton canvas, 340gsm', madeIn:'Portugal',
                   fit:'One size. 38cm wide, 42cm tall, 10cm gusset. Handles have a 30cm drop.'}
};
const TOTE = {material:'100% cotton canvas, 340gsm', madeIn:'Portugal', fit:'One size. 38cm wide, 42cm tall, 10cm gusset. Handles have a 30cm drop.'};
const CAP = {material:'100% organic cotton twill', madeIn:'Portugal', fit:'One size. Six-panel, unstructured crown with a curved peak and an adjustable strap at the back.'};
const HOODIE = {material:'100% organic cotton, 480gsm brushed-back fleece', madeIn:'Portugal', fit:'Boxy, oversized fit with dropped shoulders. True to size, size down for a regular fit. Model is 5ft 9in and wears size M.'};
const SWEAT = {material:'100% organic cotton, 400gsm brushed-back fleece', madeIn:'Portugal', fit:'Relaxed, slightly boxy fit with dropped shoulders and ribbed cuffs and hem. True to size, size down for a closer fit. Model is 5ft 9in and wears size M.'};
Object.assign(COPY, {
  'square-sweatshirt-white': {...SWEAT, desc:'A clean white crewneck with a crisp black Square printed large across the chest. Heavyweight brushed-back fleece with ribbed cuffs and hem that keep their shape wash after wash.'},
  'circle-sweatshirt-grey': {...SWEAT, desc:'A grey marl crewneck carrying one bold red Circle, screen printed by hand in thick, flat ink. Heavyweight brushed-back fleece with ribbed cuffs and hem that keep their shape wash after wash.'},
  'triangle-sweatshirt-yellow': {...SWEAT, desc:'A warm yellow crewneck with a sharp navy Triangle, printed in flat, opaque ink. Heavyweight brushed-back fleece with ribbed cuffs and hem that keep their shape wash after wash.'},
  'circle-sweatshirt-blue': {...SWEAT, desc:'A saturated blue crewneck with a big white Circle printed across the chest. Heavyweight brushed-back fleece with ribbed cuffs and hem that keep their shape wash after wash.'}
});
Object.assign(COPY, {
  'square-tote-white': {...TOTE, desc:'A white canvas tote with a crisp black Square screen printed on the front. Heavy cotton canvas with long handles that sit comfortably on the shoulder and a flat base that takes a laptop with room to spare.'},
  'circle-tote-grey': {...TOTE, desc:'A grey canvas tote carrying one bold red Circle, screen printed by hand in thick, flat ink. Heavy cotton canvas with long handles that sit comfortably on the shoulder and a flat base that takes a laptop with room to spare.'},
  'triangle-tote-yellow': {...TOTE, desc:'A yellow canvas tote with a sharp navy Triangle printed in flat, opaque ink. Heavy cotton canvas with long handles that sit comfortably on the shoulder and a flat base that takes a laptop with room to spare.'},
  'circle-tote-blue': {...TOTE, desc:'A saturated blue canvas tote with a big white Circle printed on the front. Heavy cotton canvas with long handles that sit comfortably on the shoulder and a flat base that takes a laptop with room to spare.'},
  'square-hoodie-white': {...HOODIE, desc:'A clean white hoodie with a crisp black Square printed large across the chest. Heavyweight brushed-back fleece with a double-layered hood, kangaroo pocket and flat drawcords.'},
  'circle-hoodie-grey': {...HOODIE, desc:'A grey marl hoodie carrying one bold red Circle, screen printed by hand in thick, flat ink. Heavyweight brushed-back fleece with a double-layered hood, kangaroo pocket and flat drawcords.'},
  'square-cap-white': {...CAP, desc:'A six-panel white cap with a black Square printed in flat, opaque ink on the front. Soft organic cotton twill, unstructured crown, curved peak and an adjustable strap at the back.'},
  'circle-cap-grey': {...CAP, desc:'A six-panel grey cap with a red Circle printed in flat, opaque ink on the front. Soft organic cotton twill, unstructured crown, curved peak and an adjustable strap at the back.'},
  'triangle-cap-yellow': {...CAP, desc:'A six-panel yellow cap with a navy Triangle printed in flat, opaque ink on the front. Soft organic cotton twill, unstructured crown, curved peak and an adjustable strap at the back.'},
  'circle-cap-blue': {...CAP, desc:'A six-panel blue cap with a white Circle printed in flat, opaque ink on the front. Soft organic cotton twill, unstructured crown, curved peak and an adjustable strap at the back.'},
  'triangle-hoodie-yellow': {...HOODIE, desc:'A warm yellow hoodie with a sharp navy Triangle, printed in flat, opaque ink. Heavyweight brushed-back fleece with a double-layered hood, kangaroo pocket and flat drawcords.'},
  'circle-hoodie-blue': {...HOODIE, desc:'A saturated blue hoodie with a big white Circle printed across the chest. Heavyweight brushed-back fleece with a double-layered hood, kangaroo pocket and flat drawcords.'},
  'square-tee-white': COPY['square-tee'],
  'circle-tee-grey': COPY['circle-tee'],
  'triangle-tee-yellow': COPY['triangle-tee'],
  'circle-tee-blue': COPY['circle-tee'],
});
const ALL_PRODUCTS = [
  {id:'square-tee-white', name:'Square Tee White', cat:'t-shirts', price:45, tag:'New', colour:'White / Black', tone:'#f2f2f2', shape:'square', sizes:CLOTHING, images:[I('tee-white-square-front'),I('tee-white-square-side-left'),I('tee-white-square-side-right'),I('tee-white-square-back')]},
  {id:'circle-tee-grey', name:'Circle Tee Grey', cat:'t-shirts', price:45, tag:'New', colour:'Grey / Red', tone:'#9a9a9a', shape:'circle', sizes:CLOTHING, images:[I('tee-grey-circle-front'),I('tee-grey-circle-side-left'),I('tee-grey-circle-side-right'),I('tee-grey-circle-back')]},
  {id:'triangle-tee-yellow', name:'Triangle Tee Yellow', cat:'t-shirts', price:45, tag:'New', colour:'Yellow / Navy', tone:'#f0b82a', shape:'tri', sizes:CLOTHING, images:[I('tee-yellow-triangle-front'),I('tee-yellow-triangle-side-left'),I('tee-yellow-triangle-side-right'),I('tee-yellow-triangle-back')]},
  {id:'circle-tee-blue', name:'Circle Tee Blue', cat:'t-shirts', price:45, tag:'New', colour:'Blue / White', tone:'#1f3fc4', shape:'circle', sizes:CLOTHING, images:[I('tee-blue-circle-front'),I('tee-blue-circle-side-left'),I('tee-blue-circle-side-right'),I('tee-blue-circle-back')]},
  {id:'square-hoodie-white', name:'Square Hoodie White', cat:'sweats', price:110, tag:'New', colour:'White / Black', tone:'#f2f2f2', shape:'square', sizes:CLOTHING, images:[I('hoodie-white-square-front'),I('hoodie-white-square-side-left'),I('hoodie-white-square-side-right'),I('hoodie-white-square-back')]},
  {id:'circle-sweatshirt-grey', name:'Circle Sweatshirt Grey', cat:'sweats', price:95, tag:'New', colour:'Grey / Red', tone:'#9a9a9a', shape:'circle', sizes:CLOTHING, images:[I('sweat-grey-circle-front'),I('sweat-grey-circle-threeq'),I('sweat-grey-circle-side'),I('sweat-grey-circle-back')]},
  {id:'triangle-hoodie-yellow', name:'Triangle Hoodie Yellow', cat:'sweats', price:110, tag:'New', colour:'Yellow / Navy', tone:'#f0b82a', shape:'tri', sizes:CLOTHING, images:[I('hoodie-yellow-triangle-front'),I('hoodie-yellow-triangle-side-left'),I('hoodie-yellow-triangle-side-right'),I('hoodie-yellow-triangle-back')]},
  {id:'circle-sweatshirt-blue', name:'Circle Sweatshirt Blue', cat:'sweats', price:95, tag:'New', colour:'Blue / White', tone:'#1f3fc4', shape:'circle', sizes:CLOTHING, images:[I('sweat-blue-circle-front'),I('sweat-blue-circle-threeq'),I('sweat-blue-circle-side'),I('sweat-blue-circle-back')]},
  {id:'circle-hoodie-grey', name:'Circle Hoodie Grey', cat:'sweats', price:110, tag:'New', colour:'Grey / Red', tone:'#9a9a9a', shape:'circle', sizes:CLOTHING, images:[I('hoodie-grey-circle-front'),I('hoodie-grey-circle-side-left'),I('hoodie-grey-circle-side-right'),I('hoodie-grey-circle-back')]},
  {id:'triangle-sweatshirt-yellow', name:'Triangle Sweatshirt Yellow', cat:'sweats', price:95, tag:'New', colour:'Yellow / Navy', tone:'#f0b82a', shape:'tri', sizes:CLOTHING, images:[I('sweat-yellow-triangle-front'),I('sweat-yellow-triangle-threeq'),I('sweat-yellow-triangle-side'),I('sweat-yellow-triangle-back')]},
  {id:'circle-hoodie-blue', name:'Circle Hoodie Blue', cat:'sweats', price:110, tag:'New', colour:'Blue / White', tone:'#1f3fc4', shape:'circle', sizes:CLOTHING, images:[I('hoodie-blue-circle-front'),I('hoodie-blue-circle-side-left'),I('hoodie-blue-circle-side-right'),I('hoodie-blue-circle-back')]},
  {id:'square-sweatshirt-white', name:'Square Sweatshirt White', cat:'sweats', price:95, tag:'New', colour:'White / Black', tone:'#f2f2f2', shape:'square', sizes:CLOTHING, images:[I('sweat-white-square-front'),I('sweat-white-square-threeq'),I('sweat-white-square-side'),I('sweat-white-square-back')]},
  {id:'square-tote-white', name:'Square Tote White', cat:'accessories', price:30, tag:'New', colour:'White / Black', tone:'#f2f2f2', shape:'square', sizes:['One size'], images:[I('tote-white-square-front'),I('tote-white-square-flat'),I('tote-white-square-detail'),I('tote-white-square-opposite'),I('tote-white-square-back')]},
  {id:'circle-tote-grey', name:'Circle Tote Grey', cat:'accessories', price:30, tag:'New', colour:'Grey / Red', tone:'#9a9a9a', shape:'circle', sizes:['One size'], images:[I('tote-grey-circle-front'),I('tote-grey-circle-flat'),I('tote-grey-circle-detail'),I('tote-grey-circle-opposite'),I('tote-grey-circle-back')]},
  {id:'triangle-tote-yellow', name:'Triangle Tote Yellow', cat:'accessories', price:30, tag:'New', colour:'Yellow / Navy', tone:'#f0b82a', shape:'tri', sizes:['One size'], images:[I('tote-yellow-triangle-front'),I('tote-yellow-triangle-flat'),I('tote-yellow-triangle-detail'),I('tote-yellow-triangle-opposite'),I('tote-yellow-triangle-back')]},
  {id:'circle-tote-blue', name:'Circle Tote Blue', cat:'accessories', price:30, tag:'New', colour:'Blue / White', tone:'#1f3fc4', shape:'circle', sizes:['One size'], images:[I('tote-blue-circle-front'),I('tote-blue-circle-flat'),I('tote-blue-circle-detail'),I('tote-blue-circle-opposite'),I('tote-blue-circle-back')]},
  {id:'square-cap-white', name:'Square Cap White', cat:'accessories', price:35, tag:'New', colour:'White / Black', tone:'#f2f2f2', shape:'square', sizes:['One size'], images:[I('cap-white-square-worn'),I('cap-white-square-threeq'),I('cap-white-square-front'),I('cap-white-square-back')]},
  {id:'circle-cap-grey', name:'Circle Cap Grey', cat:'accessories', price:35, tag:'New', colour:'Grey / Red', tone:'#9a9a9a', shape:'circle', sizes:['One size'], images:[I('cap-grey-circle-worn'),I('cap-grey-circle-threeq'),I('cap-grey-circle-front'),I('cap-grey-circle-back')]},
  {id:'triangle-cap-yellow', name:'Triangle Cap Yellow', cat:'accessories', price:35, tag:'New', colour:'Yellow / Navy', tone:'#f0b82a', shape:'tri', sizes:['One size'], images:[I('cap-yellow-triangle-worn'),I('cap-yellow-triangle-threeq'),I('cap-yellow-triangle-front'),I('cap-yellow-triangle-back')]},
  {id:'circle-cap-blue', name:'Circle Cap Blue', cat:'accessories', price:35, tag:'New', colour:'Blue / White', tone:'#1f3fc4', shape:'circle', sizes:['One size'], images:[I('cap-blue-circle-worn'),I('cap-blue-circle-threeq'),I('cap-blue-circle-front'),I('cap-blue-circle-back')]},
  {id:'circle-tee',     name:'Circle Tee',        cat:'t-shirts',   price:45,  tag:'New',        colour:'Charcoal / Blue',  tone:'#5a5a5a', shape:'circle',  sizes:CLOTHING,     images:[I('circle-tee-blue'),I('circle-tee-red'),I('label-detail'),I('tee-blue-street')]},
  {id:'square-tee',     name:'Square Tee',        cat:'t-shirts',   price:45,  tag:'',           colour:'Charcoal / Yellow',tone:'#5a5a5a', shape:'square',  sizes:CLOTHING,     images:[I('square-tee-white'),I('label-detail'),I('tee-blue-street'),I('circle-tee-blue')]},
  {id:'circle-sweat',   name:'Circle Sweatshirt', cat:'sweats',   price:95,  tag:'Bestseller', colour:'Sky Blue',         tone:'#2a9fd8', shape:'circle',  sizes:CLOTHING,     images:[I('circle-sweat-blue'),I('circle-sweat-orange'),I('spot-sweat'),I('label-detail')]},
  {id:'logo-hoodie',    name:'Logo Hoodie',       cat:'sweats',   price:110, tag:'',            colour:'Orange',           tone:'#f08a1c', shape:'pill',    sizes:CLOTHING,     images:[I('logo-hoodie'),I('label-detail'),I('spot-sweat'),I('circle-sweat-orange')]},
  {id:'logo-tote',      name:'Logo Tote',         cat:'accessories', price:30,  tag:'',           colour:'Acid Yellow',      tone:'#d8f000', shape:'square',  sizes:['One size'], images:[I('tote-yellow'),I('circle-tee-blue'),I('label-detail')]},
  {id:'triangle-tee',   name:'Triangle Tee',      cat:'t-shirts',  price:45,  tag:'New',        colour:'Charcoal / Green', tone:'#5a5a5a', shape:'tri',     sizes:CLOTHING,     images:[I('triangle-tee'),I('tee-blue-street'),I('label-detail'),I('circle-tee-blue')]},
  {id:'logo-cap',       name:'Logo Cap',          cat:'accessories', price:35, tag:'New',        colour:'Black',            tone:'#111111', shape:'circle',  sizes:['One size'], images:[I('label-detail'),I('spot-sweat'),I('tee-blue-street')]},
  {id:'circle-beanie',  name:'Circle Beanie',     cat:'accessories', price:30, tag:'',           colour:'Orange',           tone:'#f08a1c', shape:'circle',  sizes:['One size'], images:[I('circle-sweat-orange'),I('label-detail'),I('logo-hoodie'),I('spot-sweat')]},
  {id:'logo-socks',     name:'Logo Socks',        cat:'accessories', price:15, tag:'',           colour:'White / Black',    tone:'#eeeeee', shape:'square',  sizes:['One size'], images:[I('label-detail'),I('square-tee-white'),I('circle-tee-red')]}
].map(p=>({...p, ...COPY[p.id]}));
/* Older placeholder products replaced by the studio tees and hoodies. They stay routable (journal articles link to them) but are hidden from every listing. */
const ARCHIVED = new Set(['circle-tee','square-tee','triangle-tee','circle-sweat','logo-hoodie','logo-tote','logo-cap','circle-beanie','logo-socks']);
const PRODUCTS = ALL_PRODUCTS.filter(p=>!ARCHIVED.has(p.id));
const SHOP_PRODUCTS = PRODUCTS;
/* Colourways (swatches switch the main image and colour label) */
const COLOURS = {
  'circle-tee':  [['Charcoal / Blue','circle-tee-blue'],['Charcoal / Red','circle-tee-red']],
  'circle-sweat':[['Sky Blue','circle-sweat-blue'],['Orange','circle-sweat-orange']]
};
/* Extra gallery shots so each product shows more than its first four images */
const EXTRA = ['label-detail','tee-blue-street','spot-sweat','triangle-tee','circle-sweat-orange'];
ALL_PRODUCTS.forEach(p=>{ if(!p.images) return; if(/^(square|circle|triangle)-(tee|hoodie|sweatshirt|tote|cap)-(white|grey|yellow|blue)$/.test(p.id)) return; const have=new Set(p.images); EXTRA.forEach(n=>{ if(p.images.length<6 && !have.has(I(n))) { p.images.push(I(n)); have.add(I(n)); } }); });
/* Stock per size (placeholder): 0 = sold out, 1 to 3 = low stock */
const STOCK = {'circle-tee':{XS:0,L:2},'triangle-tee':{XL:0,S:3},'circle-sweat':{XS:0,M:1},'logo-hoodie':{S:2},'square-tee':{XL:1}};
const stockOf = (id,size) => (STOCK[id] && size in STOCK[id]) ? STOCK[id][size] : 20;
/* Promo codes */
const PROMOS = {WELCOME10:0.10};
const SHIPPING = [
  {id:'standard', label:'Standard', note:'3 to 5 working days', price:4.95},
  {id:'express',  label:'Express',  note:'Next working day',    price:9.95}
];
const FREE_SHIP_OVER = 75;
const CURRENCY = 'GBP';

/* ================= Helpers ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const view = $('#view');
const fmt = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:CURRENCY}).format(n);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = id => ALL_PRODUCTS.find(p=>p.id===id);
const catOf = id => CATEGORIES.find(c=>c.id===id);
const store = {
  get(k,d){try{const v=localStorage.getItem('onomono-'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('onomono-'+k,JSON.stringify(v))}catch(e){}}
};

/* Placeholder imagery: four "shots" per product (front, back, detail, flat). */
const shapes = {
  circle:'<circle cx="50" cy="50" r="40"/>',
  square:'<rect x="14" y="14" width="72" height="72" rx="4"/>',
  tri:'<path d="M50 10 92 86H8Z"/>',
  ring:'<circle cx="50" cy="50" r="34" fill="none" stroke-width="14"/>',
  pill:'<rect x="10" y="32" width="80" height="36" rx="18"/>',
  diamond:'<path d="M50 6 94 50 50 94 6 50Z"/>'
};
const SHOTS = 4;
const shot = (p,i) => {
  if (p.images && p.images.length) return `<div class="ph"><img src="${esc(p.images[i % p.images.length])}" alt="" loading="lazy"></div>`;
  const t = ['', 'transform:rotate(18deg) scale(.82)', 'transform:scale(1.9)', 'transform:rotate(-8deg) scale(.6)'][i%SHOTS];
  const bg = i===3 ? `style="background:${p.tone}"` : '';
  const fill = i===3 ? '#f2f2f2' : p.tone;
  return `<div class="ph" ${bg}><svg viewBox="0 0 100 100" fill="${fill}" stroke="${fill}" aria-hidden="true" style="${t}">${shapes[p.shape]}</svg></div>`;
};

/* ================= Cart ================= */
let cart = store.get('cart',[]).filter(l=>byId(l.id));
const count = () => cart.reduce((a,l)=>a+l.qty,0);
const saveCart = () => { store.set('cart',cart); $('#count').textContent = $('#bagcount').textContent = count(); renderBag(); };
const addToCart = (id,size,qty=1,colour) => {
  const l = cart.find(x=>x.id===id && x.size===size && (x.colour||'')===(colour||''));
  if (l) l.qty = Math.min(l.qty+qty,10); else cart.push(colour?{id,size,qty,colour}:{id,size,qty});
  saveCart();
};
const changeQty = (i,d) => { const l=cart[i]; if(!l) return; l.qty+=d; if(l.qty<1) cart.splice(i,1); else l.qty=Math.min(l.qty,10); saveCart(); };
const totals = shipId => {
  const sub = cart.reduce((a,l)=>a+byId(l.id).price*l.qty,0);
  const s = SHIPPING.find(x=>x.id===shipId) || SHIPPING[0];
  const ship = sub===0 ? 0 : (s.id==='standard' && sub>=FREE_SHIP_OVER ? 0 : s.price);
  const code = store.get('promo',''), disc = PROMOS[code] ? Math.round(sub*PROMOS[code]*100)/100 : 0;
  return {sub, ship, disc, code, total:sub-disc+ship};
};
const lineImg = (p,l) => { const cw=(COLOURS[p.id]||[]).find(c=>c[0]===l.colour); return cw ? `<div class="ph"><img src="${I(cw[1])}" alt="" loading="lazy"></div>` : shot(p,0); };
const lineHtml = (l,i,edit) => { const p=byId(l.id); const pr=`<span class="price">${fmt(p.price*l.qty)}</span>`; return edit ? `<div class="line ed">
  <a href="#${p.id}">${lineImg(p,l)}</a>
  <div class="lb"><div class="lt"><a href="#${p.id}" class="nm">${esc(p.name)}</a></div><div class="mute">${esc(l.colour||p.colour)} · ${esc(l.size)}</div>
    <div class="ctl"><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Decrease quantity">−</button><span>${l.qty}</span><button data-i="${i}" data-d="1" aria-label="Increase quantity">+</button></div><button class="link" data-rm="${i}">Remove</button>${pr}</div></div></div>` : `<div class="line">
  <a href="#${p.id}">${lineImg(p,l)}</a>
  <div><a href="#${p.id}" class="nm">${esc(p.name)}</a><div class="mute">${esc(l.colour||p.colour)} · ${esc(l.size)} · Qty ${l.qty}</div></div>
  ${pr}</div>`; };

/* Free-shipping progress line */
const shipProg = sub => { const left = FREE_SHIP_OVER - sub, pc = Math.min(100, sub/FREE_SHIP_OVER*100);
  return `<div class="shipprog"><p>${left>0 ? `${fmt(left)} to free UK shipping` : 'You get free UK shipping'}</p><span class="bar"><span style="width:${pc}%"></span></span></div>`; };
/* ================= Bag drawer ================= */
const bag = $('#bag'), scrim = $('#scrim');
let lastFocus = null;
const openBag = () => { lastFocus=document.activeElement; bag.classList.add('on'); bag.setAttribute('aria-hidden','false'); scrim.hidden=false; bag.focus(); };
const closeBag = () => { bag.classList.remove('on'); bag.setAttribute('aria-hidden','true'); scrim.hidden=true; if(lastFocus) lastFocus.focus(); };
function renderBag(){
  const b = $('#bagbody');
  if (!cart.length) { b.innerHTML = `<div class="empty" style="padding-inline:0"><p>Your bag is empty. Lovely bag, though.</p><a class="btn" href="#shop">Shop all</a></div>`; return; }
  const t = totals('standard');
  b.innerHTML = shipProg(t.sub) + cart.map((l,i)=>lineHtml(l,i,true)).join('') + `<div class="bagfoot">
    <div class="sumrow big"><span>Subtotal</span><span class="price">${fmt(t.sub)}</span></div>
    <a class="btn wide" href="#checkout">Checkout</a></div>`;
}
$('#bagbtn').addEventListener('click', openBag);
$('#bagclose').addEventListener('click', closeBag);
scrim.addEventListener('click', closeBag);
bag.addEventListener('click', e => {
  const b = e.target.closest('button');
  const changed = b && (b.dataset.d || b.dataset.rm);
  if (b && b.dataset.d) changeQty(+b.dataset.i, +b.dataset.d);
  if (b && b.dataset.rm) { cart.splice(+b.dataset.rm,1); saveCart(); }
  if (e.target.closest('a')) closeBag();
  if (changed && (location.hash==='#checkout' || location.hash==='#cart')) route();
});

/* ================= Journal ================= */
const POSTS = [
  {id:'journal-print-studio', cat:'Studio', head:'The print studio', date:'27th November', img:'print-studio-red-circle', title:'Inside the print studio: how a circle gets made',
   body:['Every ONOMONO circle starts as a single screen, a bucket of ink and a lot of patience. We spent a morning with our printers to see how the Circle Hoodie comes together.',
         'The studio sits at the end of a quiet yard, two rooms and a drying rack that runs the length of the back wall. By eight the lights are on, the radio is low and the first screens are already leaning against the sink, still wet from the night before.',
         'Everything begins with the artwork. The circle is drawn once, at full size, and never redrawn. That single file has been burned onto every screen we have made since the first run, which is why the shape on a sweat from three years ago matches the one on a sweat from last week to the millimetre.',
         'Burning a screen is the quiet part of the day. A frame of fine mesh is coated in light sensitive emulsion, the circle is laid on top, and the whole thing is exposed under a lamp. Where the light hits, the emulsion hardens. Where the circle blocks it, the emulsion washes away and leaves an open window for the ink.',
         'Then comes the colour. The orange started as a swatch on the studio wall, pinned next to a dozen near misses. Getting it onto fleece took six test runs and a lot of squinting under daylight bulbs. Too warm and it read as red, too cool and it went flat. The final mix is the one you see here, written down to the gram so it can be made again.',
         'Each piece is pulled by hand, two passes per colour. The first pass lays down a base and pushes ink into the fibres. The second sits on top and gives the circle its weight. Skip it and the print looks thin. Rush it and the edges bleed. Our printers can tell by the sound of the squeegee whether a pass has gone well.',
         'Fleece is harder to print than jersey. The brushed back makes the cloth thick and soft, which is what you want to wear and the opposite of what you want to print on. Every sweat is laid flat on the platen, smoothed by hand and held in place with a light spray of adhesive so nothing shifts between passes.',
         'After printing, each piece goes through the dryer slowly. Curing is what turns wet ink into something permanent, and it cannot be hurried. Too hot and the fleece scorches, too quick and the print cracks in the wash. We run it slower than most, so the ink sits into the fleece rather than on top of it.',
         'Every sweat is then checked one by one, under the same daylight bulbs used to mix the colour. Anything with a pinhole, a smudge or a circle that sits a few millimetres off centre goes into a box under the bench. Those become samples, gifts and the occasional studio uniform.',
         'Finally everything is folded by the same two people who printed it. It is a small thing, but it means the people who know each piece best are the last to touch it before it leaves.',
         'It is slower than a machine line, and it is the reason the print still looks right after fifty washes. A run of a hundred sweats takes most of a week. We think that is about the right speed.',
         'We could print faster, but the circle is the whole point, so we would rather print it properly.']},
  {id:'journal-tote-season', cat:'Stories', head:'Tote season', date:'6th November', img:'tote-season-street', inline:['tote-season-cafe','tote-season-bike'], title:'Tote season: ten days, one bag, one city',
   body:['We gave a Yellow Tote to a friend of the studio and asked them to carry nothing else for ten days. Groceries, laptops, a wet towel, one very heavy record haul.',
         'The rules were simple. No backpack, no carrier bags, no handing things to someone else to hold. If it needed carrying, it went in the tote.',
         'Day one was easy: a laptop, a charger, a paperback and lunch. The bag barely noticed. By day two it had picked up a gym kit, and by day three a pair of trainers that were not going to fit anywhere else.',
         'The canvas is 340gsm, which sounds like a spec sheet number until you load it with six bottles of wine and it does not complain. The handles are double-stitched for the same reason.',
         'Midweek brought the record shop. Eleven LPs, one long walk home and a strap that stayed exactly where it was sewn. We had worried about the corners. We did not need to.',
         'Then it rained, properly, for most of a day. Canvas this heavy does not pretend to be waterproof, but it held its shape and kept the worst of it off a paperback that is still readable.',
         'Somewhere around day six the bag stopped feeling new. The creases settled in, the yellow softened slightly at the folds and it started to stand up on its own when put down.',
         'The weekend was the market: bread, fruit, a bunch of flowers poking out the top and a jar of honey that made it home intact. People asked where it was from twice in one morning.',
         'Day eight was a wet towel and a swimsuit, the one job we expected to cause trouble. It dried overnight on the back of a chair and smelled of nothing at all the next day.',
         'By day nine it had been on two buses, a train, a bike handlebar and the floor of a busy bar. The only damage was a small coffee mark that came out with cold water.',
         'Ten days later it is a little softer, a little grubbier and exactly as square as when it left us. That is the whole test, really.',
         'A bag should get better the more you use it.']},
  {id:'journal-heavyweight', cat:'Making', head:'Heavyweight', date:'1st October', img:'heavyweight-tee-stack', title:'Why we only make heavyweight tees',
   body:['A good T-shirt should hold its shape on the hanger and on you. That is why every ONOMONO tee is cut from 220gsm organic cotton jersey.',
         'Most everyday tees sit somewhere around 150gsm. They feel soft in the shop and tired after a dozen washes, twisting at the seams and thinning at the collar.',
         'Heavier fabric drapes better, takes a print more cleanly and lasts longer between replacements. It costs more to make, and we think it is the most honest way to make a basic.',
         'The difference is easy to feel. Pick up one of our tees and it has weight in the hand, like a shirt rather than a vest. It falls straight instead of clinging.',
         'It matters for the print too. Thin jersey stretches under the squeegee and the ink spreads. Dense jersey stays still, so the circle, square or triangle sits exactly where it should with clean edges.',
         'The cotton is organic and grown without synthetic pesticides. It is knitted and finished in Portugal, close to where the tees are cut and sewn, so the whole thing travels less.',
         'The fit is relaxed with a dropped shoulder, so it sits square without looking oversized.',
         'We tested the pattern on a lot of different people before we settled on it. Too boxy and it looks borrowed, too slim and the weight of the fabric works against you. This sits in the middle.',
         'The collar is a narrow rib, double-stitched, and cut to stay flat. It is usually the first thing to go on a cheap tee, so we spent more time on it than anything else.',
         'Each tee is washed before it leaves the factory to take out most of the shrinkage. Wash it cold, dry it flat and it should stay the size you bought for years.',
         'A heavyweight tee is not a fashion statement. It is just a better version of the thing you already wear most.',
         'Buy fewer, wear them more.']},
  {id:'journal-the-label', cat:'Making', head:'The label', date:'12th September', img:'tee-grey-circle-back', title:'The label: small details, made to last',
   body:['Nobody buys a garment for the label, but everyone notices a bad one. Ours is woven, not printed, and stitched on all four sides so it never curls.',
         'We spent longer on that small rectangle than most people would think reasonable. It went through five rounds of samples before we were happy.',
         'The first versions were printed satin. They looked sharp on day one and frayed by the tenth wash. The edges scratched, and the ink faded unevenly.',
         'A woven label is made on a loom, with the letters built into the cloth rather than sitting on top of it. It cannot fade or peel, because there is nothing to peel.',
         'We use a fine damask weave, which keeps the label soft against the skin and the lettering crisp. The wordmark is set at the smallest size that still reads clearly.',
         'Stitching on all four sides is the other half of it. Labels sewn along one edge flip up, curl and poke out of collars. Ours stays flat because it has nowhere to go.',
         'Inside the side seam there is a second label with the care instructions, also woven. It is easy to cut out, though we would rather you kept it.',
         'Every label carries the size in a single clear character, so you can find yours in a pile without unfolding anything.',
         'The colours are kept simple: black on white for light garments, white on black for dark ones. Nothing that competes with the print on the front.',
         'It is a small thing. It is also the first thing you touch when you pull something on, so we think it is worth getting right.',
         'If you never think about our label, it has done its job.',
         'The best details are the ones you never notice.']},
  {id:'journal-blue-on-blue', cat:'Studio', head:'Blue on blue', date:'28th August', img:'tee-blue-circle-front', title:'Blue on blue: the story behind the colourway',
   body:['The blue Circle Tee began as a mistake: a test print on the wrong blank. We liked it more than the plan.',
         'The plan had been simple: a white circle on a navy tee, our usual contrast. Someone grabbed a mid-blue blank by accident, and the press was already loaded with a pale blue ink from another job.',
         'The result came off the dryer and sat on the bench for an afternoon. Everybody who walked past picked it up.',
         'Tone-on-tone is harder to print than contrast. The ink has to be dense enough to read but close enough to the cloth that it looks deliberate. This one took three goes.',
         'On the first attempt the circle almost disappeared. From a few steps away it looked like a stain. We darkened the ink a little at a time until the shape held its own.',
         'The second attempt went too far the other way and read as a bright disc on a dull shirt. That is a fine T-shirt, but it is not this one.',
         'The third run landed it. Up close you can see the circle clearly. Across a room it becomes something quieter, a change in texture more than a change in colour.',
         'Blue is a forgiving colour on cloth. It wears in rather than wearing out, softening at the seams and the collar in a way that looks lived in rather than faded.',
         'We now keep a strip of the original wrong blank pinned to the studio wall, next to the swatch we eventually signed off.',
         'It reminds us that a good result can come from an accident, as long as somebody stops to look at it properly.',
         'It has quietly become one of our best sellers, mostly bought by people who already own the white one.',
         'Some of the best things we make were never on the plan.']},
  {id:'journal-street', cat:'Stories', head:'Street day', date:'3rd August', img:'cap-grey-circle-worn', title:'Out on the street with the new drop',
   body:['We took the new pieces out of the studio and into the city for a day. No set, no lights, just a camera and a long walk.',
         'Studio shots are useful. They show the colour accurately and the print in detail. What they do not show is how clothes behave once they leave the hanger.',
         'So we packed a bag with the new drop, asked a few friends to meet us early and set off with no route planned beyond a coffee at the start.',
         'The first stop was a laundrette, mostly because it was open and warm. The machines, the tiles and the strip lights turned out to suit the colours better than any backdrop we could have built.',
         'From there we followed the light. Side streets in the morning, the market at lunch, a car park roof as the sun dropped. Nobody changed outfits more than twice.',
         'Heavyweight cotton photographs differently when it moves. The sweats hold their shape when someone turns, and the tees fall straight even in the wind.',
         'We shot everything handheld and did not retouch the creases. A shirt that has been worn for six hours should look like it.',
         'A few strangers asked what we were doing. One asked where the sweatshirt was from and walked off with the website written on a receipt.',
         'By the end of the day we had a few hundred frames, two sore feet each and a much better sense of how the collection actually looks on people.',
         'The results are the most honest pictures we have of the clothes: worn, moving, a bit creased. Exactly how they are meant to be.',
         'Some of these images are now on the product pages, next to the studio shots, so you can see both.',
         'Clothes look best on someone going somewhere.']},
  {id:'journal-yellow', cat:'Studio', head:'Mixing yellow', date:'15th July', img:'tee-yellow-triangle-front', title:'Mixing yellow: the hardest colour we print',
   body:['Yellow looks simple until you try to print it. Too green and it turns sickly, too orange and it reads as mustard. The Square Tee in yellow took longer to get right than anything else this year.',
         'Part of the problem is light. Yellow shifts more than any other colour between daylight, shop lighting and a phone screen. A shade that looks perfect at noon can look dirty by evening.',
         'Part of it is the cloth. Cotton jersey is never pure white, and the slight warmth of the fibre pulls yellow ink towards orange once it cures.',
         'We started with a standard ink and adjusted from there. A touch of white to soften it, a touch of blue to cool it, and a lot of throwing away mixes that looked right in the bucket and wrong on the shirt.',
         'We ended up mixing the ink by eye under daylight bulbs, then checking every batch against a swatch pinned to the studio wall since spring.',
         'Every test was printed, cured and then worn for a day before we judged it. Colour on a flat shirt on a table tells you very little about how it looks on a person.',
         'The square itself is printed in two passes, like everything we make. With yellow the second pass matters more than usual, because a thin layer lets the cloth show through and dulls the colour.',
         'We also changed the curing temperature slightly for this run. Yellow pigments are sensitive to heat, and a few degrees too hot was enough to shift the colour visibly.',
         'In the end it took eleven rounds to land on the final mix. The recipe is now written down to the gram and kept next to the swatch.',
         'It is the brightest thing we make, and it is the one people stop us in the street to ask about.',
         'We think it was worth every one of those eleven rounds, even if we never want to mix yellow again.',
         'Getting a colour right is mostly patience.']},
  {id:'journal-red-circle', cat:'Making', head:'Red circle', date:'30th June', img:'tee-grey-circle-front', title:'One shape, five colours: how the Circle Tee grew',
   body:['The Circle Tee started in one colour. Customers kept asking for more, so we tested every shade we could find against the same white circle.',
         'The rule from the start was that the circle itself would never change. Same size, same position, same white ink. Only the tee underneath could move.',
         'That sounds like a simple brief. In practice it meant ordering sample blanks in more than twenty colours and printing the same circle on every one of them.',
         'Some worked straight away. Others looked great on screen and flat on cloth. Red made the cut on the first try.',
         'Red has a confidence that suits a single bold shape. The white circle sits on it cleanly, and the colour holds up wash after wash without drifting towards pink.',
         'Green was the opposite. We tried four different greens, and each one either swallowed the circle or made it look like a sign. None of them made it.',
         'Blue arrived by accident, from a misprint that turned into its own story. Black and white were always going to be there. Yellow was the last to join, and the hardest.',
         'Each new colour goes through the same process: a short test run, a week of wear, a few washes, and a long look under daylight before we commit to a full run.',
         'We have kept the colour count deliberately small. Five is enough to choose from without turning a simple T-shirt into a catalogue.',
         'Five colours later, the circle is still the same size, in the same place, printed by the same two hands.',
         'If a sixth colour ever arrives, it will have to earn its place the same way.',
         'One good shape can carry a lot of colour.']},
  {id:'journal-mono-tote', cat:'Stories', head:'Mono tote', date:'12th June', img:'tote-white-square-front', title:'A week of errands with the Square Tote',
   body:['We wanted to know how the Square Tote handles a normal week, so we used it for everything: the market, the gym, the post office and one long train ride.',
         'Monday was the office. A laptop, a notebook, a water bottle and a jumper in case the heating failed. The bag sat on the floor under the desk all day without slumping.',
         'Tuesday was the gym, which meant trainers, a towel and the bag being thrown into a locker that was slightly too small. It came out looking exactly the same.',
         'Wednesday was the post office with a stack of parcels, followed by the supermarket on the way home. The handles took the weight of both without stretching.',
         'Thursday brought the long train ride. The tote lived on the luggage rack and then on a lap, holding a book, snacks and a camera. It is flat enough to fit almost anywhere.',
         'Black canvas hides a lot. Coffee, rain and a leaking bottle of olive oil all came out in one cold wash.',
         'The olive oil was Friday. We expected that to be the end of the experiment. A wash on a cool cycle, a night drying on a radiator, and the only sign was a slightly softer patch near the base.',
         'Saturday was the market, which every tote is designed for. It took a week of vegetables, bread and a bag of oranges that tested the stitching more than anything else had.',
         'The canvas is the same 340gsm as the Yellow Tote, with the same double-stitched handles. In black it feels more like an everyday bag and less like a statement.',
         'The print is a single white wordmark, small enough to be quiet and printed in two passes so it does not crack where the bag folds.',
         'By Sunday it had earned a permanent spot by the front door.',
         'The best bag is the one you stop thinking about.']},
  {id:'journal-spots', cat:'Making', head:'Spots', date:'20th May', img:'hoodie-white-square-front', title:'Spots: printing a pattern by hand',
   body:['A single circle is one pull of the screen. A field of spots is a different job entirely. Every sweat in this run has its pattern lined up by eye.',
         'The spot pattern started as a sketch on the back of a delivery note: a loose grid of circles that drifts slightly out of line, as though someone printed it a little too quickly.',
         'Turning that into something we could print by hand took longer than the sketch suggested. The spots have to wrap around the body, across the seams and onto the sleeves.',
         'We built a jig to keep each piece square on the press, then printed the spots in three passes so the edges stay crisp.',
         'The jig is a simple wooden frame that holds the sweat at the shoulders and hem. Without it the fleece shifts by a few millimetres between passes, which is enough to blur every edge.',
         'The yellow ink is mixed to sit brightly on the grey marl, and printed thick enough that the marl does not show through. Grey and yellow is a combination that looks easy and is not.',
         'Each pass covers a different section of the pattern. The printer lines up the screen by eye against the spots already on the garment, then pulls.',
         'It is slow. A good day produces around thirty sweats, compared with a hundred or more for a single circle.',
         'Curing a print this large takes longer too. The whole front of the sweat is covered in ink, so it needs more time in the dryer to set properly without scorching the fleece.',
         'Every piece is checked against a master sample before it is folded. Anything noticeably off goes to the studio samples box.',
         'No two are quite identical, which is exactly how we like it.',
         'Hand-printed should look like it was made by a person.']},
];
const POST_SECTIONS = {
  'journal-yellow':[
    ['Daylight only','Yellow shifts under warm bulbs, so every batch is checked by the window before it goes near a shirt.','square-tee-white'],
    ['One swatch to rule them','A single printed square on the studio wall is the reference for every run since spring.','square-tee-white'],
    ['Wear it loud','It sits best with plain black or blue. We like it under the Circle Hoodie.','circle-hoodie-grey']],
  'journal-red-circle':[
    ['Testing shades','Every new colour is printed on a short test run first and worn for a week before we commit.','circle-tee-grey'],
    ['Same circle, every time','The circle never moves. Same size, same position, so the set always lines up.','circle-tee-blue'],
    ['From tee to sweat','The best colours graduate to the Circle Hoodie.','circle-hoodie-blue']],
  'journal-mono-tote':[
    ['Monday to Wednesday','Market runs and a gym bag. The base stayed flat and the handles held.','square-tote-white'],
    ['Thursday: the spill','One leaking bottle of oil, one cold wash, no trace.','square-tote-white'],
    ['The weekend','A long train ride and a cap stuffed in the side pocket.','square-cap-white']],
  'journal-spots':[
    ['Building the jig','A simple wooden guide keeps each sweat square on the press.','circle-hoodie-blue'],
    ['Three passes','Spots are printed in three passes so every edge stays sharp.','circle-hoodie-blue'],
    ['Small runs','Patterns take longer, so they come in small batches. When they are gone, they are gone.','circle-hoodie-grey']],
    'journal-print-studio':[
    ['Mixing the colour','The grey started as a swatch on the studio wall. Getting it onto fleece took six test runs and a lot of squinting under daylight bulbs.','circle-hoodie-blue'],
    ['Two passes per colour','Each circle is pulled twice by hand so the ink sits deep in the fibres. It is the slow way, and the reason the print survives the wash.','circle-hoodie-blue'],
    ['Curing and finishing','Prints are cured slowly, checked one by one and folded by the same two people who printed them.','circle-hoodie-grey']],
  'journal-tote-season':[
    ['Day one to three: the commute','Laptop, lunch, a book that never got read. The bag sat square on a crowded train and did not lose its shape.','circle-tote-grey'],
    ['Day four to seven: the heavy stuff','A weekly shop and a record haul. The 340gsm canvas and double-stitched handles did exactly what they are there for.','circle-tote-grey'],
    ['Day eight to ten: the beach','Sand, a wet towel and an ice cream incident. One cold wash later it was back to work.','circle-cap-grey']],
  'journal-heavyweight':[
    ['The weight','At 220gsm the jersey holds its shape on the hanger and on you. Lighter tees cling; this one sits.','square-tee-white'],
    ['The cut','A relaxed body and dropped shoulder keep things square without tipping into oversized.','circle-tee-blue'],
    ['The print','Heavier cloth takes ink more cleanly, so every edge of the graphic stays sharp.','triangle-tee-yellow']],
  'journal-the-label':[
    ['Woven, not printed','A woven label will outlast the garment it is sewn into. A printed one fades by summer.','circle-hoodie-grey'],
    ['Stitched on four sides','No curling, no scratching, no flapping tab at the back of your neck.','circle-hoodie-blue'],
    ['Small details elsewhere','The same thinking runs through our socks, caps and beanies.','square-cap-white']],
  'journal-blue-on-blue':[
    ['A happy accident','A test screen loaded onto the wrong blank. We liked it more than the plan.','circle-tee-blue'],
    ['Tone on tone','Close colours are harder to print. The ink has to be dense enough to read but quiet enough to look deliberate.','circle-tee-blue'],
    ['Wear it with','It pairs with almost anything. We like it under the Circle Hoodie.','circle-hoodie-grey']],
  'journal-street':[
    ['No set, no lights','Just a camera, a long walk and the new pieces worn the way they are meant to be.','circle-tee-blue'],
    ['Layers for the weather','The afternoon turned cold, so the sweats came out.','circle-hoodie-blue'],
    ['Carrying the day','Everything else went in the tote.','circle-tote-grey']],
};
const POST_FAQ = [
  ['How should I wash my ONOMONO pieces?','Turn them inside out, wash cold at 30 degrees and dry flat. Never iron directly on the print.'],
  ['Where are the clothes made?','Everything is cut, sewn and printed by small partner workshops we visit in person.'],
  ['Do you restock sold-out items?','Most core pieces come back. Sign up to the newsletter to hear first.'],
];
const catBig = () => `<nav class="catbig" aria-label="Shop by category"><a class="all" href="#shop"><span class="cn">All</span><sup>${String(SHOP_PRODUCTS.length).padStart(2,'0')}</sup></a>${CATEGORIES.map(c=>{const n=PRODUCTS.filter(x=>x.cat===c.id).length;return `<a href="#${c.id}"><span class="cn">${esc(c.name)}</span><sup>${String(n).padStart(2,'0')}</sup></a>`}).join('')}</nav>`;
const postById = id => POSTS.find(x=>x.id===id);
const postCard = x => `<a class="post" href="#${x.id}"><div class="ph"><img src="${I(x.img)}" alt="" loading="lazy"></div><span class="pd">${esc(x.date)}</span><span class="pt"><span>${esc(x.title)}</span></span></a>`;
const latestPosts = () => `<div class="strip"><h2>Journal</h2><a class="link" href="#journal">View all</a></div>
    <section class="posts">${POSTS.slice(0,3).map(postCard).join('')}</section>`;

/* ================= Search ================= */
const search = q => { q=q.trim().toLowerCase(); if(!q) return [];
  return PRODUCTS.filter(p=>[p.name,catOf(p.cat).name,p.colour,p.tag,p.desc].join(' ').toLowerCase().includes(q)); };
let lastQuery = '';
let lastPage = 'home';
document.addEventListener('click', e => { if (e.target.closest('#sclose')) location.hash = lastPage==='home' ? '' : lastPage; });
const goSearch = () => { if (location.hash==='#search') { const i=$('#sq'); if (i) i.focus(); } else location.hash='search'; };
$('#searchbtn').addEventListener('click', goSearch);
const searchResults = q => { const r=search(q), t=q.trim();
  if (!t) return `<p class="mute sres-hint">Type a product name, colour or category.</p>`;
  if (r.length) return `<p class="count sres-count">${r.length} item${r.length===1?'':'s'}</p>${fillWall(r)}`;
  return `<div class="noresults"><p>No products match “${esc(t)}”. Not even a triangle. Try a colour, a shape or a category.</p>
    <nav class="nocats" aria-label="Categories">${CATEGORIES.map(c=>`<a class="chip" href="#${c.id}">${esc(c.name)}</a>`).join('')}</nav></div>
    <div class="strip"><h2>You might like</h2></div>${fillWall(PRODUCTS.slice(0,3))}`; };
document.addEventListener('input', e => { if (e.target.id==='sq') { lastQuery=e.target.value; $('#sres').innerHTML = searchResults(lastQuery); reveal(); } });
document.addEventListener('submit', e => { if (e.target.id==='sform') { e.preventDefault(); e.target.querySelector('input').blur(); } });

/* ================= Nav ================= */
const catLinks = CATEGORIES.map(c=>`<a href="#${c.id}">${esc(c.name)}</a>`).join('');
$('#catnav').innerHTML = `<span class="cell"><a href="#shop">Shop</a></span><span class="cell"><a href="#journal">Journal</a></span>`;
$('#footcats').innerHTML = `<a href="#shop">Shop all</a><a href="#journal">Journal</a>`;
$('#mobilemenu').innerHTML = `<a href="#shop">Shop</a><a href="#journal">Journal</a>` +
  `<a href="#shipping">Shipping &amp; Returns</a><a href="#faq">FAQ</a><a href="#contact">Contact</a><img class="mlogo" src="logo.svg" alt="" aria-hidden="true">`;
const setMenu = open => { $('#mobilemenu').hidden=!open; $('#menubtn').setAttribute('aria-expanded',String(open)); $('#menubtn').textContent = open?'Close':'Menu'; $('#hambtn').setAttribute('aria-expanded',String(open)); document.body.classList.toggle('menuon',open); };
$('#hambtn').addEventListener('click', () => setMenu($('#mobilemenu').hidden));
$('#menubtn').addEventListener('click', () => setMenu($('#mobilemenu').hidden));


const top = $('#top');
if (TOPBAR.on) {
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const g = `<span class="tb-g"><u>${esc(TOPBAR.text)}</u><i>${esc(TOPBAR.sep)}</i></span>`;
  const tb = document.createElement('div');
  tb.className = 'topbar'; tb.id = 'topbar';
  tb.setAttribute('role', 'region'); tb.setAttribute('aria-label', 'Announcement');
  tb.innerHTML = `<div class="tb-t">${g.repeat(4)}<span aria-hidden="true">${g.repeat(4)}</span></div>`;
  top.before(tb);
  document.body.classList.add('hastb');
}
/* Announcement bar: its own strip straight after the header (the header itself is untouched) */
if (ANNOUNCEMENT.on) {
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const group = `<span class="ann-g"><span>${esc(ANNOUNCEMENT.before)}</span><i aria-hidden="true">·</i><b>${esc(ANNOUNCEMENT.highlight)}</b><i aria-hidden="true">·</i><span>${esc(ANNOUNCEMENT.after)}</span><i aria-hidden="true">·</i></span>`;
  const bar = document.createElement('div');
  bar.className = 'ann'; bar.id = 'ann';
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Announcement');
  bar.innerHTML = `<div class="ann-t">${group}<span aria-hidden="true">${group.repeat(3)}</span></div>`;
  top.after(bar);
  document.body.classList.add('hasann');
  if (ANNOUNCEMENT.mobileHomeOnly) document.body.classList.add('ann-home-m');
  }
/* Same scroll speed (px/s) on both bars, whatever their text length or screen width */
const syncBarSpeed = () => {
  const set = (sel, loop) => { const t = $(sel); if (t && loop) t.style.animationDuration = (loop / BAR_SPEED).toFixed(2) + 's'; };
  const g1 = $('.ann-g'), g2 = $('.tb-g');
  set('.ann-t', g1 && g1.offsetWidth);
  set('.tb-t', g2 && g2.offsetWidth * 4);
};
syncBarSpeed(); window.addEventListener('resize', syncBarSpeed);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncBarSpeed);
/* Sticky buy box sits right under the header, level with where the images scroll to */
const setTh = () => document.documentElement.style.setProperty('--th', top.offsetHeight + 'px');
setTh(); window.addEventListener('resize', setTh);
/* At the bottom of the site the header slides away so only the big footer logo shows.
   Any scroll back up brings it straight back. */
let lastY = window.scrollY;
const fl = $('.footlogo');
/* Checkout and bag: place the column divider halfway between the two columns */
function coSplit(){
  const s=document.querySelector('#view>.two.co'); if(!s) return;
  const a=s.firstElementChild, z=s.lastElementChild; if(!a||!z||a===z) return;
  const r=s.getBoundingClientRect(), x=window.innerWidth>1000 ? z.getBoundingClientRect().left-r.left : (a.getBoundingClientRect().right+z.getBoundingClientRect().left)/2-r.left;
  s.style.setProperty('--split', Math.round(x)+'px');
  const bc=document.querySelector('#bagbtn'); const cell=bc&&bc.closest('.cell'); if(cell) s.style.setProperty('--bagw', Math.round(cell.getBoundingClientRect().width)+'px');
}
window.addEventListener('resize', coSplit, {passive:true});
/* Reading progress bar under the header on article pages */
const readbar = document.createElement('span'); readbar.className='readbar'; readbar.setAttribute('aria-hidden','true'); top.appendChild(readbar);
function readProgress(y){
  if (!document.body.classList.contains('artpage')) return;
  const t = document.querySelector('.nrtext') || document.querySelector('.nr'); if (!t) return;
  const end = t.getBoundingClientRect().bottom + y - window.innerHeight;
  readbar.style.transform = `scaleX(${end>0 ? Math.min(1, Math.max(0, y/end)) : 1})`;
}
window.addEventListener('resize', () => readProgress(window.scrollY), {passive:true});
const onScroll = () => {
  const y = window.scrollY;
  /* Only hide once the big footer logo is well into view; the header never moves anywhere else */
  const atFoot = fl.getBoundingClientRect().top < window.innerHeight - fl.offsetHeight * .25 && y > 200;
  if (!atFoot || y < lastY - 2) top.classList.remove('away');
  else if (y > lastY) top.classList.add('away');
  lastY = y;
  readProgress(y);
};
window.addEventListener('scroll', onScroll, {passive:true});

/* ================= Views ================= */
const SHAPE_SVG = {circle:'<circle cx="12" cy="12" r="10"/>', square:'<rect x="2" y="2" width="20" height="20"/>', tri:'<path d="M12 2 22 21H2Z"/>', pill:'<rect x="1" y="7" width="22" height="10" rx="5"/>'};
const shapeIcon = (k,cls='shp') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${SHAPE_SVG[k]||SHAPE_SVG.circle}</svg>`;
const card = p => `<a class="card" href="#${p.id}"><div class="swap">${shot(p,0)}${shot(p,1)}${p.tag?`<span class="pill">${esc(p.tag)}</span>`:''}${shapeIcon(p.shape)}<span class="fys" aria-hidden="true">${p.sizes&&p.sizes.length>1?'Find your size':'Shop now'}</span></div>
  <div class="meta"><span class="nm">${esc(p.name)}</span><span class="price">${fmt(p.price)}</span></div></a>`;
/* Product wall that never leaves an empty slot: 1 product gets a "shop everything" tile beside it, 2 sit at half width each */
const filler = `<a class="card filler" href="#shop"><div class="swap"><div class="ph"><img src="img/label-detail.jpg" alt="" loading="lazy"></div></div><div class="meta"><span class="nm">Shop everything</span><span class="price">View all</span></div></a>`;
const fillWall = list => { const n = list.length; const cols = n<=2 ? 2 : 3;
  return `<div class="wall shopwall c${cols}">${list.map(card).join('')}${n===1?filler:''}</div>`; };
let sortBy = 'featured';
const SORTS = {featured:'Featured', newest:'Newest', low:'Price low to high', high:'Price high to low'};
const sorted = list => sortBy==='newest' ? [...list].sort((a,b)=>(b.tag==='New')-(a.tag==='New')) : sortBy==='low' ? [...list].sort((a,b)=>a.price-b.price) : sortBy==='high' ? [...list].sort((a,b)=>b.price-a.price) : list;
const listing = (title, list, activeCat) => `<div class="plpbar"><h1>${esc(title)}</h1>
  <div class="catdd"><button type="button" class="catbtn" id="catbtn" aria-expanded="false" aria-controls="catpanel">${esc(activeCat?catOf(activeCat).name:'All')}</button><div class="catpanel" id="catpanel" hidden><a href="#shop" ${!activeCat?'aria-current="page"':''}>All</a>${CATEGORIES.map(c=>`<a href="#${c.id}" ${activeCat===c.id?'aria-current="page"':''}>${esc(c.name)}</a>`).join('')}</div></div>
  <nav class="chips" aria-label="Filter by category"><a class="chip" href="#shop" ${!activeCat?'aria-current="page"':''}>All</a>${CATEGORIES.map(c=>`<a class="chip" href="#${c.id}" ${activeCat===c.id?'aria-current="page"':''}>${esc(c.name)}</a>`).join('')}</nav>
  <div class="plpcell"><span class="count">${list.length} item${list.length===1?'':'s'}</span><div class="sortdd"><button type="button" class="sortbtn" id="sortbtn" aria-haspopup="listbox" aria-expanded="false" aria-label="Sort products">${esc(SORTS[sortBy])}</button><div class="sortpanel" id="sortpanel" hidden><div class="sorthead"><span>Sort by</span><button type="button" class="sortclose" id="sortclose" aria-label="Close sort menu"></button></div><ul class="sortlist" id="sortlist" role="listbox">${Object.entries(SORTS).map(([k,v])=>`<li role="option" tabindex="-1" data-sort="${k}" aria-selected="${k===sortBy}">${esc(v)}</li>`).join('')}</ul></div></div></div></div>
  <section class="sec plpsec">
  ${list.length ? fillWall(sorted(list)) : `<div class="soon">
    <div class="soontxt"><span class="lbl">Coming soon</span>
      <h2>${esc(title)} are on the way.</h2>
      <p>We're finishing the first ${esc(title.toLowerCase())} now. Join the list and you'll hear the moment they drop, before anyone else.</p>
      <form class="newsform" id="csform" novalidate><label class="sr" for="csemail">Email address</label><input id="csemail" type="email" placeholder="Email address" autocomplete="email" required><button class="btn" type="submit">Notify me</button></form>
      <p class="csmsg" id="csmsg" role="status" aria-live="polite"></p>
      <a class="link" href="#shop">Shop everything else</a></div>
    <div class="ph soonimg"><img src="img/label-detail.jpg" alt="" loading="lazy"></div></div>`}
</section>`;

const views = {
  home(){
    // Homepage after By Parra (product wall, no infinite scroll) with an Acne-style split hero and giant wordmark.
    const A=byId('logo-hoodie'), B=byId('triangle-tee');
    const pic = src => `<div class="ph"><img src="${src}" alt="" loading="lazy"></div>`;
    const promo = (c,src) => `<a class="promo dark" href="#${c.id}">${pic(src)}<span class="txt"><span class="lbl">${esc(c.name)}</span><b>Shop ${esc(c.name)}</b><span class="link">View all</span></span></a>`;
    const cells = PRODUCTS.map(card);
       // 6 products + 2 promos = two full rows of 4
    
    // Editorial stack: six photos (three rows of two), one per product, details on hover.
    const LOOK = [['sweat-blue-circle-front','circle-sweatshirt-blue','sweat-blue-circle-side',true,'sweats'],['tee-grey-circle-front','circle-tee-grey','tee-grey-circle-side-left',true],['hoodie-blue-circle-front','circle-hoodie-blue','hoodie-blue-circle-side-left',true],
                  ['square-tee-white','square-tee','label-detail'],['tote-yellow','logo-tote','label-detail'],['circle-tee-blue','circle-tee','circle-tee-red']];
    const tile = ([img,id,alt,asProduct,to]) => { const p=byId(id), c=catOf(p.cat), n=PRODUCTS.filter(x=>x.cat===c.id).length; return `<a class="look" href="#${to||(asProduct?p.id:c.id)}"><div class="swap">${pic(I(img))}${pic(I(alt))}<span class="fys" aria-hidden="true">${asProduct?'Shop now':'Shop '+esc(c.name)}</span></div>
      <span class="lookinfo"><span><span class="nm">${esc(asProduct?p.name:c.name)}</span><span class="price">${asProduct?fmt(p.price):n+' '+(n===1?'style':'styles')}</span></span></span></a>`; };
    return `<section class="editorial" aria-label="Lookbook">
      ${[0].map(i=>`<div class="erow">${tile(LOOK[i])}${tile(LOOK[i+1])}</div>`).join('')}
    </section>
    ${catBig()}
    <div class="strip"><h2>New in</h2><span class="secr"><span class="count">15 items</span><a class="link" href="#shop">View all</a><span class="arrows"><button type="button" class="arr" data-scroll="-1" aria-label="Previous"></button><button type="button" class="arr" data-scroll="1" aria-label="Next"></button></span></span></div>
    <section class="wall one studio">${['square-tee-white','circle-hoodie-grey','circle-tote-blue','circle-sweatshirt-grey','triangle-tee-yellow','square-hoodie-white','circle-tote-grey','triangle-sweatshirt-yellow','circle-tee-blue','triangle-hoodie-yellow','square-tote-white','circle-tee-grey','circle-hoodie-blue','triangle-tote-yellow','circle-cap-grey'].map(byId).map(card).join('')}</section>
    ${PROMO.on?`<a class="promoban" href="${esc(PROMO.link)}" style="--pbfx:${esc(PROMO.mobileFocus||'50%')}"><picture><source media="(max-width:760px)" srcset="${esc(PROMO.mobile)}"><img src="${esc(PROMO.desktop)}" alt="${esc(PROMO.alt||'')}" loading="lazy"></picture><span class="pb-txt">${PROMO.label?`<span class="pb-lbl">${esc(PROMO.label)}</span>`:''}<b>${esc(PROMO.title).replace(/\n/g,'<br>')}</b></span></a>`:''}
    <div class="strip featstrip"><h2>Featured</h2></div>
    <section class="duo">
      ${CATEGORIES.map((c,i)=>{const src=[I('tee-blue-circle-front'),I('hoodie-yellow-triangle-front'),I('tote-grey-circle-front')][i];const dark=i!==0;const n=PRODUCTS.filter(x=>x.cat===c.id).length;return `<a class="tile ${dark?'dark':''}" href="#${c.id}">${pic(src)}<span class="cap">${esc(c.name)}</span><span class="go">${n?`Shop ${esc(c.name)}`:'Coming soon'}</span></a>`}).join('')}
    </section>
    <section class="midnews"><div class="midl"><p class="lbl">Newsletter</p><h2>Take 10% off your first order.</h2></div>
      <div class="midr"><p class="midsub"><span class="dsk">Join the list for new drops, restocks and stories from the studio.</span><span class="mob">Join the list for new drops and stories from the brand.</span></p>
      <form class="newsform" id="midform" novalidate><label class="sr" for="midemail">Email address</label><input id="midemail" type="email" placeholder="Email address" autocomplete="email" required><button type="submit" class="btn">Sign up</button></form>
      <p class="midmsg" id="midmsg" role="status"></p></div></section>
    <section class="statement"><p>Designed in the UK. Made to last. We make bold, graphic garments built to be worn hard.</p></section>
    ${latestPosts()}`;
  },
  shop(){ return listing('Shop', SHOP_PRODUCTS); },
  category(c){ return listing('Shop', PRODUCTS.filter(p=>p.cat===c.id), c.id); },
  search(){
    return `<section class="sec searchpage"><div class="sechead"><h1>Search</h1></div>
      <form class="sform" id="sform" role="search"><label class="sr" for="sq">Search products</label><input id="sq" type="search" placeholder="Type a product, colour or category" autocomplete="off" enterkeyhint="search" value="${esc(lastQuery)}"><button type="button" class="sclose" id="sclose" aria-label="Close search"></button></form>
      <div id="sres">${searchResults(lastQuery)}</div></section>${catBig()}`;
  },
  journal(){
    const cats=[...new Set(POSTS.map(x=>x.cat))];
    const d = x => { const m=x.date.match(/(\d+)\D+\s(\w+)/); const mo=['January','February','March','April','May','June','July','August','September','October','November','December'].indexOf(m?m[2]:'')+1; return m&&mo ? `${String(m[1]).padStart(2,'0')}.${String(mo).padStart(2,'0')}.2026` : x.date; };
    return `<div class="plpbar jabar"><h1>Journal</h1>
      <div class="plpcell jaview"><button type="button" data-jv="grid" aria-pressed="false"><span>Grid</span></button><span class="jasep" aria-hidden="true"></span><button type="button" data-jv="list" aria-pressed="true"><span>List</span></button></div></div>
    <section class="jalt">
      <div class="jaside"><figure class="japrev ph" aria-hidden="true">${POSTS.map((x,i)=>`<img src="${I(x.img)}" alt="" data-i="${i}">`).join('')}</figure></div>
      <div class="jamain">
      <ol class="jarows">${POSTS.map((x,i)=>`<li class="jacard" data-cat="${esc(x.cat)}"><a href="#${x.id}" data-i="${i}"><span class="jameta">${d(x)}<span class="dash">–</span>${esc(x.cat)}</span><span class="jatitle">${esc(x.title)}</span><span class="jathumb ph"><img src="${I(x.img)}" alt="" loading="lazy"></span></a></li>`).join('')}</ol></div></section>
    <section class="jlist jagridv" hidden><h2 class="sr">Stories</h2>${POSTS.map(x=>`<article class="jpost" data-cat="${esc(x.cat)}"><a href="#${x.id}" class="ph jimg" aria-hidden="true" tabindex="-1"><img src="${I(x.img)}" alt="" loading="lazy"></a>
      <div class="jtxt"><p class="jmeta">${esc(x.cat)}<span class="dot"></span>${esc(x.date)}</p><h2><a href="#${x.id}">${esc(x.head)}</a></h2><p class="jsub">${esc(x.title)}</p><p class="jex">${esc(x.body[0])}</p></div></article>`).join('')}</section>`;
  },
  post(x){
    const i = POSTS.indexOf(x), rel = [1,2,3].map(k=>POSTS[(i+k)%POSTS.length]);
    const secs = POST_SECTIONS[x.id] || [];
    const used = new Set([I(x.img)]), pool = [...new Set(PRODUCTS.flatMap(q=>q.images||[]))];
    const pics = pid => { const pr = byId(pid); if (!pr || !pr.images) return ''; const im = [];
      [...pr.images, ...pool].forEach(src=>{ if (im.length<2 && !used.has(src)) { im.push(src); used.add(src); } });
      return `<div class="artpics n${im.length}">${im.map(src=>`<a class="ph" href="#${pr.id}"><img src="${esc(src)}" alt="${esc(pr.name)}" loading="lazy"></a>`).join('')}</div>`; };
    const strip = x.inline ? x.inline.map(n=>[I(n), byId('circle-tote-blue')]) : (() => { const out=[]; secs.forEach(([h,,pid])=>{ const pr=byId(pid); if(!pr||!pr.images) return; const src=[...pr.images,...pool].find(z=>!used.has(z)); if(src && out.length<3){ used.add(src); out.push([src, (pr.images||[]).includes(src) ? pr : (PRODUCTS.find(q=>(q.images||[]).includes(src))||pr)]); } }); return out; })();
    const quote = x.body.length>2 ? x.body[x.body.length-1] : '';
    const paras = x.body.slice(0, quote ? -1 : undefined);
    const topics = [[x.cat,'#journal'], ...[...new Set(secs.map(z=>z[2]))].map(byId).filter(Boolean).map(pr=>[pr.name,'#'+pr.id])];
    const mins = Math.max(2, Math.round((x.body.join(' ')+secs.map(z=>z[1]).join(' ')).split(/\s+/).length/200));
    return `<article class="article nr">
      <header class="nrhead">
        <h1>${esc(x.title)}</h1>
        <div class="nrside"><p class="nrmeta"><span>${esc(x.cat)}</span><span>${esc(x.date)}</span><span>${mins} min read</span></p>
          <button type="button" class="nrcopy" data-copylink>Copy link</button></div>
      </header>
      <figure class="nrhero ph"><img src="${I(x.img)}" alt=""></figure>
      <div class="nrtext">
        ${(()=>{ const at=strip.map((_,k)=>Math.max(1,Math.round(paras.length*(k+1)/(strip.length+1)))); const qa=Math.max(1,Math.round(paras.length*.4)); return paras.map((t,n)=>`<p>${esc(t)}</p>`+(quote&&n+1===qa?`<figure class="nrpull"><blockquote><p>${esc(quote)}</p></blockquote><figcaption>The ONOMONO studio</figcaption></figure>`:'')+strip.filter((_,k)=>at[k]===n+1).map(([src,pr])=>`<a class="nrimg" href="#${pr.id}"><span class="ph"><img src="${esc(src)}" alt="${esc(pr.name)}" loading="lazy"></span></a>`).join('')).join(''); })()}
        ${(()=>{ const ps=[...new Set(secs.map(z=>z[2]))].map(byId).filter(Boolean); return ps.length ? `<p>Shop the pieces from this story: ${ps.map(pr=>`<a href="#${pr.id}">${esc(pr.name)}</a>`).join(', ')}.</p>` : ''; })()}
      </div>
    </article>
    ${(()=>{ const ids=[...new Set(secs.map(z=>z[2]).filter(byId))]; const list=ids.map(byId); PRODUCTS.forEach(q=>{ if(list.length<4 && !list.includes(q)) list.push(q); });
      return `<div class="strip"><h2>Shop the story</h2><span class="secr"><span class="arrows"><button type="button" class="arr" data-scroll="-1" aria-label="Previous"></button><button type="button" class="arr" data-scroll="1" aria-label="Next"></button></span></span></div><section class="wall one">${list.map(card).join('')}</section>`; })()}
    <div class="strip"><h2>Read more</h2><a class="link" href="#journal">View all</a></div><section class="posts">${rel.map(postCard).join('')}</section>`;
  },
  notfound(){
    return `<section class="nf"><h1>This page is off the grid</h1><p>Whatever was here has wandered off. Probably wearing something heavyweight.</p>
      <span class="lbl">Try one of these</span>
      <nav class="nflinks" aria-label="Suggested pages"><a href="#shop">Shop all</a>${CATEGORIES.map(c=>`<a href="#${c.id}">${esc(c.name)}</a>`).join('')}<button type="button" id="searchagain">Search</button><a href="#contact">Help and contact</a></nav>
      <div><a class="btn" href="#shop">Back to the shop</a></div></section>`;
  },
  /* Alternative PDP (layout study): long image column + sticky buy panel, then numbered
     full-width info sections. Used for the first product only, to compare with the standard PDP. */
  productB(p){
    const one = p.sizes.length===1, cws = COLOURS[p.id], soldOut = p.sizes.filter(z=>stockOf(p.id,z)===0);
    const nImg = p.images?p.images.length:SHOTS; const n = Math.min(6, nImg);
    const imgs = Array.from({length:n},(_,i)=>shot(p,i));
    const acc = p.cat==='accessories', emb = /embroider/i.test(p.desc||'');
    const base = {'t-shirts':'Knitting and dyeing','sweats':'Fleece knitting and dyeing','accessories':'Weaving and dyeing'}[p.cat]||'Knitting and dyeing';
    const steps = [['Cotton','Organic grower','Turkey'],[base,'Family-run mill','Portugal'],['Cut and sew','Garment workshop','Portugal'],[emb?'Embroidery':'Screen printing',emb?'Embroidery partner':'ONOMONO studio',emb?'Portugal':'United Kingdom']];
    const care = acc ? ['Wash at 30°C','Do not tumble dry','Reshape and dry flat','Do not dry clean'] : ['Wash at 30°C, inside out','Do not tumble dry',emb?'Iron on reverse, never over the embroidery':'Iron on reverse, never over the print','Do not dry clean'];
    const more = PRODUCTS.filter(x=>x!==p).slice(0,6);
    const secs = [['01','Size and fit','szfit'],['02','Details','dets'],['03','Making','making'],['04','Care','care'],['05','Related','related']];
    const row = (k,v) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`;
    return `<section class="pdpb">
      <div class="pbgal">
        <div class="pbimgs" id="slides" tabindex="0" aria-label="Product images">${imgs.map((h,i)=>h.replace(/<\/div>$/,`<button type="button" class="zbtn" data-zoom="${i}" aria-label="View image ${i+1} full screen"></button></div>`)).join('')}</div>
      </div>
      <form class="pbinfo info" id="addform">
        <p class="pblbl">${esc(catOf(p.cat).name)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="price">${fmt(p.price)}</p>
        <p class="pbdesc">${esc(p.desc)}</p>
        <div class="pbopt"><p class="pblbl">Colour: <span id="colname">${esc(cws?cws[0][0]:p.colour)}</span></p>
          ${cws ? `<div class="swatches" role="radiogroup" aria-label="Colour">${cws.map(([nm,img],k)=>`<button type="button" class="swatch" role="radio" aria-checked="${k===0}" aria-label="${esc(nm)}" data-cw="${k}"><span class="ph"><img src="${I(img)}" alt=""></span></button>`).join('')}</div>` :(p.images ? `<div class="swatches" aria-label="Colour"><span class="swatch" aria-checked="true"><span class="ph"><img src="${p.images[0]}" alt=""></span></span></div>` : '')}</div>
        <fieldset class="sizes"><legend>Size${one?'':': select'}</legend>${one?'':'<a class="link pbsg pbsgm" href="#sizes" aria-controls="szfit">Size guide</a>'}
          ${p.sizes.map((z,i)=>{ const so=stockOf(p.id,z)===0; return `<input type="radio" name="size" id="sz${i}" value="${esc(z)}" ${one&&!so?'checked':''} ${so?'disabled':''}><label for="sz${i}" class="${so?'so':''}">${esc(z)}${so?'<span class="sr"> (sold out)</span>':''}</label>`; }).join('')}
        </fieldset>
        <p class="stockmsg" id="stockmsg" aria-live="polite"></p>
        ${soldOut.length ? `<div class="notify"><button type="button" class="link" id="notifybtn" aria-expanded="false" aria-controls="notifybox">Size sold out? Notify me</button>
          <div class="notifybox" id="notifybox" hidden><label class="sr" for="notifyemail">Email address</label><input id="notifyemail" type="email" placeholder="Email address" autocomplete="email"><select id="notifysize" aria-label="Size">${soldOut.map(z=>`<option>${esc(z)}</option>`).join('')}</select><button type="button" class="btn" id="notifygo">Notify me</button><p class="mute" id="notifymsg" role="status"></p></div></div>` : ''}
        ${one?'':'<a class="link pbsg" href="#sizes" aria-controls="szfit">Size guide</a>'}
        <button class="btn wide ${one?'':'off'}" type="submit" id="addbtn">${one?'Add to bag':'Select a size'}</button>
        <p class="pbnote">In stock. Ships in 1 to 2 working days. Free returns within 30 days.</p>
      </form>
    </section>
    <div class="stickybuy" id="stickybuy" aria-hidden="true"><span class="sbn">${esc(p.name)}<span class="price">${fmt(p.price)}</span></span><button type="button" class="btn" id="sbbtn" tabindex="-1">Add to bag</button></div>
    <details class="pbsec" id="szfit"><summary><h2><span>01</span>Size and fit</h2><span class="pbic" aria-hidden="true"></span></summary><div class="pbbody"><p>${esc(p.fit||'')}</p>${one?'':sizeTable}</div></details>
    <details class="pbsec" id="dets"><summary><h2><span>02</span>Details</h2><span class="pbic" aria-hidden="true"></span></summary><div class="pbbody"><table class="pbtab">
      ${row('Fabric',esc(p.material||''))}${row(emb?'Logo':'Print',emb?'Embroidered':'Hand screen printed, water-based ink')}${row('Fit',one?'One size':'Relaxed, dropped shoulder')}${row('Made in',esc(p.madeIn||''))}${row('Release','Core range, restocked')}</table></div></details>
    <details class="pbsec" id="making"><summary><h2><span>03</span>Making</h2><span class="pbic" aria-hidden="true"></span></summary><div class="pbbody">
      <table class="pbtab pbcols"><thead><tr><th>Step</th><th>Partner</th><th>Location</th></tr></thead><tbody>
        ${steps.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
    <details class="pbsec" id="care"><summary><h2><span>04</span>Care</h2><span class="pbic" aria-hidden="true"></span></summary><div class="pbbody"><ul class="pbcare">
      ${care.map(x=>`<li>${x}</li>`).join('')}</ul>
      <p>${acc?'Spot clean where you can. Washing less keeps it looking new for longer.':`Wash less, air more. Turning it inside out keeps the ${emb?'embroidery':'print'} sharp for years.`}</p></div></details>
    <div class="strip pbrel" id="related"><h2><span class="pbn">05</span>Related</h2><span class="secr"><a class="link" href="#shop">Browse all</a><span class="arrows"><button type="button" class="arr" data-scroll="-1" aria-label="Previous"></button><button type="button" class="arr" data-scroll="1" aria-label="Next"></button></span></span></div>
    <section class="wall one alsolike">${more.map(card).join('')}</section>`;
  },
  product(p){
    return views.productB(p);
    const c = catOf(p.cat);
    const more = [...PRODUCTS.filter(x=>x!==p && x.cat===p.cat), ...PRODUCTS.filter(x=>x!==p && x.cat!==p.cat)].slice(0,4);
    const one = p.sizes.length===1;
    // Product page after Patta: grey page, rounded image grid, white buy card.
    const nImg = p.images?p.images.length:SHOTS; const imgs = Array.from({length:7},(_,i)=>shot(p,i%nImg));
    const cws = COLOURS[p.id], soldOut = p.sizes.filter(z=>stockOf(p.id,z)===0);
    const tick = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
    return `<section class="pdp">
      <div class="gal"><div class="slides big7" id="slides" tabindex="0" aria-label="Product images">${imgs.join('')}</div>
    <div class="pdpmore">
      <div class="desc"><p>${esc(p.desc)}</p></div>
      <div class="acc">
        <details open><summary>Shipping and returns</summary><div class="in">${shipText}</div></details>
        <details><summary>Details</summary><div class="in">${tabContent(p,'details')}</div></details>
        <details id="szfit"><summary>Size and fit</summary><div class="in"><p>${esc(p.fit)}</p>${sizeTable}</div></details>
      </div>
    </div>
      </div>
      <form class="info" id="addform">
        ${p.tag?`<span class="badge">${esc(p.tag)}</span>`:''}
        <div class="ttl"><h1>${esc(p.name)}</h1><span class="price">${fmt(p.price)}</span><span class="mute">Colour: <span id="colname">${esc(cws?cws[0][0]:p.colour)}</span></span></div>
        ${cws ? `<div class="swatches" role="radiogroup" aria-label="Colour">${cws.map(([n,img],k)=>`<button type="button" class="swatch" role="radio" aria-checked="${k===0}" aria-label="${esc(n)}" data-cw="${k}"><span class="ph"><img src="${I(img)}" alt=""></span></button>`).join('')}</div>` : `<div class="swatch" aria-hidden="true">${shot(p,0)}</div>`}
        <fieldset class="sizes"><legend>Size${one?'':': select'}</legend>
          ${p.sizes.map((s,i)=>{ const so=stockOf(p.id,s)===0; return `<input type="radio" name="size" id="sz${i}" value="${esc(s)}" ${one&&!so?'checked':''} ${so?'disabled':''}><label for="sz${i}" class="${so?'so':''}">${esc(s)}${so?'<span class="sr"> (sold out)</span>':''}</label>`; }).join('')}
        </fieldset>
        <p class="stockmsg" id="stockmsg" aria-live="polite"></p>
        ${soldOut.length ? `<div class="notify"><button type="button" class="link" id="notifybtn" aria-expanded="false" aria-controls="notifybox">Size sold out? Notify me</button>
          <div class="notifybox" id="notifybox" hidden><label class="sr" for="notifyemail">Email address</label><input id="notifyemail" type="email" placeholder="Email address" autocomplete="email"><select id="notifysize" aria-label="Size">${soldOut.map(z=>`<option>${esc(z)}</option>`).join('')}</select><button type="button" class="btn" id="notifygo">Notify me</button><p class="mute" id="notifymsg" role="status"></p></div></div>` : ''}
        <p class="fit">${esc(p.fit)}</p>
        <div class="buy"><button class="btn wide ${one?'':'off'}" type="submit" id="addbtn">${one?'Add to bag':'Select a size'}</button>
          <a class="btn ghost wide" href="#sizes" aria-controls="szfit">Size guide</a></div>
        <ul class="perks">
          <li>${tick}Free UK shipping on orders over ${fmt(FREE_SHIP_OVER)}</li>
          <li>${tick}Free returns within 30 days</li>
          <li>${tick}Secure checkout with Stripe</li>
        </ul>
      </form>
    </section>
    <div class="stickybuy" id="stickybuy" aria-hidden="true"><span class="sbn">${esc(p.name)}<span class="price">${fmt(p.price)}</span></span><button type="button" class="btn" id="sbbtn" tabindex="-1">Add to bag</button></div>
    <div class="strip"><h2>You might also like</h2><span class="secr"><span class="arrows"><button type="button" class="arr" data-scroll="-1" aria-label="Previous"></button><button type="button" class="arr" data-scroll="1" aria-label="Next"></button></span></span></div>
    <section class="wall one alsolike">${[...more, ...PRODUCTS.filter(x=>x!==p && !more.includes(x))].slice(0,6).map(card).join('')}</section>
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Home','#home'],['Shop','#shop'],[c.name,'#'+c.id],[p.name,'#'+p.id]].map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:location.origin+location.pathname+u}))}).replace(/</g,'\\u003c')}</script>`;
  },
  cart(){
    if (!cart.length) return `<section class="empty"><h1>Your bag is empty</h1><p>Nothing in here yet. The shapes are waiting.</p><a class="btn" href="#shop">Shop all</a></section>`;
    const t = totals('standard');
    return `<section class="two co bagpage">
      <div><h1>Bag</h1>${shipProg(t.sub)}${cart.map((l,i)=>lineHtml(l,i,true)).join('')}</div>
      <aside class="summary">
        <div class="sumrow big"><span>Subtotal</span><span class="price">${fmt(t.sub)}</span></div>
        <div class="sumrow"><span>Shipping</span><span>${t.ship?'From '+fmt(t.ship):'Free'}</span></div>
        <div class="sumrow total"><span>Total</span><span class="price">${fmt(t.total)}</span></div>
        <a class="btn wide" href="#checkout">Checkout</a>
      </aside></section>`;
  },
  checkout(){
    if (!cart.length) return views.cart();
    const d = store.get('details',{});
    const f = (id,label,type='text',ac='',req=true,extra='') => `<div class="f"><label for="${id}">${label}${req?'':' (optional)'}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" ${req?'required':''} value="${esc(d[id]||'')}" ${extra}><span class="e" id="${id}-e"></span></div>`;
    return `<section class="two co">
        <form class="co" id="coform" novalidate><h1 style="margin:0">Checkout</h1><div class="msum"><button type="button" class="msumbtn" id="msumbtn" aria-expanded="false" aria-controls="msumbody"><span>Show order summary</span><span class="price" id="msumtotal"></span></button><div class="msumbody" id="msumbody" hidden></div></div>
          <div class="express"><p class="lbl mute">Express checkout</p><div class="wallets"><button type="button" class="wallet apple" data-wallet="Apple Pay" aria-label="Apple Pay"><svg viewBox="0 0 14 17" width="14" height="17" aria-hidden="true"><path fill="currentColor" d="M11.6 9c0-2 1.7-3 1.8-3.1-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.7-.7C3.2 4.4 2 5.2 1.3 6.4c-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.2-.8-2.3-3.5zM9.6 3c.6-.7 1-1.7.9-2.7-.8 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6.9.1 1.9-.5 2.5-1.2z"/></svg>Pay</button><button type="button" class="wallet gpay" data-wallet="Google Pay" aria-label="Google Pay"><b>G</b>Pay</button></div><p class="or"><span>Or pay by card</span></p></div>
          <fieldset><legend>Contact</legend>
            ${f('email','Email','email','email')}
            <label class="check"><input type="checkbox" id="optin" ${d.optin?'checked':''}> Sign me up to the ONOMONO newsletter</label>
          </fieldset>
          <fieldset><legend>Delivery address</legend>
            <div class="cols">${f('first','First name','text','given-name')}${f('last','Last name','text','family-name')}</div>
            ${f('addr1','Address','text','address-line1')}
            ${f('addr2','Apartment, suite, etc.','text','address-line2',false)}
            <div class="cols3">${f('city','City','text','address-level2')}${f('postcode','Postcode','text','postal-code')}
              <div class="f"><label for="country">Country</label><select id="country" autocomplete="country">${['United Kingdom','Ireland','France','Germany','Netherlands','United States'].map(c=>`<option ${d.country===c?'selected':''}>${c}</option>`).join('')}</select></div></div>
            ${f('phone','Phone','tel','tel',false)}
          </fieldset>
          <fieldset><legend>Shipping method</legend><div class="ship">
            ${SHIPPING.map((s,i)=>`<label><span class="l"><input type="radio" name="ship" value="${s.id}" ${i===0?'checked':''}><span>${s.label}<br><span class="mute">${s.note}</span></span></span><span class="price" data-shipprice="${s.id}"></span></label>`).join('')}
          </div></fieldset>
          <fieldset id="payfs"><legend>Payment</legend>
            <p class="testpay"><b>Test mode.</b> No card is charged. Use card number 4242 4242 4242 4242, any future expiry date (for example 08/29) and any 3-digit security code.</p>
            ${f('card','Card number','text','cc-number',true,'inputmode="numeric" placeholder="1234 1234 1234 1234"')}
            <div class="cols">${f('exp','Expiry (MM/YY)','text','cc-exp',true,'inputmode="numeric" placeholder="MM/YY"')}${f('cvc','Security code','text','cc-csc',true,'inputmode="numeric" placeholder="CVC"')}</div>
          </fieldset>
          <button class="btn wide" type="submit" id="paybtn">Pay now</button>
        </form>
        <div class="sumwrap"><aside class="summary" id="cosum"></aside><a class="link" href="#cart">Edit bag</a></div>
      </section>`;
  },
  order(){
    const o = store.get('lastorder',null);
    if (!o) return `<section class="empty"><h1>No recent order</h1><p>Nothing to see here yet. Your first order will look great on this page.</p><a class="btn" href="#shop">Shop all</a></section>`;
    return `<section class="done">
      <p class="lbl mute">Order ${esc(o.no)}</p>
      <h1>Thank you, ${esc(o.first)}. Your order is confirmed.</h1><p class="mute">Good choice. It's being folded with unreasonable care.</p>
      <p>A confirmation email will be sent to ${esc(o.email)}. We'll let you know when it ships.</p>
      <div class="summary" style="position:static">
        ${o.lines.map(l=>lineHtml(l,0,false)).join('')}
        <div class="sumrow"><span>Subtotal</span><span class="price">${fmt(o.sub)}</span></div>
        ${o.disc?`<div class="sumrow"><span>Discount (${esc(o.code)})</span><span class="price">−${fmt(o.disc)}</span></div>`:''}
        <div class="sumrow"><span>Shipping (${esc(o.shipLabel)})</span><span class="price">${o.ship?fmt(o.ship):'Free'}</span></div>
        <div class="sumrow total"><span>Total paid</span><span class="price">${fmt(o.total)}</span></div>
      </div>
      <p><span class="lbl mute" style="display:block;margin-bottom:20px">Delivering to</span>${(o.addrLines||o.address.split(', ')).map(esc).join('<br>')}</p>
      <div><a class="btn" href="#shop">Continue shopping</a></div>
    </section>`;
  },
  faq(){
    const S = [
      ['Orders',[['How do I place an order?','Add the pieces you want to your bag and check out. You will get a confirmation email as soon as the order goes through.'],
        ['Can I change or cancel my order?','Email us within an hour of ordering and we will do our best. Once an order has been packed we cannot change it, but you can return it free.'],
        ['Which payment methods do you take?','All major cards, Apple Pay and Google Pay. Payments are processed securely by Stripe.'],
        ['Do you have discount codes?','Sign up to the newsletter for 10% off your first order. We rarely run sales.']]],
      ['Shipping and returns',[['How long does delivery take?','Standard UK delivery takes 3 to 5 working days. Express arrives the next working day.'],
        ['How much is shipping?',`Standard delivery is ${fmt(4.95)}, free on orders over ${fmt(FREE_SHIP_OVER)}. Express is ${fmt(9.95)}.`],
        ['Do you ship internationally?','Yes, to most of Europe and the US. Rates and times are shown at checkout.'],
        ['How do I return something?','Returns are free within 30 days of delivery. Items must be unworn with tags attached.']]],
      ['Products and care',[['How do your sizes fit?','Most pieces are cut relaxed with dropped shoulders. Check the size guide on each product page.'],
        ['How should I wash my pieces?','Turn them inside out, wash cold at 30 degrees and dry flat. Never iron directly on the print.'],
        ['Where are the clothes made?','Everything is cut, sewn and printed by small partner workshops we visit in person.'],
        ['Will sold-out items come back?','Most core pieces do. Tap Notify me on a sold-out size and we will email you.']]]
    ];
    return `<section class="faqpage"><header class="faqhead"><h1>Frequently asked questions</h1><p>Everything you need to know about orders, delivery, returns and looking after your pieces.</p></header>
      ${S.map(([t,qs])=>`<section class="faqsec"><h2>${esc(t)}</h2><div class="acc faqacc">${qs.map(([q,a])=>`<details><summary>${esc(q)}</summary><div class="in"><p>${esc(a)}</p></div></details>`).join('')}</div></section>`).join('')}
      <div class="faqmore"><h2>Still have questions?</h2><div class="faqlinks"><div><span class="mute">Customer support</span><a class="link" href="#contact">Contact us</a></div><div><span class="mute">Delivery</span><a class="link" href="#shipping">Shipping</a></div><div><span class="mute">Sizing</span><a class="link" href="#sizes">Size guide</a></div></div></div></section>`;
  },
  page(title, body){ return `<section class="prose"><h1>${title}</h1>${body}</section>`; }
};
const sizeTable = `<div class="scroll"><table class="sz"><thead><tr><th>Size</th><th>Chest (cm)</th><th>Waist (cm)</th><th>Length (cm)</th></tr></thead><tbody>
  ${[['XS',86,72,66],['S',92,78,68],['M',98,84,70],['L',104,90,72],['XL',110,96,74]].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const shipText = `<p>Standard delivery takes 3 to 5 working days and costs ${fmt(4.95)}, free on orders over ${fmt(FREE_SHIP_OVER)}. Express delivery arrives the next working day for ${fmt(9.95)}.</p><p>Returns are free within 30 days of delivery, unworn and with tags attached. Payments are processed securely by Stripe.</p>`;
const pages = {
  about:['About ONOMONO','<p>Placeholder for the brand story.</p>'],
  shipping:['Shipping &amp; Returns', `<h2>Shipping</h2><p>Standard delivery takes 3 to 5 working days and costs ${fmt(4.95)}, free on orders over ${fmt(FREE_SHIP_OVER)}. Express delivery arrives the next working day for ${fmt(9.95)}.</p><h2 id="returns">Returns</h2><p>Returns are free within 30 days of delivery. Items must be unworn with tags attached. Refunds go back to the original payment method within 5 to 10 working days of us receiving the return.</p><p>Payments are processed securely by Stripe.</p>`],
  sizes:['Size guide', sizeTable],
  contact:['Contact','<p>Placeholder for the contact email address and social links.</p>'],
  terms:['Privacy and terms','<p>Placeholder for terms and conditions.</p>'],
  privacy:['Privacy','<p>Placeholder for the privacy policy.</p>']
};
const tabContent = (p,k) => ({
  desc:`<p>${esc(p.desc)}</p>`,
  details:`<div class="rows">${[['Product',p.name],['Category',catOf(p.cat).name],['Colour',p.colour],['Material',p.material]].map(([a,b])=>`<div><span>${a}</span>${esc(b)}</div>`).join('')}</div>`,
  size:sizeTable,
  ship:shipText
})[k];

/* ================= Checkout summary ================= */
const renderSummary = () => {
  const el = $('#cosum'); if (!el) return;
  const shipId = ($('input[name=ship]:checked')||{}).value;
  const t = totals(shipId);
  SHIPPING.forEach(s=>{const x=$(`[data-shipprice=${s.id}]`); if(x) x.textContent=(s.id==='standard'&&t.sub>=FREE_SHIP_OVER)?'Free':fmt(s.price);});
  el.innerHTML = cart.map(l=>lineHtml(l,0,false)).join('') + `
    <div class="sumrow"><span>Subtotal</span><span class="price">${fmt(t.sub)}</span></div>
    ${t.disc?`<div class="sumrow"><span>Discount (${esc(t.code)})</span><span class="price">−${fmt(t.disc)}</span></div>`:''}
    <div class="sumrow"><span>Shipping</span><span class="price">${t.ship?fmt(t.ship):'Free'}</span></div>
    <div class="sumrow total"><span>Total</span><span class="price">${fmt(t.total)}</span></div>
    <div class="promo-f"><label class="sr" for="promo">Discount code</label><input id="promo" type="text" placeholder="Discount code" autocomplete="off" value="${esc(t.code)}"><button type="button" class="btn ghost" data-promo>Apply</button></div>
    <p class="mute promomsg" role="status">${t.disc?`${esc(t.code)} applied: ${Math.round(PROMOS[t.code]*100)}% off`:''}</p>`;
  const pb = $('#paybtn'); if (pb && !pb.disabled) pb.textContent = 'Pay ' + fmt(t.total);
  const mb = $('#msumbody'); if (mb) { mb.innerHTML = el.innerHTML.replace('id="promo"','id="promo2"').replace('for="promo"','for="promo2"') + '<a class="link" href="#cart">Edit bag</a>'; $('#msumtotal').textContent = fmt(t.total); }
};
document.addEventListener('click', e => { const b = e.target.closest('#msumbtn'); if (!b) return;
  const body = $('#msumbody'); body.hidden = !body.hidden; b.setAttribute('aria-expanded', String(!body.hidden));
  b.firstElementChild.textContent = body.hidden ? 'Show order summary' : 'Hide order summary'; });

/* ================= Validation ================= */
const rules = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
  card: v => { const n=v.replace(/\D/g,''); if(n.length<13||n.length>19) return 'Enter a valid card number';
    let s=0; for(let i=0;i<n.length;i++){let d=+n[n.length-1-i]; if(i%2){d*=2; if(d>9)d-=9} s+=d} return s%10===0 || 'Card number is not valid'; },
  exp: v => { const m=v.match(/^(\d{2})\s*\/\s*(\d{2})$/); if(!m) return 'Use MM/YY, for example 08/29'; if(+m[1]<1||+m[1]>12) return 'Enter a valid month (01–12)';
    const now=new Date(), y=2000+ +m[2]; return (y>now.getFullYear()||(y===now.getFullYear()&&+m[1]>=now.getMonth()+1)) || 'This card has expired'; },
  cvc: v => /^\d{3,4}$/.test(v) || 'Enter 3 or 4 digits'
};
const validate = form => {
  let first = null;
  form.querySelectorAll('input[id]').forEach(inp=>{
    if (inp.type==='checkbox' || inp.type==='radio') return;
    const v = inp.value.trim(); let r = true;
    if (inp.required && !v) r = 'Required';
    else if (v && rules[inp.id]) r = rules[inp.id](v);
    const e = document.getElementById(inp.id+'-e');
    inp.setAttribute('aria-invalid', r!==true);
    if (e) e.textContent = r===true ? '' : r;
    if (r!==true && !first) first = inp;
  });
  if (first) first.focus();
  return !first;
};

/* Shop bar: line the count/sort text up with the SEARCH label above */
function alignPlp(){ const cell=$('.plpcell'), b=$('#searchbtn'); if(!cell||!b||!b.firstChild) return;
  cell.style.removeProperty('--sx'); if (window.innerWidth<761) return;
  try { const r=document.createRange(); r.selectNodeContents(b.firstChild); const tx=r.getBoundingClientRect().left, cx=cell.getBoundingClientRect().left;
    if (tx>cx) cell.style.setProperty('--sx',(tx-cx)+'px');
    const h=$('.plpbar h1'), sa=$('#catnav a[href="#shop"]'); if (h&&sa&&sa.firstChild) { h.style.paddingLeft=''; const r2=document.createRange(); r2.selectNodeContents(sa.firstChild); const d=r2.getBoundingClientRect().left-h.getBoundingClientRect().left; if (d>0) h.style.paddingLeft=d+'px'; }
  } catch(e){} }
window.addEventListener('resize', alignPlp);
if (document.fonts) document.fonts.ready.then(alignPlp);

/* Mobile category dropdown */
document.addEventListener('click', e => {
  const b = e.target.closest('#catbtn'), pn = $('#catpanel'); if (!pn) return;
  if (b) { pn.hidden = !pn.hidden; b.setAttribute('aria-expanded', String(!pn.hidden)); return; }
  if (!e.target.closest('#catpanel')) { pn.hidden = true; const cb=$('#catbtn'); if(cb) cb.setAttribute('aria-expanded','false'); }
});

/* Sort dropdown */
const setSortOpen = open => { const b=$('#sortbtn'), l=$('#sortlist'), pn=$('#sortpanel'); if(!b||!l) return; pn.hidden=!open; b.setAttribute('aria-expanded',String(open)); if(open){ const cur=l.querySelector('[aria-selected="true"]')||l.firstElementChild; cur.focus(); } };
document.addEventListener('click', e => {
  const opt = e.target.closest('#sortlist [data-sort]');
  if (opt) { sortBy = opt.dataset.sort; route(); return; }
  if (e.target.closest('#sortclose')) { setSortOpen(false); $('#sortbtn').focus(); return; }
  if (e.target.closest('#sortbtn')) { setSortOpen($('#sortpanel').hidden); return; }
  if (!e.target.closest('.sortpanel')) setSortOpen(false);
});
document.addEventListener('keydown', e => {
  const l=$('#sortlist'), pn=$('#sortpanel'); if (!l || !pn || pn.hidden) return;
  const items=[...l.children], i=items.indexOf(document.activeElement);
  if (e.key==='Escape') { setSortOpen(false); $('#sortbtn').focus(); }
  else if (e.key==='ArrowDown') { e.preventDefault(); items[Math.min(i+1,items.length-1)].focus(); }
  else if (e.key==='ArrowUp') { e.preventDefault(); items[Math.max(i-1,0)].focus(); }
  else if ((e.key==='Enter'||e.key===' ') && i>=0) { e.preventDefault(); sortBy=items[i].dataset.sort; route(); }
});

/* ================= Router ================= */
const titleFor = h => { const p=byId(h), c=catOf(h), po=postById(h); return po?po.title : p?p.name : c?c.name : pages[h]?pages[h][0].replace('&amp;','&') : ({home:'',newsletter:'',shop:'Shop',cart:'Bag',checkout:'Checkout',order:'Order confirmed',faq:'FAQ',search:'Search',journal:'Journal'})[h] ?? 'Page not found'; };
function route(){
  const h0 = location.hash.slice(1) || 'home';
  if (h0==='journal-alt') history.replaceState(null,'','#journal');
  if (h0==='returns') history.replaceState(null,'','#shipping');
  const h = ({'tote-bags':'accessories','journal-alt':'journal',returns:'shipping'})[h0] || h0;
  if (h!=='search') lastPage = h;
  const p = byId(h), c = catOf(h), po = postById(h);
  const isView = views[h] && !['product','category','page','notfound','post'].includes(h);
  const known = p || c || po || pages[h] || isView || h==='newsletter';
  view.innerHTML = po ? views.post(po) : p ? views.product(p) : c ? views.category(c) : pages[h] ? views.page(...pages[h])
    : isView ? views[h]() : known ? views.home() : views.notfound();
  document.body.classList.toggle('greypage', !!p);
  document.body.classList.toggle('artpage', !!po);
  document.body.classList.toggle('copage', h==='checkout');
  document.body.classList.toggle('inner', (!!p || !!c || !!po || !!pages[h] || isView || !known) && h!=='home'); top.classList.remove('away');
  const t = titleFor(h); document.title = (t ? t+' · ' : '') + 'ONOMONO';
  $$('#catnav a').forEach(a=>a.toggleAttribute('aria-current', a.getAttribute('href')==='#'+((p||c||h==='shop')?'shop':po?'journal':h)));
  setMenu(false);
  if (h==='checkout') { renderSummary(); stripeCheck(); }
  if (h==='newsletter') { reveal(); $('#newsletter').scrollIntoView(); return; }
  window.scrollTo(0,0);
  $('#searchbtn').toggleAttribute('aria-current', h==='search');
  if (h==='search') { const i=$('#sq'); i.focus({preventScroll:true}); i.setSelectionRange(i.value.length,i.value.length); }
  alignPlp();
  coSplit();
  watchBuy();
  onScroll();
  reveal();
}
let current = location.hash;
window.addEventListener('hashchange', () => {
  if (bag.classList.contains('on')) closeBag();
  /* #newsletter is an in-page jump to the footer form, not a page */
  if (location.hash==='#newsletter' && current && current!=='#newsletter') { history.replaceState(null,'',current); $('#newsletter').scrollIntoView({behavior:'smooth'}); setTimeout(()=>$('#newsemail').focus({preventScroll:true}),400); return; }
  if (location.hash==='#intro') { location.reload(); return; }
  if (location.hash==='#offer') { history.replaceState(null,'',current||location.pathname+location.search); maybePop(true); return; }
  current=location.hash; route(); });

/* ================= Load animations =================
   Hero photos settle from a slight zoom; product cards fade up one after another as they come into view. */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -5% 0px'}) : null;
function reveal(){
  // Product walls (.wall) are deliberately not revealed: any per-card entrance animation leaves cards in a row at different heights mid-scroll.
  const groups = [...view.querySelectorAll('.erow, .grid, .related, .duo, .slides, .posts')];
  groups.forEach(g => [...g.children].forEach((el,i) => {
    el.classList.add('rv'); el.style.setProperty('--d', (i*80)+'ms');
    if (io) io.observe(el); else el.classList.add('in');
  }));
  view.querySelectorAll('.editorial .erow').forEach((r,ri) => [...r.children].forEach((el,i) => el.style.setProperty('--d', (ri*120 + i*160)+'ms')));
}

/* ================= Page events ================= */
const goShot = i => { const s=$('#slides'); if(!s) return; const n=s.children.length; i=(i+n)%n; s.children[i].scrollIntoView({block:'nearest',inline:'start'}); };
const curShot = () => { const s=$('#slides'); return s ? Math.round(s.scrollLeft / (s.children[0].getBoundingClientRect().width+6)) : 0; };
view.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) goShot(curShot() + +b.dataset.go);
  if (b.dataset.shot) goShot(+b.dataset.shot);
  if (b.dataset.tab) { const p=byId(location.hash.slice(1)); $$('.tablist button').forEach(x=>x.setAttribute('aria-selected', String(x.dataset.tab===b.dataset.tab)));
    $('#panel').innerHTML = tabContent(p,b.dataset.tab); if (!b.closest('.tablist')) $('#tabs').scrollIntoView({behavior:'smooth'}); }
  if (b.dataset.d) { changeQty(+b.dataset.i, +b.dataset.d); route(); }
  if (b.dataset.rm) { cart.splice(+b.dataset.rm,1); saveCart(); route(); }
  if (b.id==='searchagain') goSearch();
});
view.addEventListener('scroll', e => {
  if (e.target.id!=='slides') return;
  const i = curShot(); $$('.thumbs button').forEach((t,k)=>t.toggleAttribute('aria-current', k===i));
}, true);
view.addEventListener('keydown', e => { if (e.target.id==='slides' && (e.key==='ArrowRight'||e.key==='ArrowLeft')) { e.preventDefault(); goShot(curShot() + (e.key==='ArrowRight'?1:-1)); } });
view.addEventListener('change', e => {
  if (e.target.name==='ship') renderSummary();
  if (e.target.name==='size') { const b=$('#addbtn'); b.classList.remove('off'); b.textContent='Add to bag';
    const n=stockOf(location.hash.slice(1), e.target.value), m=$('#stockmsg'); if (m) m.textContent = n<=3 ? `Only ${n} left in ${e.target.value}` : ''; }
});
view.addEventListener('input', e => {
  const t = e.target;
  if (t.id==='card') t.value = t.value.replace(/\D/g,'').slice(0,19).replace(/(.{4})/g,'$1 ').trim();
  if (t.id==='exp') { const n=t.value.replace(/\D/g,'').slice(0,4); t.value = n.length>2 ? n.slice(0,2)+'/'+n.slice(2) : n; }
  if (t.id==='cvc') t.value = t.value.replace(/\D/g,'').slice(0,4);
});
/* ================= Stripe Checkout (test mode demo) =================
   /api/checkout says whether a Stripe test key is configured. If it is, "Pay" sends the visitor to Stripe's hosted
   checkout and they come back to #order. If not (or if Stripe is unreachable), the original simulated checkout runs. */
let stripeOn = false;
const stripeCheck = () => fetch('/api/checkout').then(r => r.ok ? r.json() : {}).then(j => {
  stripeOn = !!j.enabled; const fs = $('#payfs');
  if (stripeOn && fs) fs.innerHTML = '<legend>Payment</legend><p class="testpay"><b>Test mode.</b> You will pay on Stripe\'s secure page. No card is charged. Use card number 4242 4242 4242 4242, any future expiry date (for example 08/29) and any 3-digit security code.</p>';
}).catch(() => {});
const startStripe = async (order, shipId, d, btn, t) => {
  try {
    const items = order.lines.map(l => { const p = byId(l.id); return {name:p.name, desc:`${l.colour||p.colour} · ${l.size}`, price:p.price, qty:l.qty}; });
    const r = await fetch('/api/checkout', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({items, email:d.email, shipping:shipId, promo:t.code, order:order.no})});
    const j = r.ok ? await r.json() : null;
    if (!j || !j.url) return false;
    store.set('pendingorder', order);
    location.href = j.url; return true;
  } catch { return false; }
};
/* Back from Stripe: confirm the payment, then show the order page */
const stripeReturn = async () => {
  const id = new URLSearchParams(location.search).get('session_id'); if (!id) return;
  history.replaceState(null, '', location.pathname + '#order');
  const o = store.get('pendingorder', null);
  try {
    const j = await (await fetch('/api/session?id=' + encodeURIComponent(id))).json();
    if (j.paid && o && o.no === j.order) { store.set('promo',''); store.set('lastorder', o); store.set('pendingorder', null); cart = []; saveCart(); }
  } catch {}
  route();
};
view.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id==='addform') {
    const p = byId(location.hash.slice(1));
    const s = f.querySelector('input[name=size]:checked');
    if (!s) { toast('Pick a size first. We are good, but not psychic.'); f.querySelector('input[name=size]:not(:disabled)').focus(); return; }
    const cw = $('.swatches [data-cw][aria-checked="true"]');
    addToCart(p.id, s.value, 1, cw ? COLOURS[p.id][+cw.dataset.cw][0] : undefined);
    openBag();
  }
  if (f.id==='coform') {
    if (!validate(f)) return;
    const val = id => f.querySelector('#'+id).value.trim();
    const shipId = f.querySelector('input[name=ship]:checked').value;
    const t = totals(shipId);
    const d = {email:val('email'),first:val('first'),last:val('last'),addr1:val('addr1'),addr2:val('addr2'),city:val('city'),postcode:val('postcode'),country:$('#country').value,phone:val('phone'),optin:$('#optin').checked};
    store.set('details', d);
    if (d.optin) signup(d.email, 'checkout');
    const btn = $('#paybtn'); btn.disabled = true; btn.textContent = 'Processing…';
    const no = 'ONO-' + Date.now().toString(36).toUpperCase().slice(-6);
    const order = {no, email:d.email, first:d.first, lines:cart.slice(), sub:t.sub, disc:t.disc, code:t.code, ship:t.ship, total:t.total,
      shipLabel:SHIPPING.find(s=>s.id===shipId).label,
      address:[`${d.first} ${d.last}`, d.addr1, d.addr2, `${d.city} ${d.postcode}`, d.country].filter(Boolean).join(', '), addrLines:[`${d.first} ${d.last}`, d.addr1, d.addr2, `${d.city} ${d.postcode}`, d.country].filter(Boolean)};
    const finish = () => { store.set('promo',''); store.set('lastorder', order); cart = []; saveCart(); location.hash = 'order'; };
    if (stripeOn) { startStripe(order, shipId, d, btn, t).then(ok => { if (!ok) { stripeOn = false; setTimeout(finish, 900); } }); return; }
    setTimeout(finish, 900);
  }
});
document.addEventListener('keydown', e => { if (e.key==='Escape') { if (bag.classList.contains('on')) closeBag(); } });

let toastT;
const toast = msg => { const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),2800); };

/* ================= Newsletter ================= */
const subscribe = email => { const list = store.get('subscribers',[]); if (!list.includes(email)) { list.push(email); store.set('subscribers',list); } };
/* Sends a signup to /api/subscribe (Resend). Resolves true on success, false on any failure. */
const NL_ERR = 'Something went wrong. Please try again.';
const signup = async (email, source) => {
  try {
    const r = await fetch('/api/subscribe', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email, source})});
    if (!r.ok) return false;
    subscribe(email); return true;
  } catch { return false; }
};
/* Disables a form's button while a signup is in flight, so it can't be sent twice */
const busy = (form, on) => { const b = form.querySelector('button[type=submit]'); if (b) { b.disabled = on; b.setAttribute('aria-busy', String(on)); } form.querySelector('input[type=email]').readOnly = on; };
$('#newsform').addEventListener('submit', async e => {
  e.preventDefault();
  const inp = $('#newsemail'), msg = $('#newsmsg'), v = inp.value.trim();
  if (rules.email(v)!==true) { msg.textContent = 'Enter a valid email address.'; inp.focus(); return; }
  busy(e.target, true); msg.textContent = '';
  const ok = await signup(v, 'footer'); busy(e.target, false);
  if (!ok) { msg.textContent = NL_ERR; return; }
  inp.value = ''; msg.textContent = "You're on the list. Thanks for signing up.";
});

/* Newsletter popup: small, once per visitor, after 20s or half-way down the page.
   Closing snoozes it for 30 days. Never on bag/checkout, never for subscribers. */
(() => {
  const pop = $('#nlpop'), DAY = 864e5;
  const blocked = () => ['cart','checkout','order'].includes(location.hash.slice(1)) || $('#bag').getAttribute('aria-hidden')!=='true';
  const eligible = () => !store.get('nl-done',false) && store.get('subscribers',[]).length===0 && Date.now() > store.get('nl-snooze',0);
  if (!eligible()) return;
  let shown = false, timer;
  const show = () => {
    if (shown || !eligible() || blocked()) return;
    shown = true; clearTimeout(timer); removeEventListener('scroll', onSc);
    pop.hidden = false; requestAnimationFrame(()=>pop.classList.add('on'));
  };
  const hide = () => { pop.classList.remove('on'); setTimeout(()=>{pop.hidden=true}, 350); };
  const onSc = () => { const max = document.documentElement.scrollHeight - innerHeight; if (max>0 && scrollY/max >= .5) show(); };
  timer = setTimeout(show, 20000);
  addEventListener('scroll', onSc, {passive:true});
  addEventListener('hashchange', () => { if (shown && !pop.hidden && blocked()) hide(); });
  $('#nlx').addEventListener('click', () => { store.set('nl-snooze', Date.now() + 30*DAY); hide(); });
  addEventListener('keydown', e => { if (e.key==='Escape' && !pop.hidden) $('#nlx').click(); });
  $('#nlform').addEventListener('submit', async e => {
    e.preventDefault();
    const inp = $('#nlemail'), msg = $('#nlmsg'), v = inp.value.trim();
    if (rules.email(v)!==true) { msg.textContent = 'Enter a valid email address.'; inp.focus(); return; }
    busy(e.target, true); msg.textContent = '';
    const ok = await signup(v, 'popup'); busy(e.target, false);
    if (!ok) { msg.textContent = NL_ERR; return; }
    store.set('nl-done', true);
    $('#nlform').hidden = true; msg.textContent = "You're on the list. Thanks for signing up.";
    setTimeout(hide, 2500);
  });
})();

/* "Coming soon" signup on empty categories */
document.addEventListener('submit', async e => {
  if (e.target.id!=='csform') return;
  e.preventDefault();
  const inp = $('#csemail'), msg = $('#csmsg'), v = inp.value.trim();
  if (rules.email(v)!==true) { msg.textContent = 'Enter a valid email address.'; inp.focus(); return; }
  busy(e.target, true); msg.textContent = '';
  const ok = await signup(v, 'coming-soon'); busy(e.target, false);
  if (!ok) { msg.textContent = NL_ERR; return; }
  store.set('nl-done', true);
  e.target.hidden = true; msg.textContent = "You're on the list. We'll email you when they land.";
});

/* On product pages the Size guide link scrolls to the Size and fit section and opens it (standalone page stays in the footer) */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href="#sizes"]');
  const d = a && a.closest('.pdp, .pdpb') && $('#szfit');
  if (!d) return;
  e.preventDefault();
  d.open = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  const sum = d.querySelector('summary'); if (sum) sum.focus({ preventScroll: true });
});

/* New in row arrows */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-scroll]'); if (!b) return;
  const st = b.closest('.strip'), nx = st && st.nextElementSibling; const row = nx && nx.matches('.wall.one') ? nx : $('.wall.one'); if (!row) return;
  const card = row.querySelector('.card');
  const dir = +b.dataset.scroll, max = row.scrollWidth - row.clientWidth;
  /* Loop: right at the end goes back to the first product, left at the start goes to the last */
  if (dir>0 && row.scrollLeft >= max - 4) row.scrollTo({left:0, behavior:'smooth'});
  else if (dir<0 && row.scrollLeft <= 4) row.scrollTo({left:max, behavior:'smooth'});
  else row.scrollBy({left: dir * (card ? card.offsetWidth : 400), behavior:'smooth'});
});

/* Colour swatches */
document.addEventListener('click', e => { const b=e.target.closest('[data-cw]'); if (!b) return; const p=byId(location.hash.slice(1)); const cw=COLOURS[p.id][+b.dataset.cw];
  $$('.swatches [data-cw]').forEach(x=>x.setAttribute('aria-checked', String(x===b))); $('#colname').textContent=cw[0];
  const first=$('#slides .ph img'); if (first) first.src=I(cw[1]); });
/* Notify me */
document.addEventListener('click', e => { const l=e.target.closest('.pdpb .sizes label.so'); if (!l) return; e.preventDefault();
  const nf=$('.pdpb .notify'); if (!nf) return; const z=$('#'+l.htmlFor).value;
  $$('.pdpb .sizes input[name=size]:checked').forEach(i=>{ i.checked=false; i.dispatchEvent(new Event('change',{bubbles:true})); });
  $$('.pdpb .sizes label.pick').forEach(x=>x.classList.remove('pick')); l.classList.add('pick');
  nf.classList.add('on'); const bx=$('#notifybox'); if (!bx.classList.contains('done')) { bx.hidden=false; $('#notifybtn').setAttribute('aria-expanded','true'); $('#notifysize').value=z; $('#notifyemail').focus({preventScroll:true}); } });
document.addEventListener('change', e => { if (e.target.matches('.pdpb input[name=size]') && e.target.checked) { const nf=$('.pdpb .notify'); if (nf) nf.classList.remove('on'); $$('.pdpb .sizes label.pick').forEach(x=>x.classList.remove('pick')); } });
document.addEventListener('click', e => {
  if (e.target.closest('#notifybtn')) { const bx=$('#notifybox'), b=$('#notifybtn'); bx.hidden=!bx.hidden; b.setAttribute('aria-expanded',String(!bx.hidden)); if(!bx.hidden) $('#notifyemail').focus(); }
  if (e.target.closest('#notifygo')) { const v=$('#notifyemail').value.trim(), m=$('#notifymsg'); if (rules.email(v)!==true) { m.textContent='Enter a valid email address.'; $('#notifyemail').focus(); return; }
    const list=store.get('notify',[]); list.push({id:location.hash.slice(1), size:$('#notifysize').value, email:v}); store.set('notify',list);
    const bx=$('#notifybox'); bx.style.minHeight=bx.offsetHeight+'px'; bx.classList.add('done'); m.textContent=`Thanks, we'll email you when ${$('#notifysize').value} is back.`; m.focus&&m.setAttribute('tabindex','-1'); m.focus(); }
});
/* Sticky Add to bag bar (mobile): shows once the main button scrolls away */
const sbIO = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(en=>{ const sb=$('#stickybuy'); if (sb) sb.classList.toggle('on', !en.isIntersecting && en.boundingClientRect.top<0); document.body.classList.toggle('sbon', !!sb && sb.classList.contains('on')); })) : null;
const sbCheck = () => { const sb=$('#stickybuy'), b=$('#addbtn'); if (!sb||!b) { document.body.classList.remove('sbon'); return; } const on=b.getBoundingClientRect().bottom<0; sb.classList.toggle('on',on); sb.setAttribute('aria-hidden',String(!on)); $('#sbbtn').tabIndex=on?0:-1; document.body.classList.toggle('sbon',on); };
addEventListener('scroll', sbCheck, {passive:true}); addEventListener('resize', sbCheck);
const watchBuy = () => { if (!sbIO) return; sbIO.disconnect(); document.body.classList.remove('sbon'); const b=$('#addbtn'); if (b) sbIO.observe(b); };
document.addEventListener('click', e => { if (!e.target.closest('#sbbtn')) return; const f=$('#addform');
  if (f.querySelector('input[name=size]:checked')) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit',{cancelable:true}));
  else { f.querySelector('.sizes').scrollIntoView({behavior:'smooth',block:'center'}); toast('Pick a size first. We are good, but not psychic.'); } });
/* Wallet buttons (demo) and promo codes */
document.addEventListener('click', e => {
  const w=e.target.closest('[data-wallet]'); if (w) toast(`${w.dataset.wallet} connects once Stripe is set up.`);
  const pb=e.target.closest('[data-promo]'); if (pb) { const inp=pb.parentElement.querySelector('input'), code=inp.value.trim().toUpperCase();
    if (!code) { store.set('promo',''); renderSummary(); return; }
    if (PROMOS[code]) { store.set('promo',code); renderSummary(); toast(`${code} applied`); }
    else { const m=pb.parentElement.nextElementSibling; if (m) m.textContent='That code is not valid.'; } }
});
/* Mid-page newsletter */
document.addEventListener('submit', async e => { if (e.target.id!=='midform') return; e.preventDefault(); const inp=$('#midemail'), m=$('#midmsg'), v=inp.value.trim();
  if (rules.email(v)!==true) { m.textContent='Enter a valid email address.'; inp.focus(); return; }
  busy(e.target, true); m.textContent='';
  const ok = await signup(v, 'take-10'); busy(e.target, false);
  if (!ok) { m.textContent = NL_ERR; return; }
  store.set('popdone',true); inp.value=''; m.innerHTML='You\'re on the list. Use <b>WELCOME10</b> at checkout for 10% off.'; });
/* Discount pop-up: once per visit, not on checkout, not for subscribers */
const popHtml = `<div class="pop" id="pop" role="dialog" aria-modal="false" aria-labelledby="poph"><button type="button" class="popx" id="popx" aria-label="Close"></button>
  <img class="poplogo" src="logo.svg" alt="ONOMONO"><h2 id="poph">Take 10% off your first order</h2><p class="popsub">Join the list. New drops, restocks, zero spam.</p>
  <form id="popform" novalidate><label class="sr" for="popemail">Email address</label><input id="popemail" type="email" placeholder="Email address" autocomplete="email"><button type="submit" class="btn">Get my code</button></form>
  <p class="popcode" id="popcode" hidden><span class="sq"></span>Use <b>WELCOME10</b></p><p class="popmsg" id="popmsg" role="status"></p></div>`;
const closePop = () => { const pp=$('#pop'); if (pp) pp.remove(); store.set('popdone',true); };
/* Shows a few seconds into a visit until the visitor closes it or signs up; then never again. #offer opens it any time (preview) */
const maybePop = force => {
  if ($('#pop') || (!force && (store.get('popdone',false) || /checkout|order/.test(location.hash)))) return;
  document.body.insertAdjacentHTML('beforeend', popHtml); requestAnimationFrame(()=>{ const pp=$('#pop'); if (pp) pp.classList.add('on'); }); };
setTimeout(maybePop, 3000);
document.addEventListener('click', e => { if (e.target.closest('#popx')) closePop(); });
document.addEventListener('keydown', e => { if (e.key==='Escape' && $('#pop')) closePop(); });
document.addEventListener('submit', async e => { if (e.target.id!=='popform') return; e.preventDefault(); const inp=$('#popemail'), v=inp.value.trim();
  if (rules.email(v)!==true) { $('#popmsg').textContent='Enter a valid email address.'; inp.focus(); return; }
  busy(e.target, true); $('#popmsg').textContent='';
  const ok = await signup(v, 'discount-popup'); busy(e.target, false);
  if (!ok) { $('#popmsg').textContent = NL_ERR; return; }
  store.set('popdone',true); e.target.hidden=true; $('#popmsg').textContent='You\'re in. Your code works on your first order.'; $('#popcode').hidden=false; });
/* Mobile menu: focus first link on open, Escape closes */
$('#menubtn').addEventListener('click', () => { if (!$('#mobilemenu').hidden) { const a=$('#mobilemenu a'); if (a) a.focus(); } });
document.addEventListener('keydown', e => { if (e.key==='Escape' && !$('#mobilemenu').hidden) { setMenu(false); $('#menubtn').focus(); } });

/* Ticker above the footer */
(() => { const lines = [`Free UK shipping over ${fmt(FREE_SHIP_OVER)}`,'Heavyweight organic cotton','Screen printed by hand','Free returns within 30 days','Small runs, made to last','Designed in the UK'];
  const seq = lines.map((t,i)=>`<span class="tk">${esc(t)}</span>${shapeIcon(['circle','square','tri'][i%3],'tks')}`).join('');
  const el = document.createElement('div'); el.className='ticker'; el.setAttribute('role','marquee'); el.setAttribute('aria-label', lines.join('. '));
  el.innerHTML = `<div class="tktrack" aria-hidden="true"><div class="tkrow">${seq}</div><div class="tkrow">${seq}</div></div>`;
  document.querySelector('.foot').before(el); })();
/* Intro loader: once per session, skippable, off for reduced motion */
(() => { const force=location.hash==='#intro'; if(force) history.replaceState(null,'',location.pathname+location.search); let seen=false; try{seen=!!sessionStorage.getItem('onomono-intro'); sessionStorage.setItem('onomono-intro','1')}catch(e){}
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (true) return; /* intro removed: the site loads straight into the page */
  const ov = document.createElement('div'); ov.className='intro'; ov.setAttribute('aria-hidden','true');
  const pics = ['logo-hoodie','circle-tee-blue','tote-yellow','triangle-tee','circle-sweat-orange','square-tee-white','spot-sweat','circle-tee-red','tee-blue-street','circle-sweat-blue','label-detail'];
  const cols = ['#f08a1c','#2a9fd8','#d8f000','#000','#fff'];
  ov.innerHTML = `<div class="introstage">${pics.map(n=>`<img src="${I(n)}" alt="">`).join('')}</div><img class="introlog" src="logo.svg" alt="">`;
  document.body.appendChild(ov);
  const imgs = [...ov.querySelectorAll('.introstage img')]; let k = 0;
  /* Flick through the shots, then flash brand colours, then reveal the site */
  const flick = setInterval(() => { imgs.forEach((im,j)=>im.classList.toggle('on', j===k));
    if (k >= imgs.length) { const c = k - imgs.length; if (c < cols.length) ov.style.background = cols[c]; else { clearInterval(flick); done(); } }
    k++; }, 110);
  const done = () => { clearInterval(flick); if (!ov.isConnected) return; ov.classList.add('out'); setTimeout(()=>ov.remove(), 450); };
  ov.addEventListener('click', done); document.addEventListener('keydown', done, {once:true}); setTimeout(done, 3200); })();

$('#yr').textContent = new Date().getFullYear();
saveCart();
const offerOnLoad = location.hash==='#offer'; if (offerOnLoad) history.replaceState(null,'',location.pathname+location.search);
route(); stripeReturn(); if (offerOnLoad) maybePop(true);
}
document.addEventListener('click', e => { const a=e.target.closest('[data-jump]'); if(!a) return; e.preventDefault(); const t=document.getElementById(a.dataset.jump); if(t&&t.tagName==='DETAILS') t.open=true; if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); });

/* Fullscreen product images: vertical scroll through every image */
(() => {
  const lb=document.createElement('div'); lb.className='lb'; lb.id='lb'; lb.hidden=true;
  lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Product images');
  lb.innerHTML='<div class="lbscroll" tabindex="-1"></div><button type="button" class="lbx" aria-label="Close"></button>';
  document.body.appendChild(lb);
  const sc=lb.querySelector('.lbscroll'); let last=null;
  const open=(n,from)=>{ const srcs=[...document.querySelectorAll('#slides .ph img')].map(x=>x.currentSrc||x.src); if(!srcs.length) return;
    sc.innerHTML=srcs.map((u,k)=>`<img src="${u}" alt="Image ${k+1} of ${srcs.length}">`).join('');
    last=from; lb.hidden=false; document.documentElement.classList.add('lbon');
    const t=sc.children[Math.min(n,srcs.length-1)]; sc.scrollTop=0; requestAnimationFrame(()=>{ sc.scrollTop=t.offsetTop; }); lb.querySelector('.lbx').focus(); };
  const close=()=>{ lb.hidden=true; document.documentElement.classList.remove('lbon'); sc.innerHTML=''; if(last) last.focus(); };
  const cur=document.createElement('div'); cur.className='zcur'; cur.setAttribute('aria-hidden','true'); document.body.appendChild(cur);
  const fine=window.matchMedia ? matchMedia('(hover:hover) and (pointer:fine)') : {matches:false};
  document.addEventListener('click',e=>{ const z=e.target.closest('[data-zoom]'); if(z){ e.preventDefault(); open(+z.dataset.zoom,z); return; }
    const ph=e.target.closest('#slides .ph'); if(ph){ cur.classList.remove('on'); open([...ph.parentNode.children].indexOf(ph), ph.querySelector('[data-zoom]')); } });
  lb.querySelector('.lbx').addEventListener('click',close);
  document.addEventListener('keydown',e=>{ if(!lb.hidden && e.key==='Escape') close(); });
  document.addEventListener('mousemove',e=>{ const on=fine.matches && lb.hidden && !!e.target.closest('#slides .ph');
    cur.classList.toggle('on',on); if(on) cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`; },{passive:true});
  document.addEventListener('mouseleave',()=>cur.classList.remove('on'));
  addEventListener('scroll',()=>cur.classList.remove('on'),{passive:true});
  addEventListener('hashchange',()=>{ if(!lb.hidden) close(); });
})();

/* Article: copy link */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-copylink]'); if (!b) return;
  const done = () => { b.textContent = 'Link copied'; setTimeout(()=>{ b.textContent = 'Copy link'; }, 2000); };
  try { navigator.clipboard.writeText(location.href).then(done, done); } catch (_) { done(); } });

/* Journal alt: category filter */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.jachips [data-jf]'); if (!b) return;
  const f = b.dataset.jf; document.querySelectorAll('.jachips [data-jf]').forEach(x=>{ if (x===b) x.setAttribute('aria-current','page'); else x.removeAttribute('aria-current'); });
  document.querySelectorAll('.jarows .jacard, .jagridv .jpost').forEach(c=>{ c.hidden = !!f && c.dataset.cat!==f; }); });

/* Journal alt: hover preview image */
document.addEventListener('mouseover', e => { const a = e.target.closest && e.target.closest('.jarows a[data-i]'); if (!a) return;
  document.querySelectorAll('.japrev img').forEach(im=>im.classList.toggle('on', im.dataset.i===a.dataset.i)); });

/* Journal: Grid / List view toggle */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.jaview [data-jv]'); if (!b) return;
  const g = b.dataset.jv==='grid'; document.querySelectorAll('.jaview [data-jv]').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
  const l=document.querySelector('.jalt'), gr=document.querySelector('.jagridv'); if (l) l.hidden=g; if (gr) gr.hidden=!g; });
/* Journal: line Grid | List up under Search / Bag on mobile */
(() => { const sync = () => { const v=document.querySelector('.jaview'); if(!v) return; const g=v.querySelector('[data-jv=grid]');
  if (!window.matchMedia || !matchMedia('(max-width:760px)').matches) { v.style.width=''; g.style.flex=''; return; }
  const s=document.querySelector('#searchbtn'), b=document.querySelector('#bagbtn'); if(!s||!b) return;
  const sc=s.closest('.cell')||s, bc=b.closest('.cell')||b, sr=sc.getBoundingClientRect(), br=bc.getBoundingClientRect();
  v.style.width=(br.right-sr.left)+'px'; g.style.flex='0 0 '+(sr.width-1)+'px'; };
  addEventListener('hashchange',()=>setTimeout(sync,50)); addEventListener('resize',sync); addEventListener('load',()=>setTimeout(sync,50)); setTimeout(sync,300); })();

document.addEventListener('mouseout', e => { const l = e.target.closest && e.target.closest('.jarows'); if (!l || (e.relatedTarget && l.contains(e.relatedTarget))) return;
  document.querySelectorAll('.japrev img.on').forEach(im=>im.classList.remove('on')); });

/* Journal list: the black hover row grows to fill the screen, then the article opens */
document.addEventListener('click', e => {
  const a = e.target.closest('.jarows a[href^="#"], .jpost a[href^="#"], a.card[href^="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  const jp = a.closest('.jpost'), src = jp ? (jp.querySelector('.jtxt') || jp) : a.classList.contains('card') ? (a.querySelector('.swap') || a) : a; const r = src.getBoundingClientRect();
  const ov = document.createElement('div'); ov.className = 'jawipe'; ov.setAttribute('aria-hidden','true');
  ov.style.cssText = `top:${r.top}px;height:${r.height}px;left:${r.left}px;width:${r.width}px`;
  document.body.appendChild(ov);
  requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('full')));
  setTimeout(() => { location.hash = a.getAttribute('href').slice(1); setTimeout(() => { ov.classList.add('out'); setTimeout(() => ov.remove(), 450); }, 120); }, 480);
});
