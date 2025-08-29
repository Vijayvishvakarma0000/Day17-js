//Asynchronous programin gin 
// Arraty string methods 
// String methods
// closure 


// String Methods Tasks (30 Questions with Examples)
// 1. length

//  Task: Count the length of string "JavaScript"

// let str = "JavaScript";
// console.log(str.length);  // 10

// 2. toUpperCase()

//  Task: Convert "hello world" into uppercase.

// let str = "hello world";
// console.log(str.toUpperCase()); // "HELLO WORLD"

// 3. toLowerCase()

//  Task: Convert "HELLO" into lowercase.

// let str = "HELLO";
// console.log(str.toLowerCase()); // "hello"

// 4. charAt()

//  Task: Find the 3rd character of "JavaScript".

// let str = "JavaScript";
// console.log(str.charAt(2)); // "v"

// 5. charCodeAt()

//  Task: Find ASCII code of "A".

// let str = "A";
// console.log(str.charCodeAt(0)); // 65

// 6. at() (ES2022)

//  Task: Get last character of "World".

// let str = "World";
// console.log(str.at(-1)); // "d"

// 7. concat()

//  Task: Join "Hello" and "World".

// let str1 = "Hello ";
// let str2 = "World";
// console.log(str1.concat(str2)); // "Hello World"

// 8. includes()

//  Task: Check if "JavaScript" contains "Script".

// let str = "JavaScript";
// console.log(str.includes("Script")); // true

// 9. startsWith()

//  Task: Check if "JavaScript" starts with "Java".

// let str = "JavaScript";
// console.log(str.startsWith("Java")); // true

// 10. endsWith()

//  Task: Check if "JavaScript" ends with "Script".

// let str = "JavaScript";
// console.log(str.endsWith("Script")); // true

// 11. indexOf()

//  Task: Find index of "Script" in "JavaScript".

// let str = "JavaScript";
// console.log(str.indexOf("Script")); // 4

// 12. lastIndexOf()

//  Task: Find last "o" in "Hello World".

// let str = "Hello World";
// console.log(str.lastIndexOf("o")); // 7

// 13. match()

//  Task: Extract digits from "abc123xyz".

// let str = "abc123xyz";
// console.log(str.match(/\d+/)); // ["123"]

// 14. matchAll()

//  Task: Find all "a" in "banana".

// let str = "banana";
// console.log([...str.matchAll(/a/g)]); // ["a","a","a"]

// 15. padStart()

//  Task: Add zeros before "123" to make it 5 digits.

// let str = "123";
// console.log(str.padStart(5, "0")); // "00123"

// 16. padEnd()

//  Task: Add stars after "123" to make it 6 chars.

// let str = "123";
// console.log(str.padEnd(6, "*")); // "123***"

// 17. repeat()

//  Task: Repeat "ha" 3 times.

// let str = "ha";
// console.log(str.repeat(3)); // "hahaha"

// 18. replace()

//  Task: Replace "world" with "JavaScript".

// let str = "Hello world";
// console.log(str.replace("world", "JavaScript")); // "Hello JavaScript"

// 19. replaceAll()

//  Task: Replace all "a" with "@" in "banana".

// let str = "banana";
// console.log(str.replaceAll("a", "@")); // "b@n@n@"

// 20. slice()

//  Task: Extract "Script" from "JavaScript".

// let str = "JavaScript";
// console.log(str.slice(4)); // "Script"

// 21. substring()

//  Task: Extract "Java" from "JavaScript".

// let str = "JavaScript";
// console.log(str.substring(0, 4)); // "Java"

// 22. substr() (deprecated)

//  Task: Extract "Script" using substr.

// let str = "JavaScript";
// console.log(str.substr(4, 6)); // "Script"

// 23. split()

//  Task: Split "a,b,c" into array.

// let str = "a,b,c";
// console.log(str.split(",")); // ["a","b","c"]

// 24. trim()

//  Task: Remove spaces from " hello ".

// let str = "   hello   ";
// console.log(str.trim()); // "hello"

// 25. trimStart()

//  Task: Remove starting spaces from " hello".

// let str = "   hello";
// console.log(str.trimStart()); // "hello"

// 26. trimEnd()

//  Task: Remove ending spaces from "hello ".

