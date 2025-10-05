// Simple simulation: Plot a transit light curve with and without a false signal

const canvas = document.getElementById('lightCurveCanvas');
const ctx = canvas.getContext('2d');
const addFalseSignalCheckbox = document.getElementById('addFalseSignal');

// Generate synthetic data
function generateLightCurve(withFalseSignal = true) {
    const N = 200;
    const data = [];
    for (let i = 0; i < N; i++) {
        // x: time, y: normalized flux
        const x = i / (N - 1);
        let y = 1.0;

        // Simulate a planet transit: dip between 0.45 and 0.55
        if (x > 0.45 && x < 0.55) {
            y -= 0.01 * Math.exp(-50 * Math.pow(x - 0.5, 2));
        }

        // Optionally add a false signal: random dip elsewhere
        if (withFalseSignal && x > 0.7 && x < 0.73) {
            y -= 0.008 * Math.exp(-150 * Math.pow(x - 0.715, 2));
        }

        // Add small random noise
        y += (Math.random() - 0.5) * 0.0008;

        data.push({x, y});
    }
    return data;
}

function drawCurve(withFalseSignal = true) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const data = generateLightCurve(withFalseSignal);

    // Draw axes
    ctx.strokeStyle = "#aaa";
    ctx.beginPath();
    ctx.moveTo(40, h - 40);
    ctx.lineTo(w - 20, h - 40);
    ctx.moveTo(40, h - 40);
    ctx.lineTo(40, 20);
    ctx.stroke();

    // Plot light curve
    ctx.strokeStyle = "#2a7fff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((point, i) => {
        const px = 40 + point.x * (w - 60);
        const py = h - 40 - (point.y - 0.987) * 12000; // scale flux
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // Mark regions
    // Transit
    ctx.fillStyle = "rgba(41, 51, 92, 0.09)";
    ctx.fillRect(40 + 0.45 * (w - 60), 20, 0.1 * (w - 60), h - 60);
    // False signal
    if (withFalseSignal) {
        ctx.fillStyle = "rgba(255, 85, 0, 0.08)";
        ctx.fillRect(40 + 0.7 * (w - 60), 20, 0.03 * (w - 60), h - 60);
    }
    // Labels
    ctx.fillStyle = "#29335c";
    ctx.font = "12px Arial";
    ctx.fillText("Time", w / 2, h - 10);
    ctx.save();
    ctx.translate(10, h / 2 + 40);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Normalized Flux", 0, 0);
    ctx.restore();

    ctx.fillStyle = "#29335c";
    ctx.font = "bold 12px Arial";
    ctx.fillText("Planet Transit", 90, 50);
    if (withFalseSignal) ctx.fillText("False Signal", w - 160, 80);
}

// Initial draw
drawCurve(true);

addFalseSignalCheckbox.addEventListener('change', (e) => {
    drawCurve(e.target.checked);
});