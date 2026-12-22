/* =====================================================================
   LÍNGUAS DO MAGAZINE — português, English, Deutsch, Español, Nederlands
   O site está escrito em português. Em inglês, alemão ou espanhol, cada frase é
   trocada pela tradução: primeiro do dicionário (i18n/en.json, de.json),
   depois da memória do telemóvel e, se faltar, o programa do Google
   traduz e guarda na folha (separador "Traducoes").
   Para não traduzir um elemento: translate="no".
   ===================================================================== */
(function(){
  const API=(window.CONFIG||{}).APPS_SCRIPT_URL||"";
  const LANGS=[["pt","PT","Português"],["en","EN","English"],["de","DE","Deutsch"],["es","ES","Español"],["nl","NL","Nederlands"]];
  const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
  const guess=()=>{ const l=(navigator.languages||[navigator.language||"pt"]).map(x=>String(x).slice(0,2).toLowerCase());
    for(const x of l){ if(x==="pt") return "pt"; if(x==="de") return "de"; if(x==="es") return "es"; if(x==="en") return "en"; } return l.length?"en":"pt"; };
  let lang=store.get("lang")||guess(); if(!LANGS.some(l=>l[0]===lang)) lang="pt";
  window.I18N_LANG=lang;

  const SKIP_TAGS=new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","CODE","SVG","PATH","TITLE"]);
  const ATTRS=["placeholder","aria-label","title","alt"];
  const UNIDADES=/\b(km\/h|km|cm|mm|kg|min|h|m|s|g|l|ml|N|NE|E|SE|S|SO|O|NO|V|VG)\b/g;
  const NAO=/^([\w.+-]+@[\w.-]+|https?:\/\/\S+|www\.\S+|null|undefined)$/i;
  const precisa=t=>{ const s=t.trim(); if(!s||s.length>1500||NAO.test(s)) return false; return /\p{L}{2,}/u.test(s.replace(UNIDADES," ")); };

  let dic={}; const pend=new Set(); let timer=null; let aplicando=false;
  const memKey=()=>"i18n-"+lang;
  function carregarMemoria(){ try{ Object.assign(dic,JSON.parse(store.get(memKey())||"{}")); }catch(e){} }
  function guardarMemoria(){ try{ const s=JSON.stringify(dic); if(s.length<1500000) store.set(memKey(),s); }catch(e){} }

  function bloqueado(el){ for(let n=el;n&&n!==document.body;n=n.parentElement){ if(n.nodeType===1&&(SKIP_TAGS.has(n.tagName)||n.getAttribute("translate")==="no")) return true; } return false; }

  /* NEERLANDÊS: textos que mudam todos os dias (datas, tempo, mar, preços e contas).
     Não cabem no dicionário, por isso traduzem-se aqui por partes. */
  const NL_MES={jan:"jan",fev:"feb",mar:"mrt",abr:"apr",mai:"mei",jun:"jun",jul:"jul",ago:"aug",set:"sep",out:"okt",nov:"nov",dez:"dec"};
  const NL_MESES={janeiro:"januari",fevereiro:"februari","março":"maart",abril:"april",maio:"mei",junho:"juni",julho:"juli",agosto:"augustus",setembro:"september",outubro:"oktober",novembro:"november",dezembro:"december"};
  const NL_DIA={seg:"ma",ter:"di",qua:"wo",qui:"do",sex:"vr","sáb":"za",dom:"zo"};
  const NL_DIAS={"segunda-feira":"maandag","terça-feira":"dinsdag","quarta-feira":"woensdag","quinta-feira":"donderdag","sexta-feira":"vrijdag","sábado":"zaterdag",domingo:"zondag"};
  const NL_EPOCA={"época baixa":"laagseizoen","época média/alta":"tussenseizoen","época alta":"hoogseizoen"};
  const NL_CEU={"Céu limpo":"Helder","Pouco nublado":"Licht bewolkt","Nublado":"Bewolkt","Nevoeiro":"Mist","Chuviscos":"Motregen","Chuva":"Regen","Neve":"Sneeuw","Aguaceiros":"Buien","Trovoada":"Onweer"};
  const NL_VENTO={cruzado:"zijwind","pouco vento":"weinig wind","terral (offshore)":"aflandig (offshore)","do mar (onshore)":"aanlandig (onshore)"};
  function padraoNL(k){
    let m;
    const parte=x=>dic[x]||padraoNL(x)||x;
    const noites=n=>n+(n==="1"?" nacht":" nachten");
    if((m=k.match(/^(\d{1,2}) (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)( \d{4})?( · .+)?$/))) return m[1]+" "+NL_MES[m[2]]+(m[3]||"")+(m[4]?" · "+m[4].slice(3).split(" · ").map(parte).join(" · "):"");
    if((m=k.match(/^(\d{1,2}) de ([a-zç]+)( de (\d{4}))?$/))&&NL_MESES[m[2]]) return m[1]+" "+NL_MESES[m[2]]+(m[4]?" "+m[4]:"");
    if((m=k.match(/^(seg|ter|qua|qui|sex|sáb|dom)( \d{1,2})?$/))) return NL_DIA[m[1]]+(m[2]||"");
    if((m=k.match(/^(.+) · máx\. (\S+) \/ mín\. (\S+)$/))) return (NL_CEU[m[1]]||m[1])+" · max. "+m[2]+" / min. "+m[3];
    if(/^Preia-mar /.test(k)) return k.replace("Preia-mar","Hoogwater").replace("Baixa-mar","Laagwater").replace(/(\d) e (\d)/g,"$1 en $2").replace("(aprox.)","(ongeveer)");
    if((m=k.match(/^([\d,]+ m)( · \d+ s)? · vento (.+)$/))) return m[1]+(m[2]||"")+" · "+(NL_VENTO[m[3]]||m[3]);
    if((m=k.match(/^(\d+) noites?$/))) return noites(m[1]);
    if((m=k.match(/^(\d+) noites? · em média (.+) por noite · (.+)$/))) return noites(m[1])+" · gemiddeld "+m[2]+" per nacht · "+m[3].split(" e ").map(e=>NL_EPOCA[e]||e).join(" en ");
    if((m=k.match(/^Saída: ([^,]+), (.+)$/))) return "Vertrek: "+(NL_DIAS[m[1]]||m[1])+" "+(padraoNL(m[2])||m[2]);
    if((m=k.match(/^Chega entre as (\d+)h(\d+) e as (\d+)h(\d+)\.$/))) return "Komt aan tussen "+m[1]+"."+m[2]+" en "+m[3]+"."+m[4]+" uur.";
    if((m=k.match(/^([\d.,]+ (?:kg|t)) de CO₂$/))) return m[1]+" CO₂";
    if((m=k.match(/^([\d.,]+ (?:kg|t)) por pessoa · ([\d.,]+ (?:kg|t)) por pessoa e por dia$/))) return m[1]+" per persoon · "+m[2]+" per persoon per dag";
    if((m=k.match(/^Comida \((\d+) dias, dieta (.+)\)$/))){ const d=m[2].charAt(0).toUpperCase()+m[2].slice(1); return "Eten ("+m[1]+(m[1]==="1"?" dag":" dagen")+", "+parte(d).toLowerCase()+")"; }
    if((m=k.match(/^Coma vegetariano durante a estadia e poupa cerca de (.+?)\. No restaurante Nazari/))) return "Eet tijdens uw verblijf vegetarisch en bespaar ongeveer "+m[1]+". In restaurant Nazari staat bij elk gerecht de CO₂-voetafdruk.";
    if((m=k.match(/^De comboio, a viagem emitiria cerca de (.+) em vez de (.+)\.$/))) return "Met de trein zou de reis ongeveer "+m[1]+" uitstoten in plaats van "+m[2]+".";
    if((m=k.match(/^Uma pessoa em Portugal emite em média cerca de (\d+) kg de CO₂ por dia.*A sua estadia: (.+?) por pessoa e por dia/))) return "In Portugal stoot iemand gemiddeld ongeveer "+m[1]+" kg CO₂ per dag uit, alles meegerekend (wonen, vervoer, eten, aankopen). Uw verblijf: "+m[2]+" per persoon per dag, alleen voor de reis en het eten.";
    if((m=k.match(/^(Claras|Escuras): (\d+)(?: no tabuleiro · (\d+) por colocar)?$/))) return (m[1]==="Claras"?"Licht":"Donker")+": "+m[2]+(m[3]!==undefined?" op het bord · nog "+m[3]+" te plaatsen":"");
    return null;
  }
  /* vento: as siglas mudam de língua para língua (em alemão e neerlandês, NO é nordeste) */
  const RUMOS={en:{SO:"SW",O:"W",NO:"NW"},de:{NE:"NO",E:"O",SE:"SO",SO:"SW",O:"W",NO:"NW"},nl:{NE:"NO",E:"O",SE:"ZO",S:"Z",SO:"ZW",O:"W",NO:"NW"}};
  function vento(k){ const m=k.match(/^(\d+ km\/h) (N|NE|E|SE|S|SO|O|NO)$/); if(!m) return null; return m[1]+" "+((RUMOS[lang]||{})[m[2]]||m[2]); }
  const padrao=k=>vento(k)||(lang==="nl"?padraoNL(k):null);

  function traduzTexto(node){
    let orig;
    if(node.__i18nSet!==undefined&&node.__i18nSet===node.nodeValue) orig=node.__pt; else { orig=node.nodeValue; node.__pt=orig; }
    let alvo=orig;
    if(lang==="pt"){ const p=dic[orig.trim()]; if(p) alvo=orig.replace(orig.trim(),()=>p); } else { const k=orig.trim(); if(precisa(k)||padrao(k)){ const tr=dic[k]||padrao(k); if(tr) alvo=orig.replace(k,()=>tr); else pend.add(k); } }
    node.__i18nSet=alvo; if(node.nodeValue!==alvo) node.nodeValue=alvo;
  }
  function traduzAttrs(el){
    if(!el.getAttribute) return;
    el.__i18nA=el.__i18nA||{};
    for(const a of ATTRS){
      if(!el.hasAttribute(a)) continue;
      const st=el.__i18nA[a]; const cur=el.getAttribute(a);
      const orig=(st&&st.set===cur)?st.pt:cur;
      let alvo=orig;
      if(lang==="pt"){ const p=dic[orig.trim()]; if(p) alvo=orig.replace(orig.trim(),()=>p); } else { const k=orig.trim(); if(precisa(k)||padrao(k)){ const tr=dic[k]||padrao(k); if(tr) alvo=tr; else pend.add(k); } }
      el.__i18nA[a]={pt:orig,set:alvo}; if(cur!==alvo) el.setAttribute(a,alvo);
    }
  }
  function percorrer(root){
    if(!root) return;
    if(root.nodeType===3){ if(root.parentElement&&!bloqueado(root.parentElement)) traduzTexto(root); return; }
    if(root.nodeType!==1||bloqueado(root)) return;
    traduzAttrs(root);
    const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(n){
      if(n.nodeType===1) return (SKIP_TAGS.has(n.tagName)||n.getAttribute("translate")==="no")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
      return NodeFilter.FILTER_ACCEPT; }});
    let n; while((n=w.nextNode())){ if(n.nodeType===3) traduzTexto(n); else traduzAttrs(n); }
  }
  function aplicar(root){ aplicando=true; try{ percorrer(root||document.body); } finally{ aplicando=false; } agendar(); }

  function agendar(){ if(lang==="pt"||!pend.size||!API) return; clearTimeout(timer); timer=setTimeout(pedir,250); }
  let aPedir=false;
  async function pedir(){
    if(aPedir){ agendar(); return; }
    /* lotes pequenos: textos longos (artigos) num lote grande faziam a tradução falhar */
    const lista=[]; let chars=0;
    for(const k of pend){ if(dic[k]){ pend.delete(k); continue; } if(lista.length&&(chars+k.length>3500||lista.length>=25)) break; lista.push(k); chars+=k.length; }
    lista.forEach(k=>pend.delete(k));
    if(!lista.length) return;
    aPedir=true;
    try{
      const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({acao:"traduzir",lang,textos:lista})});
      const j=await r.json();
      if(j&&j.dic){ Object.assign(dic,j.dic); guardarMemoria(); aplicar(document.body); }
    }catch(e){}
    finally{ aPedir=false; if(pend.size) agendar(); }
  }

  const obs=new MutationObserver(ms=>{
    if(aplicando||lang==="pt") return;
    aplicando=true;
    try{
      for(const m of ms){
        if(m.type==="characterData") { if(m.target.parentElement&&!bloqueado(m.target.parentElement)) traduzTexto(m.target); }
        else if(m.type==="attributes"){ if(!bloqueado(m.target)) traduzAttrs(m.target); }
        else m.addedNodes.forEach(n=>percorrer(n));
      }
    } finally{ aplicando=false; }
    agendar();
  });

  /* NL: botão escondido enquanto as traduções em holandês se completam; pôr false para mostrar */
  const NL_EM_PREPARACAO=false;
  function seletor(){
    const top=document.querySelector("header.top .wrap"); if(!top||document.getElementById("lang-sel")) return;
    const box=document.createElement("div"); box.id="lang-sel"; box.className="lang-sel"; box.setAttribute("translate","no"); box.setAttribute("role","group"); box.setAttribute("aria-label","Language");
    LANGS.forEach(([c,lab,nome])=>{ if(c==="nl"&&NL_EM_PREPARACAO&&lang!=="nl") return; const b=document.createElement("button"); b.type="button"; b.textContent=lab; b.title=nome; b.setAttribute("aria-pressed",String(c===lang));
      b.onclick=()=>mudar(c); box.append(b); });
    top.append(box);
  }
  async function mudar(c){
    if(c===lang) return;
    lang=c; window.I18N_LANG=c; store.set("lang",c); document.documentElement.lang=c;
    document.querySelectorAll("#lang-sel button").forEach(b=>b.setAttribute("aria-pressed",String(b.textContent.toLowerCase()===c)));
    dic={}; pend.clear();
    if(c!=="pt"){ carregarMemoria(); await carregarDicionario(); } else await carregarPT();
    aplicar(document.body);
    document.dispatchEvent(new CustomEvent("lingua",{detail:c}));
  }
  /* textos escritos em inglês (Eco Living), para quem lê em português */
  async function carregarPT(){ try{ const r=await fetch("i18n/pt.json",{cache:"no-cache"}); if(r.ok&&lang==="pt") dic=await r.json(); }catch(e){} }
  async function carregarDicionario(){
    try{ const r=await fetch("i18n/"+lang+".json",{cache:"no-cache"}); if(r.ok){ const d=await r.json(); dic=Object.assign({},d,dic); } }catch(e){}
    dicionarioDaFolha();
  }
  /* traduções guardadas/corrigidas na folha (separador Traducoes): chegam depois e substituem */
  async function dicionarioDaFolha(){
    if(!API) return; const l=lang;
    try{ const r=await fetch(API+"?acao=dicionario&lang="+l); const j=await r.json();
      if(l===lang&&j&&j.ok&&j.dic&&Object.keys(j.dic).length){ Object.assign(dic,j.dic); guardarMemoria(); aplicar(document.body); } }catch(e){}
    document.documentElement.classList.remove("i18n-espera");
  }

  async function iniciar(){
    document.documentElement.lang=lang;
    seletor();
    if(lang!=="pt"){ carregarMemoria(); await carregarDicionario(); aplicar(document.body); }
    else { document.documentElement.classList.remove("i18n-espera"); await carregarPT(); aplicar(document.body); }
    obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",iniciar); else iniciar();
})();
