// soal no: 1
// function hitungPenjumlahan(nasigudeg, ayamgoreng, esteh) {
//     const hargaayam = 12000;
//     const harganasi = 8000;
//     const hargaes = 3000;

// const { forwardRef } = require("react");

//     const totalayam = hargaayam * ayamgoreng;
//     const totalnasi = harganasi * nasigudeg;
//     const totales = hargaes * esteh;

//     const totalharga = (totalayam) + (totalnasi) + (totales);

//     return totalharga; // biar bisa kita pakai lagi


// console.log(hitungPenjumlahan(15, 10, 20));

// SOAL NO: 2.
// let total = 100000;
// let totalsetelahdiskon = total;
// let diskon = 10;

// //cek syaarat kalo mau diskon
// if (total >= 50000) {
//     diskon = total * 0.10;
//     totalsetelahdiskon = total - diskon;
//     console.log("totalsebelumdiskon: Rp" + total);
//     console.log("diskon 10%: Rp" + diskon);
//     console.log("total setelah diskon: Rp" + totalsetelahdiskon);
// }else {
//     console.log("total belanja: Rp" + total);
//     console.log("makanya kalo mau dapet diskon jajan 50000 minimal")
    
// }


// //soal no: 3.
// function menuPanglaris(nasigudeg, ayamgoreng, esteh) {
//     console.log("Hasik Penjualan Hari Ini")
//     console.log("Nasi Gudeg: " + nasigudeg + "porsi");
//     console.log("Ayam Goreng: " + ayamgoreng + "ekor");
//     console.log("Es Teh: " + esteh + "porsi");


//     if (nasigudeg > ayamgoreng && nasigudeg > esteh) {
//         console.log("menu yang paling laris: Nasi Gudeg")
//     }else if (ayamgoreng > nasigudeg && ayamgoreng > esteh) {
//         console.log("menu yang paling laris: Ayam Goreng")
//     }else if (esteh > ayamgoreng && esteh > nasigudeg){
//         console.log("menu yang paling laris: Es Teh")
//     }else {
//         console.log("menu yang paling laris")
//     }
        
    
// }

// // contoh panggil fungsi
// menuPanglaris(15, 10, 20)
// menuPanglaris(10,10,5)


// // Soal 4: Diskon pelanggan

// // Minta input nama pelanggan
// let nama = prompt("Masukkan nama pelanggan:");

// // Minta input level pelanggan
// let level = prompt("Masukkan level pelanggan (biasa/member/VIP):");

// // Tentukan diskon sesuai level
// let diskon;
// if(level === "biasa") {
//     diskon = 5;
// } else if(level === "member") {
//     diskon = 10;
// } else if(level === "VIP") {
//     diskon = 15;
// } else {
//     diskon = 0; // kalau input salah
//     alert("Level tidak dikenali, diskon 0%!");
// }

// let totalBelanja = Number(prompt("Masukkan total belanja:"));

// let hargaAkhir = totalBelanja - (totalBelanja * diskon / 100);

// console.log("Pelanggan " + nama + " (" + level + ") mendapatkan diskon " + diskon + "%.");
// console.log("Total yang harus dibayar: Rp" + hargaAkhir);


// // Soal 5: Rata-rata penjualan seminggu

// // Simpan penjualan tiap hari
// let hari1 = 150000; // kemarin
// let hari2 = 200000; // lusa
// let hari3 = 175000; // 3 hari lalu
// let hari4 = 180000; // 4 hari lalu
// let hari5 = 165000; // 5 hari lalu
// let hari6 = 190000; // 6 hari lalu
// let hari7 = 145000; // seminggu lalu

// // Hitung total penjualan
// let total = hari1 + hari2 + hari3 + hari4 + hari5 + hari6 + hari7;

// // Hitung rata-rata
// let rataRata = total / 7;

// // Tampilkan hasil
// console.log("Rata-rata penjualan seminggu terakhir: Rp" + rataRata);

