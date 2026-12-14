/* Mua Tet 2027: ngay hien banner/the goi Tet tren trang chu (gio VN). Them ?tet=preview vao link de xem truoc. */
window.SS_TET={
  formAction:"",               // link form Kit rieng cho qua Tet (dien khi tao xong)
  bannerFrom:"2026-12-20", bannerTo:"2027-02-06",
  shopTo:"2027-02-20"
};
(function(){
  var t=window.SS_TET, today=new Date(Date.now()+7*3600000).toISOString().slice(0,10);
  var pv=/[?&]tet=preview/.test(location.search);
  var b=document.getElementById('tet-banner'), s=document.getElementById('tet-shop');
  if(b && (pv || (today>=t.bannerFrom && today<=t.bannerTo))) b.hidden=false;
  if(s && (pv || (today>=t.bannerFrom && today<=t.shopTo))) s.hidden=false;
})();
