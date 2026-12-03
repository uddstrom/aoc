import { getData, getPath, product } from '../lib/utils.js';

var PUZZLE_INPUT_PATH = `${getPath(import.meta.url)}/${process.argv[2] ?? 'puzzle_input'}`;

function parser(input) {
    return input.split('\n').map(Number);
}

var data = getData(PUZZLE_INPUT_PATH)(parser);
var frequencies = new Map();

data.forEach(n => frequencies.has(n) ? frequencies.set(n, frequencies.get(n) + 1) : frequencies.set(n, 1));
var sorted = Array.from(frequencies).sort((a, b) => b[1] - a[1])

var top_three_product = product(sorted.slice(0, 3).map(([k]) => k));
var bottom_three_product = product(sorted.slice(-3).map(([k]) => k));

console.log("Part 1:", top_three_product);
console.log("Part 2:", bottom_three_product);
