var message = function (name) {
    return "Hello, " + name;
};
console.log(message("World"));
var greeting = function (first, last) { return "Hello, ".concat(first, " ").concat(last); };
console.log(greeting("John", "Doe"));
