/* ==========================================================
   Sections:
   1. Helpers and icons   2. Content data   3. Navigation
   4. Modal   5. Rights cards and search   6. Situations
   7. Terms and resources   8. Start-up
   ========================================================== */

/* ---------- 1. Helpers and icons ---------- */
const $ = (selector) => document.querySelector(selector);

// Create an element with HTML content and an optional class name
function createEl(tag, html, className) {
  const el = document.createElement(tag);
  el.innerHTML = html;
  if (className) el.className = className;
  return el;
}

// Small SVG used for the arrow in "Explore More" buttons
const ARROW_SVG = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

// Emoji icon shown at the top of a category card
function emojiIcon(emoji) {
  return `<span class="emoji-icon" aria-hidden="true">${emoji}</span>`;
}

/* ---------- 2. Content data ---------- */

// Each category has an emoji icon.
// The emojis are written as \u codes (instead of typed characters) so they
// display correctly no matter how the file is saved or served.
const CATEGORIES = {
  'Human Rights': '\u2696\uFE0F',        // scales of justice
  'Workplace Rights': '\u{1F4BC}',        // briefcase
  'Consumer Rights': '\u{1F6D2}',         // shopping cart
  'Digital Rights': '\u{1F510}',          // locked with key
  'Education Rights': '\u{1F393}',        // graduation cap
  'Children’s Rights': '\u{1F466}',       // boy
  'Health Rights': '\u{1F3E5}',           // hospital
  'Environmental Rights': '\u{1F331}'     // seedling
};

const BENEFITS = [
  ['Awareness', 'Understand the rights that protect you.'],
  ['Protection', 'Recognize when your rights are being violated.'],
  ['Confidence', 'Know how to respond to unfair situations.'],
  ['Empowerment', 'Make informed decisions about your life.']
];

/* Rights guides. Field names:
   category, title, summary, keywords (for search), what, why,
   example, law, steps, help, related */
