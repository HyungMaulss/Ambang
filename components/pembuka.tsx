/**
 * Layar pembuka, tampil setiap kali halaman dimuat. Logo muncul diam selagi 3D disiapkan, lalu satu gerakan saja: ketiga batangnya meluas
 * memenuhi layar sambil memudar, dan halaman terlihat di baliknya.
 *
 * Skripnya ditulis langsung di HTML supaya berjalan sebelum React terpasang, jadi pembuka tidak menunggu
 * unduhan. Yang digerakkan hanya transform dan opacity, sehingga tetap mulus saat halaman sedang dipasang.
 * Tanpa JavaScript, atau bila pengguna mengurangi gerak, pembuka tidak pernah tampil.
 */
const MULAI = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.pembuka=""}catch(e){}`;

const BUKA = `(function(){
var h=document.documentElement;if(h.dataset.pembuka===undefined)return;
var p=document.getElementById("pembuka"),b=[].slice.call(p.querySelectorAll("i"));
function tutup(){delete h.dataset.pembuka}
/* diambil sekarang: animasi yang sudah selesai tidak lagi terdaftar */
var muncul=Promise.all(b.map(function(x){return x.getAnimations().map(function(a){return a.finished})[0]}));
/* Ambi ditunggu supaya langsung tampil 3D, paling lama sampai 3 detik sejak halaman diminta */
var tiga=new Promise(function(ok){addEventListener("ambang:3d",ok,{once:true});setTimeout(ok,Math.max(0,3000-performance.now()))});
var isi=new Promise(function(ok){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ok):ok()});
isi.then(function(){return document.querySelector("[data-tiga]")&&tiga}).then(function(){return muncul}).then(function(){
var W=innerWidth,H=innerHeight,o={duration:900,easing:"cubic-bezier(.65,0,.25,1)",fill:"forwards"};
b.forEach(function(x,i){
var garis=i===3,w=garis?W+40:W/3+2,t=garis?x.offsetHeight:H+4,cx=garis?W/2:W/3*(i+.5),cy=garis?x.offsetTop+t/2:H/2;
x.animate({transform:"translate("+(cx-x.offsetLeft-x.offsetWidth/2)+"px,"+(cy-x.offsetTop-x.offsetHeight/2)+"px) scale("+w/x.offsetWidth+","+t/x.offsetHeight+")"},o);
if(!garis)x.animate({opacity:1},Object.assign({pseudoElement:"::after"},o))});
return p.animate({opacity:[1,0]},{duration:480,delay:500,easing:"ease-in-out",fill:"both"}).finished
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
      <script dangerouslySetInnerHTML={{ __html: BUKA }} />
    </>
  );
}
