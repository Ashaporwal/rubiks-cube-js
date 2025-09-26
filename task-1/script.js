class Cube {
    constructor() {
        this.faces = {
            U: Array(9).fill("w"),
            D: Array(9).fill("y"),
            F: Array(9).fill("g"),
            B: Array(9).fill("b"),
            R: Array(9).fill("r"),
            L: Array(9).fill("o"),
       

        };
    }
    rotateFaceClockwise(face){
        const f = this.faces[face];
        this.faces[face] = [
            f[6],f[3],f[0],
            f[7],f[4],f[1],
            f[8],f[5],f[2],
        ];
    }

moveR(){
    this.rotateFaceClockwise("R");

    const temp = [
        this.faces.U[2],this.faces.U[5],this.faces.U[8]

    ];

 [this.faces.U[2], this.faces.U[5], this.faces.U[8]] =
      [this.faces.F[2], this.faces.F[5], this.faces.F[8]];
 [this.faces.F[2], this.faces.F[5], this.faces.F[8]] =
      [this.faces.D[2], this.faces.D[5], this.faces.D[8]];
[this.faces.D[2], this.faces.D[5], this.faces.D[8]] =
      [this.faces.B[6], this.faces.B[3], this.faces.B[0]];
    [this.faces.B[6], this.faces.B[3], this.faces.B[0]] = temp;

}

toString(){
    return `
    Up: ${this.faces.U.join("")}
    Right: ${this.faces.R.join("")}
    Front: ${this.faces.F.join("")}
    Down: ${this.faces.D.join("")}
    Left: ${this.faces.L.join("")}
    Back: ${this.faces.B.join("")}
    
`;
}
}

let cube = new Cube();

function scrambleCube() {
    console.log("Scramble Cube function will go here.");
    document.getElementById("output").innerText = "ScrambleCube() not implemented yet.";
}

function solveCube() {
    console.log("Solve Cube function will go here.");
    document.getElementById("output").innerText = "SolveCube() not implemented yet.";
}


function testCube(){
    document.getElementById("output").innerText = cube.toString();

}

function rotateRight() {
  cube.moveR();
  document.getElementById("output").innerText = cube.toString();
}