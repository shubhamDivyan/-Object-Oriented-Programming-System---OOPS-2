var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var FlyStrategy = /** @class */ (function () {
    function FlyStrategy() {
    }
    FlyStrategy.prototype.fly = function () { };
    return FlyStrategy;
}());
var FastFly = /** @class */ (function (_super) {
    __extends(FastFly, _super);
    function FastFly() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FastFly.prototype.fly = function () {
        console.log("Flying fast like a rocket!");
    };
    return FastFly;
}(FlyStrategy));
var NoFly = /** @class */ (function (_super) {
    __extends(NoFly, _super);
    function NoFly() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    NoFly.prototype.fly = function () {
        console.log("I cannot fly");
    };
    return NoFly;
}(FlyStrategy));
var Duck = /** @class */ (function () {
    function Duck(flyStrategy) {
        this.flyStrategy = flyStrategy;
    }
    Duck.prototype.performFly = function () {
        this.flyStrategy.fly();
    };
    Duck.prototype.setFlyStrategy = function (newStrategy) {
        this.flyStrategy = newStrategy;
    };
    return Duck;
}());
var duck = new Duck(new FastFly());
duck.performFly();
duck.setFlyStrategy(new NoFly());
duck.performFly();
