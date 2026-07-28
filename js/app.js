/* ============ data · v2026-07 ============ */
const INGREDIENTS = [
  /* ---- fruit & veg ---- */
  {id:'avocado', name:'Avocado', emoji:'🥑', tint:'#EAF2E6', hint:'no cooking', cats:['fruitveg','nocook'],
   puree:['Halve a ripe avocado and scoop the flesh.','Mash with a fork until completely smooth.','Loosen with a splash of breast milk or formula.'],
   blw:['Cut into thick wedges.','Leave a strip of skin on the bottom third as a grip handle, or roll wedges in fine oat dust so tiny hands can hold on.'],
   pairs:'banana · egg · toast', store:'Serve fresh — browns fast. Squeeze of lemon slows it down.', prep:'2 min'},
  {id:'banana', name:'Banana', emoji:'🍌', tint:'#FBF3DC', hint:'no cooking', cats:['fruitveg','nocook'],
   puree:['Peel a very ripe banana.','Mash with a fork; push through a sieve for the earliest weeks.','Thin with milk if needed.'],
   blw:['Snap a banana in half and peel the top, leaving the bottom peel on as a natural handle.','Or cut into thick spears.'],
   pairs:'avocado · oats · peanut', store:'Serve fresh. Mashed banana doesn\'t freeze well.', prep:'2 min'},
  {id:'sweetpotato', name:'Sweet potato', emoji:'🍠', tint:'#F7E8DC', hint:'roast or steam', cats:['fruitveg'],
   puree:['Peel and cube, then steam 15 min — or roast whole at 200°C for 45 min.','Blend with cooking water or milk until silky.'],
   blw:['Cut into thick wedges, toss in a little olive oil.','Roast at 200°C ~25 min until soft enough to squish between two fingers.'],
   pairs:'broccoli · salmon · lentils', store:'Freezes beautifully — a batch-cook hero.', prep:'25–45 min'},
  {id:'carrot', name:'Carrot', emoji:'🥕', tint:'#FBEBDD', hint:'steam soft', cats:['fruitveg'],
   puree:['Peel and slice into rounds.','Steam 12–15 min until very soft.','Blend with cooking water until smooth.'],
   blw:['Steam whole baby carrots or thick batons 15 min minimum.','Must pass the squish test — never serve raw at this age.'],
   pairs:'apple · lentils · chicken', store:'Freezes well as cubes or soft batons.', prep:'15 min'},
  {id:'apple', name:'Apple', emoji:'🍎', tint:'#FAE7E4', hint:'always cooked', cats:['fruitveg'],
   puree:['Peel, core and chop.','Steam 8–10 min until tender.','Blend — add a pinch of cinnamon for variety.'],
   blw:['Never raw chunks at this age.','Serve steamed thick wedges, or grate raw apple finely.'],
   pairs:'oats · yogurt · pear', store:'Applesauce cubes freeze 3 months.', prep:'12 min'},
  {id:'pear', name:'Pear', emoji:'🍐', tint:'#F0F3E2', hint:'ripe = no cook', cats:['fruitveg','nocook'],
   puree:['A very ripe pear just needs peeling and blending.','Steam firmer pears 6–8 min first.'],
   blw:['Ripe pear in thick slices — soft enough to gum.','Firm pears must be steamed first.'],
   pairs:'oats · banana · yogurt', store:'Purée freezes well; fresh slices don\'t.', prep:'2–10 min'},
  {id:'mango', name:'Mango', emoji:'🥭', tint:'#FCEEDA', hint:'no cooking', cats:['fruitveg','nocook'],
   puree:['Peel a ripe mango and slice off the cheeks.','Blend until smooth — no liquid needed.'],
   blw:['Cut wide flat slices from the cheek, soft and slippery.','Leave skin on one edge as a grip, or roll in oat dust.'],
   pairs:'yogurt · oats · banana', store:'Purée cubes freeze 3 months — great stirred into yogurt.', prep:'5 min'},
  {id:'broccoli', name:'Broccoli', emoji:'🥦', tint:'#E7F0E4', hint:'nature\'s handle', cats:['fruitveg'],
   puree:['Cut into small florets.','Steam 10–12 min until soft.','Blend — mixing with sweet potato mellows the flavor.'],
   blw:['Steam whole florets with 4–5 cm of stem left on.','The stem is a built-in handle — baby gnaws the soft top.'],
   pairs:'sweet potato · salmon · egg', store:'Freeze florets or purée cubes.', prep:'12 min'},
  {id:'pumpkin', name:'Pumpkin', emoji:'🎃', tint:'#FBEEDA', hint:'roast for flavor', cats:['fruitveg'],
   puree:['Deseed and cube.','Roast at 200°C 25 min (sweeter) or steam 15 min.','Blend until silky — barely needs liquid.'],
   blw:['Roast thick soft strips with a little olive oil.','Skin off, squish-test before serving.'],
   pairs:'chicken · lentils · apple', store:'One of the best freezers — big batches worth it.', prep:'25 min'},
  {id:'peas', name:'Peas', emoji:'🫛', tint:'#E8F1E3', hint:'always smash', cats:['fruitveg'],
   puree:['Steam frozen peas 3–5 min.','Blend, then push through a sieve to remove skins for the earliest weeks.'],
   blw:['Whole peas are a choking risk at this age.','Flatten each pea with the back of a fork before serving.'],
   pairs:'pumpkin · carrot · chicken', store:'Purée cubes freeze 3 months.', prep:'5 min'},
  {id:'zucchini', name:'Zucchini', emoji:'🥒', tint:'#EBF2E5', hint:'skin on = grip', cats:['fruitveg'],
   puree:['Slice into rounds, skin on.','Steam 8–10 min, blend. It\'s watery — great for loosening thicker purées.'],
   blw:['Cut thick batons, skin on for grip.','Steam or pan-soften 8 min until squishable.'],
   pairs:'sweet potato · salmon · broccoli', store:'Purée freezes fine (a little watery when thawed — just stir).', prep:'10 min'},

  /* ---- iron & protein ---- */
  {id:'oats', name:'Oats', emoji:'🌾', tint:'#F5EFE1', hint:'iron-rich base', cats:['iron'], iron:true,
   puree:['Simmer 2 tbsp rolled oats in ½ cup water or milk ~5 min.','Blend smoother for the first weeks, leave texture later.'],
   blw:['Make thick porridge, spread 2 cm deep in a dish and chill.','Slice into fingers — they hold together for little grips.'],
   pairs:'banana · peanut · mango', store:'Cook fresh daily (5 min) — porridge fingers keep 2 days in the fridge.', prep:'5 min'},
  {id:'lentils', name:'Red lentils', emoji:'🫘', tint:'#F8EADE', hint:'plant iron hero', cats:['iron'], iron:true,
   puree:['Rinse 3 tbsp red lentils.','Simmer in water 15 min until collapsed.','Blend or mash — mix with carrot or pumpkin purée.'],
   blw:['Cook lentils thick, stir into mashed sweet potato.','Chill and shape into soft little patties baby can grab.'],
   pairs:'carrot · pumpkin · sweet potato', store:'Freezes perfectly — the cheapest iron in the freezer.', prep:'15 min'},
  {id:'chicken', name:'Chicken', emoji:'🍗', tint:'#F9EDE0', hint:'iron + zinc', cats:['iron'], iron:true,
   puree:['Poach a boneless thigh 15 min until cooked through (no pink).','Blend warm with its poaching liquid until completely smooth — thighs blend softer than breast.'],
   blw:['Poach or slow-cook until very tender.','Shred finely, or offer a large soft strip baby can suck and gnaw.'],
   pairs:'pumpkin · peas · sweet potato', store:'Purée cubes freeze 1 month. Fridge: 24 hrs only.', prep:'20 min'},

  /* ---- allergens (introduce early, one at a time) ---- */
  {id:'egg', name:'Egg', emoji:'🥚', tint:'#F7F1E4', hint:'introduce early', cats:['allergen','iron'], allergen:true, iron:true,
   puree:['Hard-boil 10 min so yolk and white are fully firm.','Mash the whole egg (or just yolk) with breast milk or formula into a paste.'],
   blw:['Make a thin, well-cooked plain omelette.','Roll and slice into strips for easy gripping.'],
   pairs:'avocado · broccoli · toast', store:'Serve fresh — always fully cooked, never runny at this age.', prep:'10 min'},
  {id:'peanut', name:'Peanut', emoji:'🥜', tint:'#F6EBDB', hint:'thin it well', cats:['allergen'], allergen:true,
   puree:['Take 1 tsp smooth 100% peanut butter (no chunks, no added salt/sugar).','Thin with warm water or milk into a runny drizzle.','Stir into porridge or fruit purée.'],
   blw:['Spread a very thin smear of smooth peanut butter on a lightly toasted strip.','Never whole nuts, chopped nuts, or thick globs of butter — choking risk until age 5 (whole nuts).'],
   pairs:'oats · banana · apple', store:'Jar keeps in the pantry — the easiest allergen to serve regularly.', prep:'2 min'},
  {id:'yogurt', name:'Yogurt', emoji:'🥛', tint:'#F2F1EC', hint:'dairy · no-cook', cats:['allergen','nocook'], allergen:true,
   puree:['Use plain, whole-milk, unsweetened yogurt.','Serve as-is, or swirl in fruit purée.','(Yogurt &amp; cheese are fine from 6 months — cow\'s milk as a drink waits until 12.)'],
   blw:['Offer on a preloaded soft spoon baby brings to their own mouth.','Or mix thick with mashed banana so it clings to porridge fingers.'],
   pairs:'mango · pear · apple', store:'Fridge only, use by the tub\'s date. Don\'t freeze.', prep:'1 min'},
  {id:'salmon', name:'Salmon', emoji:'🐟', tint:'#FAE9E2', hint:'omega-3 + iron', cats:['allergen','iron'], allergen:true, iron:true,
   puree:['Poach or steam a skinless fillet 8–10 min until it flakes.','Check meticulously for bones — run flakes between your fingers.','Blend with sweet potato or zucchini purée.'],
   blw:['Cook until just done, cool slightly.','Offer large soft flakes, double-checked for bones.'],
   pairs:'sweet potato · broccoli · zucchini', store:'Purée cubes freeze 1 month. Fridge: 24 hrs only.', prep:'12 min'},
  {id:'toast', name:'Bread / wheat', emoji:'🍞', tint:'#F7EFE0', hint:'wheat · easy grip', cats:['allergen'], allergen:true,
   puree:['Wheat also counts via well-cooked tiny pasta stirred soft into veg purée.','Or soak a crust in milk and mash for the earliest weeks.'],
   blw:['Lightly toast low-salt bread — toast grips better than fresh bread, which can gum up.','Cut into finger-width strips; top with avocado, thinned peanut butter or hummus-style lentil mash.'],
   pairs:'avocado · egg · peanut', store:'Freeze the loaf, toast from frozen slice by slice.', prep:'3 min'}
];

