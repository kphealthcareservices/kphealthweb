/* ==========================================================================
   KP HEALTH CARE SERVICES — App Logic v2.0
   - English default language
   - Bilingual translation engine
   - Specialty cards & modals
   - Network towns search
   - Header scroll, mobile nav, back-to-top
   ========================================================================== */

'use strict';

/* ── CONSTANTS ──────────────────────────────────────────────────────────── */
const STORAGE_KEY = 'kp_lang';
const DEFAULT_LANG = 'en';

/* ── DATA — SPECIALTIES ─────────────────────────────────────────────────── */
const specialties = [
  {
    id: 'cardiology',
    icon: 'fa-solid fa-heart-pulse',
    name_te: 'కార్డియాలజీ',
    name_en: 'Cardiology',
    desc_te: 'హృదయ సంబంధిత సమస్యలు మరియు గుండె సర్జరీ సహాయం.',
    desc_en: 'Heart conditions, bypass surgery and cardiac procedure guidance.',
    conditions_en: ['Angioplasty', 'Bypass Surgery', 'Heart Failure', 'Arrhythmia', 'Valve Replacement'],
    conditions_te: ['ఆంజియోప్లాస్టీ', 'బైపాస్ సర్జరీ', 'గుండె వైఫల్యం', 'అరిత్మియా', 'వాల్వ్ రీప్లేస్‌మెంట్'],
  },
  {
    id: 'orthopedics',
    icon: 'fa-solid fa-bone',
    name_te: 'ఆర్థోపెడిక్స్',
    name_en: 'Orthopedics',
    desc_te: 'ఎముకలు, కీళ్ళు మరియు స్నాయు సంబంధిత చికిత్సలు.',
    desc_en: 'Bone, joint and ligament treatments. Knee & hip replacements.',
    conditions_en: ['Knee Replacement', 'Hip Replacement', 'Spine Surgery', 'Fractures', 'Joint Pain'],
    conditions_te: ['నీ రీప్లేస్‌మెంట్', 'హిప్ రీప్లేస్‌మెంట్', 'స్పైన్ సర్జరీ', 'ఎముక విరుపులు', 'కీళ్ళ నొప్పి'],
  },
  {
    id: 'general-surgery',
    icon: 'fa-solid fa-scissors',
    name_te: 'జనరల్ సర్జరీ',
    name_en: 'General Surgery',
    desc_te: 'అన్ని రకాల జనరల్ సర్జికల్ ప్రొసీజర్లకు మార్గదర్శకత్వం.',
    desc_en: 'Guidance for all general surgical procedures and laparoscopic surgeries.',
    conditions_en: ['Hernia Repair', 'Appendix', 'Laparoscopic Surgery', 'Gall Bladder', 'Lipoma Removal'],
    conditions_te: ['హెర్నియా', 'అపెండిక్స్', 'లాపరోస్కోపిక్ సర్జరీ', 'పిత్తాశయం', 'లిపోమా తొలగింపు'],
  },
  {
    id: 'neurosurgery',
    icon: 'fa-solid fa-brain',
    name_te: 'న్యూరోసర్జరీ',
    name_en: 'Neurosurgery',
    desc_te: 'మెదడు మరియు వెన్నెముక సంబంధిత అత్యవసర చికిత్సలు.',
    desc_en: 'Brain and spinal cord surgeries. Stroke, tumour and trauma management.',
    conditions_en: ['Brain Tumour', 'Spine Surgery', 'Stroke (Paralysis)', 'Head Injury', 'Epilepsy'],
    conditions_te: ['బ్రెయిన్ ట్యూమర్', 'స్పైన్ సర్జరీ', 'స్ట్రోక్', 'తల గాయం', 'మూర్ఛ వ్యాధి'],
  },
  {
    id: 'gynecology',
    icon: 'fa-solid fa-person-breastfeeding',
    name_te: 'గైనకాలజీ',
    name_en: 'Gynecology',
    desc_te: 'మహిళల ఆరోగ్యం, ప్రసవం మరియు IVF సేవలు.',
    desc_en: 'Women\'s health, maternity, high-risk pregnancy and IVF support.',
    conditions_en: ['Normal & C-Section Delivery', 'High-Risk Pregnancy', 'PCOS', 'Hysterectomy', 'IVF Support'],
    conditions_te: ['డెలివరీ సహాయం', 'హై-రిస్క్ ప్రెగ్నెన్సీ', 'PCOS', 'హిస్టెరెక్టమీ', 'IVF'],
  },
  {
    id: 'gastroenterology',
    icon: 'fa-solid fa-droplet',
    name_te: 'గ్యాస్ట్రోఎంటరాలజీ',
    name_en: 'Gastroenterology',
    desc_te: 'జీర్ణవ్యవస్థ సమస్యలు, లివర్ మరియు పాంక్రియాస్.',
    desc_en: 'Digestive system, liver disease, endoscopy and GI tract surgeries.',
    conditions_en: ['Liver Cirrhosis', 'Endoscopy', 'Colonoscopy', 'Pancreatitis', 'Acid Reflux'],
    conditions_te: ['లివర్ సిరోసిస్', 'ఎండోస్కోపీ', 'కోలనోస్కోపీ', 'పాంక్రియాటైటిస్', 'యాసిడ్ రిఫ్లక్స్'],
  },
  {
    id: 'urology',
    icon: 'fa-solid fa-circle-dot',
    name_te: 'యూరాలజీ',
    name_en: 'Urology',
    desc_te: 'మూత్రపిండాలు మరియు మూత్ర నాళాల సమస్యలు.',
    desc_en: 'Kidney stones, urinary tract and prostate conditions and surgeries.',
    conditions_en: ['Kidney Stones', 'Prostate Enlargement', 'Urinary Tract Infections', 'Kidney Tumour', 'Bladder Issues'],
    conditions_te: ['కిడ్నీ స్టోన్స్', 'ప్రోస్టేట్ సమస్యలు', 'యూటీఐ', 'కిడ్నీ ట్యూమర్', 'బ్లాడర్ సమస్యలు'],
  },
  {
    id: 'nephrology',
    icon: 'fa-solid fa-vials',
    name_te: 'నెఫ్రాలజీ',
    name_en: 'Nephrology',
    desc_te: 'కిడ్నీ వ్యాధులు మరియు డయాలిసిస్ సేవలు.',
    desc_en: 'Kidney disease management, dialysis and renal transplant guidance.',
    conditions_en: ['Chronic Kidney Disease', 'Dialysis Support', 'Kidney Transplant', 'Nephrotic Syndrome'],
    conditions_te: ['మూత్రపిండాల వ్యాధి', 'డయాలిసిస్', 'కిడ్నీ ట్రాన్స్‌ప్లాంట్', 'నెఫ్రోటిక్ సిండ్రోమ్'],
  },
  {
    id: 'pulmonology',
    icon: 'fa-solid fa-lungs',
    name_te: 'పల్మనాలజీ',
    name_en: 'Pulmonology',
    desc_te: 'ఊపిరితిత్తులు మరియు శ్వాస సంబంధిత సమస్యలు.',
    desc_en: 'Lung diseases, asthma, COPD, TB and respiratory critical care.',
    conditions_en: ['Asthma', 'COPD', 'Tuberculosis', 'Bronchitis', 'Pneumonia'],
    conditions_te: ['ఆజమా', 'COPD', 'క్షయ', 'బ్రాంకైటిస్', 'న్యుమోనియా'],
  },
  {
    id: 'pediatrics',
    icon: 'fa-solid fa-baby',
    name_te: 'పీడియాట్రిక్స్',
    name_en: 'Pediatrics',
    desc_te: 'పిల్లల అనారోగ్యం మరియు నవజాత శిశు చికిత్స.',
    desc_en: 'Children\'s health, neonatology, NICU and paediatric surgery.',
    conditions_en: ['NICU Support', 'Newborn Care', 'Fever / Infections', 'Pediatric Surgery', 'Growth Issues'],
    conditions_te: ['NICU సపోర్ట్', 'నవజాత శిశు సంరక్షణ', 'జ్వరం / ఇన్ఫెక్షన్లు', 'పీడియాట్రిక్ సర్జరీ', 'వృద్ధి సమస్యలు'],
  },
  {
    id: 'ent',
    icon: 'fa-solid fa-ear-deaf',
    name_te: 'ENT (చెవి-ముక్కు-గొంతు)',
    name_en: 'ENT',
    desc_te: 'చెవి, ముక్కు మరియు గొంతు సంబంధిత చికిత్సలు.',
    desc_en: 'Ear, nose and throat conditions, hearing loss and ENT surgeries.',
    conditions_en: ['Hearing Loss', 'Tonsillectomy', 'Sinusitis', 'Ear Infections', 'Throat Cancer'],
    conditions_te: ['వినికిడి నష్టం', 'టాన్సిల్స్', 'సైనసైటిస్', 'చెవి ఇన్ఫెక్షన్లు', 'గొంతు క్యాన్సర్'],
  },
  {
    id: 'oncology',
    icon: 'fa-solid fa-ribbon',
    name_te: 'ఆంకాలజీ',
    name_en: 'Oncology',
    desc_te: 'క్యాన్సర్ నిర్ధారణ, చికిత్స మరియు కీమో సపోర్ట్.',
    desc_en: 'Cancer detection, chemotherapy, radiation and oncosurgery support.',
    conditions_en: ['Cancer Diagnosis', 'Chemotherapy', 'Radiation Therapy', 'Surgical Oncology', 'Palliative Care'],
    conditions_te: ['క్యాన్సర్ నిర్ధారణ', 'కీమో', 'రేడియేషన్', 'ఆంకో సర్జరీ', 'పాలియేటివ్ కేర్'],
  },
];

