(function(){
  var S = window.SITE || {};
  var $ = function(s,r){return (r||document).querySelector(s)};
  var esc = function(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var doiUrl = function(d){return "https://doi.org/"+d};

  var LANG = document.documentElement.lang==="fr" ? "fr" : "en";
  var FR = S.fr || {pubs:{},datasets:{},projects:{}};
  var TXT = LANG==="fr"
    ? {journal:"Article de revue",conference:"Conférence",chapter:"Chapitre d'ouvrage",preprint:"Preprint",open:"Version ouverte",copy:"Copier la citation",copied:"Copié ✓",of:" sur ",listed:" listées",none:"Aucune publication ne correspond.",role:"Rôle :",dataset:"Jeu de données",project:"Projet",review:"en cours d'évaluation"}
    : {journal:"Journal article",conference:"Conference",chapter:"Book chapter",preprint:"Preprint",open:"Open version",copy:"Copy citation",copied:"Copied ✓",of:" of ",listed:" listed",none:"No publication matches these filters.",role:"Role:",dataset:"Dataset",project:"Project",review:"under review"};
  var TYPES = {journal:TXT.journal,conference:TXT.conference,chapter:TXT.chapter,preprint:TXT.preprint};

  function pT(p){ if(LANG!=="fr") return p; var t=(FR.pubs||{})[p.doi]||{};
    return Object.assign({},p,{abstract:t.abstract!==undefined?t.abstract:p.abstract,tags:t.tags||p.tags}); }
  function dT(d){ if(LANG!=="fr") return d; var t=(FR.datasets||{})[d.title]||{};
    var o=Object.assign({},d,t); o.year=String(o.year).replace("present","aujourd'hui"); if(d.pub){o.pub={label:t.pub||d.pub.label,doi:d.pub.doi};} return o; }
  function jT(p){ if(LANG!=="fr") return p; return Object.assign({},p,(FR.projects||{})[p.title]||{}); }

  var BASE = LANG==="fr" ? "../" : "";
  /* liens & e-mail pilotés par content/profile.js */
  document.querySelectorAll("a[data-link]").forEach(function(a){
    var u=(S.links||{})[a.getAttribute("data-link")]; if(!u) return;
    a.setAttribute("href",u);
    if(a.hasAttribute("data-show")) a.textContent=u.replace("mailto:","");
  });

  var mb = $(".menu-btn"), nav = $("nav");
  if(mb && nav){ mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)}); }
  var y = $("#year"); if(y) y.textContent = new Date().getFullYear();

  function authorsHtml(list){
    return list.map(function(a){ return a.indexOf("Ismaila Ouedraogo")>-1 ? "<b>"+esc(a)+"</b>" : esc(a); }).join(", ");
  }
  function citation(p){
    return p.authors.join(", ")+" ("+p.year+"). "+p.title+". "+p.venue+(p.details?", "+p.details:"")+". "+doiUrl(p.doi);
  }
  function pubHtml(p0, i, compact){
    var p = pT(p0);
    var link = p.url || doiUrl(p.doi);
    var det = p.details==="under review" ? TXT.review : p.details;
    var h = '<article class="pub"><div class="kind">'+esc(TYPES[p.type]||p.type)+(compact?" · "+p.year:"")+'</div><div>';
    h += '<h3><a href="'+esc(link)+'" target="_blank" rel="noopener">'+esc(p.title)+'</a></h3>';
    h += '<p class="authors">'+authorsHtml(p.authors)+'</p>';
    h += '<p class="venue"><em>'+esc(p.venue)+'</em>'+(det?", "+esc(det):"")+'</p>';
    if(p.abstract) h += '<p class="abs">'+esc(p.abstract)+'</p>';
    h += '<div class="acts"><a href="'+esc(doiUrl(p.doi))+'" target="_blank" rel="noopener">DOI ↗</a>';
    if(p.pdf) h += '<a href="'+esc(BASE+p.pdf)+'" target="_blank" rel="noopener">PDF ↗</a>';
    if(p.url) h += '<a href="'+esc(p.url)+'" target="_blank" rel="noopener">'+TXT.open+' ↗</a>';
    if(!compact) h += '<button type="button" data-cite="'+i+'">'+TXT.copy+'</button>';
    (p.tags||[]).forEach(function(t){h+='<span class="chip line">'+esc(t)+'</span>'});
    return h+'</div></div></article>';
  }

  var feat = $("#featured");
  if(feat && S.publications){
    feat.innerHTML = S.publications.filter(function(p){return p.featured}).map(function(p){return pubHtml(p,0,true)}).join("");
  }

  var list = $("#pub-list");
  if(list && S.publications){
    var pubs = S.publications.slice().sort(function(a,b){return b.year-a.year});
    var state = {type:"all", q:"", year:"all"};
    var years = Array.from(new Set(pubs.map(function(p){return p.year}))).sort(function(a,b){return b-a});
    var ysel = $("#year-filter");
    years.forEach(function(yv){var o=document.createElement("option");o.value=yv;o.textContent=yv;ysel.appendChild(o)});
    var render = function(){
      var q = state.q.toLowerCase();
      var out = pubs.filter(function(p0){
        var p = pT(p0);
        if(state.type!=="all" && p.type!==state.type) return false;
        if(state.year!=="all" && String(p.year)!==state.year) return false;
        if(!q) return true;
        return (p.title+" "+p.authors.join(" ")+" "+p.venue+" "+(p.tags||[]).join(" ")+" "+(p.abstract||"")).toLowerCase().indexOf(q)>-1;
      });
      $("#count").textContent = out.length+TXT.of+pubs.length+TXT.listed;
      if(!out.length){list.innerHTML='<p class="empty">'+TXT.none+'</p>';return;}
      var h="", cur=null;
      out.forEach(function(p){
        if(p.year!==cur){cur=p.year;h+='<h2 class="year">'+cur+'</h2>'}
        h+=pubHtml(p,pubs.indexOf(p),false);
      });
      list.innerHTML=h;
    };
    document.querySelectorAll(".seg button").forEach(function(b){
      b.addEventListener("click",function(){
        state.type=b.dataset.type;
        document.querySelectorAll(".seg button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
        render();
      });
    });
    $("#q").addEventListener("input",function(e){state.q=e.target.value;render()});
    ysel.addEventListener("change",function(e){state.year=e.target.value;render()});
    list.addEventListener("click",function(e){
      var b=e.target.closest("[data-cite]"); if(!b) return;
      var txt=citation(pubs[+b.dataset.cite]);
      var done=function(){var o=b.textContent;b.textContent=TXT.copied;setTimeout(function(){b.textContent=o},1500)};
      if(navigator.clipboard && window.isSecureContext){navigator.clipboard.writeText(txt).then(done)}
      else{var t=document.createElement("textarea");t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand("copy");done()}catch(_){}t.remove()}
    });
    render();
  }

  function dsHtml(d0){
    var d = dT(d0);
    var h='<article class="card"><div class="meta"><span class="chip">'+esc(d.lang)+'</span><span>'+esc(d.year)+'</span><span>'+esc(d.platform)+'</span></div>';
    h+='<h3>'+esc(d.title)+'</h3><p>'+esc(d.text)+'</p><p class="role"><strong>'+TXT.role+'</strong> '+esc(d.role)+'</p><div class="foot">';
    if(d.doi) h+='<a href="'+esc(doiUrl(d.doi))+'" target="_blank" rel="noopener">'+TXT.dataset+' ↗</a>';
    if(d.url) h+='<a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+TXT.project+' ↗</a>';
    if(d.pub) h+='<a href="'+esc(doiUrl(d.pub.doi))+'" target="_blank" rel="noopener">'+esc(d.pub.label)+' ↗</a>';
    return h+'</div></article>';
  }
  var dl = $("#datasets"); if(dl && S.datasets) dl.innerHTML = S.datasets.map(dsHtml).join("");
  var dp = $("#datasets-preview"); if(dp && S.datasets) dp.innerHTML = S.datasets.slice(0,3).map(dsHtml).join("");
  var pl = $("#projects");
  if(pl && S.projects) pl.innerHTML = S.projects.map(function(p0){
    var p = jT(p0);
    return '<article class="card"><div class="meta"><span class="chip warm">'+esc(p.period)+'</span><span>'+esc(p.role)+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.text)+'</p></article>';
  }).join("");
})();
