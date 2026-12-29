class Usuario {
    constructor(nombre, edad, nacionalidad) {
        this.nombre = nombre;
        this.edad = edad;
        this.nacionalidad = nacionalidad;
    }

    saludar() {
        return "Hola, soy " + this.nombre + " tengo " + this.edad + " y soy " + this.nacionalidad;
    }
}

let usuario1 = new Usuario("Imanol", 21, "Venezolano");
let usuario2 = new Usuario("Shirley", 50, "Venezolano");

console.log(usuario1.saludar());
console.log(usuario2.saludar());

class Administrador extends Usuario {
    constructor(nombre, edad, nacionalidad, permisos) {
        super(nombre, edad, nacionalidad);
        this.permisos = permisos;
    }

    mostrarPermisos() {
        return this.nombre + " tiene permisos: " + this.permisos;

    }
}

let admin = new Administrador("Omar", 60, "Venezolano", "total");

console.log(admin.saludar());
console.log(admin.mostrarPermisos());