const WEEK = [
  {day:'Mon', b:['oats','banana'], l:['sweetpotato','broccoli']},
  {day:'Tue', b:['egg','avocado'], l:['lentils','carrot']},
  {day:'Wed', b:['yogurt','pear'], l:['salmon','sweetpotato']},
  {day:'Thu', b:['peanut','oats'], l:['chicken','pumpkin']},
  {day:'Fri', b:['egg','toast'], l:['broccoli','zucchini']},
  {day:'Sat', b:['oats','mango'], l:['lentils','peas']},
  {day:'Sun', b:['yogurt','banana'], l:['chicken','carrot'], prep:true}
];

const CHECKS = {
  ckOven:[
    'Preheat oven to 200°C',
    'Sweet potato → thick wedges + cubes, light olive oil',
    'Pumpkin → deseed, strips + cubes',
    'Roast both trays ~25 min until squishable'
  ],
  ckSteam:[
    'Carrot batons + rounds — 15 min',
    'Broccoli florets (stems on) — 12 min',
    'Zucchini batons + rounds — 8 min',
    'Apple & pear chunks — 8 min',
    'Peas — 4 min'
  ],
  ckProtein:[
    'Red lentils — rinse, simmer 15 min until collapsed',
    'Chicken thigh — poach 15 min, no pink inside',
    'Salmon fillet — steam 8–10 min, flake & finger-check every piece for bones'
  ],
  ckBlend:[
    'Blend each food separately with its cooking water',
    'Sieve the pea purée (skins out)',
    'Make 2–3 combo cubes: lentil+carrot, salmon+sweet potato, chicken+pumpkin',
    'Spoon purées into ice-cube trays — 1 cube ≈ 1 tbsp',
    'Set aside soft batons/wedges in fridge boxes for finger foods (48 hrs)'
  ],
  ckFreeze:[
    'Freeze trays uncovered 24 hrs',
    'Pop cubes into labeled freezer bags (name + date — meat/fish bags marked "use in 1 month")',
    'Restock the fridge: 2 days of finger foods up front',
    'Quick wipe-down — done for the week 🎉'
  ]
};

