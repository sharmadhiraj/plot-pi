import {getDigitOfPiByIndex, maxDigits} from "./pi.js";
import {digitColor, nearestPoint, parseSettings, settingsToSearch, spiralPoints, spiralRadius} from "./spiral.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const tooltip = document.getElementById("tooltip");
const controls = document.getElementById("controls");
const fields = {
    digits: document.getElementById("digits"),
    gap: document.getElementById("gap"),
    dot: document.getElementById("dot"),
    mode: document.getElementById("mode"),
    highlight: document.getElementById("highlight"),
};

const margin = 16;
let settings = parseSettings(location.search);
let points = [];
let scale = 1;
let center = {x: 0, y: 0};

fields.digits.max = Math.min(10000, maxDigits);

function applyToFields() {
    for (const [key, field] of Object.entries(fields)) field.value = settings[key];
}

function readFromFields() {
    settings = parseSettings(`?${new URLSearchParams(Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, f.value])))}`);
}

function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    center = {x: width / 2, y: height / 2};
    draw();
}

function draw() {
    points = spiralPoints(settings.digits, settings.gap);
    const available = Math.min(canvas.clientWidth, canvas.clientHeight) / 2 - margin;
    const radius = spiralRadius(points) || 1;
    scale = available / radius;
    const dotRadius = Math.max(0.4, scale * settings.dot);

    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    for (let i = 0; i < points.length; i++) {
        const digit = getDigitOfPiByIndex(i);
        const dimmed = settings.highlight !== "all" && String(digit) !== settings.highlight;
        ctx.fillStyle = digitColor(digit, settings.mode, dimmed);
        ctx.beginPath();
        ctx.arc(center.x + points[i].x * scale, center.y + points[i].y * scale, dotRadius, 0, Math.PI * 2);
        ctx.fill();
    }
}

function update() {
    readFromFields();
    const query = settingsToSearch(settings);
    history.replaceState(null, "", query ? `?${query}` : location.pathname);
    draw();
}

function showTooltip(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - center.x) / scale;
    const y = (event.clientY - rect.top - center.y) / scale;
    const index = nearestPoint(points, x, y, Math.max(0.5, settings.dot * 1.2));
    if (index < 0) {
        tooltip.hidden = true;
        return;
    }
    tooltip.textContent = `Digit ${getDigitOfPiByIndex(index)} at decimal ${index + 1}`;
    tooltip.style.left = `${event.clientX + 14}px`;
    tooltip.style.top = `${event.clientY + 14}px`;
    tooltip.hidden = false;
}

function downloadPng() {
    canvas.toBlob((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `pi-${settings.digits}-digits.png`;
        link.click();
        URL.revokeObjectURL(link.href);
    });
}

controls.addEventListener("input", update);
document.getElementById("download").addEventListener("click", downloadPng);
canvas.addEventListener("pointermove", showTooltip);
canvas.addEventListener("pointerleave", () => (tooltip.hidden = true));
new ResizeObserver(resize).observe(canvas);

applyToFields();
resize();
