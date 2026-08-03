
function showName(){

let date=document.getElementById("date").value;
let amount=document.getElementById("amount").value;
let text=document.getElementById("text").value;


document.getElementById("output").innerText= date+ " : "+ "I was spent " + amount + " on " + text;
}


