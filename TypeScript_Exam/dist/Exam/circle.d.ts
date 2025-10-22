import { Shape } from "./shape";
export declare class Circle extends Shape {
    private radius;
    constructor(radius: number, color: string, filled: boolean);
    getRadius(): number;
    setRadius(radius: number): void;
    getAreaOfCircle(radius: number): number;
    getPerimeterOfCircle(radius: number): number;
    toString(): string;
}
//# sourceMappingURL=circle.d.ts.map