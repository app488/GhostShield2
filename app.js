const $=id=>document.getElementById(id);
const KEY="ghostshield2:";
const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(KEY+k))??fallback}catch{return fallback}};
const write=(k,v)=>localStorage.setItem(KEY+k,JSON.stringify(v));
const checks=[
"Ativei autenticação em dois fatores no e-mail principal.",
"Uso senhas diferentes nas contas importantes.",
"Revisei sessões e dispositivos conectados.",
"Limitei quem pode encontrar meu perfil pelo número.",
"Deixei privadas as informações pessoais dos meus perfis.",
"Removi escola, localização e rotina de biografias públicas.",
"Revisei permissões de aplicativos e localização.",
"Ativei proteções disponíveis na conta da operadora.",
"Revisei quem pode ver minhas publicações e stories.",
"Tenho um método seguro de recuperação das minhas contas.",
"Ativei 2FA ou passkeys nas contas mais importantes.",
"Revisei mensagens diretas, menções e marcações nas redes.",
"Desativei localização da câmera quando não preciso dela.",
"Ativei bloqueio de tela e ocultação de notificações sensíveis.",
"Não reutilizo o mesmo nome de usuário em todos os serviços.",
"Sei como denunciar e pedir ajuda se houver ameaça."
];
function renderChecks(){const state=read("checks",[]),box=$("checklist");box.replaceChildren();checks.forEach((label,i)=>{const row=document.createElement("label");row.className="checkrow";const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!state[i];cb.addEventListener("change",()=>{state[i]=cb.checked;write("checks",state);refresh()});const text=document.createElement("span");text.textContent=label;row.append(cb,text);box.append(row)})}
function refresh(){const state=read("checks",[]),done=state.filter(Boolean).length,pct=Math.round(done/checks.length*100);$("progressNum").textContent=pct+"%";$("progressBar").style.width=pct+"%";$("incidentNum").textContent=read("incidents",[]).length}
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===id));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$("generateFake").addEventListener("click",()=>{const id=String(Math.floor(1000+Math.random()*9000));$("fakeOutput").textContent=`NOME: Pessoa de Teste ${id}\nE-MAIL: usuario${id}@example.test\nTELEFONE: [PLACEHOLDER — NÃO UTILIZAR]\nENDEREÇO: [PLACEHOLDER — NÃO UTILIZAR]\nIDENTIFICADOR: GHOST-${id}\n\nDados fictícios para testes locais. Não representam uma pessoa real.`});
$("copyFake").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("fakeOutput").textContent);$("copyFake").textContent="Copiado";setTimeout(()=>$("copyFake").textContent="Copiar",1200)}catch{alert("Cópia indisponível. Selecione o texto e copie manualmente.")}});
$("analyzeUrl").addEventListener("click",()=>{const raw=$("urlInput").value.trim(),out=$("urlResult");out.style.display="block";out.className="notice";let u;try{u=new URL(raw)}catch{out.textContent="Endereço inválido ou incompleto. Confira o texto antes de abrir.";out.classList.add("warn");return}
const flags=[];if(u.protocol!=="https:")flags.push("O endereço não usa HTTPS.");if(u.username||u.password)flags.push("O endereço contém credenciais embutidas.");if(u.hostname.startsWith("xn--")||u.hostname.includes(".xn--"))flags.push("O domínio usa caracteres internacionalizados; confira se não imita outro site.");if(/\\d{1,3}(\\.\\d{1,3}){3}/.test(u.hostname))flags.push("O endereço usa um IP em vez de um domínio comum.");if(u.hostname.split(".").length>5)flags.push("O domínio possui muitos subdomínios.");if(u.hostname.length>60)flags.push("O nome do domínio é incomumente longo.");
if(flags.length){out.classList.add("warn");out.textContent="Pontos para conferir:\\n• "+flags.join("\\n• ")}else{out.textContent="Nenhum sinal simples desta lista foi encontrado. Isso NÃO garante que o link seja seguro."}
});
$("clearUrl").addEventListener("click",()=>{$("urlInput").value="";$("urlResult").style.display="none"});
function renderIncidents(){const list=$("incidentList");list.replaceChildren();read("incidents",[]).slice().reverse().forEach(item=>{const div=document.createElement("div");div.className="item";const title=document.createElement("strong");title.textContent=item.kind+" · "+item.date;const desc=document.createElement("p");desc.textContent=item.description;div.append(title,desc);list.append(div)});refresh()}
$("saveIncident").addEventListener("click",()=>{const description=$("description").value.trim();if(!description){alert("Escreva uma descrição breve.");return}const arr=read("incidents",[]);arr.push({kind:$("kind").value,description,date:new Date().toLocaleString("pt-BR")});write("incidents",arr);$("description").value="";renderIncidents()});
$("exportIncidents").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(read("incidents",[]),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="ghostshield-registros.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$("clearIncidents").addEventListener("click",()=>{if(confirm("Apagar todos os registros de ocorrências?")){write("incidents",[]);renderIncidents()}});
$("eraseAll").addEventListener("click",()=>{if(confirm("Isso apagará checklist e registros deste navegador. Continuar?")){Object.keys(localStorage).filter(k=>k.startsWith(KEY)).forEach(k=>localStorage.removeItem(k));renderChecks();renderIncidents();showPage("home")}});
renderChecks();renderIncidents();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
