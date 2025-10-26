// Fungsi untuk mengganti tombol aktif dan mengubah label input
function selectFormula(formulaName) {
    // 1. Update nilai hidden input
    document.getElementById('activeFormula').value = formulaName;
    
    // 2. Update kelas aktif pada tombol
    const formulaBtns = document.querySelectorAll('.formula-btn'); 
    formulaBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.querySelector(`.formula-btn[data-formula="${formulaName}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }

    // 3. Logika Perubahan Label dan Placeholder
    const label = document.getElementById('labelKonter');
    const input = document.getElementById('nomorKonter');

    // Perubahan label hanya terjadi saat PDF dipilih
    if (formulaName === 'FORMULA_D') { // Jika PDF dipilih
        label.textContent = "ID Member (4 digit dari belakang)";
        input.placeholder = "Masukkan ID Member";
    } else { // Jika selain PDF (ABCD atau VBO) dipilih
        label.textContent = "Nomor Konter (4 digit dari belakang)";
        input.placeholder = "Masukkan No konter";
    }
}


function hitungKode() {
    // MENGAMBIL NILAI INPUT DARI FORMULIR
    const kodeToko = document.getElementById('kodeTokoSelect').value;
    const nomorKonter = document.getElementById('nomorKonter').value;
    const activeFormula = document.getElementById('activeFormula').value; 
    
    // MENGAMBIL TANGGAL DAN HARI SAAT INI SECARA OTOMATIS
    const today = new Date();
    const tanggalPerhitungan = today.getDate();
    const hari = today.getDay();
    const angkaHari = (hari === 0) ? 7 : hari;
    
    // VALIDASI
    if (!kodeToko || !nomorKonter) {
        document.getElementById('hasil').innerHTML = '<span style="color:red; font-weight:600;">⚠️ Mohon lengkapi Kode Toko dan ID Member/Nomor Konter.</span>';
        return;
    }

    // VARIABEL DASAR
    const empatDigitKonter = nomorKonter.slice(-4); 

    if (empatDigitKonter.length < 4) {
        const labelText = document.getElementById('labelKonter').textContent;
        document.getElementById('hasil').innerHTML = 
            `<span style="color:red; font-weight:600;">⚠️ ${labelText} harus minimal 4 digit untuk dihitung.</span>`;
        return;
    }

    let jumlahDigit = 0;
    for (let i = 0; i < empatDigitKonter.length; i++) {
        if (!isNaN(parseInt(empatDigitKonter[i]))) { 
             jumlahDigit += parseInt(empatDigitKonter[i]); 
        }
    }
    
    const pengaliToko = parseInt(kodeToko);
    
    let hasilAkhir = 0;

    // LOGIKA PERCABANGAN RUMUS (Case C dihapus)
    switch (activeFormula) {
        case 'FORMULA_A': // ABCD: (Konter x Toko x Tanggal)
            hasilAkhir = jumlahDigit * pengaliToko * tanggalPerhitungan;
            break;

        case 'FORMULA_B': // VBO: ((Konter + Toko) x Tanggal x Hari)
            hasilAkhir = (jumlahDigit + pengaliToko) * tanggalPerhitungan * angkaHari;
            break;

        // ❌ CASE 'FORMULA_C' (BHD) DIHAPUS ❌

        case 'FORMULA_D': // PDF: ((Konter + Toko) x Tanggal x Hari)
            hasilAkhir = (jumlahDigit + pengaliToko) * tanggalPerhitungan * angkaHari; 
            break;
            
        default:
            document.getElementById('hasil').innerHTML = '<span style="color:red; font-weight:600;">⚠️ Formula tidak ditemukan.</span>';
            return;
    }

    // TAMPILKAN HANYA HASIL AKHIR
    document.getElementById('hasil').innerHTML = 
        `<br>
        <strong>${hasilAkhir.toLocaleString('id-ID')}</strong>`;
}