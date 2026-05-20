const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function(){

    const taskText = taskInput.value;

    if(taskText === ""){
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");

    span.textContent = taskText;

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", function(){

        li.remove();

    });

    li.appendChild(span);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
});