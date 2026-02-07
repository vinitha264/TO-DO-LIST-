function generateTaskId(){
    return Math.floor(1000+Math.random()*9000);
}
const btn = document.getElementById("addbtn");
const input = document.getElementById("input");
const tasklist = document.getElementById("tasklist");
const buttons = document.querySelectorAll(".filter-btn")
const taskCount=document.getElementById('taskCount')
let currentFilter='all'
let filtertext=[]
let task = [];
btn.addEventListener("click", function () {
    const inputText = input.value;
    //console.log(inputText);
    addTask(inputText)
    //task.push(inputText);
    //console.log(task);
   // tasklist.innerHTML = "";
    applyFilter();
});
function showTask() {
    tasklist.innerHTML=""
    if (task.length === 0) {
        tasklist.innerHTML = '<li class="empty">to do list is empty</li>'
    }
    filtertext.forEach((text) => {
        let li = document.createElement("li");
        li.setAttribute("data-id", text.id);
        const liInput = document.createElement("input");
        const span1 = document.createElement("span");
        const delbtn = document.createElement("button");
        //adding attributes and values
        liInput.type = "checkbox";
        liInput.checked = text.completed;
        liInput.addEventListener("change",()=>{
            handleToggle(text.id);
            applyFilter()
        })
        if(liInput.checked === true){
            span1.classList.add('completed')
        }
        span1.innerText = text.Text;
        delbtn.innerHTML = '<i class="fa fa-trash" aria-hidden="true"></i>'
        delbtn.className = "trash"
        //append into li
        li.append(liInput);
        li.append(span1);
        li.append(delbtn);
        tasklist.append(li);
       input.value = "";
        delbtn.addEventListener("click", () => {
            tasklist.removeChild(li);
        })
         input.value = "";
    });
    updateCount();
}
function addTask(userInput) {
    const newTask={
        id: generateTaskId(),
        Text : userInput,
        completed: false
    }
   // console.log('the new task is', newTask)
    task.push(newTask)
    updateCount()
}
function handleToggle(id){
    task = task.map((text)=>{
        if(text.id === id){
            //text.completed=!text.completed
         return   {...text,completed:!text.completed}
        }else{
            return text;
        }
    })
    applyFilter();

}
document.addEventListener("DOMContentLoaded", () => {
    // const li=document.createElement("li")
    // li.innerText="your todo list is empty"
    // li.classList.add('empty')
    // tasklist.append(li)
    applyFilter()

})
//const enter = document.getElementById('input');
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        btn.click();
        tasklist.innerHTML = "";
        applyFilter()
    }
})

buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        buttons.forEach(filterBtn=>filterBtn.classList.remove('active'));
        button.classList.add('active');
        currentFilter=button.getAttribute("data-filter");
        applyFilter();
        updateCount()
    })
});

function applyFilter(){
    if(currentFilter==='all'){
        filtertext=task;
    }
    else if(currentFilter==='active'){
        filtertext=task.filter(text=>
            text.completed===false);
    }
    else if(currentFilter==='completed'){
            filtertext=task.filter(text=>text.completed===true);
        }
        showTask();
}

const itemSpan = document.querySelector(".span")

function updateCount(){
    const itemCount = task.filter(task=>!task.completed).length
  itemSpan.innerText = `${itemCount} item`
}

const clearBtn = document.querySelector(".clear-btn")
 clearBtn.addEventListener("click", () =>{
    task = task.filter( task => ! task.completed)
    applyFilter()
 })