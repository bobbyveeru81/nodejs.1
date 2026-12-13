function greet(name) {
    return `Hello ${name}, welcome to Node.js Jenkins!`;
}

function add(a, b) {
    return a + b;
}

module.exports = { greet, add };

if (require.main === module) {
    console.log(greet("Jenkins"));
    console.log("Addition:", add(10, 20));
}
