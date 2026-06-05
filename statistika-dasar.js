let barChartInstance;
let lineChartInstance;

function prosesStatistik() {
    const rawInput = document.getElementById("inputData").value;
    const panelHasil = document.getElementById("panelHasil");

    // Parsing Input String menjadi array angka bersih
    let deretAngka = rawInput.split(",")
                             .map(num => parseFloat(num.trim()))
                             .filter(num => !isNaN(num));

    if (deretAngka.length === 0) {
        alert("Masukkan deret data angka yang valid dipisahkan dengan koma!");
        return;
    }

    // Urutkan data secara ascending (terkecil ke terbesar)
    deretAngka.sort((a, b) => a - b);

    // 1. HITUNG MEAN (RATA-RATA)
    const totalSum = deretAngka.reduce((acc, curr) => acc + curr, 0);
    const mean = totalSum / deretAngka.length;

    // 2. HITUNG MEDIAN (NILAI TENGAH)
    let median = 0;
    const midIndex = Math.floor(deretAngka.length / 2);
    if (deretAngka.length % 2 === 0) {
        median = (deretAngka[midIndex - 1] + deretAngka[midIndex]) / 2;
    } else {
        median = deretAngka[midIndex];
    }

    // 3. HITUNG MODUS
    let frekuensiMap = {};
    deretAngka.forEach(num => {
        frekuensiMap[num] = (frekuensiMap[num] || 0) + 1;
    });

    let maxFrekuensi = 0;
    let modusArr = [];
    for (let key in frekuensiMap) {
        if (frekuensiMap[key] > maxFrekuensi) {
            maxFrekuensi = frekuensiMap[key];
            modusArr = [key];
        } else if (frekuensiMap[key] === maxFrekuensi) {
            modusArr.push(key);
        }
    }

    let modusText = "";
    if (modusArr.length === Object.keys(frekuensiMap).length && deretAngka.length > 1) {
        modusText = "-";
    } else {
        modusText = modusArr.join(", ");
    }

    // Output teks ke elemen UI masing-masing
    document.getElementById("resMean").innerText = mean.toFixed(1);
    document.getElementById("resMedian").innerText = median;
    document.getElementById("resModus").innerText = modusText;

    // Picu transisi animasi css masuk dengan mengubah display
    panelHasil.style.display = "grid";

    // Format data untuk grafik frekuensi unik
    let labelsGrafik = Object.keys(frekuensiMap).map(n => parseFloat(n)).sort((a,b)=>a-b);
    let frekuensiData = labelsGrafik.map(label => frekuensiMap[label]);

    // Render ulang grafik
    renderBarChart(labelsGrafik, frekuensiData);
    renderLineChart(deretAngka);
}

function renderBarChart(labels, data) {
    const ctx = document.getElementById("barChart").getContext("2d");
    if (barChartInstance) barChartInstance.destroy();

    barChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Frekuensi Kemunculan',
                data: data,
                backgroundColor: 'rgba(45, 212, 191, 0.4)',
                borderColor: '#2dd4bf',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#94a3b8' } } },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', stepSize: 1 }, beginAtZero: true }
            }
        }
    });
}

function renderLineChart(dataTerurut) {
    const ctx = document.getElementById("lineChart").getContext("2d");
    if (lineChartInstance) lineChartInstance.destroy();

    let labelsSumbuX = dataTerurut.map((_, index) => `Data ${index + 1}`);

    lineChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labelsSumbuX,
            datasets: [{
                label: 'Nilai Nilai Data (Terurut)',
                data: dataTerurut,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.2,
                pointBackgroundColor: '#2dd4bf',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#94a3b8' } } },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } }
            }
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    prosesStatistik();
});