import { Shape } from "./shape";

export class Circle extends Shape{
    private radius:number;

    constructor(radius:number,color:string,filled:boolean){
        super(color,filled);
        this.radius=radius;
    }

    public getRadius(){
       return this.radius;
    }

    public setRadius(radius:number){
        this.radius=radius;
    }

    public getAreaOfCircle(radius:number){
      return Math.PI*Math.pow(radius,2);
    }

    public getPerimeterOfCircle(radius:number){
      return 2*Math.PI*radius;
    }

    public toString(){
        return "A Cricle with radius="+this.radius+", which is "+toString;
    }

    
}

