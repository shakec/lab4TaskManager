// Target task-form by ID, connect to HTML — stores reference to form element
const taskForm = document.getElementById('task-form')

// Create the array ...updated to check/parse local storage first
const tasks = JSON.parse(localStorage.getItem('tasks')) || []

// Filter Tasks: Show Completed, Category, or All
// create a dropdown with options
const statusFilter = document.getElementById('filter-status')
const categoryFilter = document.getElementById('filter-category')

// re-render the list whenever eith filter changes
statusFilter.addEventListener('change', displayList)
categoryFilter.addEventListener('change', displayList)

displayList()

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

// Display List Function
function displayList() {
    // Filter Section ///////////////////////
    // update category dropdown options first
    updateCategoryFilter()

    const taskList = document.getElementById('task-list')
    taskList.innerHTML = ''

    const selectedStatus = statusFilter.value
    const selectedCategory = categoryFilter.value

    // filter tasks based on both dropdowns
    const filteredTasks = tasks.filter(item => {
        const matchesStatus = (selectedStatus === 'All' || item.status === selectedStatus)
        const matchesCategory = (selectedCategory === 'All' || item.category === selectedCategory)
        return matchesStatus && matchesCategory
    })

    // callback method for each element in the array ...updated to now loop over filteredTasks instead of just tasks
    filteredTasks.forEach((item, index) => {
        // have the DOM create the 'li' element
        const li = document.createElement('li')
        li.className = 'list-group-item d-flex justify-content-between align-items-center'
        li.textContent = JSON.stringify(item) // get and set text inside the element

        // create statusDropdown element
        const statusDropdown = document.createElement('select')
        statusDropdown.className = 'form-select form-select-md'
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

        // auto-check task deadline, if "Overdue" display
        // get today's date at midnight
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        // convert deadline to date object at midnight
        // new Date() auto parses date formats like MM-DD-YYYY or YYYY-MM-DD
        const deadlineDate = new Date(item.deadline)
        deadlineDate.setHours(0, 0, 0, 0)
        // condition to check deadline object against the today's date
        if (deadlineDate.getTime() === today.getTime()) {
            // create badge
            const dueBadge = document.createElement('span')
            // give it a string
            dueBadge.textContent = 'Due Today'

            // for Bootstrap //////////////////////////
            dueBadge.className = 'badge bg-warning text-dark'
            //////////////////////////////////////////

            // append the badge to the task item
            li.appendChild(dueBadge)
        } else if (deadlineDate < today) {
            const overdueBadge = document.createElement('span')
            overdueBadge.textContent = 'Overdue'

            // for Bootstrap //////////////////////////
            overdueBadge.className = 'badge bg-danger'
            ///////////////////////////////////////////

            li.appendChild(overdueBadge)
        }

        // create delete button + logic
        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'Delete Task'

        // for Bootstrap /////////////////////////////
        deleteBtn.className = 'btn btn-danger btn-sm'
        /////////////////////////////////////////////

        // add click event to the delete button
        deleteBtn.addEventListener('click', () => {
            // remove single item from the list
            tasks.splice(index, 1)
            displayList()
        })
        
        li.appendChild(deleteBtn) // add delete to every item
        taskList.appendChild(li) // add item to the list

    })
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

// function to update dropdown options dynamically
function updateCategoryFilter() {
    // track current filter selection w/o resetting
    const currentSelection = categoryFilter.value
    // reset dropdown to just "all"
    categoryFilter.innerHTML = '<option value="All">All</option>'
    // Extract unique categories using set
    const uniqueCategories = [...new Set(tasks.map(task => task.category).filter(Boolean))] 

    uniqueCategories.forEach(cat => {
        const option = document.createElement('option')
        option.value = cat
        option.textContent = cat
        categoryFilter.appendChild(option)
    })

    // restore previous selection
    categoryFilter.value = currentSelection
}

// Local Storage //////////////////


