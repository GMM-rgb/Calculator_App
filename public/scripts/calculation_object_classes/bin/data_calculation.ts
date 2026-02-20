// ~/bin/data_calculation.ts
var CalculatorNumeric = 0;
var CalculationOperator: readonly String[] = [
    '+', '-', '*', '/'
] as const;



/**
 * ---
 * __*CalculatorLogistic*__ type `Object`; for combined calculation operations, this is so the **Calculator** can perform advanced computation.
 *
 */
type NumericObject = [typeof CalculatorNumeric, typeof CalculationOperator];

declare global {
    interface Window {
        CalculateNumericDataObject(NumericDataObject?: NumericObject): void;
    }
}

interface NumericObjectConstructor {}

class ObjectNumericalFormater {
    
}

class ObjectNumericalInstancer extends ObjectNumericalFormater implements NumericObjectConstructor {

}

interface BasicCalculation {
    /**
     * ---
     * Calculates **all** values within the inputted NumericObject; if inputted initially, with the set operators from the calculator that were selected.
     */
    CalculateNumericDataObject(NumericDataObject?: NumericObject): void;
}

class CalculatorBasicLogic implements BasicCalculation {
    public CalculateNumericDataObject(NumericDataObject?: NumericObject): void {
        if (NumericDataObject !== undefined && NumericDataObject !== null) {

        }
    }
}

Object.assign(Window, CalculatorBasicLogic);
Window.bind(CalculatorBasicLogic ?? undefined);

export {
    // Type-definitions
    NumericObject,
    // Interfaces
    // none...
    // Classes

};
