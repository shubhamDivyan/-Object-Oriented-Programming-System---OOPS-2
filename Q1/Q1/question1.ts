class Duck {
    swim() {
        console.log("I know swimming");
    }
}

class MallardDuck extends Duck {}

const mDuck = new MallardDuck();
mDuck.swim();
