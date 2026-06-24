fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(respuesta => respuesta.json())
    .then(datos => {
        console.log(datos);
    })
    .catch(error => console.error(error)); 