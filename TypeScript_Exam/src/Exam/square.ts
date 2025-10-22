import { Rectangle } from "./rectangle";

export class Square extends Rectangle{
   
    constructor(width:number,length:number,color:string,filled:boolean){
        super(width,length,color,filled);
        width=length;
    }

    public getSide(){
        return length;
    }

    public setSide(length:number){
        length=length
    }

       public toString(){
        return  "A Square width="+length+" and length="+length+", which is subclass of "+toString
    }
}