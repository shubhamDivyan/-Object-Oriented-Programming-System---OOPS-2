// Simulating an interface
class IDuck {
    swim() {}
    fly() {}
    sound() {}
}

class ToyDuck extends IDuck {
    swim() {
        console.log("Can float on water");
    }

    fly() {
        console.log("Cannot fly");
    }

    sound() {
        console.log("Cannot sound");
    }
}

const t = new ToyDuck();
t.fly();
t.sound();
t.swim();
