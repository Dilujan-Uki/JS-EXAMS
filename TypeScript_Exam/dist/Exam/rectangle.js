"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
const shape_1 = require("./shape");
class Rectangle extends shape_1.Shape {
    width;
    length;
    constructor(width, length, color, filled) {
        super(color, filled);
        this.width = width;
        this.length = length;
    }
    getWidth() {
        return this.width;
    }
    getLength() {
        return this.length;
    }
    setWidth(width) {
        this.width = width;
    }
    setLength(length) {
        this.length = length;
    }
    getArea(width, length) {
        return width * length;
    }
    getPerimeter(width, length) {
        return (width + length) * 2;
    }
    toString() {
        return "A Rectangle width=" + this.width + " and length=" + this.length + ", which is a subclass of " + toString;
    }
}
exports.Rectangle = Rectangle;
//# sourceMappingURL=rectangle.js.map