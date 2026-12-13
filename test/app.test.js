const { test } = require('node:test');
const assert = require('node:assert');

const { greet, add } = require('../src/app');

test('Greeting test', () => {
    assert.strictEqual(
        greet('Jenkins'),
        'Hello Jenkins, welcome to Node.js Jenkins!'
    );
});

test('Addition test', () => {
    assert.strictEqual(add(10, 20), 30);
});
