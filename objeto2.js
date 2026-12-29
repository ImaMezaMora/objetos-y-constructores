function Usuario(nombre, edad, nacionalidad) {
    this.nombre = nombre;
    this.edad = edad;
    this.nacionalidad = nacionalidad;
    this.saludar = function() {
        return "Hola, soy " + this.nombre + " tengo " + this.edad + " y soy " + this.nacionalidad
    };
}

let usuario1 = new Usuario("Imanol", 21, "Venezolano");
let usuario2 = new Usuario("Shirley", 50, "Venezolano");
let usuario3 = new Usuario("Victor", 61, "Venezolano");

console.log(usuario1.saludar())
console.log(usuario2.saludar())
console.log(usuario3.saludar())

