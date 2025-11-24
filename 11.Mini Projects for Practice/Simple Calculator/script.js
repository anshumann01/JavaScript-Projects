let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let add = document.getElementById("add");
let sub = document.getElementById("sub");
let mul = document.getElementById("mul");
let div = document.getElementById("div");
let result = document.getElementById("result");

//Add

add.addEventListener("click",function() {
    let nums1 = Number(num1.value);
    let nums2 = Number(num2.value);
    result.innerText=nums1+nums2;
})
sub.addEventListener("click",function() {
    let nums1 = Number(num1.value);
    let nums2 = Number(num2.value);
    result.innerText=nums1-nums2;
})
mul.addEventListener("click",function() {
    let nums1 = Number(num1.value);
    let nums2 = Number(num2.value);
    result.innerText=nums1*nums2;
})
div.addEventListener("click",function() {
    let nums1 = Number(num1.value);
    let nums2 = Number(num2.value);
    result.innerText=nums1/nums2;
})

let clearbtn = document.getElementById("clear-btn");

clearbtn.addEventListener("click",function() {
    num1.value="";
    num2.value="";
    result.innerText="";
})