/* ── DATA — NETWORK TOWNS ────────────────────────────────────────────────── */
const networkTowns = [
  { name: 'Guntur',         type: 'hub',   icon: 'fa-solid fa-star' },
  { name: 'Vijayawada',     type: 'hub',   icon: 'fa-solid fa-star' },
  { name: 'Narasaraopet',   type: 'hub',   icon: 'fa-solid fa-star' },
  { name: 'Tenali',         type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Mangalagiri',    type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Sattenapalli',   type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Vinukonda',      type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Macherla',       type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Piduguralla',    type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Ponnur',         type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Repalle',        type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Chilakaluripet', type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Phirangipuram',  type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Nadendla',       type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Krosuru',        type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Kollipara',      type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Edlapadu',       type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Bollapalli',     type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Amaravathi',     type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Thullur',        type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Tadepalle',      type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Penamaluru',     type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Nuzvid',         type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Eluru',          type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Ongole',         type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Markapuram',     type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Darsi',          type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Giddalur',       type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Narasapur',      type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Bapatla',        type: 'city',  icon: 'fa-solid fa-location-dot' },
  { name: 'Chirala',        type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Vetapalem',      type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Addanki',        type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Nizampatnam',    type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Prathipadu',     type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Karlapalem',     type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Stuartpuram',    type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Bhattiprolu',    type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Vemuru',         type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Muppalla',       type: 'town',  icon: 'fa-solid fa-location-dot' },
  { name: 'Ipur',           type: 'town',  icon: 'fa-solid fa-location-dot' },
];

/* ── STATE ──────────────────────────────────────────────────────────────── */
let currentLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;

/* ── TRANSLATION ENGINE ─────────────────────────────────────────────────── */
function applyTranslations(lang) {
  const dict = translations[lang] || translations[DEFAULT_LANG];

  /* text nodes */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  /* placeholder attributes */
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  /* html lang attribute */
  document.documentElement.lang = lang === 'te' ? 'te' : 'en';

  /* active button highlight */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  /* title */
  document.title = lang === 'te'
    ? 'KP హెల్త్ కేర్ సర్వీసెస్ | మీ ఆరోగ్యం మా బాధ్యత — గుంటూరు'
    : 'KP Health Care Services | Connecting Patients & Specialist Doctors — Guntur, AP';

  /* re-render dynamic content with new language */
  renderSpecialties(lang);
  renderTowns('', lang);
}

/* ── RENDER — SPECIALTIES ───────────────────────────────────────────────── */
function renderSpecialties(lang) {
  const grid = document.getElementById('specialtiesGrid');
  if (!grid) return;

  const isEn = lang !== 'te';
  grid.innerHTML = specialties.map(s => `
    <div class="specialty-card" role="button" tabindex="0"
      onclick="openSpecialtyModal('${s.id}')"
      onkeydown="if(event.key==='Enter')openSpecialtyModal('${s.id}')"
      aria-label="${isEn ? s.name_en : s.name_te} — Click for details"
    >
      <div class="spec-icon-ring"><i class="${s.icon}"></i></div>
      <div class="spec-name">${isEn ? s.name_en : s.name_te}</div>
      <div class="spec-name-en">${isEn ? '' : s.name_en}</div>
      <div class="spec-arrow"><i class="fa-solid fa-arrow-right"></i></div>
    </div>
  `).join('');
}

/* ── RENDER — TOWNS ─────────────────────────────────────────────────────── */
function renderTowns(query, lang) {
  const grid = document.getElementById('townsGrid');
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? networkTowns.filter(t => t.name.toLowerCase().includes(q))
    : networkTowns;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="width:100%; text-align:center; padding:2rem; color:var(--gray-400);">
        <i class="fa-solid fa-magnifying-glass" style="font-size:2rem; margin-bottom:.75rem; display:block;"></i>
        ${lang === 'te' ? 'ఫలితాలు కనుగొనలేదు' : 'No results found'}
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(t => `
    <div class="town-chip ${t.type === 'hub' ? 'hub' : ''}">
      <i class="${t.icon}"></i>
      ${t.name}
    </div>
  `).join('');
}

/* ── MODAL — SPECIALTY DETAIL ───────────────────────────────────────────── */
function openSpecialtyModal(id) {
  const spec  = specialties.find(s => s.id === id);
  if (!spec) return;

  const dict  = translations[currentLang] || translations[DEFAULT_LANG];
  const isEn  = currentLang !== 'te';
  const name  = isEn ? spec.name_en : spec.name_te;
  const desc  = isEn ? spec.desc_en : spec.desc_te;
  const conds = isEn ? spec.conditions_en : spec.conditions_te;

  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalBody').innerHTML = `
    <p style="color:var(--gray-600); margin-bottom:1.25rem; font-size:.9375rem; line-height:1.7;">${desc}</p>

    <div style="background:var(--gray-50); border-radius:var(--r-md); padding:var(--space-4); margin-bottom:1.25rem;">
      <p style="font-size:.75rem; font-weight:700; color:var(--gray-400); text-transform:uppercase; letter-spacing:.5px; margin-bottom:.75rem;">
        ${isEn ? 'Conditions We Help With' : 'మేము సహాయపడే సమస్యలు'}
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:.5rem;">
        ${conds.map(c => `
          <span style="background:var(--blue-100); color:var(--blue-700); padding:.25rem .7rem; border-radius:999px; font-size:.8125rem; font-weight:600;">
            ${c}
          </span>
        `).join('')}
      </div>
    </div>

    <div style="background:linear-gradient(135deg,var(--blue-50),rgba(224,242,254,.4)); border-left:4px solid var(--primary); border-radius:0 var(--r-md) var(--r-md) 0; padding:var(--space-4); margin-bottom:1.5rem;">
      <p style="font-size:.8125rem; font-weight:700; color:var(--blue-700); margin-bottom:.5rem;">
        <i class="fa-solid fa-shield-halved"></i>&nbsp; ${dict.modal_kp_label || 'KP Health Care Assistance:'}
      </p>
      <ul style="list-style:none; display:flex; flex-direction:column; gap:.4rem;">
        ${[dict.modal_bullet_1, dict.modal_bullet_2, dict.modal_bullet_3, dict.modal_bullet_4].map(b => `
          <li style="font-size:.875rem; color:var(--gray-700); display:flex; align-items:flex-start; gap:.5rem;">
            <i class="fa-solid fa-circle-check" style="color:var(--green-500); margin-top:2px;"></i> ${b}
          </li>
        `).join('')}
      </ul>
    </div>

    <div style="display:flex; gap:.75rem; flex-wrap:wrap;">
      <a href="tel:+917659962683" class="btn btn-primary" style="flex:1; min-width:140px;">
        <i class="fa-solid fa-phone"></i> ${dict.modal_call_btn || 'Call:'} 7659962683
      </a>
      <a href="https://wa.me/917659962683?text=Hello%20KP%20Health%20Care,%20I%20need%20help%20with%20${encodeURIComponent(name)}"
         target="_blank" class="btn btn-whatsapp" style="flex:1; min-width:140px;">
        <i class="fa-brands fa-whatsapp"></i> ${dict.modal_wa_btn || 'WhatsApp'}
      </a>
    </div>
  `;

  document.getElementById('specModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSpecialtyModal() {
  document.getElementById('specModal').classList.remove('active');
  document.body.style.overflow = '';
}

/* ── CONTACT FORM — WHATSAPP SUBMIT ─────────────────────────────────────── */
function handleFormSubmit(e) {
  e.preventDefault();
  const name  = document.getElementById('fName').value.trim();
  const phone = document.getElementById('fPhone').value.trim();
  const place = document.getElementById('fPlace').value.trim();
  const dept  = document.getElementById('fDept').value.trim();
  const msg   = document.getElementById('fMsg').value.trim();

  if (!name || !phone) {
    alert(currentLang === 'te' ? 'దయచేసి పేరు మరియు ఫోన్ నంబర్ నమోదు చేయండి.' : 'Please enter your name and phone number.');
    return;
  }

  const isEn  = currentLang !== 'te';
  const lines = isEn ? [
    `🏥 *KP Health Care - Patient Request*`,
    `*Name:* ${name}`,
    `*Phone:* ${phone}`,
    place ? `*Location:* ${place}` : null,
    dept  ? `*Department:* ${dept}` : null,
    msg   ? `*Details:* ${msg}` : null,
    `\n_Sent from kphealthcareservices.com_`,
  ] : [
    `🏥 *KP హెల్త్ కేర్ - పేషెంట్ అభ్యర్థన*`,
    `*పేరు:* ${name}`,
    `*ఫోన్:* ${phone}`,
    place ? `*స్థానం:* ${place}` : null,
    dept  ? `*విభాగం:* ${dept}` : null,
    msg   ? `*వివరాలు:* ${msg}` : null,
    `\n_kphealthcareservices.com నుండి పంపబడింది_`,
  ];

  const text = lines.filter(Boolean).join('\n');
  window.open(`https://wa.me/917659962683?text=${encodeURIComponent(text)}`, '_blank');
}

/* ── MOBILE NAV ─────────────────────────────────────────────────────────── */
function initMobileNav() {
  const btn     = document.getElementById('hamburgerBtn');
  const nav     = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileNavOverlay');
  const closeBtn= document.getElementById('mobileNavClose');
  if (!btn || !nav) return;

  function openNav() {
    nav.classList.add('open');
    btn.classList.add('open');
    overlay?.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    nav.classList.remove('open');
    btn.classList.remove('open');
    overlay?.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', () => nav.classList.contains('open') ? closeNav() : openNav());
  closeBtn?.addEventListener('click', closeNav);
  overlay?.addEventListener('click', closeNav);

  /* Close drawer on link / cta click */
  nav.querySelectorAll('.mobile-nav-link, .mobile-nav-cta .btn').forEach(link => {
    link.addEventListener('click', () => setTimeout(closeNav, 80));
  });

  /* Escape key */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
  });
}

