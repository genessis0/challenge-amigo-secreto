let nombre=[];
let numeroMaximo=4;
let sorteoRealizado=false;
function agregarAmigo(params) {
    let campoDeTexto=document.getElementById("amigo")// ingresar un nombre en el campo de texto //
    let evaluar=campoDeTexto.value;
    //añado a la lista de amigos creada anteriormente.//
    /* Implementar una validación para asegurarse de que el campo no esté vacío. Si está vacío, mostrar un alert con un mensaje*/
    if(evaluar===""){
        alert("por favor, pon un nombre");
    }else{
        /*Si el valor es válido, añadirlo al arreglo que almacena los nombre de amigos usando el método.push()*/
        nombre.push(evaluar);
    }
    ListaDeAmigos();
    /* Después de añadir el nombre, restablecer el campo de texto a una cadena vacía.*/
    document.getElementById("amigo").value="";
    }
function ListaDeAmigos(params) {
    /*Utilizar document.getElementById() o document.querySelector() para seleccionar la lista donde se mostrarán los amigos.*/
    let losSubtitulosDeLosAmigos=document.getElementById("listaAmigos");
    /*establecer lista.innerHTML = "" para asegurarse de que no haya duplicados al actualizar.*/
    losSubtitulosDeLosAmigos.innerHTML="";
    /*Usa un bucle for para recorrer el arreglo amigos y */
    for(let i=0;i<nombre.length;i++){
    /*crear elementos de lista (<li>) para cada título.*/
        let lin=document.createElement("li")
        lin.textContent=nombre[i];// Agregar el nombre del amigo al elemento li//
        losSubtitulosDeLosAmigos.appendChild(lin);//Agregar el elemento li a la lista//// Para cada amigo, crear un nuevo elemento de lista(se agrega en html).//

    }
}
function sortearAmigo(){
    //Validar que haya amigos disponibles: Antes de sortear, comprobar si el array amigos no está vacío.//
    if(nombre.length===0){
        alert("no puedes sortear")
    }else{
        if(!sorteoRealizado){
    /*Generar un índice aleatorio: Usar Math.random() y Math.floor() para seleccionar un índice aleatorio del arreglo.*/
    let sorteo=Math.floor(Math.random()*nombre.length)
    /* Utilizar el índice aleatorio para acceder al nombre correspondiente en el arreglo.*/
    let amigoSeleccionado=nombre[sorteo];
    
    /* Actualizar el contenido del elemento de resultado utilizando document.getElementById()  e innerHTML para mostrar el amigo sorteado.*/

    let resultadoPorFin=document.getElementById("resultado");
    resultadoPorFin.innerHTML="tu amigo secreto es "+amigoSeleccionado
    sorteoRealizado=true;
        
        
    }else{
        alert("ya se sorteo")
    }
}
}









/*let nombres = [];
let amigosSorteados = []; // Array para almacenar los amigos ya sorteados

function agregarAmigo() {
    let inputAmigo = document.getElementById("amigo");
    let nombre = inputAmigo.value;

    if (nombre === "") {
    alert("Por favor, inserta un nombre.");
    return;
    }

    nombres.push(nombre);
  inputAmigo.value = ""; // Limpiar el campo de entrada
  mostrarLista(); // Actualizar la lista después de agregar un amigo
}

function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // Limpiar la lista existente

    for (let i = 0; i < nombres.length; i++) {
    let amigo = nombres[i];
    let nuevaLista = document.createElement("li");
    nuevaLista.textContent = amigo;
    lista.appendChild(nuevaLista);
    }
}

function sortearAmigos() {
    if (nombres.length === 0) {
    alert("No hay amigos que sortear.");
    return;
    }

    if (nombres.length < 2) {
    alert("Debe haber al menos dos amigos para sortear.");
    return;
    }

  amigosSorteados = []; // Reiniciar el array de amigos sorteados
  let resultados = []; // Array para almacenar los resultados del sorteo

  // Crear una copia del array de nombres para no modificar el original
    let nombresDisponibles = [...nombres];

    for (let i = 0; i < nombres.length; i++) {
    let amigoActual = nombres[i];
    let amigoSorteado;

    // Buscar un amigo secreto que no sea el mismo amigo actual
    // y que no haya sido sorteado antes
    do {
      let indiceAleatorio = Math.floor(Math.random() * nombresDisponibles.length);
        amigoSorteado = nombresDisponibles[indiceAleatorio];
    } while (amigoSorteado === amigoActual);

    // Eliminar el amigo sorteado de la lista de amigos disponibles
    nombresDisponibles = nombresDisponibles.filter(amigo => amigo !== amigoSorteado);

    resultados.push(`${amigoActual} le regala a ${amigoSorteado}`);
    }

  // Mostrar los resultados del sorteo
    document.getElementById("resultado").innerHTML = resultados.join("<br>");
}*/