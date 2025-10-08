

 sum = '/54+54+82-88/12'

try{
    console.log('try block');
    
    console.log(eval(sum));
    
}

catch(error){
    console.log(error);
    
    console.log("error msg",error);
    
    sum ='54+54+82-88/12';
    console.log(eval(sum));
    
}

finally{
    console.log("its work");
console.log("its a js function");
    
}