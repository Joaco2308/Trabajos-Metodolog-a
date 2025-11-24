class Animal {
    sonar(): void {
        console.log("Un animal hace un sonido.");
    }
}

class Perro extends Animal {
    sonar(): void {
        console.log("guau");
    }
}

class Gato extends Animal {
    sonar(): void {
        console.log("miau");
    }
}

const animal1: Animal = new Perro();
const animal2: Animal = new Gato();

animal1.sonar(); // guau
animal2.sonar(); // miau
