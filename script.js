const todo =  document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector("#done");

const task = document.querySelectorAll('.task')
task.forEach(task =>{
    task.addEventListener("drag", (e) => {
        // console.log("dragging",e)
    })
})

progress.addEventListener("dragenter",(e) => {
    progress.classList.add("hover-over")
    // console.log(e)

})