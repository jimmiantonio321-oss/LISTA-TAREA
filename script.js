const input = document.querySelector("#inputtarea");
const button = document.querySelector("#buttontarea");
const lista = document.querySelector("#ultarea");

//AGRAGAR TAREA A LISTA
button.addEventListener("click", function() {
  const tareaTexto = input.value.trim();
  if (tareaTexto === "") return; // Evita tareas vacías

  const li = document.createElement("li");
  li.textContent = tareaTexto;

  lista.appendChild(li);
  input.value = ""; // Limpia el campo  
li.addEventListener("click", function() {
  li.classList.toggle("completada");
 });
 

const btnEliminar = document.createElement("button");
btnEliminar.textContent = "❌";
btnEliminar.style.marginLeft = "10px";
btnEliminar.classList.add("btn-eliminar");

btnEliminar.addEventListener("click", function() {
  lista.removeChild(li);
});

li.appendChild(btnEliminar);
lista.appendChild(li);
 
guardarTareas();

});
 
const btnVaciar = document.querySelector("#vaciar");

btnVaciar.addEventListener("click", function() {
  lista.innerHTML = "";
});


function guardarTareas() {
  const tareas = [];
  document.querySelectorAll("li").forEach(li => {
    tareas.push({
      texto: li.firstChild.textContent,
      completada: li.classList.contains("completada")
    });
  });
  localStorage.setItem("tareas", JSON.stringify(tareas));
}
 
function cargarTareas() {
  const tareasGuardadas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareasGuardadas.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t.texto;

    if (t.completada) {
      li.classList.add("completada");
    }

    li.addEventListener("click", function() {
      li.classList.toggle("completada");
      guardarTareas();
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.classList.add("btn-eliminar");

    btnEliminar.addEventListener("click", function(event) {
      event.stopPropagation();
      lista.removeChild(li);
      guardarTareas();
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

cargarTareas();

document.querySelector("#exportarJSON").addEventListener("click", function() {
  const tareas = localStorage.getItem("tareas");
  const blob = new Blob([tareas], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "tareas.json";
  a.click();
  URL.revokeObjectURL(url);
});
 
document.querySelector("#exportarPDF").addEventListener("click", function() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Lista de Tareas", 10, 10);

  const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  let y = 20;

  tareas.forEach((t, index) => {
    const estado = t.completada ? "[X]" : "[ ]";
    doc.text(`${index + 1}. ${estado} ${t.texto}`, 10, y);
    y += 10;
  });

  doc.save("tareas.pdf");
});
