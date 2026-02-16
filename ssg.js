let y = document.querySelector("button");
let z = document.querySelector("#re");
let moveRight = true;   
function f1() {
    z.style.opacity = "1";
    setInterval(function() {
        if (moveRight) {
            z.style.left = "90vw";   
            moveRight = false;
        } else {
            z.style.left = "0px"; 
            moveRight = true;
        }
    }, 2000);
}
y.addEventListener("click", f1);
let abc=document.querySelector("#kkk");
let xyz=document.querySelector("#hi");
function f2(){
    xyz.style.display="block";
    document.querySelector("body").style.backgroundColor="purple";
}
abc.addEventListener("click",f2);