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
// Simulating an interface
var IDuck = /** @class */ (function () {
    function IDuck() {
    }
    IDuck.prototype.swim = function () { };
    IDuck.prototype.fly = function () { };
    IDuck.prototype.sound = function () { };
    return IDuck;
}());
var ToyDuck = /** @class */ (function (_super) {
    __extends(ToyDuck, _super);
    function ToyDuck() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ToyDuck.prototype.swim = function () {
        console.log("Can float on water");
    };
    ToyDuck.prototype.fly = function () {
        console.log("Cannot fly");
    };
    ToyDuck.prototype.sound = function () {
        console.log("Cannot sound");
    };
    return ToyDuck;
}(IDuck));
var t = new ToyDuck();
t.fly();
t.sound();
t.swim();
