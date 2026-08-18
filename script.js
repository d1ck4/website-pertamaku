conts tombolwarna = document.getELementBYId("tombolwarna");
const pesan = documents .getELemenetBYId("pesan");


const daftarwarna = ["#ffe5e5","#e5f0ff","#fff6e5",
let index = 0:

tombol.addeventlistener("click", function () {
index =(index + 1) % daftarwarna,length;
document. body.style.backgroundColor = daftarwarna[index];
pesan.textContext = "tombol sudah diklik"+ (index + 1)+ " kali.";
});
