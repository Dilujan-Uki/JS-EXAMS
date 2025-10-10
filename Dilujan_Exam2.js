function main(){
    let col=8;
    let row=1;
    let ticket=winningDigits(row,col);
    let player=[1,2,3,4,5,6,7,8];
    compareWinningNumber(ticket,player)
    printAray(ticket)
}
main();
function winningDigits(row,col){
    let mat=Array.from({length:row},()=> new Array(col).fill(0));
    for(let i=0; i<row; i++){
     for(let j=0;j<col; j++){
        mat[i][j]=Math.floor(Math.random()*9+1);
     }
    }
    return mat;
}
function printAray(mat){
    for(let i=0;i<mat.length;i++){
        console.log(mat[i]);
    }
}
function compareWinningNumber(ticket,player){
    let mat=[];
    for(let i=0; i<ticket.length; i++){
        if(player[i]<0 || player[i]>9){
            return "Invalid input";
        }
        else if(ticket[i]==player[i]){
            mat.push(ticket[i]);
        }
    }
    if(mat.length==0){
        return "There is no matches found.";
    }
    else if(mat.length<2){
        return "There is "+mat.length+" number is matched. That is "+mat;
    }
    else{
        return "There is "+mat.length+" numbers are matched. That are "+mat;
    }
}

function countOfNumber(num){
    let count=0
    let num1=0
    while(num>0){
         num1=num1*10;
         num1+=(num%10)
         num=Math.floor(num/10)
         count++
         
    }
    return count;
}
console.log(countOfNumber(123864));
