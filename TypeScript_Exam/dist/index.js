"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const circle_1 = require("./Exam/circle");
const rectangle_1 = require("./Exam/rectangle");
const square_1 = require("./Exam/square");
const shape_1 = require("./Exam/shape");
const shape1 = new shape_1.Shape("red", true);
const circle1 = new circle_1.Circle(7.0, "red", true);
const circle2 = new circle_1.Circle(2.1, "blue", false);
const rectangle1 = new rectangle_1.Rectangle(20, 30, "red", true);
const rectangle2 = new rectangle_1.Rectangle(35.5, 45.6, "yellow", false);
const sqr = new square_1.Square(50, 50, "green", true);
console.log(sqr.toString());
//# sourceMappingURL=index.js.map