const JOURNEY = [
  {age:'4–6 months', title:'Watching for readiness', emoji:'👶', state:'past',
   sum:'Milk does everything. Your only job is spotting the green lights for solids.',
   facts:[['Milk','100% of nutrition — breast milk or formula'],['Signs','Sits with support · steady head · reaches for your food · tongue-thrust reflex fading']],
   detail:['Wait for all the readiness signs together, not just interest in food.','No water, juice or solids needed before 6 months for most babies.','Set up the gear now: high chair with footrest, soft-tip spoons, bibs with sleeves.']},
  {age:'6 months', title:'First tastes', emoji:'🥄', state:'current', here:true,
   sum:'One meal a day. Single ingredients, smooth purées and soft graspable strips.',
   facts:[['Meals','1 solid meal · milk still ~90% of nutrition'],['Texture','Smooth purée + steamed soft strips'],['Focus','Iron-rich foods first (oats, lentils, egg, meat) · one new food every 2–3 days']],
   detail:['Expect more food on the floor than in the mouth — that\'s learning, not failure.','Gagging (coughing, sputtering) is normal and protective; silent struggle is not — know the difference.','Offer the same rejected food again later — 8–10 exposures is typical before acceptance.']},
  {age:'6–8 months', title:'The allergen window', emoji:'🥜', state:'current',
   sum:'Current guidance flipped the old advice: introduce the major allergens early — delaying may raise allergy risk, not lower it.',
   facts:[['The 9','Peanut · egg · dairy · wheat · fish · shellfish · tree nuts · soy · sesame'],['How','One at a time, morning slot, 2–3 days before the next new one'],['Then','Keep each tolerated allergen in the rotation regularly — exposure maintains tolerance']],
   detail:['Serve allergens in safe forms: thinned smooth peanut butter, fully-cooked egg, yogurt, flaked fish, toast strips, tahini drizzle (sesame), tofu (soy).','Eczema or existing food allergy = talk to your pediatrician before starting peanut and egg — they may want to supervise.','Mild reaction signs: hives, vomiting, face rash. Trouble breathing, swelling, floppiness = emergency care immediately.']},
  {age:'7–8 months', title:'Two meals + texture upgrade', emoji:'✋', state:'current',
   sum:'Breakfast and lunch, thicker and lumpier. More finger foods, more self-feeding, optional dinner taster.',
   facts:[['Meals','2 meals, growing toward 3'],['Texture','Mashed &amp; lumpy — start retiring silky purées'],['Focus','Combine tolerated foods freely · pincer grasp is coming: small soft pieces']],
   detail:['Don\'t linger on smooth purées — texture practice now prevents pickiness later.','Introduce an open cup or straw cup with small sips of water at meals.','Let baby grab the spoon — a second spoon for you keeps the meal moving.']},
  {age:'9–11 months', title:'Three meals a day', emoji:'🍽️', state:'future',
   sum:'Chopped versions of real food. Baby starts eating what you eat, just softer.',
   facts:[['Meals','3 solid meals · milk feeds start reducing'],['Texture','Chopped, soft-cooked family food'],['Focus','Self-feeding with hands · maybe a preloaded spoon']],
   detail:['Cook family meals low-salt and set baby\'s portion aside before seasoning.','Minced meat, flaked fish, beans, pasta, rice — the whole menu opens up.','A predictable meal rhythm (3 meals + milk) beats grazing.']},
  {age:'12 months +', title:'The family table', emoji:'🎂', state:'future',
   sum:'One menu for the whole household. Snacks appear, bottles fade.',
   facts:[['Meals','3 meals + 2 small snacks'],['Milk','Whole cow\'s milk can replace formula · ~300–350 ml/day'],['Unlocked','Honey · most family dishes · runny-yolk eggs where stamped/safe']],
   detail:['Still limit salt and added sugar; whole nuts stay off the menu until age 5.','Appetite gets erratic in toddlerhood — judge intake by the week, not the day.','Keep offering rejected foods without pressure; you decide the menu, baby decides the amount.']}
];

