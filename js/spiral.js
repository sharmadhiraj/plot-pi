export const defaults = {
    digits: 6000,
    gap: 1.5,
    dot: 0.5,
    mode: "rainbow",
    highlight: "all",
};

export function spiralPoints(count, gap) {
    const b = gap / (2 * Math.PI);
    const points = [];
    for (let i = 0; i < count; i++) {
        const theta = Math.sqrt((2 * i) / b);
        const radius = b * theta;
        points.push({x: Math.cos(theta) * radius, y: Math.sin(theta) * radius});
    }
    return points;
}

export function spiralRadius(points) {
    const last = points[points.length - 1];
    return last ? Math.hypot(last.x, last.y) : 0;
}

export function digitColor(digit, mode, dimmed) {
    const alpha = dimmed ? 0.12 : 1;
    if (mode === "mono") {
        return `hsla(200, 10%, 85%, ${dimmed ? 0.12 : 0.9})`;
    }
    return `hsla(${digit * 36}, 70%, 55%, ${alpha})`;
}

export function nearestPoint(points, x, y, maxDistance) {
    let best = -1;
    let bestDistance = maxDistance;
    for (let i = 0; i < points.length; i++) {
        const distance = Math.hypot(points[i].x - x, points[i].y - y);
        if (distance < bestDistance) {
            best = i;
            bestDistance = distance;
        }
    }
    return best;
}

export function parseSettings(search) {
    const params = new URLSearchParams(search);
    const number = (key, min, max) => {
        const value = Number(params.get(key));
        return params.has(key) && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : defaults[key];
    };
    const mode = params.get("mode");
    const highlight = params.get("highlight");
    return {
        digits: Math.round(number("digits", 100, 10000)),
        gap: number("gap", 1.1, 4),
        dot: number("dot", 0.15, 0.8),
        mode: mode === "mono" ? "mono" : defaults.mode,
        highlight: /^[0-9]$/.test(highlight ?? "") ? highlight : defaults.highlight,
    };
}

export function settingsToSearch(settings) {
    const params = new URLSearchParams();
    for (const key of Object.keys(defaults)) {
        if (String(settings[key]) !== String(defaults[key])) params.set(key, settings[key]);
    }
    return params.toString();
}