// soal no. 6
let stokkaos = 50;
let hargakaos = 75000;

let stokcelana = 30;
let hargacelana = 150000;

let stokjaket = 15;
let hargajaket = 200000; 

console.log("stok penyimpanan saat ini");
console.log("kaos: " + stokkaos + "pcs, harga Rp" + hargakaos);
console.log("celana: " + stokcelana + "pcs, harga Rp" + hargacelana);
console.log("jaket: " + stokjaket + "pcs, harga Rp" + hargajaket);


stokkaos = stokkaos - 10;
stokcelana = stokcelana - 5;
stokjaket = stokjaket - 2; 


// Tampilkan stok setelah penjualan
console.log("stok setelah penjualan");
console.log("kaos: " + (stokkaos + "pcs"));
console.log("celana: " + (stokcelana + "pcs"));
console.log("jaket: " + (stokjaket + "pcs"));

// soal no 7

let namaUser = "Zidan";
let totalbelanja =105000;
let poin = (totalbelanja - (totalbelanja % 10000))/10000;
  
console.log("nama pelanggan: " + namaUser);
console.log("totalbelanja: Rp" + totalbelanja);
console.log("poin yang didapat: " + poin);

// soal no 8
// Stok dan harga barang
// Bonus 5% dari harga jika stok kurang dari 10

if(stokkaos < 10){
    let bonusKaos = hargakaos * 0.05;
    console.log("Bonus Kaos: Rp" + bonusKaos);
} else {
    console.log("Bonus Kaos: Tidak ada");
}

if(stokcelana < 10){
    let bonusCelana = hargacelana * 0.05;
    console.log("Bonus Celana: Rp" + bonusCelana);
} else {
    console.log("Bonus Celana: Tidak ada");
}

if(stokjaket < 10){
    let bonusJaket = hargajaket * 0.05;
    console.log("Bonus Jaket: Rp" + bonusJaket);
} else {
    console.log("Bonus Jaket: Tidak ada");
}
// soal no 9
if(stokkaos < 20){
    console.log("PERINGATAN: Stok Kaos sudah tipis!");
}

if(stokcelana < 20){
    console.log("PERINGATAN: Stok Celana sudah tipis!");
}

if(stokjaket < 20){
    console.log("PERINGATAN: Stok Jaket sudah tipis!");
}
// soal no 10
let levelPoin = "";

if(poin >= 500){
    levelPoin = "Gold";
}else if(poin >= 100){
    levelPoin = "Silver";
}else{
    levelPoin = "Bronze";
}

console.log(namaUser + " berada di level: " + levelPoin);


// soal no 11.

let nilaiSiswa = [80, 75, 90, 60, 85, 70, 95, 88, 77, 66, 55, 92, 81, 78, 69, 84, 73, 91, 87, 64, 79, 82, 68, 76, 89]
 let totalNilai = 0;
 for (let i = 0; i < nilaiSiswa.length; i++) {
    totalNilai += nilaiSiswa[i];
 }
 let rataRata = totalNilai / nilaiSiswa.length;
 console.log("rata rata kelas: " +nilaiSiswa)

 // soal no 12
 for(let i = 0; i < nilaiSiswa.length; i++) {
    grade = "";
    if (nilaiSiswa[i] >= 85){
        grade = "A";
    }else if (nilaiSiswa[i] >= 70){
        grade = "B";
    }else if (nilaiSiswa[i] >= 60){
        grade = "C";
    }else {
        grade = "D";
    
    }console.log("Siswa ke-" + (i+1) + ": " + nilaiSiswa[i] + " -> Grade: " + grade);
 }
// soal 13

// Nama dan nilai siswa
let siswa = [
    {nama:"Andi", nilai:80},
    {nama:"Budi", nilai:75},
    {nama:"Citra", nilai:90},
    {nama:"Dewi", nilai:60},
    {nama:"Eka", nilai:85}
];

