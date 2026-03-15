var message = function(name: string) {
    return "Hello, " + name;
}
console.log(message("World"));

let greeting = (first: string, last: string): string => `Hello, ${first} ${last}`;
console.log(greeting("John", "Doe"));