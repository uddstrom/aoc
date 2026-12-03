import { getData, getPath, product } from '../lib/utils.js';

var PUZZLE_INPUT_PATH = `${getPath(import.meta.url)}/${process.argv[2] ?? 'puzzle_input'}`;

function parser(input) {
    return input.split('\n').map(Number);
}

var data = getData(PUZZLE_INPUT_PATH)(parser);
var numberMap = new Map();

data.forEach(n => numberMap.has(n) ? numberMap.set(n, numberMap.get(n) + 1) : numberMap.set(n, 0));
var numberMapSorted = Array.from(numberMap).sort(([_k1, v1], [_k2, v2]) => v2 - v1)

var p1 = product(numberMapSorted.slice(0, 3).map(([k, _]) => k));
var p2 = product(numberMapSorted.slice(-3).map(([k, _]) => k));

console.log("Part 1:", p1);
console.log("Part 2:", p2);