/* ============ page tabs ============ */
const tabBtns = document.querySelectorAll('.tab-btn');
function goPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on', p.id==='page-'+name));
  tabBtns.forEach(b=>{
    const on = b.dataset.page===name;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
  });
  window.scrollTo({top:0, behavior:'smooth'});
}
tabBtns.forEach(b=>b.addEventListener('click', ()=>goPage(b.dataset.page)));

/* ============ ingredients + filters ============ */
const grid = document.getElementById('ingGrid');
INGREDIENTS.forEach(ing=>{
  const b = document.createElement('button');
  b.className='ing';
  b.dataset.cats = ing.cats.join(' ');
  b.setAttribute('aria-label','Open prep guide for '+ing.name);
  b.innerHTML = `
    <div class="plate" style="background:${ing.tint}">${ing.emoji}</div>
    <div class="name">${ing.name}</div>
    <div class="hint">${ing.hint}</div>
    ${ing.allergen?'<span class="badge">allergen</span>':''}
    ${ing.iron&&!ing.allergen?'<span class="badge iron">iron</span>':''}`;
  b.onclick = ()=>openIngredient(ing.id);
  grid.appendChild(b);
});

document.querySelectorAll('.filter').forEach(f=>{
  f.addEventListener('click', ()=>{
    document.querySelectorAll('.filter').forEach(x=>x.classList.remove('on'));
    f.classList.add('on');
    const key = f.dataset.f;
    document.querySelectorAll('.ing').forEach(card=>{
      card.classList.toggle('hidden', key!=='all' && !card.dataset.cats.split(' ').includes(key));
    });
  });
});

