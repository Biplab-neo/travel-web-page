

console.log("hello");


const locat = document.querySelector("header .locat .box:nth-child(1)")
const box = document.querySelector(".box-mod")
// const button = document.querySelector(".box-mod button")

console.log(box);
console.log(locat);


locat.addEventListener("click",(e)=>{

    box.style.display = "block"

    box.addEventListener("click",(e)=>{
    if(e.target.classList.contains("close")){
        box.style.display = "none";
    }

    if(box != locat){
        box.style.display = "none";
    }
})

});