const RIGHTS = [
  {
    category: 'Human Rights',
    title: 'Equality, due process and freedom of expression',
    summary: 'The Bill of Rights protects you from unfair treatment by the government.',
    keywords: 'discrimination equality speech religion assembly privacy liberty due process',
    what: 'Article III (Bill of Rights) of the 1987 Constitution says no one may be deprived of life, liberty or property without due process, everyone has equal protection of the laws, and it protects speech, religion, peaceful assembly and the privacy of communication.',
    why: 'These rights limit what the government can do to you, and they are the foundation of all other rights.',
    example: 'A student group wants to hold a peaceful rally. Authorities cannot simply ban it without a lawful reason.',
    law: '1987 Constitution, Article III (Bill of Rights). Source: officialgazette.gov.ph (verify exact section numbers there).',
    steps: ['Write down what happened, who was involved, and when.', 'Ask the officer or office for the legal basis of their action.', 'File a complaint with the proper office.'],
    help: ['Commission on Human Rights (CHR): chr.gov.ph', 'Public Attorney’s Office (PAO): pao.gov.ph'],
    related: ['Freedom from discrimination', 'Right to privacy']
  },
  {
    category: 'Workplace Rights',
    title: 'Wages, overtime and safe work',
    summary: 'Fair pay, additional pay for overtime, and a safe workplace.',
    keywords: 'salary wage minimum overtime boss employer unpaid termination dismissal leave benefits harassment contract',
    what: 'Employees in the private sector are generally entitled to at least the minimum wage for their region, additional pay when working beyond eight hours a day, and a workplace that follows safety standards. Dismissal needs a lawful cause and proper procedure.',
    why: 'Many workers lose pay or accept unsafe conditions simply because they don’t know the rule.',
    example: 'You are required to work three extra hours every day and are told it is “part of the job.” You may be entitled to overtime pay.',
    law: 'Labor Code of the Philippines (Presidential Decree No. 442); Republic Act No. 11058 (Occupational Safety and Health Standards Law); Republic Act No. 7877 (Anti-Sexual Harassment Act). Minimum wage rates differ by region and are set by regional wage boards (check dole.gov.ph).',
    steps: ['Keep payslips, contracts, time records and messages.', 'Raise it in writing with HR or your employer.', 'Request a conciliation-mediation at DOLE if unresolved.', 'For illegal dismissal, a complaint can go to the National Labor Relations Commission (NLRC).'],
    help: ['Department of Labor and Employment (DOLE): dole.gov.ph', 'NLRC: nlrc.dole.gov.ph', 'DOLE hotline 1349 (verify)'],
    related: ['Employment contracts', 'Protection against harassment']
  },
  {
    category: 'Consumer Rights',
    title: 'Refunds, safety and protection from scams',
    summary: 'Rights to safe products, true information and a place to complain.',
    keywords: 'refund replacement scam online seller product warranty advertisement price complaint',
    what: 'The Consumer Act protects you against defective or unsafe products, misleading ads and unfair sales practices, and gives you the right to be informed and to be heard.',
    why: 'Knowing the rule helps you push back when a seller refuses a valid claim.',
    example: 'An item you bought online arrives broken and the seller ignores your messages. You can escalate to the proper agency.',
    law: 'Republic Act No. 7394 (Consumer Act of the Philippines). Source: dti.gov.ph.',
    steps: ['Save the receipt, listing, chats and photos.', 'Send a written demand to the seller.', 'File a complaint with DTI if unresolved.'],
    help: ['Department of Trade and Industry (DTI) Consumer Care: dti.gov.ph (hotline 1-384, verify)'],
    related: ['Digital identity', 'Protection against scams']
  },
  {
    category: 'Digital Rights',
    title: 'Data privacy and online safety',
    summary: 'Control over your personal information and protection from online abuse.',
    keywords: 'data privacy personal information online harassment cybercrime posted hacked',
    what: 'The Data Privacy Act gives you rights to be informed, to access and correct your data, and to object to or request deletion in certain cases. Online crimes such as hacking and cyber libel are covered by the Cybercrime Prevention Act.',
    why: 'Your personal data can be misused for fraud and harassment.',
    example: 'A company leaks your ID details. You may complain to the National Privacy Commission.',
    law: 'Republic Act No. 10173 (Data Privacy Act of 2012); Republic Act No. 10175 (Cybercrime Prevention Act of 2012).',
    steps: ['Take screenshots with dates and links.', 'Ask the company or poster to remove the data.', 'Report to the NPC or to cybercrime units.'],
    help: ['National Privacy Commission: privacy.gov.ph', 'PNP Anti-Cybercrime Group: pnp.gov.ph', 'NBI Cybercrime Division: nbi.gov.ph'],
    related: ['Right to privacy', 'Online harassment']
  },
  {
    category: 'Education Rights',
    title: 'Safe, fair and non-discriminatory schools',
    summary: 'Access to education and protection from bullying and discrimination.',
    keywords: 'student school bullying discrimination teacher safe',
    what: 'The Constitution recognizes the right to quality education for all. The Anti-Bullying Act requires elementary and secondary schools to adopt policies against bullying.',
    why: 'Students often don’t know they can report abuse or unfair treatment.',
    example: 'A classmate is repeatedly harassed in a group chat. The school has a duty to act under its anti-bullying policy.',
    law: '1987 Constitution, Article XIV; Republic Act No. 10627 (Anti-Bullying Act of 2013).',
    steps: ['Report to a teacher, guidance counselor or principal.', 'Keep copies of messages.', 'Escalate to the DepEd division office or CHED for colleges.'],
    help: ['Department of Education: deped.gov.ph', 'Commission on Higher Education: ched.gov.ph'],
    related: ['Children’s rights', 'Online harassment']
  },
  {
    category: 'Children’s Rights',
    title: 'Protection from abuse and exploitation',
    summary: 'Children have special protection from abuse, neglect and exploitation.',
    keywords: 'child children abuse minors exploitation family health identity',
    what: 'Republic Act 7610 provides special protection for children against abuse, exploitation and discrimination.',
    why: 'Children cannot always defend themselves, so adults must know how to act.',
    example: 'A neighbor suspects a child is being abused at home. Reporting can protect the child.',
    law: 'Republic Act No. 7610 (Special Protection of Children Against Abuse, Exploitation and Discrimination Act).',
    steps: ['Ensure the child’s immediate safety.', 'Report to the barangay VAWC/BCPC desk, social welfare office or police.', 'Do not confront the suspected abuser alone.'],
    help: ['DSWD: dswd.gov.ph', 'Council for the Welfare of Children: cwc.gov.ph', 'Child helpline 1383 (verify)'],
    related: ['Education rights', 'Human rights']
  },
  {
    category: 'Health Rights',
    title: 'Access to healthcare and proper medical treatment',
    summary: 'Everyone has the right to access healthcare services, medical assistance and essential health information.',
    keywords: 'health healthcare hospital medical doctor philhealth treatment medicine patient clinic sick',
    what: 'The Universal Health Care Act (Republic Act No. 11223) ensures that all Filipinos have access to quality and affordable healthcare services.',
    why: 'Everyone deserves proper medical attention regardless of their financial situation.',
    example: 'A person who cannot afford expensive hospital services can seek assistance through public healthcare facilities and available government health programs.',
    law: 'Republic Act No. 11223 (Universal Health Care Act).',
    steps: ['Know your healthcare benefits and available medical services.', 'Visit your local health center for medical assistance.', 'Report unfair treatment or denial of healthcare services.', 'Ask for assistance from PhilHealth when needed.'],
    help: ['Department of Health: doh.gov.ph', 'PhilHealth: philhealth.gov.ph', 'Local health centers and public hospitals.'],
    related: ['Children’s rights', 'Right to privacy']
  },
  {
    category: 'Environmental Rights',
    title: 'Clean air, safe surroundings and a healthy environment',
    summary: 'Everyone has the right to live in a clean, safe and healthy environment free from pollution and environmental harm.',
    keywords: 'environment pollution clean air water river waste garbage dumping factory ecology nature trees',
    what: 'The Philippine Constitution recognizes the right of people to a balanced and healthful ecology.',
    why: 'A clean and healthy environment protects people’s health, safety and quality of life, including the well-being of future generations.',
    example: 'Residents notice that a nearby factory is releasing harmful waste into a river. They can report the pollution to environmental authorities to help protect their community.',
    law: 'Article II, Section 16 of the 1987 Philippine Constitution recognizes the right to a balanced and healthful ecology.',
    steps: ['Dispose of waste properly and avoid littering.', 'Participate in community clean-up activities.', 'Report illegal dumping and environmental pollution.', 'Help protect trees, rivers and other natural resources.'],
    help: ['Department of Environment and Natural Resources: denr.gov.ph', 'Environmental Management Bureau: emb.gov.ph', 'Local government environment offices.'],
    related: ['Human rights', 'Health rights']
  }
];

