let btndec = document.getElementById("decrease");
let btninc = document.getElementById("increase");
let btnreset = document.getElementById("reset");
let counter = document.getElementById("counter");
let count = 0;
counter.innerText = count;
btndec.addEventListener("click", function () {
  count--;
  counter.innerText = count;
  if (count == 0) {
    counter.style.color = "white";
  }
  if (count < 0) {
    counter.style.color = "red";
  }
  if (count > 0) {
    counter.style.color = "green";
  }
});
btninc.addEventListener("click", function () {
  count++;
  counter.innerText = count;
  if (count < 0) {
    counter.style.color = "red";
  }
  if (count > 0) {
    counter.style.color = "green";
  }
  if (count == 0) {
    counter.style.color = "white";
  }
});
btnreset.addEventListener("click", function () {
  count = 0;
  counter.innerText = count;
  if (count == 0) {
    counter.style.color = "white";
  }
  if (count < 0) {
    counter.style.color = "red";
  }
  if (count > 0) {
    counter.style.color = "green";
  }
});
