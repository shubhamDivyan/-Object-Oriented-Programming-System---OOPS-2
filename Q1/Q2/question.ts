class Bird {
    fly() {
        console.log("I can fly");
    }
}

class Penguin extends Bird {
    fly() {
        console.log("I cannot fly");
    }
}

const b = new Bird();
const p = new Penguin();

b.fly();
p.fly();
