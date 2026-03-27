 
 
 let add = document.getElementById("add");

let isstatus = document.querySelector("h5");
let count = 0;
add.addEventListener("click", function () {
    if(count ==0){
    isstatus.textContent = "friends";
    isstatus.style.color = "green";
    add.textContent = "remove";
    add.style.backgroundColor = "red";
    count++;
}
else {
    isstatus.textContent = "stranger";
    isstatus.style.color = "red";
    add.textContent = "Add friend";
    add.style.backgroundColor="green";

    count--;
}

});

