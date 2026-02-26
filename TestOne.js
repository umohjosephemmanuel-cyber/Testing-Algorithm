function transposeMatrix(input) {
    let rows = input.length;
    let cols = input[0].length;
    
    let output = [];

    for (let i = 0; i < cols; i++) {
        output[i] = [];
        for (let j = 0; j < rows; j++) {
            output[i][j] = input[j][i];
        }
    }

    return output;
}

const input = [
    [2, 3, 5],
    [1, 6, 9]
];

const result = transposeMatrix(input);

console.log(result);