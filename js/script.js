let number = document.getElementById("number");
let pin = document.getElementById("pin");
let login = document.getElementById("login");
let error = document.getElementById("error");
let success = document.getElementById("success");
let wcScreen = document.getElementById("wcScreen");
let fastScn = document.getElementById("fastScn");
let balance =  document.getElementById("balance");
let moneyBtn = document.getElementById("moneyBtn");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");



login.addEventListener("click", () => {
    if (number.value == "" && pin.value == "") {
        error.style.display = "block";
    } else if (number.value == "1234" && pin.value == "1234") {
        fastScn.style.display = "none";
        wcScreen.style.display = "block";
       
    } else {
        error.style.display = "none";

    }
});







