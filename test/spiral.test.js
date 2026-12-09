import test from "node:test";
import assert from "node:assert/strict";
import {defaults, nearestPoint, parseSettings, settingsToSearch, spiralPoints, spiralRadius} from "../js/spiral.js";
import {getDigitOfPiByIndex, maxDigits} from "../js/pi.js";

test("digit 0 is the first decimal of pi", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map(getDigitOfPiByIndex), [1, 4, 1, 5, 9, 2]);
    assert.ok(maxDigits >= 10000);
});

test("spiral starts at the center and grows outward", () => {
    const points = spiralPoints(500, 1.5);
    assert.equal(points.length, 500);
    assert.equal(Math.hypot(points[0].x, points[0].y), 0);
    assert.ok(spiralRadius(points) > spiralRadius(points.slice(0, 100)));
});

test("neighbouring dots are about one unit apart", () => {
    const points = spiralPoints(2000, 1.5);
    const distance = Math.hypot(points[1500].x - points[1501].x, points[1500].y - points[1501].y);
    assert.ok(Math.abs(distance - 1) < 0.05);
});

test("nearestPoint finds a point or none", () => {
    const points = spiralPoints(100, 1.5);
    assert.equal(nearestPoint(points, points[42].x, points[42].y, 0.5), 42);
    assert.equal(nearestPoint(points, 1000, 1000, 0.5), -1);
});

test("settings round trip and clamp", () => {
    assert.deepEqual(parseSettings(""), defaults);
    assert.equal(parseSettings("?digits=999999").digits, 10000);
    assert.equal(parseSettings("?mode=bad").mode, "rainbow");
    assert.equal(settingsToSearch(defaults), "");
    const custom = {...defaults, digits: 3000, highlight: "7"};
    assert.deepEqual(parseSettings(`?${settingsToSearch(custom)}`), custom);
});