/* ============ weekly grid ============ */
const weekEl = document.getElementById('weeklyView');
function chip(id){
  const ing = INGREDIENTS.find(i=>i.id===id);
  return `<button class="chip${ing.allergen?' new-al':''}" onclick="openIngredient('${id}')">${ing.emoji} ${ing.name}</button>`;
}
WEEK.forEach(d=>{
  const el = document.createElement('div');
  el.className='day'+(d.prep?' prep-day':'');
  el.innerHTML = `
    <h4>${d.day}${d.prep?' · prep':''}</h4>
    <div class="meal-label">Breakfast</div>${d.b.map(chip).join('')}
    <div class="meal-label">Lunch</div>${d.l.map(chip).join('')}`;
  weekEl.appendChild(el);
});
const note = document.createElement('div');
note.className='week-note';
note.innerHTML='Dashed chips are allergens — only one <i>new</i> allergen every 2–3 days; once tolerated they can repeat freely. Every lunch pairs an iron food with veg. Tap any chip for its prep card.';
weekEl.appendChild(note);

function setView(v){
  const daily = v==='daily';
  document.getElementById('dailyView').style.display = daily?'block':'none';
  document.getElementById('weeklyView').style.display = daily?'none':'grid';
  document.getElementById('btnDaily').classList.toggle('on',daily);
  document.getElementById('btnWeekly').classList.toggle('on',!daily);
}

/* ============ journey ============ */
const jList = document.getElementById('journeyList');
JOURNEY.forEach((s,idx)=>{
  const el = document.createElement('div');
  el.className='j-stage '+s.state;
  el.innerHTML = `
    <div class="j-marker">${s.emoji}</div>
    <div class="j-card">
      <div class="j-age">${s.age}</div>
      <h3>${s.title}${s.here?'<span class="here">you are here</span>':''}</h3>
      <p>${s.sum}</p>
      <div class="j-facts">
        ${s.facts.map(f=>`<div class="j-fact"><span class="k">${f[0]}</span><span>${f[1]}</span></div>`).join('')}
      </div>
      <button class="j-more" aria-expanded="false" onclick="toggleDetail(this,'jd${idx}')">Show details ↓</button>
      <ul class="j-detail" id="jd${idx}">
        ${s.detail.map(d=>`<li>${d}</li>`).join('')}
      </ul>
    </div>`;
  jList.appendChild(el);
});
function toggleDetail(btn, id){
  const el = document.getElementById(id);
  const open = el.classList.toggle('open');
  btn.textContent = open ? 'Hide details ↑' : 'Show details ↓';
  btn.setAttribute('aria-expanded', open);
}

