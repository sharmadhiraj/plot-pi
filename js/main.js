const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const totalDigits = 6000;
const gapBetweenArms = 24;
const dotSpacing = 16;
const baseDotSize = 8;

size = window.innerWidth
canvas.width = size;
canvas.height = size;
const cx = canvas.width / 2;
const cy = canvas.height / 2;

const b = gapBetweenArms / (2 * Math.PI);

for (let i = 0; i < totalDigits; i++) {
    const digit = getDigitOfPiByIndex(i);

    const s = i * dotSpacing;
    const theta = Math.sqrt((2 * s) / b);

    const radius = b * theta;
    const x = cx + Math.cos(theta) * radius;
    const y = cy + Math.sin(theta) * radius;

    const hue = digit * 36;
    ctx.fillStyle = `hsl(${hue}, 70%, 55%)`;

    ctx.beginPath();
    ctx.arc(x, y, baseDotSize, 0, Math.PI * 2);
    ctx.fill();
}
