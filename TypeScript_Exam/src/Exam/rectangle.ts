import { Shape } from "./shape";

export class Rectangle extends Shape{
    private width:number;
    private length:number;

    constructor(width:number,length:number,color:string,filled:boolean){
        super(color,filled);
        this.width=width;
        this.length=length;
        
    }

    public getWidth(){
        return this.width;
    }

    public getLength(){
        return this.length;
    }

    public setWidth(width:number){
        this.width=width;
    }

    public setLength(length:number){
        this.length=length;
    }

    public getArea(width:number,length:number){
    return width*length;
    }

    public getPerimeter(width:number,length:number){
    return (width+length)*2;
    }

    public toString(){
        return "A Rectangle width="+this.width+" and length="+this.length+", which is a subclass of "+toString;
    }


}


