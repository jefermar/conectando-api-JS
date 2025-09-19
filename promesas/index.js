const casas = 10;

const promise = new Promise((resolve, reject) => {
    if (casas > 5) {
        resolve("Vendiste muchas casas 👍");
       }
    else {
        reject("No vendiste tantas casas 😒");
       }
});


promise.then((resultado) => {
    console.log(resultado);//si se cumple el resultado  es resolve.
}).catch((error) => {
    console.log(error);//si no se cumple el resultado es reject.
}).finally(() => {
    console.log("La promesa ha terminado");//siempre se ejecuta.
});