// Cari nilai siswa bernama "Citra"
for(let i = 0; i < siswa.length; i++){
    if(siswa[i].nama === "Citra"){
        console.log("Nilai Citra: " + siswa[i].nilai);
    }
}


// soal 14
if(rataRata >= 80) {
    console.log("kelas berhak mendapatkan reward");
}else {
    console.log("kelas tidak berhak mendapatkan reward")
}

// soal 15

// Nilai 5 siswa
let Andi = 80;
let Budi = 75;
let Citra = 90;
let Dewi = 60;
let Eka = 85;


console.log("Rank 1: Citra -> " + Citra);
console.log("Rank 2: Eka -> " + Eka);
console.log("Rank 3: Andi -> " + Andi);
console.log("Rank 4: Budi -> " + Budi);
console.log("Rank 5: Dewi -> " + Dewi);


// soal 16

let serviceRingan = 50000;
let serviceSedang = 100000;
let serviceBerat = 200000;

let kendaraanRingan = 2;
let kendaraanSedang = 3;
let kendaraanBerat = 4;

let waktuRingan = 2;
let waktuSedang = 4;
let waktuBerat = 8;

let totalPendapatan = (serviceRingan * kendaraanRingan * waktuRingan) + (serviceSedang * kendaraanSedang * waktuSedang) + (serviceBerat * kendaraanBerat * waktuBerat);
let totalWaktu = (waktuRingan * kendaraanRingan) + (waktuSedang * kendaraanSedang) + (waktuBerat * kendaraanBerat);

console.log("Total Pendapatan: Rp" + totalPendapatan);
console.log("Total Waktu: " + totalWaktu + " jam");

// soal 17
let jambukabengkel = 8;

if(totalWaktu <= jambukabengkel) {
    console.log("semua motor yang ada di bengkel bisa selesai hari ini!")
}else {
    console.log("kemungkinana beberapa motor yang ada di bengkel hari ini harus di selesaikan besok")
}

// soal 18

let antrianKendaraan = ["motorsupra", "Honda PCX", "mobil kijang innova","honda brio"]
console.log("Antrian motor hari ini: "); 
for(let i = 0; i < antrianKendaraan.length; i++)
    console.log((i+1)) + "." + antrianKendaraan[i];

// soal 19

let GaransiRingan = 0.10;
let GaransiSedang = 0.15;
let GaransiBerat = 0.20;


console.log("Garansi service ringan")
console.log("Garansi service sedang")
console.log("Garansi service berat")

// soal 20

let komisiRingan = 0.10;
let komisiSedang = 0.15;
let komisiBerat = 0.20;

let totalKomisi = (serviceRingan * komisiRingan) + (serviceSedang * komisiSedang) + (serviceBerat * komisiBerat);

console.log("total komisi: Rp" + totalKomisi);

// soal 21

let paketBasic = 500000;
let paketStandard = 800000;
let paketPremium = 1200000; 

let pertemuanBasic = 4;
let pertemuanStandard = 8;
let pertemuanPremium = 12;

let totalBiaya = (paketBasic * pertemuanBasic) + (paketStandard * pertemuanStandard) + (paketPremium * pertemuanPremium);

console.log("Total biaya per pertemuan: Rp" + totalBiaya);


//soal 22

let kapasitasiBasic = 2;
let kapasitasiStandard = 3;
let kapasitasiPremium = 4;  

let siswaBaru = 18;

if(siswaBaru <= kapasitasiBasic) {
    console.log("Siswa bisa ditempatkan di Ruang Basic");
} else if(siswaBaru <= kapasitasiStandard) {
    console.log("Siswa bisa ditempatkan di Ruang Standard");
} else if(siswaBaru <= kapasitasiPremium) {
    console.log("Siswa bisa ditempatkan di Ruang Premium");
} else {
    console.log("Maaf, semua ruang penuh!");
}