// let str = "hello   ";
// console.log(str.trimEnd()); // "hello"

// 27. toString()

//  Task: Convert number 123 into string.

// let num = 123;
// console.log(num.toString()); // "123"

// 28. valueOf()

//  Task: Get primitive value of string object.

// let str = new String("hello");
// console.log(str.valueOf()); // "hello"

// 29. localeCompare()

//  Task: Compare "a" with "b".

// let str1 = "a";
// let str2 = "b";
// console.log(str1.localeCompare(str2)); // -1

// 30. fromCharCode()

//  Task: Convert ASCII 65 → "A".

// console.log(String.fromCharCode(65)); // "A"

// ............................................................................................................................................................................

// JavaScript Array Methods with 30+ Examples
// 1. push() → Add element at last
// let arr = [1, 2, 3];
// arr.push(4);
// console.log(arr); // [1, 2, 3, 4]

// 2. pop() → Remove last element
// let arr = [1, 2, 3];
// arr.pop();
// console.log(arr); // [1, 2]

// 3. unshift() → Add element at start
// let arr = [2, 3];
// arr.unshift(1);
// console.log(arr); // [1, 2, 3]

// 4. shift() → Remove first element
// let arr = [1, 2, 3];
// arr.shift();
// console.log(arr); // [2, 3]

// 5. concat() → Merge arrays
// let a = [1, 2];
// let b = [3, 4];
// let result = a.concat(b);
// console.log(result); // [1, 2, 3, 4]

// 6. join() → Convert array to string
// let arr = ["Hello", "World"];
// console.log(arr.join(" ")); // "Hello World"

// 7. slice() → Extract portion
// let arr = [1, 2, 3, 4, 5];
// console.log(arr.slice(1, 4)); // [2, 3, 4]

// 8. splice() → Add/Remove elements
// let arr = [1, 2, 3, 4];
// arr.splice(1, 2, "X", "Y"); 
// console.log(arr); // [1, "X", "Y", 4]

// 9. indexOf() → First index of element
// let arr = [10, 20, 30, 20];
// console.log(arr.indexOf(20)); // 1

// 10. lastIndexOf()
// let arr = [10, 20, 30, 20];
// console.log(arr.lastIndexOf(20)); // 3

// 11. includes() → Check if present
// let arr = [1, 2, 3];
// console.log(arr.includes(2)); // true

// 12. forEach() → Loop through array
// let arr = [1, 2, 3];
// arr.forEach(num => console.log(num * 2));
// // 2, 4, 6

// 13. map() → Create new array
// let arr = [1, 2, 3];
// let doubled = arr.map(num => num * 2);
// console.log(doubled); // [2, 4, 6]

// 14. filter() → Filter elements
// let arr = [1, 2, 3, 4, 5];
// let evens = arr.filter(num => num % 2 === 0);
// console.log(evens); // [2, 4]

// 15. reduce() → Accumulate values
// let arr = [1, 2, 3, 4];
// let sum = arr.reduce((acc, curr) => acc + curr, 0);
// console.log(sum); // 10

// 16. reduceRight()
// let arr = ["a", "b", "c"];
// let result = arr.reduceRight((acc, curr) => acc + curr);
// console.log(result); // "cba"

// 17. find()
// let arr = [10, 20, 30];
// let found = arr.find(x => x > 15);
// console.log(found); // 20

// 18. findIndex()
// let arr = [10, 20, 30];
// console.log(arr.findIndex(x => x > 15)); // 1

// 19. every()
// let arr = [2, 4, 6];
// console.log(arr.every(x => x % 2 === 0)); // true

// 20. some()
// let arr = [1, 3, 5, 8];
// console.log(arr.some(x => x % 2 === 0)); // true

// 21. sort()
// let arr = [3, 1, 4, 2];
// arr.sort((a, b) => a - b);
// console.log(arr); // [1, 2, 3, 4]

// 22. reverse()
// let arr = [1, 2, 3];
// arr.reverse();
// console.log(arr); // [3, 2, 1]

// 23. flat()
// let arr = [1, [2, [3, 4]]];
// console.log(arr.flat(2)); // [1, 2, 3, 4]

