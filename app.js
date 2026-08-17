const app = document.getElementById("app");
const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("backdrop");
const toast = document.getElementById("toast");
const installBtn = document.getElementById("installBtn");

const data = {
  wifi: {name:"Casapula18", password:"*Casavacanzapula18*"},
  keybox:"1810",
  checkout:"10:00",
  phone:"+39 000 000 0000",
  mapsQuery:"Alba di Pula, Pula, Cagliari, Sardegna"
};

const sections = {
  "Ingresso e chiavi": "ingresso",
  "Wi-Fi": "wifi",
  "Aria condizionata": "clima",
  "Elettricità e salvavita": "elettricita",
  "Piano cottura": "cucina",
  "Macchina Nespresso": "nespresso",
  "Lavastoviglie": "lavastoviglie",
  "Ferro da stiro": "ferro",
  "Acqua calda": "acqua",
  "Asciugacapelli": "phon",
  "Check-out": "checkout",
  "Regole della casa": "regole"
};

function copyText(text){
  navigator.clipboard?.writeText(text).then(()=>showToast("Copiato negli appunti"));
}
function showToast(msg){
  toast.textContent=msg; toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}
function openMenu(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");backdrop.hidden=false}
function closeMenu(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");backdrop.hidden=true}
document.getElementById("menuBtn").onclick=openMenu;
document.getElementById("closeMenu").onclick=closeMenu;
backdrop.onclick=closeMenu;

function go(route){ location.hash=route; closeMenu(); window.scrollTo({top:0,behavior:"smooth"}); }

function card(icon,title,desc,route){
  return `<button class="card-btn" onclick="go('${route}')"><span class="card-icon">${icon}</span><span class="card-title">${title}</span><span class="card-desc">${desc}</span></button>`;
}
function listItem(icon,title,route){
  return `<button class="list-card" onclick="go('${route}')"><span class="card-icon">${icon}</span><span><span class="card-title">${title}</span></span><span class="chevron">›</span></button>`;
}
function detail(title,html){
  return `<button class="secondary" onclick="go('casa')">‹ Torna a Casa</button><div class="detail" style="margin-top:12px"><h2>${title}</h2>${html}</div>`;
}

function home(){
  app.innerHTML=`
    <section class="hero">
      <div class="eyebrow">Benvenuti</div>
      <h1>Alba di Pula</h1>
      <p>Tutto ciò che ti serve per vivere al meglio il tuo soggiorno a Pula.</p>
    </section>
    <section class="welcome">
      <h2>Benvenuti ad Alba di Pula</h2>
      <p>Abbiamo preparato questa guida per rendere il vostro soggiorno semplice, piacevole e confortevole.</p>
    </section>
    <div class="grid">
      ${card("🔑","Ingresso e chiavi","Come entrare e chiudere casa","ingresso")}
      ${card("🛜","Wi-Fi","Rete e password","wifi")}
      ${card("❄️","Aria condizionata","Istruzioni e risparmio energetico","clima")}
      ${card("🍳","Cucina","Piano cottura e consigli","cucina")}
      ${card("⚡","Elettricità","Salvavita e sovraccarico","elettricita")}
      ${card("🕙","Check-out","Entro le ore 10:00","checkout")}
      ${card("🚭","Regole della casa","Le informazioni importanti","regole")}
      ${card("🌴","Scopri Pula","Spiagge, ristoranti e servizi","pula")}
    </div>
    <div class="section-title">Hai bisogno di aiuto?</div>
    <div class="contact-card">
      <h2>Contatta Mauro</h2>
      <p>Per qualsiasi necessità durante il soggiorno puoi contattare il tuo host.</p>
      <div class="action-row"><a class="primary" href="tel:${data.phone}">☎ Chiama Mauro</a><button class="secondary" onclick="go('contatti')">Altri contatti</button></div>
    </div>`;
}

function casa(){
  app.innerHTML=`
    <div class="section-title" style="margin-top:0">Casa</div>
    <p class="section-sub">Trova rapidamente le istruzioni per utilizzare appartamento ed elettrodomestici.</p>
    <div class="list">
      ${listItem("🔑","Ingresso e chiavi","ingresso")}
      ${listItem("🛜","Wi-Fi","wifi")}
      ${listItem("❄️","Aria condizionata","clima")}
      ${listItem("⚡","Elettricità e salvavita","elettricita")}
      ${listItem("🍳","Piano cottura a induzione","cucina")}
      ${listItem("☕","Macchina caffè Nespresso","nespresso")}
      ${listItem("🍽️","Lavastoviglie","lavastoviglie")}
      ${listItem("👕","Ferro da stiro","ferro")}
      ${listItem("🚿","Acqua calda","acqua")}
      ${listItem("💨","Asciugacapelli","phon")}
    </div>`;
}

function page(route){
 switch(route){
  case "ingresso": return detail("Ingresso e chiavi",`
    <div class="info blue"><strong>Citofono esterno:</strong> MAURO</div>
    <h3>Porta d'ingresso</h3>
    <ol><li>Inserire la chiave più grande orizzontalmente.</li><li>1 giro a sinistra per aprire.</li><li>1 giro a destra per chiudere.</li></ol>
    <div class="info warn"><strong>Ricorda:</strong> quando esci, assicurati sempre di chiudere a chiave il portoncino.</div>`);
  case "wifi": return detail("Wi-Fi",`
    <div class="info blue"><strong>Rete</strong><br>${data.wifi.name}</div>
    <div class="info sand"><strong>Password</strong><div class="big-code" style="font-size:19px;letter-spacing:1px">${data.wifi.password}</div><button class="secondary" onclick="copyText('${data.wifi.password}')">Copia password</button></div>`);
  case "clima": return detail("Aria condizionata",`
    <p>Può essere gestita autonomamente per ciascuna camera.</p>
    <div class="info warn"><strong>Per favore:</strong> spegni i condizionatori quando non sei in casa.</div>`);
  case "elettricita": return detail("Elettricità e salvavita",`
    <div class="info warn"><strong>Attenzione al sovraccarico.</strong> Microonde, phon, lavatrice, lavastoviglie e piano cottura a induzione usati contemporaneamente possono far scattare il salvavita.</div>
    <h3>Cosa fare se salta la corrente</h3>
    <ol><li>Spegni uno degli elettrodomestici.</li><li>Sollevare il salvavita all'ingresso.</li></ol>
    <div class="info blue"><strong>Quadro interruttori:</strong> accanto alla porta d'ingresso.</div>
    <p>Il contatore dell'energia elettrica si trova al piano strada. La chiave universale quadrata è nel mobile sotto la TV.</p>`);
  case "cucina": return detail("Piano cottura a induzione",`
    <ol><li>Premere <strong>ON</strong>, appoggiando necessariamente una pentola.</li><li>Regolare la potenza da 1 a 9.</li></ol>
    <div class="info warn"><strong>Attenzione alla cottura in padella!</strong><br>Regolare la potenza media 5–6.</div>`);
  case "nespresso": return detail("Macchina caffè Nespresso",`
    <p>Dopo 6 caffè è necessario svuotare il contenitore porta-capsule.</p>
    <div class="info blue">A volte la capsula usata rimane incastrata: rimuoverla a mano.</div>`);
  case "lavastoviglie": return detail("Lavastoviglie",`
    <p>Prima di inserire i piatti, ripuliscili con i tovaglioli.</p>
    <h3>Al check-out</h3>
    <ol><li>Inserire il detersivo nell'apposito contenitore.</li><li>Impostare il programma <strong>ECO</strong>.</li><li>Chiudere lo sportello: partirà subito dopo.</li></ol>`);
  case "ferro": return detail("Ferro da stiro",`<p>Si trova nel mobile bianco sopra la lavatrice.</p>`);
  case "acqua": return detail("Acqua calda",`
    <p>L'appartamento è dotato di impianto solare termico sul tetto. Può capitare che l'acqua tardi ad uscire dal rubinetto ben calda.</p>
    <ol><li>Spostare la manopola del miscelatore a sinistra.</li><li>Una volta tiepida, regolare a piacimento con acqua fredda.</li></ol>
    <div class="info danger"><strong>ATTENZIONE A NON SCOTTARSI.</strong></div>`);
  case "phon": return detail("Asciugacapelli",`<p>Si trova nel primo cassetto del lavabo.</p>`);
  case "checkout": return detail("Check-out",`
    <div class="info success"><strong>ENTRO LE ORE ${data.checkout}</strong></div>
    <ol><li>Chiudere a chiave il portoncino.</li><li>Riporre le chiavi nella Keybox accanto alla porta.</li><li>Utilizzare la combinazione indicata di seguito.</li><li>Richiudere la Keybox e modificare il codice.</li></ol>
    <div class="big-code">${data.keybox}</div>
    <div class="info blue">Grazie di cuore per aver scelto Alba di Pula!</div>`);
  case "regole": return detail("Regole della casa",`
    <div class="info danger"><strong>🚭 Vietato fumare</strong><br>Si ricorda che in questo alloggio è vietato fumare.</div>
    <div class="info warn">Si raccomanda di spegnere i condizionatori quando non si è in casa.</div>
    <div class="info blue">Grazie per aver trattato l'appartamento con cura e rispetto.</div>`);
 }
}

function pula(){
  app.innerHTML=`
    <div class="section-title" style="margin-top:0">Scopri Pula</div>
    <p class="section-sub">Una guida locale che potremo personalizzare con i tuoi consigli preferiti.</p>
    <div class="pula-grid">
      <div class="pula-card"><div class="pula-image" style="background-image:url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80')"></div><div class="pula-body"><h3>🏖️ Spiagge</h3><p>Le tue spiagge preferite, con indicazioni e consigli.</p></div></div>
      <div class="pula-card"><div class="pula-image" style="background-image:url('https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80')"></div><div class="pula-body"><h3>🍝 Ristoranti</h3><p>Posti consigliati per pranzo, cena, pizza e pesce.</p></div></div>
      <div class="pula-card"><div class="pula-image" style="background-image:url('https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80')"></div><div class="pula-body"><h3>🏛️ Da visitare</h3><p>Luoghi, storia e attrazioni nei dintorni di Pula.</p></div></div>
      <div class="pula-card"><div class="pula-image" style="background-image:url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80')"></div><div class="pula-body"><h3>🚤 Escursioni</h3><p>Mare, natura e attività da consigliare agli ospiti.</p></div></div>
    </div>
    <div class="section-title">Servizi utili</div>
    <div class="grid">
      ${card("🛒","Supermercati","Spesa e necessità quotidiane","servizi")}
      ${card("💊","Farmacie","Farmacie e assistenza","servizi")}
      ${card("⛽","Benzinai","Rifornimento e viaggi","servizi")}
      ${card("☕","Bar e colazioni","Dove iniziare bene la giornata","servizi")}
    </div>
    <div class="action-row"><button class="primary" onclick="openMaps()">📍 Apri la mappa</button></div>`;
}

function servizi(){
  app.innerHTML=`
    <button class="secondary" onclick="go('pula')">‹ Torna a Scopri Pula</button>
    <div class="section-title">Servizi utili</div>
    <div class="list">
      ${listItem("🛒","Supermercati vicini","placeholder")}
      ${listItem("💊","Farmacie","placeholder")}
      ${listItem("⛽","Benzinai","placeholder")}
      ${listItem("☕","Bar e colazioni","placeholder")}
    </div>
    <div class="info sand">Questa sezione è pronta per essere personalizzata con nomi, foto, distanze e pulsanti “Come arrivare”.</div>`;
}

function contatti(){
  app.innerHTML=`
    <div class="contact-card">
      <h2>Contatta Mauro</h2>
      <p>Per qualsiasi necessità durante il soggiorno, sono a tua disposizione.</p>
      <div class="action-row">
        <a class="primary" href="tel:${data.phone}">☎ Chiama</a>
        <a class="primary" href="https://wa.me/${data.phone.replace(/\D/g,'')}">WhatsApp</a>
      </div>
    </div>
    <div class="section-title">Posizione</div>
    <div class="detail">
      <p><strong>Alba di Pula</strong><br>Pula, provincia di Cagliari, Sardegna</p>
      <button class="primary" onclick="openMaps()">📍 Apri la mappa</button>
    </div>
    <div class="section-title">Salva la guida</div>
    <div class="qr-box">
      <div class="qr-placeholder" aria-hidden="true"></div>
      <strong>QR code per aprire l'app</strong>
      <p class="section-sub">Quando l'app sarà pubblicata, qui inseriremo il QR code definitivo da stampare e mettere nell'appartamento.</p>
    </div>`;
}

function openMaps(){
  const url="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(data.mapsQuery);
  window.open(url,"_blank","noopener");
}

function placeholder(){
  app.innerHTML=`<button class="secondary" onclick="go('pula')">‹ Torna a Scopri Pula</button>
  <div class="detail" style="margin-top:12px"><h2>Sezione da personalizzare</h2><p>Qui inseriremo i consigli reali di Alba di Pula.</p></div>`;
}

function render(){
  const route=(location.hash||"#home").slice(1);
  if(route==="home") home();
  else if(route==="casa") casa();
  else if(route==="pula") pula();
  else if(route==="contatti") contatti();
  else if(route==="servizi" || route==="placeholder") placeholder();
  else app.innerHTML=page(route) || `<div class="detail"><h2>Pagina non trovata</h2><button class="primary" onclick="go('home')">Torna alla Home</button></div>`;
  document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.route===route));
}
window.addEventListener("hashchange",render);
render();

const navItems=[["home","🏡","Home"],["casa","🔑","Casa"],["pula","🌴","Scopri Pula"],["contatti","📞","Contatti"],["checkout","🕙","Check-out"],["regole","🚭","Regole"]];
document.getElementById("sideNav").innerHTML=navItems.map(([r,i,t])=>`<button onclick="go('${r}')">${i} &nbsp; ${t}</button>`).join("");

let deferredPrompt;
window.addEventListener("beforeinstallprompt",(e)=>{
  e.preventDefault(); deferredPrompt=e; installBtn.hidden=false;
});
installBtn.addEventListener("click",async()=>{
  if(!deferredPrompt)return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt=null; installBtn.hidden=true;
});
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js"));
