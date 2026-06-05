let chart;

function gambarGrafik() {
    // Ambil input a, b, dan c (Untuk fungsi kuadrat asli)
    const aInput = document.getElementById("a").value;
    const bInput = document.getElementById("b").value;
    const cInput = document.getElementById("c").value;
    const hasil = document.getElementById("hasil");

    const a = parseFloat(aInput);
    const b = parseFloat(bInput);
    const c = parseFloat(cInput);

    // Validasi input
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        hasil.innerHTML = `
            <span style="color:#f87171; font-weight:600;">
                <i class="fa-solid fa-triangle-exclamation"></i> Gagal: Masukkan nilai parameter a, b, dan c yang valid!
            </span>
        `;
        return;
    }

    if (a === 0) {
        hasil.innerHTML = `
            <span style="color:#f87171; font-weight:600;">
                <i class="fa-solid fa-triangle-exclamation"></i> Syarat Fungsi Kuadrat: Nilai 'a' tidak boleh bernilai 0!
            </span>
        `;
        return;
    }

    // Hitung Analisis Matematika (Diskriminan & Titik Balik)
    const D = (b * b) - (4 * a * c);
    const xp = -b / (2 * a);
    const yp = -D / (4 * a);
    const arah = a > 0 ? "Terbuka ke Atas (Minimum)" : "Terbuka ke Bawah (Maksimum)";

    // Cetak log ringkasan analisis cerdas di kotak HTML
    hasil.innerHTML = `
        🎯 <strong>Fungsi Aktif:</strong> <span style="color:#c084fc; font-family:monospace; font-size:1.1rem;">f(x) = ${a}x² ${b >= 0 ? '+ '+b : b}x ${c >= 0 ? '+ '+c : c}</span><br>
        📊 <strong>Karakteristik:</strong> Parabola <strong>${arah}</strong> dengan nilai <strong>D = ${D}</strong>.<br>
        📍 <strong>Titik Puncak Ekstrem (xp, yp):</strong> <strong>(${xp.toFixed(2)}, ${yp.toFixed(2)})</strong>
    `;

    // Generate Koordinat Lengkungan Parabola Dinamis (Bukan garis lurus lagi)
    let dataTitik = [];
    // Rentang x dibuat fleksibel berpusat di sumbu simetri (xp) agar parabola selalu di tengah radar
    for (let x = xp - 15; x <= xp + 15; x += 0.2) {
        let y = (a * x * x) + (b * x) + c;
        dataTitik.push({ x: x, y: y });
    }

    const ctx = document.getElementById("grafikChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    // Render Plotting Parabola dengan Chart.js Theme Neon Cyber
    chart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: `Kurva Parabola f(x) = ${a}x² + ${b}x + ${c}`,
                data: dataTitik,
                showLine: true,
                tension: 0.3, // Membuat kurva melengkung mulus alami
                borderWidth: 4,
                borderColor: '#c084fc',
                backgroundColor: 'rgba(192, 132, 252, 0.05)',
                pointRadius: 0, // Sembunyikan titik point agar garis lengkung mulus bersih
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#6366f1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 800, easing: 'easeOutQuart' },
            plugins: {
                legend: { labels: { color: '#f8fafc', font: { family: 'Poppins', size: 12 } } },
                tooltip: {
                    backgroundColor: '#0f172a',
                    titleColor: '#c084fc',
                    bodyColor: '#ffffff',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `Koordinat: (${context.raw.x.toFixed(2)}, ${context.raw.y.toFixed(2)})`;
                        }
                    }
                },
                zoom: {
                    pan: { enabled: true, mode: 'xy' },
                    zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: 'xy' }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'center',
                    min: xp - 10,
                    max: xp + 10,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                },
                y: {
                    position: 'center',
                    min: yp - 10,
                    max: yp + 10,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                }
            }
        }
    });
}

// Jalankan auto-plot saat pertama kali aplikasi dibuka
window.addEventListener('DOMContentLoaded', () => {
    gambarGrafik();
});