/* Situations. "right" is the index of the matching guide in RIGHTS. */
const SITUATIONS = [
  { title: 'My employer is not paying my salary', right: 1, info: 'Possible rights: payment of wages, minimum wage. Steps: keep records, write to the employer, then seek DOLE assistance.' },
  { title: 'I experienced workplace harassment', right: 1, info: 'Possible rights: protection under the Anti-Sexual Harassment Act (RA 7877). Steps: document incidents, report to HR or the committee in your workplace, then DOLE or the courts if needed.' },
  { title: 'An online seller scammed me', right: 2, info: 'Possible rights: Consumer Act protections. Steps: keep proof of payment, report to the platform and DTI; for fraud, you may report to PNP or NBI cybercrime units.' },
  { title: 'Someone posted my private information online', right: 3, info: 'Possible rights: data privacy. Steps: screenshot, request removal, file a complaint with the National Privacy Commission.' },
  { title: 'I experienced discrimination', right: 0, info: 'Possible rights: equal protection under the Constitution. Steps: document it and report to the relevant office or to the CHR.' },
  { title: 'My rights as a student were violated', right: 4, info: 'Possible rights: safe school and anti-bullying policies. Steps: report to your school, then DepEd or CHED.' },
  {
    title: 'A business refused to refund my money',
    right: 2, // opens the Consumer Rights guide
    custom: {
      steps: [
        ['1. Gather your proof', 'Keep your receipts, order confirmations, screenshots of conversations, and other proof of your purchase.'],
        ['2. Understand your consumer rights', 'Consumers have rights under Philippine consumer protection laws, including protections concerning defective products and unfair business practices.']
      ],
      where: [
        { text: 'Department of Trade and Industry (DTI): ', url: 'https://www.dti.gov.ph' },
        { text: 'DTI Consumer Care for consumer complaints and assistance.' }
      ],
      more: 'Learn about your rights as a consumer'
    }
  },
  {
    title: 'Someone is spreading false information about me',
    right: 3, // opens the Digital Rights guide
    custom: {
      steps: [
        ['1. Understand what happened', 'Keep screenshots, messages, posts, and other evidence. Record when and where the false information was shared.'],
        ['2. Know your rights', 'You have the right to protect your reputation and seek remedies against harmful false statements. Depending on the circumstances, this may involve cyberlibel or other applicable laws.']
      ],
      where: [
        { text: 'Philippine National Police Anti-Cybercrime Group: ', url: 'https://acg.pnp.gov.ph' },
        { text: 'National Bureau of Investigation: ', url: 'https://nbi.gov.ph' }
      ],
      more: 'Learn how to protect yourself from online harassment and false accusations'
    }
  }
];

