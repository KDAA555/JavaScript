//6.6.1
let word = prompt('Ваше слово:');
word = word.toLowerCase('');
const reverseWord = word.split('').reverse('').join('');

if (word === reverseWord) {
    console.log(`Слово ${word} является паландримом`)
} else {
    console.log(`Слово ${word} не является паландримом`)
}


// 6.6.2

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know']; 
const newArr = [new Set(arr)];

console.log(newArr);

//6.6.3
let userNumber = Number(prompt('Ваше число'))
const array = Array.from({ length: userNumber + 1}, (_, index) => index)
console.log(array)

//6.6.4 
const field = [
    ['x', 'o', 'x'],
    ['o', 'x', 'o'],
    ['x', 'o', 'x']
];
field.forEach(row => {
    console.log(row.join(' '));
});

//6.6.5
const obj = {
        some: 'some',
        dom: 'text',
        arr: [1, 2, 3, 4, 5],
        tom: 'there'
    };

const arrValues = [];
for (let key in obj) {
    if (Array.isArray(obj[key])) {
        arrValues.push(...obj[key]);
    } else {
        arrValues.push(obj[key]);
    }
}

console.log(arrValues)

