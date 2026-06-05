/* ==========================================================================
   ENGINE DISTRIBUSI RUMUS MATEMATIKA TOTAL SCREEN (GRID-RANDOMIZED)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("fade-in");
    buatLautanRumus();
});

function buatLautanRumus() {
    const container = document.getElementById("math-particles");
    if (!container) return;

    const daftarSimbol = [
        "f(x) = ax² + bx + c", "∑x / n", "π = 3.14", "√x", "Δx", "μ", "σ²", "%", 
        "x²", "∫ f(x)dx", "Mean", "Median", "Modus", "D = b² - 4ac", "y = mx + c", "∞"
    ];

    // Skema warna neon futuristik agar simbol tampak menyala & tegas
    const paletWarna = [
        { color: "rgba(45, 212, 191, 0.5)", glow: "#2dd4bf" },  // Teal
        { color: "rgba(56, 189, 248, 0.5)", glow: "#38bdf8" },  // Cyan
        { color: "rgba(168, 85, 247, 0.45)", glow: "#a855f7" }, // Purple
        { color: "rgba(96, 165, 250, 0.5)", glow: "#60a5fa" }   // Blue
    ];

    // Jumlah partikel dinaikkan agar layar penuh terisi merata
    const jumlahPartikel = 40;

    for (let i = 0; i < jumlahPartikel; i++) {
        const item = document.createElement("div");
        item.className = "math-item";
        
        // Memasukkan rumus acak
        item.innerText = daftarSimbol[Math.floor(Math.random() * daftarSimbol.length)];

        // Sebarkan secara merata di SELURUH RATIO LAYAR (Kiri ke Kanan, Atas ke Bawah)
        const posisiX = Math.random() * 100; // Persentase lebar (0vw - 100vw)
        const posisiY = Math.random() * 100; // Persentase tinggi (0vh - 100vh)
        
        // Jarak terbang bebas (vektor translasi acak)
        const moveX = (Math.random() - 0.5) * 260 + "px";
        const moveY = (Math.random() - 0.5) * 260 + "px";
        
        // Ukuran berkisar dari 14px (kecil jauh) sampai 26px (besar dekat)
        const ukuranFont = Math.floor(Math.random() * 12) + 14 + "px";
        const rotasi = Math.floor(Math.random() * 360) + "deg";
        const durasi = Math.floor(Math.random() * 12) + 14 + "s"; // Kecepatan gerak yang rileks
        const delay = Math.floor(Math.random() * -25) + "s";      // Menghilangkan jeda kosong saat pertama kali dibuka

        // Tentukan skema warna tegas dari palet
        const temaTerpilih = paletWarna[Math.floor(Math.random() * paletWarna.length)];

        // Setel konfigurasi CSS internal objek
        item.style.left = posisiX + "vw";
        item.style.top = posisiY + "vh";
        item.style.fontSize = ukuranFont;
        item.style.animationDuration = durasi;
        item.style.animationDelay = delay;
        
        // Pasang variabel kustom CSS ke elemen
        item.style.setProperty('--x-move', moveX);
        item.style.setProperty('--y-move', moveY);
        item.style.setProperty('--rotate-dir', rotasi);
        item.style.setProperty('--particle-color', temaTerpilih.color);
        item.style.setProperty('--particle-glow', temaTerpilih.glow);
        item.style.setProperty('--max-opacity', (Math.random() * 0.2 + 0.45)); // Berada di kisaran ketegasan 45% - 65%

        container.appendChild(item);
    }
}

/* ==========================================================================
   ALUR TRANSISI PERPINDAHAN HALAMAN 
   ========================================================================== */
const startBtn = document.getElementById("startBtn");
if (startBtn) {
    startBtn.addEventListener("click", (e) => {
        e.preventDefault();
        document.body.classList.remove("fade-in");
        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.href = "belajar.html";
        }, 700);
    });
}