 var Pro = new Promise((resolve,reject)=>{
    let lotnum=5;
    let prizenum=Math.floor(Math.random()*10);
    // console.log(prizenum);

    if(lotnum==prizenum){
        resolve("You Won the lottery")
    }
    else{
        reject("Better luck for next time")
    }
    
});
// console.log(Pro);

Pro.then(msg=>console.log(msg))
.catch(err=>console.log(err));