/* ── SMOOTH SCROLL + ACTIVE NAV ─────────────────────────────────────────── */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-link, .mobile-nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          const href = a.getAttribute('href');
          a.classList.toggle('active', href === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ── SCROLL EFFECTS ─────────────────────────────────────────────────────── */
function initScrollEffects() {
  const header  = document.getElementById('siteHeader');
  const backTop = document.getElementById('backTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 80);
    backTop?.classList.toggle('visible', y > 400);
  }, { passive: true });

  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── AOS (Simple scroll animations) ────────────────────────────────────── */
function initAOS() {
  const targets = document.querySelectorAll('.why-card, .service-card, .scheme-card, .diag-card, .specialty-card, .stat-item, .team-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.setAttribute('data-aos', '');
        requestAnimationFrame(() => entry.target.classList.add('aos-animate'));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => {
    el.setAttribute('data-aos', '');
    obs.observe(el);
  });
}

/* ── PARTICLES ANIMATION ────────────────────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animId;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => {
    resize();
    particles.forEach(p => { p.x = Math.random() * canvas.width; p.y = Math.random() * canvas.height; });
  }, { passive: true });

  const COUNT = window.innerWidth < 600 ? 35 : 60;
  const particles = Array.from({ length: COUNT }, () => createParticle());

  function createParticle() {
    return {
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.8 + 0.4,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    -(Math.random() * 0.5 + 0.1),
      alpha: Math.random() * 0.35 + 0.08,
      pulse: Math.random() * Math.PI * 2,
    };
  }

  const COLORS = [
    'rgba(144, 202, 249, ', // light blue
    'rgba(79,  195, 247, ', // sky blue
    'rgba(38,  198, 218, ', // teal
    'rgba(255, 255, 255, ', // white
  ];

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const now = Date.now() * 0.001;

    particles.forEach(p => {
      p.pulse += 0.02;
      const alpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulse));
      const col   = COLORS[Math.floor(p.r * 2) % COLORS.length];

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = col + alpha + ')';
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10)              { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
      if (p.x < -10)              p.x = canvas.width  + 5;
      if (p.x > canvas.width + 10) p.x = -5;
    });

    // Subtle connecting lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(144,202,249,${0.08 * (1 - dist / 90)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(draw);
  }

  draw();

  // Pause when tab not visible (performance)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(animId);
    else draw();
  });
}

/* ── INIT ───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* Language — English default */
  currentLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  applyTranslations(currentLang);

  /* Language toggle */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === currentLang) return;
      currentLang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
      applyTranslations(lang);
    });
  });

  /* Network town search */
  const searchInput = document.getElementById('townSearch');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      renderTowns(e.target.value, currentLang);
    });
  }

  /* Contact form */
  const form = document.getElementById('enquiryForm');
  form?.addEventListener('submit', handleFormSubmit);

  /* Modal close */
  document.getElementById('modalCloseBtn')?.addEventListener('click', closeSpecialtyModal);
  document.getElementById('specModal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeSpecialtyModal();
  });

  /* Escape key closes modal */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSpecialtyModal();
  });

  /* Nav & scroll */
  initMobileNav();
  initNavHighlight();
  initScrollEffects();
  initAOS();
  initParticles();
});