const TERMS = [
  ['Discrimination', 'Unfair treatment because of certain personal characteristics.'],
  ['Due process', 'The right to fair procedures before losing life, liberty or property.'],
  ['Liability', 'Legal responsibility for something.'],
  ['Compensation', 'Money or benefits given for a loss or work performed.'],
  ['Jurisdiction', 'The authority of a court or agency to handle a case.'],
  ['Complaint', 'A formal written statement asking an agency or court to act.'],
  ['Negligence', 'Failure to take proper care, resulting in harm or damage to another person.'],
  ['Testimony', 'A statement given by a person under oath in court about what they know or witnessed.']
];

/* Resources: name (acronym spelled out), short description, website */
const RESOURCES = [
  {
    name: 'Official Gazette',
    description: 'The Philippine government’s official journal. Publishes laws, executive orders and other public documents.',
    url: 'https://www.officialgazette.gov.ph'
  },
  {
    name: 'Lawphil (Philippine Laws Database)',
    description: 'A free online library of Philippine laws, Supreme Court decisions and legal documents.',
    url: 'https://lawphil.net'
  },
  {
    name: 'Department of Labor and Employment (DOLE)',
    description: 'Handles work-related concerns such as wages, overtime, workplace safety and employment complaints.',
    url: 'https://www.dole.gov.ph'
  },
  {
    name: 'Department of Trade and Industry (DTI)',
    description: 'Protects consumers and handles complaints about products, services and online sellers.',
    url: 'https://www.dti.gov.ph'
  },
  {
    name: 'National Privacy Commission (NPC)',
    description: 'Enforces the Data Privacy Act and takes complaints about misused or leaked personal data.',
    url: 'https://privacy.gov.ph'
  },
  {
    name: 'Commission on Human Rights (CHR)',
    description: 'Investigates human rights violations and works to protect and promote human rights.',
    url: 'https://chr.gov.ph'
  },
  {
    name: 'Public Attorney’s Office (PAO)',
    description: 'Gives free legal help to qualified people who cannot afford a lawyer.',
    url: 'https://pao.gov.ph'
  },
  {
    name: 'Department of Social Welfare and Development (DSWD)',
    description: 'Provides social welfare programs and protection for children, families and vulnerable groups.',
    url: 'https://www.dswd.gov.ph'
  }
];

/* ---------- 3. Navigation (mobile menu) ---------- */
const navToggle = $('#nav-toggle');
const navMenu = $('#nav-menu');

