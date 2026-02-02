// Write a function to count the number of vowels in a string.

function vowelsCheck(text) {
  const  vowel = ['a','e','i','o','u',] 
     let count = 0;

     text = text.toLowerCase();
    for(const item of text){
        if (vowel.includes(item)) {
            count = count + 1;
    
        }
    }
return count;  
}
const word =  "EducAtion";
const check = vowelsCheck(word);
console.log(check);