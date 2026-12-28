const somali = new URLSearchParams(location.search).get('lang')==='so';
const dictionary = {
  'I verified that Rapid PVST+ blocked a redundant path, then used LACP to combine both links into one EtherChannel.':'Waxaan xaqiijiyay in Rapid PVST+ uu xannibay waddada dheeraadka ah. Kadib waxaan LACP ku mideeyay labada xiriir si ay u noqdaan hal EtherChannel.',
  'Experience':'Waayo-aragnimo','03 / Fieldwork':'03 / Shaqo','December 2026':'Diseembar 2026',
  'View all projects →':'Eeg dhammaan mashaariicda →',
  'I separated staff, finance and guest traffic on three VLANs in Cisco Packet Tracer and verified each port assignment.':'Waxaan Cisco Packet Tracer ku kala saaray shabakadaha shaqaalaha, maaliyadda iyo martida. Waxaan hubiyay in deked kasta ay ku jirto VLAN-kii loogu talagalay.',
  'I fixed a trunk configuration between two switches. Restoring VLAN 30 reduced packet loss from 100% to 0% in the lab.':'Waxaan saxay isku xirka laba switch. Markii aan dib u oggolaaday VLAN 30, lumista xirmooyinku waxay ka dhacday 100% ilaa 0% tijaabada dhexdeeda.',
  'CCNA Networking Internship':'Tababarka shaqo ee shabakadaha CCNA',
  'I used Cisco Packet Tracer to build and troubleshoot switched networks. The first two reports include topology diagrams, switch commands and ping results.':'Waxaan Cisco Packet Tracer ku dhisay shabakado, kuna xalliyay ciladaha switch-yada. Labada warbixin waxay ka kooban yihiin jaantusyo, amarro iyo natiijooyinka ping-ga.',
  'CCNA coursework':'Koorsada CCNA','System Administration':'Maamulka nidaamyada','IT Support':'Taageerada IT-ga',
  'Home':'Bilow','About':'Aniga','Skills':'Xirfado','Projects':'Mashaariic','Contact':'Xiriir',
  'Skip to content':'U gudub nuxurka','Open to opportunities':'Waxaan diyaar u ahay fursado shaqo',
  'Hi, I’m':'Salaan, waxaan ahay','Computer Science Graduate':'Ka qalinjabiyey Cilmiga Kombiyuutarka',
  'I’m interested in IT support, Windows and Linux administration, networking and cybersecurity. I enjoy finding out why a system stopped working and helping people get back to work.':'Waxaan xiiseeyaa taageerada IT-ga, maamulka Windows iyo Linux, shabakadaha iyo amniga internetka. Waxaan jeclahay inaan ogaado sababta cilad u dhacday oo aan dadka ka caawiyo inay shaqadooda dib u bilaabaan.',
  'View Projects':'Mashaariicda','Get in Touch':'Ila soo xiriir','Download CV':'Soo dejiso CV-ga',
  '01 / Introduction':'01 / Hordhac','About Me':'Ku saabsan aniga',
  'Education & Training ↓':'Waxbarasho iyo tababbarro ↓',
  'I’m Abdiwahab Yousuf Mursal, a Computer Science graduate curious about what happens behind the scenes when one computer talks to another.':'Waxaan ahay Abdiwahab Yousuf Mursal. Waxaan ka qalinjabiyey cilmiga kombiyuutarka, waxaana xiiseeyaa sida kombiyuutarradu xogta isu dhaafsadaan.',
  'My interests meet in Linux administration. Setting up a service means understanding how traffic reaches it, which users can access it, and where to look when a connection fails.':'Maamulka Linux wuxuu isku xiraa waxyaabaha aan xiiseeyo. Marka aan adeeg diyaarinayo, waxaan eegaa sida xogtu ku gaarto, cidda loo oggol yahay iyo halka laga baaro ciladaha xiriirka.',
  '02 / Focus areas':'02 / Meelaha aan xiiseeyo','Technical Skills':'Xirfadaha farsamada',
  'Networking':'Shabakadaha','Cybersecurity':'Amniga internetka','Linux Administration':'Maamulka Linux',
  'Windows Administration':'Maamulka Windows','Containers':'Weelasha Docker','Cloud & Virtualization':'Cloud iyo nidaamyada dalwaddii',
  'TCP/IP, subnetting, routing, DNS and DHCP':'TCP/IP, qaybinta shabakadaha, hagidda xogta, DNS iyo DHCP',
  'Bash, file permissions, user management and systemd':'Bash, rukhsadaha faylasha, maamulka isticmaalayaasha iyo systemd',
  'Access control, firewall rules, system updates and log analysis':'Xakamaynta gelitaanka, xeerarka firewall-ka, cusboonaysiinta iyo falanqaynta diiwaannada',
  'Learning goals include Active Directory, Group Policy and storage planning.':'Waxaan doonayaa inaan barto Active Directory, Group Policy iyo qorshaynta kaydka.',
  'Learning goals include Docker images, volumes and container networking.':'Waxaan doonayaa inaan barto Docker images, volumes iyo xiriirka containers-ka.',
  'Learning goals include Azure virtual networks and VMware labs.':'Waxaan doonayaa inaan barto shabakadaha Azure iyo tijaabooyinka VMware.',
  '03 / Portfolio':'03 / Shaqooyinkayga','All':'Dhammaan','Other':'Kale','Virtualization':'Nidaamyada dalwaddii',
  'Try demo →':'Tijaabi →','View project →':'Eeg mashruuca →','Planned lab →':'Tijaabo qorshaysan →',
  'Documentation ↗':'Faahfaahin ↗','Open project ↗':'Fur mashruuca ↗',
  '04 / Background':'04 / Taariikhda waxbarashada','Education & Training':'Waxbarasho iyo tababbarro',
  'Education':'Waxbarasho','Computer Science':'Cilmiga kombiyuutarka','Graduate':'Waan ka qalinjabiyey',
  '05 / Contact':'05 / Xiriir','Have a project, a question, or a job opportunity? I’d love to hear from you.':'Ma haysaa mashruuc, su’aal ama fursad shaqo? Fariin ii soo dir.',
  'Copy email':'Nuqul ka qaado','Email address copied.':'Cinwaanka waa la koobiyeeyey.',
  'Name':'Magaca','Email':'Iimaylka','Subject':'Mawduuca','Message':'Fariinta','Send message ↗':'Dir fariinta ↗',
  'Windows Storage Planner':'Qorsheeyaha kaydka Windows','Users':'Isticmaalayaal','GB per user':'GB qofkiiba','recommended':'ayaa lagu talinayaa',
  'Estimate how much storage a Windows file server needs for user folders, including 20% extra space for growth.':'Qiyaas kaydka loo baahan yahay adigoo ku daraya 20% boos dheeraad ah.',
  'IPv4 Subnet Calculator':'Xisaabiyaha shabakadaha IPv4','Prefix length':'Dhererka horgalaha',
  'Split a private /24 network into equal subnets. Move the slider to see how many devices fit in each one.':'Shabakad /24 ah u kala qaybi qaybo siman. Dhaqaaji tilmaamaha si aad u aragto inta qalab ee qayb kasta geli karta.',
  'Linux Permission Builder':'Dejinta rukhsadaha Linux','Access':'Gelitaan','Read':'Akhris','Write':'Qorid','Execute':'Fulin','Owner':'Milkiile','Group':'Koox','Others':'Kale',
  'Choose who can read, write or execute a file and see the equivalent Linux command.':'Dooro cidda akhrin karta, qori karta ama fulin karta faylka si aad u aragto amarka Linux.',
  'Login Activity Report':'Warbixinta gelitaanka','Account':'Akoon','All accounts':'Dhammaan akoonnada','successful':'guulaystay','failed':'fashilmay',
  'Compare successful and failed sign-ins across a week of simulated authentication logs.':'Isbarbar dhig gelitaannada guulaystay iyo kuwa fashilmay adigoo adeegsanaya xog tusaale ah oo toddobaad ah.',
  'Personal Portfolio':'Bogga shaqooyinkayga','IPv4 to Binary Converter':'Beddelaha IPv4 iyo binary','IPv4 address':'Cinwaanka IPv4',
  'Enter an IPv4 address to see how each decimal number maps to eight binary digits.':'Geli cinwaan IPv4 si aad u aragto sida tiro kasta loogu beddelo siddeed god oo binary ah.',
  'This responsive website uses HTML, CSS and JavaScript. It includes theme preferences, keyboard navigation, interactive tools and a local project editor.':'Boggan wuxuu adeegsadaa HTML, CSS iyo JavaScript. Waxa ku jira laba muuqaal, qalab tijaabo ah iyo bog maamul.'
};
const tr = text=>somali ? dictionary[text] || text : text;
const langButton=document.querySelector('#lang');
if(somali){
  for(const a of document.querySelectorAll('a[href^="index.html"],a[href^="projects.html"]')) a.search='?lang=so';
  document.documentElement.lang='so';
  document.title=document.querySelector('#projects')?'Mashaariic | Abdiwahab Yousuf Mursal':'Abdiwahab Yousuf Mursal | Cilmiga Kombiyuutarka';
  langButton.textContent='EN';
  langButton.setAttribute('aria-label','English');
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode;
    const value=node.data.trim();
    if(value && dictionary[value]) node.data=node.data.replace(value,tr(value));
  }
  document.querySelector('footer div').lastChild.textContent=' Abdiwahab Yousuf Mursal. Xuquuqda oo dhan way dhowran tahay.';
}
langButton.onclick=()=>{
  const url=new URL(location);
  if(somali) url.searchParams.delete('lang');
  else url.searchParams.set('lang','so');
  location.assign(url);
};
const focusAreas=['IT Support','Windows Administration','Linux Administration','Networking','Cybersecurity'].map(tr);
const role=document.querySelector('#role');
let current=0;
function typeArea(){
  const title=focusAreas[current++%focusAreas.length];
  role.textContent=title;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  role.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],
    {duration:950,easing:'steps('+title.length+')'});
  setTimeout(typeArea,3800);
}
if(role) typeArea();

