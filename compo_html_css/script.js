 class TaskManager {

  initTaskList() {
    let taskList = JSON.parse(localStorage.getItem('task_list'))
    if (!taskList) {
      localStorage.setItem('task_list', JSON.stringify([]))
      taskList = []
    }
    return taskList
  }

  displayList() {
    const tbodyTag = document.querySelector('tbody')
    if (!tbodyTag) return

    tbodyTag.innerHTML = ''
    const taskList = this.initTaskList()

    if (taskList && taskList.length > 0) {
      taskList.forEach(item => {
        const trTag = document.createElement('tr')
        trTag.setAttribute('data-id', item.id)
        if (item.done) trTag.classList.add('done')

        trTag.innerHTML = `
          <td>${item.task}</td>
          <td><span class="badge ${item.priority}">${item.priority}</span></td>
          <td class="task_date">${item.date}</td>
          <td>
            <div class="task_actions">
              <button class="btn_done" data-id-done="${item.id}">
                ${item.done ? 'Reprendre' : 'Terminer'}
              </button>
              <button class="btn_delete" data-id-delete="${item.id}">Supprimer</button>
            </div>
          </td>
        `

        const btnDone = trTag.querySelector('.btn_done')
        if (btnDone) {
          btnDone.addEventListener('click', e => {
            e.preventDefault()
            this.toggleDone(item.id)
          })
        }

        const btnDelete = trTag.querySelector('.btn_delete')
        if (btnDelete) {
          btnDelete.addEventListener('click', e => {
            e.preventDefault()
            this.deleteTask(item.id)
          })
        }

        tbodyTag.appendChild(trTag)
      })

    } else {
      tbodyTag.innerHTML = `
        <tr class="empty_row">
          <td colspan="4">Aucune tâche disponible. Ajoutez votre première tâche !</td>
        </tr>
      `
    }
  }

  addTask() {
    const form = document.querySelector('form.form')
    if (!form) return

    form.addEventListener('submit', e => {
      e.preventDefault()

      const taskInput    = document.querySelector("input[name='task']")
      const priorityInput = document.querySelector("select[name='priority']")

      if (!taskInput.value.trim()) {
        taskInput.focus()
        taskInput.style.borderColor = '#e05c5c'
        setTimeout(() => { taskInput.style.borderColor = '' }, 1500)
        return
      }
      if (!priorityInput.value) {
        priorityInput.style.borderColor = '#e05c5c'
        setTimeout(() => { priorityInput.style.borderColor = '' }, 1500)
        return
      }

      const oldList = this.initTaskList()

      const newTask = {
        id:       oldList.length > 0 ? oldList[oldList.length - 1].id + 1 : 1,
        task:     taskInput.value.trim(),
        priority: priorityInput.value,
        date:     new Date().toLocaleDateString('fr-FR', {
                    day: '2-digit', month: '2-digit', year: 'numeric'
                  }),
        done:     false
      }

      oldList.push(newTask)
      localStorage.setItem('task_list', JSON.stringify(oldList))

      taskInput.value    = ''
      priorityInput.value = ''

      this.displayList()
    })
  }

  deleteTask(id) {
    const taskList = this.initTaskList()
    const updated  = taskList.filter(item => item.id !== id)
    localStorage.setItem('task_list', JSON.stringify(updated))
    this.displayList()
  }

  toggleDone(id) {
    const taskList = this.initTaskList()
    const updated  = taskList.map(item => {
      if (item.id === id) {
        return { ...item, done: !item.done }
      }
      return item
    })
    localStorage.setItem('task_list', JSON.stringify(updated))
    this.displayList()
  }
}

const taskManager = new TaskManager()
taskManager.initTaskList()
taskManager.displayList()
taskManager.addTask()



const source = document.querySelector("#source");
source.addEventListener("dragstart", (ev) => {
  console.log("dragStart");
  
  ev.currentTarget.classList.add("dragging");

  ev.dataTransfer.clearData();
  
  ev.dataTransfer.setData("text/plain", ev.target.id);
});
source.addEventListener("dragend", (ev) =>
  ev.target.classList.remove("dragging"),
);

const target = document.querySelector("#target");
target.addEventListener("dragover", (ev) => {
  console.log("dragOver");
  ev.preventDefault();
});
target.addEventListener("drop", (ev) => {
  console.log("Drop");
  ev.preventDefault();
 
  const data = ev.dataTransfer.getData("text");
  const source = document.getElementById(data);
  ev.target.appendChild(source);
});

const reset = document.querySelector("#reset");
reset.addEventListener("click", () => document.location.reload());
