
const todo =  document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector("#done");
const task = document.querySelectorAll('.task');
const columns = [todo, progress, done]


let dragElment = null



task.forEach(task =>{
    task.addEventListener("drag", (e) => {
        dragElment = task
    })
})




function addDragEventOnColumn(column){
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");

    })

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover"  , (e) => {
        e.preventDefault()
    })

    column.addEventListener("drop" , (e) =>{
        e.preventDefault()
        column.appendChild(dragElment);
        column.classList.remove("hover-over")

           
        columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".heading .right");

    console.log("Column:", col.id);
        console.log("Counter:", count);

    if (count) {
        count.textContent = tasks.length;
    }
});



    })

}

addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);


const toggleModalButton = document.querySelector("#toggle-modal")
const modal = document.querySelector(".modal")
const modalBg = document.querySelector(".modal .bg")
const addTaskButton = document.querySelector("#add-new-task")


toggleModalButton.addEventListener("click",()=>{
    modal.classList.toggle("active")
})

modalBg.addEventListener("click",()=>{
    modal.classList.remove("active")
})

addTaskButton.addEventListener("click",()=>{
    const taskTittle = document.querySelector("#taskTittleInput").value
    const taskDesc = document.querySelector("#taskDescriptionInput").value
    const div = document.createElement("div")

    div.classList.add("task")
    div.setAttribute("draggable","true")

    div.innerHTML = `
    <h2>${taskTittle}</h2>
    <p>${taskDesc}</p>
    <button>Delete</button>
    `



    todo.appendChild(div)

    columns.forEach(col => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".heading .right");

    console.log("Column:", col.id);
    console.log("Counter:", count);

    if (count) {
        count.textContent = tasks.length;
    }
});


    div.addEventListener("drag",(e) => {
        dragElment = div
    })

    modal.classList.remove("active")

})