/* ============ ingredient sheet ============ */
const backdrop = document.getElementById('backdrop');
const ingSheet = document.getElementById('ingSheet');
let lastFocus = null;

function openIngredient(id){
  const ing = INGREDIENTS.find(i=>i.id===id);
  if(!ing) return;
  lastFocus = document.activeElement;
  const steps = arr => arr.map((s,i)=>`<div class="step"><div class="n">${i+1}</div><p>${s}</p></div>`).join('');
  document.getElementById('ingSheetBody').innerHTML = `
    <div class="sheet-head">
      <div class="plate" style="background:${ing.tint}">${ing.emoji}</div>
      <div>
        <h3>${ing.name}</h3>
        <div class="meta">Prep time · ${ing.prep}${ing.iron?' · 💪 iron-rich':''}</div>
      </div>
    </div>
    ${ing.allergen?'<div class="allergen-note">⚠️ Major allergen — introduce on its own, in the morning, nothing else new for 2–3 days. Once tolerated, keep it in the rotation regularly to maintain tolerance.</div>':''}
    <div class="tabs">
      <button class="on" id="tabPuree" onclick="setMethod('puree')">🥄 Purée</button>
      <button id="tabBlw" onclick="setMethod('blw')">✋ Finger food</button>
    </div>
    <div class="method on" id="mPuree">${steps(ing.puree)}</div>
    <div class="method" id="mBlw">${steps(ing.blw)}</div>
    <div class="info-row">
      <div class="info-tag"><b>Pairs with:</b> ${ing.pairs}</div>
      <div class="info-tag"><b>Storage:</b> ${ing.store}</div>
    </div>`;
  ingSheet.classList.add('show');
  backdrop.classList.add('show');
  document.body.style.overflow='hidden';
  ingSheet.querySelector('.sheet-close').focus();
}
function setMethod(m){
  document.getElementById('mPuree').classList.toggle('on', m==='puree');
  document.getElementById('mBlw').classList.toggle('on', m==='blw');
  document.getElementById('tabPuree').classList.toggle('on', m==='puree');
  document.getElementById('tabBlw').classList.toggle('on', m==='blw');
}
function closeSheet(){
  ingSheet.classList.remove('show');
  backdrop.classList.remove('show');
  document.body.style.overflow='';
  if(lastFocus) lastFocus.focus();
}
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeSheet(); });

/* ============ prep checklist (persisted) ============
   Talks only to window.storage — doesn't know or care whether
   that's localStorage or Supabase under the hood. See js/storage.js. */
let checkState = {};
const TOTAL = Object.values(CHECKS).reduce((n,a)=>n+a.length,0);

async function loadChecks(){
  try{
    const r = await window.storage.get('prep-checklist-v2');
    if(r && r.value) checkState = JSON.parse(r.value);
  }catch(e){ /* nothing saved yet — start fresh */ }
  renderChecks();
}
async function saveChecks(){
  try{ await window.storage.set('prep-checklist-v2', JSON.stringify(checkState)); }
  catch(e){ /* keep in memory only */ }
}
function updateProgress(){
  const done = Object.values(checkState).filter(Boolean).length;
  document.getElementById('progressText').textContent = done+' of '+TOTAL+' done';
  document.getElementById('barFill').style.width = Math.min(100,(done/TOTAL*100))+'%';
}
function renderChecks(){
  Object.keys(CHECKS).forEach(group=>{
    const wrap = document.getElementById(group);
    wrap.innerHTML='';
    CHECKS[group].forEach((label,i)=>{
      const key = group+'-'+i;
      const done = !!checkState[key];
      const row = document.createElement('label');
      row.className='check'+(done?' done':'');
      row.innerHTML = `<input type="checkbox" ${done?'checked':''}><span>${label}</span>`;
      row.querySelector('input').addEventListener('change', e=>{
        checkState[key] = e.target.checked;
        row.classList.toggle('done', e.target.checked);
        saveChecks();
        updateProgress();
      });
      wrap.appendChild(row);
    });
  });
  updateProgress();
}
function resetChecks(){
  checkState = {};
  renderChecks();
  saveChecks();
}
loadChecks();
