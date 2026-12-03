console.log("script jalan");

let ukuranDipilih ="";
const daftarUkuran = document.querySelectorAll(".ukuran li");
const teksUkuran = document.getElementById("ukuranTerpilih");

daftarUkuran.forEach(function (item){
    item.addEventListener("click", function(){
        daftarUkuran.forEach(function(i){
            i.classList.remove("dipilih");
        });
        item.classList.add("dipilih");
        ukuranDipilih = item.textContent;
        teksUkuran.textContent = ukuranDipilih;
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

const pesan = document.getElementById("pesan");

document.getElementById("beli").addEventListener("click", function (){
    console.log("beli diklik");
    if(ukuranDipilih === "") {
        pesan.textContent = "Pilih ukuran dulu ya";
    } else {
        pesan.textContent =
            "pesanan: " + jumlah + " kaos ukuran " + ukuranDipilih +
            ", total Rp " + (jumlah * hargaSatuan).toLocaleString("id-ID");
    }
});

perbarui();