function setMenu(open) {
  navMenu.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('is-open')));
navMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Close the menu with the Escape key, by tapping outside it, or when the window grows to desktop size
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav')) setMenu(false);
});
window.matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

/* Active link: highlight the nav link of the section currently in view */
const navLinks = [...navMenu.querySelectorAll('a[href^="#"]')];
const navSections = navLinks.map((link) => document.querySelector(link.getAttribute('href')));
let clickLock = null; // set while a smooth scroll started by a click is running

function setActiveLink(activeLink) {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

// Unlock once scrolling has been quiet for 150ms, then re-check where we are
function lockUntilScrollEnds() {
  clearTimeout(clickLock);
  clickLock = setTimeout(() => { clickLock = null; updateActiveLink(); }, 150);
}

// The "reading line" sits just below the sticky header (a little past scroll-padding-top)
function updateActiveLink() {
  if (clickLock) return;
  const headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 68;
  const line = headerHeight + 20;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  let current = null; // stays null above #explore (hero area), which clears every link
  navSections.forEach((section, i) => {
    if (section && section.getBoundingClientRect().top <= line) current = navLinks[i];
  });
  if (atBottom) current = navLinks[navLinks.length - 1]; // a short last section can't reach the line
  setActiveLink(current);
}

// Any in-page link (menu, logo, hero buttons) sets the active link right away
// and holds it until the smooth scroll has finished
document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  setActiveLink(navLinks.find((link) => link.getAttribute('href') === href) || null);
  lockUntilScrollEnds();
});

// While locked, scrolling just extends the lock; otherwise update at most once per frame
let frameQueued = false;
window.addEventListener('scroll', () => {
  if (clickLock) { lockUntilScrollEnds(); return; }
  if (frameQueued) return;
  frameQueued = true;
  requestAnimationFrame(() => { frameQueued = false; updateActiveLink(); });
}, { passive: true });

window.addEventListener('resize', updateActiveLink);
window.addEventListener('load', updateActiveLink);
updateActiveLink();

/* ---------- 4. Modal ---------- */
const modal = $('#modal');
const modalBody = $('#modal-body');

function openModal(html) {
  modalBody.innerHTML = html;
  modal.classList.remove('is-closing');
  modal.showModal();
}

// Play the closing animation first, then close the dialog
function closeModal() {
  if (!modal.open || modal.classList.contains('is-closing')) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) { modal.close(); return; }
  modal.classList.add('is-closing');
  setTimeout(() => { modal.close(); modal.classList.remove('is-closing'); }, 200);
}

$('#modal-close').addEventListener('click', closeModal);
modal.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); }); // Escape key

// Turn a list of strings into an HTML list
function listHtml(items) {
  return '<ul>' + items.map((item) => `<li>${item}</li>`).join('') + '</ul>';
}

// Full 7-part guide for one right
function openGuide(index) {
  const r = RIGHTS[index];
  openModal(`
    <span class="tag">${r.category}</span>
    <h2 id="modal-title">${r.title}</h2>
    <h4>What is it?</h4><p>${r.what}</p>
    <h4>Why does it matter?</h4><p>${r.why}</p>
    <h4>Real-life example</h4><p>${r.example}</p>
    <h4>What does the law say?</h4><p>${r.law}</p>
    <h4>What can you do?</h4>${listHtml(r.steps)}
    <h4>Where can you get help?</h4>${listHtml(r.help)}
    <h4>Related rights</h4><p>${r.related.join(' | ')}</p>
    <p class="note">General information only. Verify sections and contacts on official sites.</p>`);
}

