
let taskData = {}
const todo =  document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector("#done");
const task = document.querySelectorAll('.task');
const columns = [todo, progress, done]
let dragElment = null

function addTask(title,desc,date,column){
    const div = document.createElement("div")
    div.classList.add("task")
    div.setAttribute("draggable", "true")

       div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
    <time datetime = "${date}">${date || "No date"}</time>
    <button>Delete</button>
    `
    column.appendChild(div)
    div.addEventListener("drag", (e) => {
        dragElment = div
    })

    const deleteButton = div.querySelector("button");
    deleteButton.addEventListener("click", ()=>{
        div.remove();
        updateTaskCount()
    })




    return div
}



if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for(const col in data){
       const column = document.querySelector(`#${col}`);
       data[col].forEach(task => {
        addTask(task.title, task.desc , task.date, column)
       })
    }
    updateTaskCount()
}

function updateTaskCount(){
            columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".heading .right");
        taskData[col.id] = Array.from(tasks).map(t => {
            return{
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText,
                date: t.querySelector("time").dateTime
                
        }
    })

    localStorage.setItem("tasks",JSON.stringify(taskData));



    if (count) {
        count.textContent = tasks.length;}
});

}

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

        updateTaskCount()
           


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
    const taskTittle = document.querySelector("#taskTittleInput").value;
    const taskDesc = document.querySelector("#taskDescriptionInput").value;
    const taskDate = document.querySelector("#taskDateInput").value;

    addTask(taskTittle,taskDesc,taskDate,todo)
    updateTaskCount();
    modal.classList.remove("active")

    document.querySelector("#taskTittleInput").value = "";
    document.querySelector("#taskDescriptionInput").value = "";
    document.querySelector("#taskDateInput").value = "";

})
