"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Square = void 0;
const rectangle_1 = require("./rectangle");
class Square extends rectangle_1.Rectangle {
    constructor(width, length, color, filled) {
        super(width, length, color, filled);
        width = length;
    }
    getSide() {
        return length;
    }
    setSide(length) {
        length = length;
    }
    toString() {
        return "A Square width=" + length + " and length=" + length + ", which is subclass of " + toString;
    }
}
exports.Square = Square;
//# sourceMappingURL=square.js.map