// Step-by-step help for one situation
function openSituation(index) {
  const s = SITUATIONS[index];
  const r = RIGHTS[s.right];

  // Situations with their own steps and clickable links
  if (s.custom) {
    const c = s.custom;
    const steps = c.steps.map(([heading, text]) => `<h4>${heading}</h4><p>${text}</p>`).join('');
    const where = c.where.map((w) => {
      const link = w.url ? `<a href="${w.url}" target="_blank" rel="noopener">${w.url}</a>` : '';
      return `<li>${w.text}${link}</li>`;
    }).join('');
    openModal(`
      <h2 id="modal-title">${s.title}</h2>
      ${steps}
      <h4>3. Where to go</h4><ul>${where}</ul>
      <p><button class="link-btn" type="button" data-guide="${s.right}">Explore more: ${c.more} ${ARROW_SVG}</button></p>
      <p class="note">Not personalized legal advice.</p>`);
    return;
  }

  openModal(`
    <h2 id="modal-title">${s.title}</h2>
    <h4>1. Understand what happened</h4><p>Write down dates, people, and proof.</p>
    <h4>2. Possible rights involved</h4><p>${s.info}</p>
    <h4>3. Where to go</h4>${listHtml(r.help)}
    <p><button class="link-btn" type="button" data-guide="${s.right}">Read the full guide: ${r.title} ${ARROW_SVG}</button></p>
    <p class="note">Not personalized legal advice.</p>`);
}

// Links inside the modal that open a full guide
modalBody.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-guide]');
  if (btn) openGuide(Number(btn.dataset.guide));
});

/* ---------- 5. Rights cards and search ---------- */
const searchInput = $('#search');
const categoryFilter = $('#category-filter');
const cardsBox = $('#rights-cards');

// Show only the guides that match the search words and chosen category
function renderRights() {
  const query = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  let shown = 0;

  cardsBox.innerHTML = '';
  RIGHTS.forEach((r, index) => {
    const text = (r.title + r.summary + r.keywords + r.category + r.what).toLowerCase();
    const matchesQuery = !query || query.split(/\s+/).some((word) => word.length > 2 && text.includes(word));
    const matchesCategory = !category || category === r.category;
    if (!matchesQuery || !matchesCategory) return;

    shown++;
    cardsBox.append(createEl('article', `
      <div class="card__head">
        <div class="card__icon">${emojiIcon(CATEGORIES[r.category])}</div>
        <span class="card__category">${r.category}</span>
      </div>
      <h3>${r.title}</h3>
      <p>${r.summary}</p>
      <button class="link-btn" type="button" data-guide="${index}">Explore More ${ARROW_SVG}</button>`, 'card'));
  });

  $('#no-results').hidden = shown > 0;
}

searchInput.addEventListener('input', renderRights);
categoryFilter.addEventListener('change', renderRights);
cardsBox.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-guide]');
  if (btn) openGuide(Number(btn.dataset.guide));
});

/* ---------- 6. Situations ---------- */
function renderSituations() {
  const box = $('#situations');
  SITUATIONS.forEach((s, index) => {
    box.append(createEl('article', `
      <h3>${s.title}</h3>
      <button class="link-btn" type="button" data-situation="${index}">What should I do? ${ARROW_SVG}</button>`, 'card'));
  });
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-situation]');
    if (btn) openSituation(Number(btn.dataset.situation));
  });
}

/* ---------- 7. Benefits, terms and resources ---------- */
function renderStaticCards() {
  BENEFITS.forEach(([title, text]) => $('#benefits').append(createEl('article', `<h3>${title}</h3><p>${text}</p>`, 'card')));
  TERMS.forEach(([term, meaning]) => $('#terms-list').append(createEl('article', `<h3>${term}</h3><p>${meaning}</p>`, 'card')));

  // Resource cards: "Explore more" is a normal link that opens the official website in a new tab
  RESOURCES.forEach(({ name, description, url }) => {
    $('#resources-list').append(createEl('article', `
      <h3>${name}</h3>
      <p>${description}</p>
      <a class="link-btn" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Explore more: ${name} (opens in a new tab)">
        Explore more ${ARROW_SVG}
      </a>`, 'card'));
  });
}

/* ---------- 8. Start-up ---------- */
Object.keys(CATEGORIES).forEach((name) => categoryFilter.append(new Option(name, name)));
renderStaticCards();
renderSituations();
renderRights();
