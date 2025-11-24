let list = document.getElementById("todo-list");
let input = document.getElementById("todo-input");
let addBtn = document.getElementById("add-btn");
let emptyMsg = document.getElementById("empty-msg");

//function to cheeck empty msg
function checkEmpty() {
    if(list.children.length==0) {
        emptyMsg.style.display="block";
    }
    else {
        emptyMsg.style.display="none";
    }
}

//Add task on button click

addBtn.addEventListener("click",function() {
    let task = input.value.trim();
    if(task.length==0) {
        alert("Please Enter a Task!")
    }
    let li =document.createElement("li");
    li.innerHTML=`${task} <button class="delete-btn">Delete</button>`;
    list.appendChild(li);
    input.value="";
    checkEmpty();
})

// Event Delegation - handle delete button
list.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
    checkEmpty();
  }
});

checkEmpty();