const cekKoneksiHRD = async () => {
    try {
        console.log("Sistem HRD siap. Mencoba menghubungi server...");
        throw new Error("Server HRD Meledak");
    } catch (error) {
        console.error("Sistem gagal: ", error.message);
    }
};

const ambilDaftarKandidat = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const dataMentah = await response.json();
        const kandidatTerpilih = dataMentah.filter((kandidat) => {
            return kandidat.website == "hildegard.org";
        });
        const suratPanggilan = kandidatTerpilih.map((kandidat) => {
            return `KANDIDAT DITEMUKAN - Nama: ${kandidat.name}, Perusahaan: ${kandidat.company.name}, Kota: ${kandidat.address.city}. Silahkan jadwalkan Interview.`;
        });
        console.log(suratPanggilan);
    } catch (error) {
        console.error("Gagal mengambil daftar kandidat: ", error.message);
    }
};

cekKoneksiHRD();
ambilDaftarKandidat();
//sfa