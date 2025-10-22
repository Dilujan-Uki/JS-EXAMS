export class Shape{
    private color:string;
    private filled:boolean;

    constructor(color:string,filled:boolean){
        this.color=color,
        this.filled=filled
    }

    public getColor(){
        return this.color;
    }

    public getFilled(){
        return this.filled;
    }

    public setColor(){
        this.color=this.color;
    }

    public setFilled(){
        this.filled=this.filled
    }

    public toString(color:string,filled:boolean){
         console.log("shape with "+color+" and "+filled+"filled")
    }

}
