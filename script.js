
// Mengambil data transaksi
let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

// Format Rupiah
function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// Menghitung keuangan
function hitungKeuangan() {
    let pemasukan = 0;
    let pengeluaran = 0;
    let tabungan = 0;

    transaksi.forEach(data => {
        if (data.jenis === "Pemasukan") {
            pemasukan += data.jumlah;
        } else if (data.jenis === "Pengeluaran") {
            pengeluaran += data.jumlah;
        } else if (data.jenis === "Tabungan") {
            tabungan += data.jumlah;
        }
    });

    let saldo = pemasukan - pengeluaran - tabungan;

    document.getElementById("pemasukan").textContent = rupiah(pemasukan);
    document.getElementById("pengeluaran").textContent = rupiah(pengeluaran);
    document.getElementById("saldo").textContent = rupiah(saldo);
    document.getElementById("tabungan").textContent = rupiah(tabungan);
}

// Menampilkan transaksi terbaru


function tampilkanTransaksi() {
    const tempat = document.getElementById("daftarTransaksi");

    tempat.innerHTML = `
        <h2>Riwayat Transaksi 💗</h2>

        ${transaksi.length === 0
            ? "<p>Belum ada transaksi.</p>"
            : transaksi.slice().reverse().map((data, index) => `
                <div class="riwayat-item">
                    <div>
                        <strong>${data.nama}</strong>
                        <p>${data.kategori || "-"} • ${data.tanggal || "-"}</p>
                        <strong>${rupiah(data.jumlah)}</strong>
                    </div>

                    <button onclick="hapusTransaksi(${transaksi.length - 1 - index})">
                        Hapus
                    </button>
                </div>
            `).join("")
        }
    `;
}

function hapusTransaksi(index) {
    if (confirm("Yakin ingin menghapus transaksi ini?")) {
        transaksi.splice(index, 1);

        localStorage.setItem("transaksi", JSON.stringify(transaksi));

        hitungKeuangan();
        tampilkanTransaksi();
    }
}



// Simpan data

function simpanTransaksi(jenis, nama, jumlah, kategori, tanggal) {
    transaksi.push({
        jenis: jenis,
        nama: nama,
        jumlah: Number(jumlah),
        kategori: kategori,
        tanggal: tanggal
    });

    localStorage.setItem("transaksi", JSON.stringify(transaksi));

    hitungKeuangan();
    tampilkanTransaksi();
}


// Jalankan aplikasi
hitungKeuangan();
tam
const formTransaksi = document.getElementById("formTransaksi");


formTransaksi.addEventListener("submit", function(event) {
    event.preventDefault();

    const jenis = document.getElementById("jenis").value;
    const nama = document.getElementById("nama").value;
    const jumlah = document.getElementById("jumlah").value;
    const kategori = document.getElementById("kategori").value;
    const tanggal = document.getElementById("tanggal").value;

    if (Number(jumlah) <= 0) {
        alert("Jumlah harus lebih dari 0!");
        return;
    }

    simpanTransaksi(jenis, nama, jumlah, kategori, tanggal);

    alert("Transaksi berhasil disimpan!");

    formTransaksi.reset();
});

let grafik;

function buatGrafik() {
    const pemasukan = transaksi
        .filter(data => data.jenis === "Pemasukan")
        .reduce((total, data) => total + data.jumlah, 0);

    const pengeluaran = transaksi
        .filter(data => data.jenis === "Pengeluaran")
        .reduce((total, data) => total + data.jumlah, 0);

    const tabungan = transaksi
        .filter(data => data.jenis === "Tabungan")
        .reduce((total, data) => total + data.jumlah, 0);

    const ctx = document.getElementById("grafikKeuangan");

    if (!ctx || typeof Chart === "undefined") return;

    if (grafik) grafik.destroy();

    grafik = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Pemasukan", "Pengeluaran", "Tabungan"],
            datasets: [{
                label: "Jumlah Uang",
                data: [pemasukan, pengeluaran, tabungan],
                backgroundColor: [
                    "#a78bfa",
                    "#f9a8d4",
                    "#c4b5fd"
                ],
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

const hitungKeuanganLama = hitungKeuangan;

hitungKeuangan = function() {
    hitungKeuanganLama();
    buatGrafik();
};
