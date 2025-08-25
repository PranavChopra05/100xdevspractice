//a function which calls another function after a delay
function delayedCall(fn:() => void){
    setTimeout(fn, 1000);
}

delayedCall(function(){
    console.log("This logs after one second!")
})


function greet(name: string):string {
    return `Hello, ${name}!`;
}

function sum(a:number ,b:number):number{
    return a+b;
}

function isLegal(age:number):boolean{
    if(age<18){
        return false;
    }else{
        return true;    
    }
}

console.log(greet("pranav"));

console.log(sum(3,2));


console.log(isLegal(19));