const inTarea = document.getElementById("task-input");
const btAgregar = document.getElementById("add-task-btn");
const ulListaTareas = document.getElementById("task-list");

function createTaskElement (taskText) {
    // Crear un nuevo elemneto de la lista
  const elemento = document.createElement("li");
  elemento.textContent = taskText;
  elemento.className = "task-item";

  // Insertar en el DOM
  ulListaTareas.appendChild(elemento);

  // Crear un boton de eliminar
  const boton = document.createElement("button");
  boton.textContent = "Eliminar";
  boton.className = "delete-btn";

  // Agregar el boton al elemento de la lista
  elemento.appendChild(boton);

  boton.addEventListener("click", () => { elemento.remove(); 
    saveTasks();
  } )  
}

btAgregar.addEventListener("click", () => {
  if (inTarea.value != "") {
    createTaskElement(inTarea.value);
    saveTasks();
    inTarea.value = ""; 
  }
})


function saveTasks() {
    const tasks = [];
    const tasksitems = document.querySelectorAll(".task-item");
    tasksitems.forEach(item => {
        tasks.push(item.firstChild.textContent);
    }); 
    localStorage.setItem("tasks", JSON.stringify(tasks));   
    console.log("Tareas:", tasks);
}
function loadTasks() {
    const storedtasks = JSON.parse(localStorage.getItem("tasks")) || [];
    for (const task of storedtasks) {
        createTaskElement(task);
    }
}
// cargar tareas al iniciar la página
loadTasks();