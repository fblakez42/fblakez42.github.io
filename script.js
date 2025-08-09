let switchMode = document.getElementById("switchMode");
let textBox = document.querySelectorAll(".textBox");
let body = document.getElementById("body");
let nav = document.getElementById("navBar");

isLight = true;

if (localStorage.getItem("theme") === "dark"){
    body.classList.add("dark");
    textBox.forEach(box => box.classList.add("textBoxDark"));
    isLight = false;
    switchMode.textContent = "Light Mode";
}


switchMode.addEventListener("click", function(){

    body.classList.toggle("dark");
switchMode.classList.toggle("darkBtn");
    isLight = !isLight;
    if (isLight === true){
        switchMode.textContent = "Dark Mode"
        localStorage.setItem("theme", "light");
        
    }
    else {
        switchMode.textContent = "Light Mode"
        localStorage.setItem("theme", "dark");
    }
})

navBar.addEventListener("click", function(){

})
