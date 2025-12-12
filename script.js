// --- SCRIPT ULTIMATE: SUMATERA 2025 + ARSIP 2024 + API BMKG ---

if (document.getElementById('map')) {

    // 1. Inisialisasi Peta (Fokus Sedikit ke Barat Indonesia agar Sumatera terlihat jelas)
    var map = L.map('map').setView([-1.5, 115.0], 5);

    // 2. Layer Peta
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // ============================================================
    // DATA 1: BENCANA SUMATERA 2025 (VIRAL / HEADLINE)
    // Warna: Merah Menyala (#ff0000)
    // ============================================================
    var sumatera2025 = [
        { 
            lokasi: "Aceh Utara & Tamiang", 
            coords: [4.9, 97.1], 
            korban: "407 Jiwa", 
            status: "Banjir Bandang Parah", 
            tanggal: "Des 2025"
        },
        { 
            lokasi: "Tapanuli & Sibolga (Sumut)", 
            coords: [1.7, 98.8], 
            korban: "343 Jiwa", 
            status: "Longsor & Banjir Bandang", 
            tanggal: "Des 2025"
        },
        { 
            lokasi: "Agam & Pariaman (Sumbar)", 
            coords: [-0.3, 100.2], 
            korban: "240 Jiwa", 
            status: "Galodo / Lahar Dingin", 
            tanggal: "Des 2025"
        }
    ];

    sumatera2025.forEach(function(item) {
        L.circleMarker(item.coords, {
            color: "#ff0000",      // Merah Garis
            fillColor: "#ff0000",  // Merah Isi
            fillOpacity: 0.8,
            radius: 20,            // Paling Besar
            weight: 3
        }).addTo(map)
        .bindPopup(`
            <div style="text-align:center; min-width:160px; font-family:sans-serif;">
                <h3 style="margin:0; color:red; border-bottom:1px solid #ccc; padding-bottom:5px;">⚠️ SIAGA 2025</h3>
                <h4 style="margin:5px 0;">${item.lokasi}</h4>
                <p style="font-weight:bold; margin:5px 0;">${item.status}</p>
                <div style="background:#ffebee; color:red; padding:5px; border-radius:4px; margin-top:5px;">
                    Korban: ${item.korban}
                </div>
            </div>
        `);
    });

    // ============================================================
    // DATA 2: ARSIP BENCANA 2024 (INDONESIA)
    // Warna: Oranye (#f57c00)
    // ============================================================
    var arsip2024 = [
        { 
            lokasi: "Ternate (Malut)", 
            coords: [0.79, 127.38], 
            korban: "19 Meninggal", 
            status: "Banjir Bandang Rua", 
            tanggal: "Agt 2024"
        },
        {
            lokasi: "G. Ruang (Sulut)",
            coords: [2.3, 125.36],
            korban: "12.000 Evakuasi",
            status: "Erupsi Eksplosif", 
            tanggal: "Apr 2024"
        },
        {
            lokasi: "Demak (Jateng)",
            coords: [-6.89, 110.63],
            korban: "27.000 Mengungsi",
            status: "Banjir Tanggul Jebol",
            tanggal: "Feb 2024"
        }
    ];

    arsip2024.forEach(function(item) {
        L.circleMarker(item.coords, {
            color: "#e65100",
            fillColor: "#f57c00",
            fillOpacity: 0.7,
            radius: 12, // Lebih kecil dari 2025
            weight: 1
        }).addTo(map)
        .bindPopup(`
            <div style="text-align:center; font-family:sans-serif;">
                <b style="color:#e65100">ARSIP 2024</b><br>
                ${item.lokasi}<br>
                <small>${item.status} (${item.tanggal})</small>
            </div>
        `);
    });

    // ============================================================
    // DATA 3: API LIVE GEMPA BMKG (REAL-TIME)
    // Warna: Biru (#2196f3)
    // ============================================================
    var bmkgUrl = "https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json";

    fetch(bmkgUrl)
        .then(response => response.json())
        .then(data => {
            console.log("Koneksi BMKG Berhasil");
            var gempaList = data.Infogempa.gempa;

            gempaList.forEach(gempa => {
                var coords = gempa.Coordinates.split(",");
                var lat = parseFloat(coords[0]);
                var lng = parseFloat(coords[1]);

                L.circleMarker([lat, lng], {
                    color: "#0d47a1",
                    fillColor: "#2196f3",
                    fillOpacity: 0.6,
                    radius: 8, // Paling kecil
                    weight: 1
                }).addTo(map)
                .bindPopup(`
                    <div style="text-align:center; font-family:sans-serif;">
                        <b style="color:#2196f3">GEMPA LIVE</b><br>
                        ${gempa.Wilayah}<br>
                        Mag: ${gempa.Magnitude} SR<br>
                        <small>${gempa.Jam} WIB</small>
                    </div>
                `);
            });
        })
        .catch(err => console.log("Gagal ambil data BMKG", err));
}