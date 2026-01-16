const { HashMap, HashSet } = require('./main.js');

const test = new HashMap()

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('lion', 'white')
test.set('moon', 'silver')
test.set('giraffe', 'yellow')
test.set('monkey', 'brown')
test.set('blood', 'red')
test.set('mouse', 'teal')

console.log(test.entries());

const testSet = new HashSet()

testSet.add('apple')
testSet.add('banana')
testSet.add('carrot')
testSet.add('dog')
testSet.add('elephant')
testSet.add('frog')
testSet.add('grape')
testSet.add('hat')

console.log(testSet.keys());
