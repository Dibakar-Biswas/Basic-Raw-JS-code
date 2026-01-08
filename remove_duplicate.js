const numbers = [1, 2, 2, 3, 4, 4];
const unique = [];

numbers.forEach(num => {
    if (!unique.includes(num)) {
        unique.push(num);
    }
});
console.log(unique); 