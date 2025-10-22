import { Shape } from "./shape";
export declare class Rectangle extends Shape {
    private width;
    private length;
    constructor(width: number, length: number, color: string, filled: boolean);
    getWidth(): number;
    getLength(): number;
    setWidth(width: number): void;
    setLength(length: number): void;
    getArea(width: number, length: number): number;
    getPerimeter(width: number, length: number): number;
    toString(): string;
}
//# sourceMappingURL=rectangle.d.ts.map