const plans=[
  ['Active Directory & Group Policy','Windows Administration','Windows Server · AD DS','Plan an isolated domain with test users and verify that a group policy applies to the intended accounts.','Dhis domain tijaabo ah oo hubi in Group Policy ay gaarto akoonnada loogu talagalay.'],
  ['Ubuntu Server','Linux Administration','Ubuntu · systemd','Host a static site and document startup checks, file permissions and service logs.','Martigeli bog, hubi bilowga adeegga, rukhsadaha iyo diiwaannada.'],
  ['VLAN & Inter-VLAN Routing','Networking','Cisco Packet Tracer','Model two departments on separate VLANs and document which connections should work.','Laba waaxood u samee VLAN-yo kala duwan oo qor xiriirrada loo oggol yahay.'],
  ['Wazuh SIEM','Cybersecurity','Wazuh · Linux','Collect sample authentication events from a lab VM and review them in a dashboard.','Soo ururi dhacdooyinka gelitaanka ee kombiyuutar tijaabo ah kuna eeg dashboard-ka.'],
  ['Azure Virtual Network','Cloud','Azure · VNet','Diagram a virtual network with separate application and data subnets.','Sawir shabakad u kala qaybsan adeegyada iyo xogta.'],
  ['VMware Home Lab','Virtualization','VMware · Ubuntu','Create a virtual machine, record a snapshot and verify that a test file can be restored.','Dhis kombiyuutar dalwad ah oo tijaabi soo celinta fayl kaydsan.']
].map(([title,category,tools,en,so])=>({title,category,tools,description:somali?so:en,plan:true}));

