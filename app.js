// Target task-form by ID, connect to HTML — stores reference to form element
const taskForm = document.getElementById('task-form')

// Create the array
const tasks = []

// Event listener on 'Add Task' btn
taskForm.addEventListener('submit', (event) => {
    // prevents form from reloading the page
    event.preventDefault() 
    
    // 2. capture four input values
    // Record task information
    const taskName = document.getElementById('task-name').value
    const taskCategory = document.getElementById('task-category').value
    const taskDeadline = document.getElementById('task-deadline').value
    const taskStatus = document.getElementById('task-status').value

    // 3. create new task object
    const newTask = {
        name: taskName,
        category: taskCategory,
        deadline:taskDeadline,
        status: taskStatus,
    }

    // 4. add object to task array
    tasks.push(newTask)
    // refresh the list
    displayList()
    // 5. display updated array
    console.log(tasks)
    // 6. reset form 
    taskForm.reset()
    
})

// Display List
function displayList () {
    const taskList = document.getElementById('task-list')

    taskList.innerHTML = ""

    // callback method for each element in the array
    tasks.forEach((item, index) => {
        // have the DOM create the 'li' element
        const li = document.createElement('li')
        li.textContent = JSON.stringify(item) // get and set text inside the element

        // create statusDropdown element
        const statusDropdown = document.createElement('select')
        // define status options in an array
        const statuses = ['Not Started', 'In Progress', 'Completed']
        // use forEach method to append status options to each task
        statuses.forEach(statusText => {
            const option = document.createElement('option')
            option.value = statusText
            option.textContent = statusText
            statusDropdown.appendChild(option)
        })
        // set the current status
        statusDropdown.value = item.status
        // add event listener to update status when changed
        statusDropdown.addEventListener('change', (event) => {
            item.status = event.target.value // why event.target.value?
            // displayList()
        })
        // append to the list item
        li.appendChild(statusDropdown)

        // create delete button + logic
        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'Delete Task'
        
        // add click event to the delete button
        deleteBtn.addEventListener('click', () => {
            // remove single item from the list
            tasks.splice(index, 1)
            displayList()
        })
        
        li.appendChild(deleteBtn) // add delete to every item
        taskList.appendChild(li) // add item to the list

        // auto-check task deadline, if "Overdue" display
        // create date variable to convert input value into ISO standard timestamp
        const today = new Date().toISOString().split('T')[0]
        // condition to check if deadline against the today's date
        if (item.deadline === today) {
            // create badge
            const dueBadge = document.createElement('span')
            // give it a string
            dueBadge.textContent = 'Due Today'
            // make it stylable with CSS
            dueBadge.className = 'due-badge'
            // append the badge to the task item
            li.appendChild(dueBadge)
        } else if (item.deadline < today) {
            const overdueBadge = document.createElement('span')
            overdueBadge.textContent = 'Overdue'
            overdueBadge.className = 'overdue-badge'
            li.appendChild(overdueBadge)
        }
    })
}

