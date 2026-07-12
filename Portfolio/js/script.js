// Portfolio JavaScript

console.log("Portfolio Website Loaded Successfully");
const menuToggle=document.getElementById("menu-toggle");
const menu=document.getElementById("menu");

menuToggle.addEventListener("click",()=>{

    menu.classList.toggle("active");

});