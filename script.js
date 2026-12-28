const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];

function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  theme.setAttribute('aria-label', somali ? (light ? 'Daar muuqaalka madow' : 'Daar muuqaalka iftiinka') : (light ? 'Switch to dark mode' : 'Switch to light mode'));
}
try {
  setTheme(localStorage.getItem('theme') === 'light');
} catch {} // Storage may be disabled in private browsing.
theme.onclick = () => {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  try {
    localStorage.setItem('theme', light ? 'light' : 'dark');
  } catch {}
};

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const gallery = document.querySelector('#projects');
function legacyProjects(){
  if (!gallery && location.hash === '#projects') location.replace('projects.html'+location.search);
}
legacyProjects();
window.addEventListener('hashchange',legacyProjects);
function highlightSection() {
  if (gallery) return;
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = bottom ? links.at(-1) : links.findLast(link =>
    link.hash && document.querySelector(link.hash)?.getBoundingClientRect().top <= 110
  );
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

const select = selector => document.querySelector(selector);
select('#year').textContent = new Date().getFullYear();
let feedbackTimer;
if (select('#copy')) select('#copy').onclick = async () => {
  clearTimeout(feedbackTimer);
  const address = select('.email').textContent.trim();
  try {
    await navigator.clipboard.writeText(address);
    select('#feedback').textContent = tr('Email address copied.');
    feedbackTimer = setTimeout(() => select('#feedback').textContent = '', 3000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(select('.email'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    select('#feedback').textContent = 'Email selected. Use your device’s Copy command.';
  }
};

document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) toggleMenu(false);
});

const topLink = select('.top');
function progress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  topLink.classList.toggle('visible', scrollY > 240);
  topLink.style.setProperty('--read', Math.min(100, 100 * scrollY / (max || 1)));
}
window.addEventListener('scroll', progress, {passive:true});
new ResizeObserver(progress).observe(document.body);
window.addEventListener('resize', progress);
progress();

if (gallery) initGallery();
else loadPortfolio();

