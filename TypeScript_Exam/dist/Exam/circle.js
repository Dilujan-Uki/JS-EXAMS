"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Circle = void 0;
const shape_1 = require("./shape");
class Circle extends shape_1.Shape {
    radius;
    constructor(radius, color, filled) {
        super(color, filled);
        this.radius = radius;
    }
    getRadius() {
        return this.radius;
    }
    setRadius(radius) {
        this.radius = radius;
    }
    getAreaOfCircle(radius) {
        return Math.PI * Math.pow(radius, 2);
    }
    getPerimeterOfCircle(radius) {
        return 2 * Math.PI * radius;
    }
    toString() {
        return "A Cricle with radius=" + this.radius + ", which is " + toString;
    }
}
exports.Circle = Circle;
//# sourceMappingURL=circle.js.map