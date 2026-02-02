
// Write a function to convert temperature from Celsius to Fahrenheit.

function celsiusToFahrenheit(celsius) {
    let  fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
    
}  

let result = celsiusToFahrenheit(25);
console.log(result);