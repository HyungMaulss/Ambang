/**
 * Layar pembuka, sekali per kunjungan (per tab). Tiga batang logo tumbuh dan garis emasnya ditarik, lalu
 * keempatnya menjelma: di beranda menjadi pilar panggung, di halaman lain menjadi logo di bilah menu.
 *
 * Skripnya ditulis langsung di HTML supaya berjalan sebelum React terpasang, jadi pembuka tidak menunggu
 * unduhan. Yang digerakkan hanya transform dan opacity, sehingga tetap mulus saat halaman sedang dipasang.
 * Tanpa JavaScript, atau bila pengguna mengurangi gerak, pembuka tidak pernah tampil.
 */
const MULAI = `try{if(!sessionStorage.getItem("ambang:pembuka")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("ambang:pembuka","1");document.documentElement.dataset.pembuka="tumbuh"}}catch(e){}`;

const JELMA = `(function(){
var h=document.documentElement;if(!h.dataset.pembuka)return;
var p=document.getElementById("pembuka"),b=[].slice.call(p.querySelectorAll("i"));
function tutup(){delete h.dataset.pembuka}
Promise.all(b.map(function(x){return Promise.all(x.getAnimations().map(function(a){return a.finished}))})).then(function(){
var ke="pilar",t=[].slice.call(document.querySelectorAll("[data-pilar]"));
if(t.length!==4){ke="logo";var l=document.querySelector(".logo-mark");t=l?[].slice.call(l.children):[]}
var ada=t.length===4&&t.every(function(x){return x.getBoundingClientRect().width>0});
if(ada)h.dataset.pembuka=ke;
var o={duration:680,easing:"cubic-bezier(.5,0,.1,1)",fill:"forwards"};
b.forEach(function(x,i){
if(!ada)return x.animate({opacity:0},o);
var r=t[i].getBoundingClientRect(),s=getComputedStyle(t[i]).rotate,w=ke==="pilar"?t[i].offsetWidth:r.width,g=ke==="pilar"?t[i].offsetHeight:r.height;
x.animate({transform:"translate("+(r.left+r.width/2-x.offsetLeft-x.offsetWidth/2)+"px,"+(r.top+r.height/2-x.offsetTop-x.offsetHeight/2)+"px) rotate("+(s==="none"?"0deg":s)+") scale("+w/x.offsetWidth+","+g/x.offsetHeight+")"},o)});
p.firstElementChild.animate({opacity:0},{duration:480,delay:160,easing:"ease",fill:"forwards"});
setTimeout(tutup,700)
}).catch(tutup)})()`;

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
