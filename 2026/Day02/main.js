import { getData, getPath } from '../lib/utils.js';

var PUZZLE_INPUT_PATH = `${getPath(import.meta.url)}/${process.argv[2] ?? 'puzzle_input'}`;

function parser(input) {
    return input.split('');
}

const reducer = ([totalDist, currPos], nextWP) => {
    var i = 'roygbv'.indexOf(nextWP);
    var distToNext = i > currPos ? i - currPos : 6 - (currPos - i);
    return [totalDist + distToNext, i];
}

var program = getData(PUZZLE_INPUT_PATH)(parser);
var [p1] = program.reduce(reducer, [0, 0]);
var [p2] = program
    .sort((a, b) => 'rvbgyo'.indexOf(a) - 'rvbgyo'.indexOf(b))
    .reduce(reducer, [0, 0]);

console.log('Part 1:', p1);
console.log('Part 2:', p2);
