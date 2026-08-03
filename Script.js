
function showName(){

let date=document.getElementById("date").value;
let amount=document.getElementById("amount").value;
let text=document.getElementById("text").value;


document.getElementById("output").innerText= date+ " : "+ "I was spent " + amount + " on " + text;
}

// function check Number(num){
//     return new Promise(resolve,reject)=>{
//         if(num>0){
//             resolve("Positive");
//         }
//         else{
//             reject("Negative");
//         }
//         CheckNumber(7);
//         .then(result)=>{
//             log(result);
//         }
//         .catch(error)=>{
//             log(error)
//         }
//         finally(c)=>log("cheking the number");
//     }
// }


