// File: 🧠 script.js (Versi dengan Pilihan Tampilan Satelit)

document.addEventListener('DOMContentLoaded', () => {

    // ===== 1. PERSIAPAN LAYER DAN PETA =====
    
    // 1A. Definisikan Layer Peta yang akan digunakan
    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    // 1B. Kelompokkan layer-layer tersebut untuk kontrol
    const baseLayers = {
        "Street": streetLayer,
        "Satelit": satelliteLayer
    };

    // 1C. Inisialisasi Peta dan set layer default (Street)
    const map = L.map('map', {
        center: [-8.409518, 115.188919],
        zoom: 9.5,
        layers: [streetLayer] // Layer default yang tampil pertama kali
    });

    // 1D. Tambahkan Kontrol untuk beralih layer ke Peta
    L.control.layers(baseLayers).addTo(map);

    // ===== 2. MENGAMBIL ELEMEN HTML YANG DIBUTUHKAN =====
    const kabupatenSelect = document.getElementById('kabupaten');
    const searchForm = document.getElementById('searchForm');
    let currentMarker; // Variabel untuk menyimpan marker yang aktif, agar bisa dihapus nanti.

    // ===== 3. MENGISI DROPDOWN KABUPATEN SECARA DINAMIS =====
    const uniqueKabupatens = [...new Set(dataAset.map(item => item.kabupaten))].sort();
    
    uniqueKabupatens.forEach(kab => {
        const option = document.createElement('option');
        option.value = kab;
        option.textContent = kab;
        kabupatenSelect.appendChild(option);
    });

    // ===== 4. LOGIKA PENCARIAN SAAT FORM DI-SUBMIT =====
    searchForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Mencegah halaman refresh saat tombol 'Cari' diklik

        const noSertipikatValue = document.getElementById('noSertipikat').value.trim();
        const kabupatenValue = document.getElementById('kabupaten').value;
        const kepemilikanValue = document.getElementById('kepemilikan').value;

        const result = dataAset.find(aset => {
            const sertipikatMatch = noSertipikatValue === '' || aset.noSertipikat === noSertipikatValue;
            const kabupatenMatch = kabupatenValue === '' || aset.kabupaten === kabupatenValue;
            const kepemilikanMatch = kepemilikanValue === '' || aset.kepemilikan === kepemilikanValue;

            return sertipikatMatch && kabupatenMatch && kepemilikanMatch;
        });

        if (currentMarker) {
            map.removeLayer(currentMarker);
        }

        // ===== 5. MENAMPILKAN HASIL PENCARIAN =====
        if (result) {
            const { lat, lon, noSertipikat, desa, kabupaten, kepemilikan, luasTanah, jenisTanah, statusPemanfaatan, potensiPemanfaatan, statusAppraisal } = result;
            
            map.setView([lat, lon], 17);
            
            currentMarker = L.marker([lat, lon]).addTo(map)
                .bindPopup(
                    `<b>Sertipikat: ${noSertipikat}</b><br>` +
                    `--------------------<br>` +
                    `<b>Lokasi:</b> ${desa}, ${kabupaten}<br>` +
                    `<b>Luas:</b> ${luasTanah}<br>` +
                    `<b>Jenis Tanah:</b> ${jenisTanah}<br>` +
                    `<b>Status:</b> ${kepemilikan}<br>` +
                    `<b>Pemanfaatan:</b> ${statusPemanfaatan}<br>` +
                    `<b>Potensi:</b> ${potensiPemanfaatan}<br>` +
                    `<b>Appraisal:</b> ${statusAppraisal}`
                )
                .openPopup();
        } else {
            alert('Data aset dengan kriteria tersebut tidak ditemukan.');
        }
    });
});