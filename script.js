import { v4 as uuidv4 } from 'https://jspm.dev/uuid';

// global variables
let taskArray = [];
const form = document.querySelector("form")
const showIncompleteTasks = document.getElementById('count-incomplete')
const container =  document.getElementById('task-list')

// event listeners
form.addEventListener('submit', addTask)

document.addEventListener('click', function(e){
    if(e.target.dataset.id){
        handleDeleteButton(e.target.dataset.id)
    }else if(e.target.id === 'all-tasks'){
         renderTasks(taskArray)
    }else if(e.target.id === 'active-tasks'){
          showActiveTasks()
    }else if(e.target.id === 'completed-tasks'){
          showCompletedTasks()
    }else if(e.target.classList.contains('edit')){
        handleEditButton(e.target.dataset.editId)
    }

})

container.addEventListener('click', function(e){
    if(e.target.type === 'checkbox'){
        taskArray.forEach(function(task){
                if(e.target.id === task.id){
                task.isComplete = !task.isComplete
                }  
        })
        renderTasks(taskArray)
    }
})

// functions

function addTask(e){
    e.preventDefault();
    
    const formData = new FormData(form);
    const taskInput = formData.get('task-input');
    if(taskInput){
        const taskObject = {
            taskName: taskInput,
            isComplete: false,
            id: uuidv4()
        }
    taskArray.push(taskObject)
}
    renderTasks(taskArray)
    form.reset()
}


function renderTasks(arr){
  const container =  document.getElementById('task-list')
    container.innerHTML = ''
   arr.forEach(function(task){

       const label =  document.createElement('label')
       const checkbox = document.createElement('input')
       const taskDiv = document.createElement('div')
       const deleteBtn = document.createElement('button')
       const editBtn = document.createElement('button')

       taskDiv.classList.add('task-div')
        checkbox.type = 'checkbox'
        checkbox.id =  task.id
        checkbox.checked = task.isComplete

        label.textContent = task.taskName
        label.setAttribute('for', checkbox.id)

        deleteBtn.textContent = "Remove"
        deleteBtn.setAttribute('data-id', task.id)

        editBtn.textContent = "Edit Task"
        editBtn.classList.add('edit')
        editBtn.setAttribute('data-edit-id', task.id)

        taskDiv.appendChild(checkbox)
        taskDiv.appendChild(label)
        taskDiv.appendChild(deleteBtn)
        taskDiv.appendChild(editBtn)

        container.appendChild(taskDiv)
   })
    const numOfIncomplete = taskArray.filter(function(task){
                return !task.isComplete
              }).length
    showIncompleteTasks.innerHTML = `Incomplete Tasks Remaining: ${numOfIncomplete}`  
}

function handleDeleteButton(id){
           taskArray = taskArray.filter(function(task){
               return  id !== task.id
        })
        renderTasks(taskArray)
    
}

function showActiveTasks(){
   const active =  taskArray.filter(function(task){
        return task.isComplete === false
    })
    renderTasks(active)
}


function showCompletedTasks(){
   const completed =  taskArray.filter(function(task){
        return task.isComplete === true
    })
    renderTasks(completed)
}

function handleEditButton(id){
   const child = document.getElementById(`${id}`)
  const label = child.parentElement.querySelector('label')

  const input = document.createElement("input")
  input.type = 'text'
  input.value = label.textContent

  label.replaceWith(input)

  input.addEventListener('keydown', function(event){
    if(event.key === 'Enter'){
      const task =  taskArray.find(function(task){
            return task.id === id
        })
        task.taskName = input.value
        renderTasks(taskArray)
    }
  })
}