async function loadPortfolio(showProjects){
  if(!window.publicPortfolio && location.protocol==='file:') return;
  try {
    const {items,profile}=window.publicPortfolio || await fetch('/api/site').then(response=>response.json());
    if(showProjects) return showProjects(items.filter(item=>item.kind==='project'));
    for(const name of ['linkedin','github']) {
      const link=document.getElementById(name);
      link.hidden=!profile[name];
      if(profile[name]) link.href=profile[name];
    }
    select('#school').textContent=[profile.school,profile.year].filter(Boolean).join(' · ') || tr('Graduate');
    for(const item of items.filter(item=>item.kind==='certificate')){
      const article=document.createElement('article');
      const title=document.createElement('h3');
      title.textContent=item.title;
      const issuer=document.createElement('small');
      issuer.textContent=item.tools || (somali?'Shahaado':'Certificate');
      const summary=document.createElement('p');
      summary.textContent=item.description;
      article.append(issuer,title,summary);
      if(item.image) article.append(makeImage(item));
      if(item.url){
        const link=document.createElement('a');
        link.href=item.url;
        link.textContent=somali?'Eeg shahaadada ↗':'View credential ↗';
        article.append(link);
      }
      select('#timeline').append(article);
    }
  } catch { console.warn('Portfolio database unavailable.'); }
}
const contactForm=document.querySelector('#contactForm');
if(contactForm) contactForm.onsubmit=async event=>{
  event.preventDefault();
  const sent=document.querySelector('#sent');
  const submit=contactForm.querySelector('button');
  submit.disabled=true;
  sent.textContent=somali?'Waa la dirayaa…':'Sending…';
  try{
    const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json','X-Portfolio':'1'},body:JSON.stringify(Object.fromEntries(new FormData(contactForm)))});
    if(!response.ok) throw Error();
    const {forwarded}=await response.json();
    sent.textContent=forwarded?(somali?'Fariinta waa la diray.':'Message sent.'):(somali?'Fariinta waxaa lagu kaydiyey sanduuqa website-ka.':'Message saved in the portfolio inbox.');
    contactForm.reset();
  } catch { sent.textContent=somali?'Diristu ma guulaysan. Adeegso iimaylka kore.':'Could not send. Please use the email address above.'; }
  finally{submit.disabled=false}
};
