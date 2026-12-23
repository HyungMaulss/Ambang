/**
 * Layar pembuka, tampil setiap kali halaman dimuat. Logo muncul diam selagi 3D disiapkan, lalu satu gerakan saja.
 * Di beranda, logo itu ternyata panggungnya sendiri dilihat lurus dari depan: pembuka hanya menyingkir, dan kameranya
 * yang bergerak (beranda-3d.ts). Di halaman lain, ketiga batangnya meluas memenuhi layar sambil memudar.
 *
 * Skripnya ditulis langsung di HTML supaya berjalan sebelum React terpasang, jadi pembuka tidak menunggu
 * unduhan. Yang digerakkan hanya transform dan opacity, sehingga tetap mulus saat halaman sedang dipasang.
 * Tanpa JavaScript, atau bila pengguna mengurangi gerak, pembuka tidak pernah tampil.
 */
const MULAI = `try{(function(){
var h=document.documentElement,tenang=matchMedia("(prefers-reduced-motion: reduce)");
/* Bentuk panggung 3D beranda untuk layar dan perangkat ini; kosong = pakai halaman datarnya */
window.bentukPanggung=function(){var n=navigator,w=innerWidth,t=innerHeight;
if(tenang.matches||(n.connection&&n.connection.saveData)||(n.deviceMemory||8)<=2||n.hardwareConcurrency<=2||t<600)return"";
return w/t<1.2?w<320?"":"tegak":w<900?"":"lebar"};
if(tenang.matches)return;
h.dataset.pembuka="";
var b=location.pathname==="/"&&window.bentukPanggung();if(b)h.dataset.panggung=b
})()}catch(e){}`;

const BUKA = `(function(){
var h=document.documentElement;if(h.dataset.pembuka===undefined)return;
var p=document.getElementById("pembuka"),b=[].slice.call(p.querySelectorAll("i"));
function tutup(){delete h.dataset.pembuka}
/* diambil sekarang: animasi yang sudah selesai tidak lagi terdaftar */
var muncul=Promise.all(b.map(function(x){return x.getAnimations().map(function(a){return a.finished})[0]}));
/* 3D ditunggu supaya langsung tampil, paling lama 3 detik sejak halaman diminta; di beranda 4,5 detik, karena menukar halamannya sesudah itu lebih mengganggu */
var tiga=new Promise(function(ok){addEventListener("ambang:3d",function(){ok(1)},{once:true});setTimeout(ok,Math.max(0,(h.dataset.panggung?4500:3000)-performance.now()))});
var isi=new Promise(function(ok){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ok):ok()});
isi.then(function(){return document.querySelector("[data-tiga]")&&tiga}).then(function(datang){return muncul.then(function(){return datang})}).then(function(datang){
if(h.dataset.panggung!==undefined){
if(datang){dispatchEvent(new Event("ambang:buka"));return p.animate({opacity:[1,0]},{duration:260,easing:"ease-out",fill:"both"}).finished}
delete h.dataset.panggung}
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
