// const l = "87"

// let f = 5

// const sum = +l + +f
// console.log(sum)


// let a = f++;
// console.log(a, f) // 6

// let b = ++f;
// console.log(b, f) // 7

// alert("sdf")

// const answer = prompt("How old are you?", 40)

// const isTrue = confirm("Are you alive?")

// console.log(isTrue)


// alert, prompt, confirm


// for, while


let count = 0;
const str = "asda$ sdasdasdasdsad sdfsdf sdfsdf";
const arr = [0, 1, 2, 3, 4];
let iterator = 0;

for(let i = 1; i <= 10; i++) {
    iterator += i;
}


for(let i = 0; i < arr.length; i++ ){
    if(arr[i] % 2 === 0){
        count++;
    }
}

for(let letter of str) {

    // if(letter === "a") count++;
    // letter === "a" ? count++ : console.log("not a")

    letter === "a" && count++;
}


let oddCount = 0;
for(let num of arr) {
    if(num % 2 !== 0){
        oddCount++
    }
} 

// console.log(oddCount);

/* if conditions */

// let user;

// console.log(user || 1)

// user = 1;

// console.log(user && 2)

// console.log(count)


/* if conditions */



/*
 comments type
sdfsdf
sdfsdf
sdfsdf
sdfsdf

*/

// sdfdsfsdfsdfsdf


/* comments type */




let start = 1;

let sum = 0;

let iterationCount = 0;

while ( true ) { 
    iterationCount++;
    sum += start;
    start++;
    // console.log(1)

    if(sum > 1000){
        break;
    }

}

// console.log(sum)

// console.log(iterationCount)


let d = 0;

for(let letter of str) {

    if(letter === "$"){
        // console.log(d)
        continue;
    }

    d++;

    if(letter === " "){
        break
    }
    


}

// console.log(d);





// for and while loop





/* functions */

function sumFn(a, b) {

    return a + b;

}

function multiplyFn(a, b) {
    return a * b;
}

let n = 5n; // bigInt

// -10^8 - 10^8

// -10^20  - +10^20

console.log(powFn(2, 3), "here") // its okay

function powFn(a, b) {
     a ** b;
}

const bla = powFn(2, 3)
console.log(bla)
const sum1 = sumFn(bla, 85);
console.log(sum1, "123")

console.log(sumFn(5, 10));
console.log(multiplyFn(2, 6));
console.log(powFn(4, 234));


// console.log(anonymFn)  -- Error

const blaFn = () => "123"

const bla1Fn = () => { 
    //pirveli
    //meore xazi
    return "568"
}


const anonymFn = function () {
    return "234";
}


console.log(blaFn());



console.log("123fsdfsd" / "123sdfsdf");


// 0 1 2 2.5 infinity -infinity NaN


// 2 / 0 






