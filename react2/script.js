// console.log(a)
// script.js:1 Uncaught ReferenceError: a is not defined

// this is giving error because we had wriiten the variable a in the AudioParamMap.js 
// and we want to use this in script.js 

// for this to work correctly we have to use 
// import and export

// first we have to definre the type of script js as a module 
// go to index.html
// in the script tag add attribute type="module"

// by defining the file as module 
// we can use import export , strictmode and much more
// without  setting type as module we can't use import export

// import a from './app'
// console.log(a)
// abhi bhi error aayega 

// export 2 type k hote h 
// named export : kisi bhi chij ko ek naam de diya or export kar diya 

// default export : default kuchh jo har file export karti h 

// ab humne a ko default export kiya h ab dekhte h error aata i nhi

// default export vala
// import a from './app.js'
// console.log(a)

console.log("hello")

// named export vala 
// import {b} from './app.js'
// console.log(b)

import user from './app.js'

import {age , skills} from './app.js'

import user2 from './test.js'

console.log(user , age , skills )
console.log(user2)