const produk = [
    {
        nama: "Kaos Polos Cotton Combed 30s",
        harga: 312000,
        gambar: "Kaos.png",
        ukuran: ["S", "M", "L", "XL"] 
    },
    {
        nama: "Hoodie Fleece",
        harga: 385000,
        gambar: "Kaos.png",
        ukuran: ["M", "L", "XL"]
    },
    {
        nama: "Topi Baseball",
        harga: 125000,
        gambar: "Kaos.png",
        ukuran: ["All size"]
    }
];

const wadah = document.getElementById("daftarProduk");

produk.forEach(function (item) {
    const kartu = document.createElement("div");
    kartu.className = "produk";

    const chipUkuran = item.ukuran
        .map(function (u) {
            return `<li>${u}</li>`;
        })
        .join("");

    kartu.innerHTML = `
        <img src="${item.gambar}" alt="${item.nama}">
        <h3>${item.nama}</h3>
        <p class="harga">Rp ${item.harga.toLocaleString("id-ID")}</p>
        <ul class="ukuran">${chipUkuran}</ul>
        <div class="jumlah">
            <button class="kurang">-</button>
            <span class="angka">1</span>
            <button class="tambah">+</button>
        </div>
        <p>Total: Rp <span class="total"></span></p>
        <button class="tombol beli">Beli sekarang</button>
        <p class="pesan"></p>
    `;
    wadah.appendChild(kartu);
    // data milik kartu ini saja
    let ukuranDipilih = "";
    let jumlah = 1;

    const daftarUkuran = kartu.querySelectorAll(".ukuran li");
    const angka = kartu.querySelector(".angka");
    const total = kartu.querySelector(".total");
    const pesan = kartu.querySelector(".pesan");

    function perbarui() {
        angka.textContent = jumlah;
        total.textContent = (jumlah * item.harga).toLocaleString("id-ID");
    }

    daftarUkuran.forEach(function (li) {
        li.addEventListener("click", function () {
            daftarUkuran.forEach(function (i) {
                i.classList.remove("dipilih");
            });
            li.classList.add("dipilih");
            ukuranDipilih = li.textContent;
        });
    });

    kartu.querySelector(".tambah").addEventListener("click", function () {
        jumlah = jumlah + 1;
        perbarui();
    });

    kartu.querySelector(".kurang").addEventListener("click", function () {
        if (jumlah > 1) {
            jumlah = jumlah - 1;
        }
        perbarui();
    });

    kartu.querySelector(".beli").addEventListener("click", function () {
        if (ukuranDipilih === "") {
            pesan.textContent = "Pilih ukuran dulu ya";
        } else {
            pesan.textContent =
                `Pesanan: ${jumlah} ${item.nama} ukuran ${ukuranDipilih}, ` +
                `total Rp ${(jumlah * item.harga).toLocaleString("id-ID")}`;
        }
    });

    perbarui();
});