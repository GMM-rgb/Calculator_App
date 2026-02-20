"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
// ~/bin/data_calculation.ts
var CalculatorNumeric = 0;
var CalculationOperator = [
    '+', '-', '*', '/'
];
var ObjectNumericalFormater = /** @class */ (function () {
    function ObjectNumericalFormater() {
    }
    return ObjectNumericalFormater;
}());
var ObjectNumericalInstancer = /** @class */ (function (_super) {
    __extends(ObjectNumericalInstancer, _super);
    function ObjectNumericalInstancer() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return ObjectNumericalInstancer;
}(ObjectNumericalFormater));
var CalculatorBasicLogic = /** @class */ (function () {
    function CalculatorBasicLogic() {
    }
    CalculatorBasicLogic.prototype.CalculateNumericDataObject = function (NumericDataObject) {
        if (NumericDataObject !== undefined && NumericDataObject !== null) {
        }
    };
    return CalculatorBasicLogic;
}());
Object.assign(Window, CalculatorBasicLogic);
Window.bind(CalculatorBasicLogic !== null && CalculatorBasicLogic !== void 0 ? CalculatorBasicLogic : undefined);