// 24. flatMap()
// let arr = [1, 2, 3];
// let result = arr.flatMap(x => [x, x * 2]);
// console.log(result); // [1, 2, 2, 4, 3, 6]

// 25. fill()
// let arr = [1, 2, 3, 4];
// arr.fill(0, 1, 3);
// console.log(arr); // [1, 0, 0, 4]

// 26. copyWithin()
// let arr = [1, 2, 3, 4, 5];
// arr.copyWithin(0, 3);
// console.log(arr); // [4, 5, 3, 4, 5]

// 27. keys()
// let arr = ["a", "b", "c"];
// let keys = arr.keys();
// for (let k of keys) console.log(k);
// // 0, 1, 2

// 28. values()
// let arr = ["a", "b", "c"];
// for (let v of arr.values()) console.log(v);
// // a, b, c

// 29. entries()
// let arr = ["a", "b", "c"];
// for (let [i, v] of arr.entries()) {
//   console.log(i, v);
// }
// // 0 "a", 1 "b", 2 "c"

// 30. toString()
// let arr = [1, 2, 3];
// console.log(arr.toString()); // "1,2,3"

// 31. from()
// let str = "123";
// let arr = Array.from(str, x => Number(x));
// console.log(arr); // [1, 2, 3]

// 32. isArray()
// console.log(Array.isArray([1, 2, 3])); // true
// console.log(Array.isArray("abc"));     // false
// ..............................................................................................................................................................................
// Closure ko imagine karo:

// Tumhare ghar me ek almirah (outer function) hai.

// Us almirah ke andar ek locker (variable) hai.

// Tumne apne bhai ko ek chabi (inner function) de di.

// Ab chahe tum ghar me ho ya na ho, bhai us chabi se locker khol ke saman nikal sakta hai.

//  Yahi closure hai.
// Matlab inner function ko outer function ke variables access karne ki power mil jati hai, even after outer function finish ho gaya.

// function outer() {
//   let x = 10;

//   function inner() {
//     console.log(x); // inner ko x mil raha hai
//   }

//   return inner; // inner function return kar diya
// }

// const fun = outer();  // outer execute hua
// fun(); // 10
// fun(); // 10

// Normally x delete ho jana chahiye tha,
//  Isi memory ko closure kehte hain.
//  Lekin inner() function ne x ko yaad rakha (store kiya).

// Closure ka use kyu?

// Closures kaam aate hain:

// Private data banane ke liye

// function createCounter() {
//   let count = 0; // private variable
//   return function () {
//     count++;
//     console.log(count);
//   };
// }

// const counter = createCounter();
// counter(); // 1
// counter(); // 2
// counter(); // 3


//  Yaha count ko koi bahar se directly change nahi kar sakta.

// Data ko yaad rakhna

// Ek function dusre ke variable ko yaad rakhta hai.

//  Simple Definition:

// Closure = Ek function + uske outer scope ka data (jo wo yaad rakhta hai).

//......................................................................................................................................................
// ............................................................................................................................................................
// let array=[1,2,3,4,5,6,7,8];

//  array.forEach((element) => console.log(element)
//.........................................................................................................................................................................
    
// let array2 = array.join(',')
// console.log(array2);
//...............................................................................................................................................................................
// let arr=['vijay','aman','vinod','abhi']

// let nayaarr=arr.map(w=>w.charAt(0).toUpperCase()+w.slice(1));
// console.log(nayaarr)
//..........................................................................................................................................................................
// let arr=[1,2,[4,7,8,[56,76,86,[77,88,99]]]]
// let fltarr=arr.flat()
// console.log(fltarr)
// console.log(arr)
//............................................................................................................................................................................

// let arr=[1,2,3,4]
// let arr2=arr.splice(2,1)
// console.log(arr)

//...............................................................................................................................................................................
// test cases od splice method 
// (
// //(1) kisi particular index ke bad all element ko delete karna he 
// //  Array.splice(index)  // is index ke bad delete ho jayega 

// // (2)
//  // kisi specif
// );
 
// let ages = [12, 18, 25, 30, 10, 40];
// let fltages=ages.map((n)=>{
//     if(n>=18){
//         console.log(n+" "+'you can vote ')
//     }

// })
// console.log(fltages);

//..........................................................................................................................................................................


