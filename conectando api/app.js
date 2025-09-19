const URL = "https://api.thecatapi.com/v1/images/search?limit=20";

/*fetch(URL)
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    const img = document.getElementById("img");
    img.src = data[0].url;
  });*/

 async function cargarImagen() {
    const respuesta = await fetch(URL);
    const data = await respuesta.json();
    const img = document.querySelector("img");
    img.src = data[0].url;
    document.getElementById("refrescar").addEventListener("click", cargarImagen);
  }
    
  cargarImagen();
