function Usuario(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

let usuario1 = new Usuario("Imanol", 25);
let usuario2 = new Usuario("Ana", 30);

console.log(usuario1);
console.log(usuario2);

console.log(usuario1.nombre);
console.log(usuario2.edad);

