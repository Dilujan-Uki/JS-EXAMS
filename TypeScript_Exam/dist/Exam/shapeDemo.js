"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShapeDemo = void 0;
const circle_1 = require("./circle");
const rectangle_1 = require("./rectangle");
const square_1 = require("./square");
const shape_1 = require("./shape");
class ShapeDemo {
    shepeDemoActions() {
        const shape1 = new shape_1.Shape("red", true);
        const circle1 = new circle_1.Circle(7.0, "red", true);
        const circle2 = new circle_1.Circle(2.1, "blue", false);
        const rectangle1 = new rectangle_1.Rectangle(20, 30, "red", true);
        const rectangle2 = new rectangle_1.Rectangle(35.5, 45.6, "yellow", false);
        const sqr = new square_1.Square(50, 50, "green", true);
        console.log(sqr.toString());
    }
}
exports.ShapeDemo = ShapeDemo;
//# sourceMappingURL=shapeDemo.js.map