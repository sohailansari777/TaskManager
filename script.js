const inpTask = document.querySelector("#task-title")
const selectCategory = document.querySelector("#task-category")
const addTaskBtn = document.querySelector("#add-task-btn")
const taskList = document.querySelector("#task-list")
const taskCounter = document.querySelector("#task-counter")
const taskForm = document.querySelector("#task-form")
const taskStatus = document.querySelector(".badge-status")


let taskCollection = JSON.parse(localStorage.getItem("taskCollection"))||[];
console.log(taskCollection);


const ui=()=>{
      taskList.innerHTML=""
     taskCollection.forEach((elem,index) => {
        taskList.innerHTML +=` <div class="task-card" data-id="task-${index+1}" data-status="${elem.taskStatus}" data-category="${elem.taskCategory}">
            <div class="task-card-header">
              <div class="task-title">${elem.taskText}</div>
            </div>
            <div class="badge-row">
              <span class="badge badge-category" data-category="${elem.taskCategory}">${elem.taskCategory}</span>
              <span class="badge badge-status" data-status="${elem.taskStatus}">${elem.taskStatus}</span>
            </div>
            <div class="task-card-actions">
              <button onClick=(update(${index})) class="btn-icon btn-edit" data-action="edit">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:2px;">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Edit
              </button>
              <button onClick=(completeTask(${index})) class="btn-icon btn-complete" data-action="complete">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:2px;">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Complete
              </button>
              <button onClick=(deleteTask(${index})) class="btn-icon btn-delete" data-action="delete">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:2px;">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </div>`
     });
} 

let taskCount = taskCollection.length;
let EditId =null;

taskForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const taskText = inpTask.value
    const taskCategory = selectCategory.value
    const addTaskButton =addTaskBtn.innerHTML
    console.log(addTaskButton)
    if(taskText.trim() === ""){
        alert("Please enter a task")
        return
    }

    let obj ={
      taskText,
      taskCategory,
      taskStatus:"pending",
      addTaskButton
    }
    if(EditId != null){
      taskCollection[EditId] =obj
      EditId =null
      addTaskBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Add Task
      `;
      localStorage.setItem("taskCollection", JSON.stringify(taskCollection));
    }
    else{
      taskCollection.push(obj)
      localStorage.setItem("taskCollection", JSON.stringify(taskCollection));
       taskCount++
       localStorage.setItem("taskCount",taskCount )
    }
    ui()
   
    taskCounter.textContent = taskCount
    
 taskForm.reset()   
});

const deleteTask = (index)=>{
    taskCollection.splice(index,1)
     localStorage.setItem("taskCollection", JSON.stringify(taskCollection));
     taskCount--;
     localStorage.setItem("taskCount",taskCount )
    ui()
    taskCounter.textContent = taskCount
}

const update = (index)=>{
  let taskData =taskCollection[index]
  EditId = index
  inpTask.value =taskData.taskText
  selectCategory.value =taskData.taskCategory
  addTaskBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;">
      <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
    Update Task
  `;
   localStorage.setItem("taskCollection", JSON.stringify(taskCollection));
  
}
const completeTask =(index)=>{
  taskCollection[index].taskStatus="completed"
    localStorage.setItem("taskCollection", JSON.stringify(taskCollection));
  ui()
}

ui();
taskCounter.textContent = taskCount;

// Theme Toggle Logic
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const themeText = document.querySelector("#theme-text");

// Read saved theme from localStorage or default to light theme
let currentTheme = localStorage.getItem("theme") || "light";

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  
  if (theme === "dark") {
    themeText.textContent = "Light Mode";
    // Sun icon SVG path
    themeIcon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41zM7.05 18.01l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z"/>`;
  } else {
    themeText.textContent = "Dark Mode";
    // Moon icon SVG path
    themeIcon.innerHTML = `<path d="M21.752 15.002A9 9 0 0112 21.75c-4.97 0-9-4.03-9-9 0-4.068 2.7-7.51 6.386-8.56a8.454 8.454 0 00-.076 1.13c0 4.97 4.03 9 9 9 1.13 0 2.22-.208 3.22-.588c-.96 3.585-3.8 6.27-7.78 6.27z"/>`;
  }
};

// Apply saved theme immediately on load
applyTheme(currentTheme);

// Toggle theme on button click
themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(currentTheme);
});

