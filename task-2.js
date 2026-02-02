// You are given an array of numbers. Count how many times the a number is repeated in the array.

function Doulecheck(array) {
    let count = 0;
    for(const item of array ){
        if (item === 25 ) {
            count ++;
            
        }
    }
return count;
}
const numbers = [5,6,11,12,98, 5]
const arrayof = Doulecheck(numbers);
console.log(arrayof);