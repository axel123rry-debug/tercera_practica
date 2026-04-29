let au=document.getElementById("au")
let di=document.getElementById("di")
let p=document.getElementById("p")
let contadot=0
au.addEventListener("click",suma)

function suma() {
    contadot++

    p.textContent=contadot
}

di.addEventListener("click",resta)

function resta(){
    contadot--

    p.textContent=contadot
}