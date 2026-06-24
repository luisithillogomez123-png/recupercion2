let alumnos = [
    { nombre: "Juan", nota: 5 },
    { nombre: "María", nota: 9 },
    { nombre: "Pedro", nota: 7 }
];

let aprobado = alumnos.find(a => a.nota > 6);
console.log(aprobado);