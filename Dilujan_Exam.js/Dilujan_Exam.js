function pundToKg(a){
    let pounds=a;
    let kilograme=pounds*0.453592;
    return kilograme;
}
function cmToM(b){
    let centimeter=0;
    let meter=centimeter/100
    meter=b;
    return b;
}
function bmiCalculator(a,b){
     b=cmToM(b);
    let BMI=(pundToKg(a)/cmToM(a)*cmToM(a))
    console.log(BMI);
}
function results(a){
     let c=bmiCalculator(a,b);
    switch(a){
        case a<18.5:
            c=("It's Under weight");
            break

        case 18.5<a<24.9:
            c=("It's Normal");   
            break

        case 25<a<29.9:
            c=("It's Over weight");   
            break

        case a>30:
             c=("It's Obese");
            break
            
        default:  
        c=(" ");  
    }
   return c;
}

function main(){
    let a=120;
    let b=155
    pundToKg(a);
    cmToM(b);
    results(a); 
  
}
main()
//Fbinonacci Numbers
let num1=0;
let num2=1; 
let next=0;
function ValueOfFibonacci(num){
    if(num==0){
        return "Print Nothing";
    }
    else if(num==1){
        return num2;
    }
    else{
        for(let i=0;i<num;i++){
            num1=num2;
            num2=next
            next=num1+num2;
            
        }
        console.log(next);
       
    }
}
ValueOfFibonacci(10);
