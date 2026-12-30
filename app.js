/* ==============================================================
   SOMMAIRE DU CODE
   --------------------------------------------------------------
   Le code est organisé en COUCHES : chaque section peut compléter ou
   remplacer une fonction définie plus haut (ex. « var _f=fiches; fiches=… »).
   Ne pas réordonner les sections sans relancer les vérifications.
   Le CSS ajouté par les sections est regroupé dans la feuille
   <style id="css-sections"> de l’en-tête, dans le même ordre.
   --------------------------------------------------------------
   0. NOYAU : état, outils, vues de base
        · Design : icônes vectorielles (IC) ; jetons de couleur dans la feuille de style

   1. CALENDRIER ET FICHES DE PLANTES (socle)
        · Modification de tout + calendrier éditable
        · Fiches de plantes
        · Fiches modifiables case par case
        · Photos de fiches + fond du site
        · Suppression de fiches du catalogue

   2. BUDGET, BILAN ET PLAN DU JARDIN (socle)
        · Budget
        · Titre modifiable
        · Bilan (infographies)
        · Bilan : cumul, arrosage/météo, plan des parcelles
        · Plan du jardin déplaçable
        · Dupliquer une plantation
        · Plantes reliées par choix (liste)

   3. ACCUEIL, RUSTICITÉ, SUIVI, ROTATION ET FAMILLES
        · Accueil : aujourd’hui + infographies
        · Cycle de culture dans les fiches + accueil détaillé
        · Zones de rusticité (d'après l'image fournie)
        · Rusticité : plusieurs zones, sans barre
        · Budget + Bilan dans un même onglet
        · Onglet « Bilan » (ex-Budget) et onglet « Suivi » (Semis + Récoltes)
        · Égrenage
        · Rotation des cultures
        · Familles de plantes

   4. BASE DE CONNAISSANCES : PLANTES, CATÉGORIES, COMPAGNONNAGE
        · Connaissances de culture (climat tempéré français)
        · Connaissances : lumière, eau, taille, usages, floraison
        · Lot 2 : fruitiers, petits fruits, vivaces, aromatiques et sauvages comestibles
        · Lot 3 : légumes complémentaires, aromatiques, fruitiers méditerranéens
        · Lot 4 : plantes médicinales (usages traditionnels, précautions)
        · Alias sans parenthèses + compléments
        · Lot 5 : lianes et arbustes
        · Lot 6 : potagères complémentaires
        · Lot 7 : arbres (infos vérifiées sur le web, sources notées dans « Notes »)
        · Catégories de plantes
        · Catégories : ajustements
        · Compagnonnage
        · Légumes perpétuels (liste fournie)

   5. VARIÉTÉS ET GROUPES DE PLANTES
        · Variétés : une plante, ses variétés repliées
        · Groupes imposés + bouton « ＋ Variété » partout
        · Groupes calculés sur toutes les plantes, affichés selon la liste

   6. EXPORT EXCEL, AIDE À LA DÉCISION, IMPORT, SAUVEGARDE, IMPRESSION, HORS CONNEXION
        · Export Excel des fiches
        · Aide à la décision : plan, espacements, racines, rotation
        · Raisons plus précises dans les alertes
        · Import Excel (fiches, compagnonnage, familles)
        · Compagnons modifiables depuis la fiche (y compris plantes importées)
        · Sauvegarde, restauration, retour arrière
        · Photos allégées à l'import + fiche imprimable (PDF)
        · Application installable et utilisable hors connexion

   7. INFOGRAPHIES, PLAN DU JARDIN, ROTATION, STOCK DE GRAINES
        · Infographies : roue de l'année + carte d'identité de la plante
        · Carte des amis et ennemis
        · Frise de saison : une barre par culture
        · Plan du jardin vu du dessus : formes libres, plantes à l'échelle, familles, alertes
        · Carte d'identité : fond distinct des cartes modifiables
        · Rotation réelle : parcelle x année, couleurs par famille
        · Budget en un coup d'œil : anneau par catégorie + cumul mois par mois
        · Que planter ici ? : suggestions pour une parcelle
        · Stock de graines et liste de courses
        · Plan enrichi : éléments fixes, rose des vents, zoom, ombres

   8. NOTES, CALENDRIER LUNAIRE, ACCUEIL SIMPLIFIÉ, UTILITÉS DES PLANTES
        · Note libre sur les besoins en eau (fiches)
        · Calendrier lunaire : carte dédiée avec notes libres
        · Biodynamie + réorganisation des cartes sous « Description »
        · Roue nuancier des couleurs de floraison + galerie de photos
        · Accueil simplifié : saisie rapide, À faire, Journal de bord
        · Utilités des plantes : liste enrichie, menu déroulant, suppression de choix
        · Utilités : 8 familles + 96 fonctions précises
        · Photo de fond du plan (vue aérienne, plan de géomètre, capture de carte)

   9. TEMPS PASSÉ, À FAIRE, SUIVI
        · Temps passé au jardin : saisie + infographie
        · À faire : tout afficher + Entretien « à faire plus tard » + ordre des tuiles de l'accueil
        · Du prévu au fait : cocher, durée, reporter, abandonner
        · Suivi simplifié : Plants (semis + plantations), Graines, Récoltes
        · Utilités des plantes : ajout facile

   10. TUILES DES FICHES : CROISSANCE, NUTRITION, CLIMAT, CULTURE, PORT, RACINES, ENTRETIEN
        · Durée théorique de croissance (fiches plantes)
        · Nutrition et goût (fiches plantes)
        · Climats (classification de Köppen)
        · Vitesse de croissance (déduite de la durée)
        · Vitesse de croissance saisie à la main
        · Planche botanique (grande image lisible, zoomable)
        · Tuile Culture : type biologique, cycle, port, racines, Raunkier
        · Famille fusionnée dans Identité ; tuiles Période de taille et Multiplication
        · Silhouettes des ports (dessinées à l'échelle de la plante)
        · Systèmes racinaires (dessinés à l'échelle des racines)
        · Réorganisation des tuiles, « Utilisations », « À surveiller » en texte libre
        · Entretien : facilité d'entretien de 1 à 5

   11. IMPORT / EXPORT DES FICHES : VOCABULAIRE ET COLONNES, IDENTITÉ, ARCHIVAGE
        · Import : vocabulaire exact du questionnaire (codes, emoji, noms complets)
        · Renommages, colonnes retirées, export limité aux plantes du site
        · Identité : Famille, Genre, Espèce, Variété ou cultivars, Nom anglais, Climat
        · Tableau Excel : mis à jour d'après les tuiles et formulaires de la fiche, dans l'ordre d'affichage
        · Nouvelles tuiles : « Climat » (avant Rusticité) et « Fruits » (avant Nutrition et goût)
        · Titre de la fiche librement modifiable (le nom interne reste la clé des liens : calendrier, associat
        · Archivage des fiches du catalogue
        · Duplication d’une fiche
        · Plantes favorites (étoile)

   12. ZONES DE PERMACULTURE, DUPLICATION, FAVORIS, SÉLECTION MULTIPLE
        · Zones de permaculture : infographie interactive
        · Sélection multiple : archiver et désarchiver par lot
   ============================================================== */

/* ===== Design : icônes vectorielles (sprite dans le <body>) ===== */
function IC(n,c){return'<svg class="i'+(c?' '+c:'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
var ICN={home:"home",suivi:"clipboard-list",jardin:"sprout",cal:"calendar",fiches:"book-open",budget:"bar-chart-3"};

/* ===== Exposition : 5 niveaux =====
   Index historiques conservés (0 plein soleil, 1 ex « mi-ombre » = ombre modérée, 2 ombre) ;
   3 (ombre légère) et 4 (ombre profonde) sont ajoutés. SUNO = ordre d’affichage, du plus lumineux au plus sombre. */
var SUNN=["Plein soleil","Ombre modérée","Ombre","Ombre légère","Ombre profonde"],
SUNO=[0,3,1,2,4],
SUNG=["○","◐","◕","◔","●"],
SUNH=["plus de 5 h de soleil par jour","environ 1 à 3 h de soleil par jour","moins d’1 h de soleil par jour","plus de 4 h de soleil par jour","sous feuillage persistant"];
function sunIc(i){var fr=[0,.5,.75,.25,1][i],r=9,s='<svg class="sunic" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="'+r+'" fill="none" stroke="currentColor" stroke-width="2"/>';
 if(fr>=1)s+='<circle cx="12" cy="12" r="'+r+'" fill="currentColor"/>';else if(fr>0){var a=2*Math.PI*fr;s+='<path d="M12 12 L12 '+(12-r)+' A'+r+' '+r+' 0 '+(fr>.5?1:0)+' 1 '+(12+r*Math.sin(a)).toFixed(2)+' '+(12-r*Math.cos(a)).toFixed(2)+' Z" fill="currentColor"/>'}
 return s+"</svg>"}
function sunTxt(s){return SUNO.filter(function(i){return(s||[])[i]}).map(function(i){return SUNN[i]}).join(", ")}
function sunFit(f,ps){var s=f.sun||[];return ps==0?!!s[0]:ps==1?!!(s[1]||s[3]):!!(s[2]||s[4])}
function sunParse(v){var a=[0,0,0,0,0],ok=0;splitL(v).map(function(x){return nrm(x)}).forEach(function(x){
 if(x.indexOf("profond")>-1)a[4]=1;else if(x.indexOf("leger")>-1)a[3]=1;
 else if(x.indexOf("moder")>-1||x.indexOf("mi-ombre")>-1||x.indexOf("mi ombre")>-1)a[1]=1;
 else if(x.indexOf("plein soleil")==0||x=="soleil")a[0]=1;else if(x=="ombre")a[2]=1;else return;ok=1});
 return ok?a.map(Boolean):null}


var C=[ // nom, emoji, mois semis à l’abri, mois semis en terre, jours levée, jours jusqu’à récolte
["Tomate","🍅",[2,3,4],[],7,110],["Aubergine","🍆",[2,3],[],10,120],["Poivron","🫑",[2,3],[],10,120],
["Courgette","🥒",[4],[5,6],7,55],["Potimarron","🎃",[4],[5],7,110],["Chou","🥦",[3,4],[5,6],6,100],
["Laitue","🥬",[2,3],[3,4,5,6,7,8,9],6,60],["Épinard","🥬",[],[3,4,8,9,10],8,50],["Radis","🌱",[],[3,4,5,6,7,8,9],4,28],
["Carotte","🥕",[],[3,4,5,6,7],12,90],["Betterave","🟣",[],[4,5,6],10,80],["Haricot vert","🫘",[],[5,6,7],8,65],
["Petits pois","🫛",[],[2,3,4,10,11],10,90],["Pomme de terre","🥔",[],[3,4],21,110],["Oignon","🧅",[],[2,3,4],12,140],
["Poireau","🌿",[],[3,4,5],12,150],["Basilic","🌿",[3,4],[5,6],7,60]];
var M=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
var ST=["Semé","Levé","Repiqué","En terre"],LIEUX=["Godet à l’abri","Pleine terre","Serre"];
var $=function(s){return document.querySelector(s)};
function def(){return{parcelles:[{id:1,nom:"Potager",type:"Potager"},{id:2,nom:"Verger",type:"Verger"}],semis:[],plants:[],recoltes:[],taches:[]}}
function load(){try{var s=JSON.parse(localStorage.getItem("potager"));if(s&&s.semis)return s}catch(e){}return def()}
var S=load(),tab="home";
function save(){try{localStorage.setItem("potager",JSON.stringify(S))}catch(e){}}
function uid(){return Date.now()+Math.floor(Math.random()*999)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
var now=new Date(),TODAY=iso(now),MO=now.getMonth()+1;
function addD(s,n){var d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return iso(d)}
function diff(s){return Math.round((new Date(s+"T12:00:00")-new Date(TODAY+"T12:00:00"))/864e5)}
function fd(s){var d=new Date(s+"T12:00:00");return d.getDate()+" "+M[d.getMonth()]}
function rel(s){var n=diff(s);return n<0?'<span class="late">en retard de '+(-n)+" j</span>":n==0?"aujourd’hui":n==1?"demain":"dans "+n+" j"}
function crop(n){return C.filter(function(c){return c[0].toLowerCase()==String(n).toLowerCase()})[0]}
function em(n){var c=crop(n);return c?c[1]:"🌱"}
function parc(id){var p=S.parcelles.filter(function(x){return x.id==id})[0];return p?p.nom:"Sans parcelle"}
$("#date").textContent=now.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
$("#crops").innerHTML=C.map(function(c){return'<option value="'+c[0]+'">'}).join("");

function pOpts(){return S.parcelles.map(function(p){return[p.id,p.nom]})}


function events(){var e=[];
S.semis.forEach(function(s){var c=crop(s.nom);if(!c||s.st>3)return;
if(s.st==0)e.push({d:addD(s.date,c[4]),t:"Levée attendue : "+s.nom,e:c[1]});
e.push({d:addD(s.date,c[5]),t:"Récolte possible : "+s.nom,e:c[1]})});
S.taches.forEach(function(t){if(!t.ok&&!t.ab)e.push({d:t.date,t:t.txt,e:"✔️",id:t.id})});
return e.filter(function(x){return diff(x.d)<=21}).sort(function(a,b){return a.d<b.d?-1:1})}

function home(){var y=String(now.getFullYear()),kg=0;
S.recoltes.forEach(function(r){if(r.date.slice(0,4)==y&&r.unit=="kg")kg+=r.qty});
var enc=S.semis.filter(function(s){return s.st<4}).length,ev=events(),
sow=C.filter(function(c){return c[2].indexOf(MO)>-1||c[3].indexOf(MO)>-1});
return'<div class="stats"><div class="stat"><b>'+enc+'</b><span>semis suivis</span></div><div class="stat"><b>'+S.plants.length+'</b><span>plantations</span></div><div class="stat"><b>'+(Math.round(kg*10)/10)+'</b><span>kg récoltés en '+y+'</span></div></div>'+
'<section><div class="sh"><h2>À semer en '+M[MO-1]+'</h2></div><div class="chips">'+sow.map(function(c){return'<button class="chip" data-a="sow" data-n="'+c[0]+'">'+c[1]+" "+c[0]+"</button>"}).join("")+'</div></section>'+
'<section><div class="sh"><h2>Prochainement</h2><button class="pri" data-a="task">Ajouter une tâche</button></div>'+
(ev.length?ev.map(function(x){return'<div class="card tk">'+(x.id?'<input type="checkbox" data-a="tick" data-id="'+x.id+'" aria-label="Terminée">':'<span class="em">'+x.e+"</span>")+'<div class="grow">'+esc(x.t)+'<div class="mut">'+fd(x.d)+" · "+rel(x.d)+"</div></div>"+(x.id?'<button data-a="edit" data-t="taches" data-id="'+x.id+'">Modifier</button><button class="del" data-a="deltask" data-id="'+x.id+'">Supprimer</button>':"")+"</div>"}).join(""):'<div class="empty">Rien de prévu. Notez un semis ou une tâche pour la suite.</div>')+"</section>"}

function semis(){var list=S.semis.slice().sort(function(a,b){return a.date<b.date?1:-1});
return'<div class="sh"><h2>Semis</h2><button class="pri" data-a="sow">Nouveau semis</button></div>'+
(list.length?list.map(function(s){var c=crop(s.nom),fail=s.st==9;
return'<div class="card"><div class="item"><span class="em">'+em(s.nom)+'</span><div class="grow"><b>'+esc(s.nom)+"</b> "+(s.qty?'<span class="mut">×'+esc(s.qty)+"</span>":"")+'<div class="mut">'+esc(s.lieu)+" · semé le "+fd(s.date)+(s.note?" · "+esc(s.note):"")+"</div></div></div>"+
(fail?'<div class="mut">Échec</div>':'<div class="steps">'+ST.map(function(x,i){return'<i class="'+(i<=s.st?"on":"")+'" title="'+x+'"></i>'}).join("")+'</div><div class="mut">'+ST[Math.min(s.st,3)]+(c&&s.st==0?" · levée vers le "+fd(addD(s.date,c[4])):"")+(c&&s.st<4?" · récolte vers le "+fd(addD(s.date,c[5])):"")+"</div>")+
NOTES(s)+'<div class="row"><button data-a="note" data-id="'+s.id+'">Remarque</button>'+(!fail&&s.st<3?'<button data-a="next" data-id="'+s.id+'">Passer à « '+ST[s.st+1]+' »</button>':"")+(!fail&&s.st<4?'<button data-a="fail" data-id="'+s.id+'">Échec</button>':"")+'<button data-a="edit" data-t="semis" data-id="'+s.id+'">Modifier</button><button class="del" data-a="delsow" data-id="'+s.id+'">Supprimer</button></div></div>'}).join(""):'<div class="empty">Aucun semis. Appuyez sur « Nouveau semis » pour commencer votre suivi.</div>')}

function jardin(){return'<div class="sh"><h2>Jardin</h2><div><button data-a="parc">Nouvelle parcelle</button> <button class="pri" data-a="plant">Planter</button></div></div>'+
S.parcelles.map(function(p){var pl=S.plants.filter(function(x){return x.pid==p.id});
return'<div class="card"><div class="sh"><h3>'+esc(p.nom)+' <span class="mut">'+esc(p.type)+'</span></h3><button data-a="edit" data-t="parcelles" data-id="'+p.id+'">Modifier</button><button class="del" data-a="delparc" data-id="'+p.id+'">Supprimer</button></div>'+
(pl.length?pl.map(function(x){return'<div class="item" style="margin:8px 0"><span class="em">'+em(x.nom)+'</span><div class="grow">'+esc(x.nom)+'<div class="mut">'+(x.date?"planté le "+fd(x.date):"")+(x.note?" · "+esc(x.note):"")+'</div></div>'+WA(x)+'<button data-a="rec" data-n="'+esc(x.nom)+'">Récolter</button><button data-a="dupe" data-id="'+x.id+'">Dupliquer</button><button data-a="edit" data-t="plants" data-id="'+x.id+'">Modifier</button><button class="del" data-a="delplant" data-id="'+x.id+'">Retirer</button></div>'}).join(""):'<div class="mut">Parcelle vide.</div>')+'<div class="row"><button data-a="plant" data-id="'+p.id+'">Ajouter ici</button></div></div>'}).join("")}



var V={home:home,semis:semis,jardin:jardin,recoltes:recoltes,cal:cal};
var TABS=[["home","🏡","Accueil"],["semis","🌱","Semis"],["jardin","🌳","Jardin"],["recoltes","🧺","Récoltes"],["cal","📅","Calendrier"]];
function by(a,id){return S[a].filter(function(x){return x.id==id})[0]}
function rm(a,id){S[a]=S[a].filter(function(x){return x.id!=id});save();draw()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-a],[data-tab]");if(!b)return;
if(b.dataset.tab){tab=b.dataset.tab;draw();window.scrollTo(0,0);return}
var a=b.dataset.a,id=b.dataset.id,n=b.dataset.n;
if(a=="sow")newSemis(n);else if(a=="plant")newPlant(id);else if(a=="rec")newRec(n);else if(a=="task")newTask();else if(a=="parc")newParc();
else if(a=="next"){by("semis",id).st++;save();draw()}else if(a=="fail"){by("semis",id).st=9;save();draw()}
else if(a=="edit"){var o=by(b.dataset.t,id),t=b.dataset.t;if(t=="semis")newSemis(null,o);else if(t=="plants")newPlant(null,o);else if(t=="recoltes")newRec(null,o);else if(t=="taches")newTask(o);else newParc(o)}else if(a=="note"){var s1=by("semis",id);F("Ajouter une remarque",[{k:"t",l:"Remarque",t:"text",v:"",r:1},{k:"d",l:"Date",t:"date",v:TODAY}],function(r){(s1.notes=s1.notes||[]).push(r)})}else if(a=="delnote"){by("semis",id).notes.splice(+b.dataset.i,1);save();draw()}else if(a=="recplus")newRec(n,null,b.dataset.u);else if(a=="arr"){S.arro=S.arro||{};var k=b.dataset.k;if(S.arro[k])delete S.arro[k];else{S.arro[k]=1;S.meteo=S.meteo||{};(S.meteo[k.split("|")[1]]=S.meteo[k.split("|")[1]]||{}).arro=1}save();draw()}else if(a=="water"){var pw=by("plants",id);pw.last=TODAY;(S.arro=S.arro||{})[pw.nom.toLowerCase()+"|"+TODAY]=1;S.meteo=S.meteo||{};(S.meteo[TODAY]=S.meteo[TODAY]||{}).arro=1;save();draw()}else if(a=="met"){S.meteo=S.meteo||{};var q=S.meteo[b.dataset.d]=S.meteo[b.dataset.d]||{};q[b.dataset.k]=q[b.dataset.k]?0:1;save();draw()}else if(a=="addmark")newMark(null,b.dataset.date);else if(a=="editmark")newMark(by("marks",id));else if(a=="view"){cv=b.dataset.v;draw()}else if(a=="wk"){wk=b.dataset.d=="0"?0:wk+ +b.dataset.d;draw()}else if(a=="addcrop")newCrop();else if(a=="editcrop")newCrop(+b.dataset.i);else if(a=="cell"){var c=C[+b.dataset.i],m=+b.dataset.m,st=(c[2].indexOf(m)>-1?1:0)+(c[3].indexOf(m)>-1?2:0),n2=(st+1)%4;c[2]=c[2].filter(function(x){return x!=m});c[3]=c[3].filter(function(x){return x!=m});if(n2&1)c[2].push(m);if(n2&2)c[3].push(m);save();draw()}else if(a=="tick"){by("taches",id).ok=1;save();draw()}
else if(a=="delsow"){if(arm(b))rm("semis",id)}else if(a=="delplant")rm("plants",id);else if(a=="delrec"){if(arm(b))rm("recoltes",id)}
else if(a=="deltask")rm("taches",id);else if(a=="delparc"){if(arm(b)){S.plants=S.plants.filter(function(x){return x.pid!=id});rm("parcelles",id)}}});
function exp(){F("Sauvegarde",[{k:"j",l:"Copiez ce texte et gardez-le dans un fichier",t:"text",v:JSON.stringify(S)}],function(){})}
function imp(){F("Importer une sauvegarde",[{k:"j",l:"Collez le texte de votre sauvegarde",t:"text",v:"",r:1}],function(r){try{var o=JSON.parse(r.j);if(o.semis){S=o;save()}}catch(e){alert("Sauvegarde illisible.")}})}

/* ############################################################
   CALENDRIER ET FICHES DE PLANTES (socle)
   ############################################################ */
/* ===== Modification de tout + calendrier éditable ===== */

function val(o,k,d){return o&&o[k]!=null?o[k]:d}
function mois(s){return String(s).split(/[^0-9]+/).filter(Boolean).map(Number).filter(function(m){return m>=1&&m<=12})}
function put(a,o,r){if(o)Object.assign(o,r);else{r.id=uid();S[a].push(r)}}
function del(a,o){return o?function(){S[a]=S[a].filter(function(x){return x!==o})}:null}
function F(title,fields,cb,dl){var d=$("#dlg");
d.innerHTML='<form><h3>'+title+'</h3>'+fields.map(function(f){return'<label>'+f.l+(f.t=="select"?'<select name="'+f.k+'">'+f.o.map(function(o){return'<option value="'+esc(o[0])+'"'+(o[0]==f.v?" selected":"")+'>'+esc(o[1])+'</option>'}).join("")+'</select>':f.t=="area"?'<textarea name="'+f.k+'" rows="4" style="display:block;width:100%;margin-top:4px;font:inherit;padding:9px 10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)">'+esc(f.v)+'</textarea>':'<input name="'+f.k+'" type="'+f.t+'" value="'+esc(f.v)+'"'+(f.list?' list="crops"':"")+(f.t=="number"?' step="any" min="0"':"")+(f.r?" required":"")+'>')+'</label>'}).join("")+'<div class="row">'+(dl?'<button type="button" class="del" id="fdel">Supprimer</button>':"")+'<button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button class="pri">Enregistrer</button></div></form>';
d.querySelector("form").onsubmit=function(e){e.preventDefault();cb(Object.fromEntries(new FormData(e.target)));d.close();save();draw()};
if(dl)$("#fdel").onclick=function(){if(arm(this)){dl();d.close();save();draw()}};d.showModal()}
function newSemis(n,o){F(o?"Modifier le semis":"Nouveau semis",[{k:"nom",l:"Plante",t:"text",v:val(o,"nom",n||""),list:1,r:1},{k:"date",l:"Date du semis",t:"date",v:val(o,"date",TODAY),r:1},{k:"qty",l:"Nombre de graines",t:"number",v:val(o,"qty","")},{k:"lieu",l:"Où ?",t:"select",o:LIEUX.map(function(x){return[x,x]}),v:val(o,"lieu",n&&crop(n)&&!crop(n)[2].length?"Pleine terre":"Godet à l’abri")},{k:"st",l:"Étape",t:"select",o:ST.map(function(x,i){return[i,x]}).concat([[9,"Échec"]]),v:val(o,"st",0)},{k:"note",l:"Variété, remarque",t:"text",v:val(o,"note","")}].concat(o?[]:[{k:"cost",l:"Coût d’achat (€, facultatif)",t:"number",v:""}]),function(r){r.st=+r.st;var c=+r.cost;delete r.cost;put("semis",o,r);if(c&&!o)addDep(c,"Graines",r.nom,r.date)},del("semis",o))}
function newPlant(pid,o){F(o?"Modifier la plantation":"Nouvelle plantation",[{k:"nom",l:"Plante ou arbre",t:"text",v:val(o,"nom",""),list:1,r:1},{k:"pid",l:"Parcelle",t:"select",o:pOpts(),v:val(o,"pid",pid||(S.parcelles[0]||{}).id)},{k:"date",l:"Date de plantation",t:"date",v:val(o,"date",TODAY)},{k:"note",l:"Remarque",t:"text",v:val(o,"note","")}].concat(o?[]:[{k:"cost",l:"Coût d’achat (€, facultatif)",t:"number",v:""}]),function(r){var c=+r.cost;delete r.cost;put("plants",o,r);if(c&&!o)addDep(c,"Plants",r.nom,r.date)},del("plants",o))}
function newTask(o){F(o?"Modifier la tâche":"Nouvelle tâche",[{k:"txt",l:"À faire",t:"text",v:val(o,"txt",""),r:1},{k:"k",l:"Quoi ? (sert à classer le temps passé)",t:"select",o:Object.keys(TM).map(function(k){return[k,TM[k][0]+" "+TM[k][1]]}),v:val(o,"k","autre")},{k:"date",l:"Pour le",t:"date",v:val(o,"date",TODAY),r:1}],function(r){if(!o)r.ok=0;put("taches",o,r)},del("taches",o))}
function newCrop(i){var o=i!=null?C[i]:null;F(o?"Modifier la plante":"Ajouter une plante",[{k:"nom",l:"Nom",t:"text",v:o?o[0]:"",r:1},{k:"emo",l:"Emoji",t:"text",v:o?o[1]:"🌱"},{k:"ab",l:"Mois de semis sous abri (ex : 2,3,4)",t:"text",v:o?o[2].join(","):""},{k:"te",l:"Mois de semis en pleine terre",t:"text",v:o?o[3].join(","):""},{k:"ge",l:"Jours avant la levée",t:"number",v:o?o[4]:10},{k:"re",l:"Jours du semis à la récolte",t:"number",v:o?o[5]:90}],function(r){var a=[r.nom,r.emo||"🌱",mois(r.ab),mois(r.te),+r.ge||10,+r.re||90];if(o){var on=C[i][0];C[i]=a;if(on!==a[0])renamePlant(on,a[0])}else C.push(a)},o?function(){C.splice(i,1)}:null)}
function draw(){if(!S.cat)S.cat=JSON.parse(JSON.stringify(C));C=S.cat;$("#crops").innerHTML=C.map(function(c){return'<option value="'+esc(c[0])+'">'}).join("");$("#v").innerHTML=V[tab]();$("#nav").innerHTML=TABS.map(function(t){return'<button class="'+(t[0]==tab?"on":"")+'" data-tab="'+t[0]+'"'+(t[0]==tab?' aria-current="page"':"")+'><b>'+(ICN[t[0]]?IC(ICN[t[0]]):t[1])+"</b>"+t[2]+"</button>"}).join("")}

function NOTES(s){return s.notes&&s.notes.length?'<div class="nt">'+s.notes.map(function(n,i){return'<div><span class="mut">'+fd(n.d||TODAY)+'</span> '+esc(n.t)+' <button class="del" data-a="delnote" data-id="'+s.id+'" data-i="'+i+'" aria-label="Supprimer la remarque">×</button></div>'}).join("")+'</div>':""}
function cal(){var y=now.getFullYear(),H={},E={},T=[],X={};
S.recoltes.forEach(function(r){var d=new Date(r.date+"T12:00:00");if(d.getFullYear()!=y)return;var m=d.getMonth()+1,k=r.nom.toLowerCase()+"|"+m;H[k]=H[k]||{kg:0,pc:0};H[k][r.unit=="kg"?"kg":"pc"]+=r.qty;if(r.unit=="kg")T[m]=(T[m]||0)+r.qty;if(!crop(r.nom))X[r.nom.toLowerCase()]=r.nom});
S.semis.forEach(function(s){var c=crop(s.nom);if(!c||s.st>3)return;var d=new Date(addD(s.date,c[5])+"T12:00:00");if(d.getFullYear()==y)E[s.nom.toLowerCase()+"|"+(d.getMonth()+1)]=1});
function mk(n,m){var k=n.toLowerCase()+"|"+m,h=H[k];if(h)return'<span title="Récolté : '+(h.kg?Math.round(h.kg*10)/10+" kg":"")+(h.kg&&h.pc?" + ":"")+(h.pc?h.pc+" pièces":"")+'">🧺</span>';return E[k]?'<span title="Récolte estimée">🌱</span>':"&nbsp;"}
return'<div class="sh"><h2>Calendrier</h2><button class="pri" data-a="addcrop">Ajouter une plante</button></div><div class="wrap"><table><tr><th>Plante</th>'+M.map(function(m,i){return'<th class="'+(i+1==MO?"now":"")+'">'+m+"</th>"}).join("")+"</tr>"+
C.map(function(c,k){return'<tr><td><button class="ct" data-a="editcrop" data-i="'+k+'">'+esc(c[1])+" "+esc(c[0])+"</button></td>"+M.map(function(m,i){var a=c[2].indexOf(i+1)>-1,t=c[3].indexOf(i+1)>-1;return'<td data-a="cell" data-i="'+k+'" data-m="'+(i+1)+'" class="'+(a?"a ":"")+(t?"t":"")+'">'+mk(c[0],i+1)+"</td>"}).join("")+"</tr>"}).join("")+
 Object.keys(X).map(function(l){return"<tr><td>🌱 "+esc(X[l])+"</td>"+M.map(function(m,i){return"<td>"+mk(X[l],i+1)+"</td>"}).join("")+"</tr>"}).join("")+
'<tr><td><b>Total récolté (kg)</b></td>'+M.map(function(m,i){return"<td>"+(T[i+1]?Math.round(T[i+1]*10)/10:"")+"</td>"}).join("")+'</tr></table></div><div class="lg"><span><b style="background:var(--sky)"></b>Sous abri</span><span><b style="background:var(--leaf)"></b>Pleine terre</span><span>🧺 Récolté en '+y+'</span><span>🌱 Récolte estimée</span></div><p class="mut">Touchez une case de semis pour la changer : vide, sous abri, pleine terre, puis les deux. Touchez un nom pour modifier la plante. Les 🧺 viennent de l’onglet Récoltes, les 🌱 de vos semis en cours.</p>'}
function arm(b){if(b.dataset.arm)return true;var t=b.innerHTML;b.dataset.arm="1";b.textContent=b.classList.contains("pic")?"Sûr ?":"Confirmer ?";setTimeout(function(){b.dataset.arm="";b.innerHTML=t},4000);return false}

var EMO="🍅 🍆 🥔 🥕 🌽 🌶️ 🫑 🥒 🥬 🥦 🧄 🧅 🥜 🫘 🫘 🌰 🍄 🫛 🎃 🟣 🥗 🍎 🍏 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🌿 🍀 ☘️ 🌱 🌾 🪴 🌵 🌴 🌳 🌲 🍃 🍂 🍁 🌻 🌹 🌷 🌼 🌸 🌺 🪻 🪷 💐 🏵️ 🐝 🐞 🦋 🐛 🐌 🐓 🥚 🍯 🪱 🧺 🚿 💧 ☀️ 🌧️ 🪣 ❄️".split(" ");
var _nc=newCrop;
newCrop=function(i){_nc(i);var inp=$("#dlg [name=emo]");if(!inp)return;var box=document.createElement("div");box.className="ep";box.innerHTML=EMO.map(function(e){return'<button type="button" data-e="'+e+'">'+e+'</button>'}).join("");box.onclick=function(ev){var b=ev.target.closest("[data-e]");if(b)inp.value=b.dataset.e};inp.parentNode.appendChild(box)};
var cv="mois",wk=0,MKE="🐝 🐞 🦋 🐛 🐌 🐓 🥚 🍯 🪱 🧺 🚿 💧 ☀️ 🌧️ 🪣 ❄️".split(" ");
EMO=EMO.filter(function(e){return MKE.indexOf(e)<0});

function pick(list){var inp=$("#dlg [name=emo]");if(!inp)return;var box=document.createElement("div");box.className="ep";box.innerHTML=list.map(function(e){return'<button type="button" data-e="'+e+'">'+e+'</button>'}).join("");box.onclick=function(ev){var b=ev.target.closest("[data-e]");if(b)inp.value=b.dataset.e};inp.parentNode.appendChild(box)}
function newMark(o,date){S.marks=S.marks||[];F(o?"Modifier le repère":"Ajouter un repère",[{k:"emo",l:"Emoji",t:"text",v:val(o,"emo","🐝"),r:1},{k:"date",l:"Date",t:"date",v:val(o,"date",date||TODAY),r:1},{k:"txt",l:"Remarque (facultatif)",t:"text",v:val(o,"txt","")}],function(r){put("marks",o,r)},del("marks",o));pick(MKE)}
function week(){var d=new Date(TODAY+"T12:00:00");d.setDate(d.getDate()-(d.getDay()+6)%7+wk*7);var s0=iso(d),days=[];for(var i=0;i<7;i++)days.push(addD(s0,i));var mo=new Date(s0+"T12:00:00").getMonth()+1;
function it(e,t){return'<div class="wi"><span>'+e+'</span><span>'+t+'</span></div>'}
var h='<div class="sh"><h2>Semaine du '+fd(days[0])+' au '+fd(days[6])+'</h2></div><div class="row" style="justify-content:flex-start;margin:0 0 12px"><button data-a="wk" data-d="-1">‹ Précédente</button><button data-a="wk" data-d="0">Cette semaine</button><button data-a="wk" data-d="1">Suivante ›</button></div>';
days.forEach(function(dt){var L=[];
S.semis.forEach(function(s){var c=crop(s.nom);if(s.date==dt)L.push(it(em(s.nom),"Semis : "+esc(s.nom)));if(c&&s.st==0&&addD(s.date,c[4])==dt)L.push(it("🌱","Levée attendue : "+esc(s.nom)));if(c&&s.st<4&&addD(s.date,c[5])==dt)L.push(it("🧺","Récolte estimée : "+esc(s.nom)))});
S.plants.forEach(function(p){if(p.date==dt)L.push(it(em(p.nom),"Plantation : "+esc(p.nom)))});
S.recoltes.forEach(function(r){if(r.date==dt)L.push(it(em(r.nom),"Récolte : "+esc(r.nom)+" "+r.qty+" "+esc(r.unit)))});
S.taches.forEach(function(t){if(t.date==dt)L.push('<div class="wi"><input type="checkbox" '+(t.ok?"checked disabled":'data-a="tick" data-id="'+t.id+'"')+' aria-label="Terminée"><span class="'+(t.ok?"done":"")+'">'+esc(t.txt)+'</span></div>')});
(S.marks||[]).forEach(function(m){if(m.date==dt)L.push('<div class="wi"><button class="ct" data-a="editmark" data-id="'+m.id+'">'+esc(m.emo)+" "+esc(m.txt||"Repère")+'</button></div>')});
h+='<div class="card" style="'+(dt==TODAY?"border:2px solid var(--sun)":"")+'"><div class="sh"><b>'+new Date(dt+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"short"})+'</b><button data-a="addmark" data-date="'+dt+'">Repère</button></div>'+(L.join("")||'<div class="mut">Rien de prévu.</div>')+'</div>'});
return h+'<h3 style="margin:18px 0 8px">À semer en '+M[mo-1]+'</h3><div class="chips">'+C.filter(function(c){return c[2].indexOf(mo)>-1||c[3].indexOf(mo)>-1}).map(function(c){return'<button class="chip" data-a="sow" data-n="'+esc(c[0])+'">'+esc(c[1])+" "+esc(c[0])+"</button>"}).join("")+'</div>'}
var _cal=cal;
cal=function(){var tg='<div class="row" style="justify-content:flex-start;margin:0 0 12px"><button class="'+(cv=="mois"?"pri":"")+'" data-a="view" data-v="mois">Mois</button><button class="'+(cv=="sem"?"pri":"")+'" data-a="view" data-v="sem">Semaine</button><button data-a="addmark">Ajouter un repère</button></div>';
if(cv=="sem")return tg+week();
var y=now.getFullYear(),row='<tr><td>📌 Repères</td>'+M.map(function(m,i){return'<td>'+(S.marks||[]).filter(function(x){var d=new Date(x.date+"T12:00:00");return d.getFullYear()==y&&d.getMonth()==i}).map(function(x){return'<button class="ct" title="'+esc(x.txt||"")+'" data-a="editmark" data-id="'+x.id+'">'+esc(x.emo)+'</button>'}).join("")+"</td>"}).join("")+"</tr>";
return tg+_cal().replace('<tr><td><b>Total',row+'<tr><td><b>Total')};
V.cal=cal;
function fr(x){var c=crop(x.nom);return +x.ar||(c&&c[6])||0}
function WA(x){var f=fr(x);if(!f)return"";var d=due(x);return'<span class="mut">tous les '+f+' j · '+(diff(d)<0?'<span class="late">à arroser</span>':'prochain '+fd(d))+'</span><button data-a="water" data-id="'+x.id+'">🚿 Arrosé</button>'}
newCrop=function(i){var o=i!=null?C[i]:null;F(o?"Modifier la plante":"Ajouter une plante",[{k:"nom",l:"Nom",t:"text",v:o?o[0]:"",r:1},{k:"emo",l:"Emoji",t:"text",v:o?o[1]:"🌱"},{k:"ab",l:"Mois de semis sous abri (ex : 2,3,4)",t:"text",v:o?o[2].join(","):""},{k:"te",l:"Mois de semis en pleine terre",t:"text",v:o?o[3].join(","):""},{k:"ge",l:"Jours avant la levée",t:"number",v:o?o[4]:10},{k:"re",l:"Jours du semis à la récolte",t:"number",v:o?o[5]:90},{k:"ar",l:"Arrosage tous les … jours (vide = non suivi)",t:"number",v:o&&o[6]?o[6]:""}],function(r){var a=[r.nom,r.emo||"🌱",mois(r.ab),mois(r.te),+r.ge||10,+r.re||90,+r.ar||0];if(o){var on=C[i][0];C[i]=a;if(on!==a[0])renamePlant(on,a[0])}else C.push(a)},o?function(){C.splice(i,1)}:null);pick(EMO)};
newPlant=function(pid,o){F(o?"Modifier la plantation":"Nouvelle plantation",[{k:"nom",l:"Plante ou arbre",t:"text",v:val(o,"nom",""),list:1,r:1},{k:"pid",l:"Parcelle",t:"select",o:pOpts(),v:val(o,"pid",pid||(S.parcelles[0]||{}).id)},{k:"date",l:"Date de plantation",t:"date",v:val(o,"date",TODAY)},{k:"ar",l:"Arrosage tous les … jours (vide = réglage de la plante)",t:"number",v:val(o,"ar","")},{k:"note",l:"Remarque",t:"text",v:val(o,"note","")}].concat(o?[]:[{k:"cost",l:"Coût d’achat (€, facultatif)",t:"number",v:""}]),function(r){var c=+r.cost;delete r.cost;put("plants",o,r);if(c&&!o)addDep(c,"Plants",r.nom,r.date)},del("plants",o))};
function mk2(n,dt){var l=n.toLowerCase(),c=crop(n),s="";
if(S.semis.some(function(x){return x.nom.toLowerCase()==l&&x.date==dt}))s+="🌰";
if(S.recoltes.some(function(x){return x.nom.toLowerCase()==l&&x.date==dt}))s+="🧺";
if(c&&S.semis.some(function(x){return x.nom.toLowerCase()==l&&x.st<4&&addD(x.date,c[5])==dt}))s+="🌱";
if(S.arro&&S.arro[l+"|"+dt])s+="🚿";else if(S.plants.some(function(x){var u=due(x);return x.nom.toLowerCase()==l&&u&&(u==dt||(u<TODAY&&dt==TODAY))}))s+='<span style="opacity:.35">🚿</span>';
return s||"&nbsp;"}
var _wk0=week;
week=function(){var d0=new Date(TODAY+"T12:00:00");d0.setDate(d0.getDate()-(d0.getDay()+6)%7+wk*7);var days=[];for(var i=0;i<7;i++)days.push(addD(iso(d0),i));
var mt=S.meteo||{},J=["lun.","mar.","mer.","jeu.","ven.","sam.","dim."];
var T='<div class="wrap" style="margin:12px 0"><table style="min-width:480px"><tr><th>Jour</th>'+days.map(function(dt,i){return'<th class="'+(dt==TODAY?"now":"")+'">'+J[i]+"<br>"+new Date(dt+"T12:00:00").getDate()+"</th>"}).join("")+"</tr>"+
[["☀️","sun","Soleil"],["🌧️","rain","Pluie"],["❄️","gel","Gel"]].map(function(w){return"<tr><td>"+w[0]+" "+w[2]+"</td>"+days.map(function(dt){var on=(mt[dt]||{})[w[1]];return'<td data-a="met" data-k="'+w[1]+'" data-d="'+dt+'" title="'+w[2]+'"'+(on?' style="background:var(--leaf2)"':"")+'>'+(on?w[0]:"&nbsp;")+"</td>"}).join("")+"</tr>"}).join("")+
C.map(function(c,k){return'<tr><td><button class="ct" data-a="editcrop" data-i="'+k+'">'+esc(c[1])+" "+esc(c[0])+"</button></td>"+days.map(function(dt){var m=new Date(dt+"T12:00:00").getMonth()+1,a=c[2].indexOf(m)>-1,t=c[3].indexOf(m)>-1;return'<td data-a="arr" data-k="'+c[0].toLowerCase()+"|"+dt+'" class="'+(a?"a ":"")+(t?"t":"")+'">'+mk2(c[0],dt)+"</td>"}).join("")+"</tr>"}).join("")+
'</table></div><div class="lg" style="flex-wrap:wrap"><span><b style="background:var(--sky)"></b>Sous abri</span><span><b style="background:var(--leaf)"></b>Pleine terre</span><span>🌰 Semé</span><span>🧺 Récolté</span><span>🌱 Récolte estimée</span><span>🚿 Arrosage à faire</span></div><p class="mut">Touchez une case ☀️ 🌧️ ❄️ pour noter la météo du jour. En face d’une plante, touchez un jour pour noter que vous l’avez arrosée (🚿 pâle : arrosage prévu). Règle l’arrosage d’une plante dans sa fiche (calendrier ou plantation).</p>';
return _wk0().replace('Suivante ›</button></div>','Suivante ›</button></div>'+T)};
function lastW(n){var l=n.toLowerCase()+"|",m="";Object.keys(S.arro||{}).forEach(function(k){if(k.indexOf(l)==0){var d=k.slice(l.length);if(d>m)m=d}});return m}
function due(x){var f=fr(x);if(!f)return null;var b=x.last||x.date||TODAY,l=lastW(x.nom);if(l&&l>b)b=l;return addD(b,f)}
function wdays(){var d0=new Date(TODAY+"T12:00:00");d0.setDate(d0.getDate()-(d0.getDay()+6)%7+wk*7);var r=[];for(var i=0;i<7;i++)r.push(addD(iso(d0),i));return r}
var _wk1=week;
week=function(){return _wk1().replace('</table></div><div class="lg" style="flex-wrap:wrap">','</table></div>'+'<div class="lg" style="flex-wrap:wrap">')};
function newRec(n,o,u){F(o?"Modifier la récolte":"Nouvelle récolte",[{k:"nom",l:"Plante",t:"text",v:val(o,"nom",n||""),list:1,r:1},{k:"date",l:"Date",t:"date",v:val(o,"date",TODAY),r:1},{k:"qty",l:"Quantité",t:"number",v:val(o,"qty",""),r:1},{k:"unit",l:"Unité",t:"select",o:[["kg","kg"],["pièces","pièces"]],v:val(o,"unit",u||"kg")},{k:"note",l:"Remarque",t:"text",v:val(o,"note","")}],function(r){r.qty=+r.qty;put("recoltes",o,r)},del("recoltes",o))}
function recoltes(){var g={},keys=[];
S.recoltes.forEach(function(r){var k=r.nom.toLowerCase()+"|"+r.unit;if(!g[k]){g[k]={n:r.nom,u:r.unit,t:0,l:[]};keys.push(k)}g[k].t+=r.qty;g[k].l.push(r)});
keys.sort(function(a,b){return g[b].t-g[a].t});var mx=keys.length?g[keys[0]].t:1,rd=function(x){return Math.round(x*10)/10};
return'<div class="sh"><h2>Récoltes</h2><button class="pri" data-a="rec">Nouvelle récolte</button></div>'+
(keys.length?'<div class="card"><h3 style="margin-bottom:6px">Total par plante</h3>'+keys.map(function(k){var q=g[k];return'<div class="bar"><span>'+esc(em(q.n))+" "+esc(q.n)+'</span><div style="width:'+Math.max(4,q.t/mx*55)+'%"></div><em>'+rd(q.t)+" "+esc(q.u)+"</em></div>"}).join("")+"</div>":'<div class="empty">Aucune récolte notée. Chaque cueillette compte : ajoutez la première.</div>')+
keys.map(function(k){var q=g[k];return'<div class="card"><div class="sh"><h3>'+esc(em(q.n))+" "+esc(q.n)+' <span class="mut">'+rd(q.t)+" "+esc(q.u)+" · "+q.l.length+" jour"+(q.l.length>1?"s":"")+'</span></h3><button class="pri" data-a="recplus" data-n="'+esc(q.n)+'" data-u="'+esc(q.u)+'">Ajouter un jour</button></div>'+
q.l.sort(function(a,b){return a.date<b.date?1:-1}).map(function(r){return'<div class="item" style="margin:6px 0"><div class="grow">'+fd(r.date)+" "+r.date.slice(0,4)+" — <b>"+r.qty+" "+esc(r.unit)+"</b>"+(r.note?'<div class="mut">'+esc(r.note)+"</div>":"")+'</div><button data-a="edit" data-t="recoltes" data-id="'+r.id+'">Modifier</button><button class="del" data-a="delrec" data-id="'+r.id+'">Supprimer</button></div>'}).join("")+"</div>"}).join("")}
V.recoltes=recoltes;

/* ===== Fiches de plantes ===== */
var fv=null,fq="";
function FK(n){return String(n).toLowerCase().trim()}
function nrm(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function getF(n){var k=FK(n),o=Object.assign({},PL[k]||{},(S.fiches||{})[k]||{});if(!o.n)o.n=n;return o}
function inCal(n){return C.some(function(c){return FK(c[0])==FK(n)})}
function isOff(n,y){return((S.off||{})[FK(n)]||[]).indexOf(y)>-1}
function fem(n){var c=C.filter(function(c){return FK(c[0])==FK(n)})[0],f=getF(n);return c?c[1]:f.em||({"Arbre":"🌳","Arbuste":"🌿","Herbacée":"🌱","Grimpante":"🍇"}[(f.fo||[])[0]]||"🌱")}
function cd(t,h){return'<div class="ig"><h4>'+t+'</h4>'+h+'</div>'}
function tgs(a,c){return(a||[]).map(function(x){return'<span class="tg on '+(c||"")+'">'+esc(x)+'</span>'}).join("")}

function infog(f){var h="",fl=f.fl||[];
if(f.sun)h+=cd("Lumière",'<div class="sunrow">'+SUNO.map(function(i){return'<span class="ic'+(f.sun[i]?" on":"")+'" title="'+SUNH[i]+'">'+sunIc(i)+"<small>"+SUNN[i]+"</small></span>"}).join("")+"</div>");
if(f.eau)h+=cd("Besoin en eau",["Peu","Moyen","Beaucoup"].map(function(s,i){return'<span class="ic'+(f.eau[i]?" on":"")+'"><i style="height:'+(10+i*10)+'px"></i><small>'+s+"</small></span>"}).join(""));
if(f.sol)h+=cd("Sol",["Léger","Moyen","Lourd","Aquatique"].map(function(s,i){return'<span class="tg'+(f.sol[i]?" on":"")+'">'+s+"</span>"}).join("")+(f.ph?'<svg viewBox="0 0 200 34" width="100%" style="margin-top:6px"><rect x="0" y="8" width="200" height="8" rx="4" fill="var(--line)"/><rect x="'+((f.ph[0]-3)/6*200)+'" y="8" width="'+Math.max(6,(f.ph[1]-f.ph[0])/6*200)+'" height="8" rx="4" fill="var(--leaf)"/><text x="0" y="30">pH 3</text><text x="85" y="30">6</text><text x="180" y="30">9</text></svg><div class="mut">pH '+f.ph[0]+" à "+f.ph[1]+"</div>":""));
if(f.z)h+=cd("Rusticité",'<div class="big">Zone '+esc(f.z)+'</div><div class="mut">Plus le chiffre est bas, plus la plante résiste au froid.</div>');
var H=parseFloat(f.h),W=parseFloat(f.w);if(H&&W){var s=90/Math.max(H,W);h+=cd("Taille adulte",'<svg viewBox="0 0 200 110" width="100%"><line x1="10" y1="100" x2="190" y2="100" stroke="var(--line)" stroke-width="2"/><ellipse cx="100" cy="'+(100-H*s/2)+'" rx="'+Math.max(3,W*s/2)+'" ry="'+Math.max(3,H*s/2)+'" fill="var(--leaf)" opacity=".75"/></svg><div class="mut">Hauteur '+esc(f.h)+" m · largeur "+esc(f.w)+" m</div>")}
if(fl.length)h+=cd("Floraison",M.map(function(m,i){return'<span class="mo'+(fl.indexOf(i+1)>-1?" on":"")+'">'+m[0].toUpperCase()+"</span>"}).join("")+'<div class="mut">'+esc(f.flt||"")+(f.fc?" "+f.fc.join(", "):"")+"</div>");
if((f.fn||[]).length)h+=cd("Rôles au jardin",tgs(f.fn));
if((f.co||[]).length||f.me)h+=cd("Usages",((f.co||[]).length?'<div class="mut">Comestible</div>'+tgs(f.co):"")+(f.me?tgs(["Médicinal"]):""));
if((f.in||[]).length)h+=cd("À surveiller",tgs(f.in,"w"));
return h?'<div class="igs">'+h+"</div>":""}
var selm=0,SEL={};
function frow(n,mine){var f=getF(n),y=now.getFullYear(),o=isOff(n,y),e=esc(n),sl=selm&&!mine,nm=esc(ftl(f));
var tile='<div class="card item ftl">'+(sl?'<input type="checkbox" class="fck" data-sel="'+e+'"'+(SEL[FK(n)]?' checked':'')+' aria-label="Sélectionner">':'')+'<span class="em">'+(f.photo?'<img class="th" src="'+f.photo+'" alt="" loading="lazy" decoding="async">':fem(n))+'</span><div class="grow">'+(sl?'<button type="button" class="fnm" data-sel-t="'+e+'">'+nm+'</button>':'<button type="button" class="fnm" data-f="open" data-n="'+e+'" title="Ouvrir la fiche">'+nm+'</button>')+(o?' <span class="mut">(masquée en '+y+')</span>':'')+'<div class="mut">'+esc(f.l||"")+(f.z?" · zone "+zdot(f.z):"")+'</div></div></div>';
var opts=mine?'<button class="del" data-f="del" data-n="'+e+'" title="Renvoyer au catalogue">Retirer</button>':'<button class="ghost pic" data-f="add" data-n="'+e+'" title="Ajouter au calendrier" aria-label="Ajouter au calendrier">'+IC("calendar-plus")+'</button><button class="ghost pic" data-f="dup" data-n="'+e+'" title="Dupliquer la fiche (base pour une autre variété)" aria-label="Dupliquer la fiche">'+IC("copy")+'</button><button class="ghost pic fav'+((S.fav||{})[FK(n)]?' on':'')+'" data-f="fav" data-n="'+e+'" title="'+((S.fav||{})[FK(n)]?'Retirer des favoris':'Ajouter aux favoris')+'" aria-label="Favori">'+IC("star")+'</button>';
var opts2=mine?'':'<div class="card fopt"><button class="ghost pic" data-f="arch" data-n="'+e+'" title="Archiver" aria-label="Archiver">'+IC("archive")+'</button><button class="ghost pic" data-f="rm" data-n="'+e+'" title="Supprimer la fiche" aria-label="Supprimer la fiche">'+IC("trash-2")+'</button></div>';
return'<div class="prw'+(mine?'':' p3')+'" data-s="'+esc(nrm(n+" "+(f.t||"")+" "+(f.l||"")+" "+(f.e||"")+" "+(f.an||"")))+'">'+tile+'<div class="card fopt'+(mine?' fm':' fq')+'">'+opts+'</div>'+opts2+'</div>'}
function fiches(){if(fv)return fiche(fv);
var mine=C.map(function(c){return c[0]}),keys={};Object.keys(PL).concat(Object.keys(S.fiches||{})).forEach(function(k){keys[k]=getF(k).n});
var cat=Object.keys(keys).filter(function(k){return!inCal(keys[k])&&!(S.gone||{})[k]&&!isArch(keys[k])}).sort(function(a,b){return nrm(keys[a])<nrm(keys[b])?-1:1});
return'<div class="sh"><h2>Fiches de plantes</h2><button class="pri" data-f="new">Nouvelle fiche</button></div><input id="q" type="search" placeholder="Chercher une plante (nom, latin…)" value="'+esc(fq)+'"><h3 style="margin:8px 0">Dans mon calendrier ('+mine.length+')</h3>'+mine.map(function(n){return frow(n,1)}).join("")+'<h3 style="margin:18px 0 8px">Catalogue ('+cat.length+')</h3><p class="mut">Ajoutez une plante au calendrier pour l’y voir, retirez-la du calendrier pour la renvoyer ici.</p>'+cat.map(function(k){return frow(keys[k],0)}).join("")}
document.addEventListener("input",function(e){if(e.target.id!="q")return;fq=e.target.value;var v=nrm(fq);document.querySelectorAll("[data-s]").forEach(function(el){el.style.display=el.dataset.s.indexOf(v)>-1?"":"none"})});
document.addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(!b)return;var a=b.dataset.f,n=b.dataset.n;
if(a=="open"){fv=n;draw();window.scrollTo(0,0)}else if(a=="back"){fv=null;draw();window.scrollTo(0,0)}
else if(a=="new")fedit("",1);else if(a=="edit")fedit(n);
else if(a=="add"){if(!inCal(n)){var f=getF(n),cl=f.cal||{};C.push([f.n,fem(n),f.gs||cl.ab||[],f.gt||cl.te||[],cl.ge||14,cl.re||120,cl.ar||0])}save();draw()}
else if(a=="del"){var k0=FK(n),c0=C.filter(function(c){return FK(c[0])==k0})[0];if(c0){S.fiches=S.fiches||{};var inPL=Object.keys(PL).some(function(x){return FK(x)==k0}),o0=S.fiches[k0];if(!o0&&!inPL)o0=S.fiches[k0]={};if(o0){if(!o0.n)o0.n=c0[0];if(!o0.em)o0.em=c0[1];if(!o0.cal)o0.cal={ab:c0[2],te:c0[3],ge:c0[4],re:c0[5],ar:c0[6]}}if(S.gone)delete S.gone[k0]}C=S.cat=C.filter(function(c){return FK(c[0])!=k0});save();draw();toast("Plante renvoyée dans le catalogue.")}
else if(a=="off"){S.off=S.off||{};var y=+b.dataset.y,k=FK(n),l=S.off[k]||[];S.off[k]=l.indexOf(y)>-1?l.filter(function(x){return x!=y}):l.concat([y]);save();draw()}});
TABS.push(["fiches","📖","Fiches"]);V.fiches=fiches;
document.addEventListener("click",function(e){var b=e.target.closest("[data-tab]");if(b&&b.dataset.tab=="fiches")fv=null},true);
function hidList(y){var o=C.filter(function(c){return isOff(c[0],y)});return o.length?'<div class="card" style="margin-top:14px"><b>Masquées en '+y+'</b><div class="chips" style="margin-top:8px">'+o.map(function(c){return'<button class="chip" data-f="off" data-n="'+esc(c[0])+'" data-y="'+y+'">'+esc(c[1])+" "+esc(c[0])+" ↺</button>"}).join("")+"</div></div>":""}
var _cal2=cal;
cal=function(){var h=_cal2(),y=cv=="sem"?+wdays()[0].slice(0,4):now.getFullYear();C.forEach(function(c,k){if(isOff(c[0],y))h=h.replace(new RegExp('<tr><td><button class="ct" data-a="editcrop" data-i="'+k+'">[\\s\\S]*?</tr>'),"")});return h+(cv=="sem"?"":bloom(y))+hidList(y)};
V.cal=cal;


/* ===== Fiches modifiables case par case ===== */
var YN=[["1","Oui"],["0","Non"]];
function sy(k,l,v){return{k:k,l:l,t:"select",o:YN,v:v?"1":"0"}}
function tx(k,l,v,t){return{k:k,l:l,t:t||"text",v:v==null?"":v}}
function arr(s){return String(s||"").split(/[,;]+/).map(function(x){return x.trim()}).filter(Boolean)}
var CARDS={
sun:["Lumière",function(f){var s=f.sun||[];return[sy("a","Plein soleil ○ (plus de 5 h de soleil par jour)",s[0]),sy("d","Ombre légère ◔ (plus de 4 h de soleil par jour)",s[3]),sy("b","Ombre modérée ◐ (environ 1 à 3 h de soleil par jour)",s[1]),sy("c","Ombre ◕ (moins d’1 h de soleil par jour)",s[2]),sy("e","Ombre profonde ● (sous feuillage persistant)",s[4])]},function(r,o){o.sun=[r.a=="1",r.b=="1",r.c=="1",r.d=="1",r.e=="1"]}],
eau:["Besoin en eau",function(f){var s=f.eau||[];return[sy("a","Supporte peu d’eau ▁",s[0]),sy("b","Eau moyenne ▅",s[1]),sy("c","Beaucoup d’eau █",s[2]),tx("en","Note sur l’arrosage (selon l’âge, la saison, le drainage…) — une ligne commençant par * devient une puce",f.ean,"area")]},function(r,o){o.eau=[r.a=="1",r.b=="1",r.c=="1"];o.ean=r.en||""}],
sol:["Sol",function(f){var s=f.sol||[],p=f.ph||[];return[sy("a","Sol léger",s[0]),sy("b","Sol moyen",s[1]),sy("c","Sol lourd",s[2]),sy("d","Sol aquatique",s[3]),tx("p0","pH minimum",p[0],"number"),tx("p1","pH maximum",p[1],"number")]},function(r,o){o.sol=[r.a=="1",r.b=="1",r.c=="1",r.d=="1"];o.ph=r.p0!==""&&r.p1!==""?[+r.p0,+r.p1]:null}],
z:["Rusticité",function(f){return[tx("z","Zone de rusticité (ex : 4 ou 3b)",f.z)]},function(r,o){o.z=r.z}],
taille:["Taille adulte",function(f){return[tx("h","Hauteur (m)",f.h,"number"),tx("w","Largeur (m)",f.w,"number")]},function(r,o){o.h=r.h;o.w=r.w}],
flo:["Floraison",function(f){return[tx("m","Mois de floraison (ex : 7,8,9)",(f.fl||[]).join(",")),tx("t","Période en texte (ex : été, juillet à septembre)",f.flt)]},function(r,o){o.fl=mois(r.m);o.flt=r.t}],
fn:["Rôles au jardin",function(f){return[tx("v","Séparés par des virgules (ex : Fixateur d’azote, Couvre-sol, Haie, Pollinisateurs, Abri pour la faune)",(f.fn||[]).join(", "))]},function(r,o){o.fn=arr(r.v)}],
usg:["Usages",function(f){return[tx("c","Parties comestibles (ex : feuille, fruit, racine)",(f.co||[]).join(", ")),sy("m","Usage médicinal",f.me)]},function(r,o){o.co=arr(r.c);o.me=r.m=="1"}],
inc:["À surveiller",function(f){return[tx("v","Inconvénients (ex : Expansif, Poison, Épineux)",(f.in||[]).join(", "))]},function(r,o){o.in=arr(r.v)}],
id:["Identité",function(f){return[tx("l","Nom latin",f.l),tx("e","Nom anglais",f.e),tx("em","Emoji",f.em||fem(f.n)),tx("x","Exposition",f.expo),tx("c","Climat",f.clim)]},function(r,o){o.l=r.l;o.e=r.e;o.em=r.em;o.expo=r.x;o.clim=r.c}],
cul:["Culture",function(f){return[tx("a","Forme (arbre, arbuste, herbacée…)",(f.fo||[]).join(", ")),tx("b","Racines",(f.ra||[]).join(", ")),tx("d","Période de taille",(f.ta||[]).join(", ")),tx("e","Multiplication",(f.mu||[]).join(", "))]},function(r,o){o.fo=arr(r.a);o.ra=arr(r.b);o.ta=arr(r.d);o.mu=arr(r.e)}]};
[["desc","Description"],["sem","Semis et plantation"],["uti","Utilisations et associations"],["ent","Entretien"],["mul","Multiplication"],["mal","Maladies et parasites"],["rec","Récolte et conservation"],["esp","Différentes espèces"],["no","Notes"],["cu","Cultivars intéressants"]].forEach(function(t){CARDS[t[0]]=[t[1],function(f){return[tx("v",t[1],f[t[0]],"area")]},function(r,o){o[t[0]]=r.v}]});
function cardEdit(n,c){var f=getF(n),d=CARDS[c];if(!d)return;F(d[0]+" — "+esc(f.n),d[1](f),function(r){var k=FK(n);S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=f.n;d[2](r,o);if(o.em)C.forEach(function(x){if(FK(x[0])==k)x[1]=o.em})})}
document.addEventListener("click",function(e){var b=e.target.closest('[data-f="ed"]');if(b)cardEdit(b.dataset.n,b.dataset.c)});
function fedit(n,isNew){if(!isNew)return cardEdit(n,"id");F("Nouvelle fiche",[tx("n","Nom de la plante",""),tx("em","Emoji (facultatif)","🌱")],function(r){var k=FK(r.n);if(!k)return;S.fiches=S.fiches||{};if(S.gone)delete S.gone[k];S.fiches[k]=Object.assign(S.fiches[k]||{},{n:r.n.trim(),em:r.em||"🌱"});fv=r.n.trim()})}
var IGB={
sun:function(f){return(f.sun||[]).some(Boolean)?'<div class="sunrow">'+SUNO.map(function(i){return'<span class="ic'+(f.sun[i]?" on":"")+'" title="'+SUNH[i]+'">'+sunIc(i)+"<small>"+SUNN[i]+"</small></span>"}).join("")+"</div>":""},
eau:function(f){return(f.eau||[]).some(Boolean)?["Peu","Moyen","Beaucoup"].map(function(s,i){return'<span class="ic'+(f.eau[i]?" on":"")+'"><i style="height:'+(10+i*10)+'px"></i><small>'+s+"</small></span>"}).join(""):""},
sol:function(f){var a=(f.sol||[]).some(Boolean);return a||f.ph?(a?["Léger","Moyen","Lourd","Aquatique"].map(function(s,i){return'<span class="tg'+(f.sol[i]?" on":"")+'">'+s+"</span>"}).join(""):"")+(f.ph?'<svg viewBox="0 0 200 34" width="100%" style="margin-top:6px"><rect x="0" y="8" width="200" height="8" rx="4" fill="var(--line)"/><rect x="'+((f.ph[0]-3)/6*200)+'" y="8" width="'+Math.max(6,(f.ph[1]-f.ph[0])/6*200)+'" height="8" rx="4" fill="var(--leaf)"/><text x="0" y="30">pH 3</text><text x="85" y="30">6</text><text x="180" y="30">9</text></svg><div class="mut">pH '+f.ph[0]+" à "+f.ph[1]+"</div>":""):""},
z:function(f){return f.z?'<div class="big">Zone '+esc(f.z)+'</div><div class="mut">Plus le chiffre est bas, plus la plante résiste au froid.</div>':""},
taille:function(f){var H=parseFloat(f.h),W=parseFloat(f.w);if(!H&&!W)return"";var h=H||W,w=W||H,s=90/Math.max(h,w);return'<svg viewBox="0 0 200 110" width="100%"><line x1="10" y1="100" x2="190" y2="100" stroke="var(--line)" stroke-width="2"/><ellipse cx="100" cy="'+(100-h*s/2)+'" rx="'+Math.max(3,w*s/2)+'" ry="'+Math.max(3,h*s/2)+'" fill="var(--leaf)" opacity=".75"/></svg><div class="mut">'+(H?"Hauteur "+esc(f.h)+" m":"")+(H&&W?" · ":"")+(W?"largeur "+esc(f.w)+" m":"")+"</div>"},
flo:function(f){var fl=f.fl||[];return fl.length?M.map(function(m,i){return'<span class="mo'+(fl.indexOf(i+1)>-1?" on":"")+'">'+m[0].toUpperCase()+"</span>"}).join("")+'<div class="mut">'+esc(f.flt||"")+"</div>":""},
fn:function(f){return tgs(f.fn)},
usg:function(f){return((f.co||[]).length?'<div class="mut">Comestible</div>'+tgs(f.co):"")+(f.me?tgs(["Médicinal"]):"")},
inc:function(f){return tgs(f.in,"w")}};
function ecard(n,c,body,cls){return'<div class="ig ed" data-f="ed" data-c="'+c+'" data-n="'+esc(n)+'" role="button" tabindex="0"><h4>'+CARDS[c][0]+' <span class="pen"><svg class="i" aria-hidden="true"><use href="#i-pencil"/></svg></span></h4>'+(body||'<div class="ph">＋ Touchez pour remplir</div>')+"</div>"}
function fiche(n){var f=getF(n),k=FK(n),y=now.getFullYear(),c=inCal(n),o=isOff(n,y);
var rows=function(a){return a.map(function(t){return'<div class="fr"><b>'+t[0]+"</b>"+(t[1]?esc(t[1]):'<span class="mut">—</span>')+"</div>"}).join("")};
var idb=rows([["Famille",famTxt(f)],["Genre",f.gn],["Espèce",f.spc],["Variété ou cultivars",f.cvr],["Autres noms",f.an],["Nom anglais",f.e]]),
cub=culBody(f);
return'<button data-f="back">‹ Toutes les fiches</button><div class="sh" style="margin-top:14px"><div><h2>'+fem(n)+" "+esc(ftl(f))+' <button type="button" class="ghost" data-f="ed" data-c="id" data-n="'+esc(n)+'" title="Modifier le titre de la fiche" style="padding:2px 9px;font-size:.9rem;vertical-align:middle" aria-label="Modifier"><svg class="i" aria-hidden="true"><use href="#i-pencil"/></svg></button></h2>'+(ftl(f)!=f.n?'<div class="mut">Nom interne : '+esc(f.n)+'</div>':"")+'<div class="mut">Touchez une case pour la remplir ou la modifier.</div></div></div><div class="row" style="justify-content:flex-start;margin:0 0 4px">'+(c?'<button data-f="off" data-n="'+esc(n)+'" data-y="'+y+'">'+(o?"Afficher":"Masquer")+" en "+y+'</button><button class="del" data-f="del" data-n="'+esc(n)+'">Retirer du calendrier</button>':'<button class="pri" data-f="add" data-n="'+esc(n)+'">Ajouter au calendrier</button>')+"</div>"+
'<div class="igs">'+ecard(n,"id",idb)+ecard(n,"cul",cub)+Object.keys(IGB).filter(function(c){return["fn","uf","inc","lune","bio","cp","ent","va"].indexOf(c)<0}).map(function(c){return ecard(n,c,IGB[c](f))}).join("")+"</div>"+
'<div class="igs" style="grid-template-columns:1fr">'+["desc","uf","fn","uti","cp","rec","inc","ent","mal","bio","lune","no"].map(function(c){return ecard(n,c,IGB[c]?IGB[c](f):(f[c]?"<p style='margin:0;max-width:70ch;white-space:pre-line'>"+esc(f[c])+"</p>":""))}).join("")+"</div>"}



/* ===== Photos de fiches + fond du site ===== */
var phN="",pt="ph",pf=document.createElement("input");pf.type="file";pf.accept="image/*";pf.style.display="none";document.body.appendChild(pf);
function small(file,max,q,cb){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",q))};im.src=fr.result};fr.readAsDataURL(file)}
pf.onchange=function(){var f=pf.files[0];if(!f)return;
if(pt=="bg")small(f,1280,.7,function(d){try{localStorage.setItem("potager_bgimg",d);S.theme=S.theme||{};S.theme.img=1;save();applyTheme()}catch(e){alert("Image trop lourde pour être enregistrée.")}});
else small(f,320,.82,function(d){var k=FK(phN);S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=getF(phN).n;o.photo=d;save();draw()});pf.value=""};

var _fi=fiche;
fiche=function(n){var h=_fi(n),f=getF(n),e=esc(n),b=galBlock(n,f);return h.replace('</button><div class="sh"','</button>'+b+'<div class="sh"')};
document.addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(!b)return;var a=b.dataset.f;
if(a=="ph"){phN=b.dataset.n;pt="ph";pf.click()}else if(a=="phx"){var o=(S.fiches||{})[FK(b.dataset.n)];if(o){delete o.photo;save();draw()}}});
function hx(h){h=h.replace("#","");if(h.length==3)h=h.replace(/./g,"$&$&");return[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})}
function mixc(h,t,p){return"#"+hx(h).map(function(v){return Math.round(v+(t-v)*p).toString(16).padStart(2,"0")}).join("")}
function applyTheme(){var T=S.theme===undefined?{c:"#F6F2E8"}:(S.theme||{}),st=document.documentElement.style;["--bg","--card","--ink","--mute","--line","--leaf","--leaf2","--tom","--soil","--on-leaf"].forEach(function(n){st.removeProperty(n)});st.colorScheme="";
if(T.c){var r=hx(T.c),dk=(.299*r[0]+.587*r[1]+.114*r[2])/255<.5,v=dk?{"--bg":T.c,"--card":mixc(T.c,255,.08),"--ink":"#EAEFE4","--mute":"#A2AEA0","--line":mixc(T.c,255,.18),"--leaf":"#7FCB9C","--leaf2":mixc(T.c,255,.14),"--tom":"#EA8C70","--soil":"#C49A78","--on-leaf":"#0D1A11"}:{"--bg":T.c,"--card":(String(T.c).toUpperCase()=="#FFFFFF"?"#F7F4EC":mixc(T.c,255,.7)),"--ink":"#1E2A21","--mute":"#5C6759","--line":mixc(T.c,0,.12),"--leaf":"#2B6A47","--leaf2":"#E0EAD8","--tom":"#B5452C","--soil":"#7A5640","--on-leaf":"#FFFFFF"};for(var k in v)st.setProperty(k,v[k]);st.colorScheme=dk?"dark":"light"}
var im="";try{im=localStorage.getItem("potager_bgimg")||""}catch(e){}
document.documentElement.classList.toggle("bgimg",!!(T.img&&im));document.body.style.backgroundImage=T.img&&im?'url("'+im+'")':""}
var BG=[["Lin","#F6F2E8"],["Sauge","#DDE8DA"],["Ciel","#DCEBF5"],["Sable","#EFE6D6"],["Rose","#F3E1E6"],["Blanc","#FFFFFF"],["Forêt","#1B2B22"],["Nuit","#12161C"],["Terre","#2E241C"]];
function bgDlg(){var d=$("#dlg"),T=S.theme||{};d.innerHTML='<h3>Fond du site</h3><div class="sw">'+BG.map(function(c){return'<button type="button" data-bg="c" data-c="'+c[1]+'" title="'+c[0]+'" aria-label="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join("")+'</div><label>Couleur libre<input type="color" id="bgc" value="'+(T.c||"#f6f2e8")+'"></label><div class="row" style="justify-content:flex-start"><button type="button" data-bg="img">🖼️ Importer une image</button><button type="button" class="del" data-bg="noimg">Retirer l’image</button></div><div class="row"><button type="button" data-bg="auto">Automatique</button><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.showModal()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-bg]");if(!b)return;var a=b.dataset.bg;S.theme=S.theme||{};
if(a=="open")return bgDlg();
if(a=="c")S.theme.c=b.dataset.c;else if(a=="auto")S.theme={};else if(a=="noimg"){S.theme.img=0;try{localStorage.removeItem("potager_bgimg")}catch(x){}}else if(a=="img"){pt="bg";pf.click();return}
save();applyTheme()});
document.addEventListener("input",function(e){if(e.target.id=="bgc"){S.theme=S.theme||{};S.theme.c=e.target.value;save();applyTheme()}});
applyTheme();


/* ===== Suppression de fiches du catalogue ===== */
document.addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(!b)return;var a=b.dataset.f,k=FK(b.dataset.n||"");
if(a=="rm"){if(arm(b)){S.gone=S.gone||{};S.gone[k]=1;fv=null;save();draw()}}
else if(a=="restore"){delete (S.gone||{})[k];save();draw()}});
var _fs=fiches;
fiches=function(){var h=_fs();if(fv)return h;var g=Object.keys(S.gone||{}).filter(function(k){return!inCal(getF(k).n)});
return h+(g.length?'<div class="card" style="margin-top:18px"><b>Fiches supprimées ('+g.length+')</b><div class="chips" style="margin-top:8px">'+g.map(function(k){var f=getF(k);return'<button class="chip" data-f="restore" data-n="'+esc(f.n)+'">'+esc(f.n)+" ↺</button>"}).join("")+"</div></div>":"")};
V.fiches=fiches;
var _fi2=fiche;
fiche=function(n){var h=_fi2(n);return inCal(n)?h:h.replace('>Ajouter au calendrier</button>','>Ajouter au calendrier</button><button class="del" data-f="rm" data-n="'+esc(n)+'">Supprimer la fiche</button>')};



/* ############################################################
   BUDGET, BILAN ET PLAN DU JARDIN (socle)
   ############################################################ */
/* ===== Budget ===== */
var byr=now.getFullYear(),CATS=["Graines","Plants","Terreau et amendements","Outils et matériel","Arrosage","Autre"];
function eur(x){return(Math.round(x*100)/100).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"}
function addDep(c,cat,nom,date){S.depenses=S.depenses||[];S.depenses.push({id:uid(),date:date||TODAY,mt:c,cat:cat,nom:nom||"",type:"C"})}
function newDep(o){S.depenses=S.depenses||[];F(o?"Modifier la dépense":"Nouvelle dépense",[{k:"mt",l:"Montant (€)",t:"number",v:val(o,"mt",""),r:1},{k:"date",l:"Date",t:"date",v:val(o,"date",TODAY),r:1},{k:"cat",l:"Catégorie",t:"select",o:CATS.map(function(c){return[c,c]}),v:val(o,"cat","Graines")},{k:"nom",l:"Plante (vide = frais généraux)",t:"text",v:val(o,"nom",""),list:1},{k:"type",l:"Type",t:"select",o:[["C","Courante (de l’année)"],["D","Démarrage (achat initial)"]],v:val(o,"type","C")},{k:"note",l:"Remarque",t:"text",v:val(o,"note","")}],function(r){r.mt=+r.mt;r.nom=r.nom.trim();put("depenses",o,r)},del("depenses",o))}
function budget(){var y=byr,D=(S.depenses||[]).filter(function(d){return+d.date.slice(0,4)==y}),R=S.recoltes.filter(function(r){return+r.date.slice(0,4)==y}),P=S.prix||{},tot=0,dem=0,kg=0,pc=0,val=0,hasP=0,G={},cat={};
D.forEach(function(d){tot+=d.mt;if(d.type=="D")dem+=d.mt;cat[d.cat]=(cat[d.cat]||0)+d.mt;var k=FK(d.nom||"");(G[k]=G[k]||{n:d.nom||"",s:0,kg:0,pc:0,v:0}).s+=d.mt});
R.forEach(function(r){var k=FK(r.nom),g=G[k]=G[k]||{n:r.nom,s:0,kg:0,pc:0,v:0};if(r.unit=="kg"){kg+=r.qty;g.kg+=r.qty;if(P[k]){g.v+=r.qty*P[k];val+=r.qty*P[k];hasP=1}}else{pc+=r.qty;g.pc+=r.qty;if(S.prixp&&S.prixp[k]){g.v+=r.qty*S.prixp[k];val+=r.qty*S.prixp[k];hasP=1}}});
var rv=function(s,g){return g.kg>0?eur(s/g.kg)+"/kg":g.pc>0?eur(s/g.pc)+"/pièce":"—"},gen=G[""]||{s:0},keys=Object.keys(G).filter(function(k){return k}).sort(function(a,b){return G[b].s-G[a].s}),mx=Math.max.apply(null,Object.keys(cat).map(function(c){return cat[c]}).concat([1]));
var st=function(a,b){return'<div class="stat"><b>'+a+"</b><span>"+b+"</span></div>"};
return'<div class="sh"><h2>Budget</h2><button class="pri" data-b="add">Ajouter une dépense</button></div><div class="row" style="justify-content:flex-start;margin:0 0 12px"><button data-b="yr" data-d="-1">‹</button><b style="padding:8px 6px">'+y+'</b><button data-b="yr" data-d="1">›</button></div>'+
'<div class="stats" style="grid-template-columns:repeat(2,1fr)">'+st(eur(tot),"dépensé en "+y+" (dont "+eur(dem)+" de démarrage)")+st(kg?eur(tot/kg)+"/kg":pc?eur(tot/pc)+"/pièce":"—","coût de revient global"+(kg||pc?"":" (aucune récolte)"))+st(hasP?eur(val):"—","valeur de la récolte"+(hasP?"":" (réglez un prix de vente ci-dessous)"))+st(hasP?eur(val-tot):"—","solde : valeur − dépenses")+"</div>"+
(tot?'<div class="card" style="margin-top:12px"><h3 style="margin-bottom:6px">Dépenses par catégorie</h3>'+CATS.filter(function(c){return cat[c]}).map(function(c){return'<div class="bar"><span>'+c+'</span><div style="width:'+Math.max(4,cat[c]/mx*50)+'%"></div><em>'+eur(cat[c])+"</em></div>"}).join("")+"</div>":"")+
'<section><div class="sh"><h2>Par plante</h2></div>'+(keys.length||gen.s?'<div class="wrap"><table style="min-width:520px"><tr><th>Plante</th><th>Dépensé</th><th>Récolté</th><th>Coût de revient</th><th>Valeur</th></tr>'+keys.map(function(k){var g=G[k];return'<tr><td><button class="ct" data-b="prix" data-n="'+esc(g.n)+'" title="Régler le prix de vente">'+esc(em(g.n))+" "+esc(g.n)+"</button></td><td>"+eur(g.s)+"</td><td>"+(g.kg?Math.round(g.kg*10)/10+" kg":"")+(g.kg&&g.pc?" + ":"")+(g.pc?g.pc+" p.":"")+(!g.kg&&!g.pc?"—":"")+"</td><td>"+rv(g.s,g)+"</td><td>"+(g.v?eur(g.v):(g.kg||g.pc?'<span class="mut">prix ?</span>':"—"))+"</td></tr>"}).join("")+(gen.s?"<tr><td>🧰 Frais généraux</td><td>"+eur(gen.s)+"</td><td>—</td><td>—</td><td>—</td></tr>":"")+'</table></div><p class="mut">Les frais généraux restent à part, sans être répartis. Touchez le nom d’une plante pour régler son prix de vente, au kilo ou à la pièce, et calculer la valeur de sa récolte.</p>':'<div class="empty">Aucune dépense ni récolte en '+y+".</div>")+"</section>"+
'<section><div class="sh"><h2>Dépenses de '+y+"</h2></div>"+(D.length?D.slice().sort(function(a,b){return a.date<b.date?1:-1}).map(function(d){return'<div class="card item"><div class="grow"><b>'+eur(d.mt)+"</b> · "+esc(d.cat)+(d.type=="D"?" · démarrage":"")+'<div class="mut">'+fd(d.date)+" · "+(d.nom?esc(em(d.nom))+" "+esc(d.nom):"frais généraux")+(d.note?" · "+esc(d.note):"")+'</div></div><button data-b="edit" data-id="'+d.id+'">Modifier</button><button class="del" data-b="del" data-id="'+d.id+'">Supprimer</button></div>'}).join(""):'<div class="empty">Aucune dépense notée pour '+y+".</div>")+"</section>"}
document.addEventListener("click",function(e){var b=e.target.closest("[data-b]");if(!b)return;var a=b.dataset.b,id=b.dataset.id;
if(a=="add")newDep();else if(a=="edit")newDep((S.depenses||[]).filter(function(x){return x.id==id})[0]);
else if(a=="del"){if(arm(b)){S.depenses=S.depenses.filter(function(x){return x.id!=id});save();draw()}}
else if(a=="yr"){byr+=+b.dataset.d;draw()}
else if(a=="prix"){var k=FK(b.dataset.n);F("Prix de vente — "+esc(b.dataset.n),[{k:"p",l:"Prix de vente au kilo (€/kg)",t:"number",v:(S.prix||{})[k]||""},{k:"q",l:"Prix de vente à la pièce (€/pièce)",t:"number",v:(S.prixp||{})[k]||""}],function(r){S.prix=S.prix||{};S.prixp=S.prixp||{};if(+r.p)S.prix[k]=+r.p;else delete S.prix[k];if(+r.q)S.prixp[k]=+r.q;else delete S.prixp[k]})}});
TABS.push(["budget","💶","Budget"]);V.budget=budget;



/* ===== Titre modifiable ===== */
function setTitle(){var t=document.getElementById("ttl");if(t)t.innerHTML=esc(S.title||"Mon potager")+' <small style="font-size:.9rem;opacity:.4"><svg class="i" aria-hidden="true"><use href="#i-pencil"/></svg></small>';document.title=S.title||"Mon potager"}
document.addEventListener("click",function(e){if(e.target.closest("#ttl"))F("Nom du site",[{k:"t",l:"Titre affiché en haut de la page",t:"text",v:S.title||"Mon potager",r:1}],function(r){S.title=r.t.trim()||"Mon potager"})});
var _d6=draw;draw=function(){_d6();setTitle()};

/* ===== Bilan (infographies) ===== */
var bp="";

var CC=["#2B6A47","#B5452C","#E0A92B","#5B8DB8","#8A6BB0","#8C8C7A"];
function bilan(){var y=byr,D=(S.depenses||[]).filter(function(d){return+d.date.slice(0,4)==y}),R=S.recoltes.filter(function(r){return+r.date.slice(0,4)==y}),P=S.prix||{},Q=S.prixp||{},G={},tot=0,kg=0,pc=0,cat={},nm={};
function g(n){var k=FK(n);nm[k]=1;return G[k]=G[k]||{n:n,s:0,v:0}}
D.forEach(function(d){tot+=d.mt;cat[d.cat]=(cat[d.cat]||0)+d.mt;if(d.nom)g(d.nom).s+=d.mt});
R.forEach(function(r){var k=FK(r.nom),q=g(r.nom);if(r.unit=="kg"){kg+=r.qty;q.v+=r.qty*(P[k]||0)}else{pc+=r.qty;q.v+=r.qty*(Q[k]||0)}});
S.semis.forEach(function(s){if(+s.date.slice(0,4)==y&&s.st!=9)nm[FK(s.nom)]=1});
var val=0;Object.keys(G).forEach(function(k){val+=G[k].v});var rd=function(x){return Math.round(x*10)/10};
var st=function(a,b){return'<div class="stat"><b>'+a+"</b><span>"+b+"</span></div>"};
var h='<div class="sh"><h2>Bilan</h2></div><div class="row" style="justify-content:flex-start;margin:0 0 12px"><button data-b="yr" data-d="-1">‹</button><b style="padding:8px 6px">'+y+'</b><button data-b="yr" data-d="1">›</button></div><div class="stats" style="grid-template-columns:repeat(2,1fr)">'+st(rd(kg)+" kg"+(pc?" + "+pc+" p.":""),"récoltés")+st(Object.keys(nm).length,"plantes cultivées")+st(eur(tot),"dépensé")+st(val?eur(val-tot):"—","solde (valeur − dépenses)")+"</div>";
/* récoltes par mois */
var names=[],seen={};R.forEach(function(r){var k=FK(r.nom);if(!seen[k]){seen[k]=1;names.push(r.nom)}});
var RM=bp?R.filter(function(r){return FK(r.nom)==bp}):R,un=bp&&RM.length&&!RM.some(function(r){return r.unit=="kg"})?"pièces":"kg",mo=Array(12).fill(0);
RM.forEach(function(r){if(r.unit==un)mo[+r.date.slice(5,7)-1]+=r.qty});var mx=Math.max.apply(null,mo.concat([1e-9]));
h+='<div class="card" style="margin-top:12px"><div class="sh"><h3>Récoltes par mois ('+un+')</h3><select id="bp" style="width:auto;margin:0"><option value="">Toutes les plantes</option>'+names.map(function(n){return'<option value="'+esc(FK(n))+'"'+(FK(n)==bp?" selected":"")+">"+esc(n)+"</option>"}).join("")+'</select></div>'+(mo.some(Boolean)?'<svg viewBox="0 0 360 140" width="100%">'+mo.map(function(v,i){var hh=v/mx*95,x=8+i*29.5;return'<rect x="'+x+'" y="'+(112-hh)+'" width="22" height="'+hh+'" rx="3" fill="var(--leaf)"/>'+(v?'<text x="'+(x+11)+'" y="'+(108-hh)+'" text-anchor="middle">'+rd(v)+"</text>":"")+'<text x="'+(x+11)+'" y="130" text-anchor="middle">'+M[i][0].toUpperCase()+"</text>"}).join("")+"</svg>":'<div class="empty">Aucune récolte en '+y+".</div>")+(bp||!pc?"":'<div class="mut">Les '+pc+" pièces récoltées ne figurent pas sur ce graphique : choisissez une plante.</div>")+"</div>";
/* dépensé vs valeur */
var ks=Object.keys(G).filter(function(k){return G[k].s||G[k].v}).sort(function(a,b){return Math.max(G[b].s,G[b].v)-Math.max(G[a].s,G[a].v)}),m2=Math.max.apply(null,ks.map(function(k){return Math.max(G[k].s,G[k].v)}).concat([1]));
h+='<div class="card"><h3 style="margin-bottom:8px">Dépensé et valeur de la récolte, par plante</h3>'+(ks.length?ks.map(function(k){var q=G[k],so=q.v-q.s;return'<div style="margin:10px 0"><b>'+esc(em(q.n))+" "+esc(q.n)+'</b> <span class="'+(so<0&&q.v?"late":"")+'" style="float:right;font-weight:600;color:'+(q.v?(so>=0?"var(--leaf)":"var(--tom)"):"var(--mute)")+'">'+(q.v?(so>=0?"+":"")+eur(so):"prix ?")+'</span><div class="bar"><span>Dépensé</span><div style="width:'+Math.max(2,q.s/m2*55)+'%;background:var(--tom)"></div><em>'+eur(q.s)+'</em></div><div class="bar"><span>Valeur</span><div style="width:'+Math.max(2,q.v/m2*55)+'%"></div><em>'+eur(q.v)+"</em></div></div>"}).join(""):'<div class="empty">Ajoutez des dépenses et des prix de vente (onglet Budget).</div>')+"</div>";
/* anneau dépenses */
var cs=CATS.filter(function(c){return cat[c]}),C0=2*Math.PI*40,off=0;
h+='<div class="card"><h3 style="margin-bottom:8px">Répartition des dépenses</h3>'+(tot?'<div class="gd"><svg viewBox="0 0 120 120" class="dn"><g transform="rotate(-90 60 60)">'+cs.map(function(c,i){var l=cat[c]/tot*C0,s='<circle cx="60" cy="60" r="40" fill="none" stroke="'+CC[CATS.indexOf(c)]+'" stroke-width="20" stroke-dasharray="'+l+" "+(C0-l)+'" stroke-dashoffset="'+(-off)+'"/>';off+=l;return s}).join("")+'</g><text x="60" y="64" text-anchor="middle" style="font-size:11px;font-weight:700">'+eur(tot)+'</text></svg><div class="lgd" style="flex-direction:column">'+cs.map(function(c){return'<span><i style="background:'+CC[CATS.indexOf(c)]+'"></i>'+c+" · "+eur(cat[c])+" ("+Math.round(cat[c]/tot*100)+" %)</span>"}).join("")+"</div></div>":'<div class="empty">Aucune dépense en '+y+".</div>")+"</div>";
/* frise des semis */
var SM=S.semis.filter(function(s){return+s.date.slice(0,4)==y&&s.st!=9}).sort(function(a,b){return a.date<b.date?-1:1});
h+='<div class="card"><h3 style="margin-bottom:4px">Avancement des semis</h3><div class="mut">Le trait jaune marque la levée attendue, la barre pleine la progression jusqu’à la récolte.</div>'+(SM.length?SM.map(function(s){var c=crop(s.nom),p=c?Math.min(100,Math.max(0,-diff(s.date)/c[5]*100)):0;return'<div style="margin:12px 0"><b>'+esc(em(s.nom))+" "+esc(s.nom)+'</b> <span class="mut">'+ST[Math.min(s.st,3)]+"</span>"+(c?'<div class="tl"><div class="tf" style="width:'+p+'%"></div><i class="tk" style="left:'+(c[4]/c[5]*100)+'%"></i></div><div class="mut">semé '+fd(s.date)+" · levée "+fd(addD(s.date,c[4]))+" · récolte "+fd(addD(s.date,c[5]))+"</div>":'<div class="mut">semé '+fd(s.date)+" (plante hors calendrier : pas d’estimation)</div>")+"</div>"}).join(""):'<div class="empty">Aucun semis en '+y+".</div>")+"</div>";
return h}
document.addEventListener("change",function(e){if(e.target.id=="bp"){bp=e.target.value;draw()}});
TABS.push(["bilan","📊","Bilan"]);V.bilan=bilan;


/* ===== Bilan : cumul, arrosage/météo, plan des parcelles ===== */

function doy(d,y){return Math.round((new Date(d+"T12:00:00")-new Date(y,0,1,12))/864e5)}
function cumul(y){var t=0,p=[[0,0]],a=S.recoltes.filter(function(r){return r.unit=="kg"&&+r.date.slice(0,4)==y}).sort(function(a,b){return a.date<b.date?-1:1});
a.forEach(function(r){var d=doy(r.date,y);p.push([d,t]);t+=r.qty;p.push([d,t])});p.push([y==now.getFullYear()?doy(TODAY,y):365,t]);return{p:p,t:t}}
function extra(){var y=byr,h="",A=cumul(y),B=cumul(y-1),mx=Math.max(A.t,B.t,1e-9),X=function(d){return 8+d/365*344},Y=function(t){return 125-t/mx*105},ln=function(c,col,dash){return'<polyline fill="none" stroke="'+col+'" stroke-width="2.5" '+(dash?'stroke-dasharray="5 4" ':"")+'points="'+c.p.map(function(q){return X(q[0])+","+Y(q[1])}).join(" ")+'"/>'};
h+='<div class="card" style="margin-top:12px"><h3 style="margin-bottom:6px">Récolte cumulée (kg)</h3>'+(A.t||B.t?'<svg viewBox="0 0 360 150" width="100%"><line x1="8" y1="125" x2="352" y2="125" stroke="var(--line)"/>'+M.map(function(m,i){return'<text x="'+X(i*30.4+15)+'" y="141" text-anchor="middle">'+m[0].toUpperCase()+"</text>"}).join("")+(B.t?ln(B,"var(--mute)",1):"")+ln(A,"var(--leaf)")+'<text x="'+(X(A.p[A.p.length-1][0])-4)+'" y="'+(Y(A.t)-6)+'" text-anchor="end" style="font-weight:700;fill:var(--leaf)">'+Math.round(A.t*10)/10+" kg</text></svg><div class=\"lgd\"><span><i style=\"background:var(--leaf)\"></i>"+y+"</span><span><i style=\"background:var(--mute)\"></i>"+(y-1)+(B.t?" ("+Math.round(B.t*10)/10+" kg)":" (aucune donnée)")+"</span></div>":'<div class="empty">Aucune récolte en kg pour '+y+" ni "+(y-1)+".</div>")+"</div>";
var mt=S.meteo||{},ar={};Object.keys(S.arro||{}).forEach(function(k){ar[k.split("|")[1]]=1});var n={sun:0,rain:0,gel:0,arro:0},any=0,first="",last="",cells="";
for(var m=0;m<12;m++){for(var d=1;d<=new Date(y,m+1,0).getDate();d++){var dt=iso(new Date(y,m,d)),w=mt[dt]||{},a=w.arro||ar[dt],col="var(--line)";
if(w.sun){n.sun++;col="#E0A92B"}if(w.rain){n.rain++;col="#5B8DB8"}if(w.gel){n.gel++;col="#A9DCEB"}if(a)n.arro++;if(w.sun||w.rain||w.gel||a){any=1;if(!first)first=dt;last=dt}
cells+='<rect x="'+(22+(d-1)*11.1)+'" y="'+(m*13)+'" width="10" height="10" rx="2" fill="'+col+'"><title>'+fd(dt)+"</title></rect>"+(a?'<circle cx="'+(27+(d-1)*11.1)+'" cy="'+(m*13+5)+'" r="2.6" fill="#fff" stroke="var(--leaf)" stroke-width="1.4"/>':"")}
cells+='<text x="0" y="'+(m*13+9)+'">'+M[m].slice(0,3)+"</text>"}
var lim=y==now.getFullYear()?TODAY:y+"-12-31",run=0,best=0,bs="";if(first){for(var q=first;q<=lim;q=addD(q,1)){var z=mt[q]||{};if(z.rain||z.arro||ar[q])run=0;else{run++;if(run>best){best=run;bs=q}}}}
h+='<div class="card"><h3 style="margin-bottom:6px">Météo et arrosage de l’année</h3>'+(any?'<svg viewBox="0 0 370 160" width="100%">'+cells+'</svg><div class="lgd"><span><i style="background:#E0A92B"></i>Soleil</span><span><i style="background:#5B8DB8"></i>Pluie</span><span><i style="background:#A9DCEB"></i>Gel</span><span>◯ Arrosage</span></div><div class="chips2"><span>☀️ '+n.sun+" j</span><span>🌧️ "+n.rain+" j</span><span>❄️ "+n.gel+" j</span><span>🚿 "+n.arro+" j</span>"+(best>1?"<span>Plus longue période sans pluie ni arrosage : "+best+" j (jusqu’au "+fd(bs)+")</span>":"")+"</div>":'<div class="empty">Notez la météo et vos arrosages dans le calendrier (vue Semaine) pour remplir cette grille.</div>')+"</div>";
h+='<div class="card"><h3 style="margin-bottom:8px">Plan du jardin</h3>'+(S.parcelles.length?S.parcelles.map(function(p){var pl=S.plants.filter(function(x){return x.pid==p.id}),bg={Potager:"var(--leaf2)",Verger:"#EAD9B8",Serre:"#CFE4EE",Jardin:"#F0D9E2"}[p.type]||"var(--leaf2)";
return'<div class="pz" style="background:'+bg+';color:#1E2A21"><b>'+esc(p.nom)+'</b> <span style="opacity:.7;font-size:.85rem">'+esc(p.type)+" · "+pl.length+' plantation'+(pl.length>1?"s":"")+'</span><div class="pl" style="margin-top:8px">'+(pl.length?pl.map(function(x){var u=due(x),dry=u&&diff(u)<0,o=isOff(x.nom,y);return'<div class="pd'+(dry?" dry":"")+(o?" off":"")+'" title="'+esc(x.nom)+(dry?" : à arroser":"")+'">'+(x.photo?esc(em(x.nom)):esc(em(x.nom)))+"<small>"+esc(x.nom)+(dry?" 🚿":"")+"</small></div>"}).join(""):'<span style="opacity:.6;font-size:.85rem">Parcelle vide</span>')+"</div></div>"}).join("")+'<div class="mut">Bordure rouge : arrosage en retard. Pastille pâle : plante masquée cette année.</div>':'<div class="empty">Créez une parcelle dans l’onglet Jardin.</div>')+"</div>";
return h}
var _b8=bilan;bilan=function(){return _b8()+extra()};V.bilan=bilan;


/* ===== Plan du jardin déplaçable ===== */
var jv="plan",dg=null;

function newParc(o){F(o?"Modifier la parcelle":"Nouvelle parcelle",[{k:"nom",l:"Nom",t:"text",v:val(o,"nom",""),r:1},{k:"type",l:"Type",t:"select",o:[["Potager","Potager"],["Verger","Verger"],["Jardin","Jardin d’agrément"],["Serre","Serre"]],v:val(o,"type","Potager")},{k:"lg",l:"Largeur (m)",t:"number",v:val(o,"lg",4)},{k:"lo",l:"Longueur (m)",t:"number",v:val(o,"lo",3)}],function(r){r.lg=+r.lg||4;r.lo=+r.lo||3;put("parcelles",o,r)})}
function jplan(){var y=now.getFullYear(),ch=0;
var h=S.parcelles.map(function(p){var lg=p.lg||4,lo=p.lo||3,pl=S.plants.filter(function(x){return x.pid==p.id});
pl.forEach(function(x,i){if(x.x==null){x.x=Math.min(92,12+(i%5)*18);x.y=Math.min(90,15+Math.floor(i/5)*22);ch=1}});
return'<div class="card"><div class="sh"><h3>'+esc(p.nom)+' <span class="mut">'+esc(p.type)+" · "+lg+" × "+lo+' m</span></h3><div><button data-a="edit" data-t="parcelles" data-id="'+p.id+'">Modifier</button> <button class="pri" data-a="plant" data-id="'+p.id+'">Planter ici</button></div></div><div class="plan" style="aspect-ratio:'+lg+"/"+lo+";background-size:calc(100% / "+lg+") calc(100% / "+lo+')">'+pl.map(function(x){var u=due(x),dry=u&&diff(u)<0,w=parseFloat(getF(x.nom).w)||.5;return'<div class="pp'+(dry?" dry":"")+(isOff(x.nom,y)?" off":"")+'" data-id="'+x.id+'" style="left:'+x.x+"%;top:"+x.y+"%;width:"+Math.min(60,w/lg*100)+'%" title="'+esc(x.nom)+'">'+esc(em(x.nom))+'<i class="dp" data-a="dupe" data-id="'+x.id+'" title="Dupliquer">＋</i><small>'+esc(x.nom)+"</small></div>"}).join("")+'</div><div class="mut" style="margin-top:6px">Quadrillage : 1 m'+(pl.length?"":" · parcelle vide")+"</div></div>"}).join("");
if(ch)save();
return'<div class="sh"><h2>Jardin</h2><div><button data-a="parc">Nouvelle parcelle</button></div></div>'+(S.parcelles.length?'<p class="mut" style="margin-top:0">Glissez une plante pour la déplacer, touchez-la pour la modifier. Sa taille suit la largeur de sa fiche (0,5 m par défaut). Bordure rouge : arrosage en retard.</p>'+h:'<div class="empty">Créez une parcelle pour dessiner votre plan.</div>')}
var _j9=jardin;
jardin=function(){return'<div class="row" style="justify-content:flex-start;margin:0 0 10px"><button class="'+(jv=="plan"?"pri":"")+'" data-j="plan">Plan</button><button class="'+(jv=="liste"?"pri":"")+'" data-j="liste">Liste</button></div>'+(jv=="plan"?jplan():_j9())};
V.jardin=jardin;
document.addEventListener("click",function(e){var b=e.target.closest("[data-j]");if(b){jv=b.dataset.j;draw()}});
document.addEventListener("pointerdown",function(e){var el=e.target.closest(".pp");if(!el||e.target.closest(".dp"))return;dg={el:el,pl:el.parentNode,sx:e.clientX,sy:e.clientY,id:el.dataset.id,m:0};if(el.setPointerCapture&&e.pointerId!=null)try{el.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
document.addEventListener("pointermove",function(e){if(!dg)return;if(Math.hypot(e.clientX-dg.sx,e.clientY-dg.sy)>4)dg.m=1;if(!dg.m)return;var r=dg.pl.getBoundingClientRect();if(!r.width)return;dg.x=Math.min(98,Math.max(2,(e.clientX-r.left)/r.width*100));dg.y=Math.min(98,Math.max(2,(e.clientY-r.top)/r.height*100));dg.el.style.left=dg.x+"%";dg.el.style.top=dg.y+"%"});
function endDrag(){if(!dg)return;var p=by("plants",dg.id);if(p){if(dg.m&&dg.x!=null){p.x=Math.round(dg.x*10)/10;p.y=Math.round(dg.y*10)/10;save()}else if(!dg.m)newPlant(null,p)}dg=null}
document.addEventListener("pointerup",endDrag);document.addEventListener("pointercancel",function(){dg=null});


/* ===== Dupliquer une plantation ===== */

function dup(src,k){for(var i=0;i<k;i++){var c=Object.assign({},src,{id:uid()+i+1+Math.floor(Math.random()*1000)});delete c.last;if(src.x!=null){var n=S.plants.filter(function(p){return p.pid==src.pid&&FK(p.nom)==FK(src.nom)}).length;c.x=Math.min(95,src.x+7*n);c.y=Math.min(95,src.y+5*(n%4)+3)}S.plants.push(c)}}
newPlant=function(pid,o){F(o?"Modifier la plantation":"Nouvelle plantation",[{k:"nom",l:"Plante ou arbre",t:"text",v:val(o,"nom",""),list:1,r:1},{k:"pid",l:"Parcelle",t:"select",o:pOpts(),v:val(o,"pid",pid||(S.parcelles[0]||{}).id)},{k:"date",l:"Date de plantation",t:"date",v:val(o,"date",TODAY)},{k:"ar",l:"Arrosage tous les … jours (vide = réglage de la plante)",t:"number",v:val(o,"ar","")},{k:"note",l:"Remarque",t:"text",v:val(o,"note","")},{k:"nb",l:o?"Dupliquer : nombre de copies à ajouter":"Nombre d’exemplaires",t:"number",v:o?0:1}].concat(o?[]:[{k:"cost",l:"Coût d’achat total (€, facultatif)",t:"number",v:""}]),function(r){var c=+r.cost,n=Math.max(0,Math.floor(+r.nb)||0);delete r.cost;delete r.nb;
if(o){put("plants",o,r);dup(o,n)}else{r.id=uid();S.plants.push(r);dup(r,Math.max(1,n)-1);if(c)addDep(c,"Plants",r.nom,r.date)}},del("plants",o))};
document.addEventListener("click",function(e){var b=e.target.closest('[data-a="dupe"]');if(!b)return;var p=by("plants",b.dataset.id);if(p){dup(p,1);save();draw()}});


/* ===== Plantes reliées par choix (liste) ===== */
function loose(s){return nrm(s).replace(/[sx]$/,"")}
function same(a,b){return loose(a)==loose(b)}
function ensure(name){var n=String(name).trim();if(!n)return"";var c=C.filter(function(c){return same(c[0],n)})[0];if(c)return c[0];
var k=Object.keys(PL).concat(Object.keys(S.fiches||{})).filter(function(k){return same(getF(k).n,n)})[0];
if(k){var f=getF(k),cl=f.cal||{};C.push([f.n,fem(f.n),f.gs||cl.ab||[],f.gt||cl.te||[],cl.ge||14,cl.re||120,cl.ar||0]);return f.n}
var nn=n.charAt(0).toUpperCase()+n.slice(1);C.push([nn,"🌱",[],[],14,120,0]);return nn}
function relink(){var ch=0;[S.semis,S.plants,S.recoltes,S.depenses].forEach(function(a){(a||[]).forEach(function(r){if(!r.nom)return;var c=C.filter(function(c){return same(c[0],r.nom)})[0];if(c&&c[0]!==r.nom){r.nom=c[0];ch=1}})});if(ch)save()}
function renamePlant(old,nw){var o=FK(old),n=FK(nw);[S.semis,S.plants,S.recoltes,S.depenses].forEach(function(a){(a||[]).forEach(function(r){if(r.nom&&FK(r.nom)==o)r.nom=nw})});
if(o!=n){["fiches","off","prix","prixp","gone"].forEach(function(m){var x=S[m];if(x&&x[o]!==undefined){x[n]=x[o];delete x[o];if(m=="fiches"&&x[n])x[n].n=nw}});Object.keys(S.arro||{}).forEach(function(k){if(k.indexOf(o+"|")==0){S.arro[n+k.slice(o.length)]=1;delete S.arro[k]}})}}
var _F11=F;
F=function(title,fields,cb,dl){var pf=[];
fields=fields.reduce(function(a,f){if(!f.list){a.push(f);return a}pf.push(f);
var nm=C.map(function(c){return c[0]}).sort(function(x,y){return x.localeCompare(y,"fr")}),cur=f.v?(C.filter(function(c){return same(c[0],f.v)})[0]||[f.v])[0]:"",o=[["",f.r?"— Choisir dans la liste —":"Frais généraux (aucune plante)"]].concat(nm.map(function(n){return[n,fem(n)+" "+n]}));
if(cur&&nm.indexOf(cur)<0)o.push([cur,cur]);
a.push({k:f.k,l:f.l.replace(/\s*\(.*\)/,""),t:"select",o:o,v:cur});a.push({k:f.k+"_new",l:"Plante absente de la liste ? Tapez son nom",t:"text",v:""});return a},[]);
_F11(title,fields,function(r){pf.forEach(function(f){var t=(r[f.k+"_new"]||"").trim();delete r[f.k+"_new"];if(t)r[f.k]=ensure(t)});return cb(r)},dl);
pf.forEach(function(f){if(!f.r)return;var s=document.querySelector('#dlg [name="'+f.k+'"]'),t=document.querySelector('#dlg [name="'+f.k+'_new"]');if(s&&t){t.required=!s.value;s.addEventListener("change",function(){t.required=!s.value})}})};
var _d11=draw;draw=function(){relink();_d11()};



/* ############################################################
   ACCUEIL, RUSTICITÉ, SUIVI, ROTATION ET FAMILLES
   ############################################################ */
/* ===== Accueil : aujourd’hui + infographies ===== */

function quickWater(){F("Noter un arrosage",[{k:"nom",l:"Plante arrosée",t:"text",v:"",list:1,r:1},{k:"date",l:"Date",t:"date",v:TODAY,r:1}],function(r){S.arro=S.arro||{};S.arro[FK(r.nom)+"|"+r.date]=1;S.meteo=S.meteo||{};(S.meteo[r.date]=S.meteo[r.date]||{}).arro=1})}
document.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a;
if(a=="qw")quickWater();else if(a=="arrn"){S.arro=S.arro||{};S.arro[FK(b.dataset.n)+"|"+TODAY]=1;S.meteo=S.meteo||{};(S.meteo[TODAY]=S.meteo[TODAY]||{}).arro=1;save();draw()}});
home=function(){var mt=S.meteo||{},td=mt[TODAY]||{},y=now.getFullYear(),k0=Object.keys(S.arro||{}),ardays={};k0.forEach(function(k){ardays[k.split("|")[1]]=1});
/* arrosage du jour */
var need={},done={};S.plants.forEach(function(p){var f=fr(p);if(!f)return;var k=FK(p.nom),u=due(p);if(u&&diff(u)<=0&&!isOff(p.nom,y)){var q=need[k]=need[k]||{n:p.nom,late:0,c:0};q.c++;q.late=Math.max(q.late,-diff(u))}});
k0.forEach(function(k){if(k.split("|")[1]==TODAY)done[k.split("|")[0]]=1});
var nn=Object.keys(need).length,nd=Object.keys(done).length,tot=nn+nd,fr0=tot?nd/tot:1,CR=2*Math.PI*34;
var ring='<div class="rg"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="var(--leaf)" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+fr0*CR+" "+CR+'" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--ink)">'+(tot?nd+"/"+tot:"✓")+'</text></svg><div>'+(nn?Object.keys(need).map(function(k){var q=need[k];return'<div class="wi"><span>'+esc(em(q.n))+"</span><span>"+esc(q.n)+(q.c>1?" ×"+q.c:"")+(q.late>0?' <span class="late">'+q.late+" j de retard</span>":"")+'</span><button data-a="arrn" data-n="'+esc(q.n)+'">🚿</button></div>'}).join(""):'<div class="mut">'+(tot?"Tout est arrosé aujourd’hui 🎉":"Aucun arrosage prévu. Réglez une fréquence dans la fiche d’une plante.")+"</div>")+"</div></div>";
/* semaine */
var mon=addD(TODAY,-((now.getDay()+6)%7)),wk=[];for(var i=0;i<7;i++){var d=addD(mon,i),w=mt[d]||{},hv=S.recoltes.filter(function(r){return r.date==d}).length;wk.push('<div'+(d==TODAY?' class="td"':"")+">"+"LMMJVSD"[i]+"<br>"+(w.gel?"❄️":w.rain?"🌧️":w.sun?"☀️":"·")+"<br>"+(w.arro||ardays[d]?"🚿":"·")+"<br>"+(hv?"🧺"+hv:"·")+"</div>")}
/* cumul */
var A=cumul(y),B=cumul(y-1),mx=Math.max(A.t,B.t,1e-9),X=function(d){return 2+d/365*196},Yy=function(t){return 52-t/mx*46},pl=function(c,col,da){return'<polyline fill="none" stroke="'+col+'" stroke-width="2.5" '+(da?'stroke-dasharray="4 3" ':"")+'points="'+c.p.map(function(q){return X(q[0])+","+Yy(q[1])}).join(" ")+'"/>'};
/* semis par étape */
var sm=[0,0,0,0],sc=["#9CC3D5","#E0A92B","#8A6BB0","#2B6A47"];S.semis.forEach(function(s){if(s.st<4)sm[s.st]++});var st=sm[0]+sm[1]+sm[2]+sm[3];
/* prochaines récoltes */
var nx=S.semis.filter(function(s){var c=crop(s.nom);return c&&s.st<4&&diff(addD(s.date,c[5]))<=45}).sort(function(a,b){return addD(a.date,crop(a.nom)[5])<addD(b.date,crop(b.nom)[5])?-1:1}).slice(0,4);
var fl=C.filter(function(c){return!isOff(c[0],y)&&(getF(c[0]).fl||[]).indexOf(MO)>-1}),sow=C.filter(function(c){return!isOff(c[0],y)&&(c[2].indexOf(MO)>-1||c[3].indexOf(MO)>-1)}),ev=events();
var kg=0;S.recoltes.forEach(function(r){if(+r.date.slice(0,4)==y&&r.unit=="kg")kg+=r.qty});
return'<div class="sh"><h2>Aujourd’hui</h2></div><div class="qa"><button data-a="qw">🚿 Arroser</button><button data-a="rec">🧺 Récolter</button><button data-a="sow">🌱 Semer</button><button data-b="add">💶 Dépense</button><button data-a="gotask">✔️ Tâches</button></div>'+
'<div class="card" style="margin-top:12px"><b>Météo du jour</b> <span class="mut">'+now.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+'</span><div class="mt">'+[["☀️","sun","Soleil"],["🌧️","rain","Pluie"],["❄️","gel","Gel"]].map(function(m){return'<button class="'+(td[m[1]]?"on":"")+'" data-a="met" data-k="'+m[1]+'" data-d="'+TODAY+'">'+m[0]+" "+m[2]+"</button>"}).join("")+"</div></div>"+
semainier()+'<div class="hg">'+cd("Arrosage du jour",ring)+
cd("Récolte de l’année",'<div class="big">'+Math.round(kg*10)/10+' kg</div>'+(A.t||B.t?'<svg viewBox="0 0 200 60" width="100%"><line x1="2" y1="52" x2="198" y2="52" stroke="var(--line)"/>'+(B.t?pl(B,"var(--mute)",1):"")+pl(A,"var(--leaf)")+"</svg>":'<div class="mut">Aucune récolte pour le moment.</div>')+'<div class="mut">'+(B.t?"Année précédente : "+Math.round(B.t*10)/10+" kg (pointillés)":"")+"</div>")+
cd("Semis en cours",st?'<div class="mb">'+sm.map(function(n,i){return n?'<i style="width:'+n/st*100+"%;background:"+sc[i]+'"></i>':""}).join("")+'</div><div class="lgd">'+ST.map(function(s,i){return'<span><i style="background:'+sc[i]+'"></i>'+s+" · "+sm[i]+"</span>"}).join("")+"</div>":'<div class="mut">Aucun semis en cours.</div>')+
PR(nx)+
cd("En fleur en "+M[MO-1],fl.length?tgs(fl.map(function(c){return"🌸 "+c[0]})):'<div class="mut">Aucune plante de votre calendrier ne fleurit ce mois-ci.</div>')+
cd("À repiquer en "+M[MO-1],TRC())+cd("À semer en "+M[MO-1],sow.length?'<div class="chips">'+sow.map(function(c){return'<button class="chip" data-a="sow" data-n="'+esc(c[0])+'">'+esc(c[1])+" "+esc(c[0])+"</button>"}).join("")+"</div>":'<div class="mut">Rien à semer ce mois-ci.</div>')+"</div>"+
TK()};
V.home=home;


/* ===== Cycle de culture dans les fiches + accueil détaillé ===== */

var _gf=getF;
getF=function(n){var o=_gf(n),c=C.filter(function(c){return FK(c[0])==FK(n)})[0];if(c){o.gs=c[2];o.gt=c[3]}else if(o.cal){if(o.gs==null)o.gs=o.cal.ab||[];if(o.gt==null)o.gt=o.cal.te||[]}return o};
function band(m,t,c){m=m||[];return M.map(function(x,i){return'<span class="mo '+c+(m.indexOf(i+1)>-1?" on":"")+'">'+x[0].toUpperCase()+"</span>"}).join("")+(t?'<div class="mut">'+esc(t)+"</div>":"")}
function syncCal(n,idx,m){C.forEach(function(c){if(FK(c[0])==FK(n))c[idx]=m})}
[["gs","Germer en serre","s",2,"Mois (ex : 2,3,4)","Précisions (température, durée, godets…)"],["gt","Germer en pleine terre","t",3,"Mois (ex : 5,6)","Précisions (profondeur, écartement…)"],["tr","Repiquer","p",0,"Mois (ex : 5)","Précisions (taille des plants, distance…)"],["rc","Récolter","r",0,"Mois (ex : 8,9,10)","Précisions (maturité, fréquence…)"]].forEach(function(t){var k=t[0];
CARDS[k]=[t[1],function(f){return[tx("m",t[4],(f[k]||[]).join(",")),tx("t",t[5],f[k+"t"])]},function(r,o){o[k]=mois(r.m);o[k+"t"]=r.t;if(t[3])syncCal(o.n,t[3],o[k])}];
IGB[k]=function(f){return(f[k]||[]).length||f[k+"t"]?band(f[k],f[k+"t"],t[2]):""}});
var IG0=IGB;IGB={};["sun","eau","sol","z","taille","flo","gs","gt","tr","rc","fn","inc"].forEach(function(k){IGB[k]=IG0[k]});
function bloom(y){var rows=C.filter(function(c){if(isOff(c[0],y))return false;var f=getF(c[0]);return(f.fl||[]).length||(f.tr||[]).length||(f.rc||[]).length||(f.eg||[]).length});if(!rows.length)return"";
return'<div class="sh" style="margin-top:22px"><h2>Floraison, repiquage, récolte, égrenage</h2></div><div class="wrap"><table><tr><th>Plante</th>'+M.map(function(m){return"<th>"+m+"</th>"}).join("")+"</tr>"+rows.map(function(c){var f=getF(c[0]);return"<tr><td>"+esc(c[1])+" "+esc(c[0])+"</td>"+M.map(function(m,i){var s=((f.fl||[]).indexOf(i+1)>-1?"🌸":"")+((f.tr||[]).indexOf(i+1)>-1?"🪴":"")+((f.rc||[]).indexOf(i+1)>-1?"🧺":"")+((f.eg||[]).indexOf(i+1)>-1?"🌾":"");return"<td"+(s?' style="background:var(--leaf2)"':"")+">"+(s||"&nbsp;")+"</td>"}).join("")+"</tr>"}).join("")+'</table></div><div class="lgd"><span>🌸 Floraison</span><span>🪴 Repiquage</span><span>🧺 Récolte</span><span>🌾 Égrenage</span></div><p class="mut">Ces mois se règlent dans la fiche de chaque plante. Les semis sous abri et en pleine terre colorent le tableau du dessus.</p>'}
/* accueil */
function semainier(){var mon=addD(TODAY,-((now.getDay()+6)%7)),mt=S.meteo||{},ev=events(),J=["lun.","mar.","mer.","jeu.","ven.","sam.","dim."],h="";
for(var i=0;i<7;i++){var d=addD(mon,i),w=mt[d]||{},L=[];
S.taches.forEach(function(t){if(t.date==d)L.push('<label><input type="checkbox" data-a="tgl" data-id="'+t.id+'"'+(t.ok?" checked":"")+'><span class="'+(t.ok?"done":"")+'">'+esc(t.txt)+"</span></label>")});
ev.forEach(function(x){if(!x.id&&x.d==d)L.push("<div>"+x.e+" "+esc(x.t)+"</div>")});
(S.marks||[]).forEach(function(m){if(m.date==d)L.push("<div>"+esc(m.emo)+" "+esc(m.txt||"")+"</div>")});
h+='<div class="sd'+(d==TODAY?" td":"")+'"><div class="dn2">'+J[i]+"<b>"+new Date(d+"T12:00:00").getDate()+'</b></div><div>'+[["☀️","sun","Soleil"],["🌧️","rain","Pluie"],["❄️","gel","Gel"]].map(function(m){return'<button class="'+(w[m[1]]?"on":"")+'" title="'+m[2]+'" aria-label="'+m[2]+'" data-a="met" data-k="'+m[1]+'" data-d="'+d+'">'+m[0]+"</button>"}).join(" ")+'</div><div class="ev">'+(L.join("")||'<span class="mut">—</span>')+"</div></div>"}
return'<div class="card" style="margin-top:12px"><div class="sh"><h3>Semainier · du '+fd(mon)+" au "+fd(addD(mon,6))+'</h3></div><div class="mut" style="margin-bottom:6px">Touchez ☀️ 🌧️ ❄️ pour noter la météo de chaque jour.</div>'+h+"</div>"}
function PR(nx){var y=now.getFullYear(),nm=MO%12+1,a=C.filter(function(c){return!isOff(c[0],y)&&(getF(c[0]).rc||[]).indexOf(MO)>-1}),b=C.filter(function(c){return!isOff(c[0],y)&&(getF(c[0]).rc||[]).indexOf(nm)>-1&&(getF(c[0]).rc||[]).indexOf(MO)<0}),
t=nx.map(function(s){var c=crop(s.nom),d=addD(s.date,c[5]),p=Math.min(100,Math.max(0,-diff(s.date)/c[5]*100));return'<div style="margin:6px 0"><b>'+esc(em(s.nom))+" "+esc(s.nom)+' <span class="mut">semis · '+(diff(d)<=0?"prêt":"dans "+diff(d)+" j")+'</span></b><div class="tl"><div class="tf" style="width:'+p+'%"></div></div></div>'}).join("");
return cd("Prochaines récoltes",t+(a.length?'<div class="mut">Ce mois-ci (calendrier de culture)</div>'+tgs(a.map(function(c){return"🧺 "+c[0]})):"")+(b.length?'<div class="mut" style="margin-top:6px">Le mois prochain</div>'+tgs(b.map(function(c){return c[0]})):"")||'<div class="mut">Rien à récolter bientôt. Renseignez « Récolter » dans la fiche d’une plante, ou notez un semis, pour la voir ici.</div>')}
function TRC(){var y=now.getFullYear(),a=C.filter(function(c){return!isOff(c[0],y)&&(getF(c[0]).tr||[]).indexOf(MO)>-1});return a.length?tgs(a.map(function(c){return"🪴 "+c[0]})):'<div class="mut">Aucun repiquage ce mois-ci. Renseignez « Repiquer » dans la fiche d’une plante.</div>'}
function TK(){var T=S.taches.slice().sort(function(a,b){return a.ok-b.ok||(a.date<b.date?-1:1)}),op=T.filter(function(t){return!t.ok}),dn=T.filter(function(t){return t.ok}).slice(-5);
return'<div class="card" id="tasks" style="margin-top:12px"><h3 style="margin-bottom:8px">Tâches</h3><div style="display:flex;gap:6px;flex-wrap:wrap"><input id="nt" placeholder="Nouvelle tâche (ex : tailler les tomates)" style="flex:1 1 180px;margin:0"><input id="ntd" type="date" aria-label="Date de la tâche" value="'+TODAY+'" style="width:auto;margin:0"><button class="pri" data-a="addtask">Ajouter</button></div>'+
(op.length?op.map(function(t){return'<div class="tkr"><input type="checkbox" data-a="tgl" data-id="'+t.id+'" aria-label="Terminée"><div class="grow">'+esc(t.txt)+'<div class="mut">'+fd(t.date)+" · "+rel(t.date)+'</div></div><button data-a="edit" data-t="taches" data-id="'+t.id+'">Modifier</button><button class="del" data-a="deltask" data-id="'+t.id+'">Supprimer</button></div>'}).join(""):'<div class="empty" style="margin-top:10px">Aucune tâche en cours.</div>')+
(dn.length?'<div class="mut" style="margin:10px 0 2px">Terminées</div>'+dn.map(function(t){return'<div class="tkr"><input type="checkbox" checked data-a="tgl" data-id="'+t.id+'" aria-label="Rouvrir"><div class="grow done">'+esc(t.txt)+'</div><button class="del" data-a="deltask" data-id="'+t.id+'">Supprimer</button></div>'}).join(""):"")+"</div>"}
function addTask(){var t=$("#nt"),d=$("#ntd");if(!t||!t.value.trim())return;S.taches.push({id:uid(),txt:t.value.trim(),date:d&&d.value||TODAY,ok:0});save();draw()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a;
if(a=="addtask")addTask();else if(a=="tgl"){var t=by("taches",b.dataset.id);if(t){if(t.ok)tkUndo(t);else tkDone(t)}}else if(a=="gotask"){var c=$("#tasks");if(c){c.scrollIntoView({behavior:"smooth"});var i=$("#nt");if(i)i.focus()}}});
document.addEventListener("keydown",function(e){if(e.key=="Enter"&&e.target.id=="nt")addTask()});


/* ===== Zones de rusticité (d'après l'image fournie) ===== */
var ZN=[["1a","#D8D5FE",-60,-55,-51,-48],["1b","#C2C4F2",-55,-50,-48,-46],["2a","#ABACD9",-50,-45,-46,-43],["2b","#EBB0EB",-45,-40,-43,-40],["3a","#E290EE",-40,-35,-40,-37],["3b","#CF7DDB",-35,-30,-37,-34],["4a","#A66BFD",-30,-25,-34,-32],["4b","#5C73EE",-25,-20,-32,-29],["5a","#72A0FF",-20,-15,-29,-26],["5b","#5EC8E1",-15,-10,-26,-23],["6a","#49B84A",-10,-5,-23,-21],["6b","#77C657",-5,0,-21,-18],["7a","#ACD569",0,5,-18,-15],["7b","#CFDA70",5,10,-15,-12],["8a","#ECDA84",10,15,-12,-9],["8b","#E9CA58",15,20,-9,-7],["9a","#DBB54F",20,25,-7,-4],["9b","#F7B577",25,30,-4,-1],["10a","#EB9B37",30,35,-1,2],["10b","#E7771D",35,40,2,4],["11a","#E85520",40,45,4,7],["11b","#E98366",45,50,7,10],["12a","#D6594F",50,55,10,13],["12b","#B55027",55,60,13,16],["13a","#AB6F2F",60,65,16,18],["13b","#C3905D",65,70,18,21]];

function tc(hex){var r=hx(hex);return(.299*r[0]+.587*r[1]+.114*r[2])/255>.58?"#111":"#fff"}
function mn(x){return String(x).replace("-","−")}
function zrange(z){var m=/^(\d{1,2})([ab])?(\+)?$/i.exec(String(z||"").trim());if(!m||+m[1]<1||+m[1]>13)return null;var n=+m[1],l=(m[2]||"").toLowerCase(),a=ZN[(n-1)*2],b=ZN[(n-1)*2+1],Z=l=="a"?[a]:l=="b"?[b]:[a,b];
return{n:n,l:l,plus:!!m[3],lab:n+l+(m[3]||""),Z:Z,fa:Z[0][2],fb:Z[Z.length-1][3],ca:Z[0][4],cb:Z[Z.length-1][5],pos:l=="a"?(n-1)*2+.5:l=="b"?(n-1)*2+1.5:(n-1)*2+1,bg:Z.length>1?"linear-gradient(90deg,"+Z[0][1]+","+Z[1][1]+")":Z[0][1],fg:tc(Z[0][1])}}
IGB.z=function(f){var r=zrange(f.z);if(!r)return f.z?'<div class="big">Zone '+esc(f.z)+"</div>":"";
var W=260,X=function(p){return 10+p/26*W},g=ZN.map(function(z,i){return'<stop offset="'+((i+.5)/26*100)+'%" stop-color="'+z[1]+'"/>'}).join(""),x=X(r.pos);
var svg='<svg viewBox="0 0 280 74" width="100%"><defs><linearGradient id="zg">'+g+'</linearGradient></defs><rect x="10" y="20" width="'+W+'" height="28" rx="14" fill="url(#zg)"/>'+
[1,2,3,4,5,6,7,8,9,10,11,12,13].map(function(n){var cx=X((n-1)*2+1),on=n==r.n;return'<circle cx="'+cx+'" cy="34" r="'+(on?10:7.5)+'" fill="#fff" stroke="'+(on?"#222":"none")+'" stroke-width="1.5"/><text x="'+cx+'" y="'+(on?38:37.5)+'" text-anchor="middle" style="font-size:'+(on?11:9)+'px;font-weight:700;fill:#222">'+n+"</text>"}).join("")+
'<polygon points="'+(x-7)+",3 "+(x+7)+",3 "+x+',17" fill="#D62B2B"/><polygon points="'+(x-7)+",65 "+(x+7)+",65 "+x+',51" fill="#D62B2B"/></svg>';
return'<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span class="zb" style="background:'+r.bg+";color:"+r.fg+'">'+esc(r.lab)+'</span><div class="mut">Minimum d’hiver<br><b style="color:var(--ink)">'+mn(r.ca)+" à "+mn(r.cb)+' °C</b> ('+mn(r.fa)+" à "+mn(r.fb)+" °F)</div></div>"+svg+'<div class="mut" style="display:flex;justify-content:space-between"><span>−51 °C</span><span>+21 °C</span></div>'+(r.plus?'<div class="mut">Le « + » indique une plante rustique au-delà de cette zone.</div>':"")+'<div class="mut">Plus le chiffre est bas, plus la plante résiste au froid.</div>'};
CARDS.z=["Rusticité",function(f){var o=[["","— Non renseignée —"]],v=String(f.z||"");for(var n=1;n<=13;n++){var a=ZN[(n-1)*2],b=ZN[(n-1)*2+1];o.push([""+n,"Zone "+n+" · "+mn(a[4])+" à "+mn(b[5])+" °C"]);o.push([n+"a","Zone "+n+"a · "+mn(a[4])+" à "+mn(a[5])+" °C"]);o.push([n+"b","Zone "+n+"b · "+mn(b[4])+" à "+mn(b[5])+" °C"])}
o.push(["1+","Zone 1+ · très rustique"]);if(v&&!o.some(function(x){return x[0]==v}))o.push([v,v]);return[{k:"z",l:"Zone de rusticité (touchez une couleur ou choisissez dans la liste)",t:"select",o:o,v:v}]},function(r,o){o.z=r.z}];
var _ce14=cardEdit;
cardEdit=function(n,c){_ce14(n,c);if(c!="z")return;var s=document.querySelector('#dlg [name="z"]');if(!s)return;var b=document.createElement("div");b.className="zsw";b.innerHTML=ZN.map(function(z){return'<button type="button" data-zz="'+z[0]+'" title="'+z[0]+" · "+mn(z[4])+" à "+mn(z[5])+' °C" style="background:'+z[1]+";color:"+tc(z[1])+'">'+z[0]+"</button>"}).join("");b.onclick=function(e){var t=e.target.closest("[data-zz]");if(t)s.value=t.dataset.zz};s.parentNode.appendChild(b)};


/* ===== Rusticité : plusieurs zones, sans barre ===== */
function ztoks(z){return String(z||"").split(/[,;\s]+/).filter(Boolean)}
function zdot(z){var r=ztoks(z).map(function(t){var q=zrange(t);return q?'<span class="zd" style="background:'+q.bg+";color:"+q.fg+'">'+esc(q.lab)+"</span>":esc(t)});return r.join(" ")}
IGB.z=function(f){var rs=ztoks(f.z).map(zrange).filter(Boolean);if(!rs.length)return f.z?'<div class="big">Zone '+esc(f.z)+"</div>":"";
return rs.map(function(r){return'<div style="display:flex;align-items:center;gap:12px;margin:6px 0;flex-wrap:wrap"><span class="zb" style="background:'+r.bg+";color:"+r.fg+(rs.length>1?";font-size:1.25rem":"")+'">'+esc(r.lab)+'</span><div class="mut">Minimum d’hiver<br><b style="color:var(--ink)">'+mn(r.ca)+" à "+mn(r.cb)+" °C</b> ("+mn(r.fa)+" à "+mn(r.fb)+" °F)</div></div>"}).join("")+(rs.some(function(r){return r.plus})?'<div class="mut">Le « + » indique une plante rustique au-delà de cette zone.</div>':"")};

function zDlg(n){var f=getF(n),sel={};ztoks(f.z).forEach(function(t){var m=/^(\d{1,2})([ab])?/i.exec(t);if(!m)return;if(m[2])sel[m[1]+m[2].toLowerCase()]=1;else{sel[m[1]+"a"]=1;sel[m[1]+"b"]=1}});
var d=document.getElementById("dlg");
d.innerHTML='<h3>Rusticité — '+esc(f.n)+'</h3><div class="mut">Touchez une ou plusieurs zones. Les chiffres sélectionnent la zone entière (a et b).</div><div class="zn">'+[1,2,3,4,5,6,7,8,9,10,11,12,13].map(function(k){return'<button type="button" data-zn="'+k+'">'+k+"</button>"}).join("")+'</div><div class="zsw">'+ZN.map(function(z){return'<button type="button" data-zz="'+z[0]+'" title="'+z[0]+" · "+mn(z[4])+" à "+mn(z[5])+' °C" style="background:'+z[1]+";color:"+tc(z[1])+'">'+z[0]+"</button>"}).join("")+'</div><div class="mut" id="zsum" style="margin-top:8px"></div><div class="row"><button type="button" class="ghost" data-zx="clr">Tout effacer</button><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-zx="ok">Enregistrer</button></div>';
function paint(){d.querySelectorAll("[data-zz]").forEach(function(b){b.classList.toggle("on",!!sel[b.dataset.zz])});d.querySelectorAll("[data-zn]").forEach(function(b){var k=b.dataset.zn;b.classList.toggle("on",!!(sel[k+"a"]&&sel[k+"b"]))});var l=Object.keys(sel).sort(function(a,b){return parseInt(a)-parseInt(b)||(a<b?-1:1)});d.querySelector("#zsum").textContent=l.length?"Sélection : "+l.join(", "):"Aucune zone sélectionnée."}
d.onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.zz){var z=b.dataset.zz;if(sel[z])delete sel[z];else sel[z]=1}else if(b.dataset.zn){var k=b.dataset.zn,both=sel[k+"a"]&&sel[k+"b"];if(both){delete sel[k+"a"];delete sel[k+"b"]}else{sel[k+"a"]=1;sel[k+"b"]=1}}else if(b.dataset.zx=="clr")sel={};else if(b.dataset.zx=="ok"){var out=[];for(var q=1;q<=13;q++){if(sel[q+"a"]&&sel[q+"b"])out.push(""+q);else{if(sel[q+"a"])out.push(q+"a");if(sel[q+"b"])out.push(q+"b")}}var key=FK(n);S.fiches=S.fiches||{};var o=S.fiches[key]=S.fiches[key]||{};if(!o.n)o.n=f.n;o.z=out.join(",");d.onclick=null;d.close();save();draw();return}else return;paint()};
paint();d.showModal()}
var _ce15=cardEdit;
cardEdit=function(n,c){if(c=="z")return zDlg(n);_ce15(n,c)};


/* ===== Budget + Bilan dans un même onglet ===== */
var bv="budget";
TABS.splice(TABS.findIndex(function(t){return t[0]=="bilan"}),1);
var _vb=V.budget,_vl=V.bilan;
V.budget=function(){return'<div class="row" style="justify-content:flex-start;margin:0 0 12px"><button class="'+(bv=="budget"?"pri":"")+'" data-bv="budget">💶 Budget</button><button class="'+(bv=="bilan"?"pri":"")+'" data-bv="bilan">📊 Bilan</button></div>'+(bv=="bilan"?_vl():_vb())};
document.addEventListener("click",function(e){var b=e.target.closest("[data-bv]");if(b){bv=b.dataset.bv;draw();window.scrollTo(0,0)}});


/* ===== Onglet « Bilan » (ex-Budget) et onglet « Suivi » (Semis + Récoltes) ===== */
bv="bilan";
TABS.forEach(function(t){if(t[0]=="budget"){t[1]="📊";t[2]="Bilan"}});
var sv="semis",_vs=V.semis,_vr=V.recoltes;
TABS.splice(TABS.findIndex(function(t){return t[0]=="recoltes"}),1);
TABS[TABS.findIndex(function(t){return t[0]=="semis"})]=["suivi","📋","Suivi"];
V.suivi=function(){return'<div class="row" style="justify-content:flex-start;margin:0 0 12px"><button class="'+(sv=="semis"?"pri":"")+'" data-sv="semis">🌱 Semis</button><button class="'+(sv=="recoltes"?"pri":"")+'" data-sv="recoltes">🧺 Récoltes</button></div>'+(sv=="recoltes"?_vr():_vs())};
document.addEventListener("click",function(e){var b=e.target.closest("[data-sv]");if(b){sv=b.dataset.sv;draw();window.scrollTo(0,0)}});


/* ===== Égrenage ===== */

CARDS.eg=["Égrenage",function(f){return[tx("m","Mois (ex : 9,10)",(f.eg||[]).join(",")),tx("t","Précisions (récolte des graines, séchage, conservation…)",f.egt)]},function(r,o){o.eg=mois(r.m);o.egt=r.t}];
IGB.eg=function(f){return(f.eg||[]).length||f.egt?band(f.eg,f.egt,"g"):""};
var IG1=IGB;IGB={};Object.keys(IG1).forEach(function(k){if(k!="eg")IGB[k]=IG1[k];if(k=="rc")IGB.eg=IG1.eg});


/* ===== Rotation des cultures ===== */

function ROT(){if(!S.rot)S.rot={cols:[1,2,3,4].map(function(i){return{id:"c"+i,nom:"Jardin "+i}}),start:now.getFullYear(),years:4,cells:{},groups:[{id:"g1",nom:"Solanacées",c:"#F1F1EA",cp:1},{id:"g2",nom:"Légumes-racines",c:"#4E9A32",cp:0},{id:"g3",nom:"Ail",c:"#C2E0A0",cp:1},{id:"g4",nom:"Liliacées",c:"#9CCB74",cp:1},{id:"g5",nom:"Cucurbitacées et crucifères",c:"#7FBF5E",cp:1}]};return S.rot}
function rgrp(id){return ROT().groups.filter(function(g){return g.id==id})[0]}
function rotation(){var R=ROT(),h='<div class="sh"><h2>Rotation des cultures</h2></div><div class="card"><div class="ctl"><span>Jardins</span><button data-r="col-">−</button><b>'+R.cols.length+'</b><button data-r="col+">+</button><span style="margin-left:10px">Années</span><button data-r="yr-">−</button><b>'+R.years+'</b><button data-r="yr+">+</button><span style="margin-left:10px">Début</span><button data-r="sy-">‹</button><b style="min-width:4ch">'+R.start+'</b><button data-r="sy+">›</button></div><div class="ctl"><button data-r="groups">Groupes de cultures</button><button data-r="shift">Décaler automatiquement</button><button class="del" data-r="clear">Vider</button></div><div class="mut">Remplissez la première année, puis « Décaler automatiquement » avance chaque groupe d’un jardin par année (la rotation se referme sur elle-même). Touchez une case pour la changer, un nom de jardin pour le renommer.</div></div>';
h+='<div class="wrap" style="margin-top:12px"><table class="rt"><tr><th class="yr"></th>'+R.cols.map(function(c){return'<th><button class="ct" data-r="colname" data-c="'+c.id+'">'+esc(c.nom)+"</button></th>"}).join("")+"</tr>";
for(var i=0;i<R.years;i++){h+='<tr><td class="yr">'+(R.start+i)+"</td>"+R.cols.map(function(c){var v=R.cells[c.id+"|"+i],g=v&&rgrp(v.g);return g?'<td data-r="cell" data-c="'+c.id+'" data-i="'+i+'" style="background:'+g.c+";color:"+tc(g.c)+'"><b>'+esc(g.nom)+"</b>"+(g.cp?"<br>+ compost":"")+"</td>":'<td class="em0" data-r="cell" data-c="'+c.id+'" data-i="'+i+'">＋</td>'}).join("")+"</tr>"}
h+='</table></div><div class="lgd" style="margin-top:10px">'+R.groups.map(function(g){return'<span><i style="background:'+g.c+';border:1px solid var(--line)"></i>'+esc(g.nom)+(g.cp?" + compost":"")+"</span>"}).join("")+"</div>";return h}
function groupsDlg(){var R=ROT(),d=document.getElementById("dlg"),G=R.groups.map(function(g){return Object.assign({},g)});
function paint(){d.innerHTML='<h3>Groupes de cultures</h3><div class="mut">Nom, couleur et compost prévu avant ce groupe.</div>'+G.map(function(g,i){return'<div class="gr"><input type="text" data-k="nom" data-i="'+i+'" value="'+esc(g.nom)+'"><input type="color" data-k="c" data-i="'+i+'" value="'+g.c+'"><label style="margin:0;display:flex;align-items:center;gap:4px;font-size:.8rem"><input type="checkbox" data-k="cp" data-i="'+i+'"'+(g.cp?" checked":"")+'>compost</label><button type="button" class="del" data-gx="del" data-i="'+i+'">✕</button></div>'}).join("")+'<div class="row"><button type="button" data-gx="add">＋ Groupe</button><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-gx="ok">Enregistrer</button></div>'}
paint();
d.oninput=function(e){var t=e.target,i=t.dataset.i;if(i==null)return;G[i][t.dataset.k]=t.type=="checkbox"?(t.checked?1:0):t.value};
d.onclick=function(e){var b=e.target.closest("[data-gx]");if(!b)return;var a=b.dataset.gx;if(a=="add"){G.push({id:"g"+uid(),nom:"Nouveau groupe",c:"#CCCCCC",cp:0});paint()}else if(a=="del"){if(arm(b)){G.splice(+b.dataset.i,1);paint()}}else if(a=="ok"){var ids=G.map(function(g){return g.id});Object.keys(R.cells).forEach(function(k){if(ids.indexOf(R.cells[k].g)<0)delete R.cells[k]});R.groups=G.filter(function(g){return g.nom.trim()});d.oninput=null;d.onclick=null;d.close();save();draw()}};
d.showModal()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-r]");if(!b)return;var a=b.dataset.r,R=ROT(),c=b.dataset.c,i=b.dataset.i;
if(a=="col+"){var n=R.cols.length+1;R.cols.push({id:"c"+uid(),nom:"Jardin "+n})}
else if(a=="col-"){if(R.cols.length>1&&arm(b)){var l=R.cols.pop();Object.keys(R.cells).forEach(function(k){if(k.indexOf(l.id+"|")==0)delete R.cells[k]})}else return}
else if(a=="yr+")R.years++;
else if(a=="yr-"){if(R.years>1&&arm(b)){Object.keys(R.cells).forEach(function(k){if(+k.split("|")[1]>=R.years-1)delete R.cells[k]});R.years--}else return}
else if(a=="sy+")R.start++;else if(a=="sy-")R.start--;
else if(a=="groups")return groupsDlg();
else if(a=="shift"){if(!arm(b))return;var n2=R.cols.length;for(var y=1;y<R.years;y++)R.cols.forEach(function(col,j){var s=R.cols[((j-y)%n2+n2)%n2],v=R.cells[s.id+"|0"],k=col.id+"|"+y;if(v)R.cells[k]=Object.assign({},v);else delete R.cells[k]})}
else if(a=="clear"){if(!arm(b))return;R.cells={}}
else if(a=="colname"){var cc=R.cols.filter(function(x){return x.id==c})[0];return F("Nom du jardin",[{k:"nom",l:"Nom",t:"text",v:cc.nom,r:1}],function(r){cc.nom=r.nom.trim()},R.cols.length>1?function(){R.cols=R.cols.filter(function(x){return x.id!=c});Object.keys(R.cells).forEach(function(k){if(k.indexOf(c+"|")==0)delete R.cells[k]})}:null)}
else if(a=="cell"){var cc2=R.cols.filter(function(x){return x.id==c})[0],cur=(R.cells[c+"|"+i]||{}).g||"";return F(esc(cc2.nom)+" · "+(R.start+ +i),[{k:"g",l:"Groupe de cultures",t:"select",o:[["","— Vide —"]].concat(R.groups.map(function(g){return[g.id,g.nom+(g.cp?" + compost":"")]})),v:cur}],function(r){if(r.g)R.cells[c+"|"+i]={g:r.g};else delete R.cells[c+"|"+i]})}
else return;save();draw()});
jardin=function(){var B=function(k,t){return'<button class="'+(jv==k?"pri":"")+'" data-j="'+k+'">'+t+"</button>"};return'<div class="row" style="justify-content:flex-start;margin:0 0 10px">'+B("plan","Plan")+B("liste","Liste")+B("rot","Rotation")+"</div>"+(jv=="rot"?rotation():jv=="plan"?jplan():_j9())};
V.jardin=jardin;


/* ===== Familles de plantes ===== */
var fm=0,fo="",TL={P:"Potagères",M:"Médicinales",A:"Arbres",B:"Arbustes",L:"Lianes"};

function FA(){if(!S.fam){S.fam={};FAM.forEach(function(f){S.fam[f.id]=JSON.parse(JSON.stringify(f))})}return S.fam}
function ftok(s){return nrm(s).replace(/\([^)]*\)/g,"").split(/[^a-z0-9]+/).filter(function(w){return w&&["de","du","des","la","le","les","d","a","et","en"].indexOf(w)<0}).map(function(w){return w.replace(/[sx]$/,"")})}
function fsub(a,b){return a.length&&a.every(function(w){return b.indexOf(w)>-1})}
function famOf(name,manual){var F0=FA();if(manual&&F0[manual])return[manual];var t=ftok(name),ex=[],sb=[];
Object.keys(F0).forEach(function(id){var f=F0[id];Object.keys(f.p).forEach(function(k){f.p[k].forEach(function(p){var u=ftok(p);if(u.join(" ")==t.join(" "))ex.push(id);else if(fsub(t,u)||fsub(u,t))sb.push(id)})})});
var r=ex.length?ex:sb;return r.filter(function(x,i){return r.indexOf(x)==i}).slice(0,3)}
function familles(){var F0=FA(),HF={},ids=Object.keys(F0).sort(function(a,b){return nrm(F0[a].nom)<nrm(F0[b].nom)?-1:1});
Object.keys(PL).concat(Object.keys(S.fiches||{})).forEach(function(k){HF[loose(getF(k).n)]=1});
return'<div class="sh"><h2>Familles de plantes</h2><button class="pri" data-fa="new">Nouvelle famille</button></div><input id="qf" type="search" placeholder="Chercher une famille ou une plante…"><p class="mut" style="margin-top:0">Touchez une famille pour voir ses plantes, une plante pour ouvrir sa fiche. Un point vert indique que la plante a déjà une fiche.</p>'+
ids.map(function(id){var f=F0[id],n=0,all=[];Object.keys(f.p).forEach(function(k){n+=f.p[k].length;all=all.concat(f.p[k])});
return'<details class="card fam" data-s="'+esc(nrm(f.nom+" "+f.lat+" "+f.anc+" "+all.join(" ")))+'"'+(fo==id?" open":"")+"><summary><b>"+esc(f.nom)+'</b> <span class="mut">'+esc(f.lat)+(f.anc?" · anc. "+esc(f.anc):"")+" · "+n+" plante"+(n>1?"s":"")+"</span></summary>"+
Object.keys(TL).filter(function(k){return(f.p[k]||[]).length}).map(function(k){return'<div class="mut" style="margin:10px 0 4px">'+TL[k]+'</div><div class="chips">'+f.p[k].map(function(p){return'<button class="chip" data-fa="pl" data-n="'+esc(p)+'">'+(HF[loose(p.replace(/\s*\(.*\)/,""))]?'<i class="dt"></i>':"")+esc(p)+"</button>"}).join("")+"</div>"}).join("")+'<div class="row"><button data-fa="edit" data-id="'+id+'">Modifier la famille</button></div></details>'}).join("")}
function famEdit(id){var o=id?FA()[id]:null,P=o?o.p:{};F(o?"Modifier la famille":"Nouvelle famille",[tx("nom","Nom de la famille",o?o.nom:""),tx("lat","Nom latin",o?o.lat:""),tx("anc","Ancien nom",o?o.anc:"")].concat(Object.keys(TL).map(function(k){return tx(k,TL[k]+" (une plante par ligne)",(P[k]||[]).join("\n"),"area")})),function(r){var p={};Object.keys(TL).forEach(function(k){var a=(r[k]||"").split(/\n+/).map(function(s){return s.trim()}).filter(Boolean);if(a.length)p[k]=a});
if(!r.nom.trim())return;if(o){o.nom=r.nom.trim();o.lat=r.lat;o.anc=r.anc;o.p=p;fo=o.id}else{var nid="f"+uid();FA()[nid]={id:nid,nom:r.nom.trim(),lat:r.lat,anc:r.anc,p:p};fo=nid}},o?function(){delete FA()[id]}:null)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-fm],[data-fa]");if(!b)return;
if(b.dataset.fm!=null){fm=+b.dataset.fm;fv=null;draw();return}
var a=b.dataset.fa;if(a=="new")famEdit();else if(a=="edit")famEdit(b.dataset.id);
else if(a=="pl"){var raw=b.dataset.n.replace(/\s*\(.*\)/,""),k=Object.keys(PL).filter(function(k){return same(PL[k].n,raw)})[0];fv=k?PL[k].n:raw;draw();window.scrollTo(0,0)}});
document.addEventListener("input",function(e){if(e.target.id!="qf")return;var v=nrm(e.target.value);document.querySelectorAll("details.fam").forEach(function(d){var m=d.dataset.s.indexOf(v)>-1;d.style.display=m?"":"none";if(v&&m)d.open=true})});
var _fs20=fiches;
fiches=function(){if(fv)return _fs20();return'<div class="row" style="justify-content:flex-start;margin:0 0 10px"><button class="'+(fm?"":"pri")+'" data-fm="0">🌿 Plantes</button><button class="'+(fm?"pri":"")+'" data-fm="1">🧬 Familles</button></div>'+(fm?familles():_fs20())};
V.fiches=fiches;
CARDS.fa=["Famille",function(f){var F0=FA();return[{k:"f",l:"Famille",t:"select",o:[["","Automatique (d’après vos listes de familles)"]].concat(Object.keys(F0).sort(function(a,b){return nrm(F0[a].nom)<nrm(F0[b].nom)?-1:1}).map(function(id){return[id,F0[id].nom]})),v:f.fam||""}]},function(r,o){o.fam=r.f}];
IGB.fa=function(f){var ids=famOf(f.n,f.fam);return ids.length?tgs(ids.map(function(id){return FA()[id].nom}))+'<div class="mut">'+(f.fam?"Choisie à la main":"Détectée d’après vos listes de familles")+"</div>":""};
var IG2=IGB;IGB={fa:IG2.fa};Object.keys(IG2).forEach(function(k){if(k!="fa")IGB[k]=IG2[k]});



/* ############################################################
   BASE DE CONNAISSANCES : PLANTES, CATÉGORIES, COMPAGNONNAGE
   ############################################################ */
/* ===== Connaissances de culture (climat tempéré français) ===== */
var KB=[];function K(n,o){KB.push(Object.assign({n:n},o))}
var ALL=[1,2,3,4,5,6,7,8,9,10,11,12];
K(["Tomate"],{gs:[2,3,4],tr:[5],rc:[7,8,9,10],eg:[8,9],gst:"18-20 °C, 6 à 8 semaines avant la plantation",trt:"Mi-mai, après les derniers gels ; 50 à 60 cm entre les pieds, plein soleil",rct:"À pleine maturité, jusqu’aux premiers froids",egt:"Graines de fruits bien mûrs : rincer après quelques jours de fermentation, puis sécher",sem:"Semis sous abri chaud, repiquage en godet, mise en place après les gelées en sol enrichi en compost.",ent:"Arrosage régulier au pied sans mouiller le feuillage, paillage, tuteurage, suppression des gourmands (variétés indéterminées).",rec:"Cueillir mûres ; les fruits verts peuvent mûrir à l’abri avant les gelées.",mal:"Mildiou en temps humide, pourriture apicale (arrosage irrégulier), noctuelles, aleurodes."});
K(["Aubergine"],{gs:[2,3],tr:[5,6],rc:[7,8,9,10],gst:"20-25 °C",trt:"Quand le sol est réchauffé, en situation chaude et abritée",sem:"Semis sous abri chaud en février-mars ; plantation en pleine terre ou sous serre une fois le risque de gel passé.",ent:"Arrosages réguliers, paillage, tuteurage ; limiter à 5 ou 6 fruits par pied.",rec:"Cueillir à peau brillante et tendre, avant que les graines durcissent.",mal:"Doryphores, pucerons, araignées rouges, altises."});
K(["Poivron","Piment"],{gs:[2,3],tr:[5,6],rc:[7,8,9,10],gst:"20-25 °C",trt:"Après les gelées, en situation chaude",sem:"Semis sous abri chaud en février-mars, plantation en mai-juin au soleil.",ent:"Arrosage régulier sans excès, paillage, tuteurage léger.",mal:"Pucerons, araignées rouges, pourriture apicale."});
K(["Courgette"],{gs:[4],gt:[5,6],tr:[5],rc:[6,7,8,9,10],gtt:"En poquets, dès que le sol atteint 12 °C",sem:"Semis en godets sous abri en avril, ou en place en mai-juin ; sol riche en compost.",ent:"Arrosage régulier au pied, paillage ; cueillir jeunes pour prolonger la production.",rec:"Courgettes de 15 à 20 cm, plusieurs fois par semaine en été.",mal:"Oïdium en fin de saison, pucerons, limaces sur jeunes plants."});
K(["Potimarron","Courge butternut","Citrouille","Pâtisson","Courge spaghetti"],{gs:[4],gt:[5],tr:[5,6],rc:[9,10],trt:"Après les gelées ; 1 à 1,5 m entre les pieds",sem:"Semis sous abri en avril ou en poquets en mai ; compost abondant, plein soleil.",ent:"Arrosage régulier, paillage ; pincer les tiges pour limiter la ramification.",rec:"À maturité complète (pédoncule liégeux, peau dure), avant les gelées ; se conserve plusieurs mois au sec.",mal:"Oïdium, pucerons, limaces."});
K(["Concombre","Cornichon"],{gs:[4],gt:[5,6],tr:[5],rc:[7,8,9],sem:"Semis en godets sous abri en avril ou en place dès fin mai ; aime la chaleur.",ent:"Arrosage régulier sans excès, paillage ; tuteurage possible.",mal:"Oïdium, mildiou, pucerons."});
K(["Melon"],{gs:[4],tr:[5,6],rc:[7,8,9],gst:"20-25 °C",sem:"Semis sous abri en avril ; plantation en situation très chaude, voile ou petit tunnel au début.",ent:"Arrosage modéré, paillage ; pincer les tiges et limiter le nombre de fruits.",rec:"Mûr quand le pédoncule se fendille et que le fruit sent bon.",mal:"Oïdium, pucerons."});
K(["Pastèque"],{gs:[4],tr:[5,6],rc:[8,9],gst:"20-25 °C",sem:"Semis sous abri en avril ; plantation en situation très chaude et abritée."});
K(["Haricot vert","Haricot beurre","Haricot à rames"],{gt:[5,6,7],rc:[7,8,9,10],gtt:"Quand le sol atteint 12-15 °C, à 3-4 cm de profondeur",sem:"Semis en poquets de mai à juillet ; tuteurs ou tipi pour les variétés à rames.",ent:"Binage, buttage léger, arrosage à la floraison ; pas de fumure azotée.",rec:"Récolter jeune et souvent pour prolonger la production.",mal:"Pucerons noirs, mouche des semis, anthracnose."});
K(["Haricot sec"],{gt:[5,6],rc:[9,10],eg:[9,10],egt:"Laisser sécher les gousses sur pied, écosser et conserver au sec",sem:"Semis en poquets de mai à juin en sol réchauffé.",rec:"Cueillir les gousses quand elles sont sèches et cassantes."});
K(["Petit pois","Pois gourmand"],{gt:[2,3,4],rc:[5,6,7],eg:[6,7],gtt:"Dès que le sol n’est plus gelé",sem:"Semis en lignes dès février-mars, rames ou grillage pour les variétés hautes.",ent:"Arrosage régulier à la floraison, paillage.",mal:"Pucerons, bruches, oïdium en été."});
K(["Fève"],{gt:[10,11,2,3],rc:[5,6],sem:"Semis en automne (octobre-novembre) ou en février-mars, à 5 cm de profondeur.",ent:"Pincer l’extrémité des tiges à la floraison contre les pucerons noirs.",mal:"Pucerons noirs, rouille."});
K(["Carotte"],{gt:[3,4,5,6,7],rc:[6,7,8,9,10,11],sem:"Semis direct en lignes dans un sol meuble, sans cailloux ni fumure fraîche ; éclaircir les plants.",ent:"Arrosage régulier, binage ; voile anti-insectes contre la mouche de la carotte.",rec:"Arracher au calibre voulu ; stockage en cave ou en jauge.",mal:"Mouche de la carotte, vers fil-de-fer."});
K(["Radis","Radis rose"],{gt:[3,4,5,6,7,8,9],rc:[4,5,6,7,8,9,10,11],sem:"Semis direct échelonné, récolte en 3 à 5 semaines.",ent:"Arrosage régulier ; un manque d’eau les rend piquants et creux.",mal:"Altises, mouche du chou."});
K(["Betterave"],{gt:[4,5,6],rc:[7,8,9,10,11],sem:"Semis direct d’avril à juin ; éclaircir à 10 cm.",ent:"Binage, arrosage en été sec.",rec:"Arracher quand les racines atteignent la taille d’une balle de tennis, avant les gelées."});
K(["Laitue"],{gs:[2,3],gt:[3,4,5,6,7,8,9],tr:[3,4,5],rc:[5,6,7,8,9,10],sem:"Semis échelonné toutes les 2 à 3 semaines ; repiquage possible ; semis frais à l’ombre en été.",ent:"Arrosage régulier ; elle monte en graines par forte chaleur.",mal:"Limaces, pucerons, mildiou."});
K(["Épinard"],{gt:[3,4,8,9],rc:[4,5,6,10,11],sem:"Semis direct au printemps ou de fin août à septembre ; il monte en graines en été.",ent:"Arrosage régulier, sol frais."});
K(["Poireau"],{gs:[2,3],gt:[4,5],tr:[6,7],rc:[9,10,11,12,1,2,3],trt:"Dans un trou de 15 cm, à 10-15 cm d’écart",sem:"Semis en pépinière de février à mai, repiquage en juin-juillet.",ent:"Buttage pour blanchir le fût, arrosage en été.",mal:"Mite du poireau, rouille, teigne."});
K(["Oignon"],{gt:[2,3,4],tr:[3,4],rc:[7,8],trt:"Plantation des bulbilles",sem:"Semis de février à avril ou plantation de bulbilles en mars-avril.",rec:"Quand le feuillage jaunit et se couche ; faire sécher au soleil avant de stocker.",mal:"Mildiou, mouche de l’oignon, rouille."});
K(["Échalote"],{tr:[2,3,10,11],rc:[6,7],trt:"Plantation des bulbes, pointe affleurant",rec:"Quand le feuillage jaunit ; faire sécher avant de stocker."});
K(["Ail cultivé","Ail"],{tr:[10,11,2,3],rc:[6,7],trt:"Plantation des caïeux, pointe vers le haut, à 3 cm de profondeur",rec:"Quand le feuillage jaunit ; faire sécher à l’abri.",mal:"Rouille, pourriture blanche."});
K(["Pomme de terre"],{tr:[3,4],rc:[6,7,8,9],trt:"Tubercules germés, à 10 cm de profondeur, rangs espacés de 60-70 cm",sem:"Plantation des tubercules prégermés en mars-avril.",ent:"Buttage quand les tiges atteignent 20 cm, arrosage à la floraison.",rec:"Primeurs dès juin ; arrachage des variétés de garde à la fin de l’été, tiges sèches.",mal:"Mildiou, doryphore, taupins."});
K(["Chou","Chou pommé","Chou kale"],{gs:[3,4,5],tr:[5,6,7],rc:[9,10,11,12],rct:"Selon la variété (précoce, d’été, d’automne, d’hiver)",sem:"Semis en pépinière puis repiquage en sol riche et ferme.",ent:"Arrosage régulier, buttage, filet anti-insectes.",mal:"Piéride du chou, altises, mouche du chou, hernie du chou."});
K(["Céleri-rave"],{gs:[2,3],tr:[5],rc:[9,10,11],sem:"Semis sous abri en février-mars ; sol riche et frais.",ent:"Arrosage abondant, paillage."});
K(["Panais"],{gt:[3,4,5],rc:[10,11,12,1,2],sem:"Semis direct, germination lente ; sol profond et meuble."});
K(["Navet"],{gt:[3,4,8,9],rc:[5,6,10,11],sem:"Semis direct au printemps ou en fin d’été.",mal:"Altises, mouche du chou."});
K(["Persil"],{gt:[3,4,5,6,7,8],rc:[5,6,7,8,9,10,11],sem:"Germination lente (3 à 4 semaines) ; semis en place, sol frais.",ent:"Arrosage régulier ; éviter de le repiquer."});
K(["Coriandre"],{gt:[4,5,6,8,9],rc:[6,7,8,9,10],eg:[7,8],egt:"Récolter les ombelles quand les graines sont brunes, faire sécher",sem:"Semis en place, échelonné (elle monte vite en graines en pleine chaleur).",ent:"Arrosage régulier ; supporte mal le repiquage."});
K(["Aneth"],{gt:[4,5,6,7],rc:[6,7,8,9],eg:[8,9],egt:"Couper les ombelles quand les graines brunissent",sem:"Semis en place au soleil, échelonné."});
K(["Cerfeuil"],{gt:[3,4,5,8,9],rc:[5,6,10,11],sem:"Semis en place à mi-ombre, il monte en graines au soleil d’été."});
K(["Ciboulette"],{gs:[2,3],gt:[3,4,5],rc:[4,5,6,7,8,9,10],sem:"Semis au printemps ; division des touffes au printemps ou à l’automne.",ent:"Couper les fleurs pour garder des feuilles tendres."});
K(["Basilic"],{gs:[3,4],gt:[5,6],tr:[5,6],rc:[6,7,8,9],gst:"20 °C",trt:"Après les gelées, au soleil",sem:"Semis sous abri chaud dès mars-avril, plantation après les gelées.",ent:"Pincer les fleurs, arroser au pied le matin ; craint le froid.",mal:"Limaces, mildiou du basilic."});
K(["Roquette"],{gt:[3,4,5,8,9],rc:[4,5,6,10,11],sem:"Semis en place, récolte en 4 à 6 semaines ; monte vite en graines l’été.",mal:"Altises."});
K(["Mâche (doucette)","Mâche","Doucette"],{gt:[8,9],rc:[10,11,12,1,2,3],sem:"Semis à la volée en août-septembre en sol ferme."});
K(["Fenouil"],{gt:[6,7],rc:[9,10,11],sem:"Semis en place de juin à juillet pour éviter la montée en graines."});
K(["Maïs doux"],{gt:[5,6],rc:[8,9],gtt:"Quand le sol atteint 10-12 °C",sem:"Semis en poquets, en carré (plusieurs lignes) pour la pollinisation.",mal:"Pyrale, corbeaux."});
K(["Fraisier"],{tr:[3,4,8,9],rc:[5,6,7,8,9,10],rct:"Variétés non remontantes en mai-juin, remontantes jusqu’en octobre",sem:"Plantation de plants au printemps ou en fin d’été.",ent:"Paillage, arrosage régulier, renouvellement des plants tous les 3 à 4 ans.",mul:"Stolons (filets) émis en été.",mal:"Botrytis, limaces, oïdium."});
K(["Framboisier"],{tr:[10,11,12,2,3],rc:[6,7,8,9,10],rct:"Variétés non remontantes en juin-juillet, remontantes d’août aux gelées",ent:"Supprimer les tiges ayant fructifié, tuteurer, pailler."});
K(["Asperge"],{tr:[3,4],rc:[4,5,6],rct:"À partir de la 3e année après plantation des griffes ; arrêt fin juin",ent:"Sol léger et drainant, buttage au printemps."});
K(["Rhubarbe"],{tr:[3,10,11],rc:[4,5,6],rct:"Ne pas récolter la 1re année ; les feuilles ne se mangent pas",mul:"Division des souches à l’automne ou au début du printemps."});
K(["Artichaut"],{tr:[3,4],rc:[5,6,10],sem:"Plantation d’œilletons au printemps, sol riche et profond.",ent:"Arrosage régulier, protection hivernale en région froide."});
K(["Tournesol"],{gt:[4,5],eg:[9,10],egt:"Récolter le capitule quand le dos est brun ; le faire sécher à l’abri des oiseaux",sem:"Semis en place au soleil, 40 à 50 cm entre les pieds."});
K(["Capucine"],{gt:[4,5],rc:[6,7,8,9,10],eg:[8,9,10],egt:"Ramasser les graines mûres tombées au pied",sem:"Semis en place, sol pauvre (trop riche, elle donne peu de fleurs)."});
K(["Souci (calendula)","Souci"],{gt:[3,4,5,9],rc:[6,7,8,9,10],eg:[8,9],egt:"Cueillir les capitules fanés et faire sécher les akènes",sem:"Semis en place ; se ressème facilement."});
K(["Bourrache"],{gt:[4,5,6],rc:[6,7,8,9],eg:[8,9],sem:"Semis en place ; se ressème seule."});
K(["Lavande","Lavande vraie","Lavandin","Lavande aspic"],{tr:[3,4,9,10],rc:[6,7,8],ent:"Taille légère après la floraison, sans couper dans le vieux bois ; sol drainant, au soleil.",mul:"Bouturage de tiges semi-aoûtées."});
K(["Romarin officinal","Romarin"],{tr:[3,4,9,10],rc:ALL,ent:"Taille légère après la floraison ; sol drainant, craint l’humidité hivernale.",mul:"Bouturage."});
K(["Thym vulgaire","Thym"],{tr:[3,4,9,10],rc:[5,6,7,8,9],ent:"Taille après la floraison pour garder des touffes compactes ; sol drainant, plein soleil."});
K(["Sauge officinale","Sauge"],{tr:[3,4,9,10],rc:[5,6,7,8,9,10],ent:"Taille au printemps, sol drainant, au soleil."});
K(["Menthe","Menthe poivrée","Menthe verte"],{tr:[3,4,9,10],rc:[5,6,7,8,9,10],ent:"Conteneur ou bordure car elle est envahissante ; sol frais, mi-ombre.",mul:"Division des touffes ou boutures de tiges.",mal:"Rouille de la menthe."});
K(["Origan","Marjolaine"],{gs:[3,4],tr:[5],rc:[6,7,8,9],ent:"Sol drainant, plein soleil ; couper avant la floraison pour l’arôme."});
K(["Agastache"],{tr:[5],rc:[7,8,9,10],trt:"Vers la mi-mai",rct:"Au fur et à mesure des besoins, de l’été à l’automne"});
var KBI={};KB.forEach(function(e){e.n.forEach(function(n){KBI[nrm(n)]=e})});
var _gf3=getF;
getF=function(n){var o=_gf3(n),e=KBI[nrm(n)];if(!e)return o;var u=(S.fiches||{})[FK(n)]||{},ic=inCal(n);
Object.keys(e).forEach(function(k){if(k=="n"||k in u||(ic&&(k=="gs"||k=="gt")))return;var v=o[k];if(v==null||v===""||(Array.isArray(v)&&(!v.length||v.every(function(x){return x===false}))))o[k]=e[k]});return o};


/* ===== Connaissances : lumière, eau, taille, usages, floraison ===== */
function X(names,o){var e=KBI[nrm(names[0])];if(e)Object.assign(e,o)}
var S1=[1,0,0],S2=[1,1,0],S3=[0,1,1],W1=[1,0,0],W2=[0,1,0],W3=[0,1,1],W4=[1,1,0];
X(["Tomate"],{sun:S1,eau:W2,h:"1.8",w:"0.5",co:["fruit"]});
X(["Aubergine"],{sun:S1,eau:W3,h:"0.8",w:"0.5",co:["fruit"]});
X(["Poivron"],{sun:S1,eau:W2,h:"0.6",w:"0.4",co:["fruit"]});
X(["Courgette"],{sun:S1,eau:W3,h:"0.5",w:"1",co:["fruit","fleur"]});
X(["Potimarron"],{sun:S1,eau:W3,h:"0.5",w:"2",co:["fruit","graine"]});
X(["Concombre"],{sun:S1,eau:W3,co:["fruit"]});
X(["Melon"],{sun:S1,eau:W2,co:["fruit"]});
X(["Pastèque"],{sun:S1,eau:W2,co:["fruit"]});
X(["Haricot vert"],{sun:S1,eau:W2,co:["gousse"]});
X(["Haricot sec"],{sun:S1,eau:W2,co:["graine"]});
X(["Petit pois"],{sun:S2,eau:W2,co:["gousse","graine"]});
X(["Fève"],{sun:S2,eau:W2,co:["graine"]});
X(["Carotte"],{sun:S1,eau:W2,co:["racine"]});
X(["Radis"],{sun:S2,eau:W2,co:["racine"]});
X(["Betterave"],{sun:S1,eau:W2,co:["racine","feuille"]});
X(["Laitue"],{sun:S2,eau:W3,co:["feuille"]});
X(["Épinard"],{sun:S2,eau:W3,co:["feuille"]});
X(["Poireau"],{sun:S1,eau:W2,h:"0.7",w:"0.15",co:["tige"]});
X(["Oignon"],{sun:S1,eau:W2,co:["bulbe"]});
X(["Échalote"],{sun:S1,eau:W2,co:["bulbe"]});
X(["Ail cultivé"],{sun:S1,eau:W2,co:["bulbe"],me:true});
X(["Pomme de terre"],{sun:S1,eau:W2,h:"0.6",w:"0.6",co:["tubercule"]});
X(["Chou"],{sun:S2,eau:W3,h:"0.5",w:"0.6",co:["feuille"]});
X(["Céleri-rave"],{sun:S2,eau:W3,co:["racine"]});
X(["Panais"],{sun:S1,eau:W2,co:["racine"]});
X(["Navet"],{sun:S2,eau:W2,co:["racine"]});
X(["Persil"],{sun:S2,eau:W2,co:["feuille"]});
X(["Coriandre"],{sun:S2,eau:W2,co:["feuille","graine"]});
X(["Aneth"],{sun:S1,eau:W2,co:["feuille","graine"]});
X(["Cerfeuil"],{sun:S3,eau:W2,co:["feuille"]});
X(["Ciboulette"],{sun:S2,eau:W2,co:["feuille","fleur"],fl:[5,6]});
X(["Basilic"],{sun:S1,eau:W2,co:["feuille"]});
X(["Roquette"],{sun:S2,eau:W2,co:["feuille"]});
X(["Mâche (doucette)"],{sun:S2,eau:W2,co:["feuille"]});
X(["Fenouil"],{sun:S1,eau:W2,co:["bulbe","graine"]});
X(["Maïs doux"],{sun:S1,eau:W2,h:"2",w:"0.4",co:["graine"]});
X(["Fraisier"],{sun:S2,eau:W3,h:"0.2",w:"0.3",co:["fruit"]});
X(["Framboisier"],{sun:S2,eau:W2,co:["fruit"]});
X(["Asperge"],{sun:S1,eau:W2,co:["jeune pousse"]});
X(["Rhubarbe"],{sun:S2,eau:W3,co:["tige"]});
X(["Artichaut"],{sun:S1,eau:W2,h:"1.2",w:"1",co:["capitule"]});
X(["Tournesol"],{sun:S1,eau:W2,h:"2",w:"0.5",co:["graine"],fl:[7,8,9],fc:["jaune"]});
X(["Capucine"],{sun:S2,eau:W2,co:["fleur","feuille"],fl:[6,7,8,9,10]});
X(["Souci (calendula)"],{sun:S2,eau:W2,co:["fleur"],me:true,fl:[6,7,8,9,10],fc:["orange","jaune"]});
X(["Bourrache"],{sun:S2,eau:W2,co:["fleur","feuille"],fl:[5,6,7,8,9],fc:["bleu"]});
X(["Lavande"],{sun:S1,eau:W1,h:"0.6",w:"0.8",me:true,fl:[6,7,8],fc:["violet"]});
X(["Romarin officinal"],{sun:S1,eau:W1,h:"1.2",w:"1",co:["feuille"],me:true,fl:[3,4,5],fc:["bleu"]});
X(["Thym vulgaire"],{sun:S1,eau:W1,h:"0.25",w:"0.3",co:["feuille"],me:true,fl:[5,6]});
X(["Sauge officinale"],{sun:S1,eau:W4,h:"0.6",w:"0.6",co:["feuille"],me:true,fl:[5,6],fc:["violet"]});
X(["Menthe"],{sun:S2,eau:W3,co:["feuille"],me:true,fl:[7,8,9]});
X(["Origan"],{sun:S1,eau:W4,h:"0.4",co:["feuille"],fl:[7,8,9]});


/* ===== Lot 2 : fruitiers, petits fruits, vivaces, aromatiques et sauvages comestibles ===== */
function KA(base,al){var e=KBI[nrm(base)];if(e)al.forEach(function(a){KBI[nrm(a)]=e})}
function K2(names,o){var e=Object.assign({n:names},o);names.forEach(function(n){KBI[nrm(n)]=e});KB.push(e)}
var HIV=[11,12,1,2,3],RN="Plantation à racines nues en période de repos, hors gel";
KA("Fraisier",["Fraisier cultivé","Fraises sauvages","Fraisier Quatre-temps/Alpin"]);
KA("Menthe",["Menthe sauvage","Menthe américaine"]);
KA("Thym vulgaire",["Thym laineux","Thym serpolet"]);
KA("Origan",["Origan commun"]);KA("Échalote",["Échalotte"]);KA("Agastache",["Agastache fenouil"]);
KA("Ciboulette",["Ciboule (oignon vert vivace)","Ciboulette à l’ail","Ciboulette à l'ail"]);
KA("Mâche (doucette)",["Mâche"]);
K2(["Pommier","Pommier Honey Crisp","Pommier Norkent","Pommier Red Free","Pommetier Dolgo"],{tr:HIV,rc:[9,10],trt:RN,rct:"Selon la variété, de fin août à octobre",ent:"Taille de formation puis d’entretien en fin d’hiver, éclaircissage des fruits en juin, paillage.",mal:"Tavelure, carpocapse, pucerons cendrés, oïdium."});
K2(["Poirier commun","Poirier asiatique"],{tr:HIV,rc:[8,9,10],trt:RN,rct:"Cueillir un peu avant la pleine maturité ; les variétés tardives mûrissent au fruitier",ent:"Taille en fin d’hiver, sol profond et frais.",mal:"Tavelure, psylle du poirier, feu bactérien, carpocapse."});
K2(["Prunier","Prunier rouge américain","Prune de la plage","Chums (cerise prune)"],{tr:HIV,rc:[7,8,9],trt:RN,ent:"Taille légère après la récolte ; éclaircir en cas de forte charge.",mal:"Moniliose, pucerons, ver de la prune (carpocapse)."});
K2(["Pêcher"],{tr:[11,12,2,3],rc:[7,8,9],trt:RN,ent:"Taille annuelle ; protéger de la cloque avant le débourrement ; situation chaude et abritée.",mal:"Cloque, pucerons, moniliose."});
K2(["Cerisier aigre","Cerisier Montmorency","Cerisier Hybride","Cerisier nain Juliette","Cerisier nain Roméo","Cerisier des sables"],{tr:HIV,rc:[6,7],trt:RN,ent:"Taille légère après la récolte, en été, pour limiter la gommose.",mal:"Moniliose, mouche asiatique de la cerise, pucerons noirs."});
K2(["Abricotier scout"],{tr:[11,12,2,3],rc:[7,8],trt:RN,ent:"Situation chaude et abritée ; floraison précoce sensible aux gelées tardives.",mal:"Moniliose, gel sur fleurs."});
K2(["Cognassier","Cognassier japonais","Cognassier à fleurs"],{tr:HIV,rc:[9,10,11],trt:RN,rct:"À maturité, en automne ; les fruits se mangent cuits"});
K2(["Châtaignier Américain","Châtaignier hybride"],{tr:HIV,rc:[9,10,11],trt:RN,ent:"Sol acide, sans calcaire.",rec:"Ramasser les châtaignes tombées, chaque jour en octobre.",mal:"Encre, chancre, cynips."});
K2(["Noisetier d’Amérique","Noisetier d'Amérique","Noisetier de Bysance","Noisetier hybride","Noisetier à long bec"],{tr:HIV,rc:[9,10],trt:RN,ent:"Taille en hiver pour aérer la cépée.",rec:"Ramasser les noisettes tombées en septembre-octobre.",mal:"Balanin des noisettes, pucerons."});
K2(["Noyer noir","Noyer cendré","Noyer du Japon","Noyer cendré x ailantifolia"],{tr:HIV,rc:[9,10,11],trt:RN,ent:"Les noyers libèrent de la juglone, qui gêne certaines plantes voisines (tomate, pomme de terre…) : prévoir de la distance."});
K2(["Murier blanc","Murier blanc pleureur","Murier rouge"],{tr:HIV,rc:[6,7],trt:RN});
K2(["Mûrier ronce"],{tr:[11,12,2,3],rc:[7,8,9],ent:"Palisser les cannes ; couper après la récolte celles qui ont fructifié."});
K2(["Groseille / Gadelle / Cassis"],{tr:HIV,rc:[6,7,8],trt:RN,ent:"Taille de fin d’hiver en renouvelant le vieux bois, surtout pour le cassis.",mal:"Pucerons, oïdium, tenthrède."});
K2(["Sureau du canada"],{tr:[11,12,2,3],rc:[8,9],rct:"Baies à consommer cuites uniquement (toxiques crues)"});
K2(["Aronie noire","Aronie pourpre","Aronie rouge"],{tr:[11,3],rc:[8,9],ent:"Très rustique, peu d’entretien ; taille légère."});
K2(["Argousier"],{tr:[11,12,3],rc:[9,10,11],ent:"Plante mâle et femelle nécessaires pour avoir des fruits ; drageonne ; fixe l’azote."});
K2(["Amélanchier du canada","Amélanchier feuille d’aulne","Amélanchier feuille d'aulne","Amélanchier glabre"],{tr:[11,12,3],rc:[6,7],ent:"Peu d’entretien ; les oiseaux apprécient beaucoup les baies (filet si besoin)."});
K2(["Canneberge (grande)","Canneberge (petite)"],{tr:[4,5],rc:[9,10],ent:"Sol acide (pH 4 à 5), humide, sans calcaire."});
K2(["Bleuet / Bleuetier corymbe"],{tr:[10,11,3],rc:[6,7,8],ent:"Terre de bruyère, eau non calcaire, paillage d’aiguilles ; sol acide (pH 4,5 à 5,5)."});
K2(["Kiwi arctique","Vigne de kiwi"],{tr:[11,12,3,4],rc:[9,10],ent:"Pieds mâle et femelle nécessaires (sauf variétés autofertiles) ; palissage ; taille en hiver et en été."});
K2(["Vigne à raisins"],{tr:[11,12,3],rc:[9,10],ent:"Taille en février-mars, palissage, soleil et sol drainant.",mal:"Mildiou, oïdium, black-rot, vers de la grappe."});
K2(["Houblon"],{tr:[3,4],rc:[4,5,8,9],rct:"Jeunes pousses au printemps (comestibles), cônes en août-septembre",ent:"Palisser sur un support haut ; couper les tiges près du sol à l’automne."});
K2(["Goji (Lyciet de Chine)","Goji de Barbarie (baie de Goji)"],{tr:[11,3],rc:[8,9,10],ent:"Soleil, sol drainant ; supporte la sécheresse ; taille en hiver."});
K2(["Schisandra chinensis"],{tr:[11,3],rc:[9,10],ent:"Palissage ; mi-ombre ; pieds mâle et femelle ou variété autofertile."});
K2(["Rosier rose (églantier)","Rosier rugueux","Rosier inerm"],{tr:HIV,rc:[9,10,11],rct:"Cynorhodons cueillis après les premières fraîcheurs",ent:"Taille légère en fin d’hiver."});
K2(["Cornouiller mâle / sauvage"],{tr:HIV,rc:[8,9,10]});
K2(["Tilleul à petite feuille","Tilleul américain"],{tr:HIV,rc:[6,7],rct:"Fleurs cueillies avec leur bractée, séchées à l’ombre"});
K2(["Robinier Faux-Acacia"],{ent:"Drageonne et peut devenir envahissant ; fixe l’azote ; bois imputrescible."});
K2(["Hysope"],{tr:[3,4,9,10],rc:[6,7,8,9],ent:"Sol drainant, soleil ; tailler après la floraison."});
K2(["Melisse officinale (citronnelle)"],{tr:[3,4,9,10],rc:[5,6,7,8,9,10],ent:"Se ressème et s’étale ; couper avant la floraison pour garder des feuilles parfumées ; mi-ombre."});
K2(["Estragon"],{tr:[3,4],rc:[5,6,7,8,9],ent:"Soleil, sol drainant ; diviser les touffes tous les 3 à 4 ans.",mul:"Division de touffes (l’estragon français ne se multiplie pas par semis)."});
K2(["Livèche"],{tr:[3,4],rc:[5,6,7,8,9],ent:"Grande vivace (1,5 à 2 m), sol frais et profond."});
K2(["Oseille","Oseille décorative","Oseille ronde"],{gt:[3,4,5,8,9],rc:[4,5,6,7,8,9,10],ent:"Couper les hampes florales ; diviser les touffes tous les 3 à 4 ans."});
K2(["Topinambour"],{tr:[3,4],rc:[10,11,12,1,2],ent:"Très envahissant : cultiver dans un coin dédié ; arracher au fur et à mesure des besoins.",mal:"Peu sensible ; limaces sur les jeunes pousses."});
K2(["Scorsonère (salsifis noir)"],{gt:[3,4,5],rc:[10,11,12,1,2,3],ent:"Sol profond, meuble et sans cailloux."});
K2(["Raifort"],{tr:[3,4],rc:[10,11,12,1,2,3],ent:"Très envahissant : cultiver en bac ou avec une barrière enterrée."});
K2(["Crosne du Japon"],{tr:[3,4],rc:[11,12,1,2],ent:"Sol frais et léger ; les tubercules se récoltent au fur et à mesure en hiver."});
K2(["Ail des ours"],{tr:[2,3,9,10],rc:[3,4,5],rct:"Feuilles au printemps, avant la floraison",ent:"Sol frais, humifère, mi-ombre ; se naturalise.",mal:"À ne pas confondre avec le muguet ou le colchique, toxiques."});
K2(["Consoude","Consoude russe"],{tr:[3,4,9,10],rc:[5,6,7,8,9],ent:"Faucher 3 à 4 fois par an (purin, paillage) ; très envahissante par ses racines."});
K2(["Grande Ortie"],{gt:[3,4],rc:[3,4,5],rct:"Jeunes pousses au printemps, avec des gants",ent:"Se plaît en sol riche en azote ; sert au purin."});
K2(["Mauve sylvestre"],{tr:[3,4,9,10],rc:[5,6,7,8,9]});
K2(["Guimauve"],{tr:[3,4,9,10],rc:[7,8,9,10,11],rct:"Fleurs en été, racines en automne",ent:"Sol frais, soleil ou mi-ombre."});
K2(["Pissenlit"],{gt:[3,4,8,9],rc:[3,4,5,10,11],rct:"Feuilles au printemps, racines à l’automne"});
K2(["Achillée millefeuille"],{tr:[3,4,9,10],rc:[6,7,8,9],ent:"Rustique, sol pauvre ; se ressème facilement."});
K2(["Échinacée pourpre","Échinacée pâle"],{tr:[3,4,9,10],rc:[7,8,9],ent:"Soleil, sol drainant ; diviser tous les 3 à 4 ans ; laisser les têtes pour les oiseaux en hiver."});
K2(["Camomille romaine"],{tr:[3,4],rc:[6,7,8]});
K2(["Valériane"],{tr:[3,4,9,10],rc:[9,10,11],rct:"Racines récoltées à partir de la 2e année",ent:"Sol frais."});
K2(["Millepertuis"],{tr:[3,4,9,10],rc:[6,7],rct:"Sommités fleuries cueillies par temps sec",uti:"Interactions médicamenteuses nombreuses : demander conseil à un professionnel avant tout usage."});
K2(["Tanaisie commune"],{tr:[3,4,9,10],rc:[7,8,9],uti:"Plante toxique à l’ingestion : usage externe ou purin seulement."});
K2(["Monarde","Monarde sauvage"],{tr:[3,4,9,10],rc:[7,8,9],ent:"Sol frais, soleil ou mi-ombre ; diviser tous les 3 ans.",mal:"Oïdium si le sol est trop sec."});
K2(["Cataire"],{tr:[3,4,9,10],rc:[6,7,8,9],ent:"Sol drainant ; attire les chats ; couper après la floraison."});
K2(["Violette odorante"],{rc:[2,3,4]});
K2(["Primevère"],{rc:[3,4,5]});
K2(["Reine-des-prés"],{tr:[3,4,9,10],rc:[6,7,8],ent:"Sol frais à humide, mi-ombre."});
K2(["Fougère-à-l'autruche"],{rc:[4,5],rct:"Crosiers récoltés au printemps, toujours consommés cuits"});
K2(["Sarriette d'hiver"],{tr:[3,4,9,10],rc:[5,6,7,8,9,10],ent:"Sol drainant, soleil ; tailler au printemps."});
K2(["Érable à Sucre"],{rc:[2,3],rct:"Sève récoltée à la fin de l’hiver, quand les nuits gèlent et les jours dégèlent"});


/* ===== Lot 3 : légumes complémentaires, aromatiques, fruitiers méditerranéens ===== */
var CH="Selon la variété (précoce, d’été, d’automne, d’hiver)";
KA("Poirier commun",["Poirier"]);KA("Cerisier aigre",["Cerisier"]);KA("Abricotier scout",["Abricotier"]);
KA("Groseille / Gadelle / Cassis",["Groseillier à grappes","Groseillier à maquereau","Cassissier","Casseille","Groseillier doré"]);
KA("Bleuet / Bleuetier corymbe",["Myrtillier"]);KA("Canneberge (grande)",["Canneberge"]);
KA("Kiwi arctique",["Kiwi","Kiwaï"]);KA("Vigne à raisins",["Vigne cultivée"]);
KA("Rosier rose (églantier)",["Églantier"]);KA("Amélanchier du canada",["Amélanchier"]);
KA("Aronie noire",["Aronie"]);KA("Goji (Lyciet de Chine)",["Goji"]);KA("Houblon",["Houblon commun"]);
KA("Tilleul à petite feuille",["Tilleul à grandes feuilles"]);KA("Noisetier de Bysance",["Noisetier commun"]);
KA("Châtaignier hybride",["Châtaignier"]);KA("Fenouil",["Fenouil doux","Fenouil 'Bronze'"]);
KA("Laitue",["Laitue (batavia, romaine, feuille de chêne)"]);
K2(["Chou-fleur","Chou romanesco"],{gs:[3,4,5],tr:[5,6,7],rc:[8,9,10,11],rct:CH,ent:"Sol riche et frais, arrosage régulier ; plier quelques feuilles sur la pomme pour la garder blanche.",mal:"Piéride, altises, mouche du chou, hernie du chou."});
K2(["Brocoli"],{gs:[3,4,5],tr:[5,6,7],rc:[8,9,10,11],rct:"Couper la pomme centrale, les rejets suivent ensuite",ent:"Sol riche et frais, arrosage régulier.",mal:"Piéride, altises, mouche du chou."});
K2(["Chou de Bruxelles"],{gs:[3,4],tr:[5,6],rc:[10,11,12,1,2],ent:"Butter les pieds ; étêter en fin d’été pour faire grossir les choux.",mal:"Piéride, pucerons cendrés, mouche du chou."});
K2(["Chou-rave"],{gs:[3,4,5],gt:[4,5,6],tr:[5,6,7],rc:[6,7,8,9,10],rct:"Cueillir quand le renflement atteint la taille d’une balle de tennis"});
K2(["Chou chinois (pe-tsaï)"],{gt:[7,8],rc:[10,11],sem:"Semis de mi-été pour éviter la montée en graines."});
K2(["Pak-choï"],{gt:[4,5,7,8],rc:[6,7,9,10],sem:"Semis au printemps ou de mi-été à août ; il monte en graines en jours longs.",mal:"Altises, limaces."});
K2(["Céleri-branche"],{gs:[2,3],tr:[5],rc:[7,8,9,10],ent:"Sol riche et frais, arrosage abondant."});
K2(["Cresson alénois"],{gt:[3,4,5,6,7,8,9,10],rc:[4,5,6,7,8,9,10,11],sem:"Semis en place, récolte en 2 à 3 semaines."});
K2(["Radis noir","Radis daïkon"],{gt:[7,8,9],rc:[10,11,12],sem:"Semis de mi-été en place pour une récolte d’automne.",mal:"Altises, mouche du chou."});
K2(["Rutabaga"],{gt:[6,7],rc:[10,11,12,1,2],sem:"Semis en place début d’été, sol frais."});
K2(["Scarole","Frisée"],{gt:[6,7,8],rc:[9,10,11],sem:"Semis de juin à août ; lier les feuilles pour blanchir le cœur.",mal:"Limaces, pucerons."});
K2(["Bette (blette, poirée)","Bette","Blette"],{gt:[4,5,6,7],rc:[6,7,8,9,10,11],sem:"Semis en place d’avril à juillet ; récolte des feuilles extérieures.",ent:"Arrosage régulier ; cueillir sans arracher pour que la touffe repousse."});
K2(["Quinoa"],{gt:[4,5],rc:[9,10],sem:"Semis en place au printemps, sol bien drainé."});
K2(["Patate douce"],{tr:[5,6],rc:[9,10],trt:"Boutures ou plants, sol bien réchauffé",ent:"Sol léger et drainé, chaleur ; paillage plastique ou organique."});
K2(["Physalis"],{gs:[3,4],tr:[5,6],rc:[8,9,10],gst:"20 °C",ent:"Soleil, tuteur léger ; les fruits mûrs tombent dans leur lanterne."});
K2(["Lentille"],{gt:[3,4],rc:[7,8],sem:"Semis en place au printemps, sol léger et pauvre."});
K2(["Pois chiche"],{gt:[3,4],rc:[8,9],sem:"Semis en place au printemps, sol léger et chaud."});
K2(["Soja (edamame)"],{gt:[5,6],rc:[8,9,10],sem:"Semis en place quand le sol est réchauffé."});
K2(["Pourpier d’été","Pourpier d'été"],{gt:[5,6,7],rc:[6,7,8,9],sem:"Semis en place après les gelées, sol léger au soleil."});
K2(["Tétragone cornue"],{gs:[4],tr:[5,6],rc:[6,7,8,9,10],sem:"Semis sous abri en avril ; remplace l’épinard en été.",ent:"Arrosage régulier ; cueillir les jeunes pousses."});
K2(["Gombo (okra)"],{gs:[4],tr:[5,6],rc:[7,8,9],gst:"20-25 °C",ent:"Chaleur et soleil indispensables."});
K2(["Phacélie"],{gt:[3,4,5,6,7,8,9],ent:"Engrais vert mellifère ; faucher avant la montée en graines pour le laisser en paillage."});
K2(["Camomille matricaire"],{gt:[3,4,9],rc:[6,7,8],sem:"Semis en place, se ressème seule."});
K2(["Verveine citronnelle"],{tr:[4,5],rc:[6,7,8,9,10],ent:"Gélive : l’abriter en hiver ; soleil, sol drainant."});
K2(["Laurier-sauce"],{tr:[3,4,9,10],rc:ALL,ent:"Sol drainant ; les jeunes sujets craignent les gelées fortes."});
K2(["Sureau noir"],{tr:HIV,rc:[5,6,8,9],rct:"Fleurs en mai-juin ; baies cuites en août-septembre"});
K2(["Figuier commun"],{tr:[11,12,3],rc:[8,9,10],ent:"Soleil, sol drainant, abri contre le froid humide ; taille légère."});
K2(["Olivier"],{tr:[3,4,9,10],rc:[10,11,12],ent:"Soleil, sol drainant ; craint les gels forts."});
K2(["Grenadier"],{tr:[3,4,10,11],rc:[10,11],ent:"Soleil, sol drainant ; craint les gels forts."});
K2(["Plaqueminier (kaki)"],{tr:HIV,rc:[10,11,12],ent:"Soleil, sol profond ; récolter après les premières fraîcheurs."});
K2(["Amandier"],{tr:HIV,rc:[8,9,10],ent:"Floraison précoce sensible aux gelées tardives ; sol drainant, soleil."});
K2(["Noyer commun"],{tr:HIV,rc:[9,10],ent:"Grand arbre, prévoir beaucoup de place ; peut gêner certaines plantes voisines par la juglone."});
K2(["Citronnier","Oranger","Mandarinier","Clémentinier","Pamplemoussier","Kumquat"],{tr:[4,5],ent:"En pot, à rentrer à l’abri du gel en hiver ; sol drainant, eau peu calcaire.",mal:"Cochenilles, pucerons."});


/* ===== Lot 4 : plantes médicinales (usages traditionnels, précautions) ===== */
function XS(name,o){var k=nrm(name),b=KBI[k]||{n:[name]};var e=Object.assign({},b,o);KBI[k]=e;if(KB.indexOf(e)<0)KB.push(e)}
function XM(list){list.forEach(function(a){XS(a[0],Object.assign({me:true,uti:"Usage traditionnel : "+a[1]},a[2]||{}))})}
XM([
["Menthe poivrée","digestion et nausées, en infusion."],
["Menthe verte","digestion et nausées, en infusion."],
["Thym vulgaire","antiseptique des voies respiratoires, en infusion ou en sirop."],
["Romarin officinal","tonique, soutien du foie, en infusion. À éviter à forte dose pendant la grossesse."],
["Mélisse officinale (citronnelle)","stress et digestion, en infusion."],
["Sauge officinale","régulation hormonale, gorge (gargarismes). À éviter pendant la grossesse et l’allaitement."],
["Lavande vraie","apaisante (infusion, sachets). L’huile essentielle se dilue et reste d’usage externe pour les petites brûlures."],
["Lavande aspic","apaisante ; l’huile essentielle reste d’usage externe, diluée."],
["Hysope","voies respiratoires, en infusion."],
["Camomille matricaire","anti-inflammatoire et digestion, en infusion."],
["Achillée millefeuille","cicatrisante, troubles du cycle féminin. À éviter pendant la grossesse ; peut provoquer des allergies chez les sujets sensibles aux Astéracées."],
["Échinacée pourpre","soutien de l’immunité, en cure courte."],
["Pissenlit","soutien du foie, diurétique (feuilles, racines)."],
["Souci (calendula)","soin de la peau, en pommade ou huile macérée."],
["Arnica des montagnes","coups et bosses, en usage externe uniquement : toxique par voie interne. Plante protégée dans de nombreuses régions, ne pas la cueillir en nature."],
["Bardane","soin de la peau, dépurative (racine).",{gt:[3,4],rc:[9,10],rct:"Racines récoltées à l’automne de la 1re année"}],
["Grande aunée","voies respiratoires (racine).",{tr:[3,4,10,11],rc:[10,11],rct:"Racines récoltées après 2 à 3 ans de culture",ent:"Très grande vivace (2 m), sol frais et profond."}],
["Tagète (œillet d'Inde)","plante compagne qui éloigne certains nématodes au potager.",{gs:[3,4],tr:[5],rc:[7,8,9,10],eg:[9,10],egt:"Laisser sécher les fleurs fanées et récupérer les graines"}],
["Anis vert","coliques et ballonnements, en infusion des graines.",{gt:[4,5],rc:[8,9],eg:[8,9],rct:"Graines récoltées quand les ombelles brunissent"}],
["Fenouil doux","coliques et ballonnements, en infusion des graines."],
["Angélique officinale","tonique et digestive. Photosensibilisante : éviter le soleil après contact ou consommation."],
["Carvi","carminatif, contre les ballonnements (graines)."],
["Radis noir","drainage du foie, cure de jus ou de rondelles."],
["Moutarde noire","cataplasmes décongestionnants : à employer avec précaution car ils peuvent brûler la peau."],
["Cresson de fontaine","dépuratif, riche en minéraux. À cueillir seulement dans une eau saine (risque de parasites en eau de pâturage)."],
["Ail cultivé","soutien cardiovasculaire et de la tension. À signaler en cas de traitement anticoagulant."],
["Belladone","très toxique : plante réservée à la pharmacie, aucun usage en automédication."],
["Consoude officinale","cicatrisante des tissus et fractures, en usage externe uniquement (usage interne déconseillé : alcaloïdes toxiques pour le foie)."],
["Bourrache","soin de la peau (huile de graines). Éviter la consommation régulière des feuilles (alcaloïdes)."],
["Grande ortie","reminéralisante, diurétique, anti-rhumatismale, riche en fer ; le purin fertilise le potager."],
["Plantain lancéolé","cataplasme sur piqûres d’insectes et d’orties, émollient contre la toux.",{gt:[4,5],rc:[5,6,7,8,9]}],
["Grand plantain","cataplasme sur piqûres d’insectes, émollient contre la toux.",{rc:[5,6,7,8,9]}],
["Guimauve","mucilage adoucissant pour la toux sèche et les muqueuses irritées."],
["Mauve sylvestre","mucilage adoucissant pour la toux sèche et les maux de gorge."],
["Tilleul à petite feuille","sédatif doux et antispasmodique (fleurs), jeunes feuilles comestibles."],
["Valériane","sommeil et anxiété (racine). Peut provoquer de la somnolence."],
["Sureau noir","fleurs sudorifiques, baies antivirales (cuites)."],
["Coquelicot","pétales calmants contre la toux et les troubles légers du sommeil.",{gt:[3,4,9,10],rc:[5,6,7],eg:[7,8],egt:"Récolter les capsules sèches et secouer les graines",sem:"Semis à la volée en place, il supporte mal le repiquage ; se ressème facilement."}],
["Chélidoine","latex orangé appliqué sur les verrues, usage externe. Plante toxique : ne jamais l’ingérer."],
["Bouillon-blanc (molène)","fleurs pectorales adoucissantes pour les bronches (filtrer l’infusion pour retirer les poils).",{gt:[5,6,7],rc:[7,8,9],rct:"Fleurs cueillies à partir de la 2e année (bisannuelle)"}],
["Rue officinale","plante toxique et photosensibilisante : usage interne déconseillé ; manipuler avec des gants.",{ent:"Soleil, sol drainant."}],
["Aloe vera","gel de la feuille cicatrisant et apaisant pour la peau (usage externe).",{ent:"Craint le gel : à cultiver en pot et à rentrer l’hiver ; sol très drainant."}],
["Reine-des-prés","anti-inflammatoire, « aspirine végétale ». À éviter en cas d’allergie à l’aspirine."],
["Aubépine","cœur, palpitations, sommeil. Demander un avis médical en cas de traitement cardiaque.",{tr:HIV,rc:[5,9,10],rct:"Fleurs en mai, fruits à l’automne"}],
["Ronce (feuilles)","gargarismes astringents."],
["Sorbier des oiseleurs","baies riches en vitamine C, à consommer cuites ou séchées.",{tr:HIV,rc:[8,9,10]}],
["Bruyère callune","drainante et urinaire, en infusion."],
["Busserole","antiseptique urinaire, en cure courte. À éviter pendant la grossesse."],
["Gaulthérie couchée","antalgique musculaire en usage externe ; l’huile essentielle est toxique par voie interne."],
["Cassissier","feuilles pour les articulations, en infusion.",{rc:[6,7],rct:"Baies en juillet, feuilles en juin-juillet"}],
["Vigne rouge","feuilles pour la circulation veineuse et les jambes lourdes."],
["Passiflore officinale","sommeil et anxiété, en infusion.",{tr:[4,5],rc:[7,8,9],rct:"Parties aériennes fleuries, en été"}],
["Gingembre","anti-nauséeux et tonique (rhizome)."],
["Curcuma","anti-inflammatoire articulaire et digestif (rhizome)."],
["Ginkgo biloba","circulation cérébrale et périphérique (feuilles). Attention en cas de traitement anticoagulant.",{tr:HIV}],
["Olivier","feuilles hypotensives, en infusion."],
["Frêne à manne","feuilles diurétiques et anti-inflammatoires."],
["Saule blanc","écorce riche en salicyline, « aspirine végétale ». À éviter en cas d’allergie à l’aspirine.",{rc:[3,4],rct:"Écorce de jeunes rameaux récoltée au printemps",tr:HIV}],
["Pin sylvestre","bourgeons pectoraux (sirops, infusions).",{rc:[3,4,5],rct:"Bourgeons récoltés au printemps"}],
["Genévrier commun","baies digestives et diurétiques. À éviter pendant la grossesse et en cas de maladie des reins.",{rc:[9,10]}],
["Bourdaine","écorce laxative, à utiliser séchée depuis plus d’un an.",{tr:HIV}],
["Laurier-sauce","digestif et antiseptique."],
["Gattilier","régulateur hormonal féminin. Demander un avis médical avant usage.",{tr:[3,4,10],rc:[9,10],rct:"Baies mûres à l’automne",ent:"Soleil, sol drainant."}],
["Hélichryse italienne","anti-hématome, en usage externe.",{tr:[3,4,9,10],rc:[6,7,8],ent:"Soleil, sol très drainant."}],
["Absinthe","amère et tonique digestive. Toxique à dose élevée et à éviter pendant la grossesse."],
["Épine-vinette commune","baies acidulées, écorce tonique pour le foie. À éviter pendant la grossesse.",{tr:HIV,rc:[9,10]}],
["Ciste ladanifère","résine cicatrisante pour la peau.",{ent:"Soleil, sol pauvre et drainant."}],
["Althéa (Hibiscus syriacus)","fleurs comestibles et émollientes."],
["Houblon","cônes sédatifs et digestifs."],
["Schisandra de Chine","plante adaptogène (baies)."],
["Lierre grimpant","feuilles aux propriétés détergentes (saponines). Baies toxiques."],
["Salsepareille d’Europe","racines dépuratives et sudorifiques ; jeunes pousses comestibles."],
["Viorne obier","écorce antispasmodique."],
["Chèvrefeuille du Japon","antiviral en médecine chinoise."],
["Eucalyptus","voies respiratoires (feuilles, huile essentielle diluée).",{ent:"Craint les gels forts ; croissance rapide."}],
["Moringa oleifera","feuilles très nutritives."],
["Myrte commun","antiseptique des voies respiratoires.",{ent:"Soleil ou mi-ombre, sol drainant ; craint les gels forts."}]
]);


/* ===== Alias sans parenthèses + compléments ===== */
XM([["Armoise","digestive, utilisée traditionnellement pour le cycle féminin. À éviter pendant la grossesse."]]);
KA("Hysope",["Hysope officinale"]);KA("Guimauve",["Guimauve officinale"]);KA("Valériane",["Valériane officinale"]);
Object.keys(KBI).forEach(function(k){var s=k.replace(/\s*\(.*\)/,"").trim();if(s&&s!==k&&!KBI[s])KBI[s]=KBI[k]});
KBI[nrm("Tagète")].uti="Plante compagne : éloigne certains nématodes au potager.";


/* ===== Lot 5 : lianes et arbustes ===== */
KA("Concombre",["Concombre grimpant"]);KA("Petit pois",["Pois à rames"]);
KA("Sarriette d'hiver",["Sarriette des montagnes"]);
KA("Mûrier ronce",["Mûre de Logan","Tayberry"]);KA("Aronie noire",["Aronia"]);KA("Cognassier japonais",["Cognassier du Japon"]);
K2(["Cyclanthère"],{gs:[4],tr:[5,6],rc:[8,9,10],ent:"Grimpante vigoureuse à palisser ; chaleur ; les fruits creux se farcissent."});
K2(["Courge de Siam"],{gs:[4],tr:[5],rc:[10,11],ent:"Liane très vigoureuse (plusieurs mètres) : prévoir beaucoup de place et un support solide."});
K2(["Momordique (margose)"],{gs:[3,4],tr:[5,6],rc:[8,9,10],ent:"Besoin de chaleur : sous abri en climat frais ; palissage."});
K2(["Dolique d'Égypte (lablab)","Dolique d’Égypte (lablab)"],{gt:[5,6],rc:[8,9,10],ent:"Annuelle grimpante qui aime la chaleur ; gousses et graines à consommer cuites uniquement."});
K2(["Glycine"],{tr:[3,4,10,11],ent:"Très vigoureuse : support très solide, taille en été et en fin d’hiver ; graines et gousses toxiques.",mul:"Marcottage, bouturage."});
K2(["Gesse vivace"],{tr:[3,4,9,10],ent:"Vivace très rustique qui s’accroche seule ; fixe l’azote."});
K2(["Apios (pomme de terre des Indiens)"],{tr:[3,4],rc:[10,11,12],rct:"Tubercules récoltés après la chute des feuilles, toujours cuits",ent:"Liane vivace à sol frais ; patience de 2 à 3 ans avant de bonnes récoltes ; fixe l’azote."});
K2(["Chèvrefeuille des bois"],{tr:HIV,rc:[6,7],rct:"Fleurs cueillies en début de floraison",me:true,uti:"Usage traditionnel : fleurs pectorales. Baies toxiques.",ent:"Pied à l’ombre et tête au soleil ; tailler après la floraison."});
K2(["Ipomée"],{gt:[5],ent:"Annuelle grimpante, semis en place après les gelées ; sol pas trop riche ; graines toxiques."});
K2(["Renouée grimpante"],{tr:[3,4,10,11],ent:"Très vigoureuse et envahissante (jusqu’à 10 m) ; la couper sévèrement en fin d’hiver."});
K2(["Boussingaultie (madère)"],{tr:[4,5],ent:"Liane vivace gélive : rentrer les tubercules à l’abri l’hiver ; croissance rapide."});
K2(["Igname de Chine"],{tr:[4,5],rc:[10,11,12],ent:"Liane vivace ; tubercules longs : sol meuble et profond, ou culture en tube ; bulbilles aériennes."});
K2(["Rosier liane"],{tr:HIV,ent:"Palisser les longues branches ; taille de fin d’hiver ; les cynorhodons nourrissent les oiseaux."});
K2(["Vigne vierge"],{tr:[11,3],ent:"Très vigoureuse, s’accroche seule ; belles couleurs d’automne ; baies toxiques pour l’homme."});
K2(["Grenadille (fruit de la passion)"],{gs:[3,4],tr:[5],rc:[9,10,11],ent:"Craint le gel : sous abri hors des régions très douces ; palissage."});
K2(["Passiflore bleue"],{tr:[4,5],rc:[7,8,9,10],rct:"Fleurs en été ; fruits comestibles mais peu savoureux",ent:"Rustique jusqu’à environ −10 °C en sol drainé ; palissage."});
K2(["Akébie à cinq feuilles"],{tr:[3,4,10,11],rc:[9,10],ent:"Liane vigoureuse, mi-ombre ; deux plants (clones différents) souvent nécessaires pour fructifier."});
K2(["Sauge ananas"],{tr:[5],rc:[8,9,10],ent:"Gélive : rentrer en hiver ; feuilles parfumées, fleurs rouges comestibles en automne.",mul:"Bouturage."});
K2(["Sauge sclarée"],{gt:[4,5],rc:[6,7,8],ent:"Bisannuelle au soleil, sol drainant ; à éviter pendant la grossesse."});
K2(["Germandrée petit-chêne"],{tr:[3,4,9,10],ent:"Soleil, sol drainant ; taille au printemps.",uti:"Usage interne déconseillé (atteintes du foie rapportées).",me:true});
K2(["Thym-citron"],{tr:[3,4,9,10],rc:[5,6,7,8,9],ent:"Taille après la floraison ; sol drainant, plein soleil."});
K2(["Aurone (armoise citronnelle)"],{tr:[3,4,9,10],ent:"Soleil, sol pauvre ; arbrisseau aromatique utilisé contre les mites."});
K2(["Santoline"],{tr:[3,4,9,10],ent:"Soleil, sol pauvre et drainant ; tailler court après la floraison ; répulsive pour les mites."});
K2(["Genêt à balais"],{ent:"Soleil, sol pauvre ; fixe l’azote ; toutes les parties sont toxiques."});
K2(["Ajonc d'Europe","Ajonc d’Europe"],{ent:"Sol pauvre et acide ; épineux ; fixe l’azote ; tailler après la floraison."});
K2(["Baguenaudier"],{ent:"Soleil, sol pauvre ; fixe l’azote ; graines toxiques."});
K2(["Cytise"],{ent:"Toutes les parties sont toxiques, graines surtout : à éviter près des enfants."});
K2(["Faux-indigo"],{ent:"Fixe l’azote, sol pauvre ; peut devenir envahissant au bord des cours d’eau."});
K2(["Luzerne arborescente"],{ent:"Soleil, sol drainant ; craint les gels forts ; fixe l’azote."});
KA("Althéa (Hibiscus syriacus)",["Guimauve arbustive"]);
XS("Althéa (Hibiscus syriacus)",{tr:[3,4,10,11],ent:"Soleil, sol drainant ; taille en fin d’hiver ; floraison tardive (été-automne)."});
K2(["Chèvrefeuille comestible (camerisier)"],{tr:[10,11,3],rc:[5,6],ent:"Très rustique ; prévoir au moins deux variétés pour la pollinisation ; premiers fruits de l’année."});
K2(["Viorne lantane"],{tr:HIV,ent:"Rustique, tous sols y compris calcaires ; baies toxiques crues ; haie champêtre."});
K2(["Prunellier"],{tr:HIV,rc:[9,10,11],rct:"Cueillir après les premières gelées, les fruits sont moins âpres",ent:"Haie défensive qui drageonne ; fruits pour confitures et liqueurs."});
K2(["Airelle rouge"],{tr:[10,11,3],rc:[8,9,10],ent:"Sol acide (pH 4 à 5,5), frais, mi-ombre."});
K2(["Arbousier"],{tr:[10,11,3],rc:[10,11,12],ent:"Tolère le calcaire (contrairement à la plupart des Éricacées), soleil ; fruits frais ou en confiture, en quantité modérée."});
K2(["Nerprun purgatif"],{ent:"Baies et écorce laxatives violentes : usage déconseillé ; haie champêtre."});
K2(["Céanothe"],{ent:"Fixe l’azote ; soleil, sol drainant et pauvre ; certaines espèces craignent les gels forts."});
K2(["Goumi du Japon"],{tr:[11,12,3],rc:[6,7],ent:"Soleil ; fixe l’azote ; peu exigeant."});
K2(["Chalef d'automne","Chalef d’automne"],{tr:[11,12,3],rc:[9,10],ent:"Fixe l’azote ; très vigoureux ; baies astringentes tant qu’elles ne sont pas bien mûres."});
K2(["Feijoa"],{tr:[3,4,10],rc:[10,11,12],ent:"Soleil ; craint les gels forts ; fleurs comestibles."});
K2(["Mahonia à feuilles de houx"],{tr:HIV,ent:"Rustique, mi-ombre ; floraison en hiver ; baies à consommer cuites."});
K2(["Ciste cotonneux"],{ent:"Soleil, sol pauvre et drainant ; certaines espèces craignent les gels forts."});
Object.keys(KBI).forEach(function(k){var s=k.replace(/\s*\(.*\)/,"").trim();if(s&&s!==k&&!KBI[s])KBI[s]=KBI[k]});


/* ===== Lot 6 : potagères complémentaires ===== */
KA("Physalis",["Coqueret du Pérou"]);KA("Dolique d'Égypte (lablab)",["Dolique"]);
K2(["Sarriette"],{gt:[4,5,6],rc:[6,7,8,9],ent:"Sarriette d’été (annuelle) : semis en place au soleil, sol léger ; accompagne les haricots."});
K2(["Shiso (pérille)"],{gs:[3,4],gt:[5],tr:[5],rc:[7,8,9],sem:"Les graines germent à la lumière : ne pas les recouvrir ; semis sous abri en avril ou en place en mai.",ent:"Pincer pour ramifier ; supporte la mi-ombre ; se ressème facilement."});
K2(["Chicorée"],{gt:[5,6,7],rc:[9,10,11],rct:"Selon le type (pain de sucre, witloof, à café)",ent:"Sol profond et frais ; éclaircir."});
K2(["Endive"],{gt:[5,6],rc:[11,12,1,2],sem:"Semis en place de mai à juin ; arracher les racines en novembre et les forcer à l’obscurité (cave, seau).",rct:"Chicons récoltés après 3 à 4 semaines de forçage"});
K2(["Trévise"],{gt:[6,7],rc:[10,11,12],sem:"Semis de juin à juillet en place ou en pépinière."});
K2(["Cardon"],{gt:[4,5],rc:[10,11,12],sem:"Semis en poquets en avril-mai, sol riche.",ent:"Arrosage abondant ; lier et envelopper les côtes 3 à 4 semaines avant la récolte pour les blanchir."});
K2(["Salsifis"],{gt:[3,4,5],rc:[10,11,12,1,2],sem:"Semis direct en sol profond et meuble.",ent:"Pas de fumure fraîche ni de cailloux ; arracher avec précaution (racines fragiles)."});
K2(["Ail rocambole"],{tr:[10,11],rc:[6,7],rct:"Bulbes et bulbilles aériens en juin-juillet",trt:"Caïeux ou bulbilles en automne"});
K2(["Oignon perpétuel"],{tr:[3,4,8,9],rc:[4,5,6,7,8,9,10],ent:"Vivace ; se multiplie par bulbilles aériennes ; récolter tiges et bulbes à volonté."});
K2(["Pepino"],{gs:[2,3],tr:[5,6],rc:[8,9,10],gst:"20 °C",ent:"Culture comme la tomate, craint le gel ; se bouture facilement."});
K2(["Chayotte (christophine)"],{tr:[4,5],rc:[9,10,11],trt:"Fruit entier mis à germer au chaud, pointe vers le bas",ent:"Liane vigoureuse ; craint le gel (souche vivace en climat doux)."});
K2(["Luffa"],{gs:[3,4],tr:[5,6],rc:[7,8,9,10],rct:"Jeunes fruits comestibles ; laisser mûrir sur pied pour l’éponge",ent:"Besoin d’une longue saison chaude, palissage."});
K2(["Calebasse"],{gs:[4],tr:[5],rc:[9,10],ent:"Liane très vigoureuse ; fruits à faire sécher pour les récipients ; jeunes fruits comestibles."});
K2(["Kiwano"],{gs:[4],tr:[5,6],rc:[9,10],ent:"Cucurbitacée grimpante qui aime la chaleur ; palissage."});
K2(["Haricot d'Espagne","Haricot d’Espagne"],{gt:[5,6],rc:[7,8,9,10],ent:"Grimpant jusqu’à 3 m, fleurs rouges ; les graines crues sont toxiques (à cuire)."});
K2(["Arachide"],{gt:[5],rc:[10],ent:"Chaleur et sol léger ; butter après la floraison."});
K2(["Lupin"],{gt:[3,4,9,10],ent:"Engrais vert fixateur d’azote ; le lupin blanc n’aime pas le calcaire ; graines amères toxiques (sauf variétés douces)."});
K2(["Luzerne"],{gt:[3,4,5,8,9],ent:"Engrais vert ou fourrage vivace à racines profondes ; fixe l’azote ; sol drainé, neutre à calcaire."});
K2(["Trèfle"],{gt:[3,4,5,8,9],ent:"Engrais vert et couvre-sol fixateur d’azote ; semis à la volée."});
K2(["Arroche"],{gt:[3,4,5,6],rc:[5,6,7,8,9],ent:"Remplace l’épinard ; se ressème ; monte en graines en été."});
K2(["Amarante"],{gs:[4],gt:[5,6],rc:[6,7,8,9,10],eg:[9,10],rct:"Feuilles en été, graines à l’automne",ent:"Annuelle de climat chaud, semis en place après les gelées, sol léger."});
K2(["Chénopode Bon-Henri"],{gt:[3,4,5],rc:[4,5,6,7,8,9],rct:"Jeunes pousses comme des asperges au printemps, feuilles comme des épinards ensuite",ent:"Vivace rustique, sol riche."});
K2(["Plantain corne-de-cerf"],{gt:[3,4,5,8],rc:[4,5,6,7,8,9,10],ent:"Salade rustique à couper régulièrement."});
K2(["Hibiscus sabdariffa (bissap)"],{gs:[3,4],tr:[5,6],rc:[9,10],ent:"Chaleur longue : sous abri en climat frais ; calices récoltés avant les gelées."});
K2(["Sarrasin"],{gt:[5,6,7,8],ent:"Engrais vert à croissance rapide et mellifère ; sols pauvres ; craint le gel."});
K2(["Citronnelle (lemongrass)"],{tr:[5,6],rc:[7,8,9,10],ent:"Gélive : cultiver en pot et la rentrer l’hiver ; chaleur et eau ; récolter les tiges à la base."});
K2(["Blé"],{gt:[10,11],rc:[7,8],ent:"Céréale d’hiver : semis en octobre-novembre, moisson en juillet."});
K2(["Seigle"],{gt:[9,10,11],ent:"Engrais vert d’hiver qui couvre le sol et étouffe les adventices ; faucher avant l’épiaison."});
K2(["Avoine"],{gt:[9,10,3,4],ent:"Engrais vert ou céréale ; croissance rapide ; couvre bien le sol."});
K2(["Claytone de Cuba (pourpier d'hiver)","Claytone de Cuba (pourpier d’hiver)"],{gt:[9,10],rc:[11,12,1,2,3],ent:"Pourpier d’hiver : semis de septembre à octobre ; supporte l’ombre ; se ressème ; feuilles et fleurs comestibles."});
K2(["Ficoïde glaciale"],{gs:[3,4],tr:[5],rc:[6,7,8,9],ent:"Feuilles succulentes et croquantes ; soleil, sol léger."});
K2(["Épinard de Malabar"],{gs:[4],tr:[5,6],rc:[7,8,9,10],ent:"Liane potagère de chaleur à palisser ; ses feuilles remplacent l’épinard en été."});
K2(["Oca du Pérou"],{tr:[4,5],rc:[10,11,12],ent:"Butter les tiges ; récolter après les premières gelées sur le feuillage ; exposer les tubercules au soleil adoucit leur acidité."});
K2(["Capucine tubéreuse (mashua)"],{tr:[4,5],rc:[10,11],ent:"Tubercules plantés au printemps ; à consommer cuits (goût poivré)."});
K2(["Taro (madère)"],{tr:[5,6],rc:[10,11],ent:"Chaleur, humidité et sol riche ; toutes les parties se consomment cuites (oxalates)."});
K2(["Pimprenelle"],{gt:[3,4,5],rc:[4,5,6,7,8,9,10],ent:"Vivace aromatique au goût de concombre ; couper les fleurs ; se ressème."});
Object.keys(KBI).forEach(function(k){var s=k.replace(/\s*\(.*\)/,"").trim();if(s&&s!==k&&!KBI[s])KBI[s]=KBI[k]});


/* ===== Lot 7 : arbres (infos vérifiées sur le web, sources notées dans « Notes ») ===== */
K2(["Chêne pédonculé"],{ent:"Grand arbre (25 à 35 m). Préfère les sols riches, frais et profonds ; supporte l’engorgement mais souffre de la sécheresse (plus de 600 mm de pluie pendant la saison de végétation). Très exigeant en lumière dans le jeune âge ; bourgeons sensibles aux gelées tardives.",mal:"Processionnaire du chêne, tordeuse verte, oïdium du chêne, armillaire, maladie de l’encre.",no:"Sources : fiche espèce du ministère de l’Agriculture (INRAE, version 2023)."});
K2(["Alisier torminal"],{ent:"Arbre indigène de taille moyenne, résistant à la sécheresse. Soleil à mi-ombre, sol sec à frais ; floraison de mai à juin ; fruits appréciés de la faune.",no:"Sources : fiche espèce du ministère de l’Agriculture ; catalogue d’une pépinière publique."});
K2(["Cormier"],{ent:"Grand arbre (15 à 20 m) à bois dur, mellifère, aux fruits comestibles (cormes) que l’on utilise notamment en confitures.",no:"Sources : INRA ; Bretagne Environnement (guide des arbres du bocage)."});
K2(["Néflier commun"],{rc:[10,11],rct:"Après les premières gelées ; laisser blettir quelques semaines en lieu aéré avant de consommer",ent:"Soleil, sol bien drainé ; arroser la première année. Taille minimale : un élagage tous les 5 à 10 ans suffit, une taille annuelle supprime les fleurs situées en bout de rameau.",mal:"Sensible au feu bactérien.",no:"Sources : Jardiner Malin, Cuisine Sauvage, Techno-science (d’après Wikipédia)."});
K2(["Néflier du Japon"],{tr:[9,10,11],trt:"De préférence à l’automne, ou au printemps hors gel",rc:[4,5,6],rct:"Fruits mûrs d’avril à juin selon la région, maturité échelonnée : plusieurs passages",ent:"Persistant, de climat doux. Soleil et abri (mur au sud) ; racines peu ramifiées, donc éviter les transplantations ; taille douce après la récolte. L’arbre établi résiste à environ −10 °C, mais les fleurs gèlent vers −5 °C.",mal:"Mouche des fruits, tavelure.",no:"Sources : CIRAD (revue Fruits), Truffaut, Jardiner Malin."});
K2(["Jujubier commun"],{tr:[3],trt:"En fin d’hiver, près d’un mur exposé au sud",rc:[9,10],rct:"De début septembre à début octobre dans le sud de la France",ent:"Soleil, sol bien drainé ; rusticité d’environ −10 °C. Taille légère tous les 2 à 3 ans pour aérer le centre. Mise à fruit environ 3 ans après la plantation d’un arbre greffé. Certaines variétés sont épineuses.",mal:"Peu de bioagresseurs, mais très sensible à la mouche méditerranéenne des fruits.",no:"Sources : fiche technique Ecophytopic (ministère de l’Agriculture, projet DiversiGO, 2022) ; Jardiner Malin."});
K2(["Asiminier"],{tr:[10,11,3],trt:"Arbre en repos, à l’automne ou au début du printemps",rc:[9,10],rct:"De septembre à mi-octobre ; fruits très périssables, à cueillir dès qu’ils sont mûrs",ent:"Sol frais, bien drainé, pH 5 à 7 ; zones de rusticité USDA 5 à 9. Au moins deux plants différents pour la pollinisation croisée ; la racine pivotante est fragile à la plantation. Fructification 4 à 8 ans après plantation (environ 3 ans avec un arbre greffé).",uti:"Certaines personnes ont des douleurs digestives après avoir mangé le fruit.",no:"Sources : NC State Extension, University of Georgia Extension, ministère de l’Agriculture de l’Ontario, University of Wisconsin."});
K2(["Mûrier noir"],{tr:[10,11],rc:[6,7,8],rct:"De fin juin à début août",ent:"Plein soleil, sol bien drainé et profond ; croissance lente, 8 à 12 m ; supporte bien la sécheresse une fois installé ; taille en février-mars.",no:"Sources : Parc national de Port-Cros, Jardiner Malin, jardinerie en ligne."});
K2(["Yuzu"],{rc:[10,11,12,1],rct:"De l’automne au cœur de l’hiver, fruits bien jaunes",ent:"Agrume persistant, rustique jusqu’à environ −10 à −12 °C (les fruits gèlent avant le bois). Sol léger, non calcaire, acide à neutre ; eau peu calcaire ; en pot et hiverné à l’abri dans les régions froides.",no:"Sources : Jardiner Malin, Truffaut, Futura Sciences, lepotager-demesreves.fr."});
K2(["Oranger trifolié (Poncirus)","Oranger trifolié"],{ent:"Citronnier épineux à feuillage caduc, très rustique ; fruits non comestibles ; surtout utilisé comme porte-greffe pour les autres agrumes.",no:"Source : Jardiner Malin."});
K2(["Citron caviar"],{ent:"Très frileux (environ −2 °C) : culture en pot, à rentrer l’hiver. Sa pulpe en perles est très recherchée en cuisine.",no:"Source : Jardiner Malin."});
K2(["Combava"],{ent:"Très frileux (−1 à −2 °C) : pot, serre ou véranda. Feuilles et zeste très aromatiques, indispensables en cuisine asiatique.",no:"Source : Jardiner Malin."});
Object.keys(KBI).forEach(function(k){var s=k.replace(/\s*\(.*\)/,"").trim();if(s&&s!==k&&!KBI[s])KBI[s]=KBI[k]});


/* ===== Catégories de plantes ===== */
var fc="",CIX=null,CATG=[["Types",[["potagere","🥕 Potagères"],["medicinale","🌿 Médicinales"],["aromatique","🌱 Aromatiques"],["fruitier","🍎 Fruitiers"],["comestible","🍽️ Comestibles"],["arbre","🌳 Arbres"],["arbuste","🫐 Arbustes"],["liane","🍇 Lianes"]]],
["Utiles",[["pollinisateur","🐝 Pollinisateurs"],["azote","🫛 Fixateurs d’azote"],["accumulateur","♻️ Accumulateurs de nutriments"],["faune","🐦 Nourriture et abri pour la faune"],["couvresol","🍀 Couvre-sols"],["haie","🧱 Haies et brise-vent"],["berge","💧 Berges, talus, zones humides"],["engrais","🌾 Engrais verts"],["compagne","🤝 Plantes compagnes"],["ornement","🌸 Ornement"],["fleurcomestible","🏵️ Fleurs comestibles"]]],
["Milieux",[["ombre","🌑 Tolèrent l’ombre"],["sec","🏜️ Aiment le sec"],["humide","💦 Sols humides"]]],
["Autres",[["toxique","☠️ Toxiques ou à surveiller"],["sauvage","🍃 Sauvages comestibles"]]]];

function allCats(){var g=CATG.map(function(x){return[x[0],x[1].slice()]});(S.catx||[]).forEach(function(c){g[3][1].push([c.id,c.nom])});return g}
function catName(id){var r=id;allCats().forEach(function(g){g[1].forEach(function(c){if(c[0]==id)r=c[1]})});return r}
function AC(names,ids){names.forEach(function(n){var e=KBI[nrm(n)];if(!e){e={n:[n]};KBI[nrm(n)]=e;KB.push(e)}e.ca=(e.ca||[]).concat(ids.filter(function(i){return(e.ca||[]).indexOf(i)<0}))})}
AC(["Basilic","Sarriette","Shiso (pérille)","Persil","Cerfeuil","Coriandre","Aneth","Ciboulette","Estragon","Livèche","Menthe poivrée","Menthe verte","Menthe","Thym vulgaire","Romarin officinal","Sauge officinale","Lavande vraie","Lavande","Hysope","Mélisse officinale (citronnelle)","Origan","Marjolaine","Laurier-sauce","Pimprenelle","Verveine citronnelle","Sarriette d'hiver","Fenouil"],["aromatique"]);
AC(["Luzerne","Trèfle","Lupin","Phacélie","Sarrasin","Seigle","Avoine"],["engrais"]);
AC(["Capucine","Souci (calendula)","Bourrache"],["fleurcomestible"]);
AC(["Lavande","Lavande vraie","Tournesol","Souci (calendula)","Capucine","Glycine","Lilas","Vigne vierge","Ipomée","Rosier liane","Althéa (Hibiscus syriacus)","Passiflore bleue","Santoline","Monarde","Échinacée pourpre","Cataire","Sauge ananas","Céanothe","Chèvrefeuille des bois"],["ornement"]);
AC(["Tagète (œillet d'Inde)"],["compagne"]);
AC(["Belladone","Rue officinale","Chélidoine","Cytise","Genêt à balais","Baguenaudier","Nerprun purgatif","Tanaisie commune","Lierre grimpant","Glycine","Absinthe","Germandrée petit-chêne","Millepertuis"],["toxique"]);
AC(["Ail des ours","Pissenlit","Grande Ortie","Chénopode Bon-Henri","Fougère-à-l'autruche","Mauve sylvestre","Violette odorante","Primevère"],["sauvage"]);
function catIndex(){var T={},M2={P:"potagere",M:"medicinale",A:"arbre",B:"arbuste",L:"liane"};Object.values(FA()).forEach(function(f){Object.keys(f.p).forEach(function(k){f.p[k].forEach(function(p){var key=loose(p.replace(/\s*\(.*\)/,""));(T[key]=T[key]||{})[M2[k]]=1})})});return T}
function catsOf(n){var f=getF(n);if(Array.isArray(f.cats))return f.cats;if(!CIX)CIX=catIndex();var s={},t=CIX[loose(String(n).replace(/\s*\(.*\)/,""))]||{};Object.keys(t).forEach(function(k){s[k]=1});
var F0=({"Arbre":"arbre","Arbuste":"arbuste","Grimpante":"liane"});(f.fo||[]).forEach(function(x){if(F0[x])s[F0[x]]=1});
if(f.me)s.medicinale=1;if((f.co||[]).length)s.comestible=1;if(s.potagere)s.comestible=1;if((f.co||[]).indexOf("fruit")>-1&&!s.potagere)s.fruitier=1;
(f.fn||[]).forEach(function(x){var l=nrm(x);if(l.indexOf("azote")>-1&&l.indexOf("fixateur")>-1)s.azote=1;else if(l.indexOf("accumulateur")>-1)s.accumulateur=1;else if(l.indexOf("faune")>-1)s.faune=1;else if(l.indexOf("pollinisateurs")>-1)s.pollinisateur=1;else if(l.indexOf("couvre")>-1)s.couvresol=1;else if(l=="haie"||l.indexOf("haies et brise")>-1)s.haie=1;else if(l.indexOf("bande riveraine")>-1||l.indexOf("pentes")>-1||l.indexOf("inondable")>-1||l.indexOf("berges")>-1||l.indexOf("erosion")>-1)s.berge=1;else if(l.indexOf("engrais vert")>-1)s.engrais=1;else if(l.indexOf("plantes compagnes")>-1)s.compagne=1;else if(l=="ornement")s.ornement=1;else if(l.indexOf("fleurs comestibles")>-1)s.fleurcomestible=1});
if((f.sun||[])[2]||(f.sun||[])[4])s.ombre=1;if((f.eau||[])[0]&&!(f.eau||[])[2])s.sec=1;if((f.eau||[])[2]||(f.sol||[])[3])s.humide=1;
(f.ca||[]).forEach(function(x){s[x]=1});return Object.keys(s)}
function allPlants(){var u={};function add(n,raw){var c=String(n).replace(/\s*\(.*\)/,"").trim();if(!c||(S.gone||{})[FK(c)]||(S.gone||{})[FK(n)])return;var k=nrm(c);if(raw){if(!u[k]||u[k]===c)u[k]=String(n).trim()}else if(!u[k])u[k]=c}
Object.keys(PL).forEach(function(k){add(PL[k].n,1)});Object.values(FA()).forEach(function(f){Object.keys(f.p).forEach(function(k){f.p[k].forEach(function(x){add(x)})})});Object.keys(S.fiches||{}).forEach(function(k){add(getF(k).n)});C.forEach(function(c){add(c[0])});KB.forEach(function(e){if((e.ca||[]).length&&e.n[0])add(e.n[0])});
return Object.keys(u).map(function(k){return u[k]}).sort(function(a,b){return nrm(a)<nrm(b)?-1:1})}
function catMenu(){CIX=null;var cnt={};allPlants().forEach(function(n){catsOf(n).forEach(function(c){cnt[c]=(cnt[c]||0)+1})});
return'<div class="card" style="padding:10px">'+allCats().map(function(g){return'<div class="cgl">'+g[0]+'</div><div class="chips">'+g[1].map(function(c){return'<button class="chip'+(fc==c[0]?" on":"")+'" data-fc="'+c[0]+'">'+esc(c[1])+" ("+(cnt[c[0]]||0)+")</button>"}).join("")+"</div>"}).join("")+(fc?'<div class="row" style="justify-content:flex-start;margin-top:8px"><button data-fc="">✕ Toutes les catégories</button></div>':"")+"</div>"}
function catList(id){CIX=null;var L=allPlants().filter(function(n){return catsOf(n).indexOf(id)>-1});
return'<div class="sh" style="margin-top:12px"><h3>'+esc(catName(id))+' <span class="mut">'+L.length+' plante'+(L.length>1?"s":"")+'</span></h3><button class="pri" data-f="new">Nouvelle fiche</button></div><input id="q" type="search" placeholder="Chercher dans cette catégorie…">'+(L.length?L.map(function(n){return frow(n,inCal(n))}).join(""):'<div class="empty">Aucune plante dans cette catégorie pour le moment. Ajoutez-la depuis la case « Catégories » d’une fiche.</div>')}
var _fs30=fiches,MK30="🧬 Familles</button></div>";
fiches=function(){var h=_fs30();if(fv||fm)return h;var menu=catMenu();if(fc){var i=h.indexOf(MK30);return h.slice(0,i+MK30.length)+menu+catList(fc)}return h.replace(MK30,MK30+menu)};
V.fiches=fiches;
document.addEventListener("click",function(e){var b=e.target.closest("[data-fc]");if(!b)return;fc=fc==b.dataset.fc?"":b.dataset.fc;draw();window.scrollTo(0,0)});
function catHTML(sel){return allCats().map(function(g){return'<div class="cgl">'+g[0]+'</div><div class="cx">'+g[1].map(function(c){return'<button type="button" data-cx="'+c[0]+'" class="'+(sel[c[0]]?"on":"")+'">'+esc(c[1])+"</button>"}).join("")+"</div>"}).join("")+'<div class="cgl">Nouvelle catégorie</div><div style="display:flex;gap:6px"><input id="cnew" placeholder="Nom (ex : Plantes d’intérieur)" style="margin:0"><button type="button" data-cx="+">Ajouter</button></div>'}
function catWire(d,sel,repaint){d.onclick=function(e){var b=e.target.closest("[data-cx]");if(!b)return;var k=b.dataset.cx;if(k=="+"){var v=(d.querySelector("#cnew").value||"").trim();if(v){S.catx=S.catx||[];var id="x"+uid();S.catx.push({id:id,nom:v});sel[id]=1;save();repaint()}}else{if(sel[k])delete sel[k];else sel[k]=1;b.classList.toggle("on")}}}
function catDlg(n){var f=getF(n),sel={};catsOf(n).forEach(function(c){sel[c]=1});var d=document.getElementById("dlg");
function paint(){d.innerHTML='<h3>Catégories — '+esc(f.n)+'</h3><div class="mut">Une plante peut appartenir à plusieurs catégories. Ce qui est coché dès l’ouverture vient de vos listes et de vos données ; vous pouvez le modifier.</div>'+catHTML(sel)+'<div class="row"><button type="button" class="ghost" data-cr="auto">Revenir à l’automatique</button><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-cr="ok">Enregistrer</button></div>'}
paint();var base=function(){catWire(d,sel,paint)};base();
var wire=d.onclick;d.onclick=function(e){var b=e.target.closest("[data-cr]");if(!b)return wire(e);var k=FK(n);S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=f.n;if(b.dataset.cr=="auto")delete o.cats;else o.cats=Object.keys(sel);d.onclick=null;d.close();save();draw()};d.showModal()}
function newFicheDlg(){var sel={},d=document.getElementById("dlg");if(fc)sel[fc]=1;
function paint(){var nm=(d.querySelector("#fnm")||{}).value||"",em0=(d.querySelector("#fem")||{}).value||"🌱";d.innerHTML='<h3>Nouvelle fiche</h3><label>Nom de la plante<input id="fnm" value="'+esc(nm)+'"></label><label>Emoji (facultatif)<input id="fem" value="'+esc(em0)+'"></label><div class="ep">'+EMO.map(function(e){return'<button type="button" data-e="'+e+'">'+e+"</button>"}).join("")+'</div><div class="mut">Catégories (plusieurs possibles)</div>'+catHTML(sel)+'<div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-cr="ok">Créer la fiche</button></div>'}
paint();catWire(d,sel,paint);var wire=d.onclick;
d.onclick=function(e){var eb=e.target.closest("[data-e]");if(eb){d.querySelector("#fem").value=eb.dataset.e;return}var b=e.target.closest("[data-cr]");if(!b)return wire(e);var nm=d.querySelector("#fnm").value.trim();if(!nm){d.querySelector("#fnm").focus();return}var k=FK(nm);S.fiches=S.fiches||{};if(S.gone)delete S.gone[k];var o=S.fiches[k]=Object.assign(S.fiches[k]||{},{n:nm,em:d.querySelector("#fem").value||"🌱"});if(Object.keys(sel).length)o.cats=Object.keys(sel);fv=nm;d.onclick=null;d.close();save();draw()};d.showModal()}
fedit=function(n,isNew){if(isNew)return newFicheDlg();return cardEdit(n,"id")};
CARDS.cat=["Catégories",function(){return[]},function(){}];
IGB.cat=function(f){var ids=catsOf(f.n);return ids.length?tgs(ids.map(catName)):""};
var IG3=IGB;IGB={fa:IG3.fa,cat:IG3.cat};Object.keys(IG3).forEach(function(k){if(k!="fa"&&k!="cat")IGB[k]=IG3[k]});
var _ce30=cardEdit;cardEdit=function(n,c){if(c=="cat")return catDlg(n);_ce30(n,c)};


/* ===== Catégories : ajustements ===== */
AC(["Pommier","Poirier commun","Prunier","Pêcher","Cerisier aigre","Abricotier scout","Cognassier","Néflier commun","Néflier du Japon","Amandier","Figuier commun","Olivier","Grenadier","Plaqueminier (kaki)","Jujubier commun","Asiminier","Mûrier noir","Murier blanc","Noyer commun","Châtaignier hybride","Noisetier de Bysance","Citronnier","Yuzu","Kiwi arctique","Vigne à raisins","Groseille / Gadelle / Cassis","Bleuet / Bleuetier corymbe","Framboisier","Mûrier ronce","Canneberge (grande)","Aronie noire","Argousier","Goji (Lyciet de Chine)","Amélanchier du canada","Feijoa","Goumi du Japon","Airelle rouge","Fraisier","Sureau du canada","Arbousier","Prunellier","Grenadille (fruit de la passion)","Citron caviar","Combava"],["fruitier"]);


/* ===== Compagnonnage ===== */
var CP={a:"",b1:"",b2:"",d:1.5};

function cparts(s){var o=[],m=s.match(/\(([^)]*)\)/),main=s.replace(/\s*\([^)]*\)/g,"");main.split(/\s*(?:&|,)\s*/).forEach(function(x){if(x.trim())o.push(x.trim())});if(m)m[1].split(/\s*[&,\/]\s*/).forEach(function(x){if(/^[A-ZÉÈÀÂÔŒ]/.test(x))o.push(x)});return o}
function tmatch(a,b){var x=ftok(a),y=ftok(b);if(!x.length||!y.length)return 0;if(x.join(" ")==y.join(" "))return 3;if(fsub(x,y))return 2+x.length*.1;if(fsub(y,x))return 1;return 0}
function entryOf(name){var best=null,bs=0;COMP.forEach(function(e){e.al.forEach(function(a){var s=tmatch(a,name);if(s>bs){bs=s;best=e}})});return bs>=1?best:null}
function crel(e,name){var r={g:0,b:0};e.g.forEach(function(it){cparts(it).forEach(function(p){if(tmatch(p,name)>0)r.g=1})});e.b.forEach(function(it){cparts(it).forEach(function(p){if(tmatch(p,name)>0)r.b=1})});return r}
function verdict(A,B){var it=[],seen={};function add(o){var k=o.l+"|"+o.t;if(!seen[k]){seen[k]=1;it.push(o)}}
(S.pairs||[]).forEach(function(p){if((tmatch(p.a,A)&&tmatch(p.b,B))||(tmatch(p.a,B)&&tmatch(p.b,A)))add({l:p.t,t:p.why||"Votre association",mine:1})});
var EA=entryOf(A),EB=entryOf(B);[[EA,B],[EB,A]].forEach(function(q){var e=q[0];if(!e)return;var r=crel(e,q[1]);if(r.g)add({l:"good",t:refine(e.sy,q[1],"g")+(e.me?" "+refine(e.me,q[1],"g"):"")});if(r.b)add({l:"bad",t:refine(e.br,q[1],"b")})});
var mine=it.filter(function(x){return x.mine})[0],g=it.some(function(x){return x.l=="good"}),b=it.some(function(x){return x.l=="bad"}),lvl;
if(mine)lvl=mine.l;else if(g&&b)lvl="mixed";else if(b)lvl="bad";else if(g)lvl="good";else{var fa=famOf(A),fb=famOf(B);lvl=fa.length&&fb.length&&fa.some(function(x){return fb.indexOf(x)>-1})?"family":"none"}
return{lvl:lvl,items:it}}
var VI={good:"✅ Bon voisinage",bad:"⚠️ À éviter",mixed:"⚖️ Avis partagés",family:"🔸 Même famille",none:"➖ Aucune règle connue"};
function vbox(v){var tx=v.items.length?v.items.map(function(x){return"<p>"+(x.l=="good"?"✅":"⚠️")+" "+esc(x.t)+(x.mine?" <i>(votre association)</i>":"")+"</p>"}).join(""):(v.lvl=="family"?"<p>Deux plantes d’une même famille partagent souvent les mêmes maladies et ravageurs : mieux vaut les éloigner et pratiquer la rotation.</p>":"<p>Rien dans vos listes sur cette association.</p>");
return'<div class="vd '+v.lvl+'"><b>'+VI[v.lvl]+"</b>"+tx+"</div>"}
function chips(a,w){return a.map(function(x){return'<span class="tg on '+(w||"")+'">'+esc(x)+"</span>"}).join("")}
function ecp(i){return COMP.filter(function(e){return e.i==i})[0]}
function copts(sel){return'<option value="">— Choisir —</option>'+COMP.slice().sort(function(a,b){return nrm(a.n)<nrm(b.n)?-1:1}).map(function(e){return'<option value="'+e.i+'"'+(e.i==sel?" selected":"")+">"+esc(e.ic+" "+e.n)+"</option>"}).join("")}
function cdetail(e){var P=[["Soleil",e.su],["Eau",e.wa],["Plantation",e.pl],["Entretien",e.ca],["Récolte",e.ha]].filter(function(x){return x[1]});
var mp=(S.pairs||[]).filter(function(p){return tmatch(p.a,e.al[0])||tmatch(p.b,e.al[0])});
return'<div class="card"><h3>'+esc(e.ic+" "+e.n)+' <span class="mut">'+esc(e.fa)+"</span></h3><div class=\"cgl\">Bons compagnons</div><div>"+chips(e.g)+'</div><p class="mut" style="margin:6px 0">'+esc(e.sy)+'</p><div class="cgl">À éviter à proximité</div><div>'+chips(e.b,"w")+'</div><p class="mut" style="margin:6px 0">'+esc(e.br)+"</p>"+(e.me?'<div class="cgl">Mécanisme documenté</div><p style="margin:4px 0">'+esc(e.me)+"</p>":"")+
(mp.length?'<div class="cgl">Vos associations</div>'+mp.map(function(p){return'<div class="mut">'+(p.t=="good"?"✅":"⚠️")+" "+esc(p.a)+" + "+esc(p.b)+(p.why?" — "+esc(p.why):"")+"</div>"}).join(""):"")+
(P.length?'<div class="cgl">Culture</div>'+P.map(function(x){return'<div class="fr"><b>'+x[0]+"</b>"+esc(x[1])+"</div>"}).join(""):"")+
'<div class="row" style="justify-content:flex-start">'+e.al.slice(0,3).map(function(n){return'<button data-cp="fiche" data-n="'+esc(n)+'">Fiche : '+esc(n)+"</button>"}).join("")+"</div></div>"}
function parcAnalysis(){var h="";S.parcelles.forEach(function(p){var pl=S.plants.filter(function(x){return x.pid==p.id});if(pl.length<2)return;var lg=p.lg||4,lo=p.lo||3,rows=[];
for(var i=0;i<pl.length;i++)for(var j=i+1;j<pl.length;j++){var a=pl[i],b=pl[j];if(FK(a.nom)==FK(b.nom))continue;var d=(a.x!=null&&b.x!=null)?Math.hypot((a.x-b.x)/100*lg,(a.y-b.y)/100*lo):null;if(d!=null&&d>CP.d)continue;var v=verdict(a.nom,b.nom);if(v.lvl=="none"||v.lvl=="family")continue;rows.push({a:a,b:b,d:d,v:v})}
rows.sort(function(x,y){return(x.v.lvl=="good")-(y.v.lvl=="good")});var ng=rows.filter(function(r){return r.v.lvl=="good"}).length,nb=rows.length-ng;
h+='<div class="card"><b>'+esc(p.nom)+'</b> <span class="mut">'+pl.length+" plantations · ✅ "+ng+" · ⚠️ "+nb+"</span>"+(rows.length?rows.slice(0,14).map(function(r){return'<div class="pr">'+(r.v.lvl=="good"?"✅":r.v.lvl=="bad"?"⚠️":"⚖️")+" <b>"+esc(em(r.a.nom)+" "+r.a.nom)+"</b> + <b>"+esc(em(r.b.nom)+" "+r.b.nom)+"</b>"+(r.d!=null?' <span class="mut">('+r.d.toFixed(1).replace(".",",")+" m)</span>":"")+'<div class="mut">'+esc((r.v.items[0]||{}).t||"")+"</div></div>"}).join("")+(rows.length>14?'<div class="mut">… et '+(rows.length-14)+" autres.</div>":""):'<div class="mut" style="margin-top:6px">Aucune association connue entre les plantes voisines.</div>')+"</div>"});
return h||'<div class="empty">Plantez au moins deux plantes dans une parcelle (onglet Jardin, vue Plan) pour voir l’analyse.</div>'}
function compagnonnage(){var a=ecp(CP.a),e1=ecp(CP.b1),e2=ecp(CP.b2),vv=e1&&e2?verdict(e1.al[0],e2.al[0]):null,pairs=S.pairs||[];
return'<div class="sh"><h2>Compagnonnage</h2></div><div class="mut" style="margin:-4px 0 10px">Associations de vos listes (traditionnelles) : certaines sont documentées, d’autres relèvent de l’expérience des jardiniers. À vérifier chez vous.</div>'+
'<div class="card"><h3 style="margin-bottom:6px">Que planter à côté de… ?</h3><select data-cps="a">'+copts(CP.a)+"</select></div>"+(a?cdetail(a):"")+
'<div class="card"><h3 style="margin-bottom:6px">Ces deux plantes vont-elles ensemble ?</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><select data-cps="b1" style="flex:1 1 150px">'+copts(CP.b1)+'</select><select data-cps="b2" style="flex:1 1 150px">'+copts(CP.b2)+"</select></div>"+(vv?vbox(vv)+'<div class="row"><button data-cp="pair" data-a="'+esc(e1.al[0])+'" data-b="'+esc(e2.al[0])+'">Enregistrer mon avis sur cette association</button></div>':"")+"</div>"+
'<div class="sh" style="margin-top:18px"><h2>Mes parcelles</h2></div><div class="card"><label style="margin:0">Distance prise en compte : <b>'+String(CP.d).replace(".",",")+' m</b><input type="range" min="0.5" max="4" step="0.5" value="'+CP.d+'" data-cps="d"></label><div class="mut">Seules les plantes voisines sont comparées, d’après leur position sur le plan.</div></div>'+parcAnalysis()+
'<div class="sh" style="margin-top:18px"><h2>Mes associations</h2><button data-cp="pair">Ajouter</button></div>'+(pairs.length?pairs.map(function(p){return'<div class="card item"><div class="grow">'+(p.t=="good"?"✅":"⚠️")+" <b>"+esc(p.a)+" + "+esc(p.b)+"</b>"+(p.why?'<div class="mut">'+esc(p.why)+"</div>":"")+'</div><button data-cp="editpair" data-id="'+p.id+'">Modifier</button><button class="del" data-cp="delpair" data-id="'+p.id+'">Supprimer</button></div>'}).join(""):'<div class="empty">Vos propres associations (bonnes ou mauvaises) s’ajoutent ici et passent avant celles des listes.</div>')}
function pairDlg(o,a,b){var d=document.getElementById("dlg"),ps=allPlants();
d.innerHTML='<h3>'+(o?"Modifier":"Nouvelle")+' association</h3><datalist id="allp">'+ps.map(function(n){return'<option value="'+esc(n)+'">'}).join("")+'</datalist><label>Plante A<input id="pa" list="allp" value="'+esc(o?o.a:a||"")+'"></label><label>Plante B<input id="pb" list="allp" value="'+esc(o?o.b:b||"")+'"></label><label>Avis<select id="pt"><option value="good"'+(o&&o.t=="good"?" selected":"")+'>✅ Bon voisinage</option><option value="bad"'+(o&&o.t=="bad"?" selected":"")+'>⚠️ À éviter</option></select></label><label>Raison<input id="pw" value="'+esc(o?o.why:"")+'" placeholder="ex : éloigne les pucerons"></label><div class="row">'+(o?'<button type="button" class="del" data-pd="del">Supprimer</button>':"")+'<button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-pd="ok">Enregistrer</button></div>';
d.onclick=function(e){var bt=e.target.closest("[data-pd]");if(!bt)return;S.pairs=S.pairs||[];if(bt.dataset.pd=="del"){if(!arm(bt))return;S.pairs=S.pairs.filter(function(x){return x!==o})}else{var A=d.querySelector("#pa").value.trim(),B=d.querySelector("#pb").value.trim();if(!A||!B){return}var r={a:A,b:B,t:d.querySelector("#pt").value,why:d.querySelector("#pw").value.trim()};if(o)Object.assign(o,r);else{r.id=uid();S.pairs.push(r)}}d.onclick=null;d.close();save();draw()};d.showModal()}
document.addEventListener("change",function(e){var t=e.target;if(t.dataset&&t.dataset.cps){CP[t.dataset.cps]=t.dataset.cps=="d"?+t.value:t.value;draw()}});
document.addEventListener("click",function(e){var b=e.target.closest("[data-cp]");if(!b)return;var a=b.dataset.cp;if(a=="pair")pairDlg(null,b.dataset.a,b.dataset.b);else if(a=="editpair")pairDlg((S.pairs||[]).filter(function(x){return x.id==b.dataset.id})[0]);else if(a=="delpair"){if(arm(b)){S.pairs=S.pairs.filter(function(x){return x.id!=b.dataset.id});save();draw()}}else if(a=="fiche"){tab="fiches";fm=0;fv=b.dataset.n;draw();window.scrollTo(0,0)}});
var _j32=jardin,MKJ='Rotation</button></div>';
jardin=function(){var h=_j32(),i=h.indexOf(MKJ);if(i<0)return h;var head=h.slice(0,i)+'Rotation</button><button class="'+(jv=="comp"?"pri":"")+'" data-j="comp">🤝 Compagnons</button></div>';return head+(jv=="comp"?compagnonnage():h.slice(i+MKJ.length))};
V.jardin=jardin;
CARDS.cp=["Compagnons",function(){return[]},function(){}];
IGB.cp=function(f){var e=entryOf(f.n);if(!e)return"";return'<div class="cgl">Bons compagnons</div>'+chips(e.g.slice(0,10))+(e.g.length>10?'<span class="mut">… +'+(e.g.length-10)+"</span>":"")+'<div class="cgl">À éviter</div>'+chips(e.b.slice(0,8),"w")+'<div class="mut" style="margin-top:6px">Touchez pour le détail.</div>'};
var IG4=IGB;IGB={fa:IG4.fa,cat:IG4.cat,cp:IG4.cp};Object.keys(IG4).forEach(function(k){if(k!="fa"&&k!="cat"&&k!="cp")IGB[k]=IG4[k]});
var _ce32=cardEdit;cardEdit=function(n,c){if(c=="cp"){var e=entryOf(n);if(e){CP.a=e.i;tab="jardin";jv="comp";fv=null;draw();window.scrollTo(0,0)}return}_ce32(n,c)};
/* Données de culture de vos fiches : n’écrasent rien, comblent seulement les cases vides */
COMP.forEach(function(e){e.al.forEach(function(a){var k=nrm(a),kb=KBI[k];if(!kb){kb={n:[a]};KBI[k]=kb;KB.push(kb)}if(!kb.sem&&e.pl)kb.sem=e.pl;if(!kb.ent&&e.ca)kb.ent=e.ca;if(!kb.rec&&e.ha)kb.rec=e.ha})});


/* ===== Légumes perpétuels (liste fournie) ===== */
CATG[0][1].push(["perpetuel","🔁 Légumes perpétuels"]);
PERP.forEach(function(x){var k=nrm(x[0]),e=KBI[k];if(!e){e={n:[x[0]]};KBI[k]=e;KB.push(e)}e.ca=(e.ca||[]).indexOf("perpetuel")<0?(e.ca||[]).concat(["perpetuel"]):e.ca;if(x[1]&&!e.l)e.l=x[1];if(x[2]&&!e.uti)e.uti=x[2]});

applyTheme();


/* ############################################################
   VARIÉTÉS ET GROUPES DE PLANTES
   ############################################################ */
/* ===== Variétés : une plante, ses variétés repliées ===== */
var CTX={PAR:{},KIDS:{},VIRT:{}},SEEN={},STOPF=["petit","petite","grand","grande","bois","herbe","fleur","plante","arbre"];

function ctxCore(names){var P={},K={},V={},tk={},has={};names.forEach(function(n){tk[FK(n)]=ftok(n);has[FK(n)]=1});
names.forEach(function(n){var u=(S.fiches||{})[FK(n)];if(!u||u.par===undefined)return;if(!u.par){P[FK(n)]=null;return}if(FK(u.par)!=FK(n))P[FK(n)]=u.par});
FORCE.forEach(function(r){var mem=names.filter(function(n){return r.re.test(nrm(n))&&P[FK(n)]===undefined});if(mem.length<2)return;var par=names.filter(function(n){return FK(n)==FK(r.l)})[0];mem.forEach(function(n){if(par&&FK(n)==FK(par))return;P[FK(n)]=par||r.l})});
names.forEach(function(n){var k=FK(n);if(P[k]!==undefined)return;var t=tk[k],best=null,bl=0;names.forEach(function(m){var j=FK(m);if(j==k)return;var u=tk[j];if(u.length&&u.length<t.length&&u.every(function(w,i){return t[i]==w})&&u.length>bl){bl=u.length;best=m}});if(best)P[k]=best});
var g={};names.forEach(function(n){var k=FK(n);if(P[k]!==undefined)return;var f=tk[k][0];if(!f||f.length<4||STOPF.indexOf(f)>-1)return;(g[f]=g[f]||[]).push(n)});
Object.keys(g).forEach(function(f){if(g[f].length<2)return;var l=g[f][0].split(/[\s'’-]+/)[0];l=l.charAt(0).toUpperCase()+l.slice(1);if(has[FK(l)])return;g[f].forEach(function(n){P[FK(n)]=l})});
names.forEach(function(n){var p=P[FK(n)];if(p){(K[FK(p)]=K[FK(p)]||[]).push(n);if(!has[FK(p)])V[FK(p)]=p}});
Object.keys(K).forEach(function(k){K[k].sort(function(a,b){return nrm(a)<nrm(b)?-1:1})});return{PAR:P,KIDS:K,VIRT:V}}
function gwrap(p,rowHtml){var kids=(CTX.KIDS[FK(p)]||[]).filter(function(c){return!isArch(c)}),row=rowHtml?rowHtml.replace(/ data-s="[^"]*"/,""):'<div class="prw"><div class="card item ftl"><span class="em">'+esc(fem(p))+'</span><div class="grow"><button type="button" class="fnm" data-f="open" data-n="'+esc(p)+'" title="Ouvrir la fiche">'+esc(p)+'</button><div class="mut">Groupe de variétés</div></div></div><div class="card fopt"><button class="ghost pic" data-vr="add" data-n="'+esc(p)+'" title="Ajouter une variété" aria-label="Ajouter une variété">'+IC("plus")+'</button></div></div>';
return'<div class="gw" data-s="'+esc(nrm(p+" "+kids.join(" ")))+'">'+row+'<details class="vs"><summary>'+kids.length+" variété"+(kids.length>1?"s":"")+"</summary>"+kids.map(function(c){return _frow40(c,inCal(c))}).join("")+'<div class="row" style="justify-content:flex-start"><button data-vr="add" data-n="'+esc(p)+'">＋ Ajouter une variété</button></div></details></div>'}
var _frow40=frow;
frow=function(n,mine){var k=FK(n),p=CTX.PAR[k];if(p){var pk=FK(p);if(CTX.VIRT[pk]){if(SEEN[pk])return"";SEEN[pk]=1;return gwrap(p,null)}return""}
var kids=CTX.KIDS[k];if(kids&&kids.length)return gwrap(n,addPlus(_frow40(n,mine),n));return addPlus(_frow40(n,mine),n)};
function listNamesDefault(){var out=C.map(function(c){return c[0]});Object.keys(PL).concat(Object.keys(S.fiches||{})).forEach(function(k){var n=getF(k).n;if(!inCal(n)&&!(S.gone||{})[k]&&out.indexOf(n)<0)out.push(n)});return out}
var _fs40=fiches;
fiches=function(){if(!fv&&!fm&&!fc){CTX=ctxBuild(listNamesDefault());SEEN={}}return _fs40()};V.fiches=fiches;
var _cl40=catList;
catList=function(id){var L=allPlants().filter(function(n){return catsOf(n).indexOf(id)>-1});CTX=ctxBuild(L);SEEN={};return _cl40(id)};
document.addEventListener("input",function(e){if(e.target.id!="q")return;var v=nrm(e.target.value);document.querySelectorAll(".gw").forEach(function(g){var dt=g.querySelector("details");if(dt&&v&&g.dataset.s.indexOf(v)>-1)dt.open=true})});
/* les variétés ajoutées à la main héritent des cases vides de leur plante */
var INH={},BL=["n","em","par","photo","cats","no","cu","esp","l","e","fam"],_gf40=getF;
getF=function(n){var o=_gf40(n),k=FK(n),u=(S.fiches||{})[k];if(u&&u.par&&!INH[k]){INH[k]=1;try{var p=getF(u.par);Object.keys(p).forEach(function(x){if(BL.indexOf(x)>-1)return;var v=o[x],pv=p[x];if((v==null||v===""||(Array.isArray(v)&&(!v.length||v.every(function(y){return y===false}))))&&pv!=null&&pv!==""&&!(Array.isArray(pv)&&!pv.length))o[x]=pv})}finally{delete INH[k]}}return o};
function varDlg(n){var d=document.getElementById("dlg");
function paint(){var G=ctxBuild(allPlants()),k=FK(n),p=G.PAR[k],kids=G.KIDS[k]||[],ps=allPlants().filter(function(x){return FK(x)!=k});
d.innerHTML='<h3>Variétés — '+esc(n)+'</h3><label>'+esc(n)+' est une variété de<select id="vp"><option value="">— Aucune (plante à part) —</option>'+ps.map(function(x){return'<option value="'+esc(x)+'"'+(p&&FK(p)==FK(x)?" selected":"")+">"+esc(x)+"</option>"}).join("")+(p&&!ps.some(function(x){return FK(x)==FK(p)})?'<option value="'+esc(p)+'" selected>'+esc(p)+"</option>":"")+'</select></label><div class="mut" style="margin:10px 0 4px">Variétés de '+esc(n)+"</div>"+(kids.length?kids.map(function(c){return'<div class="gr"><span class="grow">'+esc(c)+'</span><button type="button" class="del" data-vx="det" data-n="'+esc(c)+'">Détacher</button></div>'}).join(""):'<div class="mut">Aucune pour le moment.</div>')+'<label style="margin-top:10px">Nouvelle variété<input id="vn" placeholder="'+esc(n)+' …"></label><div class="row"><button type="button" data-vx="addv">＋ Créer cette variété</button></div><div class="row"><button type="button" class="pri" data-vx="ok">Terminer</button></div>';d.dataset.cur=p||""}
paint();
d.onclick=function(e){var b=e.target.closest("[data-vx]");if(!b)return;var a=b.dataset.vx;S.fiches=S.fiches||{};
if(a=="det"){var c=b.dataset.n,o=S.fiches[FK(c)]=S.fiches[FK(c)]||{n:c};if(!o.n)o.n=c;o.par="";save();paint()}
else if(a=="addv"){var nm=d.querySelector("#vn").value.trim();if(!nm)return;var k2=FK(nm),o2=S.fiches[k2]=S.fiches[k2]||{};o2.n=nm;o2.par=rootOf(n);if(!o2.em)o2.em=fem(n);if(S.gone)delete S.gone[k2];save();paint()}
else if(a=="ok"){var sel=d.querySelector("#vp").value;if(sel!==(d.dataset.cur||"")){var k3=FK(n),o3=S.fiches[k3]=S.fiches[k3]||{n:n};if(!o3.n)o3.n=n;o3.par=sel}d.onclick=null;d.close();save();draw()}};
d.showModal()}
function newVarDlg(p){p=rootOf(p);var d=document.getElementById("dlg");d.innerHTML='<h3>Nouvelle variété de '+esc(p)+'</h3><label>Nom de la variété<input id="vn" value="'+esc(p)+' "></label><div class="mut">Elle reprend les informations de « '+esc(p)+' » pour les cases que vous ne remplissez pas.</div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-vx="mk">Créer la variété</button></div>';
d.onclick=function(e){var b=e.target.closest("[data-vx]");if(!b)return;var nm=d.querySelector("#vn").value.trim();if(!nm||FK(nm)==FK(p))return;S.fiches=S.fiches||{};var k=FK(nm),o=S.fiches[k]=S.fiches[k]||{};o.n=nm;o.par=p;if(!o.em)o.em=fem(p);if(S.gone)delete S.gone[k];d.onclick=null;d.close();save();fv=nm;draw();window.scrollTo(0,0)};d.showModal();var i=d.querySelector("#vn");i.focus();i.setSelectionRange(i.value.length,i.value.length)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-vr]");if(b&&b.dataset.vr=="add")newVarDlg(b.dataset.n)});
CARDS.va=["Variétés",function(){return[]},function(){}];
IGB.va=function(f){var G=ctxBuild(allPlants()),k=FK(f.n),p=G.PAR[k],kids=G.KIDS[k]||[],h="";if(p)h+='<div class="mut">Variété de</div>'+tgs([p]);if(kids.length)h+='<div class="mut" style="margin-top:6px">'+kids.length+" variété"+(kids.length>1?"s":"")+"</div>"+tgs(kids);return h};
var IG5=IGB;IGB={};Object.keys(IG5).forEach(function(k){IGB[k]=IG5[k];if(k=="cat")IGB.va=IG5.va});
var _ce40=cardEdit;cardEdit=function(n,c){if(c=="va")return varDlg(n);_ce40(n,c)};


/* ===== Groupes imposés + bouton « ＋ Variété » partout ===== */
var FORCE=[{l:"Ail",re:/^ail(\s|$)/},{l:"Fraisier",re:/^(fraisier|fraises?)(\s|$)/},{l:"Goji",re:/goji/},{l:"Thé",re:/(^|\s)the(\s|$)/},{l:"Pin",re:/^pin(\s|$)/}];
function rootOf(name){var G=ctxBuild(allPlants()),k=FK(name),q=G.PAR[k],g=0;while(q&&g++<5){name=q;q=G.PAR[FK(name)]}return name}
function addPlus(html,n){return html.replace(/<div class="card fopt([^"]*)">/,function(m){return m+'<button class="ghost pic" data-vr="add" data-n="'+esc(n)+'" title="Ajouter une variété" aria-label="Ajouter une variété">'+IC("plus")+'</button>'})}
var _co41=catsOf;
catsOf=function(n){var u=(S.fiches||{})[FK(n)];if(u&&u.par&&!Array.isArray(u.cats)&&FK(u.par)!=FK(n))return _co41(u.par);return _co41(n)};


/* ===== Groupes calculés sur toutes les plantes, affichés selon la liste ===== */
function ctxBuild(names){var U=allPlants(),c=ctxCore(U),inl={},K={},V={};names.forEach(function(n){inl[FK(n)]=1});
Object.keys(c.KIDS).forEach(function(pk){var kids=c.KIDS[pk];if(!inl[pk]&&!kids.some(function(n){return inl[FK(n)]}))return;K[pk]=kids;if(!inl[pk])V[pk]=c.PAR[FK(kids[0])]});
return{PAR:c.PAR,KIDS:K,VIRT:V}}



/* ############################################################
   EXPORT EXCEL, AIDE À LA DÉCISION, IMPORT, SAUVEGARDE, IMPRESSION, HORS CONNEXION
   ############################################################ */
/* ===== Export Excel des fiches ===== */
var XSTAT={scope:"site",cat:"",cal:1,fam:1};
function mt(a){a=(a||[]).filter(function(x){return x>=1&&x<=12}).sort(function(x,y){return x-y}).filter(function(x,i,r){return r.indexOf(x)==i});if(!a.length)return"";var o=[],s=a[0],p=a[0];for(var i=1;i<=a.length;i++){if(a[i]==p+1){p=a[i];continue}o.push(s==p?M[s-1]:M[s-1]+"–"+M[p-1]);s=a[i];p=a[i]}return o.join(", ")}
function jn(a){return(a||[]).join(", ")}
function xinfo(f){return["desc","sem","uti","ent","mul","mal","rec","esp","cu","no"].some(function(k){return f[k]})||["gs","gt","tr","rc","eg","fl"].some(function(k){return(f[k]||[]).length})}
function xplants(){var P=allPlants();if(XSTAT.scope=="site"){var SS=siteSet(),have={};P=P.filter(function(n){var ok=SS[FK(n)];if(ok)have[FK(n)]=1;return ok});Object.keys(SS).forEach(function(k){if(!have[k])P.push(SS[k])})}else if(XSTAT.scope=="cal")P=P.filter(inCal);else if(XSTAT.scope=="arch")P=P.filter(isArch);else if(XSTAT.scope=="filled")P=P.filter(function(n){return xinfo(getF(n))});if(XSTAT.cat)P=P.filter(function(n){return catsOf(n).indexOf(XSTAT.cat)>-1});return P}
var XC=[
["Identité","FF2E6B4B",[["Plante",26,function(c){return c.n}],["Variété de",20,function(c){return c.par}],["Nom latin",26,function(c){return c.f.l||""}],["Nom anglais",22,function(c){return c.f.e||""}],["Famille",20,function(c){return c.fam}],["Catégories",34,function(c){return c.cats}],["Dans mon calendrier",12,function(c){return inCal(c.n)?"Oui":""}]]],
["Milieu et culture","FF3F7CAC",[["Exposition",20,function(c){return c.f.expo||sunTxt(c.f.sun)}],["Besoin en eau",16,function(c){return["Peu","Moyen","Beaucoup"].filter(function(x,i){return(c.f.eau||[])[i]}).join(", ")}],["Sol",22,function(c){return["Léger","Moyen","Lourd","Aquatique"].filter(function(x,i){return(c.f.sol||[])[i]}).join(", ")}],["pH",10,function(c){return c.f.ph?c.f.ph[0]+" à "+c.f.ph[1]:""}],["Zone(s) de rusticité",20,function(c){return c.zs.map(function(r){return r.lab}).join(", ")}],["Température minimale (°C)",14,function(c){return c.zs.length?Math.min.apply(null,c.zs.map(function(r){return r.ca})):""}],["Hauteur (m)",10,function(c){return parseFloat(c.f.h)||""}],["Largeur (m)",10,function(c){return parseFloat(c.f.w)||""}],["Forme",16,function(c){return jn(c.f.fo)}],["Racines",16,function(c){return jn(c.f.ra)}],["Croissance",14,function(c){return jn(c.f.ry)}]]],
["Calendrier de culture","FFC77B1A",[["Germer en serre",18,function(c){return mt(c.f.gs)}],["Germer en pleine terre",18,function(c){return mt(c.f.gt)}],["Repiquer",18,function(c){return mt(c.f.tr)}],["Récolter",20,function(c){return mt(c.f.rc)}],["Égrenage",16,function(c){return mt(c.f.eg)}],["Floraison",20,function(c){return mt(c.f.fl)}],["Couleurs de fleurs",16,function(c){return jn(c.f.fc)}],["Période de taille",18,function(c){return jn(c.f.ta)}],["Multiplication",22,function(c){return jn(c.f.mu)}]]],
["Rôles et usages","FF7A5BA6",[["Rôles au jardin",34,function(c){return jn(c.f.fn)}],["Parties comestibles",20,function(c){return jn(c.f.co)}],["Médicinal",10,function(c){return c.f.me?"Oui":""}],["À surveiller",20,function(c){return jn(c.f.in)}]]],
["Compagnonnage","FF2A8C82",[["Bons compagnons",44,function(c){return c.e?jn(c.e.g):""}],["À éviter à proximité",44,function(c){return c.e?jn(c.e.b):""}]]],
["Textes de la fiche","FF5F6B60",[["Description",50,function(c){return c.f.desc||""}],["Besoin en eau (note)",50,function(c){return c.f.ean||""}],["Calendrier lunaire (notes)",44,function(c){return c.f.lune||""}],["Syntropie et Biodynamie (notes)",44,function(c){return c.f.bio||""}],["Semis et plantation",50,function(c){return c.f.sem||""}],["Utilisations et associations",50,function(c){return c.f.uti||""}],["Entretien",50,function(c){return c.f.ent||""}],["Multiplication (texte)",40,function(c){return c.f.mul||""}],["Maladies et parasites",44,function(c){return c.f.mal||""}],["Récolte et conservation",44,function(c){return c.f.rec||""}],["Notes et ressources",44,function(c){return c.f.no||""}]]]];
function xctx(n,G){var f=getF(n),k=FK(n);return{n:n,f:f,par:G.PAR[k]||"",fam:famOf(n,f.fam).map(function(i){return FA()[i].nom}).join(", "),cats:catsOf(n).map(catName).map(function(x){return x.replace(/^\S+\s/,"")}).join(", "),e:entryOf(n),zs:ztoks(f.z).map(zrange).filter(Boolean)}}
function loadX(){return new Promise(function(res,rej){if(window.ExcelJS)return res(window.ExcelJS);var s=document.createElement("script");s.crossOrigin="anonymous";s.src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js";s.onload=function(){window.ExcelJS?res(window.ExcelJS):rej(new Error("ExcelJS"))};s.onerror=function(){rej(new Error("ExcelJS"))};document.head.appendChild(s)})}
async function xsave(name,data,mime){var dl=null;try{if(window.claude&&window.claude.use)dl=await window.claude.use("downloads")}catch(e){}
if(dl){await dl.save({filename:name,data:data});return}var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:mime}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2500)}
var CL={S:["Germer en serre","FFBFD9E8"],T:["Germer en pleine terre","FFB9DDB0"],P:["Repiquer","FFF7E1A0"],R:["Récolter","FFF2B8AE"],E:["Égrenage","FFD5C6EA"],F:["Floraison","FFF4C6D4"]};
async function buildX(X,P){var G=ctxBuild(allPlants()),wb=new X.Workbook(),today=new Date().toLocaleDateString("fr-FR"),thin={style:"thin",color:{argb:"FFD9DED2"}},bd={top:thin,left:thin,bottom:thin,right:thin};wb.creator="Mon potager";
var rd=wb.addWorksheet("Lisez-moi",{views:[{showGridLines:false}]});rd.getColumn(1).width=30;rd.getColumn(2).width=90;
rd.getCell("A1").value=(S.title||"Mon potager")+" — fiches de plantes";rd.getCell("A1").font={size:18,bold:true,color:{argb:"FF2E6B4B"}};rd.getCell("A2").value="Exporté le "+today+" · "+P.length+" plante"+(P.length>1?"s":"");rd.getCell("A2").font={italic:true,color:{argb:"FF667366"}};
var info=[["Feuille « Fiches »","Une ligne par plante : identité, milieu, calendrier de culture, rôles et usages, compagnonnage, puis les textes de la fiche. Les colonnes sont regroupées par couleur ; utilisez les filtres de la ligne d’en-tête."],["Feuille « Calendrier »","Un tableau mois par mois : S = germer en serre, T = germer en pleine terre, P = repiquer, R = récolter, E = égrenage, F = floraison."],["Feuille « Familles »","Les familles de plantes et leurs plantes, par type."],["Colonnes « Nutrition et goût »","Parties comestibles (feuille, fruit, racine…) avec leurs spécificités, puis deux notes de 1 à 10 — qualité nutritive et qualité gustative — colorées du rouge (mauvais) au vert (excellent), chacune suivie de ses remarques. La durée de croissance est dans le groupe « Milieu et culture »."],["Mois","Les mois renseignés correspondent à un climat tempéré français : en Provence, avancez de 2 à 4 semaines les semis de printemps."],["Fiabilité","Informations issues de vos listes, de votre fichier Excel et de recherches. Elles sont à vérifier avant usage, surtout pour les usages médicinaux."],["Google Sheets","Pour l’ouvrir dans Google Sheets : Fichier, Importer, Importer, puis choisir ce fichier.xlsx."]];
info.forEach(function(r,i){var a=rd.getCell("A"+(4+i)),b=rd.getCell("B"+(4+i));a.value=r[0];a.font={bold:true};a.alignment={vertical:"top"};b.value=r[1];b.alignment={wrapText:true,vertical:"top"};rd.getRow(4+i).height=34});
/* Fiches */
var ws=wb.addWorksheet("Fiches",{views:[{state:"frozen",xSplit:1,ySplit:2}]}),col=1,N=0;XC.forEach(function(g){N+=g[2].length});
XC.forEach(function(g){var c1=col;g[2].forEach(function(c){ws.getColumn(col).width=c[1];var h=ws.getCell(2,col);h.value=c[0];h.font={bold:true,color:{argb:"FFFFFFFF"}};h.fill={type:"pattern",pattern:"solid",fgColor:{argb:g[1]}};h.alignment={wrapText:true,vertical:"middle",horizontal:"center"};h.border=bd;col++});
var gc=ws.getCell(1,c1);gc.value=g[0];if(col-1>c1)ws.mergeCells(1,c1,1,col-1);gc.font={bold:true,size:12,color:{argb:"FFFFFFFF"}};gc.fill={type:"pattern",pattern:"solid",fgColor:{argb:g[1]}};gc.alignment={horizontal:"center",vertical:"middle"}});
ws.getRow(1).height=22;ws.getRow(2).height=34;
P.forEach(function(n,i){var c=xctx(n,G),r=ws.getRow(3+i),k=1;XC.forEach(function(g){g[2].forEach(function(d){var cell=r.getCell(k),v=d[2](c);cell.value=v===""?null:v;cell.alignment={wrapText:true,vertical:"top"};cell.border=bd;if(i%2)cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF6F8F4"}};if((d[3]=="ng"&&+v>=1&&+v<=10)||(d[3]=="en"&&+v>=1&&+v<=5)){cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:ngHex(d[3]=="en"?1+(+v-1)*9/4:+v)}};cell.font={bold:true,color:{argb:"FFFFFFFF"}};cell.alignment={horizontal:"center",vertical:"top"}}k++})});r.getCell(1).font={bold:true}});
ws.autoFilter={from:{row:2,column:1},to:{row:2+Math.max(P.length,1),column:N}};
/* Calendrier */
if(XSTAT.cal){var cs=wb.addWorksheet("Calendrier",{views:[{state:"frozen",xSplit:1,ySplit:3}]});cs.getColumn(1).width=30;for(var m=2;m<=13;m++)cs.getColumn(m).width=8;cs.getColumn(14).width=30;
cs.getCell("A1").value="Légende";cs.getCell("A1").font={bold:true};Object.keys(CL).forEach(function(k,i){var c=cs.getCell(1,2+i*2);c.value=k+" = "+CL[k][0];cs.mergeCells(1,2+i*2,1,3+i*2);c.fill={type:"pattern",pattern:"solid",fgColor:{argb:CL[k][1]}};c.font={size:9};c.alignment={horizontal:"center",vertical:"middle",wrapText:true}});cs.getRow(1).height=30;
var hr=cs.getRow(3);hr.getCell(1).value="Plante";M.forEach(function(x,i){hr.getCell(2+i).value=x});hr.getCell(14).value="Catégories";for(var j=1;j<=14;j++){var h2=hr.getCell(j);h2.font={bold:true,color:{argb:"FFFFFFFF"}};h2.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFC77B1A"}};h2.alignment={horizontal:"center"};h2.border=bd}
var rows=P.filter(function(n){var f=getF(n);return["gs","gt","tr","rc","eg","fl"].some(function(k){return(f[k]||[]).length})});
rows.forEach(function(n,i){var f=getF(n),r=cs.getRow(4+i);r.getCell(1).value=n;r.getCell(1).font={bold:true};r.getCell(1).border=bd;for(var m=1;m<=12;m++){var L=[];if((f.gs||[]).indexOf(m)>-1)L.push("S");if((f.gt||[]).indexOf(m)>-1)L.push("T");if((f.tr||[]).indexOf(m)>-1)L.push("P");if((f.rc||[]).indexOf(m)>-1)L.push("R");if((f.eg||[]).indexOf(m)>-1)L.push("E");if((f.fl||[]).indexOf(m)>-1)L.push("F");var c=r.getCell(1+m);c.border=bd;c.alignment={horizontal:"center"};if(L.length){c.value=L.join("+");var pr=["R","P","S","T","E","F"].filter(function(x){return L.indexOf(x)>-1})[0];c.fill={type:"pattern",pattern:"solid",fgColor:{argb:CL[pr][1]}}}}r.getCell(14).value=catsOf(n).map(catName).map(function(x){return x.replace(/^\S+\s/,"")}).join(", ");r.getCell(14).alignment={wrapText:true,vertical:"top"};r.getCell(14).border=bd});
cs.autoFilter={from:{row:3,column:1},to:{row:3+Math.max(rows.length,1),column:14}}}
/* Familles */
if(XSTAT.fam){var fs2=wb.addWorksheet("Familles",{views:[{state:"frozen",xSplit:1,ySplit:1}]}),hd=["Famille","Nom latin","Ancien nom","Potagères","Médicinales","Arbres","Arbustes","Lianes"],wd=[24,22,20,46,46,46,46,40];hd.forEach(function(h,i){fs2.getColumn(i+1).width=wd[i];var c=fs2.getCell(1,i+1);c.value=h;c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF2E6B4B"}};c.border=bd});
var F0=FA();Object.keys(F0).sort(function(a,b){return nrm(F0[a].nom)<nrm(F0[b].nom)?-1:1}).forEach(function(id,i){var f=F0[id],r=fs2.getRow(2+i);[f.nom,f.lat,f.anc,jn2(f.p.P),jn2(f.p.M),jn2(f.p.A),jn2(f.p.B),jn2(f.p.L)].forEach(function(v,j){var c=r.getCell(j+1);c.value=v||null;c.alignment={wrapText:true,vertical:"top"};c.border=bd});r.getCell(1).font={bold:true}})}
return wb}
function csvX(P){var G=ctxBuild(allPlants()),cols=[];XC.forEach(function(g){g[2].forEach(function(d){cols.push(d)})});var q=function(v){v=String(v==null?"":v);return/[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
return"\ufeff"+[cols.map(function(d){return q(d[0])}).join(";")].concat(P.map(function(n){var c=xctx(n,G);return cols.map(function(d){return q(d[2](c))}).join(";")})).join("\r\n")}
function xcount(){return xplants().length}
function exportDlg(){var d=document.getElementById("dlg"),cats=[["","Toutes les catégories"]];allCats().forEach(function(g){g[1].forEach(function(c){cats.push([c[0],c[1]])})});
d.innerHTML='<h3>Exporter mes fiches</h3><label>Plantes à inclure<select id="xs"><option value="site"'+(XSTAT.scope=="site"?" selected":"")+'>Les plantes présentes sur le site (hors fiches archivées)</option><option value="all"'+(XSTAT.scope=="all"?" selected":"")+'>Toutes les plantes (catalogue complet des familles)</option><option value="cal"'+(XSTAT.scope=="cal"?" selected":"")+'>Les plantes de mon calendrier</option><option value="filled"'+(XSTAT.scope=="filled"?" selected":"")+'>Seulement les fiches renseignées</option><option value="arch'+'"'+(XSTAT.scope=="arch"?" selected":"")+'>Seulement les fiches archivées</option></select></label><label>Catégorie<select id="xc">'+cats.map(function(c){return'<option value="'+c[0]+'"'+(XSTAT.cat==c[0]?" selected":"")+">"+esc(c[1])+"</option>"}).join("")+'</select></label><div class="cgl">Feuilles supplémentaires</div><div class="cx"><button type="button" data-xt="cal" class="'+(XSTAT.cal?"on":"")+'">Calendrier mois par mois</button><button type="button" data-xt="fam" class="'+(XSTAT.fam?"on":"")+'">Familles</button></div><p class="mut" id="xn" style="margin:10px 0 4px"></p><div class="mut" id="xm"></div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Fermer</button><button type="button" class="pri" data-xg="go">Créer le fichier Excel</button></div>';
function upd(){XSTAT.scope=d.querySelector("#xs").value;XSTAT.cat=d.querySelector("#xc").value;d.querySelector("#xn").textContent=xcount()+" plante(s) dans le fichier."}
d.onchange=upd;upd();
d.onclick=async function(e){var t=e.target.closest("[data-xt]");if(t){var k=t.dataset.xt;XSTAT[k]=XSTAT[k]?0:1;t.classList.toggle("on");return}
var b=e.target.closest("[data-xg]");if(!b)return;var P=xplants(),msg=d.querySelector("#xm"),stamp=iso(new Date());if(!P.length){msg.textContent="Aucune plante à exporter avec ces choix.";return}
b.disabled=true;msg.textContent="Préparation du fichier…";
try{var X=await loadX(),wb=await buildX(X,P),buf=await wb.xlsx.writeBuffer();msg.textContent="Choisissez où l’enregistrer…";await xsave("mes-fiches-plantes-"+stamp+".xlsx",buf,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");msg.textContent="✅ Fichier prêt. Pour Google Sheets : Fichier, Importer, puis ce fichier."}
catch(err){if(err&&err.code=="declined"){msg.textContent="Enregistrement annulé."}else if(err&&err.message=="ExcelJS"){try{await xsave("mes-fiches-plantes-"+stamp+".csv",csvX(P),"text/csv;charset=utf-8");msg.textContent="Excel n’a pas pu être préparé (pas de connexion ?) : un fichier CSV a été proposé à la place."}catch(e2){msg.textContent="L’export n’a pas pu être enregistré."}}else{msg.textContent="L’export n’a pas pu être enregistré."}}
b.disabled=false};d.showModal()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-ex]");if(b)exportDlg()});
var _fs50=fiches,MKX="🧬 Familles</button></div>";
fiches=function(){var h=_fs50();return fv||h.indexOf(MKX)<0?h:h.replace(MKX,"🧬 Familles</button>"+'<button data-ex="open" style="margin-left:auto">⬇️ Exporter</button></div>')};V.fiches=fiches;
/* menu d'emoji dans l'identité d'une fiche */
var _ce50=cardEdit;cardEdit=function(n,c){_ce50(n,c);if(c=="id"){var inp=document.querySelector('#dlg [name="em"]');if(inp){var bx=document.createElement("div");bx.className="ep";bx.innerHTML=EMO.map(function(e){return'<button type="button" data-e="'+e+'">'+e+"</button>"}).join("");bx.onclick=function(ev){var b=ev.target.closest("[data-e]");if(b)inp.value=b.dataset.e};inp.parentNode.appendChild(bx)}}};


/* ===== Aide à la décision : plan, espacements, racines, rotation ===== */
var showSp=1,EOC={},VC={};

var _eo62=entryOf;entryOf=function(n){var k=FK(n);return k in EOC?EOC[k]:(EOC[k]=_eo62(n))};
var _vd62=verdict;verdict=function(a,b){var k=FK(a)+"|"+FK(b);return VC[k]||(VC[k]=_vd62(a,b))};
var _d62=draw;draw=function(){VC={};_d62()};
/* fiches : espacement, taille et racines */
function spText(a,b){a=parseFloat(a)||0;b=parseFloat(b)||0;if(a&&b&&a!=b)return a+" à "+b+" cm";return a||b?(a||b)+" cm":""}
function spOf(n){var f=getF(n),a=parseFloat(f.spa)||0,b=parseFloat(f.spb)||0;return{min:a||b,max:b||a,txt:spText(f.spa,f.spb)}}
CARDS.es=["Espacement entre les cultures",function(f){return[tx("spa","Entre les plants — de (cm)",f.spa,"number"),tx("spb","Entre les plants — à (cm)",f.spb,"number"),tx("sra","Entre les rangs — de (cm)",f.sra,"number"),tx("srb","Entre les rangs — à (cm)",f.srb,"number"),tx("spn","Précisions (selon la variété, la culture…)",f.spn)]},function(r,o){o.spa=r.spa;o.spb=r.spb;o.sra=r.sra;o.srb=r.srb;o.spn=r.spn}];
IGB.es=function(f){var a=spText(f.spa,f.spb),b=spText(f.sra,f.srb);if(!a&&!b&&!f.spn)return"";return(a?'<div class="fr"><b>Entre les plants</b>'+esc(a)+"</div>":"")+(b?'<div class="fr"><b>Entre les rangs</b>'+esc(b)+"</div>":"")+(f.spn?'<div class="mut">'+esc(f.spn)+"</div>":"")};
CARDS.taille=["Dimensions",function(f){return[tx("h","Hauteur (m)",f.h,"number"),tx("w","Largeur (m)",f.w,"number"),tx("rd","Profondeur des racines (m)",f.rd,"number"),tx("rw","Étalement des racines (m)",f.rw,"number")]},function(r,o){o.h=r.h;o.w=r.w;o.rd=r.rd;o.rw=r.rw}];
IGB.taille=function(f){var H=parseFloat(f.h)||0,W=parseFloat(f.w)||0,RD=parseFloat(f.rd)||0,RW=parseFloat(f.rw)||0;if(!H&&!W&&!RD&&!RW)return"";var mx=Math.max(H,W,RD,RW),s=80/mx,top=Math.max(H,W)*s,gy=top+10,rd=RD||RW,rw=RW||RD,ht=gy+(rd?rd*s:0)+12,sv='<svg viewBox="0 0 200 '+ht+'" width="100%"><line x1="10" y1="'+gy+'" x2="190" y2="'+gy+'" stroke="var(--mute)" stroke-width="2"/>';
if(H||W){var h=H||W,w=W||H;sv+=(silPort(f,100,gy,Math.max(6,w*s),Math.max(4,h*s),IXS)||'<ellipse cx="100" cy="'+(gy-h*s/2)+'" rx="'+Math.max(3,w*s/2)+'" ry="'+Math.max(3,h*s/2)+'" fill="var(--leaf)" opacity=".75"/>')}
if(rd){var rx=Math.max(3,rw*s/2);sv+='<path d="M'+(100-rx)+","+gy+" A"+rx+","+rd*s+" 0 0 0 "+(100+rx)+","+gy+' Z" fill="'+(rootMain(f)=="Aquatique"?"#5B9BC4":"#8B6B4A")+'" opacity=".55"/>'+rootSil(f,100-rx,gy,2*rx,rd*s,IXS)}
return sv+"</svg>"+(H||W?'<div class="mut">'+(H?"Hauteur "+esc(f.h)+" m":"")+(H&&W?" · ":"")+(W?"largeur "+esc(f.w)+" m":"")+"</div>":"")+(RD||RW?'<div class="mut">Racines : '+(RD?"profondeur "+esc(f.rd)+" m":"")+(RD&&RW?" · ":"")+(RW?"étalement "+esc(f.rw)+" m":"")+"</div>":"")};
var IG6=IGB;IGB={};Object.keys(IG6).forEach(function(k){IGB[k]=IG6[k];if(k=="taille")IGB.es=IG6.es});
XC[1][2].splice(8,0,["Profondeur des racines (m)",12,function(c){return parseFloat(c.f.rd)||""}],["Étalement des racines (m)",12,function(c){return parseFloat(c.f.rw)||""}],["Espacement entre plants",16,function(c){return spText(c.f.spa,c.f.spb)}],["Espacement entre rangs",16,function(c){return spText(c.f.sra,c.f.srb)}]);
/* plan : voisinage, halos, espacements */
function nm2(n){return String(n).toLowerCase()}
function fmt(d){return d.toFixed(1).replace(".",",")}
function planPairs(p,pl,d){var lg=p.lg||4,lo=p.lo||3,rows=[];for(var i=0;i<pl.length;i++)for(var j=i+1;j<pl.length;j++){var a=pl[i],b=pl[j];if(a.x==null||b.x==null)continue;var dist=Math.hypot((a.x-b.x)/100*lg,(a.y-b.y)/100*lo);
if(FK(a.nom)==FK(b.nom)){var sp=spOf(a.nom);if(sp.min&&dist*100<sp.min)rows.push({lvl:"bad",t:"⚠️ Trop serrés : "+nm2(a.nom)+" à "+Math.round(dist*100)+" cm de "+nm2(b.nom)+" (conseillé : "+sp.txt+")",r:""});continue}
if(dist>d)continue;var v=verdict(a.nom,b.nom);if(v.lvl=="good")rows.push({lvl:"good",t:"✅ "+nm2(a.nom)+" près de "+nm2(b.nom)+" ("+fmt(dist)+" m)",r:(v.items[0]||{}).t});else if(v.lvl=="bad"||v.lvl=="mixed")rows.push({lvl:"bad",t:"⚠️ À éviter : "+nm2(a.nom)+" près de "+nm2(b.nom)+" ("+fmt(dist)+" m)",r:(v.items.filter(function(x){return x.l=="bad"})[0]||v.items[0]||{}).t})}return rows}
function lineH(r){return'<div class="'+(r.lvl=="bad"?"bd":"")+'">'+esc(r.t)+(r.r?'<div class="mut" style="font-weight:400">'+esc(r.r)+"</div>":"")+"</div>"}
function paH(rows){var g=rows.filter(function(r){return r.lvl=="good"}),b=rows.filter(function(r){return r.lvl=="bad"});if(!rows.length)return'<div class="mut">Aucune association connue entre les plantes voisines (à moins de '+String(CP.d).replace(".",",")+" m). Déplacez une plante pour voir ses voisines en vert ou en rouge.</div>";
return'<div class="mut">✅ '+g.length+" bonne"+(g.length>1?"s":"")+" association"+(g.length>1?"s":"")+" · ⚠️ "+b.length+" conflit"+(b.length>1?"s":"")+" (voisinage : "+String(CP.d).replace(".",",")+" m)</div>"+b.slice(0,5).map(lineH).join("")+g.slice(0,3).map(lineH).join("")}
jplan=function(){var y=now.getFullYear(),ch=0;
var h=S.parcelles.map(function(p){var lg=p.lg||4,lo=p.lo||3,pl=S.plants.filter(function(x){return x.pid==p.id});
pl.forEach(function(x,i){if(x.x==null){x.x=Math.min(92,12+(i%5)*18);x.y=Math.min(90,15+Math.floor(i/5)*22);ch=1}});
var rings=showSp?pl.map(function(x){var s=spOf(x.nom).max;return s?'<span class="sp" id="rg'+x.id+'" style="left:'+x.x+"%;top:"+x.y+"%;width:"+Math.min(100,s/100/lg*100)+'%"></span>':""}).join(""):"";
return'<div class="card"><div class="sh"><h3>'+esc(p.nom)+' <span class="mut">'+esc(p.type)+" · "+lg+" × "+lo+' m</span></h3><div><button data-a="edit" data-t="parcelles" data-id="'+p.id+'">Modifier</button> <button class="pri" data-a="plant" data-id="'+p.id+'">Planter ici</button></div></div><div class="pal" id="pal'+p.id+'">'+paH(planPairs(p,pl,CP.d))+'</div><div class="plan" style="aspect-ratio:'+lg+"/"+lo+";background-size:calc(100% / "+lg+") calc(100% / "+lo+')">'+rings+pl.map(function(x){var u=due(x),dry=u&&diff(u)<0,w=parseFloat(getF(x.nom).w)||.5,sp=spOf(x.nom);return'<div class="pp'+(dry?" dry":"")+(isOff(x.nom,y)?" off":"")+'" data-id="'+x.id+'" style="left:'+x.x+"%;top:"+x.y+"%;width:"+Math.min(60,w/lg*100)+'%" title="'+esc(x.nom)+(sp.txt?" · espacement "+esc(sp.txt):"")+'">'+esc(em(x.nom))+'<i class="dp" data-a="dupe" data-id="'+x.id+'" title="Dupliquer">＋</i><small>'+esc(x.nom)+(sp.txt?"<br><span>"+esc(sp.txt)+"</span>":"")+"</small></div>"}).join("")+'</div><div class="mut" style="margin-top:6px">Quadrillage : 1 m'+(showSp?" · cercles en pointillés : espacement conseillé entre les plants":"")+(pl.length?"":" · parcelle vide")+"</div></div>"}).join("");
if(ch)save();var ea=ecp(CP.a);
var ctl='<div class="card"><div class="ctl"><span>Voisinage pris en compte</span><select data-cps="d" style="width:auto;margin:0">'+[0.5,1,1.5,2,3].map(function(v){return'<option value="'+v+'"'+(v==CP.d?" selected":"")+">"+String(v).replace(".",",")+" m</option>"}).join("")+'</select><button class="'+(showSp?"pri":"")+'" data-sp="1">Espacements</button></div><div style="margin-top:10px"><b>🤝 Que planter à côté de… ?</b><select data-cps="a" style="margin-top:6px">'+copts(CP.a)+"</select></div>"+(ea?'<div class="cgl">Bons compagnons</div><div>'+chips(ea.g)+'</div><p class="mut" style="margin:4px 0">'+esc(ea.sy)+'</p><div class="cgl">À éviter</div><div>'+chips(ea.b,"w")+'</div><p class="mut" style="margin:4px 0">'+esc(ea.br)+"</p>":"")+"</div>";
return'<div class="sh"><h2>Jardin</h2><div><button data-a="parc">Nouvelle parcelle</button></div></div>'+(S.parcelles.length?'<p class="mut" style="margin-top:0">Glissez une plante : ses voisines s’entourent de vert (bon voisinage) ou de rouge (à éviter), avec l’explication sous le titre de la parcelle. Touchez-la pour la modifier. Bordure rouge : arrosage en retard.</p>'+ctl+h:'<div class="empty">Créez une parcelle pour dessiner votre plan.</div>')};
function updHalos(){if(!dg)return;var p=by("plants",dg.id);if(!p)return;var par=S.parcelles.filter(function(x){return x.id==p.pid})[0];if(!par)return;var lg=par.lg||4,lo=par.lo||3,px=dg.x!=null?dg.x:p.x,py=dg.y!=null?dg.y:p.y,rows=[];
document.querySelectorAll(".pp.hg,.pp.hb").forEach(function(el){el.classList.remove("hg","hb")});
S.plants.forEach(function(o){if(o.pid!=p.pid||o.id==p.id||o.x==null)return;var d=Math.hypot((px-o.x)/100*lg,(py-o.y)/100*lo),el=document.querySelector('.pp[data-id="'+o.id+'"]');if(!el)return;
if(FK(p.nom)==FK(o.nom)){var sp=spOf(p.nom);if(sp.min&&d*100<sp.min){el.classList.add("hb");rows.push({lvl:"bad",t:"⚠️ Trop serrés : "+nm2(p.nom)+" à "+Math.round(d*100)+" cm de "+nm2(o.nom)+" (conseillé : "+sp.txt+")",r:""})}return}
if(d>CP.d)return;var v=verdict(p.nom,o.nom);if(v.lvl=="good"){el.classList.add("hg");rows.push({lvl:"good",t:"✅ "+nm2(p.nom)+" près de "+nm2(o.nom)+" ("+fmt(d)+" m)",r:(v.items[0]||{}).t})}else if(v.lvl=="bad"||v.lvl=="mixed"){el.classList.add("hb");rows.push({lvl:"bad",t:"⚠️ À éviter : "+nm2(p.nom)+" près de "+nm2(o.nom)+" ("+fmt(d)+" m)",r:(v.items.filter(function(x){return x.l=="bad"})[0]||v.items[0]||{}).t})}});
rows.sort(function(a,b){return(a.lvl=="good")-(b.lvl=="good")});var box=document.getElementById("pal"+p.pid);
if(box)box.innerHTML="<div><b>Voisinage de "+esc(nm2(p.nom))+"</b> (à "+String(CP.d).replace(".",",")+" m)</div>"+(rows.length?rows.map(lineH).join(""):'<div class="mut">Aucune association connue avec les plantes voisines.</div>')}
document.addEventListener("pointerdown",function(){if(dg)updHalos()});
document.addEventListener("pointermove",function(){if(!dg||!dg.m)return;var rg=document.getElementById("rg"+dg.id);if(rg&&dg.x!=null){rg.style.left=dg.x+"%";rg.style.top=dg.y+"%"}updHalos()});
document.addEventListener("click",function(e){if(e.target.closest("[data-sp]")){showSp=showSp?0:1;draw()}});
/* rotation : même groupe au même endroit */
var _rot62=rotation;
rotation=function(){var R=ROT(),h=_rot62(),gap=R.gap||3,W=[],bad={};
R.cols.forEach(function(c){for(var i=1;i<R.years;i++){var v=R.cells[c.id+"|"+i];if(!v)continue;for(var k=1;k<gap&&i-k>=0;k++){var u=R.cells[c.id+"|"+(i-k)];if(u&&u.g==v.g){W.push({c:c,i:i,k:k,g:rgrp(v.g)});bad[c.id+"|"+i]=k;break}}}});
h=h.replace(/<td data-r="cell" data-c="([^"]+)" data-i="(\d+)" style="([^"]*)">/g,function(m,c,i,st){return bad[c+"|"+i]?'<td data-r="cell" data-c="'+c+'" data-i="'+i+'" style="'+st+';outline:3px solid #B5452C;outline-offset:-3px">⚠️ ':m});
h=h.replace('<div class="wrap" style="margin-top:12px"><table class="rt">','<div class="card" style="margin-top:12px"><div class="ctl"><span>Délai minimal avant de replanter le même groupe au même endroit</span><select data-rg="1" style="width:auto;margin:0">'+[2,3,4,5,6].map(function(v){return'<option value="'+v+'"'+(v==gap?" selected":"")+">"+v+" ans</option>"}).join("")+'</select></div></div><div class="wrap" style="margin-top:12px"><table class="rt">');
return h+(W.length?'<div class="card" style="margin-top:12px;border-color:#B5452C"><h3 style="margin-bottom:6px">⚠️ Avertissements de rotation</h3>'+W.map(function(w){return'<div class="pr">'+esc(w.c.nom)+" : <b>"+esc(w.g?w.g.nom:"")+"</b> en "+(R.start+w.i-w.k)+" puis en "+(R.start+w.i)+(w.k==1?" — deux années de suite au même endroit.":" — seulement "+w.k+" ans d’écart.")+"</div>"}).join("")+"</div>":'<div class="mut" style="margin-top:10px">✅ Aucun groupe n’est replanté au même endroit avant '+gap+" ans.</div>")};
document.addEventListener("change",function(e){if(e.target.dataset&&e.target.dataset.rg){ROT().gap=+e.target.value;save();draw()}});


/* ===== Raisons plus précises dans les alertes ===== */
function refine(t,name,kind){if(!t)return t;var ss=String(t).match(/[^.!?]+[.!?]*/g)||[t];if(ss.length<2)return t;var tk=ftok(name).filter(function(k){return k.length>3}),m=ss.filter(function(s){var n=nrm(s);return tk.some(function(k){return n.indexOf(k)>-1})});return m.length?m.map(function(s){return s.trim()}).join(" "):(kind=="b"?"Raisons générales citées pour cette plante : ":"Atouts généraux cités pour cette plante : ")+t}


/* identifiants uniques même si deux éléments sont créés dans la même milliseconde */
var _uc=0;uid=function(){return Date.now()*1000+(_uc=(_uc+1)%1000)};


/* ===== Import Excel (fiches, compagnonnage, familles) ===== */
function jn2(a){return(a||[]).join(" ; ")}
var LBL={par:"Variété de",l:"Nom latin",e:"Nom anglais",fam:"Famille",cats:"Catégories",expo:"Exposition",sun:"Lumière",eau:"Besoin en eau",sol:"Sol",ph:"pH",z:"Rusticité",h:"Hauteur",w:"Largeur",fo:"Forme",ra:"Racines",ry:"Croissance",gs:"Germer en serre",gt:"Germer en pleine terre",tr:"Repiquer",rc:"Récolter",eg:"Égrenage",fl:"Floraison",fc:"Couleurs de fleurs",ta:"Période de taille",mu:"Multiplication",fn:"Rôles au jardin",co:"Parties comestibles",me:"Médicinal",in:"À surveiller",rd:"Profondeur des racines",rw:"Étalement des racines",spa:"Espacement entre plants (de)",spb:"Espacement entre plants (à)",sra:"Espacement entre rangs (de)",srb:"Espacement entre rangs (à)",desc:"Description",ean:"Besoin en eau (note)",lune:"Calendrier lunaire (notes)",bio:"Syntropie et Biodynamie (notes)",sem:"Semis et plantation",uti:"Utilisations",ent:"Entretien",mul:"Multiplication (texte)",mal:"Maladies et parasites",rec:"Récolte et conservation",no:"Notes"};
var MON={jan:1,fev:2,mar:3,avr:4,mai:5,jui:6,aou:8,sep:9,oct:10,nov:11,dec:12};
function splitL(s){s=String(s||"").trim();if(!s)return[];if(s.indexOf(";")>-1)return s.split(";").map(function(x){return x.trim()}).filter(Boolean);var o=[],d=0,c="";for(var i=0;i<s.length;i++){var ch=s[i];if(ch=="(")d++;else if(ch==")")d--;if(ch==","&&d<=0){o.push(c.trim());c=""}else c+=ch}o.push(c.trim());return o.filter(Boolean)}
function mnum(t){t=nrm(t).replace(/[.\s]/g,"");if(/^\d+$/.test(t)){var n=+t;return n>=1&&n<=12?n:0}if(t.indexOf("juil")==0||t=="juillet")return 7;if(t.indexOf("juin")==0)return 6;return MON[t.slice(0,3)]||0}
function pmon(s){var out=[],bad=0;String(s||"").split(/[,;]+/).forEach(function(tok){tok=tok.trim();if(!tok)return;var p=tok.split(/\s*[–—-]\s*/);if(p.length==2){var a=mnum(p[0]),b=mnum(p[1]);if(a&&b){var i=a;for(var g=0;g<13;g++){out.push(i);if(i==b)break;i=i%12+1}}else bad=1}else{var m=mnum(tok);if(m)out.push(m);else bad=1}});return{v:out.filter(function(x,i,r){return r.indexOf(x)==i}).sort(function(x,y){return x-y}),bad:bad}}
function fl3(s,names){var t=splitL(s).map(function(x){return nrm(x)}),r=names.map(function(n){return t.some(function(x){return x.indexOf(n)==0||x==n})});return r.some(Boolean)?r:null}
function nums(s){return(String(s||"").replace(/(\d),(\d)/g,"$1.$2").match(/\d+(?:\.\d+)?/g)||[]).map(parseFloat)}
function catByName(){var m={};allCats().forEach(function(g){g[1].forEach(function(c){m[nrm(c[1].replace(/^\S+\s/,""))]=c[0]})});return m}
function famByName(){var m={},F0=FA();Object.keys(F0).forEach(function(id){m[nrm(F0[id].nom)]=id});return m}
function cellv(c){var v=c.value;if(v==null)return"";if(typeof v=="object"){if(v.richText)return v.richText.map(function(r){return r.text}).join("").trim();if(v.result!==undefined)return String(v.result==null?"":v.result).trim();if(v.text!==undefined)return String(v.text).trim();if(v instanceof Date)return"";return String(v)}return String(v).trim()}
/* colonnes de l'export -> champs */
var HF={};
function hf(h,fn){HF[nrm(h)]=fn}
hf("Variété de",function(v){return{par:v}});hf("Nom latin",function(v){return{l:v}});hf("Nom anglais",function(v){return{e:v}});
hf("Famille",function(v,x){var m=famByName(),ids=splitL(v).map(function(n){return m[nrm(n)]}).filter(Boolean);return ids.length==1?{fam:ids[0]}:null});
hf("Catégories",function(v,x){var m=catByName(),ids=[],unk=[];splitL(v).forEach(function(n){var id=m[nrm(n)];if(id)ids.push(id);else unk.push(n)});if(unk.length)x.unk=(x.unk||[]).concat(unk);return ids.length||unk.length?{cats:ids,_unk:unk}:null});
hf("Dans mon calendrier",function(v){return/^(oui|x|1|✔|yes|vrai)/i.test(v)?{_cal:1}:null});
hf("Exposition",function(v){var s=sunParse(v);if(s)return{sun:s};return{expo:v}});
hf("Besoin en eau",function(v){var s=fl3(v,["peu","moyen","beaucoup"]);return s?{eau:s}:null});
hf("Sol",function(v){var s=fl3(v,["leger","moyen","lourd","aquatique"]);return s?{sol:s}:null});
hf("pH",function(v){var n=nums(v);return n.length>=2?{ph:[n[0],n[1]]}:null});
hf("Zone(s) de rusticité",function(v,x){var t=splitL(v).filter(function(z){return zrange(z)});return t.length?{z:t.join(",")}:null});
hf("Hauteur (m)",function(v){var n=nums(v);return n.length?{h:String(n[0])}:null});hf("Largeur (m)",function(v){var n=nums(v);return n.length?{w:String(n[0])}:null});
hf("Forme",function(v){return{fo:splitL(v)}});hf("Racines",function(v){return{ra:splitL(v)}});hf("Croissance",function(v){return{ry:splitL(v)}});
[["Germer en serre","gs"],["Germer en pleine terre","gt"],["Repiquer","tr"],["Récolter","rc"],["Égrenage","eg"],["Floraison","fl"]].forEach(function(p){hf(p[0],function(v,x){var r=pmon(v);if(r.bad)x.warn.push("Mois illisibles dans « "+p[0]+" » : "+v);var o={};o[p[1]]=r.v;return r.v.length?o:null})});
hf("Couleurs de fleurs",function(v){return{fc:splitL(v)}});hf("Période de taille",function(v){return{ta:splitL(v)}});hf("Multiplication",function(v){return{mu:splitL(v)}});
hf("Rôles au jardin",function(v){return{fn:splitL(v)}});hf("Parties comestibles",function(v){return{co:splitL(v)}});hf("Médicinal",function(v){return/^(oui|x|1|✔|yes|vrai)/i.test(v)?{me:true}:null});hf("À surveiller",function(v){return{in:splitL(v)}});
hf("Profondeur des racines (m)",function(v){var n=nums(v);return n.length?{rd:String(n[0])}:null});hf("Étalement des racines (m)",function(v){var n=nums(v);return n.length?{rw:String(n[0])}:null});
hf("Espacement entre plants",function(v){var n=nums(v);return n.length?{spa:String(n[0]),spb:n[1]&&n[1]!=n[0]?String(n[1]):""}:null});hf("Espacement entre rangs",function(v){var n=nums(v);return n.length?{sra:String(n[0]),srb:n[1]&&n[1]!=n[0]?String(n[1]):""}:null});
[["Description","desc"],["Besoin en eau (note)","ean"],["Calendrier lunaire (notes)","lune"],["Syntropie et Biodynamie (notes)","bio"],["Semis et plantation","sem"],["Utilisations et associations","uti"],["Entretien","ent"],["Multiplication (texte)","mul"],["Maladies et parasites","mal"],["Récolte et conservation","rec"],["Notes et ressources","no"]].forEach(function(p){hf(p[0],function(v){var o={};o[p[1]]=v;return o})});
var HIGN={};["temperature minimale (°c)","especes","cultivars"].forEach(function(k){HIGN[k]=1});
function hdrRow(ws,names){for(var r=1;r<=Math.min(8,ws.rowCount);r++){var row=ws.getRow(r),ok=0;row.eachCell(function(c){if(names.indexOf(nrm(cellv(c)))>-1)ok=1});if(ok)return r}return 0}
function sheetBy(wb,name){var s=null;wb.eachSheet(function(w){if(!s&&nrm(w.name)==nrm(name))s=w});return s}
function isEmp(v){if(v==null||v==="")return true;if(Array.isArray(v))return!v.length||v.every(function(x){return x===false});return false}
function nsv(k,v){if(Array.isArray(v)){if(v.length&&typeof v[0]=="boolean")return v.map(function(x){return x?1:0}).join("");if(typeof v[0]=="number"&&(k=="ph"))return v.join("-");return v.map(function(x){return typeof x=="number"?String(x):nrm(x)}).sort().join("|")}if(k=="z")return splitL(String(v).replace(/,/g,";")).map(function(x){return nrm(x)}).sort().join("|");if(["h","w","rd","rw","spa","spb","sra","srb"].indexOf(k)>-1)return String(parseFloat(v)||"");if(typeof v=="boolean")return v?"1":"0";return nrm(String(v)).trim()}
function dsp(k,v){var s;if(["gs","gt","tr","rc","eg","fl"].indexOf(k)>-1)s=mt(v);else if(k=="sun")s=sunTxt(v);else if(k=="eau")s=["Peu","Moyen","Beaucoup"].filter(function(x,i){return v[i]}).join(", ");else if(k=="sol")s=["Léger","Moyen","Lourd","Aquatique"].filter(function(x,i){return v[i]}).join(", ");else if(k=="cats")s=v.map(catName).map(function(x){return x.replace(/^\S+\s/,"")}).join(", ");else if(k=="fam")s=v.map?v.map(function(i){return FA()[i]?FA()[i].nom:i}).join(", "):(FA()[v]?FA()[v].nom:v);else if(Array.isArray(v))s=v.join(", ");else s=String(v);return s.length>90?s.slice(0,87)+"…":s}
function parseImp(wb){var P={rows:[],pairs:[],fams:[],warn:[],ign:[]},ws=sheetBy(wb,"Fiches")||wb.worksheets[0],hr=ws?hdrRow(ws,["plante"]):0;
if(!hr)P.warn.push("La feuille « Fiches » n’a pas de colonne « Plante » : fichier non reconnu.");else{var cols=[];ws.getRow(hr).eachCell(function(c,i){var h=nrm(cellv(c));if(h)cols.push({i:i,h:h})});
cols.forEach(function(c){if(c.h!="plante"&&!HF[c.h]&&!/bons compagnons|a eviter a proximite|temperature minimale/.test(c.h))P.ign.push(cellv(ws.getRow(hr).getCell(c.i)))});
for(var r=hr+1;r<=ws.rowCount;r++){var row=ws.getRow(r),name="",x={warn:[]},upd={},pc=[];cols.forEach(function(c){var v=cellv(row.getCell(c.i));if(c.h=="plante"){name=v;return}if(!v)return;if(c.h=="bons compagnons"||c.h=="a eviter a proximite"){pc.push({t:c.h=="bons compagnons"?"good":"bad",items:splitL(v)});return}var f=HF[c.h];if(!f)return;var o=f(v,x);if(o)Object.keys(o).forEach(function(k){upd[k]=o[k]})});
if(!name||/^exemple/i.test(name))continue;if(x.unk)upd._unk=x.unk;P.rows.push({r:r,name:name,upd:upd,pc:pc,warn:x.warn});x.warn.forEach(function(w){P.warn.push("Ligne "+r+" ("+name+") : "+w)})}}
var cs=sheetBy(wb,"Compagnonnage");if(cs){var h2=hdrRow(cs,["plante"]);if(h2){var hd={};cs.getRow(h2).eachCell(function(c,i){hd[nrm(cellv(c))]=i});for(var r2=h2+1;r2<=cs.rowCount;r2++){var rw=cs.getRow(r2),g=function(k){return hd[k]?cellv(rw.getCell(hd[k])):""},a=g("plante"),b=g("voisine"),av=g("avis"),o=g("origine");if(!a||!b||/^listes/i.test(o))continue;var t=/bon|✅/i.test(av)?"good":/evit|éviter|mauvais|⚠/i.test(av)?"bad":"";if(!t){P.warn.push("Compagnonnage, ligne "+r2+" : avis non reconnu (« "+av+" »)");continue}P.pairs.push({a:a,b:b,t:t,why:g("raison")})}}}
var fs3=sheetBy(wb,"Familles");if(fs3){var h3=hdrRow(fs3,["famille"]);if(h3){var hd3={};fs3.getRow(h3).eachCell(function(c,i){hd3[nrm(cellv(c))]=i});for(var r3=h3+1;r3<=fs3.rowCount;r3++){var rw3=fs3.getRow(r3),g3=function(k){return hd3[k]?cellv(rw3.getCell(hd3[k])):""};if(!g3("famille"))continue;P.fams.push({nom:g3("famille"),lat:g3("nom latin"),anc:g3("ancien nom"),p:{P:splitL(g3("potageres")),M:splitL(g3("medicinales")),A:splitL(g3("arbres")),B:splitL(g3("arbustes")),L:splitL(g3("lianes"))}})}}}
return P}
function runImp(P,mode){var st={newF:0,upd:0,fill:0,conf:[],pairs:0,pairsConf:[],famNew:0,famAdd:0,cats:0,cal:0},apply=mode!="preview",G=ctxBuild(allPlants()),ex={};allPlants().forEach(function(n){ex[nrm(n.replace(/\s*\(.*\)/,""))]=n});
(S.fiches||(S.fiches={}));(S.pairs||(S.pairs=[]));
P.rows.forEach(function(R){var key=nrm(R.name.replace(/\s*\(.*\)/,"")),name=ex[key]||R.name,isNew=!ex[key],k=FK(name),ch=0,o=S.fiches[k];
if(apply&&!o&&Object.keys(R.upd).length){o=S.fiches[k]={n:name}}
if(isNew){st.newF++;if(apply&&!ex[key]){ex[key]=name}}
Object.keys(R.upd).forEach(function(f){if(f=="_unk"||f=="_cal")return;var val=R.upd[f];var cur;
if(isNew)cur=null;else if(f=="cats")cur=catsOf(name);else if(f=="fam")cur=famOf(name,(S.fiches[k]||{}).fam);else if(f=="par")cur=G.PAR[k]||"";else cur=getF(name)[f];
if(f=="fam")cur=cur.length?cur:null;
if(!isEmp(cur)&&nsv(f,f=="fam"?cur[0]:cur)==nsv(f,val)&&!(f=="fam"&&cur.length>1&&0))return;if(f=="fam"&&!isEmp(cur)&&cur.indexOf(val)>-1)return;
if(isEmp(cur)){st.fill++;ch=1;if(apply)setImp(name,f,val,R.upd,st)}else{st.conf.push({n:name,k:f,old:cur,nw:val});if(mode=="over"){ch=1;if(apply)setImp(name,f,val,R.upd,st)}}});
if(R.upd._unk&&R.upd._unk.length&&apply&&(R.upd.cats||[]).length==0){}
if(R.upd._cal&&!inCal(name)){st.cal++;if(apply){var fo=getF(name),cl=fo.cal||{};C.push([fo.n||name,fem(name),fo.gs||cl.ab||[],fo.gt||cl.te||[],cl.ge||14,cl.re||120,cl.ar||0])}}
R.pc.forEach(function(q){var e=entryOf(name);q.items.forEach(function(it){var known=e&&crel(e,it)[q.t=="good"?"g":"b"];if(known)return;var dup=S.pairs.some(function(p){return p.t==q.t&&((tmatch(p.a,name)&&tmatch(p.b,it))||(tmatch(p.a,it)&&tmatch(p.b,name)))});if(dup)return;st.pairs++;if(apply)S.pairs.push({id:uid(),a:name,b:it,t:q.t,why:"Ajouté par import"})})});
if(ch&&!isNew)st.upd++});
P.pairs.forEach(function(p){var ex2=S.pairs.filter(function(q){return(tmatch(q.a,p.a)&&tmatch(q.b,p.b))||(tmatch(q.a,p.b)&&tmatch(q.b,p.a))})[0];if(!ex2){st.pairs++;if(apply)S.pairs.push({id:uid(),a:p.a,b:p.b,t:p.t,why:p.why})}else if(ex2.t!=p.t||(p.why&&ex2.why!=p.why)){st.pairsConf.push({a:p.a,b:p.b,old:ex2,nw:p});if(mode=="over"&&apply){ex2.t=p.t;if(p.why)ex2.why=p.why}}});
var F0=FA(),fm2=famByName();
P.fams.forEach(function(f){var id=fm2[nrm(f.nom)],cur=id?F0[id]:null;if(!cur){st.famNew++;if(apply){var nid="f"+uid();F0[nid]={id:nid,nom:f.nom,lat:f.lat,anc:f.anc,p:{}};Object.keys(f.p).forEach(function(t){if(f.p[t].length)F0[nid].p[t]=f.p[t]});fm2[nrm(f.nom)]=nid}return}
if(!cur.lat&&f.lat){if(apply)cur.lat=f.lat}if(!cur.anc&&f.anc){if(apply)cur.anc=f.anc}
Object.keys(f.p).forEach(function(t){var have=(cur.p[t]||[]).map(function(x){return nrm(x)}),add=f.p[t].filter(function(x){return have.indexOf(nrm(x))<0});if(add.length){st.famAdd+=add.length;if(apply)cur.p[t]=(cur.p[t]||[]).concat(add)}})});
if(apply){save();CIX=null}return st}
function setImp(name,f,val,upd,st){var k=FK(name),o=S.fiches[k]=S.fiches[k]||{n:name};if(!o.n)o.n=name;
if(f=="cats"){var ids=val.slice();(upd._unk||[]).forEach(function(n){S.catx=S.catx||[];var id="x"+uid();S.catx.push({id:id,nom:n});ids.push(id);st.cats++});o.cats=ids;return}
o[f]=val;if(f=="gs"&&inCal(name))syncCal(name,2,val);if(f=="gt"&&inCal(name))syncCal(name,3,val)}
function prevHTML(P,st){var c=st.conf.length;
return'<div class="card" style="margin:10px 0"><b>Aperçu de l’import</b><div class="mut">'+P.rows.length+" ligne(s) de fiches · "+P.pairs.length+" association(s) · "+P.fams.length+" famille(s) lues</div><div style=\"margin-top:6px\">🆕 <b>"+st.newF+"</b> nouvelle(s) fiche(s)<br>✏️ <b>"+st.upd+"</b> fiche(s) complétée(s), <b>"+st.fill+"</b> case(s) vide(s) remplie(s)<br>🤝 <b>"+st.pairs+"</b> association(s) de compagnonnage ajoutée(s)"+(st.pairsConf.length?"<br>⚠️ "+st.pairsConf.length+" association(s) déjà connue(s) avec un avis ou une raison différents":"")+"<br>🧬 <b>"+st.famNew+"</b> nouvelle(s) famille(s), <b>"+st.famAdd+"</b> plante(s) ajoutée(s) aux familles"+(st.cal?"<br>📅 "+st.cal+" plante(s) ajoutée(s) au calendrier":"")+'</div>'+
(c?'<div style="margin-top:8px;padding:8px;border-radius:10px;background:#FFF1D6;color:#3F2E05"><b>⚠️ '+c+" case(s) déjà remplie(s) ont une valeur différente dans le fichier.</b><br>Par défaut, elles ne sont <b>pas</b> modifiées.<details><summary>Voir les différences</summary>"+st.conf.slice(0,40).map(function(x){return'<div class="pr"><b>'+esc(x.n)+"</b> · "+esc(LBL[x.k]||x.k)+'<div class="mut">Actuel : '+esc(dsp(x.k,x.old))+" → Fichier : "+esc(dsp(x.k,x.nw))+"</div></div>"}).join("")+(c>40?'<div class="mut">… et '+(c-40)+" autres.</div>":"")+"</details></div>":'<div class="mut" style="margin-top:6px">Aucune case remplie n’est en désaccord avec le fichier.</div>')+
(P.warn.length||P.ign.length?'<details style="margin-top:8px"><summary>'+(P.warn.length+(P.ign.length?1:0))+' avertissement(s)</summary>'+P.warn.slice(0,20).map(function(w){return'<div class="mut">• '+esc(w)+"</div>"}).join("")+(P.ign.length?'<div class="mut">• Colonnes non reconnues, ignorées : '+esc(P.ign.join(", "))+"</div>":"")+"</details>":"")+
"</div>"}
function importDlg(){var d=document.getElementById("dlg"),P=null;
d.innerHTML='<h3>Importer des fiches (Excel)</h3><div class="mut">Le fichier doit suivre les colonnes de l’export (feuilles « Fiches », « Compagnonnage » et « Familles »). Par défaut, l’import <b>remplit seulement les cases vides</b> ; vous choisirez ensuite d’écraser ou non les valeurs différentes.</div><div class="row" style="justify-content:flex-start;margin:10px 0 4px"><button type="button" data-ig="file">📂 Choisir un fichier Excel</button><button type="button" data-ig="tpl">Télécharger un modèle</button><button type="button" data-ig="exp">⬇️ Exporter d’abord (sauvegarde)</button></div><input type="file" id="ifile" accept=".xlsx" style="display:none"><div class="mut" id="ist"></div><div id="ipv"></div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Fermer</button><button type="button" class="pri" data-ig="fill" disabled>Compléter les cases vides</button><button type="button" class="del" data-ig="over" disabled>Compléter et écraser les différences</button></div>';
var st=function(t){d.querySelector("#ist").textContent=t},inp=d.querySelector("#ifile");
inp.onchange=async function(){var f=inp.files[0];if(!f)return;st("Lecture de « "+f.name+" »…");try{var X=await loadX(),wb=new X.Workbook(),buf=await f.arrayBuffer();await wb.xlsx.load(buf);P=parseImp(wb);var s=runImp(P,"preview");d.querySelector("#ipv").innerHTML=prevHTML(P,s);st("");var ok=P.rows.length||P.pairs.length||P.fams.length;d.querySelector('[data-ig=fill]').disabled=!ok;d.querySelector('[data-ig=over]').disabled=!(ok&&(s.conf.length||s.pairsConf.length));if(!ok)st("Rien à importer dans ce fichier.")}catch(e){P=null;st("Ce fichier n’a pas pu être lu : utilisez un fichier .xlsx.")}inp.value=""};
d.onclick=async function(e){var b=e.target.closest("[data-ig]");if(!b)return;var a=b.dataset.ig;
if(a=="file")inp.click();else if(a=="exp"){d.onclick=null;exportDlg()}
else if(a=="tpl"){try{st("Préparation du modèle…");var X=await loadX(),wb=await buildTpl(X),bf=await wb.xlsx.writeBuffer();await xsave("modele-import-fiches.xlsx",bf,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");st("✅ Modèle prêt.")}catch(er){st(er&&er.code=="declined"?"Enregistrement annulé.":"Le modèle n’a pas pu être créé (connexion nécessaire).")}}
else if((a=="fill"||a=="over")&&P){var s2=runImp(P,a);d.onclick=null;d.close();fv=null;draw();setTimeout(function(){alert("Import terminé : "+s2.newF+" nouvelle(s) fiche(s), "+s2.fill+" case(s) remplie(s)"+(a=="over"?", "+s2.conf.length+" valeur(s) écrasée(s)":"")+", "+s2.pairs+" association(s), "+s2.famNew+" famille(s) nouvelle(s).")},50)}};
d.showModal()}
async function buildTpl(X){var wb=await buildX(X,[]),thin={style:"thin",color:{argb:"FFD9DED2"}},bd={top:thin,left:thin,bottom:thin,right:thin};
var rd=wb.getWorksheet("Lisez-moi");rd.getCell("A1").value="Modèle d’import — fiches de plantes";rd.getCell("A2").value="Remplissez la feuille « Fiches » (une ligne par plante). La première ligne grisée est un exemple, à supprimer.";
var ex=wb.getWorksheet("Fiches"),vals={"Plante":"Exemple : Tomate cerise","Variété de":"Tomate","Genre":"Solanum","Espèce":"lycopersicum","Catégories":"Potagères, Comestibles","Exposition":"Plein soleil","Besoin en eau":"Moyen","Germer en serre":"févr.–avr.","Repiquer":"mai","Récolter":"juil.–oct.","Espacement entre plants":"40 à 50 cm","Description":"Petite tomate sucrée, très productive."},row=ex.getRow(3),hd={};ex.getRow(2).eachCell(function(c,i){hd[cellv(c)]=i});Object.keys(vals).forEach(function(k){if(hd[k])row.getCell(hd[k]).value=vals[k]});
var cs=wb.addWorksheet("Compagnonnage"),h1=["Plante","Voisine","Avis","Raison","Origine"],w1=[24,24,18,60,22];h1.forEach(function(h,i){cs.getColumn(i+1).width=w1[i];var c=cs.getCell(1,i+1);c.value=h;c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF2A8C82"}};c.border=bd});["Tomate","Basilic","Bon voisinage","Éloigne certains ravageurs","Mes associations"].forEach(function(v,i){cs.getCell(2,i+1).value=v});
var fs4=wb.addWorksheet("Familles"),h4=["Famille","Nom latin","Ancien nom","Potagères","Médicinales","Arbres","Arbustes","Lianes"];h4.forEach(function(h,i){fs4.getColumn(i+1).width=[24,22,20,46,46,46,46,40][i];var c=fs4.getCell(1,i+1);c.value=h;c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF2E6B4B"}};c.border=bd});["Exemple : Famille test","Testaceae","","Plante A ; Plante B","","","",""].forEach(function(v,i){fs4.getCell(2,i+1).value=v||null});
[].forEach(function(r,i){rd.getCell("A"+(11+i)).value=r[0];rd.getCell("A"+(11+i)).font={bold:true};rd.getCell("B"+(11+i)).value=r[1];rd.getCell("B"+(11+i)).alignment={wrapText:true,vertical:"top"}});return wb}
/* export : feuille Compagnonnage + séparateur « ; » dans les familles */
var _bx70=buildX;
buildX=async function(X,P){var wb=await _bx70(X,P),thin={style:"thin",color:{argb:"FFD9DED2"}},bd={top:thin,left:thin,bottom:thin,right:thin},cs=wb.addWorksheet("Compagnonnage",{views:[{state:"frozen",xSplit:1,ySplit:1}]}),h1=["Plante","Voisine","Avis","Raison","Origine"],w1=[26,30,18,70,22];
h1.forEach(function(h,i){cs.getColumn(i+1).width=w1[i];var c=cs.getCell(1,i+1);c.value=h;c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF2A8C82"}};c.border=bd});
var rows=[];(S.pairs||[]).forEach(function(p){rows.push([p.a,p.b,p.t=="good"?"Bon voisinage":"À éviter",p.why||"","Mes associations"])});
COMP.forEach(function(e){e.g.forEach(function(it){rows.push([e.n,it,"Bon voisinage",e.sy,"Listes fournies"])});e.b.forEach(function(it){rows.push([e.n,it,"À éviter",e.br,"Listes fournies"])})});
rows.forEach(function(r,i){var row=cs.getRow(2+i);r.forEach(function(v,j){var c=row.getCell(j+1);c.value=v||null;c.alignment={wrapText:true,vertical:"top"};c.border=bd});row.getCell(3).font={color:{argb:r[2]=="Bon voisinage"?"FF2E6B4B":"FFB3341F"},bold:true}});
cs.autoFilter={from:{row:1,column:1},to:{row:1+Math.max(rows.length,1),column:5}};
var rd=wb.getWorksheet("Lisez-moi");rd.getCell("A10").value="Feuille « Compagnonnage »";rd.getCell("A10").font={bold:true};rd.getCell("B10").value="Vos associations (origine « Mes associations ») et celles des listes fournies. Seules vos associations sont réimportées.";rd.getCell("A11").value="Réimporter ce fichier";rd.getCell("A11").font={bold:true};rd.getCell("B11").value="Dans le site : Fiches, Importer. Les cases vides sont remplies ; une demande vous est faite avant d’écraser une valeur différente.";[10,11].forEach(function(r){rd.getCell("B"+r).alignment={wrapText:true,vertical:"top"};rd.getRow(r).height=34});return wb};
document.addEventListener("click",function(e){var b=e.target.closest("[data-im]");if(b)importDlg()});
var _fs70=fiches,MKI='⬇️ Exporter</button></div>';
fiches=function(){var h=_fs70();return fv||h.indexOf(MKI)<0?h:h.replace('<button data-ex="open" style="margin-left:auto">⬇️ Exporter</button>','<button data-im="open" style="margin-left:auto">⬆️ Importer</button><button data-ex="open">⬇️ Exporter</button>')};V.fiches=fiches;
/* ===== Compagnons modifiables depuis la fiche (y compris plantes importées) ===== */
function myPairs(n,t){return(S.pairs||[]).filter(function(p){return(!t||p.t==t)&&(tmatch(p.a,n)==3||tmatch(p.b,n)==3)})}
function pairOther(p,n){return tmatch(p.a,n)==3?p.b:p.a}
function uniqN(a){var s={};return a.filter(function(x){var k=nrm(x);if(!k||s[k])return false;s[k]=1;return true})}
IGB.cp=function(f){var e=entryOf(f.n),mg=uniqN(myPairs(f.n,"good").map(function(p){return pairOther(p,f.n)})),mb=uniqN(myPairs(f.n,"bad").map(function(p){return pairOther(p,f.n)}));
if(!e&&!mg.length&&!mb.length)return"";
var G=e?e.g:[],B=e?e.b:[],ng=Math.max(10,mg.length),nb=Math.max(8,mb.length),g=uniqN(mg.concat(G)),b=uniqN(mb.concat(B));
return'<div class="cgl">Bons compagnons</div>'+(g.length?chips(g.slice(0,ng))+(g.length>ng?'<span class="mut">… +'+(g.length-ng)+"</span>":""):'<span class="mut">—</span>')+'<div class="cgl">À éviter</div>'+(b.length?chips(b.slice(0,nb),"w")+(b.length>nb?'<span class="mut">… +'+(b.length-nb)+"</span>":""):'<span class="mut">—</span>')+'<div class="mut" style="margin-top:6px">Touchez pour modifier.</div>'};
function compDlg(n){var d=document.getElementById("dlg"),f=getF(n),e=entryOf(n),
gp=myPairs(n,"good"),bp=myPairs(n,"bad");
d.innerHTML='<h3>Compagnons — '+esc(f.n)+'</h3><div class="mut">Séparez les plantes par des virgules ou des points-virgules.'+(e?' La liste de base du site (affichée dans la fiche) reste inchangée : vous modifiez ici <b>vos</b> associations.':'')+'</div><label>Bons compagnons<textarea id="cpg" rows="3">'+esc(uniqN(gp.map(function(p){return pairOther(p,n)})).join(", "))+'</textarea></label><label>À éviter à proximité<textarea id="cpb" rows="3">'+esc(uniqN(bp.map(function(p){return pairOther(p,n)})).join(", "))+'</textarea></label><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button>'+(e?'<button type="button" data-cq="det">Détail dans Jardin</button>':'')+'<button type="button" class="pri" data-cq="ok">Enregistrer</button></div>';
d.onclick=function(ev){var b=ev.target.closest("[data-cq]");if(!b)return;
if(b.dataset.cq=="det"){d.onclick=null;d.close();CP.a=e.i;tab="jardin";jv="comp";fv=null;draw();window.scrollTo(0,0);return}
var why={};myPairs(n).forEach(function(p){if(p.why)why[p.t+"|"+nrm(pairOther(p,n))]=p.why});
var g=uniqN(splitL(d.querySelector("#cpg").value)),bd=uniqN(splitL(d.querySelector("#cpb").value));
S.pairs=(S.pairs||[]).filter(function(p){return!(tmatch(p.a,n)==3||tmatch(p.b,n)==3)});
g.forEach(function(x){S.pairs.push({id:uid(),a:f.n,b:x,t:"good",why:why["good|"+nrm(x)]||""})});
bd.forEach(function(x){S.pairs.push({id:uid(),a:f.n,b:x,t:"bad",why:why["bad|"+nrm(x)]||""})});
d.onclick=null;d.close();save();draw()};
d.showModal()}
var _ce60=cardEdit;cardEdit=function(n,c){if(c=="cp")return compDlg(n);_ce60(n,c)};

/* ===== Sauvegarde, restauration, retour arrière ===== */
var BK_LAST="potager_lastbackup",BK_UNDO="potager_undo",BKM="",BKFAIL=0;

function bkGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function bkSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function bkDel(k){try{localStorage.removeItem(k)}catch(e){}}
function bkFr(s){return new Date(s).toLocaleDateString("fr-FR")}
function bkDays(s){return Math.floor((Date.now()-new Date(s).getTime())/864e5)}
function bkRender(){var el=document.getElementById("bkc");if(!el)return;var last=bkGet(BK_LAST),u=null,st,warn=0;
try{u=JSON.parse(bkGet(BK_UNDO)||"null")}catch(e){}
if(!last){st="Dernière sauvegarde : aucune. Pensez à en faire une.";warn=1}
else{var n=bkDays(last);st="Dernière sauvegarde : "+(n<1?"aujourd’hui":"le "+bkFr(last)+" (il y a "+n+" jour"+(n>1?"s":"")+")");if(n>30){st+=". Pensez à en refaire une.";warn=1}}
el.innerHTML='<h3>Sauvegarde de vos données</h3><p class="mut">Vos données sont gardées uniquement dans ce navigateur. Sauvegardez avant de changer d’appareil, de vider le navigateur ou d’importer un fichier.</p><div class="row" style="justify-content:flex-start"><button type="button" class="pri" data-bk="save">Sauvegarder</button><button type="button" data-bk="restore">Restaurer</button>'+(u&&u.s?'<button type="button" data-bk="undo">Revenir en arrière ('+esc(u.why)+' du '+bkFr(u.t)+')</button>':"")+'</div><p class="mut"'+(warn?' style="color:var(--tom);font-weight:600"':"")+">"+esc(st)+"</p>"+(BKM?'<p style="font-weight:600">'+esc(BKM)+"</p>":"")}
function snap(why){bkDel(BK_UNDO);try{return bkSet(BK_UNDO,JSON.stringify({t:new Date().toISOString(),why:why,s:JSON.stringify(S),bg:bkGet("potager_bgimg")||""}))}catch(e){return false}}
async function bkSave(){var now=new Date(),name="potager-sauvegarde-"+iso(now)+".json",o={app:"potager",version:1,date:now.toISOString(),data:S,bgimg:bkGet("potager_bgimg")||""};
try{await xsave(name,JSON.stringify(o),"application/json");bkSet(BK_LAST,now.toISOString());BKM="Fichier « "+name+" » créé. Gardez-le en lieu sûr."}catch(e){BKM=e&&e.code=="declined"?"Sauvegarde annulée.":"La sauvegarde n’a pas pu être créée."}bkRender()}
function bkApply(s,bg){if(!bkSet("potager",s))return false;if(bg)bkSet("potager_bgimg",bg);else bkDel("potager_bgimg");return true}
function bkConfirm(data,bg,date,fname){var d=document.getElementById("dlg"),n=function(a){return Array.isArray(a)?a.length:0};
d.innerHTML='<h3>Restaurer cette sauvegarde ?</h3><p class="mut">Fichier : '+esc(fname)+(date?" · faite le "+bkFr(date):"")+'</p><div class="card" style="margin:8px 0">'+n(data.semis)+" semis · "+n(data.plants)+" plantations · "+n(data.parcelles)+" parcelles · "+n(data.recoltes)+" récoltes · "+Object.keys(data.fiches||{}).length+' fiches modifiées</div><p id="bkq">Cette sauvegarde va <b>remplacer</b> toutes les données actuelles de ce navigateur. Une copie des données actuelles est gardée : le bouton « Revenir en arrière » permet de les retrouver.</p><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="del" data-bq="ok">Remplacer mes données</button></div>';
d.onclick=function(e){var b=e.target.closest("[data-bq]");if(!b)return;
if(!d.dataset.force&&!snap("restauration")){d.dataset.force=1;d.querySelector("#bkq").innerHTML="⚠️ La copie de sécurité n’a pas pu être créée (espace plein). Si vous continuez, vos données actuelles ne pourront pas être retrouvées. Faites d’abord une sauvegarde si ce n’est pas fait.";b.textContent="Remplacer quand même";return}
if(!bkApply(JSON.stringify(data),bg)){d.onclick=null;d.close();BKM="Restauration impossible : espace de stockage insuffisant. Vos données actuelles n’ont pas été modifiées.";bkRender();return}
d.onclick=null;delete d.dataset.force;d.close();location.reload()};
delete d.dataset.force;d.showModal()}
function bkUndo(){var u=null;try{u=JSON.parse(bkGet(BK_UNDO)||"null")}catch(e){}if(!u||!u.s)return;var d=document.getElementById("dlg");
d.innerHTML='<h3>Revenir en arrière ?</h3><p>Vos données reviendront à l’état d’avant « '+esc(u.why)+' » ('+bkFr(u.t)+"). Ce qui a été modifié depuis sera perdu.</p><div class=\"row\"><button type=\"button\" class=\"ghost\" onclick=\"dlg.close()\">Annuler</button><button type=\"button\" class=\"del\" data-bu=\"ok\">Revenir en arrière</button></div>";
d.onclick=function(e){if(!e.target.closest("[data-bu]"))return;d.onclick=null;d.close();if(!bkApply(u.s,u.bg)){BKM="Retour en arrière impossible : espace de stockage insuffisant.";bkRender();return}bkDel(BK_UNDO);location.reload()};d.showModal()}
function bkBanner(on){var b=document.getElementById("bkw");if(!on){if(b)b.remove();return}if(b)return;b=document.createElement("div");b.id="bkw";b.style.cssText="position:fixed;top:0;left:0;right:0;z-index:50;background:#B3341F;color:#fff;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;font-size:.9rem;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center";b.innerHTML='Vos dernières modifications n’ont pas pu être enregistrées (espace plein ?). <button type="button" data-bk="save" style="background:#fff;color:#B3341F;border:0;border-radius:8px;padding:6px 10px;font-weight:700">Sauvegarder maintenant</button>';document.body.appendChild(b)}
save=function(){try{localStorage.setItem("potager",JSON.stringify(S));if(BKFAIL){BKFAIL=0;bkBanner(0)}}catch(e){if(!BKFAIL){BKFAIL=1;bkBanner(1)}}};
var _ri80=runImp;runImp=function(P,mode){if(mode!="preview")snap("import Excel");return _ri80(P,mode)};
document.addEventListener("click",function(e){var b=e.target.closest("[data-bk]");if(!b)return;var a=b.dataset.bk;BKM="";if(a=="save")bkSave();else if(a=="restore")document.getElementById("bkf").click();else if(a=="undo")bkUndo()});
document.addEventListener("change",async function(e){if(e.target.id!="bkf")return;var f=e.target.files[0];if(!f)return;var o=null,txt="";try{txt=await f.text();o=JSON.parse(txt)}catch(x){}e.target.value="";
var data=o&&o.app=="potager"?o.data:o;if(!data||!Array.isArray(data.semis)){BKM="Ce fichier n’est pas une sauvegarde du potager.";bkRender();return}
bkConfirm(data,o.app=="potager"?(o.bgimg||""):"",o.app=="potager"?o.date:"",f.name)});
var _dbk80=draw;draw=function(){_dbk80();bkRender()};

/* ===== Photos allégées à l'import + fiche imprimable (PDF) ===== */
var WEBP=(function(){try{var c=document.createElement("canvas");c.width=c.height=1;return c.toDataURL("image/webp").indexOf("data:image/webp")==0}catch(e){return false}})();
function fmtO(b){return b>=1048576?(b/1048576).toFixed(1).replace(".",",")+" Mo":Math.max(1,Math.round(b/1024))+" Ko"}
function toast(t){var e=document.getElementById("tst");if(!e){e=document.createElement("div");e.id="tst";e.setAttribute("role","status");e.setAttribute("aria-live","polite");e.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom,0px));background:#1E2A21;color:#fff;padding:10px 16px;border-radius:12px;font-size:.9rem;z-index:60;max-width:90%;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.25)";document.body.appendChild(e)}e.textContent=t;e.style.display="block";clearTimeout(e._t);e._t=setTimeout(function(){e.style.display="none"},5000)}
function packImg(file,max,kb,cb,fail){var url=URL.createObjectURL(file),im=new Image();
im.onload=function(){URL.revokeObjectURL(url);var W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,sc=Math.min(1,max/Math.max(W,H)),type=WEBP?"image/webp":"image/jpeg",lim=Math.round(kb*1024*4/3),out="",c=null,q;
for(var pass=0;pass<4;pass++){c=document.createElement("canvas");c.width=Math.max(1,Math.round(W*sc));c.height=Math.max(1,Math.round(H*sc));var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
q=.85;do{out=c.toDataURL(type,q);q-=.07}while(out.length>lim&&q>.5);if(out.length<=lim)break;sc*=.82}
cb(out,{from:file.size,to:Math.round(out.length*3/4),w:c.width,h:c.height})};
im.onerror=function(){URL.revokeObjectURL(url);if(fail)fail()};im.src=url}
pf.onchange=function(){var f=pf.files[0];if(!f)return;var bg=pt=="bg",n=phN;pf.value="";
packImg(f,bg?1280:720,bg?180:70,function(d,i){var msg="Photo optimisée : "+fmtO(i.from)+" → "+fmtO(i.to)+" ("+i.w+"×"+i.h+" px).";
if(bg){try{localStorage.setItem("potager_bgimg",d);S.theme=S.theme||{};S.theme.img=1;save();applyTheme();toast(msg)}catch(e){toast("Image trop lourde pour être enregistrée.")}}
else{var k=FK(n);S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=getF(n).n;o.photo=d;save();draw();toast(msg)}},
function(){toast("Ce format d’image n’est pas pris en charge (essayez JPEG, PNG ou WebP).")})};

function usageLine(){var tot=0,ph=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);tot+=k.length+(localStorage.getItem(k)||"").length}}catch(e){}
Object.keys(S.fiches||{}).forEach(function(k){ph+=((S.fiches[k]||{}).photo||"").length});ph+=(bkGet("potager_bgimg")||"").length;
return'<p class="mut">Espace utilisé dans ce navigateur : environ '+esc(fmtO(tot))+" sur 5 Mo (dont photos et fond : "+esc(fmtO(ph))+"). Les nouvelles photos sont réduites automatiquement à l’import.</p>"}
var _bkr84=bkRender;bkRender=function(){_bkr84();var el=document.getElementById("bkc");if(el)el.insertAdjacentHTML("beforeend",usageLine())};
/* --- fiche imprimable --- */

function prHTML(n){var G=ctxBuild(allPlants()),c=xctx(n,G),f=c.f,V={},grp={};
XC.forEach(function(g){grp[g[0]]=g[2].map(function(d){var v=d[2](c);v=v==null?"":String(v).trim();V[d[0]]=v;return[d[0],v]})});
function kv(rows){rows=rows.filter(function(r){return r[1]});return rows.length?'<div class="kv">'+rows.map(function(r){return"<div><small>"+esc(r[0])+"</small>"+esc(r[1])+"</div>"}).join("")+"</div>":""}
var MS=["Germer en serre","Germer en pleine terre","Repiquer","Récolter","Égrenage","Floraison"],known={"Identité":1,"Compagnonnage":1,"Textes de la fiche":1,"Calendrier de culture":1,"Milieu et culture":1,"Rôles et usages":1};
var bits=[];if(V["Famille"])bits.push("Famille : "+V["Famille"]);if(V["Catégories"])bits.push(V["Catégories"]);if(V["Variété de"])bits.unshift("Variété de "+V["Variété de"]);
var h='<div class="h"><div class="ph">'+(f.photo?'<img src="'+f.photo+'" alt="" loading="lazy" decoding="async">':esc(fem(n)))+'</div><div><h1>'+esc(ftl(f))+"</h1>"+((V["Nom latin"]||V["Nom anglais"])?'<div class="lat">'+esc([V["Nom latin"],V["Nom anglais"]].filter(Boolean).join(" · "))+"</div>":"")+(bits.length?'<div class="meta">'+esc(bits.join(" · "))+"</div>":"")+"</div></div>";
if(V["Description"])h+='<p class="txt">'+esc(V["Description"])+"</p>";
var mil=kv((grp["Milieu et culture"]||[]).concat(grp["Rôles et usages"]||[]));if(mil)h+="<h2>Milieu et usages</h2>"+mil;
var rows=[["gs","S"],["gt","T"],["tr","P"],["rc","R"],["eg","E"],["fl","F"]].filter(function(r){return(f[r[0]]||[]).length});
var ex=kv((grp["Calendrier de culture"]||[]).filter(function(r){return MS.indexOf(r[0])<0}));
if(rows.length||ex){h+="<h2>Calendrier de culture</h2>";if(rows.length)h+='<table class="cal"><tr><th></th>'+M.map(function(m){return"<th>"+esc(m)+"</th>"}).join("")+"</tr>"+rows.map(function(r){var cl=CL[r[1]];return'<tr><td class="l">'+esc(cl[0])+"</td>"+M.map(function(m,i){var on=(f[r[0]]||[]).indexOf(i+1)>-1;return'<td class="'+(on?"on":"")+'"'+(on?' style="background:#'+cl[1].slice(2)+'"':"")+">&nbsp;</td>"}).join("")+"</tr>"}).join("")+"</table>";
var pre=[["gst","Germer en serre"],["gtt","Germer en pleine terre"],["trt","Repiquer"],["rct","Récolter"]].filter(function(p){return f[p[0]]});if(pre.length)h+='<div style="margin-top:6px">'+pre.map(function(p){return'<div class="sec"><b>'+esc(p[1])+'</b><p class="txt">'+esc(f[p[0]])+"</p></div>"}).join("")+"</div>";h+=ex}
var good=[],bad=[];if(c.e){good=c.e.g||[];bad=c.e.b||[]}
if(typeof myPairs=="function"){good=uniqN(myPairs(n,"good").map(function(p){return pairOther(p,n)}).concat(good));bad=uniqN(myPairs(n,"bad").map(function(p){return pairOther(p,n)}).concat(bad))}
if(good.length||bad.length)h+='<h2>Compagnonnage</h2><div class="two"><div class="sec"><b>Bons compagnons</b>'+esc(good.join(", ")||"—")+'</div><div class="sec"><b>À éviter à proximité</b>'+esc(bad.join(", ")||"—")+"</div></div>";
Object.keys(grp).forEach(function(k){if(!known[k]){var x=kv(grp[k]);if(x)h+="<h2>"+esc(k)+"</h2>"+x}});
var tx=(grp["Textes de la fiche"]||[]).filter(function(r){return r[1]&&r[0]!="Description"});
if(tx.length)h+="<h2>Fiche détaillée</h2>"+tx.map(function(r){return'<div class="sec"><b>'+esc(r[0])+'</b><p class="txt">'+esc(r[1])+"</p></div>"}).join("");
return h+'<div class="ft">'+esc(S.title||"Mon potager")+" · fiche imprimée le "+new Date().toLocaleDateString("fr-FR")+" · Informations à vérifier avant usage, surtout pour les usages médicinaux.</div>"}
function prFiche(n){var box=document.getElementById("prt");if(!box){box=document.createElement("div");box.id="prt";document.body.appendChild(box)}
try{box.innerHTML=prHTML(n)}catch(e){toast("La fiche n’a pas pu être préparée.");return}
var fired=0,t=document.title,de=document.documentElement;window.addEventListener("beforeprint",function(){fired=1},{once:true});
var done=function(){de.classList.remove("printing");document.title=t;box.innerHTML=""};window.addEventListener("afterprint",done,{once:true});
de.classList.add("printing");document.title="Fiche - "+n;try{window.print()}catch(e){}
setTimeout(function(){document.title=t;if(!fired){done();toast("L’impression n’est pas disponible dans cet affichage. Ouvrez le fichier potager.html directement dans votre navigateur.")}},1500)}
var _fi84=fiche;fiche=function(n){var h=_fi84(n);return h.replace('<div class="phw">','<div class="phw" style="margin-bottom:0"><button type="button" data-pr="'+esc(n)+'">🖨️ Imprimer la fiche (PDF)</button></div><div class="phw">')};
document.addEventListener("click",function(e){var b=e.target.closest("[data-pr]");if(b){prFiche(b.dataset.pr);return}
var im=e.target.closest(".phw img");if(im&&!im.closest("[data-gv]")){var d=document.getElementById("dlg");d.innerHTML='<img src="'+im.src+'" alt="" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:12px;display:block"><div class="row"><button type="button" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}});

/* ===== Application installable et utilisable hors connexion ===== */
var PWA={ev:null,ready:false},PWSEC=location.protocol=="https:"||location.hostname=="localhost"||location.hostname=="127.0.0.1";
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();PWA.ev=e;pwaRender()});
window.addEventListener("appinstalled",function(){PWA.ev=null;pwaRender()});
function pwaStandalone(){return(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true}
function pwaRender(){var host=document.getElementById("bk");if(!host)return;var el=document.getElementById("pwac");if(!el){el=document.createElement("div");el.id="pwac";host.appendChild(el)}
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1),st,inst="";
if(!PWSEC)st="Le site est ouvert depuis un fichier : pour l’installer et l’utiliser sans réseau, il doit être hébergé en HTTPS (voir le guide fourni avec les fichiers).";
else if(PWA.ready)st="✅ Prêt hors connexion : le site s’ouvre et fonctionne sans réseau. Les mises à jour arrivent toutes seules quand il y a du réseau (au lancement suivant).";
else st="Préparation du mode hors connexion… ouvrez le site une fois avec du réseau et laissez-le se charger.";
if(PWSEC){if(pwaStandalone())inst='<p class="mut">Vous utilisez l’application installée.</p>';else if(PWA.ev)inst='<div class="row" style="justify-content:flex-start"><button type="button" class="pri" data-pw="install">Installer l’application</button></div>';else inst='<p class="mut">'+(ios?"Pour l’installer : touchez le bouton Partager de Safari, puis « Sur l’écran d’accueil ».":"Pour l’installer : menu du navigateur, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».")+"</p>"}
el.innerHTML='<h3 style="margin-top:18px">Application et mode hors connexion</h3><p class="mut">'+esc(st)+"</p>"+inst}
document.addEventListener("click",function(e){var b=e.target.closest("[data-pw]");if(!b||b.dataset.pw!="install"||!PWA.ev)return;var ev=PWA.ev;PWA.ev=null;ev.prompt();if(ev.userChoice)ev.userChoice.then(function(){pwaRender()});pwaRender()});
function netPill(){var e=document.getElementById("offp"),off=navigator.onLine===false;if(off&&!e){e=document.createElement("div");e.id="offp";e.textContent="Hors connexion";e.style.cssText="position:fixed;left:10px;bottom:calc(70px + env(safe-area-inset-bottom,0px));background:#1E2A21;color:#fff;font-size:.75rem;padding:4px 10px;border-radius:999px;z-index:40;opacity:.92";document.body.appendChild(e)}else if(!off&&e)e.remove()}
window.addEventListener("online",netPill);window.addEventListener("offline",netPill);netPill();
function onLoaded(f){document.readyState=="complete"?f():window.addEventListener("load",f)}
if(PWSEC&&"serviceWorker"in navigator){onLoaded(function(){navigator.serviceWorker.register("sw.js").catch(function(){});navigator.serviceWorker.ready.then(function(){return caches.keys()}).then(function(k){PWA.ready=k.length>0;pwaRender()}).catch(function(){})})}
if(PWSEC&&navigator.storage&&navigator.storage.persist){onLoaded(function(){navigator.storage.persist().catch(function(){})})}
var _dpw85=draw;draw=function(){_dpw85();pwaRender()};


/* ############################################################
   INFOGRAPHIES, PLAN DU JARDIN, ROTATION, STOCK DE GRAINES
   ############################################################ */
/* ===== Infographies : roue de l'année + carte d'identité de la plante ===== */
var IXS={ink:"var(--ink)",mute:"var(--mute)",line:"var(--line)",card:"var(--card)",leaf:"var(--leaf)",leaf2:"var(--leaf2)",tom:"var(--tom)",soil:"#8B6B4A"},
IXP={ink:"#1E2A21",mute:"#5C6759",line:"#DFD8C6",card:"#FFFFFF",leaf:"#2B6A47",leaf2:"#E0EAD8",tom:"#B5452C",soil:"#8B6B4A"},
IXA={S:["Germer en serre","#5B9BC4","gs","🌱"],T:["Germer en pleine terre","#5AA469","gt","🌱"],P:["Repiquer","#E0B13A","tr","🪴"],R:["Récolter","#D2573F","rc","🧺"],E:["Égrenage","#8E6BB8","eg","🌾"],F:["Floraison","#E58FA6","fl","🌸"]},
IXC={blanc:"#F5F5F0",creme:"#F3E7C0",jaune:"#F2C230",orange:"#EE8A2E",rouge:"#D2402F",rose:"#EE8FB0",fuchsia:"#D4308F",violet:"#8E5BB5",mauve:"#B48BD0",lavande:"#B3A4E0",pourpre:"#8E2F6B",bleu:"#4A7FD0",vert:"#7FB96E",brun:"#8B6B4A",marron:"#7A4B2A",noir:"#2A2A2A"},IXN=0;

function ixml(i){return M[i].replace(".","")}
function ixpol(cx,cy,r,a){var t=a*Math.PI/180;return[+(cx+r*Math.sin(t)).toFixed(2),+(cy-r*Math.cos(t)).toFixed(2)]}
function ixarc(cx,cy,r,a0,a1){var p=ixpol(cx,cy,r,a0),q=ixpol(cx,cy,r,a1);return"M"+p[0]+" "+p[1]+" A"+r+" "+r+" 0 "+(a1-a0>180?1:0)+" 1 "+q[0]+" "+q[1]}
function ixwedge(cx,cy,r1,r2,a0,a1){var p=ixpol(cx,cy,r2,a0),q=ixpol(cx,cy,r2,a1),s=ixpol(cx,cy,r1,a1),t=ixpol(cx,cy,r1,a0);return"M"+p[0]+" "+p[1]+" A"+r2+" "+r2+" 0 0 1 "+q[0]+" "+q[1]+" L"+s[0]+" "+s[1]+" A"+r1+" "+r1+" 0 0 0 "+t[0]+" "+t[1]+" Z"}
function ixnum(x){return(Math.round(x*100)/100).toString().replace(".",",")}
/* roue : rings = [{col, on:[12 booléens]} ou {col, v:[12 intensités 0..1]}] */
function ixWheel(rings,P,o){o=o||{};var cx=150,cy=150,R0=122,Rin=58,n=Math.max(rings.length,1),gap=4,t=Math.min(22,(R0-Rin)/n-gap),d=new Date(),mi=d.getMonth(),dim=new Date(d.getFullYear(),mi+1,0).getDate(),an=(mi+(d.getDate()-1)/dim)*30,
s='<svg viewBox="-16 0 332 300" width="100%" style="max-width:340px;display:block;margin:0 auto" role="img" aria-label="'+esc(o.alt||"Roue de l’année")+'">';
s+='<path d="'+ixwedge(cx,cy,Rin-8,R0+12,mi*30,mi*30+30)+'" fill="'+P.leaf2+'" opacity=".75"/>';
for(var i=0;i<12;i++){var a=ixpol(cx,cy,Rin-8,i*30),b=ixpol(cx,cy,R0+12,i*30);s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+P.line+'" stroke-width=".7" opacity=".8"/>'}
rings.forEach(function(rg,k){var r=R0-k*(t+gap)-t/2;s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+P.line+'" stroke-width="'+t+'" opacity=".45"/>';
if(rg.v){for(var m=0;m<12;m++){var v=rg.v[m];if(!(v>0))continue;s+='<path d="'+ixarc(cx,cy,r,m*30+1.2,m*30+28.8)+'" fill="none" stroke="'+rg.col+'" stroke-width="'+t+'" opacity="'+(.3+.7*v).toFixed(2)+'"/>'}return}
var on=rg.on;if(on.every(Boolean)){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+rg.col+'" stroke-width="'+t+'"/>';return}
var cap=(t/2)/r*180/Math.PI*.92+.6;for(var m2=0;m2<12;m2++){if(!on[m2]||on[(m2+11)%12])continue;var L=0;while(on[(m2+L)%12]&&L<12)L++;var a0=m2*30+cap,a1=(m2+L)*30-cap;if(a1<=a0){a0=m2*30+15-1;a1=m2*30+15+1}s+='<path d="'+ixarc(cx,cy,r,a0,a1)+'" fill="none" stroke="'+rg.col+'" stroke-width="'+t+'" stroke-linecap="round"/>'}});
for(var j=0;j<12;j++){var p=ixpol(cx,cy,R0+23,j*30+15);s+='<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" dy=".35em" style="font-size:10px;fill:'+(j==mi?P.leaf:P.mute)+';font-weight:'+(j==mi?800:400)+'">'+esc(ixml(j))+"</text>"}
var q1=ixpol(cx,cy,Rin-14,an),q2=ixpol(cx,cy,R0+8,an);s+='<line x1="'+q1[0]+'" y1="'+q1[1]+'" x2="'+q2[0]+'" y2="'+q2[1]+'" stroke="'+P.tom+'" stroke-width="2.6" stroke-linecap="round"/><circle cx="'+q2[0]+'" cy="'+q2[1]+'" r="4.3" fill="'+P.tom+'" stroke="'+P.card+'" stroke-width="1.5"/>';
s+='<text x="'+cx+'" y="'+(cy-4)+'" text-anchor="middle" style="font-size:17px;font-weight:800;fill:'+P.ink+'">'+esc(o.c1||"")+'</text><text x="'+cx+'" y="'+(cy+15)+'" text-anchor="middle" style="font-size:11px;fill:'+P.mute+'">'+esc(o.c2||"")+"</text>";
if(o.hit)for(var h=0;h<12;h++)s+='<path data-wm="'+(h+1)+'" d="'+ixwedge(cx,cy,Rin-8,R0+30,h*30,h*30+30)+'" fill="rgba(0,0,0,0)" style="cursor:pointer"><title>'+esc(ixml(h))+"</title></path>";
return s+"</svg>"}
function ixSwatch(f){var a=(f.fc||[]).filter(Boolean);if(!a.length)return"";return'<div style="text-align:center;margin-top:6px"><span class="mut" style="font-size:.8rem">Fleurs : </span>'+a.map(function(x){var h=fcHex(x);return'<span class="ixs"><i style="background:'+h+'"></i>'+esc(x)+"</span>"}).join("")+"</div>"}
function ixPlantWheel(f,P){var rings=[],leg=[],mo=new Date().getMonth()+1,nw=[];["S","T","P","R","E","F"].forEach(function(k){var a=IXA[k],m=(f[a[2]]||[]).filter(function(x){return x>=1&&x<=12});if(!m.length)return;var on=[];for(var i=0;i<12;i++)on.push(m.indexOf(i+1)>-1);rings.push({col:a[1],on:on});leg.push('<span><i style="background:'+a[1]+'"></i>'+esc(a[0])+" · "+esc(mt(m))+"</span>");if(m.indexOf(mo)>-1&&nw.indexOf(a[3])<0)nw.push(a[3])});
if(!rings.length)return"";return ixWheel(rings,P,{c1:M[mo-1],c2:nw.join(" ")||"repos",alt:"Roue de l’année : "+f.n})+'<div class="lgd" style="justify-content:center">'+leg.join("")+"</div>"+ixSwatch(f)}
/* silhouette à l'échelle + racines */
function ixSil(f,P){var H=parseFloat(f.h)||0,W=parseFloat(f.w)||0,RD=parseFloat(f.rd)||0,RW=parseFloat(f.rw)||0;if(!H&&!W&&!RD&&!RW)return"";
var h=H||W||.3,w=W||H*.6||.3,fo=(f.fo||[]).join(" ").toLowerCase(),cb=/arbre/.test(fo)?.3:/arbuste/.test(fo)?.12:0,Hs=Math.max(h,1.7),sc=Math.min(150/Hs,100/Math.max(w,.05)),hp=h*sc,wp=Math.max(6,w*sc),pp=1.7*sc,gy=28+Math.max(hp,pp),px=162,pe=50,
rdp=RD?Math.min(RD*sc,62):(RW?Math.min(RW*sc*.5,50):0),rx=Math.min(RW?RW*sc/2:wp/2,112),S2='<svg viewBox="0 0 260 '+Math.round(gy+rdp+34)+'" width="100%" style="max-width:310px;display:block;margin:0 auto" role="img" aria-label="Taille adulte à l’échelle">';
if(rdp){var RC=rootMain(f)=="Aquatique"?"#5B9BC4":P.soil;S2+='<rect x="8" y="'+gy+'" width="244" height="'+(rdp+8)+'" fill="'+RC+'" opacity=".12"/><path d="M'+(px-rx)+" "+gy+" A"+rx+" "+rdp+" 0 0 0 "+(px+rx)+" "+gy+' Z" fill="'+RC+'" opacity=".32" stroke="'+RC+'" stroke-width="1.2"/>';
var RO=rootSil(f,px-rx,gy,2*rx,rdp,P);if(RO)S2+=RO;else{[-62,-34,-10,14,40,64].forEach(function(a){var t=a*Math.PI/180,ex=px+rx*Math.sin(t)*.92,ey=gy+rdp*Math.cos(t)*.92;S2+='<path d="M'+px+" "+gy+" Q"+((px+ex)/2+(a<0?-4:4))+" "+(gy+ey*.0+(ey-gy)*.35)+" "+ex+" "+ey+'" fill="none" stroke="'+P.soil+'" stroke-width="1.1" opacity=".85"/>'})}}
S2+='<line x1="8" y1="'+gy+'" x2="252" y2="'+gy+'" stroke="'+P.mute+'" stroke-width="2" stroke-linecap="round"/>';
var PO=silPort(f,px,gy,wp,hp,P);if(PO)S2+=PO;else{if(cb)S2+='<line x1="'+px+'" y1="'+gy+'" x2="'+px+'" y2="'+(gy-hp*cb*1.05)+'" stroke="#7A5A3C" stroke-width="'+Math.max(2.5,wp*.05)+'" stroke-linecap="round"/>';
var ey2=hp*(1-cb)/2,cy2=gy-hp*(1+cb)/2;S2+='<ellipse cx="'+px+'" cy="'+cy2+'" rx="'+wp/2+'" ry="'+Math.max(3,ey2)+'" fill="'+P.leaf+'" opacity=".88"/><ellipse cx="'+(px-wp*.12)+'" cy="'+(cy2-ey2*.25)+'" rx="'+wp*.27+'" ry="'+Math.max(2,ey2*.36)+'" fill="'+P.leaf2+'" opacity=".4"/>';}
var hr=pp*.07,hy=gy-pp+hr;S2+='<g fill="'+P.mute+'" opacity=".6"><circle cx="'+pe+'" cy="'+hy+'" r="'+hr+'"/><rect x="'+(pe-pp*.1)+'" y="'+(hy+hr+pp*.012)+'" width="'+pp*.2+'" height="'+pp*.37+'" rx="'+pp*.05+'"/><rect x="'+(pe-pp*.085)+'" y="'+(gy-pp*.47)+'" width="'+pp*.07+'" height="'+pp*.47+'" rx="'+pp*.02+'"/><rect x="'+(pe+pp*.015)+'" y="'+(gy-pp*.47)+'" width="'+pp*.07+'" height="'+pp*.47+'" rx="'+pp*.02+'"/></g><text x="'+pe+'" y="'+(gy-pp-5)+'" text-anchor="middle" style="font-size:9px;fill:'+P.mute+'">1,70 m</text>';
if(hp>8){var dx=Math.min(px+wp/2+12,226),tk='stroke="'+P.mute+'" stroke-width="1"';S2+='<line x1="'+dx+'" y1="'+gy+'" x2="'+dx+'" y2="'+(gy-hp)+'" '+tk+'/><line x1="'+(dx-3)+'" y1="'+gy+'" x2="'+(dx+3)+'" y2="'+gy+'" '+tk+'/><line x1="'+(dx-3)+'" y1="'+(gy-hp)+'" x2="'+(dx+3)+'" y2="'+(gy-hp)+'" '+tk+'/><text x="'+(dx+5)+'" y="'+(gy-hp/2+3)+'" style="font-size:9.5px;font-weight:700;fill:'+P.ink+'">'+ixnum(h)+" m</text>"}
if(wp>14){var wy=gy-hp-9,tw='stroke="'+P.mute+'" stroke-width="1"';S2+='<line x1="'+(px-wp/2)+'" y1="'+wy+'" x2="'+(px+wp/2)+'" y2="'+wy+'" '+tw+'/><line x1="'+(px-wp/2)+'" y1="'+(wy-3)+'" x2="'+(px-wp/2)+'" y2="'+(wy+3)+'" '+tw+'/><line x1="'+(px+wp/2)+'" y1="'+(wy-3)+'" x2="'+(px+wp/2)+'" y2="'+(wy+3)+'" '+tw+'/><text x="'+px+'" y="'+(wy-5)+'" text-anchor="middle" style="font-size:9.5px;font-weight:700;fill:'+P.ink+'">↔ '+ixnum(w)+" m</text>"}
if(RD||RW)S2+='<text x="'+px+'" y="'+(gy+rdp+20)+'" text-anchor="middle" style="font-size:9.5px;fill:'+P.mute+'">racines'+(RD?" ↓ "+ixnum(RD)+" m":"")+(RW?" · ↔ "+ixnum(RW)+" m":"")+"</text>";
return S2+"</svg>"+(H||W?"":'<div class="mut" style="font-size:.8rem">Taille de la plante non renseignée.</div>')}
function ixSun(f,P){var s=f.sun||[],e=f.eau||[],h="";
if(s.some(Boolean)){var Y="#E8B422",ic=[function(){var r="";for(var i=0;i<8;i++){var a=ixpol(27,27,13.5,i*45),b=ixpol(27,27,18,i*45);r+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+Y+'" stroke-width="2.2" stroke-linecap="round"/>'}return r+'<circle cx="27" cy="27" r="9.5" fill="'+Y+'"/>'},
function(){return'<path d="M27 17.5 A9.5 9.5 0 0 0 27 36.5 Z" fill="'+Y+'"/><path d="M27 17.5 A9.5 9.5 0 0 1 27 36.5 Z" fill="'+P.mute+'" opacity=".55"/>'},function(){return'<circle cx="27" cy="27" r="9.5" fill="'+P.mute+'" opacity=".6"/>'},function(){var r="";for(var i=0;i<4;i++){var a=ixpol(27,27,13.5,i*90+45),b=ixpol(27,27,18,i*90+45);r+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+Y+'" stroke-width="2.2" stroke-linecap="round"/>'}return r+'<circle cx="27" cy="27" r="9.5" fill="'+Y+'"/><ellipse cx="32" cy="31" rx="9" ry="5.5" fill="'+P.mute+'" opacity=".7"/>'},function(){return'<circle cx="27" cy="27" r="9.5" fill="'+P.ink+'" opacity=".75"/><circle cx="27" cy="27" r="15" fill="none" stroke="'+P.mute+'" stroke-width="1.6" stroke-dasharray="3 3"/>'}],nm=SUNN;
h+='<div class="ixr">'+SUNO.map(function(i){var x=nm[i];return'<div class="ixi" style="opacity:'+(s[i]?1:.25)+'" title="'+SUNH[i]+'"><svg viewBox="0 0 54 54" width="46" height="46">'+ic[i]()+"</svg><span>"+x+"</span></div>"}).join("")+"</div>"}
if(e.some(Boolean)){var nm2=["Peu d’eau","Moyen","Beaucoup"],sz=[.72,.95,1.2];h+='<div class="ixr">'+nm2.map(function(x,i){return'<div class="ixi" style="opacity:'+(e[i]?1:.25)+'"><svg viewBox="0 0 54 50" width="46" height="42"><g transform="translate(27 26) scale('+sz[i]+') translate(-12 -13)"><path d="M12 1 C12 1 3 12 3 17.5 a9 9 0 0 0 18 0 C21 12 12 1 12 1 Z" fill="#4A9BD6"/></g></svg><span>'+x+"</span></div>"}).join("")+"</div>"}
return h}
function ixSoil(f,P){var s=f.sol||[],ph=f.ph,h="";if(s.some(Boolean))h+=["Léger","Moyen","Lourd","Aquatique"].map(function(x,i){return'<span class="ixc '+(s[i]?"on":"off")+'">'+x+"</span>"}).join("");
if(ph&&ph.length==2&&ph[0]!=null&&ph[1]!=null){var id="phg"+(IXN++),X=function(v){return 10+Math.max(0,Math.min(5,v-4))/5*200},a=X(+ph[0]),b=X(+ph[1]);
h+='<svg viewBox="0 0 220 48" width="100%" style="margin-top:8px" role="img" aria-label="pH"><defs><linearGradient id="'+id+'"><stop offset="0" stop-color="#E4572E"/><stop offset=".2" stop-color="#F0A030"/><stop offset=".4" stop-color="#E8D44D"/><stop offset=".6" stop-color="#6CBF6C"/><stop offset=".8" stop-color="#4A9BD6"/><stop offset="1" stop-color="#5B6FD6"/></linearGradient></defs><rect x="10" y="12" width="200" height="12" rx="6" fill="url(#'+id+')"/><rect x="'+(a-4)+'" y="7" width="'+Math.max(12,b-a+8)+'" height="22" rx="8" fill="none" stroke="'+P.ink+'" stroke-width="2.4"/>'+[4,5,6,7,8,9].map(function(v){return'<text x="'+X(v)+'" y="43" text-anchor="middle" style="font-size:9px;fill:'+P.mute+'">'+v+"</text>"}).join("")+'</svg><div class="mut" style="text-align:center;font-size:.82rem">pH '+ixnum(+ph[0])+(ph[1]!=ph[0]?" à "+ixnum(+ph[1]):"")+" · acide ← → alcalin</div>"}
return h}
function ixHardy(f){var rs=ztoks(f.z).map(zrange).filter(Boolean);if(!f.z)return"";if(!rs.length)return'<span class="ixc on">Zone '+esc(f.z)+"</span>";var c=Math.min.apply(null,rs.map(function(r){return r.ca}));
return"<div>"+zdot(f.z)+'</div><div style="margin-top:8px">❄️ Résiste jusqu’à <b>'+mn(c)+' °C</b></div><div class="mut" style="font-size:.78rem;margin-top:2px">Plus le chiffre de zone est bas, plus la plante résiste au froid.</div>'}
function ixSpace(f,P){var a=parseFloat(f.spa)||0,b=parseFloat(f.spb)||0,ra=parseFloat(f.sra)||0,rb=parseFloat(f.srb)||0,dp=a&&b?(a+b)/2:(a||b),dr=ra&&rb?(ra+rb)/2:(ra||rb);if(!dp&&!dr)return"";
var s=56/Math.max(dp||0,dr||0),dx=Math.max(24,(dp||dr)*s),dy=Math.min(60,Math.max(24,(dr||dp)*s)),x0=26,k=Math.min(4,Math.floor((170-x0)/dx)+1),y1=30,y2=y1+dy,tp=spText(f.spa,f.spb),tr=spText(f.sra,f.srb),o='<svg viewBox="0 0 200 '+Math.round(y2+34)+'" width="100%" style="max-width:300px;display:block;margin:0 auto" role="img" aria-label="Espacement entre les cultures">';
if(tp)o+='<text x="100" y="9" text-anchor="middle" style="font-size:9.5px;font-weight:700;fill:'+P.ink+'">entre plants : '+esc(tp)+'</text><line x1="'+x0+'" y1="'+(y1-13)+'" x2="'+(x0+dx)+'" y2="'+(y1-13)+'" stroke="'+P.mute+'" stroke-width="1"/><line x1="'+x0+'" y1="'+(y1-16)+'" x2="'+x0+'" y2="'+(y1-10)+'" stroke="'+P.mute+'" stroke-width="1"/><line x1="'+(x0+dx)+'" y1="'+(y1-16)+'" x2="'+(x0+dx)+'" y2="'+(y1-10)+'" stroke="'+P.mute+'" stroke-width="1"/>';
for(var r=0;r<2;r++)for(var i=0;i<k;i++)o+='<circle cx="'+(x0+i*dx)+'" cy="'+(r?y2:y1)+'" r="7.5" fill="'+P.leaf+'" opacity=".85"/>';
if(tr)o+='<line x1="'+(x0-14)+'" y1="'+y1+'" x2="'+(x0-14)+'" y2="'+y2+'" stroke="'+P.mute+'" stroke-width="1"/><line x1="'+(x0-17)+'" y1="'+y1+'" x2="'+(x0-11)+'" y2="'+y1+'" stroke="'+P.mute+'" stroke-width="1"/><line x1="'+(x0-17)+'" y1="'+y2+'" x2="'+(x0-11)+'" y2="'+y2+'" stroke="'+P.mute+'" stroke-width="1"/><text x="100" y="'+(y2+26)+'" text-anchor="middle" style="font-size:9.5px;font-weight:700;fill:'+P.ink+'">entre rangs : '+esc(tr)+"</text>";
return o+"</svg>"}
function ixUses(f){var h="";(f.co||[]).forEach(function(x){h+='<span class="ixc on">🍽️ '+esc(x)+"</span>"});if(f.me)h+='<span class="ixc on">⚕️ Médicinal</span>';(f.fn||[]).slice(0,5).forEach(function(x){h+='<span class="ixc on">'+esc(x)+"</span>"});return h}
function ixPanel(t,b){return b?'<div class="ixp"><h4>'+t+"</h4>"+b+"</div>":""}
function ixCard(n,f,P,print){var p=[ixPanel("Taille adulte, à l’échelle",ixSil(f,P)),ixPanel("Roue de l’année",ixPlantWheel(f,P)),ixPanel("Lumière et eau",ixSun(f,P)),ixPanel("Sol et pH",ixSoil(f,P)),ixPanel("Rusticité",ixHardy(f)),ixPanel("Espacement entre les cultures",ixSpace(f,P)),ixPanel("Durée de croissance",ixDur(n,f,P)),ixPanel("Usages et rôles",ixUses(f))].filter(Boolean);if(!p.length)return"";
return(print?"<h2>Carte d’identité</h2>":'<div class="sh" style="margin-top:14px"><h3>Carte d’identité</h3><span class="mut">Pour modifier, touchez les cartes en dessous</span></div>')+'<div class="idx">'+p.join("")+"</div>"}
var _fi88=fiche;fiche=function(n){var h=_fi88(n),c=ixCard(n,getF(n),IXS2,0);return c?h.replace('<div class="igs">',c+'<div class="igs">'):h};
var _pr88=prHTML;prHTML=function(n){var h=_pr88(n),c=ixCard(n,getF(n),IXP,1);if(!c)return h;var i=h.indexOf("<h2>");return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
/* roue de l'année du jardin (accueil) */
function ixHome(){var y=now.getFullYear(),L=C.filter(function(c){return!isOff(c[0],y)});if(!L.length)return"";var def=[["Semis","#5AA469",function(c){return c[2].concat(c[3])}],["Repiquage","#E0B13A",function(c){return getF(c[0]).tr||[]}],["Récolte","#D2573F",function(c){return getF(c[0]).rc||[]}],["Floraison","#E58FA6",function(c){return getF(c[0]).fl||[]}]],cnt=def.map(function(d){var a=Array(12).fill(0);L.forEach(function(c){var m=d[2](c);for(var i=0;i<12;i++)if(m.indexOf(i+1)>-1)a[i]++});return a});
var rings=def.map(function(d,i){var mx=Math.max.apply(null,cnt[i].concat([1]));return{col:d[1],v:cnt[i].map(function(x){return x/mx})}});
var wh=ixWheel(rings,IXS,{c1:M[MO-1],c2:cnt[0][MO-1]+"🌱  "+cnt[2][MO-1]+"🧺",alt:"Roue de l’année du jardin",hit:1});
return'<div class="card" style="margin-top:12px"><div class="sh"><h3>La roue de l’année</h3><span class="mut">'+L.length+" plantes</span></div>"+wh+'<div class="lgd" style="justify-content:center">'+def.map(function(d){return'<span><i style="background:'+d[1]+'"></i>'+d[0]+"</span>"}).join("")+'</div><div class="mut" style="text-align:center;margin-top:4px">Plus la couleur est intense, plus il y a de plantes concernées. Touchez un mois pour voir lesquelles.</div></div>'}
function ixMonth(m){var y=now.getFullYear(),L=C.filter(function(c){return!isOff(c[0],y)}),d=document.getElementById("dlg"),nm=new Date(2000,m-1,1).toLocaleDateString("fr-FR",{month:"long"}),
sec=[["🌱","À semer",function(c){return c[2].indexOf(m)>-1||c[3].indexOf(m)>-1}],["🪴","À repiquer",function(c){return(getF(c[0]).tr||[]).indexOf(m)>-1}],["🧺","À récolter",function(c){return(getF(c[0]).rc||[]).indexOf(m)>-1}],["🌸","En fleur",function(c){return(getF(c[0]).fl||[]).indexOf(m)>-1}]];
d.innerHTML='<h3>'+esc(nm.charAt(0).toUpperCase()+nm.slice(1))+"</h3>"+sec.map(function(s){var l=L.filter(s[2]);return'<div class="cgl">'+s[0]+" "+s[1]+" ("+l.length+')</div><div class="chips">'+(l.length?l.map(function(c){return'<button class="chip" data-wf="'+esc(c[0])+'">'+esc(c[1])+" "+esc(c[0])+"</button>"}).join(""):'<span class="mut">—</span>')+"</div>"}).join("")+'<div class="row"><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
document.addEventListener("click",function(e){var w=e.target.closest("[data-wm]");if(w){ixMonth(+w.dataset.wm);return}var f=e.target.closest("[data-wf]");if(f){document.getElementById("dlg").close();tab="fiches";fm=0;fc="";fv=f.dataset.wf;draw();window.scrollTo(0,0)}});
var _vh88=V.home;V.home=function(){var h=_vh88(),w=ixHome();return w&&h.indexOf('<div class="hg">')>-1?h.replace('<div class="hg">',w+'<div class="hg">'):h};

/* ===== Carte des amis et ennemis ===== */

function ixcut(s,n){s=String(s);return s.length>n?s.slice(0,n-1)+"…":s}
function ixFriends(n){var f=getF(n),e=entryOf(n),M2={},ord=[];
function put(name,t,mine,pid){var k=nrm(name);if(!k)return;if(M2[k]&&!mine)return;if(!M2[k])ord.push(k);M2[k]={n:name,t:t,mine:!!mine,pid:pid||null}}
myPairs(n).forEach(function(p){put(pairOther(p,n),p.t,1,p.id)});
if(e){e.g.forEach(function(x){put(x,"good")});e.b.forEach(function(x){put(x,"bad")})}
var all=ord.map(function(k){return M2[k]});return{name:f.n,g:all.filter(function(x){return x.t=="good"}),b:all.filter(function(x){return x.t=="bad"})}}
function ixPlace(list,side,P){var k=list.length,a0=side?38:322,a1=side?142:218;return list.map(function(it,i){var th=k==1?(side?90:270):a0+(a1-a0)*i/(k-1);return Object.assign({th:th,side:side},it)})}
function ixFriendMap(n,P){var F=ixFriends(n);if(!F.g.length&&!F.b.length)return"";
var cap=function(L,m){return L.length>m?{shown:L.slice(0,m-1),more:L.slice(m-1)}:{shown:L,more:[]}},nodes=[],cx=190,cy=130,R=96,GC=P.leaf,BC=P.tom;
var G=F.g,B=F.b,left,right;
if(G.length&&B.length){var cg=cap(G,8),cb=cap(B,8);left=cg.shown.map(function(x){return Object.assign({},x)});if(cg.more.length)left.push({more:cg.more,t:"good"});right=cb.shown.map(function(x){return Object.assign({},x)});if(cb.more.length)right.push({more:cb.more,t:"bad"})}
else{var L=G.length?G:B,t=G.length?"good":"bad",c=cap(L,14),all=c.shown.slice();if(c.more.length)all.push({more:c.more,t:t});var h=Math.ceil(all.length/2);left=all.slice(0,h);right=all.slice(h)}
var pl=ixPlace(left,0,P).concat(ixPlace(right,1,P)),s='<svg viewBox="-14 20 408 240" width="100%" role="img" aria-label="Carte des amis et ennemis de '+esc(F.name)+'">';
var links="",dots="";
pl.forEach(function(it){var col=it.t=="good"?GC:BC,sx=ixpol(cx,cy,38,it.th),ex=ixpol(cx,cy,R-11,it.th),p=ixpol(cx,cy,R,it.th),right2=it.side==1;
links+='<line x1="'+sx[0]+'" y1="'+sx[1]+'" x2="'+ex[0]+'" y2="'+ex[1]+'" stroke="'+col+'" stroke-width="'+(it.mine?3:2)+'" stroke-linecap="round"'+(it.t=="bad"?' stroke-dasharray="0.1 5"':"")+'/>';
var attr=it.more?'data-ff="more" data-n="'+esc(F.name)+'"':'data-ff="node" data-n="'+esc(F.name)+'" data-o="'+esc(it.n)+'"',lab=it.more?"+"+it.more.length+" autres":ixcut(it.n,13),tx=p[0]+(right2?1:-1)*(it.mine?19:15),an=right2?"start":"end";
dots+='<g '+attr+'><title>'+esc(it.more?it.more.map(function(x){return x.n}).join(", "):it.n)+'</title><circle class="ffd" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(it.more?10.5:9)+'" fill="'+(it.more?P.card:col)+'" stroke="'+col+'" stroke-width="2"/>'+(it.mine?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="13.5" fill="none" stroke="#E0A92B" stroke-width="2.2"/>':"")+
(it.more?'<text x="'+p[0]+'" y="'+(p[1]+3.4)+'" text-anchor="middle" style="font-size:9px;font-weight:800;fill:'+col+'">+'+it.more.length+"</text>":(it.t=="good"?'<path d="M'+(p[0]-4)+" "+p[1]+" l3 3.2 l5.2 -6.2"+'" fill="none" stroke="'+P.card+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M'+(p[0]-3.6)+" "+(p[1]-3.6)+" l7.2 7.2 M"+(p[0]+3.6)+" "+(p[1]-3.6)+" l-7.2 7.2"+'" fill="none" stroke="'+P.card+'" stroke-width="2" stroke-linecap="round"/>'))+
'<text x="'+tx+'" y="'+(p[1]+3.6)+'" text-anchor="'+an+'" style="font-size:12px;font-weight:'+(it.more?700:500)+';fill:'+P.ink+'">'+esc(lab)+"</text><circle cx=\""+(right2?p[0]+55:p[0]-55)+'" cy="'+p[1]+'" r="24" fill="rgba(0,0,0,0)"/></g>'});
s+=links+'<circle cx="'+cx+'" cy="'+cy+'" r="37" fill="'+P.leaf2+'" stroke="'+P.leaf+'" stroke-width="2.6"/><text x="'+cx+'" y="'+(cy+9)+'" text-anchor="middle" style="font-size:27px;fill:'+P.ink+'">'+esc(fem(F.name))+'</text>'+dots+"</svg>";
return'<div class="ffm"><div style="text-align:center;font-weight:800;font-size:1.05rem;line-height:1.25;margin:2px 0 6px;color:'+P.ink+'">'+esc(fem(F.name))+' '+esc(F.name)+'</div>'+s+'<div class="lgd" style="justify-content:center"><span><i style="background:'+GC+'"></i>Bon voisinage</span><span><i style="background:'+BC+'"></i>À éviter (pointillés)</span><span><i style="background:#E0A92B"></i>Votre association (contour doré)</span></div><div class="mut" style="text-align:center;margin-top:4px">Touchez une plante pour voir pourquoi.</div></div>'}
function ixFriendsPanel(n,P,print){var m=ixFriendMap(n,P);if(!m)return"";return'<div class="ixp wide"><h4>Amis et ennemis</h4>'+m+(print?"":'<div class="row" style="justify-content:center"><button type="button" data-ff="add" data-n="'+esc(n)+'">＋ Ajouter une association</button></div>')+"</div>"}
var _ixc89=ixCard;ixCard=function(n,f,P,print){var h=_ixc89(n,f,P,print),m=ixFriendsPanel(f.n,P,print);if(!m)return h;
if(!h)h=(print?"<h2>Carte d’identité</h2>":'<div class="sh" style="margin-top:14px"><h3>Carte d’identité</h3></div>')+'<div class="idx"></div>';
var i=h.lastIndexOf("</div>");return h.slice(0,i)+m+h.slice(i)};
var _cd89=cdetail;cdetail=function(e){var m=ixFriendMap(e.al[0],IXS);return _cd89(e)+(m?'<div class="card"><h3 style="margin-bottom:6px">Carte des amis et ennemis</h3>'+m+'<div class="row" style="justify-content:center"><button type="button" data-ff="add" data-n="'+esc(e.al[0])+'">＋ Ajouter une association</button></div></div>':"")};
function ixFriendDlg(n,o){var d=document.getElementById("dlg"),F=ixFriends(n),it=F.g.concat(F.b).filter(function(x){return nrm(x.n)==nrm(o)})[0]||{},v=verdict(n,o);
d.innerHTML='<h3>'+esc(fem(n)+" "+getF(n).n)+" + "+esc(o)+"</h3>"+vbox(v)+'<div class="row"><button type="button" data-wf="'+esc(o)+'">Fiche : '+esc(ixcut(o,24))+'</button><button type="button" data-ff="pair" data-n="'+esc(n)+'" data-o="'+esc(o)+'"'+(it.pid?' data-pid="'+it.pid+'"':"")+">"+(it.pid?"Modifier mon avis":"Donner mon avis")+'</button><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
function ixMoreDlg(n){var d=document.getElementById("dlg"),F=ixFriends(n),ch=function(L,c){return L.map(function(x){return'<button class="chip" data-ff="node" data-n="'+esc(n)+'" data-o="'+esc(x.n)+'" style="'+(x.mine?"outline:2px solid #E0A92B;":"")+(c=="bad"?"background:#F4D6CF;color:#6A1F12":"")+'">'+esc(x.n)+"</button>"}).join("")};
d.innerHTML='<h3>Amis et ennemis — '+esc(getF(n).n)+'</h3><div class="cgl">Bons compagnons ('+F.g.length+')</div><div class="chips">'+(ch(F.g,"good")||'<span class="mut">—</span>')+'</div><div class="cgl">À éviter ('+F.b.length+')</div><div class="chips">'+(ch(F.b,"bad")||'<span class="mut">—</span>')+'</div><div class="row"><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-ff]");if(!b)return;var a=b.dataset.ff;
if(a=="node")ixFriendDlg(b.dataset.n,b.dataset.o);else if(a=="more")ixMoreDlg(b.dataset.n);else if(a=="add"){pairDlg(null,b.dataset.n,"")}
else if(a=="pair"){document.getElementById("dlg").close();var p=b.dataset.pid?(S.pairs||[]).filter(function(x){return x.id==b.dataset.pid})[0]:null;pairDlg(p||null,b.dataset.n,b.dataset.o)}});

/* ===== Frise de saison : une barre par culture ===== */
var FZ=[],FZN=0,FZM="year",FZC={g:"#5B9BC4",c:"#5AA469",h:"#D2573F",p:"#E0B13A"};
function fzd(s){return Math.round(new Date(s+"T12:00:00").getTime()/864e5)}
function fzs(n){return addD(TODAY,n-fzd(TODAY))}
function fzDt(n){return new Date(fzs(n)+"T12:00:00")}
function fzf(n){return fd(fzs(n))}
function fzEnd(nom,hs){var rc=getF(nom).rc||[],d=fzDt(hs),m=d.getMonth()+1,y=d.getFullYear(),e=hs+21;if(rc.indexOf(m)>-1){var mm=m;while(rc.indexOf(mm%12+1)>-1&&mm-m<3)mm++;e=Math.min(fzd(iso(new Date(y,mm,0))),hs+75)}return Math.max(e,hs+7)}
function fzMake(nom,c,a,lev,pd,hs,he,rs,T,kind){var end=Math.max(he||0,rs.length?rs[rs.length-1]:0,pd||0,lev||0,a),st,info,nx=[[lev,"levée"],[pd,"repiquage"],[hs,"récolte"]].filter(function(x){return x[0]&&x[0]>T}).sort(function(p,q){return p[0]-q[0]})[0];
if(a>T)st="soon";else if((he&&end<T)||(!he&&rs.length&&end<T-30)||(!hs&&!rs.length&&T-a>150))st="done";else st="now";
if(a>T)info=(kind=="plant"?"plantation":"semis")+" dans "+(a-T)+" j";else if(st=="done")info="terminé";else if(hs&&he&&T>=hs&&T<=he)info="en récolte";else if(rs.length&&T-rs[rs.length-1]<=10&&st=="now")info="en récolte";else if(nx)info=nx[1]+" dans "+(nx[0]-T)+" j";else info="en croissance";
return{nom:nom,e:c?c[1]:fem(nom),a:a,lev:lev,pd:pd,hs:hs,he:he,rs:rs,end:end,st:st,info:info,kind:kind}}
function fzRows(){var T=fzd(TODAY),rows=[],used={},sem=(S.semis||[]).filter(function(s){return s.date}).sort(function(p,q){return p.date<q.date?-1:1}),pls=(S.plants||[]).filter(function(p){return p.date}),rec=S.recoltes||[],recOf=function(nom,a,b){var k=FK(nom);return rec.filter(function(r){return r.date&&FK(r.nom)==k}).map(function(r){return fzd(r.date)}).filter(function(d){return d>=a&&d<=b}).sort(function(p,q){return p-q})};
sem.forEach(function(s){var c=crop(s.nom),k=FK(s.nom),a=fzd(s.date),lev=c&&c[4]?a+c[4]:null,hs=c&&c[5]?a+c[5]:null,pl=null,pd=null;
if(s.lieu!="Pleine terre"||s.st>=2){pls.forEach(function(p){if(used[p.id]||FK(p.nom)!=k)return;var d=fzd(p.date);if(d>=a&&d<=a+120&&(pd===null||d<pd)){pl=p;pd=d}});if(pl)used[pl.id]=1}
if(pd&&hs&&pd>hs)hs=null;var he=hs?fzEnd(s.nom,hs):null;rows.push(fzMake(s.nom,c,a,lev,pd,hs,he,recOf(s.nom,a,(he||a+240)+45),T,"semis"))});
pls.forEach(function(p){if(used[p.id])return;var pd=fzd(p.date);if(pd<T-200||pd>T+400)return;var c=crop(p.nom),rc=getF(p.nom).rc||[],hs=null,he=null;
if(rc.length){var d0=fzDt(pd),m=d0.getMonth()+1,y=d0.getFullYear();for(var i=0;i<14;i++){var mi=((m-1+i)%12)+1;if(rc.indexOf(mi)>-1){var st0=fzd(iso(new Date(y,m-1+i,1)));hs=st0>pd?st0:pd+30;break}}if(hs)he=fzEnd(p.nom,hs)}
rows.push(fzMake(p.nom,c,pd,null,null,hs,he,recOf(p.nom,pd,(he||pd+240)+45),T,"plant"))});
return rows}
function fzSort(rows){var o={now:0,soon:1,done:2};return rows.slice().sort(function(p,q){if(o[p.st]!=o[q.st])return o[p.st]-o[q.st];if(p.st=="now")return(p.hs||p.end)-(q.hs||q.end);if(p.st=="soon")return p.a-q.a;return q.end-p.end})}
function fzSVG(rows,w0,w1,P,compact){var T=fzd(TODAY),W=360,X0=10,X1=350,xo=function(d){return X0+Math.max(0,Math.min(1,(d-w0)/(w1-w0)))*(X1-X0)},groups=[["now","En cours"],["soon","À venir"],["done","Terminé"]],y=34,bar="",txt="",hit="",bands="",lab="",halo="paint-order:stroke;stroke:"+P.card+";stroke-width:3.5px;stroke-linejoin:round;";FZ=[];
var d0=fzDt(w0),mi=d0.getMonth(),yy=d0.getFullYear();for(var i=0;i<14;i++){var s0=fzd(iso(new Date(yy,mi+i,1))),s1=fzd(iso(new Date(yy,mi+i+1,1)));if(s0>w1)break;var xa=xo(Math.max(s0,w0)),xb=xo(Math.min(s1,w1));if(i%2==0)bands+='<rect x="'+xa+'" y="20" width="'+(xb-xa)+'" height="__H__" fill="'+P.line+'" opacity=".3"/>';
if(xb-xa>=24)lab+='<text x="'+((xa+xb)/2)+'" y="30" text-anchor="middle" style="font-size:10px;fill:'+P.mute+'">'+esc(ixml(new Date(yy,mi+i,1).getMonth()))+"</text>"}
groups.forEach(function(g){var it=rows.filter(function(r){return r.st==g[0]});if(!it.length)return;txt+='<text x="'+X0+'" y="'+(y+11)+'" style="'+halo+'font-size:10px;font-weight:800;letter-spacing:.06em;fill:'+P.mute+'">'+g[1].toUpperCase()+" · "+it.length+"</text>";y+=20;
it.forEach(function(r){var idx=FZ.push(r)-1,by=y+17,bh=11,b0=xo(r.a),b1=Math.max(xo(r.end),b0+8),id="fzc"+(FZN++),pcs="",seg=function(a,b,col){if(!(b>a))return;if(a<T)pcs+='<rect x="'+xo(a)+'" y="'+by+'" width="'+Math.max(0,xo(Math.min(b,T))-xo(a))+'" height="'+bh+'" fill="'+col+'"/>';if(b>T)pcs+='<rect x="'+xo(Math.max(a,T))+'" y="'+by+'" width="'+Math.max(0,xo(b)-xo(Math.max(a,T)))+'" height="'+bh+'" fill="'+col+'" opacity=".38"/>'};
if(r.lev)seg(r.a,r.lev,FZC.g);if(r.hs)seg(r.lev||r.a,r.hs,FZC.c);else seg(r.lev||r.a,Math.max(T,(r.lev||r.a)+7,r.end),FZC.c);if(r.hs)seg(r.hs,r.he,FZC.h);
if(r.rs.length&&!r.hs)seg(r.rs[0],r.rs[r.rs.length-1]+1,FZC.h);
txt+='<text x="'+X0+'" y="'+(y+11)+'" style="'+halo+'font-size:12px;font-weight:700;fill:'+P.ink+'">'+esc(r.e+" "+ixcut(r.nom,20))+'</text><text x="'+X1+'" y="'+(y+11)+'" text-anchor="end" style="'+halo+'font-size:10px;fill:'+P.mute+'">'+esc(r.info)+'</text>';bar+='<clipPath id="'+id+'"><rect x="'+b0+'" y="'+by+'" width="'+(b1-b0)+'" height="'+bh+'" rx="5.5"/></clipPath><rect x="'+X0+'" y="'+by+'" width="'+(X1-X0)+'" height="'+bh+'" rx="5.5" fill="'+P.line+'" opacity=".28"/><g clip-path="url(#'+id+')">'+pcs+"</g>";
r.rs.forEach(function(d){if(d<w0||d>w1)return;bar+='<circle cx="'+xo(d)+'" cy="'+(by+bh/2)+'" r="3.5" fill="'+P.card+'" stroke="'+FZC.h+'" stroke-width="1.8"/>'});
if(r.pd&&r.pd>=w0&&r.pd<=w1){var px=xo(r.pd),cy=by+bh/2;bar+='<path d="M'+(px-5.5)+" "+cy+" L"+px+" "+(cy-6)+" L"+(px+5.5)+" "+cy+" L"+px+" "+(cy+6)+' Z" fill="'+FZC.p+'" stroke="'+P.card+'" stroke-width="1.5"/>'}
hit+='<rect data-fz="'+idx+'" x="0" y="'+y+'" width="'+W+'" height="34" fill="rgba(0,0,0,0)" style="cursor:pointer"/>';y+=34});y+=4});
var H=y+6,td="";if(T>=w0&&T<=w1){var tx=xo(T),pw=58,pxp=Math.max(2,Math.min(W-pw-2,tx-pw/2));td='<line x1="'+tx+'" y1="16" x2="'+tx+'" y2="'+(H-4)+'" stroke="'+P.tom+'" stroke-width="2" stroke-linecap="round"/><rect x="'+pxp+'" y="2" width="'+pw+'" height="14" rx="7" fill="'+P.tom+'"/><text x="'+(pxp+pw/2)+'" y="12" text-anchor="middle" style="font-size:9.5px;font-weight:800;fill:#fff">Aujourd’hui</text>'}
return'<svg viewBox="0 0 '+W+" "+H+'" width="100%" role="img" aria-label="Frise de saison">'+bands.replace(/__H__/g,H-24)+lab+bar+td+txt+hit+"</svg>"}
function fzLegend(){return'<div class="lgd" style="justify-content:center"><span><i style="background:'+FZC.g+'"></i>Semis → levée</span><span><i style="background:'+FZC.c+'"></i>Croissance</span><span><i style="background:'+FZC.h+'"></i>Récolte</span><span><i style="background:'+FZC.p+';border-radius:3px;transform:rotate(45deg) scale(.8)"></i>Repiquage</span></div><div class="mut" style="text-align:center;margin-top:4px">Les parties pâles sont à venir · ● récolte enregistrée · touchez une barre pour le détail.</div>'}
function fzWin(mode){var T=fzd(TODAY),y=now.getFullYear();return mode=="4m"?[T-30,T+120]:[fzd(y+"-01-01"),fzd(y+"-12-31")]}
function fzView(){var rows=fzSort(fzRows()),w=fzWin(FZM);rows=rows.filter(function(r){return r.end>=w[0]&&r.a<=w[1]&&(FZM!="4m"||r.st!="done")});
var bt='<div class="row" style="justify-content:flex-start;margin:0 0 10px"><button class="'+(FZM=="year"?"pri":"")+'" data-fzm="year">Saison '+now.getFullYear()+'</button><button class="'+(FZM=="4m"?"pri":"")+'" data-fzm="4m">4 mois</button></div>';
if(!rows.length)return bt+'<div class="card"><div class="mut">Rien à afficher sur cette période. Ajoutez des semis ou des plantations dans l’onglet Suivi : chaque culture aura sa barre, du semis à la récolte.</div></div>';
return bt+'<div class="card" style="padding:12px 10px">'+fzSVG(rows,w[0],w[1],IXS,0)+fzLegend()+"</div>"}
function fzHome(){var T=fzd(TODAY),rows=fzSort(fzRows()).filter(function(r){return r.st!="done"&&r.end>=T-30&&r.a<=T+105}).slice(0,7);if(!rows.length)return"";
return'<div class="card" style="margin-top:12px;padding:12px 10px"><div class="sh" style="padding:0 4px"><h3>Frise de saison</h3><button class="ghost" data-fzgo="1">Tout voir</button></div>'+fzSVG(rows,T-30,T+105,IXS,1)+fzLegend()+"</div>"}
function fzDlg(i){var r=FZ[i],d=document.getElementById("dlg");if(!r)return;var L=[],ln=function(ic,l,v){if(v)L.push("<div>"+ic+" <b>"+esc(l)+"</b> : "+esc(v)+"</div>")};
ln(r.kind=="plant"?"🪴":"🌱",r.kind=="plant"?"Plantation":"Semis",fzf(r.a));ln("🌿","Levée attendue",r.lev?fzf(r.lev):"");if(r.kind!="plant")ln("🪴","Repiquage",r.pd?fzf(r.pd):"");ln("🧺","Récolte estimée",r.hs?fzf(r.hs)+" → "+fzf(r.he):"");
ln("✅","Récoltes enregistrées",r.rs.length?r.rs.length+" ("+r.rs.slice(-4).map(fzf).join(", ")+(r.rs.length>4?"…":"")+")":"");
d.innerHTML="<h3>"+esc(r.e+" "+r.nom)+'</h3><div class="mut" style="margin-bottom:8px">'+esc(r.info.charAt(0).toUpperCase()+r.info.slice(1))+'</div><div class="card" style="margin:0 0 10px;line-height:1.7">'+L.join("")+(r.hs||r.lev?"":'<div class="mut">Pas de durée connue pour cette plante : seule la date est affichée.</div>')+'</div><div class="row"><button type="button" data-wf="'+esc(r.nom)+'">Fiche : '+esc(ixcut(r.nom,22))+'</button><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
document.addEventListener("click",function(e){var z=e.target.closest("[data-fz]");if(z){fzDlg(+z.dataset.fz);return}if(e.target.closest("[data-fzgo]")){tab="suivi";sv="frise";draw();window.scrollTo(0,0);return}var m=e.target.closest("[data-fzm]");if(m){FZM=m.dataset.fzm;draw()}});
var _vsu90=V.suivi;V.suivi=function(){var h=_vsu90(),k='🧺 Récoltes</button></div>',i=h.indexOf(k);if(i<0)return h;var head=h.slice(0,i)+'🧺 Récoltes</button><button class="'+(sv=="frise"?"pri":"")+'" data-sv="frise">📈 Frise</button></div>';return sv=="frise"?head+fzView():head+h.slice(i+k.length)};
var _vh90=V.home;V.home=function(){var h=_vh90(),f=fzHome();if(!f)return h;var m='<div class="card" style="margin-top:12px"><div class="sh"><h3>La roue de l’année</h3>',i=h.indexOf(m);if(i<0)i=h.indexOf('<div class="hg">');return i<0?h:h.slice(0,i)+f+h.slice(i)};

/* ===== Plan du jardin vu du dessus : formes libres, plantes à l'échelle, familles, alertes ===== */
var TOP={sel:null,ed:null,mv:false,good:false},TPAL=["#D2573F","#E0A92B","#5AA469","#5B9BC4","#8E6BB8","#E58FA6","#3FA7A0","#A0692F","#7A8F3A","#C45B9B","#4C6FD1","#9C9C3A"],
TPT={Potager:"#5AA469",Verger:"#E0A92B",Jardin:"#E58FA6",Serre:"#5B9BC4"},TPRESET={};
(function(){var el=function(n){var a=[];for(var i=0;i<n;i++){var t=i/n*Math.PI*2;a.push([+(.5+.5*Math.cos(t)).toFixed(3),+(.5+.5*Math.sin(t)).toFixed(3)])}return a},bean=[],hex=[];
for(var i=0;i<40;i++){var t=i/40*Math.PI*2;bean.push([+(.5+.5*Math.cos(t)).toFixed(3),+(.5+.5*Math.sin(t)-.34*Math.exp(-Math.pow(t-Math.PI/2,2)/.25)+.1).toFixed(3)])}
for(var j=0;j<6;j++){var u=j/6*Math.PI*2+Math.PI/6;hex.push([+(.5+.5*Math.cos(u)).toFixed(3),+(.5+.5*Math.sin(u)).toFixed(3)])}
TPRESET={rect:["Rectangle",[[0,0],[1,0],[1,1],[0,1]]],oval:["Ovale",el(36)],L:["En L",[[0,0],[.5,0],[.5,.5],[1,.5],[1,1],[0,1]]],T:["En T",[[0,0],[1,0],[1,.35],[.65,.35],[.65,1],[.35,1],[.35,.35],[0,.35]]],tri:["Triangle",[[.5,0],[1,1],[0,1]]],trap:["Trapèze",[[.2,0],[.8,0],[1,1],[0,1]]],hex:["Hexagone",hex],bean:["Haricot",bean]}})();

function tpFam(n){var f=getF(n),ids=(famOf(n,f.fam)||[]),id=ids[0];if(!id||!FA()[id])return{id:"",nom:"Sans famille",col:"#9AA59C"};var k=Object.keys(FA()).indexOf(id);return{id:id,nom:FA()[id].nom,col:TPAL[(k<0?0:k)%TPAL.length]}}
function tpDiam(n){var f=getF(n),a=parseFloat(f.spa)||0,b=parseFloat(f.spb)||0,s=a&&b?(a+b)/2:(a||b);if(s)return s/100;return parseFloat(f.w)||.3}
function tpShapeM(p){var lg=p.lg||4,lo=p.lo||3;return(p.shape&&p.shape.length>=3?p.shape:TPRESET.rect[1]).map(function(q){return[q[0]*lg,q[1]*lo]})}
function tpArea(pts){var a=0;for(var i=0;i<pts.length;i++){var p=pts[i],q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a)/2}
function tpIn(pt,poly){var c=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var a=poly[i],b=poly[j];if((a[1]>pt[1])!=(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function tpPts(pts){return pts.map(function(q){return(+q[0].toFixed(3))+","+(+q[1].toFixed(3))}).join(" ")}
function tpN(x){return(Math.round(x*10)/10).toString().replace(".",",")}
function tpW(){return Math.max(280,Math.min(680,(document.documentElement.clientWidth||360)-40))}
function tpFree(p,nom,pl){var lg=p.lg||4,lo=p.lo||3,poly=tpShapeM(p),r=tpDiam(nom)/2,st=Math.max(.15,r/2,Math.max(lg,lo)/60),best=null;
for(var y=Math.min(r,lo/2);y<=lo-Math.min(r,lo/2)+1e-6&&!best;y+=st)for(var x=Math.min(r,lg/2);x<=lg-Math.min(r,lg/2)+1e-6;x+=st){if(!tpIn([x,y],poly))continue;var ok=pl.every(function(o){if(o.x==null)return true;return Math.hypot(x-o.x/100*lg,y-o.y/100*lo)>=r+tpDiam(o.nom)/2-1e-6});if(ok){best=[x,y];break}}
if(!best)best=[lg/2,lo/2];return[+(best[0]/lg*100).toFixed(1),+(best[1]/lo*100).toFixed(1)]}
function tpPlants(p){var pl=S.plants.filter(function(x){return x.pid==p.id}),ch=0;pl.forEach(function(x){if(x.x==null){var q=tpFree(p,x.nom,pl);x.x=q[0];x.y=q[1];ch=1}});if(ch)save();return pl}
function tpAlerts(p,pl){var lg=p.lg||4,lo=p.lo||3,d=(CP&&CP.d)||1.5,o={bad:[],good:[],tight:[],over:[]};
for(var i=0;i<pl.length;i++)for(var j=i+1;j<pl.length;j++){var a=pl[i],b=pl[j],dist=Math.hypot((a.x-b.x)/100*lg,(a.y-b.y)/100*lo),ra=tpDiam(a.nom)/2,rb=tpDiam(b.nom)/2;
if(FK(a.nom)==FK(b.nom)){var sp=spOf(a.nom);if(sp.min&&dist*100<sp.min)o.tight.push({a:a,b:b,dist:dist});continue}
if(dist<(ra+rb)*.55)o.over.push({a:a,b:b,dist:dist});if(dist-ra-rb<=d){var v=verdict(a.nom,b.nom);if(v.lvl=="bad"||v.lvl=="mixed")o.bad.push({a:a,b:b,dist:dist,v:v});else if(v.lvl=="good")o.good.push({a:a,b:b,dist:dist,v:v})}}return o}
function tpLayout(){var ps=S.parcelles,pos=ps.filter(function(p){return p.gx!=null&&p.gy!=null}),x=0,y=0,rh=0,ch=0;if(pos.length)y=Math.max.apply(null,pos.map(function(p){return p.gy+(p.lo||3)}))+1.2;
ps.forEach(function(p){if(p.gx==null||p.gy==null){var lg=p.lg||4,lo=p.lo||3;if(x>0&&x+lg>22){x=0;y+=rh+1.2;rh=0}p.gx=+x.toFixed(2);p.gy=+y.toFixed(2);x+=lg+1.2;rh=Math.max(rh,lo);ch=1}});if(ch)save()}
function tpPt(svg,e){var pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;var m=svg.getScreenCTM();if(!m)return{x:0,y:0};var r=pt.matrixTransform(m.inverse());return{x:r.x,y:r.y}}
/* --- éditeur de forme (parcelle ou terrain) --- */
function tpEdStart(kind,id){var pts,p;if(kind=="parcel"){p=S.parcelles.filter(function(x){return x.id==id})[0];pts=tpShapeM(p)}else if(kind=="path"){var el0=(S.elems||[]).filter(function(x){return x.id==id})[0];pts=el0.pts.map(function(q){return[q[0],q[1]]})}else{if(S.terrain&&S.terrain.pts&&S.terrain.pts.length>=3)pts=S.terrain.pts.map(function(q){return[q[0],q[1]]});else{var b=tpBounds(0);pts=[[b.x0-2,b.y0-2],[b.x1+2,b.y0-2],[b.x1+2,b.y1+2],[b.x0-2,b.y1+2]]}}
TOP.ed={kind:kind,id:id,pts:pts.map(function(q){return[q[0],q[1]]}),sel:null,draw:false,open:kind=="path"&&!!(ELT[((S.elems||[]).filter(function(x){return x.id==id})[0]||{}).k]||{}).open,box:tpBox(pts)}}
function tpBox(pts){var xs=pts.map(function(q){return q[0]}),ys=pts.map(function(q){return q[1]});return{x0:Math.min.apply(null,xs),y0:Math.min.apply(null,ys),x1:Math.max.apply(null,xs),y1:Math.max.apply(null,ys)}}
function tpPreset(key){var E=TOP.ed,b=E.box,w=b.x1-b.x0,h=b.y1-b.y0;E.pts=TPRESET[key][1].map(function(q){return[b.x0+q[0]*w,b.y0+q[1]*h]});E.sel=null;E.draw=false}
/* --- bornes du jardin (m) --- */
function tpBounds(extra){var xs=[],ys=[];S.parcelles.forEach(function(p){xs.push(p.gx||0,(p.gx||0)+(p.lg||4));ys.push(p.gy||0,(p.gy||0)+(p.lo||3))});if(S.terrain&&S.terrain.pts)S.terrain.pts.forEach(function(q){xs.push(q[0]);ys.push(q[1])});if(TOP.ed&&(TOP.ed.kind=="terrain"||TOP.ed.kind=="path"))TOP.ed.pts.forEach(function(q){xs.push(q[0]);ys.push(q[1])});(S.elems||[]).forEach(function(e){var b=elBox(e);xs.push(b.x0,b.x1);ys.push(b.y0,b.y1)});if(!xs.length){xs=[0,6];ys=[0,4]}
var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys),m=extra?Math.max(1.5,.1*Math.max(x1-x0,y1-y0)):0;return{x0:x0-m,y0:y0-m,x1:x1+m,y1:y1+m}}
/* --- plantes (cercles à l'échelle) --- */
function tpPlantSVG(p,pl,sc,al,opts){var lg=p.lg||4,lo=p.lo||3,P=IXS,poly=tpShapeM(p),tight={},over={},s="";al.tight.forEach(function(r){tight[r.a.id]=tight[r.b.id]=1});al.over.forEach(function(r){over[r.a.id]=over[r.b.id]=1});
pl.slice().sort(function(a,b){return tpDiam(b.nom)-tpDiam(a.nom)}).forEach(function(x){var mx=x.x/100*lg,my=x.y/100*lo,d=tpDiam(x.nom),r=d/2,f=tpFam(x.nom),outside=!tpIn([mx,my],poly),off=isOff(x.nom,now.getFullYear()),u=due(x),dry=!!(u&&diff(u)<0),
stroke=tight[x.id]?P.tom:over[x.id]?"#E0A92B":f.col,fs=Math.max(d*.72,15/sc),lab=d*sc>=40;
s+='<g '+(opts.drag?'data-dr="plant:'+x.id+'" ':"")+'transform="translate('+mx.toFixed(3)+" "+my.toFixed(3)+')" opacity="'+(off?.45:1)+'"><circle r="'+Math.max(r,13/sc)+'" fill="rgba(0,0,0,0)"/><circle r="'+r.toFixed(3)+'" fill="'+f.col+'" fill-opacity=".32" stroke="'+stroke+'" stroke-width="'+(tight[x.id]?3:2)+'"'+(outside?' stroke-dasharray="5 4"':"")+' vector-effect="non-scaling-stroke"/><text y="'+(fs*.34).toFixed(3)+'" text-anchor="middle" style="font-size:'+fs.toFixed(3)+'px;fill:'+P.ink+'">'+esc(em(x.nom))+"</text>"+(lab?'<text y="'+(r+11.5/sc).toFixed(3)+'" text-anchor="middle" style="font-size:'+(10.5/sc).toFixed(3)+'px;font-weight:600;fill:'+P.ink+";paint-order:stroke;stroke:"+P.card+";stroke-width:"+(3/sc).toFixed(3)+'px">'+esc(ixcut(x.nom,14))+"</text>":"")+(dry?'<text x="'+(r*.72).toFixed(3)+'" y="'+(-r*.55).toFixed(3)+'" style="font-size:'+(14/sc).toFixed(3)+'px">💧</text>':"")+"</g>"});return s}
function tpAlertSVG(p,al,sc){var lg=p.lg||4,lo=p.lo||3,P=IXS,s="",pos=function(a){return[a.x/100*lg,a.y/100*lo]};
if(TOP.good)al.good.forEach(function(r){var a=pos(r.a),b=pos(r.b);s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+P.leaf+'" stroke-width="2" opacity=".7" vector-effect="non-scaling-stroke"/>'});
al.bad.forEach(function(r){var a=pos(r.a),b=pos(r.b),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+P.tom+'" stroke-width="2.6" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/><g data-tap="pair:'+r.a.id+":"+r.b.id+'"><circle cx="'+mx+'" cy="'+my+'" r="'+11/sc+'" fill="'+P.tom+'" stroke="'+P.card+'" stroke-width="2" vector-effect="non-scaling-stroke"/><text x="'+mx+'" y="'+(my+4/sc)+'" text-anchor="middle" style="font-size:'+13/sc+'px;font-weight:800;fill:#fff">!</text></g>'});
al.tight.forEach(function(r){var a=pos(r.a),b=pos(r.b),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;s+='<g data-tap="tight:'+r.a.id+":"+r.b.id+'"><circle cx="'+mx+'" cy="'+my+'" r="'+10/sc+'" fill="'+P.card+'" stroke="'+P.tom+'" stroke-width="2.2" vector-effect="non-scaling-stroke"/><text x="'+mx+'" y="'+(my+4/sc)+'" text-anchor="middle" style="font-size:'+12/sc+'px;font-weight:800;fill:'+P.tom+'">↔</text></g>'});return s}
/* --- vue détail d'une parcelle --- */
function tpDetail(p){var lg=p.lg||4,lo=p.lo||3,P=IXS,E=TOP.ed&&TOP.ed.kind=="parcel"&&TOP.ed.id==p.id?TOP.ed:null,pl=tpPlants(p),al=tpAlerts(p,pl),
m=Math.max(.7,.14*Math.max(lg,lo))*(E?(E.draw?2.4:1.7):1),vb=tpZ("d"+p.id,[-m,-m,lg+2*m,lo+2*m]),sc=tpW()/vb[2],poly=tpShapeM(p),tint=TPT[p.type]||"#5AA469",s='<svg data-tps="1" viewBox="'+vb.map(function(v){return+v.toFixed(3)}).join(" ")+'" width="100%" role="img" aria-label="Plan de '+esc(p.nom)+'">';
s+='<defs><clipPath id="tpc"><polygon points="'+tpPts(poly)+'"/></clipPath></defs>'+elLayer(1,sc,p);
if(!E){s+='<polygon points="'+tpPts(poly)+'" fill="'+tint+'" fill-opacity=".14" stroke="'+P.leaf+'" stroke-width="2.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><g clip-path="url(#tpc)">';var st=Math.max(lg,lo)>30?5:1;for(var x=st;x<lg;x+=st)s+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="'+lo+'" stroke="'+P.line+'" stroke-width="1" vector-effect="non-scaling-stroke"/>';for(var y=st;y<lo;y+=st)s+='<line x1="0" y1="'+y+'" x2="'+lg+'" y2="'+y+'" stroke="'+P.line+'" stroke-width="1" vector-effect="non-scaling-stroke"/>';s+="</g>"}
else s+='<rect x="0" y="0" width="'+lg+'" height="'+lo+'" fill="none" stroke="'+P.line+'" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><polygon points="'+tpPts(poly)+'" fill="'+tint+'" fill-opacity=".08" stroke="'+P.line+'" stroke-width="1.5" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>';
s+='<g opacity="'+(E?.35:1)+'">'+tpPlantSVG(p,pl,sc,al,{drag:!E})+(E?"":tpAlertSVG(p,al,sc))+"</g>";
var by=lo+m*.55;s+='<line x1="0" y1="'+by+'" x2="1" y2="'+by+'" stroke="'+P.ink+'" stroke-width="2.4" vector-effect="non-scaling-stroke"/><text x="1.12" y="'+(by+3.6/sc)+'" style="font-size:'+10.5/sc+'px;fill:'+P.mute+'">1 m</text>';
if(E)s+='<g id="edg">'+tpEdInner(sc)+"</g>";
if(!E&&TOP.ghost)s+=sgGhostSVG(p,sc);if(!E)s+=tpShadeG()+elLayer(0,sc,p);s+="</svg>";
var fams={};pl.forEach(function(x){var f=tpFam(x.nom);fams[f.id||"-"]=fams[f.id||"-"]||{f:f,n:0};fams[f.id||"-"].n++});
var lg2=Object.keys(fams).map(function(k){return'<span class="ixs"><i style="background:'+fams[k].f.col+'"></i>'+esc(fams[k].f.nom)+" ("+fams[k].n+")</span>"}).join("");
var out=pl.filter(function(x){return!tpIn([x.x/100*lg,x.y/100*lo],poly)}).length,rows=pl.length>1?planPairs(p,pl,(CP&&CP.d)||1.5):[],nb=al.bad.length+al.tight.length;
var head='<div class="sh"><h3>'+esc(p.nom)+' <span class="mut">'+(FK(p.type)==FK(p.nom)?"":esc(p.type)+" · ")+tpN(lg)+" × "+tpN(lo)+" m · <span id=\"tparea0\">"+tpN(tpArea(poly))+" m²</span></span></h3></div>";
var bar=E?tpEdTop():'<div class="tpb"><button type="button" data-tp="all">← Tout le jardin</button><button type="button" data-tp="shape">✏️ Forme</button><button type="button" class="pri" data-sg="open">💡 Que planter ici ?</button><button type="button" data-a="plant" data-id="'+p.id+'">Planter ici</button><button type="button" data-a="edit" data-t="parcelles" data-id="'+p.id+'">Modifier</button></div>';
return head+bar+'<div class="card tpcard" style="padding:8px">'+tpRose()+tpZoomBtns()+s+"</div>"+(E?"":tpSunCard())+(E?tpEdBot():"")+(E||!TOP.sug?"":sgPanel(p))+(E?"":tpSunHours(p))+(E?"":'<div style="margin:8px 0">'+(lg2||'<span class="mut">Aucune plante dans cette parcelle.</span>')+'</div>'+(out?'<div class="mut" style="color:var(--tom);font-weight:600">'+out+" plante"+(out>1?"s":"")+" hors de la forme (cercles en pointillés) : déplacez-"+(out>1?"les":"la")+" dans la parcelle.</div>":"")+'<div class="tpb"><button type="button" data-tp="good" class="'+(TOP.good?"pri":"")+'">'+(TOP.good?"Masquer":"Montrer")+' les bons voisinages</button></div><div class="mut">💧 = arrosage en retard. Chaque cercle = l’espace de la plante, à l’échelle de son espacement (fiche). Couleur = famille. Pointillé = hors de la forme. Glissez une plante pour la déplacer, touchez-la pour la modifier.</div>'+(nb?'<div class="card" style="margin-top:8px;border-color:var(--tom)"><b>⚠️ '+nb+" alerte"+(nb>1?"s":"")+'</b>'+rows.filter(function(r){return r.lvl=="bad"}).map(lineH).join("")+"</div>":(pl.length>1?'<div class="mut" style="margin-top:6px">✅ Aucun mauvais voisinage détecté (moins de '+((CP&&CP.d)||1.5)+" m).</div>":"")))}
/* --- vue d'ensemble --- */
function tpOverview(){tpLayout();var P=IXS,E=TOP.ed&&(TOP.ed.kind=="terrain"||TOP.ed.kind=="path")?TOP.ed:null,b=tpBounds(1),vw=b.x1-b.x0,vh=b.y1-b.y0,vz=tpZ("ov",[b.x0,b.y0,vw,vh]),sc=tpW()/vz[2],s='<svg data-tps="1" viewBox="'+vz.map(function(v){return+v.toFixed(3)}).join(" ")+'" width="100%" role="img" aria-label="Plan du jardin vu du dessus">';
if(S.terrain&&S.terrain.pts&&S.terrain.pts.length>=3&&!E)s+='<polygon points="'+tpPts(S.terrain.pts)+'" fill="'+P.leaf2+'" fill-opacity=".45" stroke="'+P.leaf+'" stroke-width="2.4" stroke-dasharray="8 5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
var tot=0;s+='<g opacity="'+(E?.35:1)+'">'+elLayer(1,sc,null,{tap:!E&&!TOP.mv})+"</g>";s+='<g opacity="'+(E?.35:1)+'">';
S.parcelles.forEach(function(p){var lg=p.lg||4,lo=p.lo||3,poly=tpShapeM(p),pl=tpPlants(p),al=tpAlerts(p,pl),nb=al.bad.length+al.tight.length,tint=TPT[p.type]||"#5AA469";tot+=nb;
var dots=pl.map(function(x){var f=tpFam(x.nom),r=Math.max(tpDiam(x.nom)/2,2.6/sc);return'<circle cx="'+(x.x/100*lg).toFixed(2)+'" cy="'+(x.y/100*lo).toFixed(2)+'" r="'+r.toFixed(3)+'" fill="'+f.col+'" fill-opacity=".55" stroke="'+f.col+'" stroke-width="1.2" vector-effect="non-scaling-stroke"/>'}).join("");
var attr=TOP.mv?'data-dr="parc:'+p.id+'"':'data-tap="parc:'+p.id+'"',cx=lg/2,cy=lo/2,wide=lg*sc>70;
s+='<g '+attr+' transform="translate('+p.gx+" "+p.gy+')"><polygon points="'+tpPts(poly)+'" fill="'+tint+'" fill-opacity=".2" stroke="'+tint+'" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'+dots+(wide?'<text x="'+cx+'" y="'+(cy-(pl.length?0:0))+'" text-anchor="middle" style="font-size:'+12/sc+'px;font-weight:700;fill:'+P.ink+";paint-order:stroke;stroke:"+P.card+";stroke-width:"+3/sc+'px">'+esc(ixcut(p.nom,18))+'</text><text x="'+cx+'" y="'+(cy+13/sc)+'" text-anchor="middle" style="font-size:'+10/sc+'px;fill:'+P.mute+";paint-order:stroke;stroke:"+P.card+";stroke-width:"+3/sc+'px">'+tpN(tpArea(poly))+" m²</text>":"")+
(nb?'<g><circle cx="'+lg+'" cy="0" r="'+10/sc+'" fill="'+P.tom+'" stroke="'+P.card+'" stroke-width="2" vector-effect="non-scaling-stroke"/><text x="'+lg+'" y="'+4/sc+'" text-anchor="middle" style="font-size:'+11/sc+'px;font-weight:800;fill:#fff">'+nb+"</text></g>":"")+"</g>"});
s+="</g>";s+=tpShadeG()+'<g opacity="'+(E?.35:1)+'">'+elLayer(0,sc,null,{dr:TOP.mv&&!E,tap:!E&&!TOP.mv})+"</g>";if(E)s+='<g id="edg">'+tpEdInner(sc)+"</g>";s+="</svg>";
var bar=E?tpEdTop():'<div class="tpb"><button type="button" class="'+(TOP.mv?"pri":"")+'" data-tp="mv">'+(TOP.mv?"✔ Terminer le déplacement":"↔ Déplacer / tourner")+'</button><button type="button" data-tp="terrain">⬠ '+(S.terrain&&S.terrain.pts?"Modifier":"Dessiner")+' le terrain</button>'+(S.terrain&&S.terrain.pts?'<button type="button" data-tp="delterrain">Supprimer le contour</button>':"")+'<button type="button" data-el="addmenu">＋ Élément</button><button type="button" class="pri" data-a="parc">＋ Parcelle</button></div>';
var legend=(function(){var f={};S.plants.forEach(function(x){var q=tpFam(x.nom);f[q.id||"-"]=f[q.id||"-"]||{q:q,n:0};f[q.id||"-"].n++});return Object.keys(f).map(function(k){return'<span class="ixs"><i style="background:'+f[k].q.col+'"></i>'+esc(f[k].q.nom)+" ("+f[k].n+")</span>"}).join("")})();
return'<div class="sh"><h3>Mon jardin vu du dessus</h3></div>'+bar+(S.parcelles.length?'<div class="card tpcard" style="padding:8px">'+tpRose()+tpZoomBtns()+s+"</div>"+(E?"":tpSunCard()):'<div class="empty">Créez une parcelle pour dessiner votre jardin.</div>')+(E?tpEdBot():"")+(E?"":'<div style="margin:8px 0">'+legend+'</div><div class="mut">'+(TOP.mv?"Glissez chaque parcelle ou élément pour le placer. Tirez la poignée ↻ au-dessus d’une maison, d’un abri ou d’un compost pour le faire pivoter. Une zone d’eau se déplace aussi ; touchez-la ensuite (hors de ce mode) pour modifier ses contours.":"Touchez une parcelle pour la voir de près : plantes à l’échelle, alertes de voisinage, forme à modifier. Touchez une maison, un abri ou une zone d’eau pour la modifier ; « Déplacer / tourner » sert à les placer et à les faire pivoter.")+"</div>"+(tot?'<div class="mut" style="color:var(--tom);font-weight:600;margin-top:4px">⚠️ '+tot+" alerte"+(tot>1?"s":"")+" de voisinage (pastilles rouges).</div>":""))}
function tpBody(){var p=S.parcelles.filter(function(x){return x.id==TOP.sel})[0];if(!p)TOP.sel=null;return p?tpDetail(p):tpOverview()}
function tpView(){return'<div class="tpv" id="tpv">'+tpBody()+"</div>"}
function tpRefresh(){var e=document.getElementById("tpv");if(e)e.innerHTML=tpBody();tpArea2()}
function tpArea2(){var E=TOP.ed,a=document.getElementById("tparea");if(E&&a)a.textContent="· "+tpN(tpArea(E.pts))+" m²"}
/* --- dialogues --- */
function tpPlantDlg(id){var x=S.plants.filter(function(q){return q.id==id})[0];if(!x)return;var p=S.parcelles.filter(function(q){return q.id==x.pid})[0],f=tpFam(x.nom),sp=spOf(x.nom),d=document.getElementById("dlg"),pl=p?tpPlants(p):[],al=p?tpAlerts(p,pl):{bad:[],tight:[],over:[],good:[]},mine=function(r){return r.a.id==id||r.b.id==id},
lines=al.bad.filter(mine).map(function(r){var o=r.a.id==id?r.b:r.a;return'<div class="bd">⚠️ À éviter : '+esc(o.nom)+" à "+tpN(r.dist)+" m</div>"}).concat(al.tight.filter(mine).map(function(r){var o=r.a.id==id?r.b:r.a;return'<div class="bd">↔ Trop serrée : '+esc(o.nom)+" à "+Math.round(r.dist*100)+" cm (conseillé : "+esc(sp.txt)+")</div>"}),al.good.filter(mine).map(function(r){var o=r.a.id==id?r.b:r.a;return"<div>✅ Bon voisin : "+esc(o.nom)+" ("+tpN(r.dist)+" m)</div>"}));
d.innerHTML="<h3>"+esc(em(x.nom)+" "+x.nom)+'</h3><div><span class="ixs"><i style="background:'+f.col+'"></i>'+esc(f.nom)+'</span></div><div class="mut" style="margin:6px 0">Espace occupé : environ '+Math.round(tpDiam(x.nom)*100)+" cm"+(sp.txt?" · espacement conseillé "+esc(sp.txt):"")+(p?" · "+esc(p.nom):"")+'</div><div class="card" style="margin:0 0 10px">'+(lines.join("")||'<span class="mut">Aucune alerte pour cette plante.</span>')+'</div><div class="row"><button type="button" data-tp="pedit" data-id="'+x.id+'">Modifier</button><button type="button" data-a="dupe" data-id="'+x.id+'">Dupliquer</button><button type="button" data-wf="'+esc(x.nom)+'">Fiche</button><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
/* --- interactions --- */
var DR=null;
document.addEventListener("pointerdown",function(e){var t=e.target.closest("[data-dr]");if(!t)return;var svg=t.closest("svg[data-tps]");if(!svg)return;var k=t.dataset.dr.split(":"),pt=tpPt(svg,e);DR={svg:svg,type:k[0],id:k[1],el:t,sx:e.clientX,sy:e.clientY,start:pt,moved:false};
if(DR.type=="plant"){var x=S.plants.filter(function(q){return q.id==DR.id})[0],p=S.parcelles.filter(function(q){return q.id==x.pid})[0];DR.o=x;DR.p=p;DR.ox=x.x/100*(p.lg||4);DR.oy=x.y/100*(p.lo||3)}
else if(DR.type=="vtx"){var q=TOP.ed.pts[+DR.id];DR.ox=q[0];DR.oy=q[1];DR.sc=1}
else if(DR.type=="parc"){var pp=S.parcelles.filter(function(q){return q.id==DR.id})[0];DR.p=pp;DR.ox=pp.gx;DR.oy=pp.gy}
else if(DR.type=="el"){var ee=(S.elems||[]).filter(function(q){return q.id==DR.id})[0];DR.o=ee;DR.ox=ee.x||0;DR.oy=ee.y||0}else if(DR.type=="rot"){DR.o=(S.elems||[]).filter(function(q){return q.id==DR.id})[0]}
try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()},{passive:false});
document.addEventListener("pointermove",function(e){if(!DR)return;if(!DR.moved&&Math.hypot(e.clientX-DR.sx,e.clientY-DR.sy)<6)return;DR.moved=true;var pt=tpPt(DR.svg,e),dx=pt.x-DR.start.x,dy=pt.y-DR.start.y;
if(DR.type=="plant"){var lg=DR.p.lg||4,lo=DR.p.lo||3;DR.mx=Math.max(0,Math.min(lg,DR.ox+dx));DR.my=Math.max(0,Math.min(lo,DR.oy+dy));DR.el.setAttribute("transform","translate("+DR.mx.toFixed(3)+" "+DR.my.toFixed(3)+")")}
else if(DR.type=="vtx"){var E=TOP.ed;E.pts[+DR.id]=[DR.ox+dx,DR.oy+dy];var g=document.getElementById("edg"),vw=DR.svg.viewBox.baseVal.width;DR.keep=DR.el;g.innerHTML=tpEdInner(tpW()/vw);tpArea2();DR.el=g.querySelector('[data-dr="vtx:'+DR.id+'"]')}
else if(DR.type=="parc"){DR.gx=DR.ox+dx;DR.gy=DR.oy+dy;DR.el.setAttribute("transform","translate("+DR.gx.toFixed(2)+" "+DR.gy.toFixed(2)+")")}
else if(DR.type=="rot"){var oo=DR.o;if(oo){var ag=Math.atan2(pt.y-oo.y,pt.x-oo.x)*180/Math.PI+90;ag=((ag%360)+360)%360;var sn=Math.round(ag/45)*45;ag=Math.abs(ag-sn)<=4?sn%360:(Math.round(ag/5)*5)%360;DR.rot=ag;var rg=DR.svg.querySelector('[data-rg="'+oo.id+'"]');if(rg)rg.setAttribute("transform","rotate("+ag+")")}}
else if(DR.type=="el"){DR.gx=DR.ox+dx;DR.gy=DR.oy+dy;DR.el.setAttribute("transform","translate("+DR.gx.toFixed(2)+" "+DR.gy.toFixed(2)+")")}});
function tpUp(e){if(!DR)return;var D=DR;DR=null;try{D.svg.releasePointerCapture(e.pointerId)}catch(_){}
if(D.type=="plant"){if(D.moved){D.o.x=+(D.mx/(D.p.lg||4)*100).toFixed(1);D.o.y=+(D.my/(D.p.lo||3)*100).toFixed(1);save();tpRefresh()}else tpPlantDlg(D.id)}
else if(D.type=="vtx"){if(!D.moved){TOP.ed.sel=TOP.ed.sel===+D.id?null:+D.id}tpRefresh()}
else if(D.type=="mid"){var E=TOP.ed,i=+D.id,a=E.pts[i],b=E.pts[(i+1)%E.pts.length];E.pts.splice(i+1,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);E.sel=i+1;tpRefresh()}
else if(D.type=="parc"&&D.moved){D.p.gx=+D.gx.toFixed(2);D.p.gy=+D.gy.toFixed(2);save();tpRefresh()}
else if(D.type=="rot"){if(D.moved&&D.o&&D.rot!=null){D.o.rot=D.rot;save()}tpRefresh()}
else if(D.type=="el"){if(D.moved){if(D.o.pts){var ddx=D.gx-D.ox,ddy=D.gy-D.oy;D.o.pts=D.o.pts.map(function(q){return[+(q[0]+ddx).toFixed(2),+(q[1]+ddy).toFixed(2)]})}else{D.o.x=+D.gx.toFixed(2);D.o.y=+D.gy.toFixed(2)}save();tpRefresh()}else elTap(D.o.id)}}
document.addEventListener("pointerup",tpUp);document.addEventListener("pointercancel",function(e){if(DR){DR=null;tpRefresh()}});
document.addEventListener("click",function(e){var t=e.target.closest("[data-tap]");if(t&&TOP.ed&&TOP.ed.draw)t=null;if(t){var k=t.dataset.tap.split(":");if(k[0]=="el"){elTap(k[1])}else if(k[0]=="parc"){TOP.sel=+k[1]||k[1];tpRefresh();window.scrollTo(0,0)}else if(k[0]=="pair"||k[0]=="tight"){var a=S.plants.filter(function(x){return x.id==k[1]})[0],b=S.plants.filter(function(x){return x.id==k[2]})[0];if(a&&b){if(k[0]=="pair")ixFriendDlg(a.nom,b.nom);else{var sp=spOf(a.nom),d=document.getElementById("dlg");d.innerHTML="<h3>↔ Trop serrées</h3><p>"+esc(a.nom)+" est à "+Math.round(Math.hypot((a.x-b.x)/100*(S.parcelles.filter(function(q){return q.id==a.pid})[0].lg||4),(a.y-b.y)/100*(S.parcelles.filter(function(q){return q.id==a.pid})[0].lo||3))*100)+" cm de "+esc(b.nom)+".</p><p>Espacement conseillé pour cette plante : <b>"+esc(sp.txt||"non renseigné")+'</b>.</p><div class="row"><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}}}return}
var s=e.target.closest("svg[data-tps]");if(s&&TOP.ed&&TOP.ed.draw&&!e.target.closest("[data-dr]")){var pt=tpPt(s,e);TOP.ed.pts.push([pt.x,pt.y]);TOP.ed.sel=null;TOP.ed.box=tpBox(TOP.ed.pts);var g=document.getElementById("edg");g.innerHTML=tpEdInner(tpW()/s.viewBox.baseVal.width);tpArea2();return}
var b=e.target.closest("[data-tp]");if(!b)return;var a=b.dataset.tp,E=TOP.ed;
if(a=="all"){TOP.sel=null;TOP.ed=null;tpRefresh()}
else if(a=="shape"){tpEdStart("parcel",TOP.sel);tpRefresh()}
else if(a=="terrain"){tpEdStart("terrain");tpRefresh()}
else if(a=="delterrain"){delete S.terrain;save();tpRefresh()}
else if(a=="mv"){TOP.mv=!TOP.mv;tpRefresh()}
else if(a=="good"){TOP.good=!TOP.good;tpRefresh()}
else if(a.indexOf("pre:")==0&&E){tpPreset(a.slice(4));tpRefresh()}
else if(a=="draw"&&E){E.draw=!E.draw;if(E.draw){E.pts=[];E.sel=null}else if(E.pts.length<(E.open?2:3)){tpEdStart(E.kind,E.id)}tpRefresh()}
else if(a=="delpt"&&E&&E.sel!=null&&E.pts.length>(E.open?2:3)){E.pts.splice(E.sel,1);E.sel=null;tpRefresh()}
else if(a=="edcancel"){TOP.ed=null;tpRefresh()}
else if(a=="edok"&&E){if(E.pts.length<(E.open?2:3)){TOP.ed=null;tpRefresh();return}tpCommit();tpRefresh()}
else if(a=="pedit"){var x=S.plants.filter(function(q){return q.id==b.dataset.id})[0];document.getElementById("dlg").close();if(x)newPlant(x.pid,x)}});
var _vj91=V.jardin;V.jardin=function(){var top=(jv=="plan"||jv=="top");if(!top)return _vj91();var jp=jplan;jplan=function(){return""};var sv0=jv;jv="plan";var h;try{h=_vj91()}finally{jplan=jp;jv=sv0}var k='data-j="plan">Plan</button>',i=h.indexOf(k);if(i<0)return h;var j=h.indexOf("</div>",i);if(j<0)return h;return h.slice(0,j)+"</div>"+tpView()};

/* ===== Carte d'identité : fond distinct des cartes modifiables ===== */

var IXS2=Object.assign({},IXS,{card:"var(--ixbg)"});
/* ===== Rotation réelle : parcelle x année, couleurs par famille ===== */

function rhTint(h,a){var n=parseInt(String(h).replace("#",""),16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(n&255)+","+a+")"}
function rhPer(p,pl){return/verger/i.test(pl&&pl.type||"")||/arbre|arbuste/i.test((getF(p.nom).fo||[]).join(" "))}
function rhData(){var y0=now.getFullYear(),pls=(S.plants||[]).filter(function(p){return p.date&&p.pid!=null}),yMin=y0;pls.forEach(function(p){var y=+p.date.slice(0,4);if(y<yMin)yMin=y});
var from=Math.max(yMin,y0-5),Y=[];for(var y=from;y<=y0+1;y++)Y.push(y);var H={},fams={},gap=ROT().gap||3;
pls.forEach(function(p){var y=+p.date.slice(0,4);if(y<from||y>y0+1)return;var pl=S.parcelles.filter(function(q){return q.id==p.pid})[0];if(!pl)return;var f=tpFam(p.nom),per=rhPer(p,pl),c=((H[pl.id]=H[pl.id]||{})[y]=H[pl.id][y]||{});var e=(c[f.id||"-"]=c[f.id||"-"]||{f:f,n:0,names:[],per:per,all:[]});e.n++;e.all.push(p);if(e.names.indexOf(p.nom)<0)e.names.push(p.nom);if(!per)e.per=false;if(f.id)fams[f.id]=f});
var AL={},W=[];S.parcelles.forEach(function(pl){for(var yi=0;yi<Y.length;yi++){var y=Y[yi];if(y>y0)continue;var c=(H[pl.id]||{})[y];if(!c)continue;Object.keys(c).forEach(function(fid){if(fid=="-"||c[fid].per)return;for(var k=1;k<gap;k++){var u=((H[pl.id]||{})[y-k]||{})[fid];if(u&&!u.per){AL[pl.id+"|"+y+"|"+fid]=k;W.push({pl:pl,y:y,k:k,f:c[fid].f});break}}})}});
return{Y:Y,H:H,AL:AL,W:W,fams:fams,gap:gap,y0:y0}}
function rhCard(){var D=rhData(),Y=D.Y,y0=D.y0,ps=S.parcelles;
var any=ps.some(function(pl){return Y.some(function(y){return(D.H[pl.id]||{})[y]})});
if(!any)return'<div class="card" style="margin-top:12px"><h3 style="margin-bottom:6px">Rotation de vos parcelles</h3><div class="mut">Les plantations enregistrées dans une parcelle (avec leur date) apparaîtront ici, année par année, colorées par famille. Alerte quand une famille revient trop vite au même endroit.</div></div>';
var h='<div class="card" style="margin-top:12px;padding:10px 8px"><h3 style="margin:0 4px 4px">Rotation de vos parcelles</h3><div class="mut" style="margin:0 4px 8px">D’après vos plantations. Une famille ne devrait pas revenir au même endroit avant <b>'+D.gap+' ans</b>.</div><div class="wrap"><table class="rh"><tr><th class="yr">Parcelle</th>'+Y.map(function(y){return"<th>"+y+(y>y0?'<div class="mut" style="font-weight:400">à prévoir</div>':"")+"</th>"}).join("")+"</tr>";
ps.forEach(function(pl){h+='<tr><td class="yr">'+esc(ixcut(pl.nom,14))+"</td>"+Y.map(function(y){var c=(D.H[pl.id]||{})[y]||{},ks=Object.keys(c),al=ks.some(function(k){return D.AL[pl.id+"|"+y+"|"+k]});
if(y>y0&&/verger/i.test(pl.type||""))return'<td class="nx" data-rh="'+pl.id+":"+y+'"><div class="rhe">cultures en place</div></td>';if(y>y0){var rec={},last=[];for(var k=1;k<D.gap;k++){var u=(D.H[pl.id]||{})[y-k];if(u)Object.keys(u).forEach(function(fid){if(fid!="-"&&!u[fid].per)rec[fid]=u[fid].f})}
var av=Object.keys(D.fams).filter(function(fid){return!rec[fid]}).slice(0,3).map(function(fid){return D.fams[fid]}),ev=Object.keys(rec).map(function(fid){return rec[fid]});
return'<td class="nx" data-rh="'+pl.id+":"+y+'">'+(ev.length?'<div class="mut" style="font-size:.7rem">✕ à éviter</div>'+ev.map(function(f){return'<div class="rhb" style="--c:'+f.col+";background:"+rhTint(f.col,.12)+';opacity:.75">'+esc(f.nom)+"</div>"}).join(""):"")+(av.length?'<div class="mut" style="font-size:.7rem;margin-top:3px">✓ possible</div>'+av.map(function(f){return'<div class="rhb" style="--c:'+f.col+";background:"+rhTint(f.col,.28)+'">'+esc(f.nom)+"</div>"}).join(""):"")+(!ev.length&&!av.length?'<div class="rhe">libre</div>':"")+"</td>"}
return'<td'+(al?' class="ra"':"")+' data-rh="'+pl.id+":"+y+'">'+(ks.length?(al?'<span class="rhw">⚠️</span>':"")+ks.map(function(k){var e=c[k];return'<div class="rhb" style="--c:'+e.f.col+";background:"+rhTint(e.f.col,.3)+'">'+esc(e.f.nom)+" <small>×"+e.n+(e.per?" · vivace":"")+"</small></div>"}).join(""):'<div class="rhe">—</div>')+"</td>"}).join("")+"</tr>"});
h+="</table></div>";
var lg=Object.keys(D.fams).map(function(k){return'<span><i style="background:'+D.fams[k].col+'"></i>'+esc(D.fams[k].nom)+"</span>"}).join("");if(lg)h+='<div class="lgd" style="margin:8px 4px 0">'+lg+"</div>";
h+='<div class="mut" style="margin:6px 4px 0">Touchez une case pour le détail. Les arbres, arbustes et vergers (cultures qui restent en place) ne déclenchent pas d’alerte.</div></div>';
if(D.W.length)h+='<div class="card" style="margin-top:12px;border-color:var(--tom)"><h3 style="margin-bottom:6px">⚠️ Familles revenues trop vite</h3>'+D.W.map(function(w){return'<div class="pr">'+esc(w.pl.nom)+" : <b>"+esc(w.f.nom)+"</b> en "+(w.y-w.k)+" puis en "+w.y+(w.k==1?" — deux années de suite au même endroit.":" — seulement "+w.k+" an"+(w.k>1?"s":"")+" d’écart (délai conseillé : "+D.gap+" ans).")+"</div>"}).join("")+"</div>";
else h+='<div class="mut" style="margin-top:8px">✅ Aucune famille n’est revenue au même endroit avant '+D.gap+" ans.</div>";return h}
function rhDlg(pid,y){var D=rhData(),pl=S.parcelles.filter(function(q){return q.id==pid})[0],c=(D.H[pid]||{})[y]||{},d=document.getElementById("dlg");if(!pl)return;
var ks=Object.keys(c),ln=ks.map(function(k){var e=c[k],al=D.AL[pid+"|"+y+"|"+k];return'<div style="margin:8px 0"><span class="ixs"><i style="background:'+e.f.col+'"></i><b>'+esc(e.f.nom)+"</b></span>"+(e.per?' <span class="mut">(reste en place)</span>':"")+(al?'<div class="bd">⚠️ Déjà présente '+(al==1?"l’année précédente":"il y a "+al+" ans")+" dans cette parcelle (délai conseillé : "+D.gap+" ans).</div>":"")+'<div class="mut">'+e.all.map(function(p){return esc(em(p.nom)+" "+p.nom)+" ("+fd(p.date)+")"}).join(" · ")+"</div></div>"}).join("");
d.innerHTML="<h3>"+esc(pl.nom)+" · "+y+"</h3>"+(ln||'<div class="mut">Aucune plantation enregistrée cette année-là.</div>')+'<div class="row"><button type="button" data-rhgo="'+pid+'">Ouvrir le plan de la parcelle</button><button type="button" class="pri" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
document.addEventListener("click",function(e){var c=e.target.closest("[data-rh]");if(c){var k=c.dataset.rh.split(":");rhDlg(k[0],+k[1]);return}var g=e.target.closest("[data-rhgo]");if(g){document.getElementById("dlg").close();TOP.sel=+g.dataset.rhgo||g.dataset.rhgo;TOP.ed=null;tab="jardin";jv="plan";draw();window.scrollTo(0,0)}});
var _rot93=rotation;rotation=function(){var h=_rot93(),k="</h2></div>",i=h.indexOf(k);if(i<0)return h;return h.slice(0,i+k.length)+rhCard()+'<div class="sh" style="margin-top:20px"><h3>Plan de rotation à remplir</h3></div>'+h.slice(i+k.length)};
/* ===== Budget en un coup d'œil : anneau par catégorie + cumul mois par mois ===== */
function bgCol(c){var i=CATS.indexOf(c);return CC[i<0?CC.length-1:i]}
function bgNice(v){if(v<=0)return 10;var e=Math.pow(10,Math.floor(Math.log(v)/Math.LN10)),f=v/e,n=f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10;return n*e}
function bgHero(){var y=byr,all=S.depenses||[],D=all.filter(function(d){return+d.date.slice(0,4)==y}),prev=all.filter(function(d){return+d.date.slice(0,4)==y-1}).reduce(function(s,d){return s+d.mt},0);
if(!D.length)return'<div class="card" style="margin-bottom:12px"><h3 style="margin-bottom:6px">Budget en un coup d’œil</h3><div class="empty">Aucune dépense en '+y+". Ajoutez-en avec le bouton ci-dessus.</div></div>";
var tot=0,cat={},mo=[],i;for(i=0;i<12;i++)mo.push({t:0,c:{}});D.forEach(function(d){var m=+d.date.slice(5,7)-1;tot+=d.mt;cat[d.cat]=(cat[d.cat]||0)+d.mt;mo[m].t+=d.mt;mo[m].c[d.cat]=(mo[m].c[d.cat]||0)+d.mt});
var cs=Object.keys(cat).sort(function(a,b){return cat[b]-cat[a]}),R=48,C0=2*Math.PI*R,off=0,ring='<svg viewBox="0 0 140 140" class="dn" style="max-width:160px" role="img" aria-label="Dépenses par catégorie"><g transform="rotate(-90 70 70)"><circle cx="70" cy="70" r="'+R+'" fill="none" stroke="var(--line)" stroke-width="17" opacity=".5"/>'+cs.map(function(c){var l=cat[c]/tot*C0,g=cs.length>1?Math.min(2.2,l*.3):0,s='<circle cx="70" cy="70" r="'+R+'" fill="none" stroke="'+bgCol(c)+'" stroke-width="17" stroke-dasharray="'+Math.max(.1,l-g)+" "+(C0-l+g)+'" stroke-dashoffset="'+(-off)+'"><title>'+esc(c)+" : "+eur(cat[c])+"</title></circle>";off+=l;return s}).join("")+'</g><text x="70" y="68" text-anchor="middle" style="font-size:14px;font-weight:800;fill:var(--ink)">'+eur(tot)+'</text><text x="70" y="84" text-anchor="middle" style="font-size:8.5px;fill:var(--mute)">dépensé en '+y+"</text></svg>";
var leg='<div class="lgd" style="flex-direction:column;margin:0;gap:6px">'+cs.map(function(c){return'<span><i style="background:'+bgCol(c)+'"></i><b>'+esc(c)+"</b> · "+eur(cat[c])+' <span class="mut">('+Math.round(cat[c]/tot*100)+" %)</span></span>"}).join("")+"</div>";
var cur=y==now.getFullYear()?now.getMonth():11,cum=[],run=0;for(i=0;i<12;i++){run+=mo[i].t;cum.push(run)}
var stp=bgNice(tot/4),nst=Math.max(2,Math.ceil(tot/stp-1e-9)),mx=stp*nst,L=40,T=14,W=312,Hh=150,sx=W/12,sy=function(v){return T+Hh-v/mx*Hh},s='<svg viewBox="0 0 360 200" width="100%" role="img" aria-label="Dépenses mois par mois et cumul">';
for(i=0;i<=nst;i++){var v=stp*i;s+='<line x1="'+L+'" y1="'+sy(v)+'" x2="'+(L+W)+'" y2="'+sy(v)+'" stroke="var(--line)" stroke-width="1"'+(i?' stroke-dasharray="3 3"':"")+'/><text x="'+(L-5)+'" y="'+(sy(v)+3)+'" text-anchor="end" style="font-size:9px;fill:var(--mute)">'+Math.round(v*10)/10+"</text>"}
mo.forEach(function(m,k){var x=L+k*sx+3,w=sx-6,yb=T+Hh;if(k==cur&&y==now.getFullYear())s+='<rect x="'+(L+k*sx)+'" y="'+T+'" width="'+sx+'" height="'+Hh+'" fill="var(--leaf2)" opacity=".6"/>';cs.forEach(function(c){var v=m.c[c];if(!v)return;var hh=v/mx*Hh;yb-=hh;s+='<rect x="'+x+'" y="'+yb+'" width="'+w+'" height="'+hh+'" fill="'+bgCol(c)+'" opacity=".85"><title>'+esc(ixml(k))+" · "+esc(c)+" : "+eur(v)+"</title></rect>"});s+='<text x="'+(x+w/2)+'" y="'+(T+Hh+13)+'" text-anchor="middle" style="font-size:9px;font-weight:'+(k==cur&&y==now.getFullYear()?800:400)+';fill:var(--mute)">'+esc(ixml(k))+"</text>"});
var pts=[];for(i=0;i<=cur;i++)pts.push([L+i*sx+sx/2,sy(cum[i])]);
if(pts.length){s+='<path d="M'+pts[0][0]+" "+(T+Hh)+" L"+pts.map(function(p){return p[0]+" "+p[1]}).join(" L")+" L"+pts[pts.length-1][0]+" "+(T+Hh)+' Z" fill="var(--leaf)" opacity=".12"/><polyline points="'+pts.map(function(p){return p[0]+","+p[1]}).join(" ")+'" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'+pts.map(function(p,k){return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(k==pts.length-1?4.2:2.6)+'" fill="var(--card)" stroke="var(--ink)" stroke-width="1.8"><title>Cumul fin '+esc(ixml(k))+" : "+eur(cum[k])+"</title></circle>"}).join("");var lp=pts[pts.length-1],ax=Math.min(lp[0],L+W-30);s+='<text x="'+ax+'" y="'+Math.max(10,lp[1]-9)+'" text-anchor="middle" style="font-size:10px;font-weight:800;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:3px">'+eur(cum[cur])+"</text>"}
s+="</svg>";
var big=D.slice().sort(function(a,b){return b.mt-a.mt})[0],bm=0;mo.forEach(function(m,k){if(m.t>mo[bm].t)bm=k});var nm=cur+1,delta=prev?Math.round((tot-prev)/prev*100):null;
var st=function(a,b){return'<div class="stat"><b>'+a+"</b><span>"+b+"</span></div>"};
return'<div class="card" style="margin-bottom:12px"><h3 style="margin-bottom:8px">Budget en un coup d’œil · '+y+'</h3><div class="gd" style="justify-content:center">'+ring+leg+'</div><h4 style="margin:16px 0 4px;font-size:.9rem;color:var(--mute);font-weight:600">Dépenses par mois et cumul</h4>'+s+'<div class="lgd" style="justify-content:center;margin-top:2px"><span><i style="background:var(--ink);height:3px;margin-bottom:3px"></i>Cumul</span><span><i style="background:var(--mute)"></i>Dépenses du mois (couleurs = catégories)</span></div><div class="stats" style="grid-template-columns:repeat(2,1fr);margin-top:10px">'+st(eur(tot/nm),"par mois en moyenne")+st(mo[bm].t?esc(ixml(bm)):"—","mois le plus cher"+(mo[bm].t?" ("+eur(mo[bm].t)+")":""))+st(big?eur(big.mt):"—","plus grosse dépense"+(big?" · "+esc(big.nom||big.cat):""))+st(delta==null?"—":(delta>0?"+":"")+delta+" %",delta==null?"pas de données en "+(y-1):"par rapport à "+(y-1)+" ("+eur(prev)+")")+"</div></div>"}
var _vbd93=V.budget;V.budget=function(){var h=_vbd93();if(bv=="bilan")return h;var k='<div class="stats"',i=h.indexOf(k);return i<0?h:h.slice(0,i)+bgHero()+h.slice(i)};

var _dr93=draw;draw=function(){_dr93();document.querySelectorAll("table.rh").forEach(function(t){var w=t.parentNode;if(w)w.scrollLeft=w.scrollWidth})};

/* ===== Que planter ici ? : suggestions pour une parcelle ===== */

var SGR=[],SGMEM={};
function sgWhen(c,f){var m=MO,n=m%12+1,a=c[2]||[],t=c[3]||[],tr=f.tr||[],L=[[m,0,"maintenant"],[n,1,"le mois prochain"]];for(var i=0;i<L.length;i++){var mm=L[i][0],k=L[i][1],lab=L[i][2];if(t.indexOf(mm)>-1)return{k:k,tx:"Semis en pleine terre "+lab};if(a.indexOf(mm)>-1)return{k:k,tx:"Semis à l’abri "+lab+(tr.length?" · repiquage "+mt(tr):"")};if(tr.indexOf(mm)>-1)return{k:k,tx:"À repiquer "+lab}}return null}
function sgSpot(p,nom,pl,rel){var lg=p.lg||4,lo=p.lo||3,poly=tpShapeM(p),r=tpDiam(nom)/2,d=(CP&&CP.d)||1.5,mx=Math.min(r,lg/2),my=Math.min(r,lo/2),st=Math.max(.15,r/2,Math.max(lg,lo)/40),best=null;
for(var y=my;y<=lo-my+1e-6;y+=st)for(var x=mx;x<=lg-mx+1e-6;x+=st){if(!tpIn([x,y],poly))continue;var ok=true,bad=[],good=[];
for(var i=0;i<pl.length;i++){var o=pl[i],dist=Math.hypot(x-o.x/100*lg,y-o.y/100*lo),ro=tpDiam(o.nom)/2;if(dist<r+ro-1e-6){ok=false;break}if(dist-r-ro<=d){var rl=rel[o.id];if(rl=="bad")bad.push(o);else if(rl=="good")good.push(o)}}
if(!ok)continue;var sc=good.length*2-bad.length*5;if(!best||sc>best.sc)best={x:x,y:y,bad:bad,good:good,sc:sc}}return best}
function sgNames(a){var s={},o=[];a.forEach(function(x){if(!s[FK(x.nom)]){s[FK(x.nom)]=1;o.push(x.nom)}});return o.join(", ")}
function sgEval(p,c,X){var nom=c[0],f=getF(nom),fam=tpFam(nom),pros=[],cons=[],ex=[],sc=50,w=sgWhen(c,f);
if(!w){if(!X.all)return null;w={k:2,tx:"Hors saison (semis : "+mt((c[2]||[]).concat(c[3]||[]).sort(function(a,b){return a-b}))+")"};sc-=18}else sc+=w.k==0?22:8;
if(fam.id){var last=0,ever=0;Object.keys(X.H[p.id]||{}).forEach(function(y){var cc=X.H[p.id][y][fam.id];if(!cc||cc.per)return;y=+y;if(y<X.y0){ever=Math.max(ever,y);if(y>X.y0-X.gap)last=Math.max(last,y)}});
if(last)ex.push("Rotation : "+fam.nom+" déjà cultivées ici en "+last+" (délai conseillé : "+X.gap+" ans)");else{pros.push(ever?"Rotation respectée ("+fam.nom+" ici en "+ever+")":"Rotation : "+fam.nom+" jamais cultivées ici");sc+=ever?8:10}}
var sn=["plein soleil","la mi-ombre","l’ombre"],so=["léger","moyen","lourd","humide"];
if(p.sun!=null&&(f.sun||[]).some(Boolean)){if(sunFit(f,p.sun)){pros.push("Convient à "+sn[p.sun]);sc+=8}else ex.push("Ne convient pas à "+sn[p.sun])}
if(p.sol!=null&&(f.sol||[]).some(Boolean)){if(f.sol[p.sol]){pros.push("Sol "+so[p.sol]+" adapté");sc+=5}else{cons.push("Sol "+so[p.sol]+" peu adapté");sc-=10}}
var rel={},badAll=[];X.pl.forEach(function(o){var k=nom+"|"+o.nom,v=X.vc[k]||(X.vc[k]=verdict(nom,o.nom).lvl);rel[o.id]=v=="bad"||v=="mixed"?"bad":v=="good"?"good":null;if(rel[o.id]=="bad")badAll.push(o)});
var sp=sgSpot(p,nom,X.pl,rel);
if(!sp){cons.push("Plus de place libre pour cette plante");sc-=30}else{if(sp.bad.length)ex.push("Mauvais voisin de "+sgNames(sp.bad)+" (aucune place à l’écart)");else if(badAll.length)pros.push("Placée à l’écart de "+sgNames(badAll));if(sp.good.length){pros.push("Bon voisin de "+sgNames(sp.good));sc+=Math.min(3,sp.good.length)*8}}
if(X.pl.some(function(o){return FK(o.nom)==FK(nom)})){cons.push("Déjà plantée ici (succession possible)");sc-=8}
var gv=gsHas(nom);if(gv){pros.push("Graines en stock ("+gv+")");sc+=6}var dm=tpDiam(nom),cap=Math.floor(Math.max(0,X.free)*.85/(dm*dm));if(sp&&cap>=30)pros.push("Beaucoup de place libre");else if(sp&&cap>=2)pros.push("Place pour environ "+cap+" plants");
return{nom:nom,e:c[1],sc:sc,w:w,pros:pros,cons:cons,ex:ex,sp:sp}}
function sgCompute(p){var pl=tpPlants(p),y0=now.getFullYear(),D=rhData(),key=[p.id,p.sun,p.sol,TOP.sugAll?1:0,MO,(S.pairs||[]).length,(S.stock||[]).map(function(x){return x.nom+x.qty}).join(""),pl.map(function(o){return o.id+":"+o.x+":"+o.y+":"+o.nom}).join(",")].join("|");
if(SGMEM.key==key)return SGMEM.res;
var area=tpArea(tpShapeM(p)),used=pl.reduce(function(s,o){var r=tpDiam(o.nom)/2;return s+Math.PI*r*r},0),X={pl:pl,y0:y0,H:D.H,gap:D.gap,all:TOP.sugAll,vc:{},free:area-used},ok=[],no=[];
C.filter(function(c){return!isOff(c[0],y0)}).forEach(function(c){var r=sgEval(p,c,X);if(!r)return;(r.ex.length?no:ok).push(r)});
ok.sort(function(a,b){return b.sc-a.sc});no.sort(function(a,b){return b.sc-a.sc});SGMEM={key:key,res:{ok:ok,no:no}};return SGMEM.res}
function sgCard(r,i,kind){var lab=r.sc>=85?["Excellent","a"]:r.sc>=68?["Bon","a"]:["Possible","b"];
return'<div class="sgc '+kind+(TOP.ghost==r.nom?" gh":"")+'"><div class="sgh" data-sg="ghost:'+i+'"><b>'+esc(r.e+" "+r.nom)+"</b>"+(kind=="ok"?'<span class="sgs '+lab[1]+'">'+lab[0]+"</span>":"")+'</div><div class="mut">'+esc(r.w.tx)+'</div><div class="sgp">'+r.pros.map(function(x){return'<span class="g">✅ '+esc(x)+"</span>"}).join("")+r.cons.map(function(x){return'<span class="w">⚠️ '+esc(x)+"</span>"}).join("")+r.ex.map(function(x){return'<span class="w">🚫 '+esc(x)+"</span>"}).join("")+'</div><div class="row">'+(kind=="ok"?'<button type="button" class="pri" data-sg="plant:'+i+'">Planter ici</button>':"")+'<button type="button" data-sg="sow:'+i+'">Semer</button><button type="button" data-wf="'+esc(r.nom)+'">Fiche</button></div></div>'}
function sgPanel(p){var R=sgCompute(p),n=TOP.sugN||6,chip=function(k,l,on){return'<button type="button" class="'+(on?"pri":"")+'" data-sg="'+k+'">'+l+"</button>"};SGR=R.ok.concat(R.no);
var h='<div class="card" style="margin-top:10px"><div class="sh"><h3>💡 Que planter ici ?</h3><button type="button" class="ghost" data-sg="close">Fermer</button></div><div class="mut">Selon la saison, la rotation, les voisins déjà plantés, la place libre et les conditions de la parcelle.</div>'+
'<div class="tpb"><span class="mut">Exposition :</span>'+[["☀️ Plein soleil",0],["⛅ Mi-ombre",1],["☁️ Ombre",2]].map(function(x){return chip("sun:"+x[1],x[0],p.sun===x[1])}).join("")+chip("sun:n","Non précisée",p.sun==null)+'</div><div class="tpb"><span class="mut">Sol :</span>'+["Léger","Moyen","Lourd","Humide"].map(function(x,i){return chip("sol:"+i,x,p.sol===i)}).join("")+chip("sol:n","Non précisé",p.sol==null)+'</div><div class="tpb">'+chip("all",TOP.sugAll?"✔ Toute l’année":"Voir aussi hors saison",TOP.sugAll)+"</div>";
h+=R.ok.length?R.ok.slice(0,n).map(function(r,i){return sgCard(r,i,"ok")}).join("")+(R.ok.length>n?'<div class="tpb" style="justify-content:center"><button type="button" data-sg="more">Voir '+Math.min(6,R.ok.length-n)+" suggestion"+(R.ok.length-n>1?"s":"")+" de plus</button></div>":""):'<div class="empty">Rien à proposer pour l’instant avec ces conditions'+(TOP.sugAll?"":" (essayez « Voir aussi hors saison »)")+".</div>";
if(R.no.length)h+='<details class="sgd"><summary>🚫 À éviter ici ('+R.no.length+')</summary>'+R.no.slice(0,12).map(function(r,i){return sgCard(r,R.ok.length+i,"no")}).join("")+"</details>";
return h+"</div>"}
function sgGhostSVG(p,sc){var r=SGR.filter(function(x){return x.nom==TOP.ghost})[0];if(!r||!r.sp)return"";var d=tpDiam(r.nom),f=tpFam(r.nom),P=IXS,fs=Math.max(d*.72,15/sc);
return'<g opacity=".9"><circle cx="'+r.sp.x+'" cy="'+r.sp.y+'" r="'+d/2+'" fill="'+f.col+'" fill-opacity=".18" stroke="'+f.col+'" stroke-width="2.4" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/><text x="'+r.sp.x+'" y="'+(r.sp.y+fs*.34)+'" text-anchor="middle" style="font-size:'+fs+'px">'+esc(r.e)+'</text><text x="'+r.sp.x+'" y="'+(r.sp.y-d/2-5/sc)+'" text-anchor="middle" style="font-size:'+10.5/sc+'px;font-weight:800;fill:'+P.leaf+";paint-order:stroke;stroke:"+P.card+";stroke-width:"+3/sc+'px">ici ?</text></g>'}
document.addEventListener("click",function(e){var b=e.target.closest("[data-sg]");if(!b)return;var k=b.dataset.sg.split(":"),a=k[0],v=k[1],p=S.parcelles.filter(function(x){return x.id==TOP.sel})[0];if(!p)return;
if(a=="open"){TOP.sug=!TOP.sug;TOP.ghost=null;TOP.sugN=6}else if(a=="close"){TOP.sug=false;TOP.ghost=null}
else if(a=="sun"){p.sun=v=="n"?null:+v;save()}else if(a=="sol"){p.sol=v=="n"?null:+v;save()}
else if(a=="all"){TOP.sugAll=!TOP.sugAll;TOP.sugN=6}else if(a=="more"){TOP.sugN=(TOP.sugN||6)+6}
else if(a=="ghost"){var r=SGR[+v];TOP.ghost=r&&TOP.ghost!=r.nom?r.nom:null}
else if(a=="sow"){var r2=SGR[+v];if(r2)newSemis(r2.nom);return}
else if(a=="plant"){var r3=SGR[+v];if(!r3)return;var o={id:uid(),nom:r3.nom,pid:p.id,date:TODAY};if(r3.sp){o.x=+(r3.sp.x/(p.lg||4)*100).toFixed(1);o.y=+(r3.sp.y/(p.lo||3)*100).toFixed(1)}S.plants.push(o);save();TOP.ghost=null;toast(r3.e+" "+r3.nom+" ajouté à "+p.nom+".")}
tpRefresh()});

/* ===== Stock de graines et liste de courses ===== */

var GSV={oignon:1,echalote:1,panais:1,salsifis:1,poireau:2,persil:2,ciboulette:2,mais:2,carotte:3,celeri:3,laitue:3,epinard:3,poivron:3,piment:3,haricot:3,pois:3,feve:3,coriandre:3,aneth:3,fenouil:3,roquette:3,betterave:4,radis:4,navet:4,chou:4,brocoli:4,chicoree:4,mache:4,tomate:4,aubergine:4,tournesol:4,courgette:5,concombre:5,melon:5,pasteque:5,potiron:5,courge:5,basilic:5,capucine:5},
GSU=["sachet(s)","graines","g"],GSS={hz:8,tab:"stock",sort:"exp",q:""},GSR=[];
function gsKey(n){return nrm(String(n)).trim()}
function gsList(){return S.stock=S.stock||[]}
function gsOf(nom){var k=gsKey(nom);return gsList().filter(function(x){return gsKey(x.nom)==k})}
function gsMo(d){return new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{month:"short",year:"numeric"})}
function gsEst(it){if(it.exp||!it.buy)return null;var k=gsKey(it.nom),y=null;Object.keys(GSV).some(function(w){if(k.indexOf(w)>-1){y=GSV[w];return true}});if(!y)return null;var d=new Date(it.buy+"T12:00:00");d.setFullYear(d.getFullYear()+y);return iso(d)}
function gsExp(it){return it.exp||gsEst(it)}
function gsSt(it){var e=gsExp(it);if(!e)return{k:"none"};var d=diff(e),est=!it.exp;return{k:d<0?"bad":d<=90?"warn":"ok",d:d,e:e,est:est,t:d<0?"Périmé depuis "+gsMo(e):d<=30?"Expire dans "+d+" j":d<=90?"Expire en "+gsMo(e):"Valable jusqu’à "+gsMo(e)}}
function gsHas(nom){var n=0,u="";gsOf(nom).forEach(function(x){if(+x.qty>0&&gsSt(x).k!="bad"){n+=+x.qty;u=x.unit}});return n?n+" "+u:""}
function gsStep(u){return u=="graines"?10:u=="g"?5:1}
function gsCard(it){var st=gsSt(it),c=crop(it.nom),e=c?c[1]:fem(it.nom),empty=!(+it.qty>0),cls=empty?"gs-e":st.k,st2=c?'<div class="gsm">'+M.map(function(m,i){var a=c[2].indexOf(i+1)>-1,t=c[3].indexOf(i+1)>-1;return'<i class="'+(a&&t?"at":a?"a":t?"t":"")+(i+1==MO?" cur":"")+'" title="'+esc(m)+'">'+esc(m[0].toUpperCase())+"</i>"}).join("")+'</div><div class="mut" style="font-size:.75rem">Semis '+(c[2].length?"à l’abri : "+esc(mt(c[2])):"")+(c[2].length&&c[3].length?" · ":"")+(c[3].length?"pleine terre : "+esc(mt(c[3])):"")+"</div>":"";
return'<div class="gsc '+cls+'"><div class="gsh"><div><b>'+esc(e+" "+it.nom)+"</b>"+(it.var?' <span class="mut">'+esc(it.var)+"</span>":"")+(it.src?'<div class="mut" style="font-size:.76rem">'+esc(it.src)+"</div>":"")+'</div><span class="gb '+(empty?"bad":st.k)+'">'+esc(empty?"Vide — à racheter":st.k=="none"?"Péremption inconnue":(st.est?"≈ ":"")+st.t)+'</span></div><div class="gsq"><button type="button" data-gs="dec:'+it.id+'">−</button><b>'+esc(String(it.qty))+" "+esc(it.unit||"")+'</b><button type="button" data-gs="inc:'+it.id+'">+</button></div>'+st2+'<div class="row" style="margin-top:6px"><button type="button" data-gs="sow:'+it.id+'">Semer</button><button type="button" data-gs="edit:'+it.id+'">Modifier</button></div></div>'}
function gsCards(){var q=gsKey(GSS.q||""),L=gsList().filter(function(x){return!q||gsKey(x.nom+" "+(x.var||"")+" "+(x.src||"")).indexOf(q)>-1});
L.sort(function(a,b){if(GSS.sort=="nom")return gsKey(a.nom)<gsKey(b.nom)?-1:1;var ea=gsExp(a)||"9999",eb=gsExp(b)||"9999";return ea<eb?-1:ea>eb?1:0});
return L.length?L.map(gsCard).join(""):'<div class="empty">'+(gsList().length?"Aucun résultat.":"Aucune graine enregistrée. Touchez « ＋ Ajouter des graines ».")+"</div>"}
function gsStock(){var L=gsList(),n=function(f){return L.filter(f).length},bad=n(function(x){return+x.qty>0&&gsSt(x).k=="bad"}),warn=n(function(x){return+x.qty>0&&gsSt(x).k=="warn"}),ok=n(function(x){return+x.qty>0&&(gsSt(x).k=="ok"||gsSt(x).k=="none")}),vide=n(function(x){return!(+x.qty>0)});
return'<div class="gst"><div><b>'+ok+"</b><span>valables</span></div><div><b>"+warn+"</b><span>bientôt périmées</span></div><div><b>"+bad+"</b><span>périmées</span></div><div><b>"+vide+"</b><span>vides</span></div></div>"+'<div class="tpb"><button type="button" class="pri" data-gs="add">＋ Ajouter des graines</button><button type="button" class="'+(GSS.sort=="exp"?"pri":"")+'" data-gs="sort:exp">Par péremption</button><button type="button" class="'+(GSS.sort=="nom"?"pri":"")+'" data-gs="sort:nom">Par plante</button></div>'+'<input type="search" id="gsq" placeholder="Rechercher une plante, une variété…" value="'+esc(GSS.q)+'" style="width:100%;margin:2px 0 6px"><div id="gsl">'+gsCards()+"</div><div class=\"mut\">Les dates marquées ≈ sont des estimations indicatives d’après la durée de conservation habituelle de l’espèce et la date d’achat. Le stock de graines diminue tout seul quand vous créez un semis avec un nombre de graines.</div>"}
/* --- liste de courses --- */
function gsNeed(c,weeks){var a=c[2]||[],t=c[3]||[];for(var i=0;i<=weeks*7;i++){var d=addD(TODAY,i),m=+d.slice(5,7);if(a.indexOf(m)>-1||t.indexOf(m)>-1)return d}return null}
function gsRows(){var y=now.getFullYear(),rows=[],skip=S.gskip||{};C.filter(function(c){return!isOff(c[0],y)}).forEach(function(c){var nd=gsNeed(c,GSS.hz);if(!nd)return;var k=FK(c[0]),es=gsOf(c[0]),valid=es.filter(function(x){return+x.qty>0&&(!gsExp(x)||gsExp(x)>=nd)}),withQty=es.filter(function(x){return+x.qty>0}),st,why,cls;
if(valid.length){st="ok";why="En stock : "+gsHas(c[0]);cls="ok"}else if(withQty.length){var allbad=withQty.every(function(x){return gsSt(x).k=="bad"});st="exp";why=allbad?"Stock périmé":"Périmé avant le semis ("+gsMo(withQty.map(gsExp).sort().pop())+")";cls="bad"}else if(es.length){st="vide";why="Stock vide";cls="bad"}else{st="none";why="Pas de stock";cls="warn"}
var grows=[].concat(S.semis||[],S.plants||[],S.recoltes||[]).some(function(x){return x.date&&FK(x.nom)==k&&+x.date.slice(0,4)>=y-1}),sown=(S.semis||[]).some(function(s){return FK(s.nom)==k&&s.date&&diff(s.date)>=-45&&diff(s.date)<=0}),dd=diff(nd);
rows.push({nom:c[0],e:c[1],c:c,key:k+"|"+y,st:st,why:why,cls:cls,grows:grows,sown:sown,skipped:!!skip[k+"|"+y],need:nd,when:dd<=0?"à semer maintenant":"à semer dans "+(dd<14?dd+" j":Math.round(dd/7)+" sem."),win:(c[2].length?"Semis à l’abri : "+mt(c[2]):"")+(c[2].length&&c[3].length?" · ":"")+(c[3].length?"pleine terre : "+mt(c[3]):"")})});return rows}
function gsRow(r,i){var dn=(S.gdone||{})[r.key];return'<div class="gsr'+(dn?" dn":"")+'"><label><input type="checkbox" data-gs="tick:'+i+'"'+(dn?" checked":"")+"> <b>"+esc(r.e+" "+r.nom)+'</b> <span class="gb '+r.cls+'">'+esc(r.why)+'</span></label><div class="mut" style="margin-left:28px">'+esc(r.win)+" · "+esc(r.when)+'</div><div class="row" style="margin-left:28px"><button type="button" data-gs="addstock:'+i+'">＋ Au stock</button><button type="button" data-gs="skip:'+i+'">Pas cette année</button></div></div>'}
function gsBuy(){var R=gsRows();GSR=R;var buy=R.filter(function(r){return r.st!="ok"&&!r.sown&&!r.skipped&&r.grows}),ideas=R.filter(function(r){return r.st!="ok"&&!r.sown&&!r.skipped&&!r.grows}),have=R.filter(function(r){return r.st=="ok"}),sown=R.filter(function(r){return r.sown&&r.st!="ok"}),sk=R.filter(function(r){return r.skipped}),man=S.courses||[],ix=function(r){return GSR.indexOf(r)};
var h='<div class="tpb"><span class="mut">Semis à prévoir dans :</span>'+[4,8,12].map(function(w){return'<button type="button" class="'+(GSS.hz==w?"pri":"")+'" data-gs="hz:'+w+'">'+w+" semaines</button>"}).join("")+'</div><div class="mut">D’après les périodes de semis de votre calendrier, comparées à votre stock (quantité et péremption).</div>';
h+='<div class="card" style="margin-top:8px"><div class="sh"><h3>🛒 À acheter</h3><span class="mut">'+buy.length+"</span></div>"+(buy.length?buy.map(function(r){return gsRow(r,ix(r))}).join(""):'<div class="mut">Rien à acheter pour les '+GSS.hz+" prochaines semaines. 🎉</div>")+"</div>";
h+='<div class="card" style="margin-top:8px"><div class="sh"><h3>Autres achats</h3><button type="button" data-gs="mnew">＋ Ajouter</button></div>'+(man.length?man.map(function(m){return'<div class="gsr m'+(m.done?" dn":"")+'"><label><input type="checkbox" data-gs="mtick:'+m.id+'"'+(m.done?" checked":"")+"> <b>"+esc(m.t)+'</b></label><button type="button" class="ghost" data-gs="mdel:'+m.id+'">×</button></div>'}).join(""):'<div class="mut">Terreau, pots, tuteurs, filets… ajoutez ce qu’il vous faut.</div>')+"</div>";
if(ideas.length)h+='<details class="sgd" style="margin-top:8px"><summary>💡 Idées de votre calendrier ('+ideas.length+')</summary><div class="mut">Plantes de saison que vous n’avez pas cultivées récemment.</div>'+ideas.map(function(r){return gsRow(r,ix(r))}).join("")+"</details>";
if(have.length)h+='<details class="sgd"><summary>✅ Déjà en stock ('+have.length+')</summary>'+have.map(function(r){return'<div class="gsr"><b>'+esc(r.e+" "+r.nom)+'</b> <span class="gb ok">'+esc(r.why)+'</span><div class="mut">'+esc(r.win)+"</div></div>"}).join("")+"</details>";
if(sown.length)h+='<details class="sgd"><summary>🌱 Déjà semé récemment ('+sown.length+')</summary>'+sown.map(function(r){return'<div class="gsr"><b>'+esc(r.e+" "+r.nom)+'</b> <span class="mut">semé récemment</span></div>'}).join("")+"</details>";
if(sk.length)h+='<div class="mut" style="margin-top:6px">'+sk.length+' plante(s) ignorée(s) cette année. <button type="button" class="ghost" data-gs="unskip">Les réafficher</button></div>';
h+='<div class="tpb" style="margin-top:10px"><button type="button" class="pri" data-gs="share">📤 Partager / copier la liste</button><button type="button" data-gs="print">🖨️ Imprimer</button></div>';return h}
function gsText(){var R=GSR.length?GSR:gsRows(),buy=R.filter(function(r){return r.st!="ok"&&!r.sown&&!r.skipped&&r.grows&&!(S.gdone||{})[r.key]}),man=(S.courses||[]).filter(function(m){return!m.done}),L=["Liste de courses — graines (semis dans les "+GSS.hz+" semaines)",""];
buy.forEach(function(r){L.push("☐ "+r.nom+" — "+r.why.toLowerCase()+" ("+r.when+")")});if(man.length){L.push("","Autres achats :");man.forEach(function(m){L.push("☐ "+m.t)})}if(!buy.length&&!man.length)L.push("Rien à acheter.");return L.join("\n")}
function gsView(){var t=GSS.tab,bt='<div class="row" style="justify-content:flex-start;margin:0 0 10px"><button class="'+(t=="stock"?"pri":"")+'" data-gs="tab:stock">📦 Mon stock</button><button class="'+(t=="buy"?"pri":"")+'" data-gs="tab:buy">🛒 À acheter</button></div>';return'<div id="gsv">'+bt+(t=="buy"?gsBuy():gsStock())+"</div>"}
/* --- dialogues, actions --- */
function gsDlg(o,pre){var p=pre||{};F(o?"Modifier les graines":"Ajouter des graines",[{k:"nom",l:"Plante",t:"text",v:val(o,"nom",p.nom||""),list:1,r:1},{k:"var",l:"Variété (facultatif)",t:"text",v:val(o,"var","")},{k:"qty",l:"Quantité",t:"number",v:val(o,"qty",1),r:1},{k:"unit",l:"Unité",t:"select",o:GSU.map(function(x){return[x,x]}),v:val(o,"unit","sachet(s)")},{k:"exp",l:"À utiliser avant (date indiquée sur le sachet)",t:"date",v:val(o,"exp","")},{k:"buy",l:"Acheté le",t:"date",v:val(o,"buy",TODAY)},{k:"src",l:"Fournisseur (facultatif)",t:"text",v:val(o,"src","")},{k:"note",l:"Remarque",t:"text",v:val(o,"note","")}].concat(o?[]:[{k:"cost",l:"Prix payé (€, facultatif — ajouté aux dépenses « Graines »)",t:"number",v:""}]),function(r){r.qty=+r.qty;var c=+r.cost;delete r.cost;put("stock",o,r);if(c&&!o)addDep(c,"Graines",r.nom+(r.var?" ("+r.var+")":""),r.buy||TODAY);if(S.gdone)delete S.gdone[FK(r.nom)+"|"+now.getFullYear()];GSS.tab="stock"},del("stock",o))}
function gsBy(id){return gsList().filter(function(x){return x.id==id})[0]}
function gsPrint(){var R=GSR.length?GSR:gsRows(),buy=R.filter(function(r){return r.st!="ok"&&!r.sown&&!r.skipped&&r.grows}),man=S.courses||[],box=document.getElementById("prt");if(!box){box=document.createElement("div");box.id="prt";document.body.appendChild(box)}
box.innerHTML='<div class="h"><div><h1>Liste de courses</h1><div class="meta">Graines pour les '+GSS.hz+" prochaines semaines · "+new Date().toLocaleDateString("fr-FR")+"</div></div></div><h2>Graines</h2>"+(buy.length?"<table class=\"cal\">"+buy.map(function(r){return"<tr><td class=\"l\">☐ "+esc(r.e+" "+r.nom)+"</td><td class=\"l\">"+esc(r.why)+"</td><td class=\"l\">"+esc(r.win)+"</td></tr>"}).join("")+"</table>":"<p>Rien à acheter.</p>")+(man.length?"<h2>Autres achats</h2><table class=\"cal\">"+man.map(function(m){return'<tr><td class="l">☐ '+esc(m.t)+"</td></tr>"}).join("")+"</table>":"");
var fired=0,t=document.title,de=document.documentElement;window.addEventListener("beforeprint",function(){fired=1},{once:true});var done=function(){de.classList.remove("printing");document.title=t;box.innerHTML=""};window.addEventListener("afterprint",done,{once:true});de.classList.add("printing");document.title="Liste de courses";try{window.print()}catch(e){}
setTimeout(function(){document.title=t;if(!fired){done();toast("L’impression n’est pas disponible dans cet affichage. Ouvrez le fichier directement dans votre navigateur.")}},1500)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-gs]");if(!b)return;var k=b.dataset.gs.split(":"),a=k[0],v=k[1],rf=function(){draw()};
if(a=="tab"){GSS.tab=v;rf()}else if(a=="sort"){GSS.sort=v;rf()}else if(a=="hz"){GSS.hz=+v;rf()}
else if(a=="add"){gsDlg(null)}else if(a=="edit"){gsDlg(gsBy(v))}
else if(a=="sow"){var it=gsBy(v);if(it)newSemis(it.nom)}
else if(a=="inc"||a=="dec"){var x=gsBy(v);if(x){x.qty=Math.max(0,(+x.qty||0)+(a=="inc"?1:-1)*gsStep(x.unit));save();rf()}}
else if(a=="tick"){var r=GSR[+v];if(r){S.gdone=S.gdone||{};if(S.gdone[r.key])delete S.gdone[r.key];else S.gdone[r.key]=1;save();rf()}}
else if(a=="skip"){var r2=GSR[+v];if(r2){S.gskip=S.gskip||{};S.gskip[r2.key]=1;save();rf()}}
else if(a=="unskip"){var y=now.getFullYear();Object.keys(S.gskip||{}).forEach(function(q){if(q.slice(-4)==y)delete S.gskip[q]});save();rf()}
else if(a=="addstock"){var r3=GSR[+v];if(r3)gsDlg(null,{nom:r3.nom})}
else if(a=="mnew"){F("Ajouter un achat",[{k:"t",l:"Quoi ?",t:"text",v:"",r:1}],function(r){S.courses=S.courses||[];S.courses.push({id:uid(),t:r.t,done:false})})}
else if(a=="mtick"){var m=(S.courses||[]).filter(function(q){return q.id==v})[0];if(m){m.done=!m.done;save();rf()}}
else if(a=="mdel"){S.courses=(S.courses||[]).filter(function(q){return q.id!=v});save();rf()}
else if(a=="share"){var t=gsText();if(navigator.share){navigator.share({title:"Liste de courses",text:t}).catch(function(){})}else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast("Liste copiée : collez-la dans vos notes ou un message.")},function(){toast("Copie impossible sur cet appareil.")})}else toast("Copie impossible sur cet appareil.")}
else if(a=="print"){gsPrint()}
else if(a=="go"){tab="suivi";sv="graines";GSS.tab=v||"stock";draw();window.scrollTo(0,0)}});
document.addEventListener("input",function(e){if(e.target.id=="gsq"){GSS.q=e.target.value;var l=document.getElementById("gsl");if(l)l.innerHTML=gsCards()}});
var _put94=put;put=function(a,o,r){var nw=!o;_put94(a,o,r);if(a=="semis"&&nw)gsConsume(r)};
function gsConsume(r){var es=gsOf(r.nom).filter(function(x){return+x.qty>0}).sort(function(a,b){return(gsExp(a)||"9999")<(gsExp(b)||"9999")?-1:1});if(!es.length)return;var n=+r.qty||0,e=es[0];if(e.unit=="graines"&&n>0){e.qty=Math.max(0,+e.qty-n);toast("Stock de "+r.nom+" : "+e.qty+" graines restantes.")}else toast("Pensez à ajuster votre stock de "+r.nom+" ("+e.qty+" "+e.unit+").")}
var _vsu94=V.suivi;V.suivi=function(){var h=_vsu94(),k="📈 Frise</button></div>",i=h.indexOf(k);if(i<0)return h;var head=h.slice(0,i)+'📈 Frise</button><button class="'+(sv=="graines"?"pri":"")+'" data-sv="graines">📦 Graines</button></div>';return sv=="graines"?head+gsView():head+h.slice(i+k.length)};
function gsHome(){var L=gsList().filter(function(x){return+x.qty>0}),bad=L.filter(function(x){return gsSt(x).k=="bad"}).length,warn=L.filter(function(x){return gsSt(x).k=="warn"}).length,h0=GSS.hz;GSS.hz=6;var R=gsRows();GSS.hz=h0;var buy=R.filter(function(r){return r.st!="ok"&&!r.sown&&!r.skipped&&r.grows}).length;if(!bad&&!warn&&!buy)return"";
return'<div class="card" style="margin-top:12px"><div class="sh"><h3>📦 Graines</h3><button type="button" class="ghost" data-gs="go:stock">Ouvrir</button></div>'+(buy?'<div>🛒 <b>'+buy+"</b> à acheter pour les 6 prochaines semaines</div>":"")+(warn?"<div>⚠️ <b>"+warn+"</b> sachet"+(warn>1?"s":"")+" bientôt périmé"+(warn>1?"s":"")+"</div>":"")+(bad?"<div>❌ <b>"+bad+"</b> sachet"+(bad>1?"s":"")+" périmé"+(bad>1?"s":"")+"</div>":"")+(buy?'<div class="row" style="justify-content:flex-start;margin-top:6px"><button type="button" data-gs="go:buy">Voir la liste de courses</button></div>':"")+"</div>"}
var _vh94=V.home;V.home=function(){var h=_vh94(),g=gsHome();if(!g)return h;var i=h.indexOf('<div class="hg">');return i<0?h:h.slice(0,i)+g+h.slice(i)};

/* ===== Plan enrichi : éléments fixes, rose des vents, zoom, ombres ===== */

var ELT={house:{n:"Maison",e:"🏠",w:8,h:6,ht:6,rot:0},shed:{n:"Abri / cabane",e:"🛖",w:2.5,h:2,ht:2.5,rot:0},tree:{n:"Arbre",e:"🌳",r:2,ht:6},water:{n:"Puits / point d’eau",e:"💧",r:.5},pond:{n:"Zone d’eau",e:"💦",poly:1},stream:{n:"Cours d’eau (ruisseau)",e:"🌊",wd:1.2,open:1},compost:{n:"Compost",e:"♻️",w:1.2,h:1.2,rot:0},path:{n:"Allée",e:"🛤️",wd:.9,open:1},hedge:{n:"Haie",e:"🌿",wd:.9,ht:1.8,open:1},wall:{n:"Mur / clôture",e:"🧱",wd:.2,ht:1.8,open:1}},
SMD=[15,46,74,105,135,166,196,227,258,288,319,349],PSUB={etang:["Étang","🦆"],mare:["Mare","🐸"],bassin:["Bassin","💧"],riviere:["Rivière","🌊"],puits:["Puits","🪣"],autre:["Zone d’eau","💦"]};
Object.assign(TOP,{shade:false,sm:now.getMonth(),sh:14,z:{},vb0:{}});
function tpNorth(){var n=parseFloat(S.north);return isNaN(n)?0:n}
function tpLat(){var l=parseFloat(S.lat);return isNaN(l)?46:Math.max(-66,Math.min(66,l))}
function sunPos(day,hour){var d=23.44*Math.sin(2*Math.PI/365*(284+day))*Math.PI/180,f=tpLat()*Math.PI/180,H=(hour-12)*15*Math.PI/180,E=-Math.cos(d)*Math.sin(H),N=Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.sin(f)*Math.cos(H),U=Math.sin(d)*Math.sin(f)+Math.cos(d)*Math.cos(f)*Math.cos(H);return{E:E,N:N,el:Math.asin(Math.max(-1,Math.min(1,U)))*180/Math.PI,az:(Math.atan2(E,N)*180/Math.PI+360)%360}}
function tpDirV(E,N){var t=tpNorth()*Math.PI/180;return[E*Math.cos(t)+N*Math.sin(t),E*Math.sin(t)-N*Math.cos(t)]}
function hull(P){P=P.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});var cr=function(o,a,b){return(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])},lo=[],up=[],i;for(i=0;i<P.length;i++){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],P[i])<=0)lo.pop();lo.push(P[i])}for(i=P.length-1;i>=0;i--){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],P[i])<=0)up.pop();up.push(P[i])}up.pop();lo.pop();return lo.concat(up)}
function elRect(e){var w=e.w||1,h=e.h||1,t=(e.rot||0)*Math.PI/180,c=Math.cos(t),s=Math.sin(t);return[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(function(q){return[e.x+q[0]*c-q[1]*s,e.y+q[0]*s+q[1]*c]})}
function elCirc(c,r,n){var a=[];n=n||16;for(var i=0;i<n;i++){var t=i/n*Math.PI*2;a.push([c.x+r*Math.cos(t),c.y+r*Math.sin(t)])}return a}
function elBox(e){var t=ELT[e.k]||{};if((t.open||t.poly)&&e.pts){var xs=e.pts.map(function(q){return q[0]}),ys=e.pts.map(function(q){return q[1]}),w=e.wd||1;return{x0:Math.min.apply(null,xs)-w,x1:Math.max.apply(null,xs)+w,y0:Math.min.apply(null,ys)-w,y1:Math.max.apply(null,ys)+w}}var R=e.r||Math.hypot(e.w||1,e.h||1)/2;return{x0:e.x-R,x1:e.x+R,y0:e.y-R,y1:e.y+R}}
function tpCasters(){var c=[];(S.elems||[]).forEach(function(e){var ht=e.ht||0;if(!(ht>0))return;if(e.k=="house"||e.k=="shed")c.push({pts:[elRect(e)],ht:ht});else if(e.k=="tree")c.push({pts:[elCirc(e,e.r||2)],ht:ht});else if((e.k=="hedge"||e.k=="wall")&&e.pts&&e.pts.length>1){var sg=[];for(var i=0;i<e.pts.length-1;i++){var a=e.pts[i],b=e.pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*(e.wd||.5)/2,ny=dx/L*(e.wd||.5)/2;sg.push([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]])}c.push({pts:sg,ht:ht})}});
S.plants.forEach(function(x){var p=S.parcelles.filter(function(q){return q.id==x.pid})[0];if(!p||x.x==null)return;var f=getF(x.nom),h=parseFloat(f.h)||0,w=parseFloat(f.w)||0;if(h>=2&&w>0&&/arbre|arbuste/i.test((f.fo||[]).join(" ")))c.push({pts:[elCirc({x:(p.gx||0)+x.x/100*(p.lg||4),y:(p.gy||0)+x.y/100*(p.lo||3)},w/2,10)],ht:h})});return c}
function tpShadows(day,hour,cas){var sp=sunPos(day,hour);if(sp.el<2)return[];var hv=Math.hypot(sp.E,sp.N)||1,dv=tpDirV(-sp.E/hv,-sp.N/hv),out=[];cas.forEach(function(c){var L=Math.min(c.ht/Math.tan(sp.el*Math.PI/180),c.ht*8),vx=dv[0]*L,vy=dv[1]*L;c.pts.forEach(function(poly){out.push(hull(poly.concat(poly.map(function(q){return[q[0]+vx,q[1]+vy]}))))})});return out}
function tpShadeInner(){if(!TOP.shade)return"";var cas=tpCasters(),sh=tpShadows(SMD[TOP.sm],TOP.sh,cas),p=S.parcelles.filter(function(x){return x.id==TOP.sel})[0],tr=p?"translate("+(-(p.gx||0))+" "+(-(p.gy||0))+")":"";return'<g transform="'+tr+'"><g opacity=".3">'+sh.map(function(pl){return'<polygon points="'+tpPts(pl)+'" fill="#0E1A12"/>'}).join("")+"</g></g>"}
function tpShadeG(){return'<g id="tpsh" style="pointer-events:none">'+tpShadeInner()+"</g>"}
var SHM={};
function tpSunH(p,day){tpLayout();var key=[p.id,p.lg,p.lo,p.gx,p.gy,JSON.stringify(p.shape||0),JSON.stringify(S.elems||[]),tpLat(),tpNorth(),S.plants.length,day].join("|");if(SHM[key]!=null)return SHM[key];var lg=p.lg||4,lo=p.lo||3,poly=tpShapeM(p),st=Math.max(.35,Math.max(lg,lo)/14),pts=[];for(var y=st/2;y<lo;y+=st)for(var x=st/2;x<lg;x+=st)if(tpIn([x,y],poly))pts.push([(p.gx||0)+x,(p.gy||0)+y]);var tot=0;if(pts.length){var cas=tpCasters();for(var h=4;h<=21;h+=.5){if(sunPos(day,h).el<4)continue;var sh=tpShadows(day,h,cas),n=0;pts.forEach(function(q){if(!sh.some(function(pl){return tpIn(q,pl)}))n++});tot+=.5*n/pts.length}}return SHM[key]=tot}
function tpSunHours(p){var D=[["Hiver","21 déc.",355],["Printemps / automne","21 mars",80],["Été","21 juin",172]],H=D.map(function(d){return tpSunH(p,d[2])}),mx=Math.max(14,Math.max.apply(null,H)),sug=H[1]>=6?0:H[1]>=3?1:2,ne=(S.elems||[]).length;
return'<details class="sgd" style="margin-top:8px"><summary>☀️ Ensoleillement estimé de cette parcelle</summary>'+D.map(function(d,i){return'<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;font-size:.85rem"><span>'+d[0]+' <span class="mut">('+d[1]+')</span></span><b>≈ '+tpN(H[i])+' h</b></div><div style="height:9px;border-radius:5px;background:var(--line)"><div style="height:9px;border-radius:5px;width:'+Math.round(H[i]/mx*100)+'%;background:linear-gradient(90deg,#F2B21A,#E58F1A)"></div></div></div>'}).join("")+'<div class="mut" style="margin-top:6px">Heures de soleil direct d’après les maisons, arbres, haies et murs de votre plan ('+ne+" élément"+(ne>1?"s":"")+"), la latitude "+tpLat()+"° et l’orientation réglée. Estimation indicative.</div>"+'<div class="tpb"><span>Exposition estimée : <b>'+["plein soleil","mi-ombre","ombre"][sug]+'</b></span><button type="button" data-sn="apply:'+sug+'">L’utiliser pour « Que planter ici ? »</button></div></details>'}
function tpCompass(a){return["vers le nord","vers le nord-est","vers l’est","vers le sud-est","vers le sud","vers le sud-ouest","vers l’ouest","vers le nord-ouest"][Math.round(a/45)%8]}
function tpSunRead(){var sp=sunPos(SMD[TOP.sm],TOP.sh),h=Math.floor(TOP.sh),mn=TOP.sh%1?"30":"00";return h+" h "+mn+" (heure solaire) · "+(sp.el>0?"soleil à "+Math.round(sp.el)+"° au-dessus de l’horizon, "+tpCompass(sp.az):"le soleil est couché")}
function tpSunCard(){var on=TOP.shade,mo=[];for(var i=0;i<12;i++)mo.push('<option value="'+i+'"'+(TOP.sm==i?" selected":"")+">"+new Date(2000,i,15).toLocaleDateString("fr-FR",{month:"long"})+"</option>");
return'<div class="card sunc" style="margin-top:8px;padding:10px"><div class="tpb" style="margin:0"><button type="button" class="'+(on?"pri":"")+'" data-sn="toggle">☀️ Ombres</button>'+(on?'<select data-sn="month" style="padding:8px">'+mo.join("")+"</select>":"")+'<button type="button" data-sn="rose">🧭 Orientation</button></div>'+(on?'<div style="margin-top:8px"><input type="range" min="5" max="21" step="0.5" value="'+TOP.sh+'" data-sn="hour"><div class="mut" id="tpsr">'+tpSunRead()+"</div></div>":'<div class="mut" style="margin-top:6px">Affiche l’ombre des maisons, arbres, haies et murs selon la saison et l’heure.</div>')+"</div>"}
function tpRoseSVG(a){var t=a==null?tpNorth():a,P=IXS,c=32,s='<svg viewBox="0 0 64 64" width="100%" height="100%"><g transform="rotate('+t+' 32 32)"><polygon points="32,11 37,32 27,32" fill="'+P.tom+'"/><polygon points="32,53 37,32 27,32" fill="'+P.mute+'" opacity=".5"/></g>';
[["N",0,P.tom],["E",90,P.mute],["S",180,P.mute],["O",270,P.mute]].forEach(function(l){var q=ixpol(c,c,26,t+l[1]);s+='<text x="'+q[0]+'" y="'+q[1]+'" text-anchor="middle" dy=".35em" style="font-size:8.5px;font-weight:800;fill:'+l[2]+'">'+l[0]+"</text>"});
if(a==null&&TOP.shade){var sp=sunPos(SMD[TOP.sm],TOP.sh);if(sp.el>0){var q=ixpol(c,c,16,t+sp.az);s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="4.2" fill="#F2B21A" stroke="#fff" stroke-width="1"/>'}}return s+"</svg>"}
function tpRose(){return'<div class="rose" id="tprose" data-sn="rose" title="Orientation du plan">'+tpRoseSVG()+"</div>"}
function tpZoomBtns(){return'<div class="tzm"><button type="button" data-zm="in" aria-label="Zoom avant">＋</button><button type="button" data-zm="out" aria-label="Zoom arrière">−</button><button type="button" data-zm="reset" aria-label="Vue entière">⤢</button></div>'}
function tpNorthDlg(){var d=document.getElementById("dlg"),a=tpNorth();d.innerHTML='<h3>🧭 Orientation du plan</h3><div class="mut">Dans quelle direction se trouve le <b>nord</b> sur votre plan ? Cela sert à la rose des vents et au calcul des ombres.</div><div style="display:flex;gap:14px;align-items:center;margin:10px 0"><div id="nrv" style="width:84px;height:84px;flex:none;border-radius:50%;background:var(--card)"></div><div style="flex:1"><input type="range" id="nra" min="0" max="359" value="'+Math.round(a)+'" style="width:100%"><div><b id="nrt"></b> <span class="mut">(sens horaire depuis le haut du plan)</span></div></div></div><div class="tpb">'+[["Nord en haut",0],["Nord à droite",90],["Nord en bas",180],["Nord à gauche",270]].map(function(x){return'<button type="button" data-nr="'+x[1]+'">'+x[0]+"</button>"}).join("")+'</div><label>Latitude de votre jardin (°, nord positif)<input type="number" id="nrl" step="0.1" value="'+tpLat()+'" style="display:block;width:100%;margin-top:4px;padding:9px 10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit"></label><div class="mut">Par défaut 46° (centre de la France). Les ombres sont calculées en heure solaire : midi = soleil au plus haut.</div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-nr="ok">Enregistrer</button></div>';
var upd=function(){var v=+d.querySelector("#nra").value;d.querySelector("#nrt").textContent=v+"°";d.querySelector("#nrv").innerHTML=tpRoseSVG(v)};upd();d.querySelector("#nra").oninput=upd;
d.onclick=function(e){var b=e.target.closest("[data-nr]");if(!b)return;if(b.dataset.nr=="ok"){S.north=+d.querySelector("#nra").value;var l=parseFloat(d.querySelector("#nrl").value);if(!isNaN(l))S.lat=Math.max(-66,Math.min(66,l));d.onclick=null;d.close();save();tpRefresh()}else{d.querySelector("#nra").value=b.dataset.nr;upd()}};d.showModal()}
/* --- éléments fixes --- */
function rotH(e,h,sc,mode){if(!mode.dr)return"";var y=-h/2-24/sc,r=11/sc;return'<line x1="0" y1="'+(-h/2)+'" x2="0" y2="'+y+'" stroke="#3F7F3F" stroke-width="1.8" vector-effect="non-scaling-stroke"/><g data-dr="rot:'+e.id+'"><circle cx="0" cy="'+y+'" r="'+r*1.8+'" fill="rgba(0,0,0,0)"/><circle cx="0" cy="'+y+'" r="'+r+'" fill="'+IXS.card+'" stroke="#3F7F3F" stroke-width="2.2" vector-effect="non-scaling-stroke"/><text x="0" y="'+(y+r*.4)+'" text-anchor="middle" style="font-size:'+r*1.3+'px;font-weight:800;fill:#3F7F3F;pointer-events:none">↻</text></g>'}
function elSVG(e,sc,mode){var P=IXS,t=ELT[e.k]||{},at=mode.dr&&!t.open?'data-dr="el:'+e.id+'" ':mode.tap?'data-tap="el:'+e.id+'" ':"",halo="paint-order:stroke;stroke:"+P.card+";stroke-width:"+3/sc+"px;",lab=function(y){return e.name?'<text x="0" y="'+y+'" text-anchor="middle" style="'+halo+"font-size:"+11/sc+"px;font-weight:700;fill:"+P.ink+'">'+esc(ixcut(e.name,16))+"</text>":""},fs=function(r){return Math.max(Math.min(r*.9,1.6),13/sc)};
if(t.open){var pts=(e.pts||[]).map(function(q){return q[0]+","+q[1]}).join(" "),w=e.wd||.5,st={path:["#C9B78F","#E4D8B8"],hedge:["#3F7F3F","#5FA55F"],wall:["#6E6E6E","#9A9A9A"],stream:["#3D86B8","#7DB7E0"]}[e.k],wm=Math.max(w,2.5/sc);return'<g '+at+'><polyline points="'+pts+'" fill="none" stroke="'+st[0]+'" stroke-width="'+(wm+(e.k=="path"?.12:0))+'" stroke-linecap="round" stroke-linejoin="round"/><polyline points="'+pts+'" fill="none" stroke="'+st[1]+'" stroke-width="'+wm*(e.k=="wall"?.55:.8)+'" stroke-linecap="round" stroke-linejoin="round"'+(e.k=="hedge"?' stroke-dasharray="'+w*.5+" "+w*.35+'"':"")+'/>'+(mode.tap?'<polyline points="'+pts+'" fill="none" stroke="rgba(0,0,0,0)" stroke-width="'+Math.max(w,16/sc)+'" stroke-linecap="round"/>':"")+"</g>"}
if(t.poly&&e.pts&&e.pts.length>2){var xs=e.pts.map(function(q){return q[0]}),ys=e.pts.map(function(q){return q[1]}),bx0=Math.min.apply(null,xs),bx1=Math.max.apply(null,xs),by0=Math.min.apply(null,ys),by1=Math.max.apply(null,ys),cx=(bx0+bx1)/2,cy=(by0+by1)/2,sb=PSUB[e.sub]||PSUB.etang,pp=e.pts.map(function(q){return q[0]+","+q[1]}).join(" "),big=Math.min(bx1-bx0,by1-by0)*sc>=34,nm=e.name||sb[0];return'<g '+at+'transform="translate(0 0)"><polygon points="'+pp+'" fill="#7DB7E0" fill-opacity=".85" stroke="#3D86B8" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'+(big?'<text x="'+cx+'" y="'+(cy-2/sc)+'" text-anchor="middle" style="font-size:'+Math.max(Math.min(Math.min(bx1-bx0,by1-by0)*.35,1.6),14/sc)+'px">'+sb[1]+"</text>":"")+'<text x="'+cx+'" y="'+(cy+(big?15/sc:4/sc))+'" text-anchor="middle" style="'+halo+"font-size:"+11/sc+"px;font-weight:700;fill:"+P.ink+'">'+esc(ixcut(nm,16))+(big?" · "+tpN(tpArea(e.pts))+" m²":"")+"</text></g>"}
var o='<g '+at+'transform="translate('+e.x+" "+e.y+')">';
if(e.k=="house"||e.k=="shed"){var w2=e.w||1,h2=e.h||1,col=e.k=="house"?["#D8B590","#8B6A47"]:["#C2AC88","#7B6A4F"];o+='<g data-rg="'+e.id+'" transform="rotate('+(e.rot||0)+')"><rect x="'+-w2/2+'" y="'+-h2/2+'" width="'+w2+'" height="'+h2+'" fill="'+col[0]+'" stroke="'+col[1]+'" stroke-width="2" vector-effect="non-scaling-stroke"/><line x1="'+-w2/2+'" y1="0" x2="'+w2/2+'" y2="0" stroke="'+col[1]+'" stroke-width="1.2" opacity=".6" vector-effect="non-scaling-stroke"/>'+rotH(e,h2,sc,mode)+'</g><text y="'+fs(Math.min(w2,h2)/2)*.34+'" text-anchor="middle" style="font-size:'+fs(Math.min(w2,h2)/2)+'px">'+t.e+"</text>"+lab(Math.min(w2,h2)/2+13/sc)}
else if(e.k=="tree"){var r=e.r||2;o+='<circle r="'+r+'" fill="#5C9E5C" fill-opacity=".5" stroke="#3F7F3F" stroke-width="2" vector-effect="non-scaling-stroke"/><circle r="'+r*.6+'" fill="#7DBB7D" fill-opacity=".45"/><circle r="'+Math.max(.1,2.5/sc)+'" fill="#7A5A3C"/>'+(r*sc>16?'<text y="'+fs(r)*.34+'" text-anchor="middle" style="font-size:'+fs(r)+'px">'+t.e+"</text>":"")+lab(r+13/sc)}
else if(e.k=="water"){var r2=e.r||.5;o+='<circle r="'+r2+'" fill="#7DB7E0" fill-opacity=".85" stroke="#3D86B8" stroke-width="2" vector-effect="non-scaling-stroke"/><text y="'+fs(r2)*.34+'" text-anchor="middle" style="font-size:'+fs(r2)+'px">'+t.e+"</text>"+lab(r2+13/sc)}
else if(e.k=="compost"){var w3=e.w||1,h3=e.h||1;o+='<g data-rg="'+e.id+'" transform="rotate('+(e.rot||0)+')"><rect x="'+-w3/2+'" y="'+-h3/2+'" width="'+w3+'" height="'+h3+'" rx="'+Math.min(w3,h3)*.12+'" fill="#A58B6B" stroke="#6E5A40" stroke-width="2" vector-effect="non-scaling-stroke"/>'+rotH(e,h3,sc,mode)+'</g><text y="'+fs(Math.min(w3,h3)/2)*.34+'" text-anchor="middle" style="font-size:'+fs(Math.min(w3,h3)/2)+'px">'+t.e+"</text>"+lab(Math.min(w3,h3)/2+13/sc)}
return o+"</g>"}
function elLayer(base,sc,p,mode){var tr=p?'<g transform="translate('+-(p.gx||0)+" "+-(p.gy||0)+')" style="pointer-events:none">':"<g>",o="";(S.elems||[]).forEach(function(e){var open=!!(ELT[e.k]||{}).open;if(base?!open:open)return;o+=elSVG(e,sc,p?{}:mode)});return o?tr+o+"</g>":""}
function elTap(id){var e=(S.elems||[]).filter(function(x){return x.id==id})[0];if(!e)return;if((ELT[e.k]||{}).open||(ELT[e.k]||{}).poly){TOP.ed={kind:"path",id:e.id,pts:e.pts.map(function(q){return[q[0],q[1]]}),sel:null,draw:false,open:!!(ELT[e.k]||{}).open,box:tpBox(e.pts)};tpRefresh()}else elDlg(e)}
function elFields(e){var t=e.k,f=[{k:"name",l:"Nom (facultatif)",t:"text",v:e.name||""}];if(t=="pond")f.push({k:"sub",l:"Type de zone d’eau",t:"select",o:Object.keys(PSUB).map(function(k){return[k,PSUB[k][1]+" "+PSUB[k][0]]}),v:e.sub||"etang"});if(t=="house"||t=="shed"||t=="compost")f.push({k:"w",l:"Largeur (m)",t:"number",v:e.w,r:1},{k:"h",l:"Longueur (m)",t:"number",v:e.h,r:1},{k:"rot",l:"Rotation (°)",t:"number",v:e.rot||0});if(t=="tree"||t=="water")f.push({k:"r",l:t=="tree"?"Rayon de la couronne (m)":"Rayon (m)",t:"number",v:e.r,r:1});if(t=="path"||t=="hedge"||t=="wall"||t=="stream")f.push({k:"wd",l:"Largeur (m)",t:"number",v:e.wd,r:1});if(t=="house"||t=="shed"||t=="tree"||t=="hedge"||t=="wall")f.push({k:"ht",l:"Hauteur (m) — sert au calcul des ombres",t:"number",v:e.ht||0});return f}
function elDlg(e){F((ELT[e.k].e+" "+ELT[e.k].n),elFields(e),function(r){["w","h","rot","r","wd","ht"].forEach(function(k){if(r[k]!==undefined&&r[k]!=="")r[k]=+r[k];else delete r[k]});put("elems",e,r)},del("elems",e));elRotUI(e)}
function elRotUI(e){var d=document.getElementById("dlg"),i=d.querySelector('input[name="rot"]');if(!i)return;var lb=i.closest("label"),row=document.createElement("div");row.className="tpb";row.innerHTML=[["↺ 90°",-90],["↺ 15°",-15],["↻ 15°",15],["↻ 90°",90]].map(function(x){return'<button type="button" data-rq="'+x[1]+'">'+x[0]+"</button>"}).join("")+'<span class="mut" style="font-size:.78rem">ou, sur le plan, tirez la poignée ↻</span>';lb.after(row);row.onclick=function(ev){var b=ev.target.closest("[data-rq]");if(!b)return;ev.preventDefault();i.value=(((Math.round(+i.value||0)+ +b.dataset.rq)%360)+360)%360}}
function elAdd(k){var t=ELT[k],b=tpBounds(0),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,e={id:uid(),k:k,name:""};["w","h","r","ht","rot","wd"].forEach(function(q){if(t[q]!=null)e[q]=t[q]});
if(t.poly){var rx=Math.max(.8,Math.min(2.2,(b.x1-b.x0)*.15)),ry=rx*.64;e.sub="etang";e.pts=[];for(var ii=0;ii<20;ii++){var tt=ii/20*Math.PI*2;e.pts.push([+(cx+rx*Math.cos(tt)).toFixed(2),+(cy+ry*Math.sin(tt)).toFixed(2)])}}else if(t.open)e.pts=[[cx-3,cy],[cx+3,cy]].map(function(q){return[+q[0].toFixed(2),+q[1].toFixed(2)]});else{e.x=+cx.toFixed(2);e.y=+cy.toFixed(2)}
S.elems=S.elems||[];S.elems.push(e);save();TOP.sel=null;if(t.open||t.poly){TOP.mv=false;TOP.ed={kind:"path",id:e.id,pts:e.pts.map(function(q){return[q[0],q[1]]}),sel:null,draw:false,open:!!t.open,box:tpBox(e.pts)}}else{TOP.mv=true;toast(t.n+" ajouté(e) au centre du plan : glissez-le(la) pour le placer, touchez-le(la) pour régler sa taille.")}document.getElementById("dlg").close();tpRefresh()}
function elAddDlg(){var d=document.getElementById("dlg");d.innerHTML='<h3>Ajouter un élément au plan</h3><div class="mut">Les maisons, abris, arbres, haies et murs projettent une ombre. Les allées, haies, murs, cours d’eau et zones d’eau (étang, bassin, mare, rivière, puits…) se tracent point par point : déplacez les coins, touchez « + » sur un côté pour en ajouter.</div><div class="tpb">'+Object.keys(ELT).map(function(k){return'<button type="button" data-el="add:'+k+'">'+ELT[k].e+" "+ELT[k].n+"</button>"}).join("")+'</div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
/* --- éditeur de forme (version avec tracés ouverts) --- */
function tpEdInner(sc){var E=TOP.ed,P=IXS,r=7/sc,h=13/sc,n=E.pts.length,s=(E.open?'<polyline points="'+tpPts(E.pts)+'" fill="none" stroke="'+P.leaf+'" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>':'<polygon points="'+tpPts(E.pts)+'" fill="'+P.leaf2+'" fill-opacity=".55" stroke="'+P.leaf+'" stroke-width="2.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>');
E.pts.forEach(function(q,i){if(E.open&&i==n-1)return;var nx=E.pts[(i+1)%n];if(Math.hypot(nx[0]-q[0],nx[1]-q[1])*sc<30)return;var mx=(q[0]+nx[0])/2,my=(q[1]+nx[1])/2;s+='<g data-dr="mid:'+i+'"><circle cx="'+mx+'" cy="'+my+'" r="'+h+'" fill="rgba(0,0,0,0)"/><circle cx="'+mx+'" cy="'+my+'" r="'+r*.62+'" fill="'+P.card+'" stroke="'+P.leaf+'" stroke-width="1.6" vector-effect="non-scaling-stroke"/></g>'});
E.pts.forEach(function(q,i){s+='<g data-dr="vtx:'+i+'"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+h+'" fill="rgba(0,0,0,0)"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+r+'" fill="'+(E.sel===i?P.tom:P.leaf)+'" stroke="'+P.card+'" stroke-width="2" vector-effect="non-scaling-stroke"/></g>'});return s}
function tpEdTop(){var E=TOP.ed,el=E.kind=="path"?(S.elems||[]).filter(function(x){return x.id==E.id})[0]:null;return'<div class="card" style="padding:10px"><div class="tpb" style="margin:0;justify-content:space-between"><span><b>'+(E.kind=="terrain"?"Forme du terrain":E.kind=="path"?(el?ELT[el.k].e+" "+ELT[el.k].n:"Tracé"):"Forme de la parcelle")+'</b> <span class="mut" id="tparea"></span></span><span><button type="button" data-tp="edcancel">Annuler</button> <button type="button" class="pri" data-tp="edok">Terminer</button></span></div>'+(E.kind=="path"?'<div class="tpb" style="margin:8px 0 0"><button type="button" data-el="props:'+E.id+'">'+(el&&(ELT[el.k]||{}).poly?"Nom et type":"Largeur, hauteur, nom")+'</button><button type="button" data-el="del:'+E.id+'">Supprimer</button></div>':"")+"</div>"}
function tpEdBot(){var E=TOP.ed,pr=E.open?"":Object.keys(TPRESET).map(function(k){return'<button type="button" data-tp="pre:'+k+'">'+TPRESET[k][0]+"</button>"}).join("");
return'<div class="card" style="padding:10px;margin-top:8px"><div class="mut">Glissez un point pour déplacer un coin · touchez le « + » d’un côté pour ajouter un coin · touchez un point puis « Supprimer le point » pour l’enlever.</div>'+(pr?'<div class="tpb">'+pr+"</div>":"")+'<div class="tpb"><button type="button" data-tp="draw" class="'+(E.draw?"pri":"")+'">✏️ '+(E.draw?"Touchez pour poser les points… (terminer)":"Dessiner point par point")+'</button><button type="button" data-tp="delpt"'+(E.sel==null||E.pts.length<=(E.open?2:3)?" disabled":"")+">Supprimer le point</button></div></div>"}
function tpCommit(){var E=TOP.ed;if(!E||E.pts.length<(E.open?2:3)){TOP.ed=null;return}tpLayout();
if(E.kind=="terrain"){S.terrain={pts:E.pts.map(function(q){return[+q[0].toFixed(2),+q[1].toFixed(2)]})}}
else if(E.kind=="path"){var el=(S.elems||[]).filter(function(x){return x.id==E.id})[0];if(el)el.pts=E.pts.map(function(q){return[+q[0].toFixed(2),+q[1].toFixed(2)]})}
else{var p=S.parcelles.filter(function(x){return x.id==E.id})[0];if(p){var lg=p.lg||4,lo=p.lo||3,b=tpBox(E.pts),nl=Math.max(.3,b.x1-b.x0),nh=Math.max(.3,b.y1-b.y0);
S.plants.filter(function(x){return x.pid==p.id&&x.x!=null}).forEach(function(x){var mx=x.x/100*lg-b.x0,my=x.y/100*lo-b.y0;x.x=+Math.max(0,Math.min(100,mx/nl*100)).toFixed(1);x.y=+Math.max(0,Math.min(100,my/nh*100)).toFixed(1)});
p.shape=E.pts.map(function(q){return[+((q[0]-b.x0)/nl).toFixed(4),+((q[1]-b.y0)/nh).toFixed(4)]});p.gx=+((p.gx||0)+b.x0).toFixed(2);p.gy=+((p.gy||0)+b.y0).toFixed(2);p.lg=+nl.toFixed(2);p.lo=+nh.toFixed(2)}}
TOP.ed=null;save()}
/* --- zoom au pincement, déplacement, boutons --- */
function tpZ(key,vb0){TOP.vb0[key]=vb0.slice();var z=TOP.z[key];if(!z||z.k<=1.02)return vb0;var w=vb0[2]/z.k,h=vb0[3]/z.k,cx=Math.max(vb0[0]+w/2,Math.min(vb0[0]+vb0[2]-w/2,z.cx)),cy=Math.max(vb0[1]+h/2,Math.min(vb0[1]+vb0[3]-h/2,z.cy));return[cx-w/2,cy-h/2,w,h]}
function tpVB(s){var b=s.viewBox.baseVal;return[b.x,b.y,b.width,b.height]}
function tpZset(s,vb){s.setAttribute("viewBox",vb.map(function(v){return+v.toFixed(4)}).join(" "))}
function tpZclamp(key,vb){var v0=TOP.vb0[key];if(!v0)return vb;var w=Math.max(v0[2]/8,Math.min(vb[2],v0[2])),h=w*v0[3]/v0[2],x=Math.max(v0[0],Math.min(v0[0]+v0[2]-w,vb[0])),y=Math.max(v0[1],Math.min(v0[1]+v0[3]-h,vb[1]));return[x,y,w,h]}
function tpZend(s,key){var v0=TOP.vb0[key],vb=tpVB(s),k=v0[2]/vb[2];if(k<=1.02)delete TOP.z[key];else TOP.z[key]={k:k,cx:vb[0]+vb[2]/2,cy:vb[1]+vb[3]/2};tpRefresh()}
function tpPost(){var s=document.querySelector("svg[data-tps]");if(!s)return;var key=TOP.sel?"d"+TOP.sel:"ov",z=TOP.z[key];s.dataset.zk=key;s.dataset.z=z&&z.k>1.02?"1":"0"}
var PTS={},PZ=null,TPW2=0;
document.addEventListener("pointerdown",function(e){var s=e.target.closest&&e.target.closest("svg[data-tps]");if(!s)return;PTS[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(PTS);
if(ids.length>=2){DR=null;var a=PTS[ids[0]],b=PTS[ids[1]],r=s.getBoundingClientRect(),vb=tpVB(s),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;PZ={svg:s,type:"pinch",d0:Math.hypot(a.x-b.x,a.y-b.y)||1,vb:vb,ids:ids.slice(0,2),m0:[vb[0]+(mx-r.left)/r.width*vb[2],vb[1]+(my-r.top)/r.height*vb[3]]}}
else if(!e.target.closest("[data-dr]")&&s.dataset.z=="1"&&!ZP){var r2=s.getBoundingClientRect();PZ={svg:s,type:"pan",vb:tpVB(s),sx:e.clientX,sy:e.clientY,w:r2.width,h:r2.height}}});
document.addEventListener("pointermove",function(e){if(PTS[e.pointerId]){PTS[e.pointerId].x=e.clientX;PTS[e.pointerId].y=e.clientY}if(!PZ)return;var key=PZ.svg.dataset.zk||"ov",r=PZ.svg.getBoundingClientRect();
if(PZ.type=="pinch"){var a=PTS[PZ.ids[0]],b=PTS[PZ.ids[1]];if(!a||!b)return;var f=(Math.hypot(a.x-b.x,a.y-b.y)||1)/PZ.d0,w=PZ.vb[2]/f,h=w*PZ.vb[3]/PZ.vb[2],mx=(a.x+b.x)/2,my=(a.y+b.y)/2;tpZset(PZ.svg,tpZclamp(key,[PZ.m0[0]-(mx-r.left)/r.width*w,PZ.m0[1]-(my-r.top)/r.height*h,w,h]))}
else if(PZ.type=="pan"){if(!PZ.moved&&Math.hypot(e.clientX-PZ.sx,e.clientY-PZ.sy)<4)return;PZ.moved=true;tpZset(PZ.svg,tpZclamp(key,[PZ.vb[0]-(e.clientX-PZ.sx)/PZ.w*PZ.vb[2],PZ.vb[1]-(e.clientY-PZ.sy)/PZ.h*PZ.vb[3],PZ.vb[2],PZ.vb[3]]))}});
var ZP=null;
function tpPEnd(e){delete PTS[e.pointerId];if(PZ){var Z=PZ;if(Z.type=="pinch"){if(Z.ids.indexOf(String(e.pointerId))>-1){PZ=null;ZP={svg:Z.svg,key:Z.svg.dataset.zk||"ov"}}}else{PZ=null;if(Z.moved)ZP={svg:Z.svg,key:Z.svg.dataset.zk||"ov"}}}
if(ZP&&!Object.keys(PTS).length){var q=ZP;ZP=null;if(q.svg.isConnected)tpZend(q.svg,q.key)}}
document.addEventListener("pointerup",tpPEnd);document.addEventListener("pointercancel",tpPEnd);
document.addEventListener("wheel",function(e){var s=e.target.closest&&e.target.closest("svg[data-tps]");if(!s||!e.ctrlKey)return;e.preventDefault();var key=s.dataset.zk||"ov",vb=tpVB(s),r=s.getBoundingClientRect(),f=Math.exp(-e.deltaY*.01),w=vb[2]/f,h=w*vb[3]/vb[2],fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;tpZset(s,tpZclamp(key,[vb[0]+fx*vb[2]-fx*w,vb[1]+fy*vb[3]-fy*h,w,h]));clearTimeout(TPW2);TPW2=setTimeout(function(){tpZend(s,key)},250)},{passive:false});
function tpZoomBy(f){var s=document.querySelector("svg[data-tps]");if(!s)return;var key=s.dataset.zk||"ov",v0=TOP.vb0[key];if(!v0)return;var vb=tpVB(s),k=Math.max(1,Math.min(8,v0[2]/vb[2]*f));if(k<=1.02)delete TOP.z[key];else TOP.z[key]={k:k,cx:vb[0]+vb[2]/2,cy:vb[1]+vb[3]/2};tpRefresh()}
function tpLive(){var g=document.getElementById("tpsh");if(g)g.innerHTML=tpShadeInner();var r=document.getElementById("tprose");if(r)r.innerHTML=tpRoseSVG();var q=document.getElementById("tpsr");if(q)q.textContent=tpSunRead()}
document.addEventListener("input",function(e){var t=e.target;if(t.dataset&&t.dataset.sn=="hour"){TOP.sh=+t.value;tpLive()}});
document.addEventListener("change",function(e){var t=e.target;if(t.dataset&&t.dataset.sn=="month"){TOP.sm=+t.value;tpLive()}});
document.addEventListener("click",function(e){var z=e.target.closest("[data-zm]");if(z){var a=z.dataset.zm;if(a=="reset"){var s=document.querySelector("svg[data-tps]");if(s){delete TOP.z[s.dataset.zk||"ov"];tpRefresh()}}else tpZoomBy(a=="in"?1.6:1/1.6);return}
var n=e.target.closest("[data-sn]");if(n&&n.tagName!="INPUT"&&n.tagName!="SELECT"){var k=n.dataset.sn.split(":"),a2=k[0];if(a2=="toggle"){TOP.shade=!TOP.shade;tpRefresh()}else if(a2=="rose")tpNorthDlg();else if(a2=="apply"){var p=S.parcelles.filter(function(x){return x.id==TOP.sel})[0];if(p){p.sun=+k[1];save();toast("Exposition de « "+p.nom+" » : "+["plein soleil","mi-ombre","ombre"][p.sun]+" (utilisée pour « Que planter ici ? »).");tpRefresh()}}return}
var el=e.target.closest("[data-el]");if(el){var q=el.dataset.el.split(":");if(q[0]=="addmenu")elAddDlg();else if(q[0]=="add")elAdd(q[1]);else if(q[0]=="props"){var ee=(S.elems||[]).filter(function(x){return x.id==q[1]})[0];if(ee)elDlg(ee)}else if(q[0]=="del"){S.elems=(S.elems||[]).filter(function(x){return x.id!=q[1]});TOP.ed=null;save();tpRefresh()}}});
var _tr95=tpRefresh;tpRefresh=function(){_tr95();tpPost()};var _dr95=draw;draw=function(){_dr95();tpPost()};


/* ############################################################
   NOTES, CALENDRIER LUNAIRE, ACCUEIL SIMPLIFIÉ, UTILITÉS DES PLANTES
   ############################################################ */
/* ===== Note libre sur les besoins en eau (fiches) ===== */

function wnInl(s,bold){s=esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");if(bold){var m=s.match(/^([^:<]{3,90}?) : (.+)$/);if(m)return"<b>"+m[1]+"</b> : "+m[2]}return s}
function wnFmt(t){t=String(t==null?"":t).trim();if(!t)return"";var out=[],list=null;t.split(/\r?\n/).forEach(function(l){var m=l.match(/^\s*(?:[*•\-–])\s+(.*)$/);if(m){(list=list||[]).push(m[1]);return}if(list){out.push({ul:list});list=null}if(l.trim())out.push({p:l.trim()})});if(list)out.push({ul:list});
return out.map(function(it){return it.ul?'<ul class="wn">'+it.ul.map(function(li){return"<li>"+wnInl(li,true)+"</li>"}).join("")+"</ul>":'<p class="wn">'+wnInl(it.p,false)+"</p>"}).join("")}
var _ie96=IGB.eau;IGB.eau=function(f){var c=_ie96(f)||"",n=wnFmt(f.ean);return c+(n?'<div style="margin-top:8px">'+n+"</div>":"")};
var _pr96=prHTML;prHTML=function(n){return _pr96(n).replace(/(^|\n)[*\-] /g,"$1• ")};

/* ===== Calendrier lunaire : carte dédiée avec notes libres ===== */
CARDS.lune=["Calendrier lunaire",function(f){return[tx("l","Notes (conseils selon la Lune, dates conseillées, observations…) — une ligne commençant par * devient une puce",f.lune,"area")]},function(r,o){o.lune=r.l||""}];
IGB.lune=function(f){return wnFmt(f.lune)};
var IG7=IGB;IGB={};Object.keys(IG7).forEach(function(k){if(k!="lune")IGB[k]=IG7[k];if(k=="eg")IGB.lune=IG7.lune});if(!IGB.lune)IGB.lune=IG7.lune;
/* anciens fichiers Excel : colonnes retirées, ignorées sans avertissement */
hf("Espèces",function(){return null});hf("Cultivars",function(){return null});

/* ===== Biodynamie + réorganisation des cartes sous « Description » ===== */
CARDS.bio=["Syntropie et Biodynamie",function(f){return[tx("b","Notes de biodynamie (préparations, jours racine/fleur/fruit/feuille, tisanes, observations…) — une ligne commençant par * devient une puce",f.bio,"area")]},function(r,o){o.bio=r.b||""}];
IGB.bio=function(f){return wnFmt(f.bio)};
CARDS.fn[0]="Rôles au jardin et syntropie";
(function(){var g=XC.filter(function(x){return x[0]=="Textes de la fiche"})[0];if(!g)return;var L=["Description","Besoin en eau (note)","Semis et plantation","Utilisations et associations","Entretien","Multiplication (texte)","Récolte et conservation","Maladies et parasites","Syntropie et Biodynamie (notes)","Calendrier lunaire (notes)","Notes et ressources"],ix=function(c){var i=L.indexOf(c[0]);return i<0?99:i};g[2].sort(function(a,b){return ix(a)-ix(b)})})();

/* ===== Roue nuancier des couleurs de floraison + galerie de photos ===== */

/* --- nuancier --- */
function hsl2hex(h,s,l){s/=100;l/=100;var a=s*Math.min(l,1-l),f=function(n){var k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c).toString(16).padStart(2,"0")};return"#"+f(0)+f(8)+f(4)}
var FCN=[["rouge","rose","bordeaux"],["orange","abricot","rouille"],["jaune","jaune pâle","ocre"],["vert anis","vert tendre","vert olive"],["vert","vert menthe","vert sapin"],["vert émeraude","vert d’eau","vert canard"],["turquoise","turquoise pâle","bleu pétrole"],["bleu azur","bleu ciel","bleu marine"],["bleu","lavande","bleu nuit"],["violet","lilas","aubergine"],["pourpre","mauve","prune"],["fuchsia","rose bonbon","grenat"]],
FCR=[[78,50],[84,82],[58,30]],FCNEU=[["blanc","#FFFFFF"],["crème","#F3E7C0"],["beige","#D9C7A3"],["gris","#9AA0A6"],["marron","#7A4B2A"],["noir","#2A2A2A"]],FCH={};
FCN.forEach(function(r,i){r.forEach(function(n,k){FCH[nrm(n)]=hsl2hex(i*30,FCR[k][0],FCR[k][1])})});FCNEU.forEach(function(x){FCH[nrm(x[0])]=x[1]});FCH.brun=FCH.marron;
function fcHex(n){return FCH[nrm(n)]||IXC[nrm(n)]||"#B8B8B0"}
function fcDonut(L,r){if(!L.length)return"";var c=40,R=34,s='<svg viewBox="0 0 80 80" width="'+(r||64)+'" height="'+(r||64)+'" role="img" aria-label="Couleurs de floraison">';if(L.length==1)s+='<circle cx="40" cy="40" r="'+R+'" fill="'+fcHex(L[0])+'" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';else L.forEach(function(x,i){var a0=i*360/L.length,a1=(i+1)*360/L.length;s+='<path d="'+ixwedge(c,c,0,R,a0,a1)+'" fill="'+fcHex(x)+'" stroke="rgba(0,0,0,.2)" stroke-width=".8"/>'});return s+"</svg>"}
function fcChips(L){return L.map(function(x){return'<span class="ixs"><i style="background:'+fcHex(x)+'"></i>'+esc(x)+"</span>"}).join("")}
/* carte « Couleurs de floraison » */
CARDS.col=["Couleurs de floraison",function(f){return[]},function(r,o){}];
IGB.col=function(f){var L=(f.fc||[]).filter(Boolean);return L.length?'<div class="fcd">'+fcDonut(L,64)+"<div>"+fcChips(L)+"</div></div>":""};
var IG8=IGB;IGB={};Object.keys(IG8).forEach(function(k){if(k!="col")IGB[k]=IG8[k];if(k=="flo")IGB.col=IG8.col});if(!IGB.col)IGB.col=IG8.col;
var WC=null;
function wcWheel(){var cx=160,cy=160,sel=WC.sel.map(nrm),s='<svg viewBox="0 0 320 320" width="100%" style="max-width:340px;display:block;margin:0 auto" role="img" aria-label="Roue nuancier des couleurs de floraison">',rings=[[112,152],[74,110],[36,72]];
FCN.forEach(function(row,i){row.forEach(function(n,k){var a0=i*30-14,a1=i*30+14,on=sel.indexOf(nrm(n))>-1,hx=fcHex(n),mid=ixpol(cx,cy,(rings[k][0]+rings[k][1])/2,i*30);
s+='<path data-wc="'+esc(n)+'" d="'+ixwedge(cx,cy,rings[k][0],rings[k][1],a0,a1)+'" fill="'+hx+'" stroke="'+(on?"var(--ink)":"var(--card)")+'" stroke-width="'+(on?4:1.5)+'" stroke-linejoin="round" style="cursor:pointer"><title>'+esc(n)+"</title></path>";
if(on){var lum=(.299*parseInt(hx.slice(1,3),16)+.587*parseInt(hx.slice(3,5),16)+.114*parseInt(hx.slice(5,7),16))/255;s+='<text x="'+mid[0]+'" y="'+mid[1]+'" text-anchor="middle" dy=".35em" style="font-size:15px;font-weight:800;fill:'+(lum>.6?"#1E2A21":"#fff")+';pointer-events:none">✓</text>'}})});
var L=WC.sel.filter(Boolean);s+='<g style="pointer-events:none"><circle cx="'+cx+'" cy="'+cy+'" r="31" fill="var(--card)" stroke="var(--line)"/>'+(L.length?(function(){var q="";if(L.length==1)q='<circle cx="'+cx+'" cy="'+cy+'" r="27" fill="'+fcHex(L[0])+'"/>';else L.forEach(function(x,i){q+='<path d="'+ixwedge(cx,cy,0,27,i*360/L.length,(i+1)*360/L.length)+'" fill="'+fcHex(x)+'"/>'});return q})():'<text x="'+cx+'" y="'+cy+'" text-anchor="middle" dy=".35em" style="font-size:11px;fill:var(--mute)">choisir</text>')+"</g>";return s+"</svg>"}
function wcRender(){var d=document.getElementById("dlg"),sel=WC.sel.map(nrm);d.querySelector("#wcw").innerHTML=wcWheel()+'<div class="wcb">'+FCNEU.map(function(x){return'<button type="button" data-wc="'+esc(x[0])+'" title="'+esc(x[0])+'" class="'+(sel.indexOf(nrm(x[0]))>-1?"on":"")+'" style="background:'+x[1]+'"></button>'}).join("")+"</div>";
d.querySelector("#wcs").innerHTML=WC.sel.length?'<div class="wcs">'+WC.sel.map(function(x){return'<span class="ixs" data-wc="'+esc(x)+'" title="Retirer"><i style="background:'+fcHex(x)+'"></i>'+esc(x)+" ✕</span>"}).join("")+"</div>":'<div class="mut">Aucune couleur choisie.</div>'}
function wcDlg(n){var f=getF(n),d=document.getElementById("dlg");WC={n:n,sel:(f.fc||[]).filter(Boolean)};d.innerHTML="<h3>🌸 Couleurs de floraison — "+esc(f.n)+'</h3><div class="mut">Touchez les nuances pour les ajouter ou les retirer : anneau extérieur = couleurs vives, milieu = tons clairs, intérieur = tons foncés. Les teintes neutres sont dessous.</div><div id="wcw"></div><div id="wcs"></div><div class="tpb"><input id="wco" placeholder="Autre couleur (ex : bicolore, saumon)" style="flex:1;min-width:150px;padding:9px 10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit"><button type="button" data-w2="add">Ajouter</button></div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" data-w2="clear">Tout effacer</button><button type="button" class="pri" data-w2="ok">Enregistrer</button></div>';wcRender();
d.onclick=function(e){var c=e.target.closest("[data-wc]"),w=e.target.closest("[data-w2]");if(c){var nm=c.dataset.wc,i=WC.sel.map(nrm).indexOf(nrm(nm));if(i>-1)WC.sel.splice(i,1);else WC.sel.push(nm);wcRender();return}if(!w)return;var a=w.dataset.w2;
if(a=="clear"){WC.sel=[];wcRender()}else if(a=="add"){var v=d.querySelector("#wco").value.trim();if(v&&WC.sel.map(nrm).indexOf(nrm(v))<0)WC.sel.push(v);d.querySelector("#wco").value="";wcRender()}
else if(a=="ok"){var k=FK(WC.n);S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=getF(WC.n).n;o.fc=WC.sel.slice();d.onclick=null;d.close();save();draw()}};d.showModal()}
var _ce97=cardEdit;cardEdit=function(n,c){if(c=="col")return wcDlg(n);_ce97(n,c)};
/* --- galerie de photos (principale + autres) --- */
function galList(n){var f=getF(n);return[f.photo].concat(f.photos||[]).filter(Boolean)}
function galOf(n){var k=FK(n);S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=getF(n).n;return o}
function galBlock(n,f){var g=[f.photo].concat(f.photos||[]).filter(Boolean),e=esc(n);if(!g.length)return'<div class="phw"><button data-f="ph" data-n="'+e+'">📷 Ajouter des photos</button></div>';
return'<div class="phw gal"><img class="gm" data-gv="0" data-n="'+e+'" src="'+g[0]+'" alt="Photo principale"><div class="gth">'+g.map(function(x,i){return'<button type="button" class="gt'+(i?"":" on")+'" data-gv="'+i+'" data-n="'+e+'" aria-label="Photo '+(i+1)+'"><img src="'+x+'" alt="">'+(i?"":"<span>★</span>")+"</button>"}).join("")+(g.length<10?'<button type="button" class="gadd" data-f="ph" data-n="'+e+'" aria-label="Ajouter des photos">＋</button>':"")+"</div></div>"}
var GV={n:"",i:0,del:false};
function galView(){var g=galList(GV.n),d=document.getElementById("dlg");if(!g.length){if(d.open)d.close();return}GV.i=((GV.i%g.length)+g.length)%g.length;
d.innerHTML='<div class="gvw"><img src="'+g[GV.i]+'" alt=""></div><div class="gvc">'+(GV.i+1)+" / "+g.length+(GV.i==0?" · ★ photo principale":"")+'</div><div class="row" style="justify-content:center">'+(g.length>1?'<button type="button" data-g2="prev">‹ Précédente</button><button type="button" data-g2="next">Suivante ›</button>':"")+"</div>"+'<div class="row" style="justify-content:center">'+(GV.i>0?'<button type="button" class="pri" data-g2="main">★ Définir comme photo principale</button>':"")+(g.length<10?'<button type="button" data-g2="add">＋ Ajouter</button>':"")+'<button type="button" class="'+(GV.del?"del":"")+'" data-g2="del">'+(GV.del?"Confirmer la suppression":"Supprimer")+'</button><button type="button" onclick="dlg.close()">Fermer</button></div>';
var im=d.querySelector(".gvw img"),x0=null;im.onpointerdown=function(e){x0=e.clientX};im.onpointerup=function(e){if(x0==null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>45&&g.length>1){GV.del=false;GV.i+=dx<0?1:-1;galView()}};
d.onclick=function(e){var b=e.target.closest("[data-g2]");if(!b)return;var a=b.dataset.g2,o=galOf(GV.n);
if(a=="prev"||a=="next"){GV.del=false;GV.i+=a=="next"?1:-1;galView()}
else if(a=="add"){phN=GV.n;pt="ph";pf.click()}
else if(a=="main"&&GV.i>0){var t=o.photo;o.photo=o.photos[GV.i-1];o.photos[GV.i-1]=t;GV.i=0;save();draw();galView();toast("Photo principale mise à jour.")}
else if(a=="del"){if(!GV.del){GV.del=true;galView();return}GV.del=false;if(GV.i==0){if((o.photos||[]).length)o.photo=o.photos.shift();else delete o.photo}else o.photos.splice(GV.i-1,1);if(o.photos&&!o.photos.length)delete o.photos;GV.i=Math.max(0,GV.i-1);save();draw();galView()}};
if(!d.open)d.showModal()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-gv]");if(!b)return;GV={n:b.dataset.n,i:+b.dataset.gv||0,del:false};galView()});
document.addEventListener("click",function(e){if(e.target.closest('[data-f="ph"]'))pf.multiple=true},true);
pf.onchange=function(){var fs=[].slice.call(pf.files||[]);if(!fs.length)return;var bg=pt=="bg",n=phN;pf.value="";
if(bg){packImg(fs[0],1280,180,function(d,i){var msg="Photo optimisée : "+fmtO(i.from)+" → "+fmtO(i.to)+" ("+i.w+"×"+i.h+" px).";try{localStorage.setItem("potager_bgimg",d);S.theme=S.theme||{};S.theme.img=1;save();applyTheme();toast(msg)}catch(e){toast("Image trop lourde pour être enregistrée.")}},function(){toast("Ce format d’image n’est pas pris en charge (essayez JPEG, PNG ou WebP).")});return}
var o=galOf(n),room=10-galList(n).length;if(room<=0){toast("10 photos au maximum par fiche.");return}if(fs.length>room){toast("Seules les "+room+" premières photos sont ajoutées (10 au maximum par fiche).");fs=fs.slice(0,room)}
var added=0,tot=0,nxt=function(i){if(i>=fs.length){save();draw();if(document.getElementById("dlg").open&&GV.n==n)galView();toast(added?(added+" photo"+(added>1?"s":"")+" ajoutée"+(added>1?"s":"")+" · "+fmtO(tot)+" au total."):"Aucune photo n’a pu être ajoutée (format non pris en charge).");return}
packImg(fs[i],720,70,function(d,info){if(!o.photo)o.photo=d;else(o.photos=o.photos||[]).push(d);added++;tot+=info.to;nxt(i+1)},function(){nxt(i+1)})};nxt(0)};

/* ===== Accueil simplifié : saisie rapide, À faire, Journal de bord ===== */

var TKK={tailler:["✂️","Tailler"],desherber:["🌿","Désherber"],pailler:["🍂","Pailler"],fertiliser:["🪱","Fertiliser / amender"],traiter:["🐛","Traiter"],eclaircir:["⛏️","Éclaircir, butter, biner"],arroser:["💧","Arroser"],autre:["✅","Autre"]},
JNG={semer:["🌱","Semis"],planter:["🪴","Plantations"],arroser:["💧","Arrosages"],recolter:["🧺","Récoltes"],entretien:["✂️","Entretien"]},JN={range:"7",type:"all"};
function jnEvents(){var E=[];
(S.semis||[]).forEach(function(s){if(!s.date)return;E.push({d:s.date,g:"semer",ic:"🌱",ti:"Semis : "+s.nom,su:[s.lieu,s.qty?s.qty+" graines":"",s.note].filter(Boolean).join(" · "),ref:"semis:"+s.id})});
(S.plants||[]).forEach(function(p){if(!p.date)return;E.push({d:p.date,g:"planter",ic:"🪴",ti:"Plantation : "+p.nom,su:[parc(p.pid),p.note].filter(Boolean).join(" · "),ref:"plants:"+p.id})});
(S.recoltes||[]).forEach(function(r){if(!r.date)return;E.push({d:r.date,g:"recolter",ic:"🧺",ti:"Récolte : "+r.nom,su:[(r.qty||r.qty===0)?r.qty+" "+(r.unit||""):"",r.note].filter(Boolean).join(" · "),ref:"recoltes:"+r.id})});
var wd={};Object.keys(S.arro||{}).forEach(function(k){var i=k.lastIndexOf("|");(wd[k.slice(i+1)]=wd[k.slice(i+1)]||[]).push(k.slice(0,i))});
Object.keys(wd).forEach(function(d){var nm=wd[d].map(function(n){var c=crop(n);return c?c[0]:n.charAt(0).toUpperCase()+n.slice(1)});E.push({d:d,g:"arroser",ic:"💧",ti:"Arrosage ("+nm.length+" plante"+(nm.length>1?"s":"")+")",su:nm.slice(0,8).join(", ")+(nm.length>8?"…":""),ref:"arro:"+d,n:nm.length})});
(S.taches||[]).forEach(function(t){if(!t.ok)return;var k=TKK[t.k]||TM[t.k]||TKK.autre;E.push({d:t.dd||t.date,g:t.k=="arroser"?"arroser":(t.k=="semer"||t.k=="planter"||t.k=="recolter")?t.k:"entretien",ic:k[0],ti:t.txt,su:[tkDur(t),t.dd&&t.date&&t.dd!=t.date?"prévue le "+fd(t.date):"",t.nom&&t.txt.indexOf(t.nom)<0?t.nom:"",t.pid&&t.txt.indexOf(parc(t.pid))<0?parc(t.pid):"",t.note&&t.txt.indexOf(t.note)<0?t.note:""].filter(Boolean).join(" · "),ref:"taches:"+t.id})});
return E.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0})}
function jnDay(d){var n=diff(d);if(n==0)return"Aujourd’hui";if(n==-1)return"Hier";var s=new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});return s.charAt(0).toUpperCase()+s.slice(1)}
function jnSel(E,range,type){var y=String(now.getFullYear());return E.filter(function(e){if(type!="all"&&e.g!=type)return false;if(range=="0")return e.d==TODAY;if(range=="7")return diff(e.d)>=-6&&diff(e.d)<=0;if(range=="30")return diff(e.d)>=-29&&diff(e.d)<=0;if(range=="y")return e.d.slice(0,4)==y;return true})}
function jnRow(e){return'<div class="jr" data-jn="'+e.ref+'"><span class="jic '+e.g+'">'+e.ic+'</span><div class="jtx"><b>'+esc(e.ti)+"</b>"+(e.su?'<div class="mut">'+esc(e.su)+"</div>":"")+'</div><span class="jed">›</span></div>'}
function jnList(L,max){var out="",last="",n=0;for(var i=0;i<L.length;i++){if(max&&n>=max)break;var e=L[i];if(e.d!=last){out+='<div class="jdh">'+esc(jnDay(e.d))+"</div>";last=e.d}out+=jnRow(e);n++}return out}
function jnToday(E){var T=E.filter(function(e){return e.d==TODAY}),c={semer:0,planter:0,arroser:0,recolter:0,entretien:0};T.forEach(function(e){c[e.g]+=e.g=="arroser"?(e.n||1):1});var p=[];if(c.semer)p.push("🌱 "+c.semer+" semis");if(c.planter)p.push("🪴 "+c.planter+" plantation"+(c.planter>1?"s":""));if(c.arroser)p.push("💧 "+c.arroser+" plante"+(c.arroser>1?"s":"")+" arrosée"+(c.arroser>1?"s":""));if(c.recolter)p.push("🧺 "+c.recolter+" récolte"+(c.recolter>1?"s":""));if(c.entretien)p.push("✅ "+c.entretien+" tâche"+(c.entretien>1?"s":""));return p.length?"Aujourd’hui : "+p.join(" · "):""}
function jnHome(){var E=jnEvents(),L=jnSel(E,JNX?"30":"7","all");return'<div class="card" id="journal" style="margin-top:12px"><div class="sh"><h3>📒 Journal de bord</h3><button type="button" class="ghost" data-jn2="all">'+(JNX?"Réduire":"Tout voir")+'</button></div>'+(jnToday(E)?'<div class="jsum">'+esc(jnToday(E))+"</div>":"")+(L.length?jnList(L,JNX?0:10)+(!JNX&&L.length>10?'<div class="mut" style="margin-top:6px">… et '+(L.length-10)+" autres sur les 7 derniers jours.</div>":""):'<div class="empty">Rien noté ces 7 derniers jours. Utilisez les boutons ci-dessus pour noter ce que vous faites au jardin.</div>')+"</div>"}
function jnView(){var E=jnEvents(),L=jnSel(E,JN.range,JN.type),R=[["0","Aujourd’hui"],["7","7 jours"],["30","30 jours"],["y","Cette année"],["all","Tout"]],base=jnSel(E,JN.range,"all"),cnt=function(g){return base.filter(function(e){return e.g==g}).length};
return'<div class="sh"><h3>📒 Journal de bord</h3></div><div class="qchs">'+R.map(function(r){return'<button type="button" class="qch'+(JN.range==r[0]?" on":"")+'" data-jn3="r:'+r[0]+'">'+r[1]+"</button>"}).join("")+'</div><div class="qchs"><button type="button" class="qch'+(JN.type=="all"?" on":"")+'" data-jn3="t:all">Tout ('+base.length+")</button>"+Object.keys(JNG).map(function(g){return'<button type="button" class="qch'+(JN.type==g?" on":"")+'" data-jn3="t:'+g+'">'+JNG[g][0]+" "+JNG[g][1]+" ("+cnt(g)+")</button>"}).join("")+'</div><div class="card" style="padding:6px 12px">'+(L.length?jnList(L,0):'<div class="empty">Aucune entrée pour cette période.</div>')+'</div><div class="mut" style="margin-top:6px">Touchez une ligne pour la modifier ou la supprimer. Le journal rassemble vos semis, plantations, arrosages, récoltes et tâches terminées.</div>'}
/* --- saisie rapide --- */
function qGrid(){var B=[["semer","🌱","Semer"],["planter","🪴","Planter"],["arroser","💧","Arroser"],["recolter","🧺","Récolter"],["entretien","✂️","Entretien"],["todo","📝","À faire"],["dep","💶","Dépense"],["temps","⏱️","Temps passé"]];return B.map(function(b){return'<button type="button" data-q="'+b[0]+'"><b>'+b[1]+"</b>"+b[2]+"</button>"}).join("")}
function qCard(){return'<div class="card" style="margin-top:8px"><b>Noter une tâche</b><div class="qg">'+qGrid()+"</div></div>"}
function qSheet(){var d=document.getElementById("dlg");d.innerHTML='<h3>Noter une tâche</h3><div class="mut">Que venez-vous de faire ?</div><div class="qg">'+qGrid()+'</div><div class="row" style="margin-top:12px"><button type="button" onclick="dlg.close()">Fermer</button></div>';d.onclick=null;d.showModal()}
function qTask(){F("✂️ Noter un entretien",[{k:"st",l:"Statut",t:"select",o:[["done","✅ Déjà fait (va dans le journal)"],["todo","📝 À faire plus tard (va dans « À faire »)"]],v:"done"},{k:"kind",l:"Quoi ?",t:"select",o:Object.keys(TKK).filter(function(k){return k!="arroser"}).map(function(k){return[k,TKK[k][0]+" "+TKK[k][1]]}),v:"tailler"},{k:"nom",l:"Plante concernée (facultatif)",t:"text",v:"",list:1},{k:"pid",l:"Parcelle (facultatif)",t:"select",o:[["","— toutes / non précisée"]].concat(pOpts()),v:""},{k:"date",l:"Date (ou date prévue si « à faire »)",t:"date",v:TODAY,r:1},{k:"h",l:"Temps passé : heures (facultatif, si déjà fait)",t:"number",v:""},{k:"mn",l:"Temps passé : minutes (facultatif)",t:"number",v:""},{k:"note",l:"Remarque (facultatif)",t:"text",v:""}],function(r){var todo=r.st=="todo",tmm=Math.round((+r.h||0)*60+(+r.mn||0));if(tmm>0&&!todo)tmAdd(r.kind,r.date,tmm,r.nom||"");var k=TKK[r.kind]||TKK.autre,txt=k[1]+(r.nom?" — "+r.nom:"")+(r.pid?" ("+parc(r.pid)+")":"")+(r.note?" — "+r.note:"");S.taches.push({id:uid(),txt:txt,date:r.date,ok:todo?0:1,dd:todo?undefined:r.date,k:r.kind,nom:r.nom||"",pid:r.pid?+r.pid:null,note:r.note||""});if(todo)toast("📝 Ajouté à la liste « À faire ».")})}
var QA=null;
function qaNames(){var m={};S.plants.forEach(function(p){m[FK(p.nom)]=p.nom});return m}
function qaDue(){var y=now.getFullYear(),m={};S.plants.forEach(function(p){if(!fr(p))return;var u=due(p);if(u&&diff(u)<=0&&!isOff(p.nom,y))m[FK(p.nom)]=p.nom});return m}
function qaRender(){var d=document.getElementById("dlg"),names=qaNames(),keys=Object.keys(names).sort(),sel=QA.sel,n=Object.keys(sel).length;
d.querySelector("#qap").innerHTML='<button type="button" class="qch'+(keys.length&&keys.every(function(k){return sel[k]})?" on":"")+'" data-qa="all">Tout le jardin ('+keys.length+")</button>"+S.parcelles.map(function(p){var ks=S.plants.filter(function(x){return x.pid==p.id}).map(function(x){return FK(x.nom)});ks=ks.filter(function(k,i){return ks.indexOf(k)==i});return ks.length?'<button type="button" class="qch'+(ks.every(function(k){return sel[k]})?" on":"")+'" data-qa="p:'+p.id+'">'+esc(p.nom)+" ("+ks.length+")</button>":""}).join("");
d.querySelector("#qan2").innerHTML=keys.length?keys.map(function(k){return'<button type="button" class="qch'+(sel[k]?" on":"")+'" data-qa="n:'+esc(k)+'">'+esc(em(names[k])+" "+names[k])+"</button>"}).join(""):'<span class="mut">Aucune plante enregistrée : ajoutez une précision ci-dessous.</span>';
d.querySelector("#qas").textContent=n?"Enregistrer ("+n+" plante"+(n>1?"s":"")+")":"Enregistrer"}
function qArro(pre){var d=document.getElementById("dlg"),due0=qaDue(),nd=Object.keys(due0).length;QA={sel:{},date:TODAY};if(pre==="due")Object.keys(due0).forEach(function(k){QA.sel[k]=1});
d.innerHTML='<h3>💧 Noter un arrosage</h3><label>Date<input type="date" id="qad" value="'+TODAY+'"></label>'+(nd?'<div class="tpb"><button type="button" data-qa="due">Ce qui était à arroser ('+nd+')</button></div>':"")+'<div class="mut" style="margin-top:6px">Qu’avez-vous arrosé ?</div><div class="qchs" id="qap"></div><div class="qchs" id="qan2"></div><label>Précision (facultatif)<input id="qanote" placeholder="ex : goutte-à-goutte, pluie…"></label><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-qa="ok" id="qas">Enregistrer</button></div>';qaRender();
d.onclick=function(e){var b=e.target.closest("[data-qa]");if(!b)return;var k=b.dataset.qa,names=qaNames(),keys=Object.keys(names);
if(k=="all"){var all=keys.every(function(x){return QA.sel[x]});keys.forEach(function(x){if(all)delete QA.sel[x];else QA.sel[x]=1});qaRender()}
else if(k=="due"){Object.keys(due0).forEach(function(x){QA.sel[x]=1});qaRender()}
else if(k.indexOf("p:")==0){var pid=k.slice(2),ks=S.plants.filter(function(x){return x.pid==pid}).map(function(x){return FK(x.nom)}),on=ks.every(function(x){return QA.sel[x]});ks.forEach(function(x){if(on)delete QA.sel[x];else QA.sel[x]=1});qaRender()}
else if(k.indexOf("n:")==0){var nm=k.slice(2);if(QA.sel[nm])delete QA.sel[nm];else QA.sel[nm]=1;qaRender()}
else if(k=="ok"){var dt=d.querySelector("#qad").value||TODAY,note=d.querySelector("#qanote").value.trim(),ns=Object.keys(QA.sel);if(!ns.length){if(!note){toast("Choisissez au moins une plante, ou écrivez une précision.");return}S.taches.push({id:uid(),txt:"Arrosage — "+note,date:dt,ok:1,dd:dt,k:"arroser",note:note});d.onclick=null;d.close();save();draw();toast("💧 Arrosage noté dans le journal.");return}
S.arro=S.arro||{};S.meteo=S.meteo||{};ns.forEach(function(x){S.arro[x+"|"+dt]=1;S.plants.forEach(function(p){if(FK(p.nom)==x&&(!p.last||p.last<dt))p.last=dt})});(S.meteo[dt]=S.meteo[dt]||{}).arro=1;d.onclick=null;d.close();save();draw();toast("💧 Arrosage noté : "+ns.length+" plante"+(ns.length>1?"s":"")+(note?" · "+note:"")+".")}};d.showModal()}
function arroDayDlg(date){var wd=Object.keys(S.arro||{}).filter(function(k){return k.slice(k.lastIndexOf("|")+1)==date}),d=document.getElementById("dlg");
d.innerHTML="<h3>💧 Arrosage — "+esc(jnDay(date))+'</h3><div class="mut">Décochez ce qui n’a pas été arrosé.</div><div class="qchs">'+wd.map(function(k,i){var n=k.slice(0,k.lastIndexOf("|")),c=crop(n);return'<button type="button" class="qch on" data-ad="'+i+'">'+esc((c?c[1]+" "+c[0]:n))+"</button>"}).join("")+'</div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Fermer</button><button type="button" class="del" data-ad="clear">Tout supprimer</button><button type="button" class="pri" data-ad="ok">Enregistrer</button></div>';
var off={};d.onclick=function(e){var b=e.target.closest("[data-ad]");if(!b)return;var a=b.dataset.ad;if(a=="ok"||a=="clear"){wd.forEach(function(k,i){if(a=="clear"||off[i])delete S.arro[k]});d.onclick=null;d.close();save();draw()}else{off[a]=!off[a];b.classList.toggle("on",!off[a])}};d.showModal()}
document.addEventListener("click",function(e){var q=e.target.closest("[data-q]");if(q){var a=q.dataset.q,d=document.getElementById("dlg");if(d.open)d.close();
if(a=="semer")newSemis();else if(a=="planter")newPlant();else if(a=="arroser")qArro();else if(a=="recolter")newRec();else if(a=="entretien")qTask();else if(a=="todo")newTask();else if(a=="dep")newDep();else if(a=="temps")tmDlg();
else if(a=="waterdue"){var dm=qaDue(),ks=Object.keys(dm);if(!ks.length)return;S.arro=S.arro||{};S.meteo=S.meteo||{};ks.forEach(function(k){S.arro[k+"|"+TODAY]=1;S.plants.forEach(function(p){if(FK(p.nom)==k)p.last=TODAY})});(S.meteo[TODAY]=S.meteo[TODAY]||{}).arro=1;save();draw();toast("💧 "+ks.length+" plante"+(ks.length>1?"s":"")+" arrosée"+(ks.length>1?"s":"")+" : noté dans le journal.")}return}
var j=e.target.closest("[data-jn]");if(j){var k=j.dataset.jn.split(":"),c=k[0],id=k[1],o;if(c=="arro"){arroDayDlg(id)}else{o=by(c,id);if(!o)return;if(c=="semis")newSemis(null,o);else if(c=="plants")newPlant(null,o);else if(c=="recoltes")newRec(null,o);else if(c=="taches")newTask(o);else if(c=="temps")tmDlg(o)}return}
if(e.target.closest("[data-jn2]")){JNX=!JNX;draw();return}
var f=e.target.closest("[data-jn3]");if(f){var p=f.dataset.jn3.split(":");if(p[0]=="r")JN.range=p[1];else JN.type=p[1];draw();return}
if(e.target.closest("#fab"))qSheet()});
function todoCard(){var T=(S.taches||[]).filter(function(t){return!t.ok&&!t.ab}).sort(function(a,b){return a.date<b.date?-1:1}),dm=qaDue(),ks=Object.keys(dm),nn=ks.length,row=function(t){return'<div class="tkr"><input type="checkbox" data-a="tgl" data-id="'+t.id+'" aria-label="Terminée"><div class="grow">'+esc(t.txt)+'<div class="mut">'+fd(t.date)+" · "+rel(t.date)+(t.k&&t.k!="autre"&&TM[t.k]?" · "+TM[t.k][0]+" "+TM[t.k][1]:"")+(t.rep?" · reportée "+t.rep+(t.rep>1?" fois":" fois"):"")+'</div></div><button type="button" data-tk2="'+t.id+'" title="Reporter ou abandonner" aria-label="Reporter ou abandonner">⏭️</button><button data-a="edit" data-t="taches" data-id="'+t.id+'">Modifier</button></div>'};
return'<div class="card" id="tasks" style="margin-top:12px"><div class="sh"><h3>✅ À faire</h3><span class="mut">'+(T.length+(nn?1:0))+"</span></div>"+(nn?'<div class="tkr"><span style="font-size:1.5rem">💧</span><div class="grow"><b>Arroser '+nn+" plante"+(nn>1?"s":"")+'</b><div class="mut">'+esc(ks.slice(0,4).map(function(k){return dm[k]}).join(", ")+(nn>4?"…":""))+'</div></div><button type="button" class="pri" data-q="waterdue">Tout arroser</button><button type="button" data-q="arroser">Choisir</button></div>':"")+(T.length?(TKX?T:T.slice(0,8)).map(row).join("")+(T.length>8?'<div style="margin-top:6px"><button type="button" data-tk="'+(TKX?"less":"all")+'">'+(TKX?"Voir moins":"Voir les "+(T.length-8)+" autres tâches")+"</button></div>":""):(nn?"":'<div class="empty">Rien à faire pour le moment. 🎉</div>'))+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px"><input id="nt" placeholder="Nouvelle tâche (ex : tailler les tomates)" style="flex:1 1 180px;margin:0"><input id="ntd" type="date" aria-label="Date de la tâche" value="'+TODAY+'" style="width:auto;margin:0"><button class="pri" data-a="addtask">Ajouter</button></div></div>'}
var _vh99=V.home;V.home=function(){var h=_vh99(),tk=TK(),m=h.match(/<div class="qa">[\s\S]*?<\/div>/);if(!m)return h;h=h.replace(tk,"");var bl=qCard()+jnHome()+todoCard();h=h.replace(m[0],"");var si=h.indexOf("Semainier"),st=si<0?-1:h.lastIndexOf('<div class="card"',si),en=st<0?-1:divEnd(h,st);return en>0?h.slice(0,en)+bl+h.slice(en):h.replace('<div class="hg">',bl+'<div class="hg">')};
function divEnd(h,i){var re=/<div\b|<\/div>/g,d=0,m;re.lastIndex=i;while(m=re.exec(h)){if(m[0]=="</div>"){d--;if(d==0)return m.index+6}else d++}return-1}
var _vsu99=V.suivi;V.suivi=function(){var h=_vsu99(),k="📦 Graines</button></div>",i=h.indexOf(k);if(i<0)return h;var head=h.slice(0,i)+'📦 Graines</button><button class="'+(sv=="afaire"?"pri":"")+'" data-sv="afaire">📅 À faire</button><button class="'+(sv=="journal"?"pri":"")+'" data-sv="journal">📒 Journal</button></div>';return sv=="journal"?head+qCard()+jnView():sv=="afaire"?head+todoCard():head+h.slice(i+k.length)};
(function(){var b=document.createElement("button");b.id="fab";b.type="button";b.setAttribute("aria-label","Noter une tâche");b.textContent="＋";document.body.appendChild(b)})();
function fabShow(){var b=document.getElementById("fab");if(!b)return;b.style.display=(tab=="jardin"&&(jv=="plan"||jv=="top"))?"none":"flex"}
var _dr99=draw;draw=function(){_dr99();fabShow()};

/* ===== Utilités des plantes : liste enrichie, menu déroulant, suppression de choix ===== */

/* ===== Utilités : 8 familles + 96 fonctions précises ===== */

var UTFAM={},UTFN={};
function utKey(s){return nrm(String(s).replace(/\([^)]*\)/g,"")).replace(/[’‘]/g,"'").replace(/[^a-z0-9]+/g," ").trim().replace(/s\b/g,"")}
UTN.forEach(function(g){UTFAM[g.id]=g;g.it.forEach(function(x){UTFN[utKey(x[1])]={g:g,e:x[0],n:x[1],d:x[2],m:x[3]}})});
/* anciens libellés → nouveaux (les autres correspondances se font toutes seules) */
[["Haie","Haies et brise-vent"],["Bande riveraine","Berges, talus, zones humides"],["Zone inondable","Berges, talus, zones humides"],["Pentes (érosion)","Contrôle de l'érosion"],["Pollinisateurs généralistes","Pollinisateurs"],["Pollinisateurs spécialistes","Pollinisateurs"],["Nourriture pour la faune","Nourriture et abri pour la faune"],["Abri pour la faune","Nourriture et abri pour la faune"],["Plantes de désinfection des ruchers","Désinfection des ruchers"],["Dessalement / Tolérance aux embruns","Tolérance aux embruns / Dessalement aérien"],["Purificateurs d’air / Pièges à particules fines","Purificateurs d'air / Pièges à particules"],["Mèches de lampes et bougies","Résines, encens et mèches"],["Cires et résines (encens)","Résines, encens et mèches"],["Chevilles et clous (pièces d’usure mécanique)","Chevilles, clous et pièces d'usure"],["Cires et imperméabilisants pour cuir et bois","Huiles techniques, cires et vernis"],["Huiles techniques / lubrifiants / vernis","Huiles techniques, cires et vernis"],["Succédanés d’épices / café / sel / sucre","Succédanés (Café, sel, sucre, épices)"],["Jardin sensoriel / Aromathérapie de passage","Jardin sensoriel / Aromathérapie"],["Plantes d’offrande et rituels saisonniers","Plantes d'offrande et rituels"],["Horloges florales et calendriers phénologiques","Horloges florales et repères phénologiques"],["Vermifuges et soins vétérinaires naturels","Vermifuges et soins vétérinaires"]].forEach(function(p){var t=UTFN[utKey(p[1])];if(t&&!UTFN[utKey(p[0])])UTFN[utKey(p[0])]=t});
function utCanon(n){var t=UTFN[utKey(n)];return t?t.n:String(n).trim()}
function utFams(f){var s={};(f.uf||[]).forEach(function(i){if(UTFAM[i])s[i]=1});(f.fn||[]).forEach(function(x){var t=UTFN[utKey(x)];if(t)s[t.g.id]=1});return UTN.filter(function(g){return s[g.id]}).map(function(g){return g.id})}
function utCat(){var del=S.utiDel||{},seen={},out=[];
UTN.forEach(function(g){g.it.forEach(function(x){var k=utKey(x[1]);if(del[nrm(x[1])]||seen[k])return;seen[k]=1;out.push({g:g.id,e:x[0],n:x[1],d:x[2],m:x[3],c:0})})});
var addc=function(n,e){var k=utKey(n);if(del[nrm(n)]||seen[k]||UTFN[k])return;seen[k]=1;out.push({g:"perso",e:e||"",n:n,c:1})};
(S.utiAdd||[]).forEach(function(x){addc(x.n,x.e)});
Object.keys(S.fiches||{}).forEach(function(k){((S.fiches[k]||{}).fn||[]).forEach(function(n){addc(n)})});return out}
function utLab(n,map){var it=map[utKey(n)];return it&&it.e?it.e+" "+n:n}
var _gf100=getF;getF=function(n){var f=_gf100(n),d=S.utiDel;if(f&&f.fn&&f.fn.length){var seen={},g=[];f.fn.forEach(function(x){var c=utCanon(x),k=utKey(c);if(seen[k]||(d&&d[nrm(c)]))return;seen[k]=1;g.push(c)});if(g.length!=f.fn.length||g.some(function(x,i){return x!==f.fn[i]}))f=Object.assign({},f,{fn:g})}return f};
IGB.uf=function(f){var ids=utFams(f);return ids.length?tgs(ids.map(function(i){return UTFAM[i].e+" "+UTFAM[i].s})):""};
IGB.fn=function(f){var by={},oth=[],h="";(f.fn||[]).forEach(function(x){var t=UTFN[utKey(x)];if(t)(by[t.g.id]=by[t.g.id]||[]).push(t.e+" "+t.n);else oth.push(x)});UTN.forEach(function(g){if(by[g.id])h+='<div class="cgl">'+esc(g.e+" "+g.s)+"</div>"+tgs(by[g.id])});if(oth.length)h+='<div class="cgl">Autres</div>'+tgs(oth);return h};
CARDS.fn[0]="Fonctions précises";
CARDS.uf=["Famille d’utilité",function(){return[]},function(){}];
function utUse(name){var k=utKey(name),c=0,seen={};Object.keys(PL).forEach(function(p){var nm=PL[p].n||p;if(seen[FK(nm)])return;seen[FK(nm)]=1;if(((getF(nm)||{}).fn||[]).some(function(x){return utKey(x)==k}))c++});Object.keys(S.fiches||{}).forEach(function(fk){if(seen[fk])return;if((((S.fiches[fk]||{}).fn)||[]).some(function(x){return utKey(x)==k}))c++});return c}
function utDelete(name){var k=utKey(name);S.utiDel=S.utiDel||{};S.utiDel[nrm(name)]=1;S.utiAdd=(S.utiAdd||[]).filter(function(x){return utKey(x.n)!=k});Object.keys(S.fiches||{}).forEach(function(fk){var o=S.fiches[fk];if(o&&o.fn)o.fn=o.fn.filter(function(x){return utKey(x)!=k})});UT.sel=UT.sel.filter(function(x){return utKey(x)!=k});save()}
var UT=null;
function utHas(n){var k=utKey(n);return UT.sel.some(function(x){return utKey(x)==k})}
function utChip(it,manage){return'<span class="utc" data-ufs="'+esc(nrm(it.n+" "+(it.d||"")))+'"><button type="button" class="qch'+(utHas(it.n)?" on":"")+'" data-ut="t:'+esc(it.n)+'" title="'+esc(it.d||"")+'">'+esc((it.e?it.e+" ":"")+it.n)+"</button>"+(manage?'<button type="button" class="qx" data-ut="d:'+esc(it.n)+'" title="Supprimer ce choix de la liste">✕</button>':"")+"</span>"}
function utRender(){var d=document.getElementById("dlg"),cat=utCat(),map={};cat.forEach(function(x){map[utKey(x.n)]=x});var q=nrm(UT.q||""),mg=UT.manage;
var ask=UT.ask?'<div class="card" style="border-color:var(--tom);margin:8px 0"><b>Supprimer « '+esc(UT.ask)+" » de la liste ?</b><div class=\"mut\">Utilisé dans "+utUse(UT.ask)+" fiche"+(utUse(UT.ask)>1?"s":"")+' : il sera retiré de toutes les fiches.</div><div class="row"><button type="button" data-ut="no">Annuler</button><button type="button" class="del" data-ut="yes">Supprimer</button></div></div>':"";
d.querySelector("#utsel").innerHTML=ask+(UT.sel.length?'<div class="wcs">'+UT.sel.map(function(x){return'<span class="ixs" data-ut="x:'+esc(x)+'" title="Retirer de cette plante">'+esc(utLab(x,map))+" ✕</span>"}).join("")+"</div>":'<div class="mut">Aucune fonction choisie pour cette plante.</div>');
d.querySelector("#utmain").innerHTML='<div class="mut" style="margin-top:6px">Principales</div><div class="qchs">'+cat.filter(function(x){return x.m}).map(function(x){return utChip(x,mg)}).join("")+"</div>"+(cat.some(function(x){return x.c})?'<div class="mut">Personnalisées</div><div class="qchs">'+cat.filter(function(x){return x.c}).map(function(x){return utChip(x,mg)}).join("")+"</div>":"");
var gs={};cat.forEach(function(x){if(x.c)return;var g=UTFAM[x.g];if(q&&nrm(x.n+" "+(x.d||"")).indexOf(q)<0&&nrm(g.n).indexOf(q)<0)return;(gs[x.g]=gs[x.g]||[]).push(x)});
d.querySelector("#utgrp").innerHTML=Object.keys(gs).length?UTN.filter(function(g){return gs[g.id]}).map(function(g){var ch=gs[g.id].filter(function(x){return utHas(x.n)}).length;return'<details'+(q||UT.openG==g.id?" open":"")+' data-g="'+g.id+'"><summary>'+esc(g.e+" "+g.n)+' <span class="mut">('+gs[g.id].length+(ch?" · "+ch+" choisie"+(ch>1?"s":""):"")+')</span></summary><div class="qchs">'+gs[g.id].map(function(x){return utChip(x,mg)}).join("")+"</div></details>"}).join(""):'<div class="mut">Aucun résultat.</div>';
d.querySelector("#utmg").classList.toggle("pri",mg);d.querySelector("#utmg").textContent=mg?"✔ Terminer la gestion de la liste":"✏️ Gérer la liste (supprimer des choix)";
var rs=Object.keys(S.utiDel||{}).length;d.querySelector("#utrs").innerHTML=mg&&rs?'<button type="button" data-ut="restore">Restaurer les '+rs+" choix supprimé"+(rs>1?"s":"")+"</button>":""}
function utDlg(n){var f=getF(n),d=document.getElementById("dlg");UT={n:n,sel:(f.fn||[]).slice(),manage:false,q:"",ask:null,openG:null};
d.innerHTML="<h3>🌿 Fonctions précises — "+esc(f.n)+'</h3><div class="mut">Choisissez dans les 8 familles ci-dessous (plusieurs choix possibles). La famille correspondante est ajoutée toute seule à la fiche.</div><div id="utsel"></div><div class="tpb"><button type="button" id="utmg" data-ut="manage">✏️ Gérer la liste</button><span id="utrs"></span></div><div id="utmain"></div><input class="utq" id="utq" type="search" placeholder="🔎 Chercher une fonction (ex : azote, bois, miel, eau…)"><div id="utgrp"></div><div class="tpb"><input class="utq" id="uta" placeholder="Nouvelle fonction (ex : mon usage perso)" style="flex:1;min-width:160px;margin:0"><button type="button" data-ut="add">Ajouter</button></div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-ut="ok">Enregistrer</button></div>';utRender();
d.querySelector("#utq").oninput=function(){UT.q=this.value;utRender()};
d.onclick=function(e){var b=e.target.closest("[data-ut]");if(!b)return;var k=b.dataset.ut,i=k.indexOf(":"),a=i<0?k:k.slice(0,i),v=i<0?"":k.slice(i+1);
if(a=="t"){var kk=utKey(v),j=UT.sel.map(utKey).indexOf(kk);if(j>-1)UT.sel.splice(j,1);else UT.sel.push(v);var t=UTFN[kk];if(t)UT.openG=t.g.id;utRender()}
else if(a=="x"){UT.sel=UT.sel.filter(function(x){return utKey(x)!=utKey(v)});utRender()}
else if(a=="manage"){UT.manage=!UT.manage;UT.ask=null;utRender()}
else if(a=="d"){UT.ask=v;utRender();d.scrollTop=0}
else if(a=="no"){UT.ask=null;utRender()}
else if(a=="yes"){utDelete(UT.ask);UT.ask=null;utRender();toast("Choix supprimé de la liste.")}
else if(a=="restore"){S.utiDel={};save();utRender();toast("Choix restaurés.")}
else if(a=="add"){var inp=d.querySelector("#uta"),nm=inp.value.replace(/[;,]/g," ").replace(/\s+/g," ").trim();if(!nm)return;if(S.utiDel)delete S.utiDel[nrm(nm)];if(!UTFN[utKey(nm)]&&!utCat().some(function(x){return utKey(x.n)==utKey(nm)})){S.utiAdd=S.utiAdd||[];var nx={n:nm,g:(d.querySelector("#utaf")||{}).value||""};S.utiAdd.push(nx);utReg(nx)}nm=utCanon(nm);if(!utHas(nm))UT.sel.push(nm);inp.value="";save();utRender()}
else if(a=="ok"){var fk=FK(UT.n);S.fiches=S.fiches||{};var o=S.fiches[fk]=S.fiches[fk]||{};if(!o.n)o.n=getF(UT.n).n;o.fn=UT.sel.slice();d.onclick=null;d.close();save();draw()}};d.showModal()}
/* --- famille d'utilité (8 grandes catégories) --- */
var UF2=null;
function ufRender(){var d=document.getElementById("dlg"),imp={};UTN.forEach(function(g){var c=0;(UF2.fn||[]).forEach(function(x){var t=UTFN[utKey(x)];if(t&&t.g.id==g.id)c++});imp[g.id]=c});
d.querySelector("#ufl").innerHTML=UTN.map(function(g){var ex=UF2.sel.indexOf(g.id)>-1,au=!ex&&imp[g.id]>0;return'<button type="button" class="qch'+(ex||au?" on":"")+(au?" auto":"")+'" data-u2="t:'+g.id+'" title="'+esc(g.n)+'">'+esc(g.e+" "+g.n)+(imp[g.id]?' <span class="ct2">· '+imp[g.id]+" fonction"+(imp[g.id]>1?"s":"")+"</span>":"")+(au?' <span class="ct2">(déduite)</span>':"")+"</button>"}).join("")}
function ufDlg(n){var f=getF(n),d=document.getElementById("dlg");UF2={n:n,sel:(f.uf||[]).filter(function(i){return UTFAM[i]}),fn:f.fn||[]};
d.innerHTML="<h3>🧩 Famille d’utilité — "+esc(f.n)+'</h3><div class="mut">Les grandes catégories dans lesquelles cette plante est utile (plusieurs choix possibles). Une famille « déduite » (pointillés) vient des fonctions précises choisies.</div><div class="qchs" id="ufl" style="flex-direction:column;align-items:stretch"></div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" data-u2="ok">Enregistrer</button></div>';ufRender();
d.onclick=function(e){var b=e.target.closest("[data-u2]");if(!b)return;var k=b.dataset.u2;
if(k=="ok"){var fk=FK(UF2.n);S.fiches=S.fiches||{};var o=S.fiches[fk]=S.fiches[fk]||{};if(!o.n)o.n=getF(UF2.n).n;o.uf=UF2.sel.slice();d.onclick=null;d.close();save();draw();return}
var id=k.slice(2),j=UF2.sel.indexOf(id);if(j>-1)UF2.sel.splice(j,1);else UF2.sel.push(id);ufRender()};d.showModal()}
var _ce101=cardEdit;cardEdit=function(n,c){if(c=="uf")return ufDlg(n);if(c=="fn")return utDlg(n);_ce101(n,c)};
/* --- filtre « Utilités » dans l'onglet Fiches --- */
var UFS={fam:{},fn:{},or:0,open:{},q:""};
function ufHead(){return'<div class="row" style="justify-content:flex-start;margin:0 0 10px"><button data-fm="0">🌿 Plantes</button><button data-fm="1">🧬 Familles</button><button class="pri" data-fm="2">🌱 Utilités</button></div>'}
function ufRows(){var rows=[];allPlants().forEach(function(n){var f=getF(n),fn=f.fn||[],fa=utFams(f);if(!fn.length&&!fa.length)return;var ks={},fs={};fn.forEach(function(x){ks[utKey(x)]=1});fa.forEach(function(i){fs[i]=1});rows.push({n:n,fn:fn,ks:ks,fs:fs})});return rows}
function ufMatch(r){var fa=Object.keys(UFS.fam),fn=Object.keys(UFS.fn),t=UFS.or?"some":"every";return(!fa.length||fa[t](function(i){return r.fs[i]}))&&(!fn.length||fn[t](function(k){return r.ks[k]}))}
function ufView(){var R=ufRows(),cf={},cn={};R.forEach(function(r){Object.keys(r.fs).forEach(function(i){cf[i]=(cf[i]||0)+1});Object.keys(r.ks).forEach(function(k){cn[k]=(cn[k]||0)+1})});
var fa=Object.keys(UFS.fam),fn=Object.keys(UFS.fn),any=fa.length||fn.length,res=R.filter(ufMatch).sort(function(a,b){return nrm(a.n)<nrm(b.n)?-1:1}),q=nrm(UFS.q||"");
var sel=fa.map(function(i){return'<span class="ixs" data-uf="f:'+i+'" title="Retirer">'+esc(UTFAM[i].e+" "+UTFAM[i].s)+" ✕</span>"}).concat(fn.map(function(k){var t=UTFN[k];return t?'<span class="ixs" data-uf="n:'+k+'" title="Retirer">'+esc(t.e+" "+t.n)+" ✕</span>":""})).join("");
var h=ufHead()+'<div class="sh"><h2>Plantes par utilité</h2></div><div class="mut" style="margin:-4px 0 8px">Touchez des familles et/ou des fonctions pour filtrer vos fiches.</div>'+
'<div class="card"><h3 style="margin-bottom:6px">Famille d’utilité</h3><div class="qchs">'+UTN.map(function(g){return'<button type="button" class="qch'+(UFS.fam[g.id]?" on":"")+(cf[g.id]?"":" zr")+'" data-uf="f:'+g.id+'" title="'+esc(g.n)+'">'+esc(g.e+" "+g.s)+' <span class="ct2">'+(cf[g.id]||0)+"</span></button>"}).join("")+"</div></div>"+
'<div class="card"><h3 style="margin-bottom:6px">Fonctions précises <span class="mut">('+UTN.reduce(function(s,g){return s+g.it.length},0)+')</span></h3><input class="utq" id="ufq" type="search" placeholder="🔎 Chercher une fonction…" value="'+esc(UFS.q||"")+'">'+
UTN.map(function(g){var ch=g.it.filter(function(x){return UFS.fn[utKey(x[1])]}).length,its=g.it.map(function(x){var k=utKey(x[1]),hid=q&&nrm(x[1]+" "+x[2]).indexOf(q)<0;return'<span data-ufs="'+esc(nrm(x[1]+" "+x[2]))+'"'+(hid?' style="display:none"':"")+'><button type="button" class="qch'+(UFS.fn[k]?" on":"")+(cn[k]?"":" zr")+'" data-uf="n:'+k+'" title="'+esc(x[2])+'">'+esc(x[0]+" "+x[1])+' <span class="ct2">'+(cn[k]||0)+"</span></button></span>"}).join("");return'<details data-ufg="'+g.id+'"'+(UFS.open[g.id]||ch||q?" open":"")+'><summary>'+esc(g.e+" "+g.n)+' <span class="mut">('+g.it.length+(ch?" · "+ch+" choisie"+(ch>1?"s":""):"")+')</span></summary><div class="qchs">'+its+"</div></details>"}).join("")+"</div>"+
'<div class="card"><div class="ufb"><b>Résultat</b><span class="mut">'+(any?res.length+" plante"+(res.length>1?"s":""):R.length+" plante"+(R.length>1?"s":"")+" avec des utilités renseignées")+'</span></div>'+
(any?'<div class="ufb"><span class="mut">Plusieurs choix :</span><button type="button" class="qch'+(UFS.or?"":" on")+'" data-uf="mode:and">ET · toutes à la fois</button><button type="button" class="qch'+(UFS.or?" on":"")+'" data-uf="mode:or">OU · au moins une</button><button type="button" class="ghost" data-uf="clear:">Tout effacer</button></div><div class="wcs">'+sel+"</div>":"")+
(any?(res.length?'<div class="chips" style="margin-top:8px">'+res.map(function(r){return'<button type="button" class="chip" data-f="open" data-n="'+esc(r.n)+'">'+esc(fem(r.n)+" "+r.n)+"</button>"}).join("")+"</div>":'<div class="empty" style="margin-top:8px">Aucune plante ne correspond à cette combinaison.'+((fa.length+fn.length)>1&&!UFS.or?" Essayez « OU ».":"")+"</div>"):'<div class="mut" style="margin-top:6px">Aucun filtre choisi.'+(R.length?"":" Remplissez d’abord les familles et fonctions dans les fiches (touchez « Famille d’utilité » ou « Fonctions précises »).")+"</div>")+"</div>";
return h}
var _fs101=fiches;fiches=function(){if(fv)return _fs101();if(fm==2)return ufView();var h=_fs101();return h.replace("🧬 Familles</button>",'🧬 Familles</button><button data-fm="2">🌱 Utilités</button>')};V.fiches=fiches;
document.addEventListener("click",function(e){var b=e.target.closest("[data-uf]");if(!b)return;var k=b.dataset.uf,i=k.indexOf(":"),a=k.slice(0,i),v=k.slice(i+1);
if(a=="f"){if(UFS.fam[v])delete UFS.fam[v];else UFS.fam[v]=1}else if(a=="n"){if(UFS.fn[v])delete UFS.fn[v];else UFS.fn[v]=1}else if(a=="mode")UFS.or=v=="or"?1:0;else if(a=="clear"){UFS.fam={};UFS.fn={}}else return;draw()});
document.addEventListener("input",function(e){if(e.target.id!="ufq")return;UFS.q=e.target.value;var v=nrm(UFS.q);document.querySelectorAll("[data-ufs]").forEach(function(c){if(c.closest("#dlg"))return;c.style.display=!v||c.dataset.ufs.indexOf(v)>-1?"":"none"});document.querySelectorAll("details[data-ufg]").forEach(function(d){var m=d.querySelector('[data-ufs]:not([style*="none"])');d.style.display=m?"":"none";if(v&&m)d.open=true})});
document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.dataset&&d.dataset.ufg)UFS.open[d.dataset.ufg]=d.open},true);
/* export / import Excel */
(function(){var g=XC.filter(function(x){return x[0]=="Rôles et usages"})[0];if(!g)return;g[2].forEach(function(c){if(c[0]=="Rôles au jardin"){c[0]="Fonctions précises";c[1]=44;c[2]=function(x){return jn2(x.f.fn)}}});g[2].unshift(["Familles d’utilité",30,function(x){return utFams(x.f).map(function(i){return UTFAM[i].s}).join(" ; ")}])})();
LBL.fn="Fonctions précises";LBL.uf="Familles d’utilité";
hf("Rôles au jardin",function(v){return{fn:splitL(v).map(utCanon)}});hf("Fonctions précises",function(v){return{fn:splitL(v).map(utCanon)}});
hf("Familles d’utilité",function(v){var ids=[];splitL(v).forEach(function(x){var k=nrm(x);UTN.forEach(function(g){if((nrm(g.s)==k||nrm(g.n)==k||g.id==k)&&ids.indexOf(g.id)<0)ids.push(g.id)})});return ids.length?{uf:ids}:null});



/* ===== Photo de fond du plan (vue aérienne, plan de géomètre, capture de carte) ===== */

Object.assign(TOP,{bgPanel:false,bgEdit:false,bgCal:null});
function bgOn(){var b=S.planbg;return!!(b&&b.img&&b.show!==0)}
function bgGeo(){var b=S.planbg,w=b.w,h=b.w*(b.ar||.75);return{x:b.x,y:b.y,w:w,h:h,cx:b.x+w/2,cy:b.y+h/2,r:b.rot||0}}
function bgSVG(edit){var g=bgGeo(),b=S.planbg;return'<image id="bgimg" href="'+b.img+'" x="'+g.x+'" y="'+g.y+'" width="'+g.w+'" height="'+g.h+'" preserveAspectRatio="none" opacity="'+(edit?Math.max(.55,b.op):b.op)+'" transform="rotate('+g.r+" "+g.cx+" "+g.cy+')" '+(edit?'data-dr="bg:1" style="cursor:move;touch-action:none"':'style="pointer-events:none"')+"/>"}
function bgLive(){var el=document.getElementById("bgimg");if(!el||!S.planbg)return;var g=bgGeo();el.setAttribute("x",g.x);el.setAttribute("y",g.y);el.setAttribute("width",g.w);el.setAttribute("height",g.h);el.setAttribute("opacity",S.planbg.op);el.setAttribute("transform","rotate("+g.r+" "+g.cx+" "+g.cy+")")}
/* l'image entre dans le cadrage du plan (vue d'ensemble uniquement) */
var _tpb110=tpBounds;tpBounds=function(extra){var b=_tpb110(extra);if(extra&&bgOn()){var g=bgGeo(),t=g.r*Math.PI/180,co=Math.cos(t),si=Math.sin(t);[[-g.w/2,-g.h/2],[g.w/2,-g.h/2],[g.w/2,g.h/2],[-g.w/2,g.h/2]].forEach(function(q){var x=g.cx+q[0]*co-q[1]*si,y=g.cy+q[0]*si+q[1]*co;b.x0=Math.min(b.x0,x);b.x1=Math.max(b.x1,x);b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y)})}return b};
function bgPanel(){if(!TOP.bgPanel)return"";var b=S.planbg;
if(!(b&&b.img))return'<div class="card" style="margin:8px 0"><b>🖼️ Photo de fond</b><div class="mut">Importez une vue aérienne, une capture Google Maps ou un plan de géomètre : vous dessinerez le terrain et les parcelles par-dessus, à la bonne forme.</div><div class="tpb"><button type="button" class="pri" data-pb="pick">Choisir une image</button><button type="button" class="ghost" data-pb="panel">Fermer</button></div></div>';
var g=bgGeo(),rd=function(x){return(Math.round(x*10)/10).toString().replace(".",",")},hint=TOP.bgCal?'<div class="mut" style="color:var(--leaf);font-weight:700">📏 '+(TOP.bgCal.pts.length==0?"Touchez le point A sur la photo.":TOP.bgCal.pts.length==1?"Touchez maintenant le point B.":"Indiquez la distance réelle A–B.")+" Choisissez deux points dont vous connaissez la distance (deux bouts d’un mur, d’une allée, d’une clôture…).</div>":TOP.bgEdit?'<div class="mut" style="color:var(--leaf);font-weight:700">↔ Glissez la photo pour la placer sous votre terrain, puis touchez « Terminer ».</div>':"";
return'<div class="card" style="margin:8px 0"><div class="sh"><b>🖼️ Photo de fond</b><button type="button" class="ghost" data-pb="panel">Fermer</button></div>'+
'<div class="tpb"><button type="button" data-pb="show">'+(b.show===0?"👁 Afficher":"🙈 Masquer")+'</button><button type="button" class="'+(TOP.bgEdit?"pri":"")+'" data-pb="move">'+(TOP.bgEdit?"✔ Terminer":"↔ Déplacer")+'</button><button type="button" class="'+(TOP.bgCal?"pri":"")+'" data-pb="cal">'+(TOP.bgCal?"Annuler le calage":"📏 Caler l’échelle")+'</button></div>'+hint+
'<div class="pbr"><label style="margin:0">Opacité</label><input type="range" min="10" max="100" step="5" value="'+Math.round(b.op*100)+'" data-pbr="op"><span id="pbo">'+Math.round(b.op*100)+" %</span></div>"+
'<div class="pbr"><label style="margin:0">Rotation</label><button type="button" data-pb="rot:-1">−1°</button><input type="range" min="-180" max="180" step="1" value="'+Math.round(g.r)+'" data-pbr="rot"><button type="button" data-pb="rot:1">+1°</button><span id="pbt">'+Math.round(g.r)+"°</span></div>"+
'<div class="mut" id="pbs">Taille de la photo sur le plan : '+rd(g.w)+" m × "+rd(g.h)+" m</div>"+
'<div class="tpb"><button type="button" data-pb="width">Régler la largeur…</button><button type="button" data-pb="pick">🔄 Remplacer</button><button type="button" class="del" data-pb="del">Supprimer la photo</button></div></div>'}
var _tpo110=tpOverview;tpOverview=function(){var h=_tpo110(),E=TOP.ed&&(TOP.ed.kind=="terrain"||TOP.ed.kind=="path");
if(!E)h=h.replace('<button type="button" data-el="addmenu">','<button type="button" class="'+(TOP.bgPanel?"pri":"")+'" data-pb="panel">🖼️ Photo de fond</button><button type="button" data-el="addmenu">');
var i=h.indexOf('<svg data-tps="1"');if(i>-1){var j=h.indexOf(">",i)+1,k=h.indexOf("</svg>",j),ins="",top="";
if(bgOn()){if(TOP.bgEdit&&!E)top=bgSVG(1);else ins=bgSVG(0)}
if(TOP.bgCal&&TOP.bgCal.pts.length){var vw=+(/viewBox="[^"]*? [^"]*? ([\d.eE+-]+) /.exec(h.slice(i,j))||[0,1])[1],sc=tpW()/(vw||1),r=7/sc,fs=13/sc,P=TOP.bgCal.pts;
top+=(P.length==2?'<line x1="'+P[0][0]+'" y1="'+P[0][1]+'" x2="'+P[1][0]+'" y2="'+P[1][1]+'" stroke="#D62B2B" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-dasharray="6 4"/>':"")+P.map(function(q,n){return'<g style="pointer-events:none"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+r+'" fill="#D62B2B" fill-opacity=".85" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/><text x="'+(q[0]+r*1.5)+'" y="'+(q[1]-r*1.2)+'" style="font-size:'+fs+'px;font-weight:800;fill:#D62B2B;paint-order:stroke;stroke:#fff;stroke-width:'+3/sc+'px">'+"AB"[n]+"</text></g>"}).join("")}
h=h.slice(0,j)+ins+h.slice(j,k)+top+h.slice(k)}
return h.replace('<div class="card tpcard"',bgPanel()+'<div class="card tpcard"')};
var _tpd110=tpDetail;tpDetail=function(p){var h=_tpd110(p);if(!bgOn())return h;var a=h.indexOf('<defs><clipPath id="tpc">');if(a<0)return h;var e=h.indexOf("</defs>",a)+7;return h.slice(0,e)+'<g transform="translate('+-(p.gx||0)+" "+-(p.gy||0)+')" style="pointer-events:none">'+bgSVG(0).replace(' id="bgimg"',"")+"</g>"+h.slice(e)};
/* import */
var bgf=document.createElement("input");bgf.type="file";bgf.accept="image/*";bgf.style.display="none";document.body.appendChild(bgf);
bgf.onchange=function(){var f=bgf.files[0];bgf.value="";if(!f)return;packImg(f,1600,280,function(d,i){var old=S.planbg,ar=i.h/i.w;if(old&&old.img){var g=bgGeo();S.planbg=Object.assign({},old,{img:d,ar:ar,w:old.w,x:g.cx-old.w/2,y:g.cy-old.w*ar/2})}else{var b=tpBounds(0),gw=Math.max(b.x1-b.x0,6),W=Math.max(12,Math.round(gw*1.6));S.planbg={img:d,ar:ar,w:W,x:(b.x0+b.x1)/2-W/2,y:(b.y0+b.y1)/2-W*ar/2,rot:0,op:.6,show:1}}
TOP.bgPanel=true;TOP.bgEdit=false;TOP.bgCal=null;TOP.sel=null;save();tpRefresh();toast("Photo ajoutée ("+fmtO(i.to)+"). Calez l’échelle pour retrouver les vraies dimensions.")},function(){toast("Ce format d’image n’est pas pris en charge (essayez JPEG, PNG ou WebP).")})};
/* calage de l'échelle par deux points */
function bgCalDone(){var c=TOP.bgCal,A=c.pts[0],B=c.pts[1],cur=Math.hypot(A[0]-B[0],A[1]-B[1]);
F("📏 Caler l’échelle",[{k:"d",l:"Distance réelle entre les points A et B (en mètres)",t:"number",v:"",r:1}],function(r){var real=parseFloat(String(r.d).replace(",","."));if(!(real>0)||!(cur>0))return;var b=S.planbg,k=real/cur,w0=b.w,h0=b.w*b.ar,t=(b.rot||0)*Math.PI/180,co=Math.cos(t),si=Math.sin(t),cx=b.x+w0/2,cy=b.y+h0/2,dx=A[0]-cx,dy=A[1]-cy,lx=dx*co+dy*si,ly=-dx*si+dy*co,ncx=A[0]-k*(lx*co-ly*si),ncy=A[1]-k*(lx*si+ly*co);b.w=w0*k;b.x=ncx-b.w/2;b.y=ncy-h0*k/2;TOP.bgCal=null;toast("Échelle calée : la photo mesure maintenant "+(Math.round(b.w*10)/10).toString().replace(".",",")+" m de large.")})}
var BGD={x:0,y:0,on:false};
document.addEventListener("pointerdown",function(e){BGD.x=e.clientX;BGD.y=e.clientY;if(DR&&DR.type=="bg"&&S.planbg){DR.ox=S.planbg.x;DR.oy=S.planbg.y}},false);
document.addEventListener("pointermove",function(e){if(!DR||DR.type!="bg"||!DR.moved||!S.planbg)return;var pt=tpPt(DR.svg,e);S.planbg.x=DR.ox+pt.x-DR.start.x;S.planbg.y=DR.oy+pt.y-DR.start.y;BGD.on=true;bgLive()},false);
document.addEventListener("pointerup",function(){if(BGD.on){BGD.on=false;save()}},false);
document.addEventListener("click",function(e){if(!TOP.bgCal||!S.planbg)return;var s=e.target.closest("svg[data-tps]");if(!s||TOP.sel)return;e.stopPropagation();e.preventDefault();if(Math.hypot(e.clientX-BGD.x,e.clientY-BGD.y)>8)return;var pt=tpPt(s,e),c=TOP.bgCal;if(c.pts.length>=2)c.pts=[];c.pts.push([pt.x,pt.y]);tpRefresh();if(c.pts.length==2)bgCalDone()},true);
document.addEventListener("click",function(e){var b=e.target.closest("[data-pb]");if(!b)return;var k=b.dataset.pb,i=k.indexOf(":"),a=i<0?k:k.slice(0,i),v=i<0?"":k.slice(i+1),B=S.planbg;
if(a=="panel"){TOP.bgPanel=!TOP.bgPanel;TOP.bgEdit=false;TOP.bgCal=null}
else if(a=="pick"){bgf.click();return}
else if(!B)return;
else if(a=="show"){B.show=B.show===0?1:0;save()}
else if(a=="move"){TOP.bgEdit=!TOP.bgEdit;TOP.bgCal=null;if(B.show===0)B.show=1;save()}
else if(a=="cal"){TOP.bgCal=TOP.bgCal?null:{pts:[]};TOP.bgEdit=false;if(B.show===0)B.show=1}
else if(a=="rot"){B.rot=Math.max(-180,Math.min(180,Math.round((B.rot||0))+(+v)));save()}
else if(a=="width"){var g=bgGeo();F("Largeur de la photo",[{k:"w",l:"Largeur réelle couverte par la photo (en mètres)",t:"number",v:String(Math.round(g.w*10)/10),r:1}],function(r){var w=parseFloat(String(r.w).replace(",","."));if(!(w>0))return;B.x=g.cx-w/2;B.y=g.cy-w*B.ar/2;B.w=w});return}
else if(a=="del"){if(!arm(b))return;delete S.planbg;TOP.bgEdit=false;TOP.bgCal=null;save()}
else return;tpRefresh()});
document.addEventListener("input",function(e){var t=e.target;if(!t.dataset||!t.dataset.pbr||!S.planbg)return;if(t.dataset.pbr=="op"){S.planbg.op=+t.value/100;var o=document.getElementById("pbo");if(o)o.textContent=t.value+" %"}else{S.planbg.rot=+t.value;var r=document.getElementById("pbt");if(r)r.textContent=t.value+"°"}bgLive()});
document.addEventListener("change",function(e){var t=e.target;if(t.dataset&&t.dataset.pbr)save()});



/* ############################################################
   TEMPS PASSÉ, À FAIRE, SUIVI
   ############################################################ */
/* ===== Temps passé au jardin : saisie + infographie ===== */

var TM={semer:["🌱","Semer","#6FAE5B"],planter:["🪴","Planter","#3F8F5E"],arroser:["💧","Arroser","#3D9BD9"],recolter:["🧺","Récolter","#E8803A"],tailler:["✂️","Tailler","#8E6BB8"],desherber:["🌿","Désherber","#98B84A"],pailler:["🍂","Pailler","#C08B4A"],fertiliser:["🪱","Fertiliser / amender","#8A5A3C"],traiter:["🐛","Traiter","#D2573F"],eclaircir:["⛏️","Éclaircir, butter, biner","#E0B02B"],autre:["✅","Autre tâche","#8C9A94"]},TMS={r:"30"};
function tmFmt(m){m=Math.round(m);if(m<60)return m+" min";var h=Math.floor(m/60),r=m%60;return h+" h"+(r?" "+String(r).padStart(2,"0"):"")}
function tmShort(m){m=Math.round(m);if(m<60)return m+"m";var h=Math.floor(m/60),r=m%60;return h+"h"+(r?String(r).padStart(2,"0"):"")}
function tmAdd(k,date,min,note){S.temps=S.temps||[];S.temps.push({id:uid()+S.temps.length,k:TM[k]?k:"autre",date:date,min:min,note:note||""})}
function tmDlg(o,kind,note){var m=o?+o.min||0:0;
F(o?"Modifier le temps passé":"⏱️ Temps passé",[{k:"k",l:"Quelle tâche ?",t:"select",o:Object.keys(TM).map(function(k){return[k,TM[k][0]+" "+TM[k][1]]}),v:o?o.k:(kind||"arroser")},{k:"h",l:"Heures",t:"number",v:o?Math.floor(m/60):""},{k:"mn",l:"Minutes",t:"number",v:o?m%60:""},{k:"date",l:"Date",t:"date",v:o?o.date:TODAY,r:1},{k:"note",l:"Remarque (facultatif)",t:"text",v:o?o.note||"":(note||"")}],function(r){var mm=Math.round((+r.h||0)*60+(+r.mn||0));if(mm<=0){toast("Indiquez une durée (heures et/ou minutes).");return}var rec={k:r.k,date:r.date,min:mm,note:r.note||""};S.temps=S.temps||[];if(o)Object.assign(o,rec);else{rec.id=uid();S.temps.push(rec)}},o?function(){S.temps=S.temps.filter(function(x){return x!==o})}:null);
var d=document.getElementById("dlg"),mn=d.querySelector('input[name="mn"]'),h=d.querySelector('input[name="h"]');if(!mn||!h)return;var row=document.createElement("div");row.className="tmq";row.innerHTML=[["15 min",15],["30 min",30],["1 h",60],["2 h",120],["3 h",180],["4 h",240]].map(function(x){return'<button type="button" data-tq="'+x[1]+'">'+x[0]+"</button>"}).join("");mn.closest("label").after(row);row.onclick=function(e){var b=e.target.closest("[data-tq]");if(!b)return;var v=+b.dataset.tq;h.value=Math.floor(v/60);mn.value=v%60}}
function tmRows(){var r=TMS.r,y=String(now.getFullYear());return(S.temps||[]).filter(function(t){if(!t.date||!(t.min>0))return false;if(r=="7")return diff(t.date)>=-6&&diff(t.date)<=0;if(r=="30")return diff(t.date)>=-29&&diff(t.date)<=0;if(r=="y")return t.date.slice(0,4)==y;return true})}
function tmBuckets(L){var r=TMS.r,B=[],i;
if(r=="7"||r=="30"){var n=r=="7"?7:30;for(i=n-1;i>=0;i--){var d=addD(TODAY,-i);B.push({key:d,lab:r=="7"?new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short"}).charAt(0).toUpperCase():((n-1-i)%5==0||i==0?String(new Date(d+"T12:00:00").getDate()):""),by:{}})}}
else{var y=now.getFullYear(),m0=now.getMonth();if(r=="y"){for(i=0;i<12;i++)B.push({key:y+"-"+String(i+1).padStart(2,"0"),lab:M[i].charAt(0).toUpperCase(),by:{}})}else{for(i=11;i>=0;i--){var dt=new Date(y,m0-i,1);B.push({key:dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0"),lab:M[dt.getMonth()].charAt(0).toUpperCase(),by:{}})}}}
var len=B[0].key.length;L.forEach(function(t){var k=t.date.slice(0,len),b=B.filter(function(x){return x.key==k})[0];if(b)b.by[t.k]=(b.by[t.k]||0)+t.min});return B}
function tmDonut(rows,tot){var R=78,C=2*Math.PI*R,off=0,s='<svg viewBox="0 0 220 220" role="img" aria-label="Répartition du temps par tâche"><circle cx="110" cy="110" r="'+R+'" fill="none" stroke="var(--line)" stroke-width="30"/>',lab="";
rows.forEach(function(q){var len=q.m/tot*C,gap=rows.length>1?Math.min(3,len*.4):0;s+='<circle cx="110" cy="110" r="'+R+'" fill="none" stroke="'+q.c+'" stroke-width="30" stroke-dasharray="'+Math.max(.1,len-gap).toFixed(2)+" "+C.toFixed(2)+'" stroke-dashoffset="'+(-off).toFixed(2)+'" transform="rotate(-90 110 110)"/>';if(q.m/tot>=.08){var a=(off+len/2)/C*2*Math.PI-Math.PI/2;lab+='<text x="'+(110+R*Math.cos(a)).toFixed(1)+'" y="'+(110+R*Math.sin(a)+4).toFixed(1)+'" text-anchor="middle" style="font-size:11.5px;font-weight:800;fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.25);stroke-width:2px">'+Math.round(q.m/tot*100)+"%</text>"}off+=len});
return s+lab+'<text x="110" y="104" text-anchor="middle" style="font-size:30px">'+rows[0].e+'</text><text x="110" y="130" text-anchor="middle" style="font-size:19px;font-weight:800;fill:var(--ink)">'+tmFmt(tot)+'</text><text x="110" y="146" text-anchor="middle" style="font-size:10.5px;fill:var(--mute)">au total</text></svg>'}
function tmChart(B){var W=340,H=132,top=16,base=104,mx=Math.max.apply(null,B.map(function(b){return Object.keys(b.by).reduce(function(a,k){return a+b.by[k]},0)}))||1,n=B.length,gw=(W-16)/n,bw=Math.max(3,gw*(n>12?.7:.62)),ord=Object.keys(TM),s='<svg viewBox="0 0 '+W+" "+H+'" width="100%" role="img" aria-label="Temps par période"><line x1="8" y1="'+base+'" x2="'+(W-8)+'" y2="'+base+'" stroke="var(--line)" stroke-width="1.5"/>';
B.forEach(function(b,i){var x=8+i*gw+(gw-bw)/2,y=base,tot=0;ord.forEach(function(k){var v=b.by[k];if(!v)return;tot+=v;var h=v/mx*(base-top-2);y-=h;s+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+Math.max(1,h).toFixed(1)+'" fill="'+TM[k][2]+'" rx="'+Math.min(3,bw/2).toFixed(1)+'"/>'});
if(tot&&n<=12)s+='<text x="'+(x+bw/2).toFixed(1)+'" y="'+(y-3).toFixed(1)+'" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--mute)">'+tmShort(tot)+"</text>";
if(b.lab)s+='<text x="'+(x+bw/2).toFixed(1)+'" y="'+(base+14)+'" text-anchor="middle" style="font-size:9.5px;fill:var(--mute)">'+esc(b.lab)+"</text>"});return s+"</svg>"}
function tmCard(){var R=[["7","7 jours"],["30","30 jours"],["y","Cette année"],["all","Tout"]],L=tmRows(),tot=L.reduce(function(a,t){return a+t.min},0),y=String(now.getFullYear()),
per={"7":"sur les 7 derniers jours","30":"sur les 30 derniers jours","y":"en "+y,"all":"depuis le début"}[TMS.r],
head='<div class="tmh"><h3>⏱️ Mon temps au jardin <button type="button" data-tm="add">＋ Noter du temps</button></h3><div class="qchs">'+R.map(function(r){return'<button type="button" class="qch'+(TMS.r==r[0]?" on":"")+'" data-tm="r:'+r[0]+'">'+r[1]+"</button>"}).join("")+"</div>";
if(!tot)return'<div class="card tmc" id="tempsinfo">'+head+'<div class="tmbig">0 min</div><div class="tmsub">'+per+'</div></div><div class="tmb2"><div class="empty">Aucun temps noté pour cette période. Touchez « Noter du temps » : par exemple 2 h pour arroser.</div></div></div>';
var by={},days={};L.forEach(function(t){by[t.k]=(by[t.k]||0)+t.min;days[t.date]=(days[t.date]||0)+t.min});
var rows=Object.keys(by).map(function(k){var q=TM[k]||TM.autre;return{k:k,m:by[k],e:q[0],n:q[1],c:q[2]}}).sort(function(a,b){return b.m-a.m}),mx=rows[0].m,nd=Object.keys(days).length,rec=Object.keys(days).sort(function(a,b){return days[b]-days[a]})[0];
return'<div class="card tmc" id="tempsinfo">'+head+'<div class="tmbig">'+tmFmt(tot)+'</div><div class="tmsub">'+per+" · "+nd+" journée"+(nd>1?"s":"")+" au jardin</div></div>"+
'<div class="tmb2"><div class="tmdn">'+tmDonut(rows,tot)+'<div class="tmls">'+rows.map(function(q){return'<div class="tmr"><span class="tmem" style="background:'+q.c+'22;border-color:'+q.c+'">'+q.e+'</span><div class="tmx"><div class="tmt"><b>'+esc(q.n)+"</b><span>"+tmFmt(q.m)+" · "+Math.round(q.m/tot*100)+' %</span></div><div class="tmk"><i style="width:'+Math.max(4,q.m/mx*100)+"%;background:"+q.c+'"></i></div></div></div>'}).join("")+"</div></div>"+
'<div class="tmfs"><div class="tmf"><b>'+rows[0].e+" "+Math.round(rows[0].m/tot*100)+' %</b><span>'+esc(rows[0].n)+", n° 1</span></div><div class=\"tmf\"><b>"+tmFmt(tot/nd)+'</b><span>par journée</span></div><div class="tmf"><b>'+tmFmt(days[rec])+"</b><span>record · "+fd(rec)+"</span></div></div>"+
'<div class="tmh2">Rythme '+(TMS.r=="7"||TMS.r=="30"?"jour par jour":"mois par mois")+"</div>"+tmChart(tmBuckets(L))+'<div class="mut" style="margin-top:6px">Chaque couleur correspond à une tâche. Les temps se modifient depuis le journal ci-dessous (filtre ⏱️).</div></div></div>'}
var _vhTM=V.home;V.home=function(){var h=_vhTM(),c=tmCard(),i=h.indexOf('<div class="card" id="journal"');if(i>=0){var e=divEnd(h,i);if(e>0)return h.slice(0,e)+c+h.slice(e)}var j=h.indexOf('<div class="hg">');return j<0?h:h.slice(0,j)+c+h.slice(j)};
JNG.temps=["⏱️","Temps passé"];
var _jnE=jnEvents;jnEvents=function(){var E=_jnE();(S.temps||[]).forEach(function(t){if(!t.date||t.tk)return;var q=TM[t.k]||TM.autre;E.push({d:t.date,g:"temps",ic:"⏱️",ti:q[0]+" "+q[1]+" : "+tmFmt(t.min),su:t.note||"",ref:"temps:"+t.id})});return E.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0})};
document.addEventListener("click",function(e){var b=e.target.closest("[data-tm]");if(!b)return;var k=b.dataset.tm.split(":"),a=k[0];if(a=="r"){TMS.r=k[1];draw()}else if(a=="add")tmDlg();else if(a=="task"){var t=by("taches",k[1]);tmDlg(null,"autre",t?t.txt:"")}});


/* ===== À faire : tout afficher + Entretien « à faire plus tard » + ordre des tuiles de l'accueil ===== */
var TKX=false;
document.addEventListener("click",function(e){var b=e.target.closest("[data-tk]");if(!b)return;TKX=b.dataset.tk=="all";draw()});
var HOME_ORDER=[{t:"Météo du jour"},{t:"Semainier"},{id:"tempsinfo"},{id:"journal"},{t:"Frise de saison"},{t:"La roue de l’année"}];
function hmTitle(c){var h=c.querySelector(":scope > h2, :scope > h3, :scope > .sh h2, :scope > .sh h3, :scope > b, :scope > .sh b");return((h&&h.textContent)||"").replace(/\s+/g," ").trim()}
var _vhOrd=V.home;V.home=function(){var h=_vhOrd(),d=document.createElement("div");d.innerHTML=h;var kids=[].slice.call(d.children);if(!kids.length)return h;
kids=kids.filter(function(c){if(c.id=="tasks"||hmTitle(c).indexOf("Noter une tâche")==0){c.remove();return false}return true});var used=[],ord=[];HOME_ORDER.forEach(function(o){var f=kids.filter(function(c){return used.indexOf(c)<0&&(o.id?c.id==o.id:hmTitle(c).indexOf(o.t)==0)})[0];if(f){used.push(f);ord.push(f)}});
var head=[],rest=[],hg=[];kids.forEach(function(c){if(used.indexOf(c)>-1)return;if(c.classList.contains("hg"))hg.push(c);else if(!ord.length||c.classList.contains("sh")&&!rest.length&&kids.indexOf(c)<kids.indexOf(used[0]||c))head.push(c);else rest.push(c)});
var out=head.concat(ord,rest,hg);d.innerHTML="";out.forEach(function(c){d.appendChild(c)});return d.innerHTML};


/* ===== Du prévu au fait : cocher, durée, reporter, abandonner ===== */

function tkDur(t){var e=t.tm&&(S.temps||[]).filter(function(x){return x.id==t.tm})[0];return e?"⏱️ "+tmFmt(e.min):""}
function tkDone(t){t.ok=1;t.dd=TODAY;save();draw();tkToast(t)}
function tkUndo(t){t.ok=0;t.dd="";if(t.tm){S.temps=(S.temps||[]).filter(function(x){return x.id!=t.tm});t.tm=null}save();draw()}
function tkSet(t,min){S.temps=S.temps||[];var e=t.tm&&S.temps.filter(function(x){return x.id==t.tm})[0];if(e)e.min=min;else{e={id:uid()+S.temps.length,k:TM[t.k]?t.k:"autre",date:t.dd||TODAY,min:min,note:"",tk:t.id};S.temps.push(e);t.tm=e.id}save();draw()}
function tkToast(t){var e=document.getElementById("tkt");if(!e){e=document.createElement("div");e.id="tkt";document.body.appendChild(e)}
e.innerHTML="<b>✅ « "+esc(ixcut(t.txt,40))+" » noté dans le journal</b><div class=\"tkc\"><span>⏱️</span>"+[[15,"15 min"],[30,"30 min"],[60,"1 h"],[120,"2 h"]].map(function(x){return'<button type="button" data-tkq="'+x[0]+'" data-tid="'+t.id+'">'+x[1]+"</button>"}).join("")+'<button type="button" data-tkq="x" data-tid="'+t.id+'">Autre…</button><button type="button" class="un" data-tkq="undo" data-tid="'+t.id+'">Annuler</button></div>';e.style.display="block";clearTimeout(e._t);e._t=setTimeout(function(){e.style.display="none"},9000)}
function tkHide(ms){var e=document.getElementById("tkt");if(!e)return;clearTimeout(e._t);e._t=setTimeout(function(){e.style.display="none"},ms)}
function tkMore(id){var t=by("taches",id),d=document.getElementById("dlg");if(!t)return;var dw=new Date(TODAY+"T12:00:00").getDay(),we=(6-dw+7)%7||1,nw=(8-dw)%7||7;
d.innerHTML="<h3>⏭️ Reporter ou abandonner</h3><div class=\"mut\">"+esc(t.txt)+"</div><div class=\"tkd\"><button type=\"button\" data-tkr=\"1\">Demain</button><button type=\"button\" data-tkr=\""+we+"\">Ce week-end</button><button type=\"button\" data-tkr=\""+nw+"\">Semaine prochaine</button></div><label>Ou choisir une date<input type=\"date\" id=\"tkdt\" value=\""+addD(TODAY,1)+"\"></label><div class=\"row\"><button type=\"button\" class=\"ghost\" onclick=\"dlg.close()\">Fermer</button><button type=\"button\" class=\"del\" data-tkr=\"ab\">🗑 Abandonner</button><button type=\"button\" class=\"pri\" data-tkr=\"date\">Reporter</button></div>";
d.onclick=function(e){var b=e.target.closest("[data-tkr]");if(!b)return;var a=b.dataset.tkr;if(a=="ab"){t.ab=1;t.ok=0;toast("🗑 Tâche abandonnée (elle n’apparaît plus dans « À faire »).")}else{var nd=a=="date"?document.getElementById("tkdt").value:addD(TODAY,+a);if(!nd)return;t.date=nd;t.rep=(t.rep||0)+1;toast("⏭️ Reportée au "+fd(nd)+".")}d.onclick=null;d.close();save();draw()};d.showModal()}
document.addEventListener("click",function(e){var m=e.target.closest("[data-tk2]");if(m){tkMore(m.dataset.tk2);return}
var b=e.target.closest("[data-tkq]");if(!b)return;var t=by("taches",b.dataset.tid),a=b.dataset.tkq;if(!t)return;
if(a=="undo"){document.getElementById("tkt").style.display="none";tkUndo(t)}
else if(a=="x"){document.getElementById("tkt").style.display="none";F("⏱️ Temps passé",[{k:"h",l:"Heures",t:"number",v:""},{k:"mn",l:"Minutes",t:"number",v:""}],function(r){var mm=Math.round((+r.h||0)*60+(+r.mn||0));if(mm>0)tkSet(t,mm)})}
else{tkSet(t,+a);var el=document.getElementById("tkt");el.innerHTML="<b>⏱️ "+tmFmt(+a)+" notées pour « "+esc(ixcut(t.txt,34))+" »</b>";tkHide(2200)}});


/* ===== Suivi simplifié : Plants (semis + plantations), Graines, Récoltes ===== */
var JNX=false;
function plantsBlock(){var P=(S.plants||[]).slice().sort(function(a,b){return(a.date||"")<(b.date||"")?1:-1});
return'<div class="sh" style="margin-top:22px"><h2>Plantations</h2><button class="pri" data-a="plant">Planter</button></div>'+(P.length?P.map(function(p){return'<div class="card" style="margin-top:8px"><div style="display:flex;gap:12px;align-items:center"><span style="font-size:1.8rem">'+em(p.nom)+'</span><div class="grow" style="flex:1;min-width:0"><b>'+esc(p.nom)+'</b><div class="mut">'+esc(parc(p.pid))+(p.date?" · planté le "+fd(p.date):"")+'</div></div></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px"><button data-a="rec" data-n="'+esc(p.nom)+'">Récolter</button><button data-a="edit" data-t="plants" data-id="'+p.id+'">Modifier</button></div></div>'}).join(""):'<div class="empty">Aucune plantation pour le moment.</div>')}
var _vsuS=V.suivi;V.suivi=function(){if(["semis","recoltes","graines"].indexOf(sv)<0)sv="semis";var h=_vsuS(),e=divEnd(h,0),op=h.slice(0,h.indexOf(">")+1),B=[["semis","🌱 Plants"],["graines","📦 Graines"],["recoltes","🧺 Récoltes"]];
return op+B.map(function(b){return'<button class="'+(sv==b[0]?"pri":"")+'" data-sv="'+b[0]+'">'+b[1]+"</button>"}).join("")+"</div>"+h.slice(e)+(sv=="semis"?plantsBlock():"")};
var _vcalT=V.cal;V.cal=function(){return todoCard()+_vcalT()};
var _vhSv=V.home;V.home=function(){var h=_vhSv(),d=document.createElement("div");d.innerHTML=h;[].forEach.call(d.querySelectorAll("[data-fzgo]"),function(b){b.remove()});return d.innerHTML};


/* ===== Utilités des plantes : ajout facile ===== */
function utReg(x){if(!x||!x.g||!UTFAM[x.g])return;var k=utKey(x.n);if(UTFN[k])return;var it=[x.e||"✨",x.n,x.d||"Ajoutée par vous.",0,1];UTFAM[x.g].it.push(it);UTFN[k]={g:UTFAM[x.g],e:it[0],n:x.n,d:it[2],m:0,u:1}}
(S.utiAdd||[]).forEach(utReg);
var _utd2=utDelete;utDelete=function(n){var k=utKey(n),t=UTFN[k];_utd2(n);if(t&&t.u){t.g.it=t.g.it.filter(function(x){return utKey(x[1])!=k});delete UTFN[k]}};
var _utDlg2=utDlg;utDlg=function(n){_utDlg2(n);var d=document.getElementById("dlg"),q=d.querySelector("#utq"),u=d.querySelector("#utsel");if(q&&u){q.placeholder="🔎 Chercher une utilité (ex : présure, colle, teinture, miel…)";u.parentNode.insertBefore(q,u)}
var inp=d.querySelector("#uta");if(inp){var sel=document.createElement("select");sel.id="utaf";sel.style.cssText="margin:0;max-width:220px;flex:1 1 150px";sel.innerHTML='<option value="">Famille (facultatif)</option>'+UTN.map(function(g){return'<option value="'+g.id+'">'+esc(g.e+" "+g.s)+"</option>"}).join("");inp.after(sel);inp.placeholder="Nouvelle utilité (nom)"}};
var _utR2=utRender;utRender=function(){_utR2();var d=document.getElementById("dlg"),q=nrm(UT.q||"");if(q)d.querySelectorAll("#utmain .utc").forEach(function(c){c.style.display=c.dataset.ufs.indexOf(q)>-1?"":"none"})};
var _fiU=fiche;fiche=function(n){var h=_fiU(n),btn='<div style="margin:10px 0 2px"><button type="button" class="pri" data-f="ed" data-c="fn" data-n="'+esc(n)+'">＋ Ajouter une utilité à cette plante</button></div>',i=h.indexOf('<div class="igs">');return i<0?h:h.slice(0,i)+btn+h.slice(i)};
function utPlantsDlg(k){var t=UTFN[k];if(!t)return;var d=document.getElementById("dlg"),L=allPlants().slice().sort(function(a,b){return nrm(a)<nrm(b)?-1:1}),has={};L.forEach(function(n){if((getF(n).fn||[]).some(function(x){return utKey(x)==k}))has[n]=1});
d.innerHTML="<h3>"+esc(t.e+" "+t.n)+'</h3><div class="mut">Cochez les plantes qui ont cette utilité.</div><input class="utq" id="upq" type="search" placeholder="🔎 Chercher une plante…" style="margin:8px 0"><div style="max-height:48vh;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:4px 12px">'+L.map(function(n){return'<label class="upr" data-un="'+esc(nrm(n))+'" style="display:flex;gap:10px;align-items:center;padding:7px 0;margin:0"><input type="checkbox" value="'+esc(n)+'"'+(has[n]?" checked":"")+' style="width:auto;margin:0"><span>'+esc(fem(n)+" "+n)+"</span></label>"}).join("")+'</div><div class="row"><button type="button" class="ghost" onclick="dlg.close()">Annuler</button><button type="button" class="pri" id="upok">Enregistrer</button></div>';
d.querySelector("#upq").oninput=function(){var v=nrm(this.value);d.querySelectorAll(".upr").forEach(function(r){r.style.display=!v||r.dataset.un.indexOf(v)>-1?"":"none"})};
d.querySelector("#upok").onclick=function(){var ch=0;d.querySelectorAll(".upr input").forEach(function(i){var n=i.value,was=!!has[n];if(i.checked==was)return;var f=getF(n),fk=FK(n);S.fiches=S.fiches||{};var o=S.fiches[fk]=S.fiches[fk]||{};if(!o.n)o.n=f.n;var fn=(f.fn||[]).filter(function(x){return utKey(x)!=k});if(i.checked)fn.push(t.n);o.fn=fn;ch++});d.onclick=null;d.close();save();draw();toast(ch?"✔ "+ch+" plante"+(ch>1?"s":"")+" mise"+(ch>1?"s":"")+" à jour.":"Aucun changement.")};d.onclick=null;d.showModal()}
function utNew(){F("＋ Nouvelle utilité",[{k:"n",l:"Nom (ex : Présures végétales)",t:"text",v:"",r:1},{k:"g",l:"Famille",t:"select",o:UTN.map(function(g){return[g.id,g.e+" "+g.n]}),v:UTN[0].id},{k:"e",l:"Emoji (facultatif)",t:"text",v:""},{k:"d",l:"Description (facultatif)",t:"text",v:""}],function(r){var nm=String(r.n).replace(/[;,]/g," ").replace(/\s+/g," ").trim();if(!nm)return;if(S.utiDel)delete S.utiDel[nrm(nm)];UFS.fam={};UFS.fn={};if(UTFN[utKey(nm)]){UFS.fn[utKey(nm)]=1;toast("Cette utilité existe déjà : « "+utCanon(nm)+" ».");return}var x={n:nm,g:r.g,e:r.e||"",d:r.d||""};S.utiAdd=S.utiAdd||[];S.utiAdd.push(x);utReg(x);UFS.fn[utKey(nm)]=1})}
var _ufv2=ufView;ufView=function(){var h=_ufv2(),fn=Object.keys(UFS.fn),fa=Object.keys(UFS.fam);h=h.replace('<div class="sh"><h2>Plantes par utilité</h2></div>','<div class="sh"><h2>Plantes par utilité</h2><button type="button" class="pri" data-ufn="new">＋ Nouvelle utilité</button></div>');if(fn.length==1&&!fa.length&&UTFN[fn[0]])h=h.replace('<div class="ufb"><b>Résultat</b>','<button type="button" class="pri" data-ufn="pl:'+fn[0]+'" style="width:100%;margin-bottom:8px">＋ Ajouter ou retirer des plantes pour « '+esc(UTFN[fn[0]].n)+' »</button><div class="ufb"><b>Résultat</b>');return h};
document.addEventListener("click",function(e){var b=e.target.closest("[data-ufn]");if(!b)return;var v=b.dataset.ufn;if(v=="new")utNew();else if(v.indexOf("pl:")==0)utPlantsDlg(v.slice(3))});



/* ############################################################
   TUILES DES FICHES : CROISSANCE, NUTRITION, CLIMAT, CULTURE, PORT, RACINES, ENTRETIEN
   ############################################################ */
/* ===== Durée théorique de croissance (fiches plantes) ===== */
var DCU={jours:1,semaines:7,mois:30.4,ans:365},DCR={sr:"Du semis à la récolte",pr:"De la plantation à la première récolte",fr:"De la plantation aux premiers fruits",mat:"Jusqu’à l’âge adulte (taille adulte)",gg:"De la graine à la graine"};
function dcDays(v,u){return v*(DCU[u]||1)}
function dcN(x){return String(Math.round(x*10)/10).replace(".",",")}
function dcTxt(a,b,u){var mx=b||a,s=a&&b&&a!=b?dcN(a)+" à "+dcN(b):dcN(a||b);return s+" "+(u=="ans"?(mx<=1?"an":"ans"):u=="mois"?"mois":u=="semaines"?(mx<=1?"semaine":"semaines"):(mx<=1?"jour":"jours"))}
function dcLab(d){return d<60?Math.round(d)+" j":d<730?Math.round(d/30.4)+" mois":Math.round(d/365)+" ans"}
function dcEq(a,b,u){var d=dcDays(b||a,u),d0=dcDays(a||b,u),f=function(x,k){return dcN(x/k)};if((u=="jours"||u=="semaines")&&d>=60)return(d0!=d?f(d0,30.4)+" à ":"")+f(d,30.4)+" mois";if(u=="mois"&&d>=730)return(d0!=d?f(d0,365)+" à ":"")+f(d,365)+" ans";return""}
function ixDur(n,f,P){var d=f.dc,a=0,b=0,u="jours",ref="",note="";
if(d&&(d.a||d.b)){a=+d.a||0;b=+d.b||0;u=d.u||"jours";ref=DCR[d.r]||""}else{var c=crop(n);if(c&&c[5]){a=c[5];ref=DCR.sr+" (d’après votre calendrier)"}}
note=d&&d.t?d.t:"";if(!a&&!b&&!note)return"";var h="";
if(a||b){var d1=dcDays(a||b,u),d2=dcDays(b||a,u),sc=[30,60,90,120,180,270,365,540,730,1095,1825,3650,7300,18250].filter(function(x){return x>=d2*1.15})[0]||36500,eq=dcEq(a,b,u);
h+='<div style="font:700 1.55rem/1.15 var(--serif);color:'+P.leaf+'">'+esc(dcTxt(a,b,u))+"</div>"+(eq?'<div style="font-size:.82rem;color:'+P.mute+'">≈ '+esc(eq)+"</div>":"")+(ref?'<div style="margin-top:4px;font-size:.85rem">'+esc(ref)+"</div>":"")+
'<svg viewBox="0 0 200 34" width="100%" style="margin-top:6px" role="img" aria-label="Durée de croissance"><rect x="0" y="8" width="200" height="10" rx="5" fill="'+P.line+'"/><rect x="'+(d1/sc*200).toFixed(1)+'" y="8" width="'+Math.max(7,(d2-d1)/sc*200).toFixed(1)+'" height="10" rx="5" fill="'+P.leaf+'"/>'+(d1>0&&d2>d1?"":"")+'<text x="0" y="30" style="font-size:9px;fill:'+P.mute+'">0</text><text x="200" y="30" text-anchor="end" style="font-size:9px;fill:'+P.mute+'">'+dcLab(sc)+"</text></svg>"}
if(note)h+='<div style="margin-top:8px;font-size:.85rem;white-space:pre-line">'+esc(note)+"</div>";return h}
CARDS.dc=["Durée de croissance",function(f){var d=f.dc||{};return[tx("a","Durée minimale (nombre)",d.a||"","number"),tx("b","Durée maximale (facultatif)",d.b||"","number"),{k:"u",l:"Unité",t:"select",o:[["jours","jours"],["semaines","semaines"],["mois","mois"],["ans","ans"]],v:d.u||"jours"},{k:"r",l:"Entre quoi et quoi ?",t:"select",o:[["","— non précisé"]].concat(Object.keys(DCR).map(function(k){return[k,DCR[k]]})),v:d.r||""},tx("t","Précisions : variétés, conditions… (ex : Nantaise 90 j · Berlicum 130 j)",d.t||"","area")]},function(r,o){var a=+String(r.a).replace(",","."),b=+String(r.b).replace(",",".");o.dc=(a||b||(r.t||"").trim())?{a:a||0,b:b||0,u:r.u||"jours",r:r.r||"",t:(r.t||"").trim()}:null}];
IGB=(function(){var o={};Object.keys(IGB).forEach(function(k){o[k]=IGB[k];if(k=="taille")o.dc=function(f){return ixDur(f.n,f,IXS)}});if(!o.dc)o.dc=function(f){return ixDur(f.n,f,IXS)};return o})();
LBL.dc="Durée de croissance";
(function(){var g=XC.filter(function(x){return x[0]=="Milieu et culture"})[0];if(g)g[2].push(["Durée de croissance",34,function(c){var d=c.f.dc;if(!d||!(d.a||d.b))return"";return dcTxt(+d.a||0,+d.b||0,d.u||"jours")+(d.r&&DCR[d.r]?" · "+DCR[d.r]:" · ")+(d.t?" · "+d.t:"")}])})();
hf("Durée de croissance",function(v){var p=String(v||"").split(" · "),m=p[0].match(/([\d.,]+)\s*(?:à|-|–)?\s*([\d.,]+)?\s*(jours?|semaines?|mois|ans?)\b/i);if(!m)return null;var u=/^j/i.test(m[3])?"jours":/^s/i.test(m[3])?"semaines":/^m/i.test(m[3])?"mois":"ans",rk=Object.keys(DCR).filter(function(k){return DCR[k]==p[1]})[0]||"",nt=p.slice(rk?2:1).join(" · ").trim(),n=function(x){return x?+x.replace(",","."):0};return{dc:{a:n(m[1]),b:n(m[2]),u:u,r:rk,t:nt}}});

/* ===== Nutrition et goût (fiches plantes) ===== */
function ngCol(n){return"hsl("+Math.round((n-1)/9*120)+",68%,42%)"}
function ngNote(v){v=Math.round(+String(v).replace(",","."));return v>=1&&v<=10?v:0}
function ngBlock(t,v,txt){var n=ngNote(v),h='<div style="margin:2px 0 14px"><div style="font-size:.78rem;font-weight:700;letter-spacing:.04em;color:var(--mute)">'+t+"</div>";
if(n){h+='<div style="display:flex;align-items:baseline;gap:6px"><span style="font:700 1.7rem/1.15 var(--serif);color:'+ngCol(n)+'">'+n+'</span><span class="mut">/ 10</span></div><div style="display:flex;gap:3px;margin:4px 0 2px" role="img" aria-label="'+n+' sur 10">';
for(var i=1;i<=10;i++)h+='<i style="flex:1;height:10px;border-radius:3px;background:'+(i<=n?ngCol(i):"var(--line)")+'"></i>';
h+="</div>"}else h+='<div class="mut">Non notée</div>';
if(txt)h+='<div style="margin-top:6px;font-size:.9rem;white-space:pre-line">'+esc(txt)+"</div>";return h+"</div>"}
function ngSel(k,l,v){var o=[["","— Non notée —"]];for(var i=1;i<=10;i++)o.push([""+i,i+(i==1?" — le plus mauvais":i==10?" — le meilleur":"")]);return{k:k,l:l,t:"select",o:o,v:v?""+ngNote(v):""}}
var NGP=["Feuille","Fleur","Fruit","Graine","Racine","Bulbe","Tige","Jeune pousse","Sève"];
CARDS.ng=["Nutrition et goût",function(f){return[tx("x","Autres parties comestibles (séparées par des virgules)",(f.co||[]).filter(function(p){return NGP.map(function(q){return q.toLowerCase()}).indexOf(String(p).toLowerCase())<0}).join(", ")),tx("ct","Spécificités des parties comestibles (cru ou cuit, partie toxique, saison idéale…)",f.cot||"","area"),ngSel("a","Qualité nutritive (1 = rouge, mauvais · 10 = vert, excellent)",f.nua),tx("at","Remarques sur la qualité nutritive (vitamines, minéraux, fibres…)",f.nuat||"","area"),ngSel("b","Qualité gustative (1 = rouge, mauvais · 10 = vert, excellent)",f.gua),tx("bt","Remarques sur le goût (saveur, texture, meilleures variétés, usages…)",f.guat||"","area")]},function(r,o){o.co=Object.keys(r).filter(function(k){return/^p\d+$/.test(k)}).map(function(k){return r[k]}).concat(arr(r.x));o.cot=(r.ct||"").trim();o.nua=ngNote(r.a)||"";o.nuat=(r.at||"").trim();o.gua=ngNote(r.b)||"";o.guat=(r.bt||"").trim()}];
IGB=(function(){var o={};Object.keys(IGB).forEach(function(k){if(k=="ng")return;o[k]=IGB[k];if(k=="dc")o.ng=function(f){return ngBody(f)}});if(!o.ng)o.ng=function(f){return ngBody(f)};return o})();
function ngBody(f){var co=(f.co||[]).filter(Boolean);if(!co.length&&!f.cot&&!ngNote(f.nua)&&!ngNote(f.gua)&&!f.nuat&&!f.guat)return"";var ph=co.length||f.cot?'<div style="margin:2px 0 14px"><div style="font-size:.78rem;font-weight:700;letter-spacing:.04em;color:var(--mute)">PARTIES COMESTIBLES</div>'+(co.length?tgs(co):"")+(f.cot?'<div style="margin-top:6px;font-size:.9rem;white-space:pre-line">'+esc(f.cot)+"</div>":"")+"</div>":"";return ph+ngBlock("QUALITÉ NUTRITIVE",f.nua,f.nuat)+ngBlock("QUALITÉ GUSTATIVE",f.gua,f.guat)}
LBL.ng="Nutrition et goût";
var _ceNG=cardEdit;cardEdit=function(n,c){_ceNG(n,c);if(c!="ng")return;var f=getF(n),cur=(f.co||[]).map(function(x){return String(x).toLowerCase()}),fm=document.querySelector("#dlg form"),l0=fm&&fm.querySelector("label");if(!l0)return;var w=document.createElement("div");w.style.cssText="margin:4px 0 10px";w.innerHTML='<div style="font-weight:600;margin-bottom:6px">Quelle partie se mange ?</div>'+NGP.map(function(p,i){return'<label style="display:inline-flex;align-items:center;gap:6px;margin:0 14px 8px 0;cursor:pointer"><input type="checkbox" name="p'+i+'" value="'+esc(p)+'"'+(cur.indexOf(p.toLowerCase())>-1?" checked":"")+' style="width:auto;margin:0">'+esc(p)+"</label>"}).join("");fm.insertBefore(w,l0)};
(function(){var u=XC.filter(function(x){return x[0]=="Rôles et usages"})[0],pc=null;if(u){for(var i=0;i<u[2].length;i++)if(u[2][i][0]=="Parties comestibles"){pc=u[2].splice(i,1)[0];break}}
var cols=[];if(pc)cols.push(pc);
cols.push(["Spécificités des parties comestibles",38,function(c){return c.f.cot||""}],["Qualité nutritive (/10)",16,function(c){return ngNote(c.f.nua)||""},"ng"],["Qualité nutritive — remarques",38,function(c){return c.f.nuat||""}],["Qualité gustative (/10)",16,function(c){return ngNote(c.f.gua)||""},"ng"],["Qualité gustative — remarques",38,function(c){return c.f.guat||""}]);
var at=0;XC.forEach(function(x,i){if(x[0]=="Rôles et usages")at=i+1});XC.splice(at,0,["Nutrition et goût","FFA64B6B",cols])})();
(function(){var def={
"Identité":[["Emoji",10,"em"],["Climat",24,"clim"]],
"Milieu et culture":[["Espacement — précisions",34,"spn"]],
"Calendrier de culture":[["Germer en serre — précisions",34,"gst"],["Germer en pleine terre — précisions",34,"gtt"],["Repiquer — précisions",34,"trt"],["Récolter — précisions",34,"rct"],["Égrenage — précisions",34,"egt"],["Floraison — période (texte)",26,"flt"]],
"Textes de la fiche":[["Différentes espèces",44,"esp"],["Cultivars intéressants",44,"cu"]]};
Object.keys(def).forEach(function(gn){var g=XC.filter(function(x){return x[0]==gn})[0];if(!g)return;def[gn].forEach(function(d){var k=d[2];g[2].push([d[0],d[1],function(c){return c.f[k]||""}]);hf(d[0],function(v){return v?(function(o){o[k]=String(v);return o})({}):null})})})})();

/* ===== Climats (classification de Köppen) ===== */
var CLG=[["A","Les climats tropicaux (mégathermes)"],["B","Les climats secs (arides et semi-arides)"],["C","Les climats tempérés (mésothermes)"],["D","Les climats continentaux (microthermes)","Présents uniquement dans l’hémisphère Nord. Le mois le plus froid passe sous −3 °C (ou 0 °C) et le plus chaud dépasse 10 °C."],["E","Les climats polaires (héristothermes)","Aucune saison chaude : la température moyenne du mois le plus chaud ne dépasse jamais 10 °C, ce qui empêche la croissance des arbres."],["H","Climat de montagne (hors classification stricte de Köppen)"]];
var CLI=[
["af","A","Climat équatorial","Af",""],
["am","A","Climat de mousson","Am",""],
["aw","A","Climat de savane","Aw, As",""],
["bwh","B","Climat désertique chaud","BWh",""],
["bwk","B","Climat désertique froid","BWk",""],
["bsh","B","Climat semi-aride chaud","BSh",""],
["bsk","B","Climat semi-aride froid","BSk",""],
["cs","C","Climat méditerranéen","Csa, Csb","Csa : étés très chauds (moyenne supérieure à 22 °C) ; Csb : étés plus tempérés. Exemples : bassin méditerranéen (Csa), Californie côtière, Porto (Csb)."],
["cfa","C","Climat subtropical humide","Cfa","Étés chauds et très humides (orageux), hivers doux sans véritable saison sèche. Exemples : sud-est des États-Unis, sud-est de la Chine, Buenos Aires, plaine du Pô."],
["cfb","C","Climat océanique","Cfb","Influence maritime marquée : hivers doux, étés frais à tièdes, précipitations régulières toute l’année. Exemples : façade atlantique européenne (Paris, Londres), Nouvelle-Zélande, Vancouver."],
["cfc","C","Climat subpolaire océanique","Cfc","Étés courts et frais (moins de 4 mois au-dessus de 10 °C), mais hivers remarquablement doux pour la latitude grâce aux courants marins. Exemples : côte sud de l’Islande, îles Féroé, Terre de Feu."],
["cw","C","Climat subtropical d’altitude / de mousson tempérée","Cwa, Cwb, Cwc","Hivers secs et étés humides, souvent sur les hauts plateaux tropicaux où l’altitude rafraîchit les températures. Exemples : Mexico (Cwb), Addis-Abeba, nord de l’Inde (Cwa)."],
["dfa","D","Climat continental humide à été chaud","Dfa, Dwa, Dsa","Hivers froids et neigeux, étés chauds et orageux, très forts écarts de température entre janvier et juillet. Exemples : Chicago, New York, Bucarest (Dfa), Pékin (Dwa)."],
["dfb","D","Climat continental humide à été tempéré","Dfb, Dwb, Dsb","Hivers longs et rigoureux, étés doux et agréables. Exemples : Montréal, Moscou, Stockholm, Varsovie (Dfb)."],
["dfc","D","Climat subarctique / taïga","Dfc, Dwc, Dsc","Hivers très longs et glacials (souvent jusqu’à −30 °C ou −40 °C), étés très courts et frais (1 à 3 mois au-dessus de 10 °C). Exemples : grand Nord canadien, Sibérie centrale, Laponie."],
["dfd","D","Climat subarctique extrême","Dfd, Dwd, Dsd","Variante exclusivement sibérienne où la moyenne du mois le plus froid chute sous −38 °C. Exemples : Verkhoïansk et Oïmiakon (Russie)."],
["et","E","Climat de toundra","ET","Le mois le plus chaud reste entre 0 °C et 10 °C. Le sol dégèle brièvement en surface l’été (permafrost en profondeur) : mousses et lichens. Exemples : côtes du Groenland, Svalbard, nord de l’Alaska, îles Kerguelen."],
["ef","E","Climat d’inlandsis / calotte glaciaire","EF","Température moyenne inférieure à 0 °C tous les mois. Glace et neige éternelles, précipitations très faibles. Exemples : intérieur de l’Antarctique, centre du Groenland."],
["h","H","Climat de montagne","H","Dépend directement de l’altitude (environ −0,6 °C tous les 100 m) : tempéré en vallée, subarctique en forêt de conifères, toundra dans les alpages, glaciaire sur les sommets. Exemples : Alpes, Himalaya, cordillère des Andes."]];
function clLab(x){return x[2]+" ("+x[3]+")"}
function clList(f){return(f.cl||[]).map(function(id){return CLI.filter(function(x){return x[0]==id})[0]}).filter(Boolean)}
function climTxt(f){var l=clList(f).map(clLab).join(", "),p=f.clim||"";return l+(l&&p?" — ":"")+p}
CARDS.id[1]=function(f){return[tx("l","Nom latin",f.l),tx("e","Nom anglais",f.e),CARDS.fa[1](f)[0],tx("em","Emoji",f.em||fem(f.n)),tx("c","Climat — précisions (facultatif)",f.clim||"")]};
CARDS.id[2]=function(r,o){o.l=r.l;o.e=r.e;o.em=r.em;o.fam=r.f;o.clim=(r.c||"").trim();o.cl=Object.keys(r).filter(function(k){return/^cl\d+$/.test(k)}).map(function(k){return r[k]})};
var _ceCL=cardEdit;cardEdit=function(n,c){_ceCL(n,c);if(c!="id"&&c!="clim")return;var f=getF(n),cur=f.cl||[],fm=document.querySelector("#dlg form"),inp=fm&&fm.querySelector('[name="c"]'),l0=inp&&inp.closest("label");if(!l0)return;
var w=document.createElement("div");w.style.cssText="margin:6px 0 12px";w.innerHTML='<div style="font-weight:600;margin-bottom:6px">Climat(s) (classification de Köppen)</div>'+CLG.map(function(g){var its=CLI.filter(function(x){return x[1]==g[0]}),nb=its.filter(function(x){return cur.indexOf(x[0])>-1}).length;
return'<details style="margin:0 0 6px;border:1px solid var(--line);border-radius:10px;padding:6px 10px"'+(nb?" open":"")+'><summary style="cursor:pointer;font-weight:600">'+(g[0]=="H"?"":"Groupe "+g[0]+" : ")+esc(g[1])+(nb?' <span class="mut">· '+nb+" choisi"+(nb>1?"s":"")+"</span>":"")+"</summary>"+(g[2]?'<div class="mut" style="margin:4px 0 6px;font-size:.82rem">'+esc(g[2])+"</div>":"")+its.map(function(x){var i=CLI.indexOf(x);return'<label style="display:block;margin:6px 0;cursor:pointer"><span style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" name="cl'+i+'" value="'+x[0]+'"'+(cur.indexOf(x[0])>-1?" checked":"")+' style="width:auto;margin:3px 0 0"><span><b>'+esc(x[2])+'</b> <span class="mut">('+esc(x[3])+")</span>"+(x[4]?'<span class="mut" style="display:block;font-size:.8rem">'+esc(x[4])+"</span>":"")+"</span></span></label>"}).join("")+"</details>"}).join("");fm.insertBefore(w,l0)};
(function(){var g=XC.filter(function(x){return x[0]=="Identité"})[0];if(!g)return;g[2].forEach(function(c){if(c[0]=="Climat")c[0]="Climat — précisions"});g[2].push(["Climat (Köppen)",44,function(c){return clList(c.f).map(clLab).join(" ; ")}])})();
hf("Climat",function(v){return v?{clim:String(v)}:null});hf("Climat — précisions",function(v){return v?{clim:String(v)}:null});
hf("Climat (Köppen)",function(v){var ids=[];splitL(v).forEach(function(t){var k=nrm(t);CLI.forEach(function(x){if(k.indexOf(nrm(x[2]))==0&&ids.indexOf(x[0])<0)ids.push(x[0])})});return ids.length?{cl:ids}:null});

/* ===== Vitesse de croissance (déduite de la durée) ===== */
var DCS=["Très tardive","Tardive","Moyenne","Hâtive","Extra-hâtive"],
DCT={sr:[45,90,150,240],pr:[60,120,200,365],fr:[365,730,1460,2555],mat:[730,1825,4380,9125],gg:[120,240,365,730],"":[60,120,365,1095]};
function dcSpeed(n,f,au){if(!au&&f.dcv!==undefined&&f.dcv!==""&&f.dcv!==null&&DCS[+f.dcv])return{i:+f.dcv,r:"",man:1};var d=f.dc,a=0,b=0,u="jours",r="";if(d&&(d.a||d.b)){a=+d.a||0;b=+d.b||0;u=d.u||"jours";r=d.r||""}else{var c=crop(n);if(c&&c[5]){a=c[5];r="sr"}}if(!a&&!b)return null;var days=((dcDays(a||b,u)+dcDays(b||a,u))/2),t=DCT[r]||DCT[""],i=0;while(i<4&&days>t[i])i++;return{i:4-i,r:r}}
function dcSpeedHTML(sp,P){var col=["#B9702E","#C9A13B","#9BAF45","#5E9C4E","#2B6A47"],h='<div style="margin-top:12px"><div style="font-size:.78rem;font-weight:700;letter-spacing:.04em;color:'+P.mute+'">VITESSE DE CROISSANCE</div><div style="font:700 1.15rem/1.3 var(--serif);color:var(--ink)">'+DCS[sp.i]+'</div>';
h+='<svg viewBox="0 0 200 34" width="100%" style="margin-top:2px" role="img" aria-label="Vitesse de croissance : '+DCS[sp.i]+', sur une échelle de tardive à hâtive">';
for(var k=0;k<5;k++)h+='<rect x="'+(18+k*33)+'" y="14" width="31" height="9" rx="4" fill="'+(k==sp.i?col[k]:P.line)+'"/>';
var mx=18+sp.i*33+15.5;h+='<path d="M'+(mx-5)+' 6 L'+(mx+5)+' 6 L'+mx+' 13 Z" fill="'+col[sp.i]+'"/><text x="0" y="22" style="font-size:13px">🐢</text><text x="184" y="22" style="font-size:13px">🐇</text><text x="18" y="33" style="font-size:8px;fill:'+P.mute+'">tardive</text><text x="182" y="33" text-anchor="end" style="font-size:8px;fill:'+P.mute+'">hâtive</text></svg>';
h+='<div style="font-size:.78rem;color:'+P.mute+'">'+(sp.man?"Vitesse choisie manuellement":"Estimation selon la durée")+(sp.r&&DCR[sp.r]?" (« "+DCR[sp.r].toLowerCase()+" »)":"")+".</div></div>";return h}
var _ixDur=ixDur;ixDur=function(n,f,P){var h=_ixDur(n,f,P),sp=dcSpeed(n,f);if(!h)return sp&&sp.man?dcSpeedHTML(sp,P):h;if(!sp)return h;var m='<div style="margin-top:8px;font-size:.85rem;white-space:pre-line">',i=h.indexOf(m),add=dcSpeedHTML(sp,P);return i>-1?h.slice(0,i)+add+h.slice(i):h+add};
(function(){var g=XC.filter(function(x){return x[0]=="Milieu et culture"})[0];if(!g)return;g[2]=g[2].filter(function(c){return c[0]!="Croissance"});var j=0;g[2].forEach(function(c,i){if(c[0]=="Durée de croissance")j=i+1});g[2].splice(j,0,["Vitesse de croissance (déduite)",18,function(c){var s=dcSpeed(c.n,c.f);return s?DCS[s.i]:""}])})();

/* ===== Vitesse de croissance saisie à la main ===== */
(function(){var f0=CARDS.dc[1],s0=CARDS.dc[2],OPT=[["","— Automatique (déduite de la durée)"],["4","Extra-hâtive"],["3","Hâtive"],["2","Moyenne"],["1","Tardive"],["0","Très tardive"]];
CARDS.dc[1]=function(f){var a=f0(f),i=a.length-1;a.splice(i,0,{k:"v",l:"Vitesse de croissance (au choix, sans lien avec la durée)",t:"select",o:OPT,v:(f.dcv===undefined||f.dcv===""||f.dcv===null)?"":""+f.dcv});return a};
CARDS.dc[2]=function(r,o){s0(r,o);o.dcv=(r.v===""||r.v==null)?"":+r.v}})();
(function(){var g=XC.filter(function(x){return x[0]=="Milieu et culture"})[0];if(!g)return;g[2].forEach(function(c){if(c[0]=="Vitesse de croissance (déduite)")c[2]=function(c2){var s=dcSpeed(c2.n,c2.f,1);return s?DCS[s.i]:""}});var j=0;g[2].forEach(function(c,i){if(c[0]=="Vitesse de croissance (déduite)")j=i});g[2].splice(j,0,["Vitesse de croissance (saisie)",18,function(c){var v=c.f.dcv;return v===""||v==null||!DCS[+v]?"":DCS[+v]}])})();
hf("Vitesse de croissance (saisie)",function(v){var k=nrm(v||"");for(var i=0;i<5;i++)if(nrm(DCS[i])==k)return{dcv:i};var OLDV=["tres lente","lente","moyenne","rapide","tres rapide"];for(var j=0;j<5;j++)if(k==OLDV[j])return{dcv:j};return null});

/* ===== Planche botanique (grande image lisible, zoomable) ===== */

var pl2=document.createElement("input");pl2.type="file";pl2.accept="image/*";pl2.style.display="none";document.body.appendChild(pl2);
var plN="",PLZ=1,PLDEL=false,PLZS=[1,1.5,2,3,4];
BL.push("planche");
document.getElementById("dlg").addEventListener("close",function(){this.style.width="";this.style.maxWidth=""});
function plPanel(n,f,print){var e=esc(n);if(print)return f.planche?'<div class="ixp wide" style="break-inside:avoid"><h4>Planche botanique</h4><img src="'+f.planche+'" alt="Planche botanique" style="width:100%;height:auto;display:block"></div>':"";
if(!f.planche)return'<div class="ixp wide"><h4>Planche botanique</h4><div class="row" style="justify-content:center"><button type="button" data-pl="add" data-n="'+e+'">🖼️ Ajouter une planche botanique</button></div></div>';
return'<div class="ixp wide"><h4>Planche botanique</h4><img class="plm" data-pl="view" data-n="'+e+'" src="'+f.planche+'" alt="Planche botanique"><div class="mut" style="margin-top:4px">Touchez la planche pour l’agrandir et la lire en détail.</div></div>'}
var _ixPL=ixCard;ixCard=function(n,f,P,print){var h=_ixPL(n,f,P,print),m=plPanel(n,f,print);if(!m)return h;
if(!h)h=(print?"<h2>Carte d’identité</h2>":'<div class="sh" style="margin-top:14px"><h3>Carte d’identité</h3></div>')+'<div class="idx"></div>';
return h.replace('<div class="idx">','<div class="idx">'+m)};
function plCap(){return"Zoom ×"+PLZ+" · faites glisser pour parcourir la planche · double-touchez pour zoomer"}
function plView(n){var f=getF(n),d=document.getElementById("dlg");if(!f.planche)return;PLZ=1;PLDEL=false;d.style.width="min(96vw,1100px)";d.style.maxWidth="96vw";
d.innerHTML='<div class="plv"><img src="'+f.planche+'" alt="Planche botanique" style="width:100%"></div><div class="mut plc" style="text-align:center;margin:6px 0;font-size:.82rem">'+plCap()+'</div><div class="row" style="justify-content:center"><button type="button" data-pl2="out">− Réduire</button><button type="button" data-pl2="in">＋ Agrandir</button><button type="button" data-pl2="fit">Ajuster</button></div><div class="row" style="justify-content:center"><button type="button" data-pl2="rep">Remplacer</button><button type="button" data-pl2="del">Supprimer</button><button type="button" onclick="dlg.close()">Fermer</button></div>';
var im=d.querySelector(".plv img"),cap=d.querySelector(".plc"),setZ=function(z){PLZ=z;im.style.width=(z*100)+"%";cap.textContent=plCap()};
im.ondblclick=function(){setZ(PLZ>=2?1:2)};
d.onclick=function(e){var a=e.target.closest("[data-pl2]");if(!a)return;var k=a.dataset.pl2,i=PLZS.indexOf(PLZ);
if(k=="in")setZ(PLZS[Math.min(PLZS.length-1,i+1)]);else if(k=="out")setZ(PLZS[Math.max(0,i-1)]);else if(k=="fit")setZ(1);
else if(k=="rep"){plN=n;pl2.click()}
else if(k=="del"){if(!PLDEL){PLDEL=true;a.textContent="Confirmer la suppression";a.classList.add("del");return}PLDEL=false;var o=galOf(n);delete o.planche;save();d.close();draw();toast("Planche supprimée.")}};
if(!d.open)d.showModal()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-pl]");if(!b)return;var n=b.dataset.n;if(b.dataset.pl=="add"){plN=n;pl2.click()}else if(b.dataset.pl=="view")plView(n)});
pl2.onchange=function(){var fl=pl2.files[0];pl2.value="";if(!fl)return;var n=plN;
packImg(fl,2400,650,function(data,i){var o=galOf(n),old=o.planche;o.planche=data;
try{localStorage.setItem("potager",JSON.stringify(S))}catch(x){if(old)o.planche=old;else delete o.planche;toast("Espace de stockage plein : supprimez des photos ou une autre planche pour en ajouter.");return}
draw();toast("Planche ajoutée : "+fmtO(i.to)+" ("+i.w+"×"+i.h+" px).");var d=document.getElementById("dlg");if(d.open&&d.querySelector(".plv"))plView(n)},
function(){toast("Ce format d’image n’est pas pris en charge (essayez JPEG, PNG ou WebP).")})};
var _ulPL=usageLine;usageLine=function(){var c=0,t=0;Object.keys(S.fiches||{}).forEach(function(k){var p=(S.fiches[k]||{}).planche;if(p){c++;t+=p.length}});return _ulPL()+(c?'<p class="mut">Planches botaniques : '+c+" ("+fmtO(t)+").</p>":"")};
(function(){var g=XC.filter(function(x){return x[0]=="Identité"})[0];if(g)g[2].push(["Planche botanique",16,function(c){return c.f.planche?"Oui":""}])})();

/* ===== Tuile Culture : type biologique, cycle, port, racines, Raunkier ===== */
var CUG=[
["tb","Type biologique","a",["Herbacée","Graminoïde / chaume (graminées, bambous)","Succulente / cactée","Semi-ligneuse (sous-arbrisseau)","Ligneuse basse (arbrisseau)","Ligneuse moyenne (arbuste)","Ligneuse haute (arbre)","Stipe (palmier / arborescente)","Thalle / fronde (mousse / fougère)"]],
["cy","Cycle de vie","b",["Éphémère","Annuelle","Annuelle cultivée (vivace gélive)","Bisannuelle","Vivace (pérenne)"]],
["po","Port ou silhouette","c",["Dressé / érigé","Fastigié / colonnaire","Pyramidal / conique","Arrondi / en boule","Buissonnant / en touffe","Étalé / en parasol","Retombant / arqué","Pleureur","Rampant / couvre-sol / stolonifère","En rosette / acaule","Grimpant / volubile / lianescent","Sarmenteux","En coussin","Aquatique / flottant / palustre","Épiphyte / parasite"]],
["rs","Système racinaire et organes souterrains","d",["Pivotant","Fasciculé","Traçant","Rhizomateux","Bulbeux","Corme","Tubéreux","Tuberisé ou charnu","Adventif crampon ou aérien","Aquatique"]],
["rk","Forme de Raunkier","e",[["Phanérophyte","bourgeons > 25–50 cm sur tiges persistantes : arbres, arbustes, grandes lianes"],["Chaméphyte","bourgeons < 25–50 cm près du sol : sous-arbrisseaux, coussins"],["Hémicryptophyte","bourgeons au ras du sol : vivaces en rosette ou en touffe"],["Géophyte","bourgeons enfouis sous terre : bulbe, rhizome, tubercule"],["Hélophyte","bourgeons dans la vase / les marais, feuillage émergé"],["Hydrophyte","bourgeons immergés sous l’eau"],["Thérophyte","survie uniquement à l’état de graine : annuelles"],["Épiphyte / Parasite","porté sur un autre végétal, sans ancrage direct au sol"]]]];
function cuOpts(g){return g[3].map(function(o){return typeof o=="string"?[o,""]:o})}
function cuN(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim()}
var CULEG={fo:{herbacee:["tb","Herbacée"],arbre:["tb","Ligneuse haute (arbre)"],arbuste:["tb","Ligneuse moyenne (arbuste)"],grimpante:["po","Grimpant / volubile / lianescent"],liane:["po","Grimpant / volubile / lianescent"],graminee:["tb","Graminoïde / chaume (graminées, bambous)"]},
ra:{pivotante:["rs","Pivotant"],pivotant:["rs","Pivotant"],fasciculee:["rs","Fasciculé"],fasciculees:["rs","Fasciculé"],rhizome:["rs","Rhizomateux"],rhizomes:["rs","Rhizomateux"],laterales:["rs","Traçant"],superficielle:["rs","Traçant"],drageonnante:["rs","Traçant"],tracante:["rs","Traçant"],charnue:["rs","Tuberisé ou charnu"],bulbe:["rs","Bulbeux"],tubercule:["rs","Tubéreux"]}};
var _gFcu=getF;getF=function(n){var f=_gFcu(n),raw=(S.fiches||{})[FK(n)]||{},used=CUG.some(function(g){return raw[g[0]]!==undefined});
if(!used){var m={tb:[],po:[],rs:[]};["fo","ra"].forEach(function(k){(f[k]||[]).forEach(function(x){var e=CULEG[k][cuN(x)];if(e&&m[e[0]].indexOf(e[1])<0)m[e[0]].push(e[1])})});["tb","po","rs"].forEach(function(k){if(f[k]===undefined&&m[k].length)f[k]=m[k]})}
else{var fo=[],tb=f.tb||[],po=f.po||[];if(tb.indexOf("Ligneuse haute (arbre)")>-1)fo.push("Arbre");if(tb.indexOf("Ligneuse moyenne (arbuste)")>-1||tb.indexOf("Ligneuse basse (arbrisseau)")>-1)fo.push("Arbuste");if(tb.indexOf("Herbacée")>-1)fo.push("Herbacée");if(po.indexOf("Grimpant / volubile / lianescent")>-1||po.indexOf("Sarmenteux")>-1)fo.push("Grimpante");f.fo=fo}
return f};
function culBody(f){var H='<div style="font-size:.78rem;font-weight:700;letter-spacing:.04em;color:var(--mute);text-transform:uppercase">',h="";
CUG.forEach(function(g){var v=f[g[0]]||[];if(v.length)h+='<div style="margin:2px 0 10px">'+H+g[1]+"</div>"+tgs(v)+"</div>"});
if(f.cut)h+='<div style="margin:2px 0 4px">'+H+'Précisions</div><div style="font-size:.9rem;white-space:pre-line">'+esc(f.cut)+"</div></div>";return h}
CARDS.cul[1]=function(f){return[{k:"pp",l:"Port dessiné à l’échelle (utile si vous avez coché plusieurs ports)",t:"select",o:[["","Automatique (le premier de la liste)"]].concat(CUG[2][3].map(function(x){return[x,x]})),v:f.pp||""},{k:"rp",l:"Système racinaire dessiné à l’échelle (utile si vous en avez coché plusieurs)",t:"select",o:[["","Automatique (le premier de la liste)"]].concat(CUG[3][3].map(function(x){return[x,x]})),v:f.rp||""},tx("p","Précisions sur la culture (texte libre)",f.cut||"","area")]};
CARDS.cul[2]=function(r,o){CUG.forEach(function(g){var re=new RegExp("^"+g[0]+"\\d+$");o[g[0]]=Object.keys(r).filter(function(k){return re.test(k)}).map(function(k){return r[k]})});o.cut=(r.p||"").trim();o.pp=r.pp||"";o.rp=r.rp||""};
var _ceCU=cardEdit;cardEdit=function(n,c){_ceCU(n,c);if(c!="cul")return;var f=getF(n),fm=document.querySelector("#dlg form"),inp=fm&&fm.querySelector('[name="pp"]'),l0=inp&&inp.closest("label");if(!l0)return;
var w=document.createElement("div");w.style.cssText="margin:4px 0 12px";w.innerHTML='<div class="mut" style="margin-bottom:6px;font-size:.85rem">Plusieurs choix possibles dans chaque rubrique.</div>'+CUG.map(function(g){var cur=f[g[0]]||[],its=cuOpts(g);
return'<details style="margin:0 0 6px;border:1px solid var(--line);border-radius:10px;padding:6px 10px"'+(cur.length?" open":"")+'><summary style="cursor:pointer;font-weight:600">'+g[2]+" – "+esc(g[1])+(cur.length?' <span class="mut">· '+cur.length+" choisi"+(cur.length>1?"s":"")+"</span>":"")+"</summary>"+its.map(function(o,i){return'<label style="display:block;margin:6px 0;cursor:pointer"><span style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" name="'+g[0]+i+'" value="'+esc(o[0])+'"'+(cur.indexOf(o[0])>-1?" checked":"")+' style="width:auto;margin:3px 0 0"><span><b>'+esc(o[0])+"</b>"+(o[1]?'<span class="mut" style="display:block;font-size:.8rem">'+esc(o[1])+"</span>":"")+"</span></span></label>"}).join("")+"</details>"}).join("");fm.insertBefore(w,l0)};
(function(){var g=XC.filter(function(x){return x[0]=="Milieu et culture"})[0];if(!g)return;var at=0;g[2].forEach(function(c,i){if(c[0]=="Forme")at=i});g[2]=g[2].filter(function(c){return c[0]!="Forme"&&c[0]!="Racines"});
var cols=CUG.map(function(q){return[q[1],26,function(c){return(c.f[q[0]]||[]).join(" ; ")}]});cols.push(["Port dessiné (principal)",26,function(c){return c.f.pp||""}]);cols.push(["Système racinaire dessiné (principal)",30,function(c){return c.f.rp||""}]);cols.push(["Culture — précisions",34,function(c){return c.f.cut||""}]);g[2].splice.apply(g[2],[at,0].concat(cols))})();
CUG.forEach(function(g){hf(g[1],function(v){var toks=String(v||"").split(/;|,(?![^()]*\))/).map(cuN).filter(Boolean),ids=[];cuOpts(g).forEach(function(o){var b=cuN(o[0].replace(/\s*\(.*\)\s*$/,""));if(toks.some(function(t){return t==cuN(o[0])||t==b})&&ids.indexOf(o[0])<0)ids.push(o[0])});return ids.length?(function(r){r[g[0]]=ids;return r})({}):null})});
hf("Culture — précisions",function(v){return v?{cut:String(v)}:null});hf("Système racinaire dessiné (principal)",function(v){var k=cuN(v),r=CUG[3][3].filter(function(x){return cuN(x)==k})[0];return r?{rp:r}:null});hf("Port dessiné (principal)",function(v){var k=cuN(v),r=CUG[2][3].filter(function(x){return cuN(x)==k||cuN(x.replace(/\s*\(.*\)\s*$/,""))==k})[0];return r?{pp:r}:null});

/* ===== Famille fusionnée dans Identité ; tuiles Période de taille et Multiplication ===== */
function famTxt(f){var ids=famOf(f.n,f.fam);if(!ids.length)return"";return ids.map(function(id){return FA()[id].nom}).join(", ")+(f.fam?"":" · détectée automatiquement")}
var MPT=[["se","Semis"],["bo","Bouturage"],["ma","Marcottage"],["di","Division de touffe ou séparation d’organe"],["gr","Greffage"],["vi","Culture in vitro"]];

function mChips(sel){var h='<div class="mchs">';for(var i=1;i<=12;i++)h+='<label class="mch"><input type="checkbox" value="'+i+'"'+((sel||[]).indexOf(i)>-1?" checked":"")+"><span>"+M[i-1]+"</span></label>";return h+"</div>"}
function mStrip(m){var h='<div style="display:flex;gap:2px;margin:4px 0">';for(var i=1;i<=12;i++){var on=(m||[]).indexOf(i)>-1;h+='<i style="flex:1;text-align:center;font:600 .62rem/1.9 system-ui,sans-serif;border-radius:3px;font-style:normal;background:'+(on?"#2B6A47":"var(--line)")+";color:"+(on?"#fff":"var(--mute)")+'">'+"JFMAMJJASOND".charAt(i-1)+"</i>"}return h+"</div>"}
function mEntry(title,x){var m=x.m||[];return'<div style="margin:2px 0 12px"><div style="font-weight:700">'+esc(title)+(m.length?'<span style="font-weight:500;color:var(--mute)"> · '+mt(m)+"</span>":"")+"</div>"+(m.length?mStrip(m):"")+(x.t?'<div style="margin-top:4px;font-size:.9rem;white-space:pre-line">'+esc(x.t)+"</div>":"")+"</div>"}
var _gFtm=getF;getF=function(n){var f=_gFtm(n),raw=(S.fiches||{})[FK(n)]||{};
if(raw.tai===undefined&&(f.ta||[]).length)f.tai=f.ta.map(function(x){return{m:[],t:x}});
if(!MPT.some(function(t){return raw["mp"+t[0]]!==undefined})&&(f.mu||[]).length){var SS={printemps:[3,4,5],ete:[6,7,8],automne:[9,10,11],hiver:[12,1,2]};
f.mu.forEach(function(x){var k=cuN(x),c=/semis/.test(k)?"se":/bouture/.test(k)?"bo":/marcott/.test(k)?"ma":/division|separation|eclat|drageon/.test(k)?"di":/greff/.test(k)?"gr":/vitro/.test(k)?"vi":"";if(!c)return;var p=(String(x).match(/\((.*)\)/)||[])[1]||"",e=f["mp"+c]||{on:1,m:[],t:""};e.on=1;if(p){var q=SS[cuN(p)];if(q)q.forEach(function(v){if(e.m.indexOf(v)<0)e.m.push(v)});e.t=e.t?e.t+", "+p:p}f["mp"+c]=e})}
return f};
function taiBody(f){var e=f.tai||[];return e.map(function(x,i){return mEntry((e.length>1?"Taille "+(i+1):"Taille")+(x.m&&x.m.length?"":" · période non précisée"),x)}).join("")}
function mpBody(f){return MPT.map(function(t){var x=f["mp"+t[0]];if(!x)return"";var h=mEntry(t[1],x);return(x.m&&x.m.length)||x.t?h:h.replace("</div></div>",'</div><div class="mut" style="margin-top:2px">Technique possible</div></div>')}).join("")}
CARDS.tai=["Période de taille",function(){return[]},function(){}];CARDS.mp=["Multiplication",function(){return[]},function(){}];
if(CARDS.mul)CARDS.mul[0]="Multiplication — notes";
IGB=(function(){var o={};Object.keys(IGB).forEach(function(k){if(k=="fa"||k=="tai"||k=="mp")return;o[k]=IGB[k];if(k=="dc"){o.tai=taiBody;o.mp=mpBody}});if(!o.tai){o.tai=taiBody;o.mp=mpBody}return o})();
function tmRead(root){return[].slice.call(root.querySelectorAll(".tmbox")).map(function(r){return{m:[].slice.call(r.querySelectorAll("input[type=checkbox]:checked")).filter(function(i){return!i.classList.contains("mpon")}).map(function(i){return+i.value}),t:r.querySelector("textarea").value.trim(),on:!!(r.querySelector(".mpon")&&r.querySelector(".mpon").checked)}})}
function taiRow(x,i){return'<div class="tmbox"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b class="tmn">Taille '+(i+1)+'</b><button type="button" data-tmx="del">Supprimer</button></div><div class="mut" style="font-size:.85rem">Mois de la taille (plusieurs possibles)</div>'+mChips(x.m)+'<textarea rows="3" style="width:100%" placeholder="Pourquoi et comment tailler (ex : supprimer le bois mort, raccourcir d’un tiers, au-dessus d’un œil…)">'+esc(x.t||"")+"</textarea></div>"}
function taiDlg(n){var f=getF(n),d=document.getElementById("dlg"),E=(f.tai||[]).length?f.tai:[{m:[],t:""}];
d.innerHTML="<h3>✂️ Période de taille — "+esc(f.n)+'</h3><div class="mut">Une taille par bloc : choisissez les mois et expliquez-la. Vous pouvez en ajouter plusieurs pour l’année.</div><div id="tmL">'+E.map(taiRow).join("")+'</div><div class="row" style="justify-content:flex-start"><button type="button" data-tmx="add">＋ Ajouter une taille</button></div><div class="row"><button type="button" data-tmx="cancel">Annuler</button><button type="button" class="pri" data-tmx="save">Enregistrer</button></div>';
d.onclick=function(e){var b=e.target.closest("[data-tmx]");if(!b)return;var k=b.dataset.tmx,L=d.querySelector("#tmL");
if(k=="cancel")d.close();
else if(k=="add"){L.insertAdjacentHTML("beforeend",taiRow({m:[],t:""},L.children.length))}
else if(k=="del"){b.closest(".tmbox").remove();[].slice.call(L.querySelectorAll(".tmn")).forEach(function(x,i){x.textContent="Taille "+(i+1)})}
else if(k=="save"){galOf(n).tai=tmRead(L).filter(function(x){return x.m.length||x.t}).map(function(x){return{m:x.m,t:x.t}});save();d.close();draw()}};
if(!d.open)d.showModal()}
function mpDlg(n){var f=getF(n),d=document.getElementById("dlg");
d.innerHTML="<h3>🌱 Multiplication — "+esc(f.n)+'</h3><div class="mut">Pour chaque technique utilisable : cochez-la, choisissez les mois et expliquez comment faire.</div>'+MPT.map(function(t){var x=f["mp"+t[0]]||null;return'<details class="tmbox" data-c="'+t[0]+'"'+(x?" open":"")+'><summary style="cursor:pointer;font-weight:700">'+esc(t[1])+(x?" ✓":"")+'</summary><div class="tmbox" style="border:0;padding:6px 0 0;margin:0"><label style="display:flex!important;gap:8px;align-items:center;margin:6px 0"><input type="checkbox" class="mpon" style="width:auto;margin:0"'+(x?" checked":"")+"> Cette technique convient à cette plante</label>"+'<div class="mut" style="font-size:.85rem">Mois (plusieurs possibles)</div>'+mChips(x&&x.m)+'<textarea rows="3" style="width:100%" placeholder="Comment faire (matériel, substrat, âge du bois, conditions…)">'+esc(x&&x.t||"")+"</textarea></div></details>"}).join("")+'<div class="row"><button type="button" data-tmx="cancel">Annuler</button><button type="button" class="pri" data-tmx="save">Enregistrer</button></div>';
d.onclick=function(e){var b=e.target.closest("[data-tmx]");if(!b)return;if(b.dataset.tmx=="cancel")d.close();else if(b.dataset.tmx=="save"){var o=galOf(n);[].slice.call(d.querySelectorAll("details.tmbox")).forEach(function(r){var c=r.dataset.c,m=[].slice.call(r.querySelectorAll(".mch input:checked")).map(function(i){return+i.value}),t=r.querySelector("textarea").value.trim(),on=r.querySelector(".mpon").checked;o["mp"+c]=(on||m.length||t)?{on:1,m:m,t:t}:null});save();d.close();draw()}};
if(!d.open)d.showModal()}
var _ceTM=cardEdit;cardEdit=function(n,c){if(c=="tai")return taiDlg(n);if(c=="mp")return mpDlg(n);return _ceTM(n,c)};
/* export / import */
function eTxt(x){if(!x)return"";var m=x.m||[];return(m.length?mt(m):"")+(m.length&&x.t?" : ":"")+(x.t||"")}
function eParse(s){s=String(s||"").trim();if(!s)return null;if(cuN(s)=="oui")return{on:1,m:[],t:""};var i=s.indexOf(":"),head=i>-1?s.slice(0,i):s,r=pmon(head);if(r.v.length&&!r.bad)return{on:1,m:r.v,t:i>-1?s.slice(i+1).trim():""};return{on:1,m:[],t:s}}
(function(){var g=XC.filter(function(x){return x[0]=="Milieu et culture"})[0];if(!g)return;var at=g[2].length;g[2].forEach(function(c,i){if(c[0]=="Période de taille")at=i});g[2]=g[2].filter(function(c){return c[0]!="Période de taille"&&c[0]!="Multiplication"});
var cols=[["Tailles de l’année",40,function(c){return(c.f.tai||[]).map(eTxt).filter(Boolean).join(" | ")}]];MPT.forEach(function(t){cols.push(["Multiplication — "+t[1],30,function(c){var x=c.f["mp"+t[0]];return x?(eTxt(x)||"Oui"):""}])});g[2].splice.apply(g[2],[at,0].concat(cols))})();
hf("Tailles de l’année",function(v){var a=String(v||"").split(/\s*\|\s*|\n/).map(eParse).filter(Boolean).map(function(x){return{m:x.m,t:x.t}});return a.length?{tai:a}:null});
MPT.forEach(function(t){hf("Multiplication — "+t[1],function(v){var x=eParse(v);if(!x)return null;var r={};r["mp"+t[0]]=x;return r})});

/* ===== Silhouettes des ports (dessinées à l'échelle de la plante) ===== */
var SILD=(function(){
var BR="#7A5A3C";
function ns(w){return' vector-effect="non-scaling-stroke" stroke-width="'+w+'"'}
function crown(tf,inner){var hh=100*(1-tf)+(tf?3:0);return'<g transform="scale(1 '+(hh/72)+')">'+inner+"</g>"}
function trunk(tf){return tf?'<path d="M45 100 C47 90 46 80 47 '+(100*(1-tf)-6)+' L53 '+(100*(1-tf)-6)+' C54 80 53 90 55 100Z" fill="'+BR+'"/>':""}
function arc(d,P,w){return'<path d="'+d+'" fill="none" stroke="'+P.leaf+'" stroke-linecap="round" opacity=".92"'+ns(w||3)+"/>"}
function lf(x,y,rx,ry,rot,P,o){return'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+P.leaf+'" opacity="'+(o||.9)+'"'+(rot?' transform="rotate('+rot+" "+x+" "+y+')"':"")+"/>"}
var D={};
D["Dressé / érigé"]=function(tf,P){if(!tf){var h="<path d=\"M50 100 L50 8\" fill=\"none\" stroke=\""+P.leaf+'" stroke-linecap="round"'+ns(2.6)+"/>";for(var y=88,i=0;y>16;y-=15,i++){h+=lf(i%2?36:64,y,13,5,i%2?-28:28,P)+lf(i%2?64:36,y-7,12,4.6,i%2?28:-28,P,.8)}return h+lf(50,8,5,9,0,P)}
return trunk(tf)+crown(tf,'<path d="M14 52 C0 48 2 28 18 26 C16 10 38 2 50 12 C60 0 86 8 82 28 C98 30 100 52 84 54 C74 66 28 66 14 52Z" fill="'+P.leaf+'" opacity=".9"/><ellipse cx="38" cy="26" rx="15" ry="9" fill="'+P.leaf2+'" opacity=".45"/><ellipse cx="66" cy="34" rx="12" ry="7" fill="'+P.leaf2+'" opacity=".35"/>')};
D["Fastigié / colonnaire"]=function(tf,P){return'<path d="M50 0 C72 18 98 40 96 70 C94 92 70 100 50 100 C30 100 6 92 4 70 C2 40 28 18 50 0Z" fill="'+P.leaf+'" opacity=".9"/><path d="M50 8 C52 40 52 70 50 98" fill="none" stroke="'+P.leaf2+'" opacity=".55"'+ns(1.4)+'/><ellipse cx="38" cy="52" rx="10" ry="26" fill="'+P.leaf2+'" opacity=".3"/>'};
D["Pyramidal / conique"]=function(tf,P){return'<path d="M50 0 L67 26 L58 26 L77 54 L66 54 L98 93 L55 93 L55 100 L45 100 L45 93 L2 93 L34 54 L23 54 L42 26 L33 26 Z" fill="'+P.leaf+'" opacity=".9" stroke-linejoin="round"/><path d="M50 6 L50 90" fill="none" stroke="'+P.leaf2+'" opacity=".5"'+ns(1.2)+"/>"};
D["Arrondi / en boule"]=function(tf,P){return trunk(tf)+crown(tf,'<ellipse cx="50" cy="36" rx="49" ry="36" fill="'+P.leaf+'" opacity=".9"/><ellipse cx="38" cy="24" rx="20" ry="13" fill="'+P.leaf2+'" opacity=".4"/>')};
D["Buissonnant / en touffe"]=function(tf,P){var h='<path d="M4 100 C-2 70 12 42 30 48 C28 24 46 8 56 24 C68 6 92 24 82 46 C100 52 100 82 96 100Z" fill="'+P.leaf+'" opacity=".9"/>';h+='<path d="M50 100 L50 36 M40 100 L24 54 M60 100 L76 52 M28 100 L12 70 M72 100 L90 72 M50 70 L36 34 M52 66 L66 30" fill="none" stroke="'+P.leaf2+'" opacity=".6" stroke-linecap="round"'+ns(1.3)+"/>";return h};
D["Étalé / en parasol"]=function(tf,P){var t=tf||.4;return'<path d="M50 100 C48 82 52 60 49 36" fill="none" stroke="'+BR+'" stroke-linecap="round"'+ns(5)+'/><path d="M49 56 L22 34 M50 48 L80 32" fill="none" stroke="'+BR+'" stroke-linecap="round"'+ns(3)+'/><path d="M0 28 C0 10 30 2 50 6 C70 2 100 10 100 28 C86 40 62 33 50 35 C38 33 14 40 0 28Z" fill="'+P.leaf+'" opacity=".9"/><ellipse cx="40" cy="14" rx="20" ry="5" fill="'+P.leaf2+'" opacity=".4"/>'};
D["Retombant / arqué"]=function(tf,P){var h="";["M50 100 C50 52 58 6 94 34 C99 42 99 54 97 70","M50 100 C48 50 40 4 6 36 C1 44 1 56 3 72","M52 100 C56 62 72 36 90 46","M48 100 C44 62 28 36 10 48","M50 100 C50 40 50 20 50 14 C52 8 62 8 66 22"].forEach(function(d,i){h+=arc(d,P,i<2?3.4:2.6)});[[94,36],[97,60],[6,38],[3,62],[88,46],[12,50]].forEach(function(p,i){h+=lf(p[0],p[1],5,2.8,i%2?60:-60,P,.85)});return h};
D["Pleureur"]=function(tf,P){var t=tf||.32,b=100*(1-t);return'<path d="M45 100 C47 84 46 66 48 40 L54 40 C55 66 53 84 55 100Z" fill="'+BR+'"/><path d="M8 26 C8 6 92 6 92 26 L98 84 C93 90 87 84 85 72 C83 88 76 90 73 68 C70 88 62 90 60 62 L40 62 C38 90 30 88 27 68 C24 90 17 88 15 72 C13 84 7 90 2 84Z" fill="'+P.leaf+'" opacity=".9"/><path d="M20 28 L16 72 M32 32 L28 74 M68 32 L72 74 M80 28 L84 72" fill="none" stroke="'+P.leaf2+'" opacity=".55"'+ns(1.2)+"/>"};
D["Rampant / couvre-sol / stolonifère"]=function(tf,P){return'<path d="M0 100 L0 90 C6 66 20 64 27 80 C32 58 50 54 57 76 C64 62 84 64 90 80 C96 74 100 82 100 90 L100 100Z" fill="'+P.leaf+'" opacity=".9"/><path d="M2 96 C30 88 70 100 98 92" fill="none" stroke="'+P.leaf2+'" opacity=".7" stroke-linecap="round"'+ns(1.4)+'/><circle cx="27" cy="88" r="2.4" fill="'+P.leaf2+'" opacity=".8"/><circle cx="62" cy="86" r="2.4" fill="'+P.leaf2+'" opacity=".8"/>'};
D["En rosette / acaule"]=function(tf,P){var h="";[[-78,.9],[-48,1],[-22,1],[0,1.05],[22,1],[48,1],[78,.9]].forEach(function(a){var r=a[0],s=a[1];h+='<path d="M50 100 C38 86 36 52 50 '+(100-86*s)+' C64 52 62 86 50 100Z" fill="'+P.leaf+'" opacity=".88" transform="rotate('+r+" 50 100)"+(s?"":"")+'"/>'});return h+'<path d="M50 96 L50 22" fill="none" stroke="'+P.leaf2+'" opacity=".5"'+ns(1.2)+"/>"};
D["Grimpant / volubile / lianescent"]=function(tf,P){var h='<g stroke="'+BR+'" fill="none" stroke-linecap="round" opacity=".85"'+ns(2.2)+'><path d="M20 100 L20 2 M80 100 L80 2 M16 6 L84 6"/></g>';h+=arc("M20 100 C40 84 6 70 24 56 C40 44 6 30 22 18 C32 10 30 6 36 6",P,2.6)+arc("M80 100 C60 88 94 72 76 58 C60 46 92 32 78 20 C70 12 70 8 64 6",P,2.6);[[12,86],[30,70],[10,50],[30,36],[14,20],[88,84],[68,68],[90,48],[68,34],[86,18],[50,8]].forEach(function(p,i){h+=lf(p[0],p[1],6,3.2,i%2?40:-40,P,.9)});return h};
D["Sarmenteux"]=function(tf,P){var h="";["M50 100 C46 60 22 20 6 8","M50 100 C52 54 72 22 92 10","M48 100 C42 70 20 56 4 62","M52 100 C60 70 84 56 98 64","M50 100 C50 60 50 36 46 14"].forEach(function(d){h+=arc(d,P,2.2)});[[22,44],[10,16],[78,40],[90,18],[14,60],[88,62],[48,40],[46,18]].forEach(function(p,i){h+=lf(p[0],p[1],5,2.8,i*50,P,.85)+'<path d="M'+p[0]+" "+p[1]+" l"+(i%2?4:-4)+' -4" fill="none" stroke="'+P.leaf+'"'+ns(1.2)+"/>"});return h};
D["En coussin"]=function(tf,P){var h='<path d="M0 100 C2 62 24 38 50 38 C76 38 98 62 100 100Z" fill="'+P.leaf+'" opacity=".9"/>';[[24,78],[40,60],[58,56],[74,74],[50,80],[34,88],[66,90],[84,90],[14,92]].forEach(function(p){h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="'+P.leaf2+'" opacity=".6"/>'});return h};
D["Aquatique / flottant / palustre"]=function(tf,P){var h='<rect x="0" y="78" width="100" height="22" fill="#5B9BC4" opacity=".28"/><path d="M0 78 L100 78" stroke="#5B9BC4" opacity=".7"'+ns(1.5)+"/>";[[18,2],[26,16],[34,8],[12,22]].forEach(function(r){h+='<path d="M'+r[0]+" 80 C"+(r[0]-3)+" 50 "+(r[0]+3)+" 30 "+(r[0]+1)+" "+r[1]+'" fill="none" stroke="'+P.leaf+'" stroke-linecap="round"'+ns(2.4)+"/>"});h+='<ellipse cx="24" cy="20" rx="3" ry="9" fill="'+BR+'" transform="translate(0 -2)"/><ellipse cx="62" cy="79" rx="13" ry="3.4" fill="'+P.leaf+'" opacity=".9"/><ellipse cx="88" cy="80" rx="10" ry="3" fill="'+P.leaf+'" opacity=".9"/><circle cx="62" cy="75" r="3.6" fill="#EE8FB0"/>';return h};
D["Épiphyte / parasite"]=function(tf,P){var h='<path d="M0 90 C30 86 70 98 100 92 L100 100 L0 100Z" fill="'+BR+'"/>';[[-70,.8],[-40,.95],[-14,1],[14,1],[40,.95],[70,.8]].forEach(function(a){h+='<path d="M50 90 C40 80 38 58 50 '+(90-70*a[1])+' C62 58 60 80 50 90Z" fill="'+P.leaf+'" opacity=".9" transform="rotate('+a[0]+' 50 90)"/>'});return h+'<path d="M50 70 L50 40" fill="none" stroke="'+P.leaf2+'"'+ns(1.5)+'/><circle cx="50" cy="38" r="4" fill="#EE8FB0"/>'};
return D})();
function silTf(f){var tb=f.tb||[];if(tb.indexOf("Ligneuse haute (arbre)")>-1||tb.indexOf("Stipe (palmier / arborescente)")>-1)return.32;if(tb.some(function(x){return/^(Ligneuse|Semi)/.test(x)}))return.12;return 0}
function silMain(f){var l=(f.po||[]).filter(function(x){return SILD[x]});return f.pp&&l.indexOf(f.pp)>-1?f.pp:l[0]||""}
function silPort(f,cx,gy,w,h,P){var po=silMain(f);if(!po||!SILD[po])return"";return'<g transform="translate('+(cx-w/2)+" "+(gy-h)+") scale("+(w/100)+" "+(h/100)+')">'+SILD[po](silTf(f),P)+"</g>"}


/* ===== Systèmes racinaires (dessinés à l'échelle des racines) ===== */
var ROOTD=(function(){
var CR="#F0E1BC",OL="#8B6B4A",D={};
function ns(w){return' vector-effect="non-scaling-stroke" stroke-width="'+w+'"'}
function ln(d,P,w,o){return'<path d="'+d+'" fill="none" stroke="'+(P.rt||"#5A3E26")+'" stroke-linecap="round" opacity="'+(o||.85)+'"'+ns(w||1.2)+"/>"}
function org(d,extra){return'<path d="'+d+'" fill="'+CR+'" stroke="'+OL+'" stroke-linejoin="round"'+ns(1.2)+(extra||"")+"/>"}
function fan(P,n,x,y,a0,a1,len,w){var h="";for(var i=0;i<n;i++){var a=(a0+(a1-a0)*i/Math.max(1,n-1))*Math.PI/180,ex=x+Math.sin(a)*len*(.8+.2*((i*7)%3)/2),ey=y+Math.cos(a)*len*(.85+.15*((i*5)%4)/3);h+=ln("M"+x+" "+y+" Q"+(x+Math.sin(a)*len*.35)+" "+(y+Math.cos(a)*len*.55)+" "+ex.toFixed(1)+" "+ey.toFixed(1),P,w||1.1,.8)}return h}
D["Pivotant"]=function(P){return org("M45 0 C46 28 48 62 50 94 C52 62 54 28 55 0Z")+ln("M47 22 L30 30 M53 32 L72 40 M48 46 L34 58 M52 58 L66 68 M50 74 L40 84 M50 80 L60 90",P,1.1)+ln("M50 94 L50 99",P,1.3)};
D["Fasciculé"]=function(P){var h=fan(P,15,50,1,-78,78,86,1.1);return h+fan(P,9,50,1,-62,62,52,1)+ln("M36 20 L26 30 M64 22 L74 32 M24 40 L14 52 M76 42 L86 54 M44 36 L38 52 M56 38 L62 54",P,.9,.7)};
D["Traçant"]=function(P){return ln("M50 5 C34 7 18 10 3 17 M50 5 C66 7 82 10 97 17",P,2,.9)+ln("M30 8 L27 30 M16 12 L13 28 M70 8 L74 32 M84 12 L88 30 M50 6 L50 38 M40 7 L38 22 M60 7 L62 24",P,1.1)+ln("M3 17 L1 24 M97 17 L99 24 M27 30 L22 40 M74 32 L80 42 M50 38 L46 48",P,.9,.7)};
D["Rhizomateux"]=function(P){return'<path d="M6 18 C22 24 38 10 58 17 C72 22 86 12 95 16" fill="none" stroke="'+CR+'" stroke-linecap="round"'+ns(8)+'/><path d="M6 18 C22 24 38 10 58 17 C72 22 86 12 95 16" fill="none" stroke="'+OL+'" stroke-linecap="round" opacity=".7"'+ns(1)+'/>'+ln("M22 14 L21 8 M44 14 L43 7 M72 19 L73 11 M88 13 L88 7",P,1.8,.9)+ln("M16 22 L12 38 M32 18 L30 36 M48 15 L44 32 M64 20 L66 40 M80 17 L83 34 M24 21 L26 44 M56 17 L58 46",P,1)};
D["Bulbeux"]=function(P){return fan(P,9,50,40,-60,60,52,1)+org("M50 4 C62 12 68 26 62 36 C58 42 42 42 38 36 C32 26 38 12 50 4Z")+ln("M50 5 C44 16 44 30 47 40 M50 5 C56 16 56 30 53 40 M50 5 C40 14 38 28 42 38",P,.9,.6)+'<path d="M42 40 L58 40" stroke="'+OL+'"'+ns(2)+"/>"};
D["Corme"]=function(P){return fan(P,10,50,38,-66,66,56,1)+org("M33 12 C33 2 67 2 67 12 C71 24 63 38 50 38 C37 38 29 24 33 12Z")+ln("M36 14 C46 18 54 18 64 14 M35 22 C46 27 54 27 65 22 M37 30 C46 34 54 34 63 30",P,.9,.7)+ln("M40 3 L38 -1 M46 2 L45 -2 M54 2 L55 -2 M60 3 L62 -1",P,.9,.8)+org("M74 30 C80 26 88 30 86 36 C84 42 74 42 72 36 C71 33 72 31 74 30Z")};
D["Tubéreux"]=function(P){var h=ln("M50 0 L50 12 C44 18 34 28 28 40 M50 12 C58 16 66 24 70 34 M50 14 C50 30 52 46 56 62",P,1.3,.9);
[[28,46,15,10,-20],[70,40,13,9,18],[57,68,14,10,8],[40,74,11,8,-30]].forEach(function(t){h+='<ellipse cx="'+t[0]+'" cy="'+t[1]+'" rx="'+t[2]+'" ry="'+t[3]+'" fill="'+CR+'" stroke="'+OL+'"'+ns(1.2)+' transform="rotate('+t[4]+" "+t[0]+" "+t[1]+')"/><circle cx="'+(t[0]-3)+'" cy="'+(t[1]-1)+'" r="1.1" fill="'+OL+'"/><circle cx="'+(t[0]+4)+'" cy="'+(t[1]+2)+'" r="1.1" fill="'+OL+'"/>'});
return h+ln("M50 14 L38 24 M50 10 L62 18 M46 22 L40 34",P,.9,.7)};
D["Tuberisé ou charnu"]=function(P){return org("M34 0 C28 22 36 52 50 82 C64 52 72 22 66 0Z")+ln("M50 82 L50 97",P,1.4)+ln("M40 20 C44 34 46 52 50 78",P,.8,.5)+ln("M38 40 L26 46 M62 44 L74 52 M46 66 L38 74 M52 70 L60 78",P,.9,.8)};
D["Adventif crampon ou aérien"]=function(P){return ln("M50 0 C30 4 18 20 14 52 M50 0 C70 4 82 20 86 52",P,2.6,.9)+ln("M50 4 C38 10 30 30 30 58 M50 4 C62 10 70 30 70 58",P,2.2,.85)+fan(P,11,50,2,-70,70,64,1)+ln("M14 52 L10 60 M86 52 L90 60 M30 58 L28 66 M70 58 L72 66",P,1,.8)};
D["Aquatique"]=function(P){return ln("M50 0 C44 20 56 38 48 60 C44 72 50 82 50 94",P,1.4,.9)+ln("M40 0 C34 24 44 40 36 66 M60 0 C66 24 56 42 64 70 M30 0 C22 20 28 40 20 58 M70 0 C78 20 72 40 80 56",P,1.1,.85)+ln("M48 30 L38 36 M50 44 L62 50 M44 62 L34 70 M62 52 L72 58 M36 24 L28 28 M64 28 L72 32",P,.8,.7)};
return D})();
function rootMain(f){var l=(f.rs||[]).filter(function(x){return ROOTD[x]});return f.rp&&l.indexOf(f.rp)>-1?f.rp:l[0]||""}
var RCN=0;
function rootSil(f,x0,gy,w,d,P){var t=rootMain(f);if(!t||!(d>0)||!(w>0))return"";var id="rcp"+(RCN++);return'<g transform="translate('+x0+" "+gy+") scale("+(w/100)+" "+(d/100)+')"><clipPath id="'+id+'"><path d="M0 0 A50 100 0 0 0 100 0Z"/></clipPath><g clip-path="url(#'+id+')">'+ROOTD[t](P)+"</g></g>"}

/* ===== Réorganisation des tuiles, « Utilisations », « À surveiller » en texte libre ===== */
CARDS.uti[0]="Utilisations";
function inwTxt(f){return f.inw!==undefined?f.inw:(f.in||[]).join(", ")}
var _gFin=getF;getF=function(n){var f=_gFin(n);if(f.inw!==undefined){var t=String(f.inw).split(/\s*[,;\n]\s*/).filter(Boolean);f.in=t.every(function(x){return x.length<=28})?t:[]}return f};
CARDS.inc[1]=function(f){return[tx("v","À surveiller (texte libre : inconvénients, risques, points de vigilance…)",inwTxt(f),"area")]};
CARDS.inc[2]=function(r,o){o.inw=(r.v||"").trim()};
IGB.inc=function(f){var t=inwTxt(f);return t?'<p style="margin:0;max-width:70ch;white-space:pre-line">'+esc(t)+"</p>":""};
(function(){XC.forEach(function(g){g[2]=g[2].filter(function(c){return c[0]!="Semis et plantation"&&c[0]!="Multiplication (texte)"});g[2].forEach(function(c){if(c[0]=="À surveiller")c[2]=function(x){return inwTxt(x.f)};if(c[0]=="Utilisations et associations")c[0]="Utilisations"})})})();
hf("À surveiller",function(v){return v?{inw:String(v)}:null});
hf("Utilisations",function(v){return v?{uti:String(v)}:null});

/* ===== Entretien : facilité d'entretien de 1 à 5 ===== */
var ENL=["Très exigeante","Exigeante","Moyenne","Facile","Très facile"],ENC=["#B9702E","#C9A13B","#9BAF45","#5E9C4E","#2B6A47"];
function enNote(v){v=Math.round(+String(v).replace(",","."));return v>=1&&v<=5?v:0}
function enInfo(n){var c=ENC[n-1],h='<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 10px"><svg viewBox="0 0 150 30" width="150" height="30" role="img" aria-label="Facilité d’entretien : '+n+' sur 5">';
for(var i=1;i<=5;i++)h+='<g transform="translate('+((i-1)*30+3)+' 3)"><path d="M12 1 C21 6 23 17 12 25 C1 17 3 6 12 1Z" fill="'+(i<=n?c:"var(--line)")+'"/><path d="M12 6 L12 22" stroke="'+(i<=n?"rgba(255,255,255,.65)":"var(--mute)")+'" stroke-width="1.2" stroke-linecap="round" opacity="'+(i<=n?1:.45)+'"/></g>';
return h+'</svg><div><div style="font:700 1.25rem/1.1 var(--serif);color:'+c+'">'+n+'<span style="font-size:.85rem;font-weight:500;color:var(--mute)"> / 5</span></div><div style="font-weight:600;color:'+c+'">'+ENL[n-1]+'</div></div></div><div class="mut" style="font-size:.76rem;margin:-4px 0 8px">Facilité d’entretien · 1 = beaucoup de soins, 5 = presque aucun</div>'}
CARDS.ent[1]=function(f){return[{k:"n",l:"Facilité d’entretien (1 = très exigeante · 5 = très facile)",t:"select",o:[["","— Non notée —"],["1","1 — Très exigeante (beaucoup de soins)"],["2","2 — Exigeante"],["3","3 — Moyenne"],["4","4 — Facile"],["5","5 — Très facile (presque aucun soin)"]],v:enNote(f.entn)?""+enNote(f.entn):""},tx("v","Entretien — conseils (arrosage, taille, paillage, soins…)",f.ent||"","area")]};
CARDS.ent[2]=function(r,o){o.ent=(r.v||"").trim();o.entn=enNote(r.n)||""};
IGB.ent=function(f){var n=enNote(f.entn),t=f.ent;if(!n&&!t)return"";return(n?enInfo(n):"")+(t?'<p style="margin:0;max-width:70ch;white-space:pre-line">'+esc(t)+"</p>":"")};
(function(){XC.forEach(function(g){var i=-1;g[2].forEach(function(c,k){if(c[0]=="Entretien")i=k});if(i>-1)g[2].splice(i+1,0,["Facilité d’entretien (/5)",16,function(c){return enNote(c.f.entn)||""},"en"])})})();
hf("Facilité d’entretien (/5)",function(v){var n=enNote(v);return n?{entn:n}:null});


/* ############################################################
   IMPORT / EXPORT DES FICHES : VOCABULAIRE ET COLONNES, IDENTITÉ, ARCHIVAGE
   ############################################################ */
/* ===== Import : vocabulaire exact du questionnaire (codes, emoji, noms complets) ===== */
function qStrip(s){return String(s||"").replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,"").replace(/\s+/g," ").trim()}
function qEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
var CLC={};CLI.forEach(function(x){x[3].split(/,\s*/).forEach(function(c){CLC[c.toLowerCase()]=x[0]})});
hf("Climat (Köppen)",function(v){var ids=[];function add(i){if(i&&ids.indexOf(i)<0)ids.push(i)}
String(v||"").split(/[;\n]|,(?![^()]*\))/).forEach(function(t){t=qStrip(t);if(!t)return;var k=cuN(t),found=false;CLI.forEach(function(x){if(k.indexOf(cuN(x[2]))==0){add(x[0]);found=true}});
if(!found){var only=/^[A-Za-z]{1,3}(\s*[\/&+\-–,]\s*[A-Za-z]{1,3})*$/.test(t),inside=(t.match(/\(([^)]*)\)/)||[])[1];var src=only?t:(inside||"");(src.match(/[A-Za-z]{1,3}/g)||[]).forEach(function(w){add(CLC[w.toLowerCase()])})}});
return ids.length?{cl:ids}:null});
hf("Catégories",function(v,x){var m=catByName(),ids=[],unk=[],s=String(v||"");if(/berges,\s*talus,\s*zones humides/i.test(s)){ids.push("berge");s=s.replace(/(?:\p{Extended_Pictographic}\uFE0F?\s*)?berges,\s*talus,\s*zones humides/giu," ; ")}
s.split(/[;\n]|,(?![^()]*\))/).forEach(function(n){n=qStrip(n).replace(/^[\s,;]+|[\s,;]+$/g,"");if(!n)return;var id=m[nrm(n)];if(id){if(ids.indexOf(id)<0)ids.push(id)}else unk.push(n)});if(unk.length)x.unk=(x.unk||[]).concat(unk);return ids.length||unk.length?{cats:ids,_unk:unk}:null});
hf("Familles d’utilité",function(v){var h=nrm(qStrip(v)),ids=[];UTN.forEach(function(g){if(h.indexOf(nrm(g.n))>-1||h.indexOf(nrm(g.s))>-1||splitL(qStrip(v)).some(function(t){return nrm(t)==g.id}))ids.push(g.id)});return ids.length?{uf:ids}:null});
hf("Fonctions précises",function(v){var s=" "+qStrip(v).replace(/’/g,"'").replace(/sucre,\s*épice\)/i,"sucre, épices)")+" ",out=[],names=[];UTN.forEach(function(g){g.it.forEach(function(x){if(names.indexOf(x[1])<0)names.push(x[1])})});names.sort(function(a,b){return b.length-a.length});
names.forEach(function(n){var re=new RegExp(qEsc(n.replace(/’/g,"'")),"i");if(re.test(s)){var c=utCanon(n);if(out.indexOf(c)<0)out.push(c);s=s.replace(re," ; ")}});
splitL(s).forEach(function(t){t=t.replace(/^[\s;,]+|[\s;,]+$/g,"");if(!t)return;var c=utCanon(t);if(out.indexOf(c)<0)out.push(c)});return out.length?{fn:out}:null});
hf("Couleurs de fleurs",function(v){var P={};FCN.forEach(function(r){r.forEach(function(n){P[nrm(n)]=n})});FCNEU.forEach(function(c){P[nrm(c[0])]=c[0]});var s=String(v||"").replace(/abricot\s+rouille/i,"abricot, rouille"),out=[];
splitL(s).forEach(function(t){t=qStrip(t).replace(/'/g,"’");if(!t)return;var k=nrm(t);if(k=="fushia")k="fuchsia";var c=P[k]||t;if(out.map(nrm).indexOf(nrm(c))<0)out.push(c)});return out.length?{fc:out}:null});

/* ===== Renommages, colonnes retirées, export limité aux plantes du site ===== */
CARDS.sun[0]="Exposition";CARDS.no[0]="Notes et ressources";
(function(){var rm={"Différentes espèces":1,"Cultivars intéressants":1,"Besoin en eau (note)":1,"Emoji":1,"Dans mon calendrier":1};XC.forEach(function(g){g[2]=g[2].filter(function(c){return!rm[c[0]]})})})();
function siteSet(){var base={};C.forEach(function(c){base[FK(c[0])]=c[0]});Object.keys(PL).forEach(function(k){base[FK(k)]=getF(k).n});Object.keys(S.fiches||{}).forEach(function(k){if(!(S.gone||{})[k])base[FK(k)]=getF(k).n});
var names=Object.keys(base).map(function(k){return base[k]}),G=ctxBuild(names),set={};names.forEach(function(n){set[FK(n)]=n});
Object.keys(G.KIDS).forEach(function(pk){G.KIDS[pk].forEach(function(x){set[FK(x)]=x});var v=G.VIRT[pk];if(v)set[FK(v)]=v;else if(!set[pk])set[pk]=pk});return set}

hf("Notes et sources",function(v){return v?{no:String(v)}:null});
/* ===== Identité : Famille, Genre, Espèce, Variété ou cultivars, Nom anglais, Climat ===== */
var _gFid=getF;getF=function(n){var f=_gFid(n),raw=(S.fiches||{})[FK(n)]||{};
if(raw.gn!==undefined||raw.spc!==undefined)f.l=((f.gn||"")+" "+(f.spc||"")).trim();
else{var p=String(f.l||"").trim().split(/\s+/);if(p[0]){f.gn=p[0];f.spc=p.slice(1).join(" ")}}
return f};
CARDS.id[1]=function(f){return[CARDS.fa[1](f)[0],tx("nf","Famille absente de la liste ? Saisissez-la ici (elle sera créée)",""),tx("gn","Genre (ex : Solanum)",f.gn||""),tx("spc","Espèce (ex : lycopersicum)",f.spc||""),tx("cvr","Variété ou cultivar (ex : Cœur de bœuf)",f.cvr||""),tx("an","Autres noms (séparés par des virgules)",f.an||""),tx("e","Nom anglais",f.e||""),tx("em","Emoji",f.em||fem(f.n))]};
CARDS.id[2]=function(r,o){o.gn=(r.gn||"").trim();o.spc=(r.spc||"").trim();o.cvr=(r.cvr||"").trim();o.an=(r.an||"").trim();o.l=(o.gn+" "+o.spc).trim();o.e=r.e;o.em=r.em;o.fam=r.f;var nf=(r.nf||"").trim();if(nf){var fb=famByName()[nrm(nf)];if(!fb){fb="f"+uid();FA()[fb]={id:fb,nom:nf,lat:"",anc:"",p:{}}}o.fam=fb}};
(function(){var g=XC.filter(function(x){return x[0]=="Identité"})[0];if(!g)return;var at=0;g[2].forEach(function(c,i){if(c[0]=="Nom latin")at=i});g[2]=g[2].filter(function(c){return c[0]!="Nom latin"});
g[2].splice(at,0,["Genre",18,function(c){return c.f.gn||""}],["Espèce",20,function(c){return c.f.spc||""}],["Variété ou cultivar",24,function(c){return c.f.cvr||""}],["Autres noms",30,function(c){return c.f.an||""}])})();
hf("Genre",function(v){return v?{gn:String(v)}:null});hf("Espèce",function(v){return v?{spc:String(v)}:null});hf("Variété ou cultivar",function(v){return v?{cvr:String(v)}:null});hf("Variété ou cultivars",function(v){return v?{cvr:String(v)}:null});hf("Autres noms",function(v){return v?{an:String(v)}:null});

function ngHex(n){var h=(n-1)/9*120/360,q=.68,l=.52,t=q*Math.min(l,1-l),f=function(k){var x=(k+h*12)%12,v=l-t*Math.max(-1,Math.min(x-3,9-x,1));return("0"+Math.round(v*255).toString(16)).slice(-2)};return"FF"+(f(0)+f(8)+f(4)).toUpperCase()}
hf("Spécificités des parties comestibles",function(v){return v?{cot:String(v)}:null});hf("Qualité nutritive (/10)",function(v){var n=ngNote(v);return n?{nua:n}:null});hf("Qualité nutritive — remarques",function(v){return v?{nuat:String(v)}:null});hf("Qualité gustative (/10)",function(v){var n=ngNote(v);return n?{gua:n}:null});hf("Qualité gustative — remarques",function(v){return v?{guat:String(v)}:null});hf("Biodynamie (notes)",function(v){return v?{bio:String(v)}:null});

/* ===== Tableau Excel : mis à jour d'après les tuiles et formulaires de la fiche, dans l'ordre d'affichage ===== */
(function(){
var by={};XC.forEach(function(g){g[2].forEach(function(c){if(!by[c[0]])by[c[0]]=c})});
var col={};XC.forEach(function(g){col[g[0]]=g[1]});
by["Emoji"]=["Emoji",10,function(c){return c.f.em||fem(c.n)}];
by["Besoin en eau (note)"]=["Besoin en eau (note)",50,function(c){return c.f.ean||""}];
function pick(a){return a.map(function(n){return by[n]}).filter(Boolean)}
XC.length=0;
[
["Identité","FF2E6B4B",["Plante","Variété de","Famille","Genre","Espèce","Variété ou cultivar","Autres noms","Nom anglais","Emoji","Climat (Köppen)","Climat — précisions","Catégories"]],
["Culture","FF3F7CAC",["Type biologique","Cycle de vie","Port ou silhouette","Système racinaire et organes souterrains","Forme de Raunkier","Port dessiné (principal)","Système racinaire dessiné (principal)","Culture — précisions"]],
["Milieu et dimensions","FF2F8F9D",["Exposition","Besoin en eau","Besoin en eau (note)","Sol","pH","Zone(s) de rusticité","Hauteur (m)","Largeur (m)","Profondeur des racines (m)","Étalement des racines (m)"]],
["Croissance et multiplication","FF6D8F2E",["Durée de croissance","Vitesse de croissance (saisie)","Tailles de l’année","Multiplication — Semis","Multiplication — Bouturage","Multiplication — Marcottage","Multiplication — Division de touffe ou séparation d’organe","Multiplication — Greffage","Multiplication — Culture in vitro","Espacement entre plants","Espacement entre rangs","Espacement — précisions"]],
["Nutrition et goût",col["Nutrition et goût"]||"FFB5651D",["Parties comestibles","Spécificités des parties comestibles","Qualité nutritive (/10)","Qualité nutritive — remarques","Qualité gustative (/10)","Qualité gustative — remarques"]],
["Calendrier de culture","FFC77B1A",["Floraison","Floraison — période (texte)","Couleurs de fleurs","Germer en serre","Germer en serre — précisions","Germer en pleine terre","Germer en pleine terre — précisions","Repiquer","Repiquer — précisions","Récolter","Récolter — précisions","Égrenage","Égrenage — précisions"]],
["Description et rôles","FF7A5BA6",["Description","Familles d’utilité","Fonctions précises","Médicinal","Utilisations"]],
["Compagnonnage","FF2A8C82",["Bons compagnons","À éviter à proximité"]],
["Entretien et suivi","FF5F6B60",["Récolte et conservation","À surveiller","Entretien","Facilité d’entretien (/5)","Maladies et parasites","Syntropie et Biodynamie (notes)","Calendrier lunaire (notes)","Notes et ressources"]],
["Informations calculées (ne pas remplir)","FF8A948B",["Température minimale (°C)","Vitesse de croissance (déduite)","Planche botanique"]]
].forEach(function(g){XC.push([g[0],g[1],pick(g[2])])});
["Température minimale (°C)","Vitesse de croissance (déduite)","Planche botanique"].forEach(function(h){hf(h,function(){return null})});

var _bxF=buildX;
buildX=async function(X,P){var wb=await _bxF(X,P),rd=wb.getWorksheet("Lisez-moi"),thin={style:"thin",color:{argb:"FFD9DED2"}},bd={top:thin,left:thin,bottom:thin,right:thin};
function row(r,a,b){var A=rd.getCell("A"+r),B=rd.getCell("B"+r);A.value=a;A.font={bold:true};A.alignment={vertical:"top"};B.value=b;B.alignment={wrapText:true,vertical:"top"};rd.getRow(r).height=b.length>110?48:34}
row(4,"Feuille « Fiches »","Une ligne par plante. Les colonnes suivent l’ordre des tuiles de la fiche : Identité, Culture, Milieu et dimensions, Croissance et multiplication, Nutrition et goût, Calendrier de culture, Description et rôles, Compagnonnage, Entretien et suivi. Le dernier groupe (gris) est calculé par le site et ignoré à l’import.");
row(7,"Colonnes « Nutrition et goût »","Parties comestibles avec leurs spécificités, puis deux notes de 1 à 10 (qualité nutritive et gustative), chacune suivie de ses remarques. La durée de croissance est dans le groupe « Croissance et multiplication ».");
row(10,"Google Sheets","Pour l’ouvrir dans Google Sheets : Fichier, Importer, Importer, puis choisir ce fichier .xlsx.");
row(11,"Feuille « Compagnonnage »","Vos associations (origine « Mes associations ») et celles des listes fournies. Seules vos associations sont réimportées.");
row(12,"Réimporter ce fichier","Dans le site : Fiches, Importer. Les cases vides sont remplies ; une demande vous est faite avant d’écraser une valeur différente.");
row(14,"CONSIGNES POUR REMPLIR (IA)","Remplir la feuille « Fiches », une ligne par plante. Ne pas modifier les en-têtes ni l’ordre des colonnes. Laisser vide ce qui est inconnu. Ne pas remplir le groupe gris. Les valeurs à choix fermé sont listées dans la feuille « Valeurs autorisées ».");
row(15,"Plusieurs valeurs","Séparer par « ; » (point-virgule). Exemple : Fixateurs d’azote ; Pollinisateurs.");
row(16,"Mois","« févr.–avr., juil. » ou « 2-4, 7 ». Plusieurs périodes séparées par une virgule.");
row(17,"Exposition, eau, sol, fertilité","Exposition : Plein soleil, Ombre légère, Ombre modérée, Ombre, Ombre profonde. Fertilité : Autofertile, Partiellement autofertile, Autostérile ou Dioïque (M/F) ; les codes AF, PAF, AS, M/F sont acceptés. Besoin en eau : Peu, Moyen, Beaucoup. Sol : Léger, Moyen, Lourd, Aquatique. Plusieurs choix possibles, séparés par une virgule.");
row(18,"Nombres","pH : « 5,5 à 7,5 ». Zone(s) de rusticité : « 6, 7a ». Hauteur, largeur, racines : en mètres. Espacements : en cm, « 40 à 50 ». Notes : 1 à 10 (nutrition, goût) et 1 à 5 (facilité d’entretien).");
row(19,"Durée de croissance","« 90 à 120 jours · Du semis à la récolte · précisions ». Unités : jours, semaines, mois, ans. Libellés de la 2e partie dans « Valeurs autorisées ». Vitesse : Très tardive, Tardive, Moyenne, Hâtive, Extra-hâtive.");
row(20,"Multiplication et tailles","Cellule vide = non concerné. « Oui » ou « mars–avr. : explication ». Plusieurs mois ou périodes dans une même colonne : les séparer par « | ». Médicinal : Oui.");
row(21,"Famille, genre, espèce","Famille : nom de la liste « Familles ». Genre et Espèce dans deux colonnes (ex : Solanum / lycopersicum). Variété ou cultivar : seulement si la ligne est une variété.");
rd.getRow(14).getCell(1).font={bold:true,color:{argb:"FFB3341F"}};
/* feuille des valeurs autorisées */
var vs=wb.addWorksheet("Valeurs autorisées",{views:[{state:"frozen",ySplit:1}]}),L=[];
function add(h,a){L.push([h,a])}
try{add("Catégories",allCats().reduce(function(r,g){return r.concat(g[1].map(function(c){return c[1].replace(/^\S+\s/,"")}))},[]))}catch(e){}
try{add("Familles d’utilité",UTN.map(function(g){return g.s}))}catch(e){}
try{var fp=[];UTN.forEach(function(g){g.it.forEach(function(x){if(fp.indexOf(x[1])<0)fp.push(x[1])})});add("Fonctions précises",fp)}catch(e){}
try{CUG.forEach(function(g){add(g[1],g[3].slice())})}catch(e){}
try{add("Climat (Köppen)",CLI.map(function(x){return x[2]}))}catch(e){}
try{add("Durée de croissance — « entre quoi et quoi »",Object.keys(DCR).map(function(k){return DCR[k]}))}catch(e){}
try{add("Vitesse de croissance",DCS.slice())}catch(e){}
try{var cc=[];FCN.forEach(function(r){r.forEach(function(n){cc.push(n)})});FCNEU.forEach(function(c){if(cc.indexOf(c[0])<0)cc.push(c[0])});add("Couleurs de fleurs",cc)}catch(e){}
try{add("Parties comestibles (suggestions)",NGP.slice())}catch(e){}
try{add("Familles botaniques",Object.keys(FA()).map(function(i){return FA()[i].nom}).sort())}catch(e){}
L.forEach(function(c,i){vs.getColumn(i+1).width=Math.min(48,Math.max(22,c[0].length+4));var h=vs.getCell(1,i+1);h.value=c[0];h.font={bold:true,color:{argb:"FFFFFFFF"}};h.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF2E6B4B"}};h.alignment={wrapText:true,vertical:"middle"};h.border=bd;c[1].forEach(function(v,j){var x=vs.getCell(2+j,i+1);x.value=v;x.alignment={wrapText:true,vertical:"top"}})});
vs.getRow(1).height=34;
return wb};
})();

/* ===== Nouvelles tuiles : « Climat » (avant Rusticité) et « Fruits » (avant Nutrition et goût) ===== */

var KPC={A:"#3E9B4F",B:"#D9A441",C:"#4C93D1",D:"#7A6BC4",E:"#6BB8C8",H:"#8B7B6B"};
CARDS.clim=["Climat",function(f){return[tx("c","Précisions sur le climat (facultatif)",f.clim||"")]},function(r,o){o.clim=(r.c||"").trim();o.cl=Object.keys(r).filter(function(k){return/^cl\d+$/.test(k)}).map(function(k){return r[k]})}];
IGB.clim=function(f){var L=clList(f),p=(f.clim||"").trim();if(!L.length&&!p)return"";return(L.length?'<div class="kpw">'+L.map(function(x){return'<span class="kp" style="--kc:'+KPC[x[1]]+'"><i>'+esc(x[3].split(",")[0])+"</i>"+esc(x[2])+"</span>"}).join("")+"</div>":"")+(p?'<div class="mut" style="margin-top:8px">'+esc(p)+"</div>":"")};

var FRC=[["u","L’Ultra-Frais","Le jour J à 3 jours","⚡","#4FA3D1"],["f","Le Frais à Court Terme","3 jours à 2 semaines","🧺","#4FAE74"],["m","La Moyenne Conservation","2 semaines à 2 mois","📦","#E0A030"],["l","La Longue Conservation","2 à 9 mois","🏺","#A0643A"]];
function frN(v){v=parseFloat(String(v==null?"":v).replace(",","."));return v>0?v:0}
function frFmt(x){return String(Math.round(x*100)/100).replace(".",",")}
function frRng(a,b){a=frN(a);b=frN(b);if(!a&&!b)return"";if(a&&b&&a!=b)return frFmt(Math.min(a,b))+" à "+frFmt(Math.max(a,b));return frFmt(a||b)}
function frMean(a,b){a=frN(a);b=frN(b);return a&&b?(a+b)/2:(a||b)}
function frSvg(f){var D=frMean(f.frda,f.frdb),L=frMean(f.frla,f.frlb);if(!D&&!L)return"";var w,h;if(D&&L){w=D;h=L}else if(D){w=D;h=D}else{w=L;h=L*.5}
var mx=Math.max(w,h),s=84/mx,rw=w*s/2,rh=h*s/2,cx=18+rw+2,cy=10+rh+4,bx=cx-rw,by=cy+rh+14,ex=cx+rw+14;
var o='<svg viewBox="0 0 215 '+Math.ceil(cy+rh+30)+'" role="img" aria-label="Taille du fruit"><defs><radialGradient id="frg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F7B267"/><stop offset="1" stop-color="#E4572E"/></radialGradient></defs>';
o+='<path d="M'+cx+' '+(cy-rh)+' q2 -9 8 -12" stroke="#3E7C3A" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="'+(cx+8)+'" cy="'+(cy-rh-9)+'" rx="7" ry="3.5" fill="#5BAA4F" transform="rotate(-25 '+(cx+8)+' '+(cy-rh-9)+')"/>';
o+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rw+'" ry="'+rh+'" fill="url(#frg)" stroke="#B8401F" stroke-width="1.5"/>';
var ln='stroke="currentColor" stroke-width="1.2" opacity=".6"';
if(D){o+='<line x1="'+bx+'" y1="'+by+'" x2="'+(cx+rw)+'" y2="'+by+'" '+ln+'/><line x1="'+bx+'" y1="'+(by-3)+'" x2="'+bx+'" y2="'+(by+3)+'" '+ln+'/><line x1="'+(cx+rw)+'" y1="'+(by-3)+'" x2="'+(cx+rw)+'" y2="'+(by+3)+'" '+ln+'/><text x="'+cx+'" y="'+(by+14)+'" font-size="11" text-anchor="middle" fill="currentColor" font-weight="700">'+(L?"Ø ":"")+(frRng(f.frda,f.frdb))+" cm</text>"}
if(L&&D){o+='<line x1="'+ex+'" y1="'+(cy-rh)+'" x2="'+ex+'" y2="'+(cy+rh)+'" '+ln+'/><line x1="'+(ex-3)+'" y1="'+(cy-rh)+'" x2="'+(ex+3)+'" y2="'+(cy-rh)+'" '+ln+'/><line x1="'+(ex-3)+'" y1="'+(cy+rh)+'" x2="'+(ex+3)+'" y2="'+(cy+rh)+'" '+ln+'/><text x="'+(ex+7)+'" y="'+(cy+4)+'" font-size="11" fill="currentColor" font-weight="700">L '+frRng(f.frla,f.frlb)+" cm</text>"}
if(L&&!D){o+='<line x1="'+bx+'" y1="'+by+'" x2="'+(cx+rw)+'" y2="'+by+'" '+ln+'/><text x="'+cx+'" y="'+(by+14)+'" font-size="11" text-anchor="middle" fill="currentColor" font-weight="700">Longueur '+frRng(f.frla,f.frlb)+" cm</text>"}
return o+"</svg>"}
function frWt(f){var a=frN(f.frpa),b=frN(f.frpb);if(!a&&!b)return"";var lo=Math.min(a||b,b||a),hi=Math.max(a||b,b||a),P=function(g){return Math.max(0,Math.min(1,Math.log(Math.max(g,1))/Math.log(10)/4))*100},l=P(lo),w=Math.max(2,P(hi)-l),txt=lo!=hi?frFmt(lo)+" à "+frFmt(hi):frFmt(lo);
return'<div class="frb2"><div class="frh">⚖️ Poids</div><div class="frv">'+txt+" <small>g</small></div>"+(hi>=1000?'<div class="mut">soit '+(lo!=hi?frFmt(lo/1000)+" à "+frFmt(hi/1000):frFmt(lo/1000))+" kg</div>":"")+'<div class="frw" title="Échelle logarithmique"><b style="left:'+l+"%;width:"+w+'%"></b></div><div class="frt"><span style="left:0">1 g</span><span style="left:25%">10 g</span><span style="left:50%">100 g</span><span style="left:75%">1 kg</span><span style="left:100%">10 kg</span></div></div>'}
function frRate(n){var c=n>0?ngCol(1+(n-1)*9/4):"";return'<div class="st">'+[1,2,3,4,5].map(function(i){return'<i'+(i<=n?' style="background:'+c+'"':"")+"></i>"}).join("")+"</div>"}
function frCons(f){var any=f.frc||FRC.some(function(c){return f["frn"+c[0]]});if(!any&&!f.frt)return"";var h="";if(any)h+='<div><div class="frh">🗓️ Conservation</div><div class="frc">'+FRC.map(function(c){var n=+f["frn"+c[0]]||0,on=f.frc==c[0];return'<div style="--kc:'+c[4]+'"'+(on?' class="on"':"")+">"+(on?'<span class="pr">★ Principale</span>':"")+'<div class="e">'+c[3]+'</div><div class="n">'+esc(c[1])+'</div><div class="d">'+esc(c[2])+"</div>"+frRate(n)+'<div class="sc">'+(n?n+" / 5":'<span class="mut">—</span>')+"</div></div>"}).join("")+"</div></div>";
if(f.frt)h+='<div class="'+(any?"":"")+'">'+(typeof wnFmt=="function"?wnFmt(f.frt):"<p>"+esc(f.frt)+"</p>")+"</div>";return h}
IGB.fr=function(f){var sz=frSvg(f),wt=frWt(f),cs=frCons(f);if(!sz&&!wt&&!cs)return"";return'<div class="fri">'+((sz||wt)?'<div class="frs">'+(sz?'<div>'+sz+"</div>":"")+wt+"</div>":"")+cs+"</div>"};
var FRSEL=[["","— Non renseigné —"],["1","1 — très courte"],["2","2 — courte"],["3","3 — moyenne"],["4","4 — bonne"],["5","5 — excellente"]];
CARDS.fr=["Fruits",function(f){return[tx("da","Diamètre du fruit — de (cm)",f.frda||"","number"),tx("db","Diamètre — à (cm) (facultatif)",f.frdb||"","number"),tx("la","Longueur du fruit — de (cm)",f.frla||"","number"),tx("lb","Longueur — à (cm) (facultatif)",f.frlb||"","number"),tx("pa","Poids du fruit — de (g)",f.frpa||"","number"),tx("pb","Poids — à (g) (facultatif)",f.frpb||"","number"),{k:"c",l:"Catégorie de conservation principale",t:"select",o:[["","— Non renseignée —"]].concat(FRC.map(function(c){return[c[0],c[1]+" ("+c[2]+")"]})),v:f.frc||""}].concat(FRC.map(function(c){return{k:"n"+c[0],l:"Note de conservation : "+c[1]+" ("+c[2]+")",t:"select",o:FRSEL,v:String(f["frn"+c[0]]||"")}})).concat([tx("t","Conservation — texte libre (une ligne commençant par * devient une puce)",f.frt||"","area")])},function(r,o){["da","db","la","lb","pa","pb"].forEach(function(k){var v=frN(r[k]);o["fr"+k]=v?String(v):""});o.frc=r.c||"";FRC.forEach(function(c){o["frn"+c[0]]=r["n"+c[0]]||""});o.frt=(r.t||"").trim()}];
LBL.frda="Fruit — diamètre (cm) — de";LBL.frdb="Fruit — diamètre (cm) — à";LBL.frla="Fruit — longueur (cm) — de";LBL.frlb="Fruit — longueur (cm) — à";LBL.frpa="Fruit — poids (g) — de";LBL.frpb="Fruit — poids (g) — à";LBL.frc="Fruit — conservation principale";LBL.frnu="Fruit — note Ultra-Frais";LBL.frnf="Fruit — note Frais à Court Terme";LBL.frnm="Fruit — note Moyenne Conservation";LBL.frnl="Fruit — note Longue Conservation";LBL.frt="Fruit — conservation (texte)";

/* ordre des tuiles : Climat juste avant Rusticité, Fruits juste avant Nutrition et goût */
IGB=(function(){var o={},cl=IGB.clim,fr=IGB.fr;Object.keys(IGB).forEach(function(k){if(k=="clim"||k=="fr")return;if(k=="z")o.clim=cl;if(k=="ng")o.fr=fr;o[k]=IGB[k]});if(!o.clim)o.clim=cl;if(!o.fr)o.fr=fr;return o})();
var _fiFR=fiche;fiche=function(n){return _fiFR(n).replace('data-f="ed" data-c="fr"','style="grid-column:1/-1" data-f="ed" data-c="fr"')};

/* export / import Excel */
(function(){
var gI=XC.filter(function(g){return g[0]=="Identité"})[0],gM=XC.filter(function(g){return g[0]=="Milieu et dimensions"})[0],cl=[];
if(gI)gI[2]=gI[2].filter(function(c){if(c[0]=="Climat (Köppen)"||c[0]=="Climat — précisions"){cl.push(c);return false}return true});
cl.sort(function(a,b){return a[0]=="Climat (Köppen)"?-1:1});
if(gM){var i=gM[2].map(function(c){return c[0]}).indexOf("Zone(s) de rusticité");if(i<0)i=gM[2].length;gM[2].splice.apply(gM[2],[i,0].concat(cl))}
var fc=[["Fruit — diamètre (cm)",18,function(c){return frRng(c.f.frda,c.f.frdb)}],["Fruit — longueur (cm)",18,function(c){return frRng(c.f.frla,c.f.frlb)}],["Fruit — poids (g)",18,function(c){return frRng(c.f.frpa,c.f.frpb)}],["Fruit — conservation principale",30,function(c){var x=FRC.filter(function(k){return k[0]==c.f.frc})[0];return x?x[1]:""}]];
FRC.forEach(function(k){fc.push(["Fruit — note "+k[1].replace(/^L[ea’'] ?/,"").replace(/^La /,"")+" (/5)",16,function(c){return c.f["frn"+k[0]]||""},"en"])});
fc.push(["Fruit — conservation (texte)",44,function(c){return c.f.frt||""}]);
var at=XC.map(function(g){return g[0]}).indexOf("Nutrition et goût");if(at<0)at=XC.length;XC.splice(at,0,["Fruits","FFC4553A",fc]);
function rg(v){var m=String(v==null?"":v).replace(/(\d),(\d)/g,"$1.$2").match(/\d+(?:\.\d+)?/g)||[];return m.map(parseFloat).filter(function(x){return x>0})}
function rgH(a,b){return function(v){var n=rg(v);if(!n.length)return null;var o={};o[a]=String(Math.min.apply(0,n));o[b]=n.length>1&&Math.max.apply(0,n)!=Math.min.apply(0,n)?String(Math.max.apply(0,n)):"";return o}}
hf("Fruit — diamètre (cm)",rgH("frda","frdb"));hf("Fruit — longueur (cm)",rgH("frla","frlb"));hf("Fruit — poids (g)",rgH("frpa","frpb"));
hf("Fruit — conservation principale",function(v){var k=nrm(v),id=/ultra/.test(k)?"u":/court/.test(k)?"f":/moyenne/.test(k)?"m":/longue/.test(k)?"l":/^[ufml]$/.test(k)?k:"";return id?{frc:id}:null});
FRC.forEach(function(c){var nm=c[1].replace(/^L[ea’'] ?/,"").replace(/^La /,"");hf("Fruit — note "+nm+" (/5)",function(v){var n=Math.round(parseFloat(String(v).replace(",",".")));if(!(n>=1&&n<=5))return null;var o={};o["frn"+c[0]]=String(n);return o})});
hf("Fruit — conservation (texte)",function(v){return v?{frt:String(v)}:null});
var _bxFR=buildX;buildX=async function(X,P){var wb=await _bxFR(X,P),rd=wb.getWorksheet("Lisez-moi"),vs=wb.getWorksheet("Valeurs autorisées");
function row(r,a,b){var A=rd.getCell("A"+r),B=rd.getCell("B"+r);A.value=a;A.font={bold:true};A.alignment={vertical:"top"};B.value=b;B.alignment={wrapText:true,vertical:"top"};rd.getRow(r).height=b.length>110?48:34}
row(4,"Feuille « Fiches »","Une ligne par plante. Les colonnes suivent l’ordre des tuiles de la fiche : Identité, Culture, Milieu et dimensions (avec le Climat, juste avant la Rusticité), Croissance et multiplication, Fruits, Nutrition et goût, Calendrier de culture, Description et rôles, Compagnonnage, Entretien et suivi. Le dernier groupe (gris) est calculé par le site et ignoré à l’import.");
row(22,"Fruits","Diamètre et longueur en cm, poids en g : un nombre ou une fourchette « 5 à 8 ». Conservation principale : une seule catégorie (voir « Valeurs autorisées »). Notes de 1 à 5 (1 = très courte, 5 = excellente) pour chacune des 4 catégories, laissées vides si non concernées.");
row(23,"Climat","Plusieurs climats de Köppen séparés par « ; » (noms exacts dans « Valeurs autorisées »), puis les précisions dans « Climat — précisions ».");
if(vs){var j=1;while(vs.getCell(1,j).value)j++;var h=vs.getCell(1,j);h.value="Fruit — catégories de conservation";h.font={bold:true,color:{argb:"FFFFFFFF"}};h.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFC4553A"}};h.alignment={wrapText:true,vertical:"middle"};vs.getColumn(j).width=40;FRC.forEach(function(c,i){var x=vs.getCell(2+i,j);x.value=c[1]+" ("+c[2]+")";x.alignment={wrapText:true,vertical:"top"}})}
return wb}
})();

/* ===== Titre de la fiche librement modifiable (le nom interne reste la clé des liens : calendrier, associations, catégories…) ===== */
function ftl(f){return String((f&&f.t)||"").trim()||(f&&f.n)||""}
(function(){
var _i1=CARDS.id[1],_i2=CARDS.id[2];
CARDS.id[1]=function(f){return[tx("t","Titre de la fiche <span class=\"mut\">(libre — nom interne : "+esc(f.n)+")</span>",f.t||f.n||"")].concat(_i1(f))};
CARDS.id[2]=function(r,o){_i2(r,o);o.t=(r.t||"").trim()};
LBL.t="Titre de la fiche";
var gI=XC.filter(function(g){return g[0]=="Identité"})[0];
if(gI)gI[2].splice(1,0,["Titre de la fiche",26,function(c){return c.f.t||""}]);
hf("Titre de la fiche",function(v){v=String(v==null?"":v).trim();return v?{t:v}:null});
var _bxT=buildX;buildX=async function(X,P){var wb=await _bxT(X,P),rd=wb.getWorksheet("Lisez-moi");
var A=rd.getCell("A24"),B=rd.getCell("B24");A.value="Plante et Titre de la fiche";A.font={bold:true};A.alignment={vertical:"top"};B.value="« Plante » est le nom interne : il sert à retrouver la fiche, ne pas le modifier. « Titre de la fiche » est le titre affiché, libre ; laisser vide pour garder le nom de la plante.";B.alignment={wrapText:true,vertical:"top"};rd.getRow(24).height=48;return wb}
})();

/* ===== Archivage des fiches du catalogue ===== */
function isArch(n){return!!(S.arch||{})[FK(n)]}
(function(){
var _ssA=siteSet;siteSet=function(){var set=_ssA(),ar=Object.keys(S.arch||{});if(!ar.length)return set;var G2=ctxBuild(Object.keys(set).map(function(k){return set[k]}));ar.forEach(function(k){delete set[k];(G2.KIDS[k]||[]).forEach(function(x){delete set[FK(x)]})});return set};
var _frA=frow;frow=function(n,mine){if(isArch(n))return"";var p=typeof CTX!="undefined"&&CTX&&CTX.PAR?CTX.PAR[FK(n)]:null;if(p&&isArch(p))return"";return _frA(n,mine)};
document.addEventListener("click",function(e){var b=e.target.closest("[data-f=add]");if(b&&S.arch)delete S.arch[FK(b.dataset.n||"")]},true);
document.addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(!b)return;var a=b.dataset.f,k=FK(b.dataset.n||"");
if(a=="arch"){S.arch=S.arch||{};S.arch[k]=b.dataset.n||1;fv=null;save();draw();window.scrollTo(0,0);toast("Fiche archivée : elle n’apparaît plus dans le catalogue ni dans l’export des plantes du site.")}
else if(a=="unarch"){delete (S.arch||{})[k];save();draw()}});
var _fiA=fiche;fiche=function(n){var h=_fiA(n),e=esc(n),ar=isArch(n);
if(ar){h=h.replace('<div class="sh" style="margin-top:14px">','<div class="card" style="margin:12px 0 0;border-left:6px solid #8A948B">📦 <b>Fiche archivée</b> — masquée du catalogue et absente de l’export « plantes présentes sur le site ».</div><div class="sh" style="margin-top:14px">')}
if(!inCal(n)){var btn=ar?'<button data-f="unarch" data-n="'+e+'">'+IC("archive-restore")+' Désarchiver</button>':'<button data-f="arch" data-n="'+e+'">'+IC("archive")+' Archiver</button>';h=h.replace('>Ajouter au calendrier</button>','>Ajouter au calendrier</button>'+btn)}
h=h.replace(/(data-f="rm" data-n="[^"]*")>Supprimer la fiche<\/button>/,'$1 title="Supprimer la fiche" aria-label="Supprimer la fiche"><svg class="i" aria-hidden="true"><use href="#i-trash-2"/></svg></button>');return h};
var _fsA=fiches;fiches=function(){var h=_fsA();if(fv)return h;
var g=Object.keys(S.arch||{}).filter(function(k){var v=S.arch[k];return!(S.gone||{})[k]&&!inCal(typeof v=="string"?v:getF(k).n)});
if(!fm){h=h.replace(/(<input id="q"[^>]*>)/,function(m){return m+(selm?'<div class="card selbar"><b id="selc"></b><div class="row" style="margin:6px 0 0;justify-content:flex-start"><button type="button" data-sl="all">Tout cocher</button><button type="button" data-sl="none">Tout décocher</button><button type="button" class="pri" data-sl="arch" id="sla"><svg class="i" aria-hidden="true"><use href="#i-archive"/></svg> Archiver</button><button type="button" class="pri" data-sl="unarch" id="slu"><svg class="i" aria-hidden="true"><use href="#i-archive-restore"/></svg> Désarchiver</button><button type="button" data-sl="off"><svg class="i" aria-hidden="true"><use href="#i-x"/></svg> Terminer</button></div></div>':'<div class="row" style="justify-content:flex-start;margin:8px 0 0"><button type="button" data-sl="on"><svg class="i" aria-hidden="true"><use href="#i-check-square"/></svg> Sélectionner plusieurs fiches</button></div>')})}
return h+(g.length?'<div class="card" style="margin-top:18px"><b><svg class="i" aria-hidden="true"><use href="#i-archive"/></svg> Fiches archivées ('+g.length+')</b><div class="mut" style="margin:4px 0 0">Masquées du catalogue et de l’export « plantes présentes sur le site ». '+(selm?'Cochez-les puis « Désarchiver ».':'Touchez-en une pour l’ouvrir et la désarchiver, ou utilisez « Sélectionner plusieurs fiches ».')+'</div><div class="chips" style="margin-top:8px">'+g.map(function(k){var v=S.arch[k],nm=typeof v=="string"?v:getF(k).n,f=getF(nm);return selm?'<label class="chip" style="cursor:pointer"><input type="checkbox" class="fck" data-sel="'+esc(nm)+'"'+(SEL[FK(nm)]?' checked':'')+' style="display:inline-block;width:auto;margin:0 6px 0 0;vertical-align:middle">'+esc(ftl(f)||nm)+'</label>':'<button class="chip" data-f="open" data-n="'+esc(nm)+'">'+esc(ftl(f)||nm)+"</button>"}).join("")+"</div></div>":"")};

/* ===== Duplication d’une fiche ===== */
document.addEventListener("click",function(e){var b=e.target.closest('[data-f="dup"]');if(!b)return;var n=b.dataset.n;F("Dupliquer « "+n+" »",[tx("n","Nom de la nouvelle plante ou variété",n+" (copie)")],function(r){var nn=(r.n||"").trim(),k=FK(nn);if(!nn)return;S.fiches=S.fiches||{};if(S.fiches[k]||inCal(nn)||Object.keys(PL).some(function(x){return FK(x)==k})){toast("Une fiche « "+nn+" » existe déjà.");return}var o=JSON.parse(JSON.stringify(getF(n)));["photo","photos","par","id"].forEach(function(x){delete o[x]});o.n=nn;o.em=fem(n);S.fiches[k]=o;if(S.gone)delete S.gone[k];if(S.arch)delete S.arch[k];save();fv=nn;draw();window.scrollTo(0,0);toast("Fiche dupliquée : modifiez-la à votre guise.")})});
/* ===== Plantes favorites (étoile) ===== */
document.addEventListener("click",function(e){var b=e.target.closest('[data-f="fav"]');if(!b)return;var k=FK(b.dataset.n);S.fav=S.fav||{};var on=!S.fav[k];if(on)S.fav[k]=1;else delete S.fav[k];save();b.classList.toggle("on",on);b.title=on?"Retirer des favoris":"Ajouter aux favoris";toast(on?"Ajoutée aux favoris.":"Retirée des favoris.")});

/* ############################################################
   ZONES DE PERMACULTURE, DUPLICATION, FAVORIS, SÉLECTION MULTIPLE
   ############################################################ */
/* ===== Fertilité (pollinisation) : tuile placée juste avant « Multiplication » ===== */
var FERT={AF:["AF","Autofertile","Fructifie seule : un seul plant suffit."],
PAF:["PAF","Partiellement autofertile","Produit davantage avec une autre plante pour la pollinisation croisée."],
AS:["AS","Autostérile","Un plant seul ne peut pas fructifier : il faut une autre plante compatible à proximité."],
MF:["M/F","Dioïque (M/F)","Il existe des plants mâles et des plants femelles : il faut les deux pour obtenir des fruits."]};
CARDS.fe=["Fertilité",function(f){return[{k:"fe",l:"Type de fertilité",t:"select",o:[["","— Non précisée"],["AF","AF — Autofertile"],["PAF","PAF — Partiellement autofertile"],["AS","AS — Autostérile"],["MF","M/F — Dioïque (plantes mâles et femelles)"]],v:f.fe||""}]},function(r,o){o.fe=r.fe||""}];
LBL.fe="Fertilité";
function fertParse(v){var s=nrm(String(v==null?"":v)).replace(/[^a-z\/ ]/g,"").trim();if(!s)return null;
 if(s=="paf"||s.indexOf("partiellement")>-1)return"PAF";if(s=="as"||s.indexOf("autosteri")>-1)return"AS";
 if(s=="af"||s.indexOf("autofertile")>-1||s.indexOf("autofertil")>-1)return"AF";
 if(s=="mf"||s=="m/f"||s.indexOf("dioiq")>-1||s.indexOf("male")>-1)return"MF";return null}
function ftTile(n){var f=getF(n),k=FERT[f.fe]?f.fe:"",body="";
 if(k){body='<div class="ftw">'+["AF","PAF","AS","MF"].map(function(c){return'<span class="ftc'+(c==k?" on":"")+'" title="'+esc(FERT[c][1])+'">'+FERT[c][0]+"</span>"}).join("")+'</div><div class="ftd"><b>'+esc(FERT[k][1])+"</b> — "+esc(FERT[k][2])+"</div>"}
 return ecard(n,"fe",body)}
(function(){XC.forEach(function(g){var i=-1;g[2].forEach(function(c,j){if(c[0]=="Autres noms")i=j});if(i>-1)g[2].splice(i+1,0,["Fertilité (AF, PAF, AS, M/F)",24,function(c){var k=c.f.fe;return FERT[k]?FERT[k][1]:""}])})})();
hf("Fertilité (AF, PAF, AS, M/F)",function(v){var k=fertParse(v);return k?{fe:k}:null});
/* ===== Zones de permaculture : infographie interactive ===== */
var PZD=[
{z:0,nom:"La maison",ico:"🏠",col:"#c0714f",tc:"#fff",freq:"Présence permanente — on y vit, on y intervient sans cesse.",
 crit:["Plantes d’intérieur, de véranda ou de serre accolée","Semis, boutures et herbes en pot sur le rebord de fenêtre","Plantes frileuses qui ont besoin de chaleur et de lumière"],
 amen:["Véranda ou serre adossée à la maison","Étagères à semis, lampes de culture","Pots avec soucoupes, eau d’arrosage récupérée"],
 ex:["Basilic","Romarin"]},
{z:1,nom:"Chaque jour",ico:"🌿",col:"#e3c98e",tc:"#3a3322",freq:"Chaque jour : c’est là où l’on passe le plus souvent, pour observer et agir.",
 crit:["Récoltes très fréquentes : feuilles, herbes fraîches, salades","Plantes à cycle court, tendres ou délicates","Besoin d’observation et de soins rapprochés"],
 amen:["Goutte-à-goutte ou ollas","Réserve d’eau de pluie à proximité","Paillage épais","Compost à portée de main","Serre ou châssis, espace détente"],
 ex:["Basilic","Ciboulette","Persil","Menthe","Laitue","Romarin"]},
{z:2,nom:"Presque chaque jour",ico:"🐔",col:"#b9cfa0",tc:"#27402c",freq:"Presque chaque jour : entretien régulier, récoltes longues ou fréquentes.",
 crit:["Cultures de potager à entretien régulier (arrosage, mulching)","Fruitiers à récoltes longues ou fréquentes, haies fruitières","Potager utilisé de façon plus extensive"],
 amen:["Poulailler et petits animaux","Ruches","Paillage / mulching renouvelé","Tuteurage et palissage","Haie fruitière"],
 ex:["Tomate","Courge","Fraise","Framboisier","Pomme de terre","Haricot"]},
{z:3,nom:"Chaque semaine",ico:"🌾",col:"#8fb08a",tc:"#17301d",freq:"Chaque semaine : visites régulières mais plus espacées.",
 crit:["Céréales et cultures de biomasse (fourrage, mulch)","Arbres de verger peu exigeants","Pâtures, étangs, animaux de taille moyenne"],
 amen:["Clôtures mobiles, pâturage tournant","Mare ou étang","Andains de biomasse à faucher","Verger extensif"],
 ex:["Blé","Sarrasin","Consoude","Pommier","Poirier","Cerisier"]},
{z:4,nom:"De temps en temps",ico:"🌳",col:"#5f9168",tc:"#fff",freq:"De temps en temps : zone semi-sauvage, peu d’interventions.",
 crit:["Plantes rustiques et autonomes, vivaces ou ligneuses","Surfaces pâturées ou boisées (bois de chauffage)","Cueillette occasionnelle, grands animaux"],
 amen:["Coupe sélective, taillis","Lisières et haies brise-vent","Gestion du pâturage","Sentiers d’accès"],
 ex:["Ortie","Châtaignier","Noisetier","Sureau"]},
{z:5,nom:"La nature sauvage",ico:"🦌",col:"#3b6b48",tc:"#fff",freq:"Quasi jamais : zone sauvage dédiée à l’observation et à l’accueil de la vie.",
 crit:["Forêt, marais, tourbière : écosystèmes laissés libres","Arbres à récolte annuelle (noyer) ou sans récolte","Aucun entretien, aucun apport"],
 amen:["Aucun aménagement lourd","Abris à faune, chemin d’observation","Corridors écologiques"],
 ex:["Noyer","Chêne"]}];
var PZL=[
["Basilic","🌿",1,"Arrosage fréquent et cueillette quasi quotidienne des feuilles ; frileux, à garder près de la cuisine."],
["Ciboulette","🌱",1,"Coupes régulières, arrosage modéré ; repousse vite."],
["Persil","🌿",1,"Récolte très fréquente, sol frais ; semis échelonnés."],
["Menthe","🌿",1,"Cueillette fréquente, aime l’humidité ; à contenir."],
["Laitue","🥬",1,"Arrosage et surveillance quotidiens (limaces), récolte feuille à feuille."],
["Romarin","🌿",1,"Peu d’arrosage mais utilisé en cuisine toute l’année : à portée de main."],
["Tomate","🍅",2,"Arrosage, tuteurage et pincement réguliers ; récolte étalée sur tout l’été."],
["Courge","🎃",2,"Besoin d’eau et de compost, récolte groupée à l’automne ; potager extensif."],
["Fraise","🍓",2,"Paillage et arrosage réguliers ; récoltes fréquentes en saison."],
["Framboisier","🍓",2,"Taille annuelle, paillage ; récolte longue (remontants)."],
["Pomme de terre","🥔",2,"Buttage et surveillance ; récolte groupée mais suivi régulier."],
["Haricot","🫘",2,"Arrosage régulier, cueillette fréquente des gousses."],
["Pommier","🍎",3,"Taille hivernale, peu de soins ; récolte à l’automne en verger extensif."],
["Poirier","🍐",3,"Taille légère, verger peu exigeant ; une récolte par an."],
["Cerisier","🍒",3,"Peu de soins, récolte courte et annuelle ; filets éventuels."],
["Blé","🌾",3,"Semis et moisson : culture céréalière extensive, visites hebdomadaires."],
["Sarrasin","🌾",3,"Culture rapide, engrais vert ou grain ; faible entretien."],
["Consoude","🌿",3,"Fauches régulières pour le mulch et le purin : culture de biomasse."],
["Ortie","🌿",4,"Totalement autonome ; cueillette ou fauche occasionnelle."],
["Châtaignier","🌰",4,"Arbre rustique en lisière ou taillis ; récolte annuelle des châtaignes."],
["Noisetier","🌰",4,"Haie ou taillis, très peu de soins ; récolte annuelle."],
["Sureau","🌳",4,"Rustique, se sème seul ; cueillette occasionnelle des fleurs et baies."],
["Noyer","🌳",5,"Grand arbre autonome ; une seule récolte par an."],
["Chêne","🌳",5,"Forêt, glands pour la faune ; aucune intervention."]];
var PZQ=[
["Fréquence d’arrosage / de soin",[[0,"En permanence, à l’intérieur ou sous abri","🏠"],[1,"Tous les jours","💧"],[2,"Plusieurs fois par semaine","🚿"],[3,"Une fois par semaine","📅"],[4,"De temps en temps","🌦️"],[5,"Jamais, elle se débrouille seule","🌲"]]],
["Fréquence de récolte",[[0,"À la maison (pots, fenêtre)","🏠"],[1,"Presque tous les jours","🧺"],[2,"Plusieurs fois par semaine, longtemps","🍅"],[3,"Une fois par semaine ou par vague","🌾"],[4,"Une à deux fois par an","🌰"],[5,"Jamais : cueillette rare ou vie sauvage","🦌"]]],
["Type de plante / rusticité",[[0,"Frileuse, d’intérieur ou de serre","🪴"],[1,"Aromatique ou légume-feuille tendre","🌿"],[2,"Légume ou petit fruit de potager","🍅"],[3,"Céréale, biomasse ou arbre de verger","🌾"],[4,"Arbre ou arbuste rustique semi-sauvage","🌳"],[5,"Plante sauvage, très rustique","🦌"]]]];
var PZS={},PZR=[32,58,86,112,136,156];
function pzMatch(n){var a=nrm(n),r=null;PZL.forEach(function(p){var b=nrm(p[0]);if(!r&&(a==b||a.indexOf(b+" ")==0))r=p});return r?{n:r[0],z:r[2]}:null}
function pzSt(n){var k=FK(n);if(!PZS[k]){var f=getF(n),m=pzMatch(n);PZS[k]={sel:(f.pz!=null&&f.pz!=="")?+f.pz:(m?m.z:null),q:[null,null,null],qc:false,open:false}}return PZS[k]}
function pzSaved(n){var v=getF(n).pz;return(v!=null&&v!=="")?+v:null}
function pzCalc(q){if(q.some(function(x){return x==null}))return null;var z=(q[0]==0&&q[1]==0&&q[2]==0)?0:Math.round(.4*q[0]+.3*q[1]+.3*q[2]);return Math.max(0,Math.min(5,z))}
function pzRings(sel,mini){var s='<svg class="pzsvg'+(mini?' pzmini':'')+(sel!=null?' hs':'')+'" viewBox="0 0 320 320" '+(mini?'aria-hidden="true"':'role="img" aria-label="Schéma des zones de permaculture de 0 à 5"')+'>';
for(var z=5;z>=0;z--){var d=PZD[z];s+='<circle class="pzr'+(sel===z?' on':'')+'"'+(mini?'':' data-pzr="'+z+'" tabindex="0" role="button" aria-label="Zone '+z+' — '+d.nom+'"')+' cx="160" cy="160" r="'+PZR[z]+'" fill="'+d.col+'" stroke="rgba(255,255,255,.7)" stroke-width="'+(mini?6:1.5)+'"/>'}
if(sel!=null&&sel>0){var mid=(PZR[sel]+PZR[sel-1])/2,w=PZR[sel]-PZR[sel-1];s+='<circle class="pzpulse" cx="160" cy="160" r="'+mid+'" fill="none" stroke="#fff" stroke-width="'+w+'" pointer-events="none"/>'}
if(sel===0)s+='<circle class="pzpulse" cx="160" cy="160" r="'+PZR[0]+'" fill="#fff" pointer-events="none"/>';
if(!mini){for(var z=1;z<=5;z++){var d=PZD[z],mid=(PZR[z]+PZR[z-1])/2,on=sel===z;s+='<g pointer-events="none"><circle cx="160" cy="'+(160-mid)+'" r="'+(on?11:9)+'" fill="'+(on?"#fff":"rgba(0,0,0,.28)")+'"/><text x="160" y="'+(160-mid+4)+'" text-anchor="middle" font-size="11" font-weight="700" fill="'+(on?"#2b3a2e":"#fff")+'">'+z+'</text><text x="'+(160+mid*0.7071)+'" y="'+(160+mid*0.7071+5)+'" text-anchor="middle" font-size="'+(on?24:19)+'">'+d.ico+'</text></g>'}
s+='<g pointer-events="none"><text x="160" y="160" text-anchor="middle" font-size="24">🏠</text><text x="160" y="178" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">ZONE 0</text></g>'}
return s+"</svg>"}
function pzPanel(st){if(st.sel==null)return'<div class="pzhint">Touchez un anneau du schéma pour découvrir une zone, ou répondez au simulateur.</div>';var d=PZD[st.sel];
return'<div class="mut pzfq">'+esc(d.freq)+'</div><div class="pzs"><b>Critères botaniques</b><ul>'+d.crit.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+'</ul></div><div class="pzs"><b>Aménagements clés</b><ul>'+d.amen.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul></div>"}
function pzQuiz(st){var z=pzCalc(st.q);
if(z!=null&&st.qc){var d=PZD[z],lb=function(i){return PZQ[i][1].filter(function(o){return o[0]==st.q[i]})[0][1].toLowerCase()};
return'<div class="pzqz"><div class="pzres"><b>Simulateur : zone '+z+' — '+esc(d.nom)+'</b><div class="mut pzwhy">Soin « '+esc(lb(0))+' » (≈ zone '+st.q[0]+'), récolte « '+esc(lb(1))+' » (≈ zone '+st.q[1]+'), profil « '+esc(lb(2))+' » (≈ zone '+st.q[2]+') : moyenne pondérée (40 / 30 / 30 %) = zone '+z+'.</div><div class="pzact"><button type="button" class="ghost" data-pzedit="1">'+IC("pencil")+' Modifier</button><button type="button" class="ghost" data-pzrst="1">Recommencer</button></div></div></div>'}
return'<div class="pzqz"><b>Simulateur : quelle zone pour cette plante ?</b><div class="pzqg">'+PZQ.map(function(q,i){return'<label>'+q[0]+'<select data-pzqi="'+i+'"><option value="">—</option>'+q[1].map(function(o){return'<option value="'+o[0]+'"'+(st.q[i]===o[0]?" selected":"")+'>'+o[2]+" "+esc(o[1])+"</option>"}).join("")+"</select></label>"}).join("")+"</div>"+(st.q.some(function(x){return x!=null})?'<div class="pzact"><button type="button" class="ghost" data-pzrst="1">Recommencer</button></div>':"")+"</div>"}
function pzBody(n){var st=pzSt(n),sv=pzSaved(n),sh=st.sel!=null?st.sel:sv,d=sh!=null?PZD[sh]:null,h='<div class="pzs0"><div class="pzm">'+pzRings(sh,true)+'</div><div class="pzi">';
if(d){h+='<b><span class="pzdot" style="background:'+d.col+'"></span> Zone '+sh+' · '+esc(d.nom)+'</b><div class="pzact">';
 if(sv===sh)h+='<span class="pzok">Enregistrée</span><button type="button" class="ghost pzsm" data-pzx="1">Retirer</button>';
 else h+='<button type="button" class="pri pzsm" data-pzs="'+sh+'" aria-label="Enregistrer la zone '+sh+' pour cette fiche">Enregistrer</button>'+(sv!=null?'<span class="mut">(actuellement : zone '+sv+')</span>':"");
 h+="</div>"}
else h+='<b>Aucune zone choisie</b><div class="pzact"><span class="mut">Dépliez pour la déterminer.</span></div>';
h+='</div><button type="button" class="ghost pztg" data-pztg="1" aria-expanded="'+(st.open?"true":"false")+'" aria-label="'+(st.open?"Réduire les détails":"Afficher les détails")+'">'+IC(st.open?"chevron-up":"chevron-down")+"</button></div>";
if(st.open)h+='<div class="pzx"><div class="pzg"><div class="pzc">'+pzRings(st.sel,false)+'<div class="pzarr">plus on s’éloigne, moins on intervient</div></div><div class="pzpan">'+pzPanel(st)+"</div></div>"+pzQuiz(st)+"</div>";
return h}
function pzTile(n){return'<div class="ig pzt" data-n="'+esc(n)+'"><h4>🌍 Zone de permaculture</h4><div class="pzb">'+pzBody(n)+"</div></div>"}
var _fiPZ=fiche;fiche=function(n){var h=_fiPZ(n),re=/<div class="ig ed"[^>]*data-c="taille"/,rm=/<div class="ig ed"[^>]*data-c="mp"/;if(re.test(h))h=h.replace(re,function(m){return pzTile(n)+m});if(rm.test(h))h=h.replace(rm,function(m){return ftTile(n)+m});return h};
document.addEventListener("click",function(e){var t=e.target.closest(".pzt");if(!t)return;var n=t.dataset.n,st=pzSt(n),k=FK(n),a;
var re=function(){t.querySelector(".pzb").innerHTML=pzBody(n)};
if(e.target.closest("[data-pztg]")){st.open=!st.open;re()}
else if(a=e.target.closest("[data-pzr]")){st.sel=+a.dataset.pzr;re()}
else if(a=e.target.closest("[data-pzs]")){var z2=+a.dataset.pzs;S.fiches=S.fiches||{};var o=S.fiches[k]=S.fiches[k]||{};if(!o.n)o.n=getF(n).n;o.pz=z2;st.sel=z2;save();re();toast("Zone "+z2+" enregistrée pour cette fiche.")}
else if(e.target.closest("[data-pzx]")){var o2=(S.fiches||{})[k];if(o2)delete o2.pz;save();st.sel=null;re();toast("Zone retirée.")}
else if(e.target.closest("[data-pzedit]")){st.qc=false;re()}
else if(e.target.closest("[data-pzrst]")){st.q=[null,null,null];st.qc=false;re()}});
document.addEventListener("change",function(e){var s=e.target.closest&&e.target.closest("select[data-pzqi]");if(!s)return;var t=s.closest(".pzt"),n=t.dataset.n,st=pzSt(n);st.q[+s.dataset.pzqi]=s.value===""?null:+s.value;var z=pzCalc(st.q);if(z!=null){st.sel=z;st.qc=true}t.querySelector(".pzb").innerHTML=pzBody(n)});
document.addEventListener("keydown",function(e){if((e.key=="Enter"||e.key==" ")&&e.target.closest&&e.target.closest("[data-pzr]")){e.preventDefault();e.target.closest("[data-pzr]").dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
(function(){XC.forEach(function(g){var i=-1;g[2].forEach(function(c,k){if(c[0]=="Autres noms")i=k});if(i>-1)g[2].splice(i+1,0,["Zone de permaculture (0-5)",14,function(c){var z=c.f.pz;return z==null||z===""?"":z}])})})();
hf("Zone de permaculture (0-5)",function(v){var s=String(v).trim();return/^[0-5]$/.test(s)?{pz:+s}:null});
/* ===== Accessibilité : titre des boîtes de dialogue ===== */
(function(){var d=document.getElementById("dlg");if(!d||!window.MutationObserver)return;
new MutationObserver(function(){var h=d.querySelector("h1,h2,h3");if(h){if(!h.id)h.id="dlgt";d.setAttribute("aria-labelledby",h.id);d.removeAttribute("aria-label")}else{d.removeAttribute("aria-labelledby");d.setAttribute("aria-label","Fenêtre de dialogue")}}).observe(d,{childList:true})})();
/* ===== Sélection multiple : archiver et désarchiver par lot ===== */
function selNames(){var a=[],u=[];Object.keys(SEL).forEach(function(k){if(!SEL[k])return;(isArch(SEL[k])?u:a).push(SEL[k])});return{a:a,u:u}}
function selUpd(){var s=selNames(),c=document.getElementById("selc");if(!c)return;var t=s.a.length+s.u.length;c.textContent=t+" fiche"+(t>1?"s":"")+" sélectionnée"+(t>1?"s":"");var a=document.getElementById("sla"),u=document.getElementById("slu");a.innerHTML=IC("archive")+" Archiver ("+s.a.length+")";a.disabled=!s.a.length;a.style.opacity=s.a.length?1:.45;u.innerHTML=IC("archive-restore")+" Désarchiver ("+s.u.length+")";u.disabled=!s.u.length;u.style.opacity=s.u.length?1:.45}
function selSet(n,on){if(on)SEL[FK(n)]=n;else delete SEL[FK(n)]}
document.addEventListener("click",function(e){if(e.target.closest("[data-tab]")){selm=0;SEL={}}},true);
document.addEventListener("change",function(e){var b=e.target.closest&&e.target.closest(".fck");if(!b)return;selSet(b.dataset.sel,b.checked);selUpd()});
document.addEventListener("click",function(e){var t=e.target.closest("[data-sel-t]");if(t){var row=t.closest(".prw"),ck=row&&row.querySelector(".fck");if(ck){ck.checked=!ck.checked;selSet(ck.dataset.sel,ck.checked);selUpd()}return}
var b=e.target.closest("[data-sl]");if(!b)return;var a=b.dataset.sl;
if(a=="on"){selm=1;SEL={};draw();selUpd()}
else if(a=="off"){selm=0;SEL={};draw()}
else if(a=="all"||a=="none"){document.querySelectorAll(".fck").forEach(function(c){var w=c.closest("[data-s]");if(w&&w.style.display=="none")return;c.checked=a=="all";selSet(c.dataset.sel,c.checked)});selUpd()}
else if(a=="arch"){var s=selNames().a;if(!s.length)return;S.arch=S.arch||{};s.forEach(function(n){S.arch[FK(n)]=n});SEL={};save();draw();selUpd();toast(s.length+" fiche"+(s.length>1?"s archivées":" archivée")+".")}
else if(a=="unarch"){var u=selNames().u;if(!u.length)return;u.forEach(function(n){delete (S.arch||{})[FK(n)]});SEL={};save();draw();selUpd();toast(u.length+" fiche"+(u.length>1?"s désarchivées":" désarchivée")+".")}});
document.addEventListener("click",function(e){var t=e.target.closest(".ftl");if(!t||e.target.closest("button,input,label,a"))return;var b=t.querySelector(".fnm");if(b)b.click()});
V.fiches=fiches;
})();

draw();
