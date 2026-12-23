// Funzioni pure
const add = (a, b) => a + b;
const multiply = (a, b) => a * b;
const subtract = (a, b) => a - b;
const divide = (a, b) => (b === 0 ? null : a / b);

// Higher-order function
const calculate = (a, b, operation) => operation(a, b);


console.log(calculate(10, 5, add));      // 15
console.log(calculate(10, 5, multiply)); // 50
console.log(calculate(10, 5, subtract)); // 5
console.log(calculate(10, 5, divide));   // 2


const creaConvertitoreValuta = (tassoDiCambio) => {
    return (importo) => importo * tassoDiCambio;
};


const eurToUsd = creaConvertitoreValuta(1.08);
const eurToGbp = creaConvertitoreValuta(0.85);

console.log(eurToUsd(100)); // 108
console.log(eurToUsd(50));  // 54
console.log(eurToGbp(100)); // 85