"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//a function which calls another function after a delay
function delayedCall(fn) {
    setTimeout(fn, 1000);
}
delayedCall(function () {
    console.log("This logs after one second!");
});
function greet(name) {
    return `Hello, ${name}!`;
}
function sum(a, b) {
    return a + b;
}
function isLegal(age) {
    if (age < 18) {
        return false;
    }
    else {
        return true;
    }
}
console.log(greet("pranav"));
console.log(sum(3, 2));
console.log(isLegal(19));
//# sourceMappingURL=index.js.map