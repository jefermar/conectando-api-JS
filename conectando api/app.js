const URL = "https://api.thecatapi.com/v1/images/search?limit=10";

/*fetch(URL)
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    const img = document.getElementById("img");
    img.src = data[0].url;
  });*/

  //trae una sola imagen
 /*async function cargarImagen() {
    const respuesta = await fetch(URL);
    const data = await respuesta.json();

    const img = document.querySelector("img");
    img.src = data[0].url;

    document.getElementById("refrescar").addEventListener("click", cargarImagen);
  }
    
  cargarImagen();*/

async function cargarImagenes() {
  const respuesta = await fetch(URL);
  const data = await respuesta.json();

  const contenedor = document.getElementById("contenedorImg");
  contenedor.innerHTML = ""; // limpiamos antes de agregar nuevas imagenes

  data.forEach(gato => {
// creamos un card para cada imagen
    const card = document.createElement("div");
    card.style.display = "inline-block";
    card.style.margin = "10px";
    card.style.textAlign = "center";


    const img = document.createElement("img");
    img.src = gato.url;
    img.alt = "gatito";
    img.width = 200;
    contenedor.appendChild(img);

    const emoji = document.createElement("p");
    emoji.textContent = "❤️";
    emoji.style.fontSize = "24px";

    // agregamos la imagen y el emoji al card
    card.appendChild(img);
    card.appendChild(emoji);

    // Agregamos al contenedor principal
    contenedor.appendChild(card);
    
  });
}

document.getElementById("refrescar").addEventListener("click", cargarImagenes);

// primera carga
cargarImagenes();
