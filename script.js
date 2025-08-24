
const formulario=document.getElementById("formulario");

const listaDeTareas=document.getElementById("lista-de-tareas");

loadTareas();

formulario.addEventListener("submit",(e)=>
{e.preventDefault();
    const entradaDeTarea=document.getElementById("entrada-de-tarea")

    const tarea=entradaDeTarea.value;
    console.log(tarea);

    if(tarea) {
    listaDeTareas.append(createTaskElement(tarea))
    storeTareainLocalStorage(tarea);
    entradaDeTarea.value = ''
  }
});

function createTaskElement(tarea) {
  const li = document.createElement('li')
  li.textContent = tarea
  li.append(createButton('❌','delete-btn'), createButton('✏️','edit-btn'))
  return li
}

function createButton(text, className) {
  const btn = document.createElement('span')
  btn.textContent = text
  btn.className = className
  return btn
}

listaDeTareas.addEventListener("click", (e) =>   {
    if(e.target.classList.contains("delete-btn")){
     borrarTarea(e.target.parentElement);
    }
    else if(e.target.classList.contains("edit-btn")){
        editarTarea(e.target.parentElement);
    }

});

function borrarTarea(itemDeTarea){
    if(confirm("¿Estás segura(o) de borrar esta tarea?")){
        itemDeTarea.remove();
        updateLocalStorage()
    }
        
}

function editarTarea(itemDeTarea){
    const newTarea=prompt("Edita tu tarea:", itemDeTarea.firstChild.textContent);
    if(newTarea !==null){
        itemDeTarea.firstChild.textContent=newTarea;
        updateLocalStorage()
    }
    
}

// Con la siguiente función estamos guardando las tareas en el localStorage

function storeTareainLocalStorage(tarea){
    const tareas=JSON.parse(localStorage.getItem("tareas") || "[]");

    tareas.push(tarea);
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// Con la siguiente funcion inyectamos lo almacenado en el localStorage

function loadTareas(){
    const tareas=JSON.parse(localStorage.getItem("tareas") || "[]");
    tareas.forEach((tarea) => {
        listaDeTareas.appendChild(createTaskElement(tarea))
    })
}

// Con la siguiente función, guardamos la actualizacion de los datos

function updateLocalStorage(){
    const tareas = Array.from(listaDeTareas.querySelectorAll("li")).map((li) => li.firstChild.textContent);
    localStorage.setItem("tareas", JSON.stringify(tareas));
};

// El código acontinuación cambia de modo noche a día

const botonDiaNoche=document.getElementById("modo-noche-día");

const temaActual=localStorage.getItem("tema")

botonDiaNoche.addEventListener("click", () => {
    document.body.classList.toggle("noche");
    
    const tema= document.body.classList.contains("noche ") ? "noche" : "día";
    localStorage.setItem("tema", tema);
});

if (temaActual==="noche"){
    document.body.classList.add("noche");
}
