console.log("script jalan");


const daftarUkuran = document.querySelectorAll(".ukuran li");

daftarUkuran.forEach(function (item){
    item.addEventListener("click", function(){
        daftarUkuran.forEach(function(i){
            i.classList.remove("dipilih");
        });
        item.classList.add("dipilih");
    });
});

console.log("jumlah ukuran", daftarUkuran.length);

const hargaSatuan = 312000;
let jumlah = 1;

const angka = document.getElementById("angka");
const totat = document.getElementById("total");

function perbarui () {
    angka.textContent = jumlah;
    total.textContent = (jumlah * hargaSatuan).toLocaleString("id-ID");
}

document.getElementById("tambah").addEventListener("click", function() {
    jumlah = jumlah + 1;
    perbarui();
});

document.getElementById("kurang").addEventListener("click", function() {
    if (jumlah > 1) {
        jumlah = jumlah - 1; 
    }
    perbarui();
});

perbarui();