/**
 * Layar pembuka, tampil setiap kali halaman dimuat atau dimuat ulang. Tiga babak:
 *  1. tumbuh : tiga batang logo naik, garis emasnya ditarik (CSS)
 *  2. meluas : grafiknya membesar jadi grafik setinggi layar, lalu ketiga batangnya menutup layar
 *  3. membuka: tiap batang mengecil ke tempatnya (pilar panggung di beranda, logo menu di halaman lain) dan
 *              halamannya terbuka di belakangnya. Halaman tanpa keduanya dibuka seperti tirai yang naik.
 *
 * Skripnya ditulis langsung di HTML supaya berjalan sebelum React terpasang, jadi pembuka tidak menunggu
 * unduhan. Yang digerakkan hanya transform dan opacity, sehingga tetap mulus saat halaman sedang dipasang.
 * Tanpa JavaScript, atau bila pengguna mengurangi gerak, pembuka tidak pernah tampil.
 */
const MULAI = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.pembuka="tumbuh"}catch(e){}`;

const JELMA = `(function(){
var h=document.documentElement;if(!h.dataset.pembuka)return;
var p=document.getElementById("pembuka"),b=[].slice.call(p.querySelectorAll("i"));
function tutup(){delete h.dataset.pembuka}
function semua(a){return Promise.all(a.map(function(x){return x.finished}))}
/* transform yang menaruh batang x dengan pusat (cx, cy) dan ukuran w kali t */
function di(x,cx,cy,w,t,putar){return "translate("+(cx-x.offsetLeft-x.offsetWidth/2)+"px,"+(cy-x.offsetTop-x.offsetHeight/2)+"px) rotate("+(putar||"0deg")+") scale("+w/x.offsetWidth+","+t/x.offsetHeight+")"}
function gelap(x,ke,o){x.animate({opacity:ke},Object.assign({},o,{pseudoElement:"::after"}))}
semua([].concat.apply([],b.map(function(x){return x.getAnimations()}))).then(function(){
var W=innerWidth,H=innerHeight,s=W/3;
return semua(b.map(function(x,i){
var o={duration:600,fill:"both"};
if(i===3)return x.animate([{transform:di(x,x.offsetLeft+x.offsetWidth/2,x.offsetTop+x.offsetHeight/2,x.offsetWidth,x.offsetHeight),easing:"cubic-bezier(.6,0,.2,1)"},{transform:di(x,W/2,H*.41,W+40,Math.max(8,H*.014))}],o);
var t=H*[.76,1,.88][i],c=s*(i+.5);
gelap(x,[0,1],o);
return x.animate([{transform:di(x,x.offsetLeft+x.offsetWidth/2,x.offsetTop+x.offsetHeight/2,x.offsetWidth,x.offsetHeight),easing:"cubic-bezier(.6,0,.2,1)"},{transform:di(x,c,H-t/2,s*.86,t),offset:.62,easing:"cubic-bezier(.4,0,.1,1)"},{transform:di(x,c,H/2,s+3,H+4)}],o)}))
}).then(function(){
var H=innerHeight,ke="pilar",t=[].slice.call(document.querySelectorAll("[data-pilar]"));
function tampak(){return t.length===4&&t.every(function(x){var r=x.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<H})}
if(!tampak()){ke="logo";var l=document.querySelector(".logo-mark");t=l?[].slice.call(l.children):[]}
var ada=tampak();
var ke2=b.map(function(x,i){
if(!ada)return new DOMMatrix().translate(0,-H*1.1).multiply(new DOMMatrix(getComputedStyle(x).transform)).toString();
var r=t[i].getBoundingClientRect(),q=getComputedStyle(t[i]).rotate,pilar=ke==="pilar";
return di(x,r.left+r.width/2,r.top+r.height/2,pilar?t[i].offsetWidth:r.width,pilar?t[i].offsetHeight:r.height,q==="none"?0:q)});
h.dataset.pembuka=ada?ke:"tirai";
var j=document.querySelector("main h1");
if(j)[].slice.call(j.parentElement.children,0,4).forEach(function(x,i){x.animate([{opacity:0,transform:"translateY(44px)"},{}],{duration:620,delay:120+i*70,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"})});
return semua(b.map(function(x,i){
var o={duration:680,delay:i*40,easing:"cubic-bezier(.6,0,.1,1)",fill:"both"};
if(i<3&&ada)gelap(x,[1,0],o);
return x.animate({transform:ke2[i]},Object.assign(o,{fill:"forwards"}))}))
}).then(tutup,tutup)})()`;

export function Pembuka() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MULAI }} />
      <div id="pembuka" aria-hidden>
        <b />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

/** Diletakkan setelah isi halaman: tempat tujuannya harus sudah ada untuk diukur. */
export function PembukaJelma() {
  return <script dangerouslySetInnerHTML={{ __html: JELMA }} />;
}