function makeImage(project) {
  const image = new Image();
  image.alt = project.title;
  image.src = project.image;
  return image;
}
function initGallery(){
const prefix = select('#prefix');
function calculateSubnet() {
  const count = 2 ** (prefix.value - 24);
  const size = 256 / count;
  select('#cidr').textContent = '/' + prefix.value;
  select('.blocks').replaceChildren(...Array.from({length: count}, () => document.createElement('div')));
  if (somali) {
    select('#network').innerHTML = `<strong>${count} qaybood · qaybkiiba ${size-2} qalab</strong>
      <br>Maaskarada 255.255.255.${256-size}<br>Cinwaannada qaybta hore<br>192.168.1.1 – 192.168.1.${size-2}`;
    return;
  }
  select('#network').innerHTML = `
    <strong>${count} subnet${count === 1 ? '' : 's'} · ${size - 2} usable hosts each</strong>
    <br>Mask 255.255.255.${256 - size}
    <br>First usable range<br>192.168.1.1 – 192.168.1.${size - 2}`;
}
prefix.oninput = calculateSubnet;
calculateSubnet();

const permissions = select('#permissions');
for (const group of ['Owner', 'Group', 'Others']) {
  const row = permissions.insertRow();
  row.insertCell().textContent = tr(group);
  for (const right of ['Read', 'Write', 'Execute']) {
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.setAttribute('aria-label', group + ' ' + right);
    box.checked = right === 'Read' || (right === 'Write' && group === 'Owner');
    row.insertCell().append(box);
  }
}
function permissionCommand() {
  const mode = [...permissions.rows].map(row =>
    [...row.querySelectorAll('input')].reduce((value, box) => value * 2 + Number(box.checked), 0)
  ).join('');
  select('#command').textContent = 'chmod ' + mode + ' example.txt';
}
permissions.onchange = permissionCommand;
permissionCommand();

// Each pair contains successful and failed sign-ins for one day.
const sample = {
  admin: [[7,1],[6,0],[8,2],[6,1],[9,0],[2,0],[1,1]],
  guest: [[3,0],[4,2],[1,7],[4,1],[2,3],[3,0],[1,0]]
};
function displayReport() {
  const account = select('#account').value;
  const data = account === 'all' ? sample.admin.map(([ok,fail],i) =>
    [ok + sample.guest[i][0], fail + sample.guest[i][1]]) : sample[account];
  let successes = 0, failures = 0;
  select('#chart').innerHTML = data.map(([ok,fail],i) => {
    successes += ok;
    failures += fail;
    const day = (somali?['Isn','Tal','Arb','Kha','Jim','Sab','Axa']:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'])[i];
    return `<div class="day" role="img" aria-label="${day}, ${ok} successful, ${fail} failed">
      ${day}<div style="flex-grow:${ok}"></div><div style="flex-grow:${fail}"></div>
      <div style="flex-grow:${20-ok-fail}"></div>${ok} / ${fail}</div>`;
  }).join('');
  select('#totals').innerHTML = `<strong>${successes} ${tr('successful')}</strong> / <span>${failures} ${tr('failed')}</span>`;
}
select('#account').onchange = displayReport;
displayReport();

const categories = ['Windows Administration','Linux Administration','Networking','Cybersecurity','Other','Cloud','Virtualization','IT Support','System Administration'];
const symbols = [
  'M3 4h8v8H3zM15 4h8v8h-8zM3 16h8v8H3zM15 16h8v8h-8z',
  'M4 5l8 8-8 8M14 21h9',
  'M10 2h6v6h-6zM3 18h6v6H3zM17 18h6v6h-6zM13 8v5M6 18v-5h14v5',
  'M13 2l10 4v6q0 8-10 13Q3 20 3 12V6zM9 13l3 3 5-6',
  'M8 6l-6 7 6 7M18 6l6 7-6 7M15 3l-4 20',
  'M7 21a5 5 0 0 1-1-10 7 7 0 0 1 14-1 5.5 5.5 0 0 1 0 11Z',
  'M2 3h17v14H2zM7 17v6h17V9h-5',
  'M3 14V12a10 10 0 0 1 20 0v6q0 5-6 5h-4M3 12h5v7H3zM18 12h5v7h-5z',
  'M2 3h22v8H2zM2 15h22v8H2zM6 7h1M6 19h1M16 7h4M16 19h4'
];
const builtIn = [...document.querySelectorAll('.labs details')].map((item,i) => ({
  title:item.querySelector('summary').textContent,
  description:item.querySelector('p').textContent,
  category:categories[[0,2,1,3,4,2][i]], item
}));
const guides = sampleLabs.map(lab => {
  const [title,description,...steps] = lab[somali ? 'so' : 'en'];
  return {title,description,steps,category:lab.category,tools:lab.tools,plan:true};
});
const internshipLabs = [
  {
    title: somali ? 'Spanning Tree iyo EtherChannel' : 'Spanning Tree and EtherChannel',
    description: somali
      ? 'Waxaan LACP ku mideeyay laba xiriir oo u dhexeeya laba switch. Tijaabadii ugu dambaysay, dhammaan 8-dii ping ee labada jiho way guulaysteen.'
      : 'I bundled two links between Cisco switches using LACP. In the final VLAN 10 test, all four pings in each direction received replies.',
    details: somali
      ? 'Marka hore waxaan beddelay mudnaanta switch-yada si aan u doorto root bridge. Waxaan hubiyay in Rapid PVST+ uu xannibay waddada dheeraadka ah ka hor inta aanan labada xiriir isku darin.'
      : 'I set the bridge priorities to control which switch became the root. Before bundling the links, I verified that Rapid PVST+ blocked the alternate path to prevent a loop.'
  },
  {
    title: somali ? 'VLAN-yada iyo dekedaha access-ka' : 'VLANs and access ports',
    description: somali
      ? 'Waxaan kala saaray saddex waaxood, saxay dekedaha loo qoondeeyay, kuna xaqiijiyay VLAN kasta jadwalka MAC.'
      : 'I separated Staff, Finance and Guest traffic on one switch, corrected port assignments and verified all three mappings in the MAC table.',
    image: 'vlan.jpg', docs: 'vlan.pdf'
  },
  {
    title: somali ? 'Trunk-ka 802.1Q iyo VLAN 99' : '802.1Q trunking and native VLANs',
    description: somali
      ? 'Waxaan saxay kala duwanaanshaha native VLAN ee laba switch. Markii aan VLAN 30 dib u oggolaaday, lumista xirmooyinku waxay ka dhacday 100% ilaa 0%.'
      : 'I corrected a native VLAN mismatch between two switches. Restoring VLAN 30 to the trunk allowed list reduced packet loss from 100% to 0%.',
    image: 'trunk.jpg', docs: 'trunk.pdf'
  }
].map(lab => ({...lab, category:'Networking', tools:'TechBiz Academy · CCNA Networking Internship · Cisco Packet Tracer · Catalyst 2960'}));
const projects = [...internshipLabs,...portfolioProjects,...guides,...builtIn,...plans];

function showGuide(project, content) {
  const labels = somali
    ? ['Diyaarinta','Hawsha','Hubinta natiijada','Waxa la soo bandhigayo']
    : ['Set up','Run the lab','Verify the result','What to publish'];
  const outline = document.createElement('ol');
  outline.className = 'outline';
  const lines = ['# '+project.title, somali?'Tijaabo qorshaysan':'Planned lab',project.tools,project.description];
  project.steps.forEach((step,index)=>{
    const row=document.createElement('li');
    const heading=document.createElement('strong');
    heading.textContent=labels[index];
    row.append(heading,step);
    outline.append(row);
    lines.push('## '+labels[index],step);
  });
  lines.push(somali?'## Natiijooyinka aan helay':'## My results',
    somali?'| Tijaabo | Waxa aan filayey | Natiijo | Caddayn |':'| Test | Expected | Observed | Evidence |',
    '|---|---|---|---|\n| | | | |');
  const download=document.createElement('a');
  download.textContent=somali?'Soo dejiso hagaha (.md) ↓':'Download lab template (.md) ↓';
  download.href='data:text/markdown;charset=utf-8,'+encodeURIComponent(lines.join('\n\n').replace(' |\n\n|---',' |\n|---'));
  download.download=project.category.toLowerCase().replaceAll(' ','-')+'-lab.md';
  content.append(outline,download);
}
const dialog = select('dialog');
select('#close').onclick = () => dialog.close();
function openProject(project) {
  select('#projectTitle').textContent = project.title;
  select('#category').textContent = tr(project.category) + (project.plan ? (somali?' · Qorshe':' · Planned lab') : '');
  const content = select('#content');
  if (project.item) {
    content.replaceChildren(...[...project.item.children].slice(1));
    dialog.onclose = () => {
      project.item.append(...content.children);
      dialog.onclose = null;
    };
  } else {
    const description = document.createElement('p');
    description.textContent = project.description;
    content.replaceChildren(description);
    if(project.tools){
      const tech=document.createElement('b');
      tech.textContent=project.tools;
      content.prepend(tech);
    }
    if (project.details) {
      const details = document.createElement('p');
      details.textContent = project.details;
      content.append(details);
    }
    if(project.steps) showGuide(project,content);
    if (project.image) content.prepend(makeImage(project));
    if(project.docs){
      const docs=document.createElement('a');
      docs.href=project.docs;
      docs.textContent=internshipLabs.includes(project)
        ? (somali ? 'Akhri warbixinta (PDF) ↗' : 'Read lab report (PDF) ↗')
        : tr('Documentation ↗');
      docs.target='_blank';
      docs.rel='noopener';
      content.append(docs);
    }
    if (/^https?:\/\//i.test(project.url)) {
      const link = document.createElement('a');
      link.href = project.url;
      link.rel = 'noopener noreferrer';
      link.target = '_blank';
      link.textContent = tr('Open project ↗');
      content.append(link);
    }
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}
function renderCards(filter) {
  const cards = select('#cards');
  cards.replaceChildren();
  for (const project of projects) {
    if (filter !== 'All' && project.category !== filter) continue;
    const card = document.createElement('button');
    card.className = 'card';
    card.innerHTML = '<div class="cover"></div><small></small><strong></strong><p></p><span></span>';
    const cover = card.firstChild;
    if (project.image) cover.append(makeImage(project));
    else cover.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="'+symbols[categories.indexOf(project.category)]+'"/></svg>';
    card.querySelector('small').textContent = tr(project.category);
    card.querySelector('strong').textContent = project.title;
    card.querySelector('p').textContent = project.description;
    card.lastChild.textContent = tr(project.plan?'Planned lab →':project.item?.querySelector('.demo') ? 'Try demo →' : 'View project →');
    card.onclick = () => openProject(project);
    cards.append(card);
  }
}
for (const name of ['All',...categories.slice(-2),...categories.slice(0,-2)]) {
  const button = document.createElement('button');
  button.textContent = tr(name);
  button.dataset.filter=name;
  button.setAttribute('aria-pressed',name === 'All');
  button.onclick = () => {
    for (const other of select('#filters').children) other.setAttribute('aria-pressed',other === button);
    renderCards(name);
  };
  select('#filters').append(button);
}
renderCards('All');
loadPortfolio(items=>{
  projects.unshift(...items);
  renderCards(select('#filters [aria-pressed=true]').dataset.filter);
});
function estimate() {
  const fields = [...document.querySelectorAll('#storage input')];
  select('#capacity').textContent = fields.every(field => field.value && field.validity.valid)
    ? Math.ceil(fields[0].value * fields[1].value * 1.2).toLocaleString() + ' GB ' + tr('recommended')
    : somali ? 'Geli tiro u dhexaysa 1 iyo 100,000.' : 'Enter whole numbers from 1 to 100,000.';
}
select('#storage').oninput = estimate;
estimate();

function convertAddress() {
  const input = select('#ip');
  const octets = input.value.trim().split('.');
  const valid = octets.length === 4 && octets.every(part =>
    /^(0|[1-9][0-9]{0,2})$/.test(part) && Number(part) <= 255
  );
  input.setAttribute('aria-invalid', !valid);
  select('#bits').textContent = valid
    ? octets.map(part => part.padStart(3) + '  →  ' + Number(part).toString(2).padStart(8,'0')).join('\n')
    : somali ? 'Geli afar tiro oo u dhexeeya 0 iyo 255. Tusaale 192.168.1.10' : 'Use four numbers from 0 to 255 without leading zeros. Example: 192.168.1.10';
}
select('#ip').oninput = convertAddress;
convertAddress();

}

// Tilt the hero artwork without capturing touch gestures.
const artwork = select('.hero img');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function tiltHero(event) {
  if (!artwork || reducedMotion.matches) return;
  const bounds = artwork.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  const pointer = event.type === 'pointermove' && event.pointerType !== 'touch';
  const pitch = pointer ? (0.5 - event.clientY / innerHeight) * 16
    : (0.5 - (bounds.top + bounds.height / 2) / innerHeight) * 11;
  const yaw = pointer ? (event.clientX / innerWidth - 0.5) * 22 : 0;
  artwork.style.setProperty('--pitch', pitch + 'deg');
  artwork.style.setProperty('--yaw', yaw + 'deg');
}
window.addEventListener('pointermove', tiltHero, {passive:true});
window.addEventListener('scroll', tiltHero, {passive:true});
document.documentElement.addEventListener('pointerleave', tiltHero);

// Keep the native cursor and use one overlay for all pointer highlights.
function enablePointerEffects() {
  const allowed = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const halo = document.createElement('div');
  halo.className = 'pointer-halo';
  halo.setAttribute('aria-hidden','true');
  document.body.append(halo);
  let active, pending, frame;

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    halo.classList.remove('tracking');
    active?.classList.remove('lit');
    active = null;
  }
  function paint() {
    frame = 0;
    const {clientX:x, clientY:y, target} = pending;
    const card = target.closest('.card,.skills details');
    if (card !== active) {
      active?.classList.remove('lit');
      active = card;
    }
    if (card) {
      const rect = card.getBoundingClientRect();
      const px = (x - rect.left) / rect.width;
      const py = (y - rect.top) / rect.height;
      card.style.setProperty('--spot-x', px * 100 + '%');
      card.style.setProperty('--spot-y', py * 100 + '%');
      card.style.setProperty('--tilt-x', (0.5 - py) * 6 + 'deg');
      card.style.setProperty('--tilt-y', (px - 0.5) * 7 + 'deg');
      card.classList.add('lit');
    }
    halo.style.transform = `translate3d(${x-16}px,${y-16}px,0)`;
    halo.classList.toggle('interactive', !!target.closest('a,button,summary'));
    halo.classList.add('tracking');
  }
  function eligible(event) {
    return allowed.matches && event.pointerType === 'mouse' &&
      !event.target.closest('input,textarea,select,dialog,[contenteditable]');
  }
  document.addEventListener('pointermove', event => {
    if (!eligible(event) || event.buttons) return reset();
    pending = event;
    if (!frame) frame = requestAnimationFrame(paint);
  }, {passive:true});
  document.addEventListener('pointerdown', event => {
    reset();
    if (!eligible(event) || event.button !== 0) return;
    const wave = document.createElement('div');
    wave.className = 'click-wave';
    wave.setAttribute('aria-hidden','true');
    wave.style.left = event.clientX - 9 + 'px';
    wave.style.top = event.clientY - 9 + 'px';
    document.body.append(wave);
    wave.animate([{transform:'scale(.5)',opacity:.85},{transform:'scale(3)',opacity:0}],
      {duration:430,easing:'ease-out'}).onfinish = () => wave.remove();
  });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('scroll', reset, {passive:true});
  allowed.addEventListener('change', reset);
}
enablePointerEffects();
