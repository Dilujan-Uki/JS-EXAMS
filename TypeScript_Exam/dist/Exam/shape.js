"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shape = void 0;
class Shape {
    color;
    filled;
    constructor(color, filled) {
        this.color = color,
            this.filled = filled;
    }
    getColor() {
        return this.color;
    }
    getFilled() {
        return this.filled;
    }
    setColor() {
        this.color = this.color;
    }
    setFilled() {
        this.filled = this.filled;
    }
    toString(color, filled) {
        console.log("shape with " + color + " and " + filled + "filled");
    }
}
exports.Shape = Shape;
//# sourceMappingURL=shape.js.map