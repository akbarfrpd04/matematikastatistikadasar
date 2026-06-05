let chart;

function gambarGrafik() {
    const mInput = document.getElementById("m").value;
    const cInput = document.getElementById("c").value;
    const hasil = document.getElementById("hasil");

    const m = parseFloat(mInput);
    const c = parseFloat(cInput);

    // Validasi input
    if (isNaN(m) || isNaN(c)) {
        hasil.innerHTML = `
            <span style="color:#f87171; font-weight:600;">
                <i class="fa-solid fa-triangle-exclamation"></i> Gagal: Masukkan nilai m dan c terlebih dahulu!
            </span>
        `;
        return;
    }

    // Menampilkan notasi matematika persamaan aktif
    hasil.innerHTML = `
        Arah Garis Aktif: Persamaan Fungsi 
        <strong style="color:#38bdf8; margin-left:6px; font-family:monospace;">f(x) = ${m}x + ${c > 0 ? '+ ' + c : c < 0 ? '- ' + Math.abs(c) : ''}</strong>
    `;

    /* ==========================================================================
       GENERATOR MATRIKS DATA KOORDINAT
       ========================================================================== */
    let dataTitik = [];
    for (let x = -20; x <= 20; x += 0.5) {
        let y = m * x + c;
        dataTitik.push({ x: x, y: y });
    }

    const ctx = document.getElementById("grafikChart").getContext("2array") || document.getElementById("grafikChart");

    // Hancurkan instansiasi chart lama jika sudah ada
    if (chart) {
        chart.destroy();
    }

    /* ==========================================================================
       KONFIGURASI GRAFIK INTEGRASI CHART.JS (THEME DARK)
       ========================================================================== */
    chart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: `Garis Linear f(x) = ${m}x + ${c}`,
                data: dataTitik,
                showLine: true,
                tension: 0,
                borderWidth: 4,
                borderColor: '#38bdf8',
                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                pointRadius: 2,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: '#818cf8',
                pointHoverBorderColor: '#ffffff',
                pointHoverBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'nearest',
                intersect: false
            },
            animation: {
                duration: 1200,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#f8fafc',
                        font: { size: 14, family: 'Poppins', weight: '500' }
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#38bdf8',
                    bodyColor: '#ffffff',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Koordinat Titik: (${context.raw.x.toFixed(1)}, ${context.raw.y.toFixed(1)})`;
                        }
                    }
                },
                zoom: {
                    pan: { enabled: true, mode: 'xy' },
                    zoom: {
                        wheel: { enabled: true },
                        pinch: { enabled: true },
                        mode: 'xy'
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'center',
                    min: -15,
                    max: 15,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.08)',
                        lineWidth: 1
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: { size: 11 }
                    }
                },
                y: {
                    position: 'center',
                    min: -15,
                    max: 15,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.08)',
                        lineWidth: 1
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: { size: 11 }
                    }
                }
            }
        }
    });
}

// Trigger inisiasi gambar grafik otomatis saat halaman pertama kali terbuka
window.addEventListener('DOMContentLoaded', () => {
    gambarGrafik();
});