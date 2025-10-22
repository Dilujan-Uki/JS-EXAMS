import { Circle } from "./circle";
import { Rectangle } from "./rectangle";
import { Square } from "./square";
import { Shape } from "./shape";

export class ShapeDemo{

    public shepeDemoActions(){
        const shape1 = new Shape("red",true);
        const circle1 = new Circle(7.0,"red",true);
        const circle2 = new Circle(2.1,"blue",false);
        const rectangle1 = new Rectangle(20,30,"red",true);
        const rectangle2 = new Rectangle(35.5,45.6,"yellow",false);
        const sqr = new Square(50,50,"green",true);

        console.log(sqr.toString());
    }
    
}