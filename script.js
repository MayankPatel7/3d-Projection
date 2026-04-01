const game = document.getElementById("game");

game.width = 800;
game.height = 800;

const ctx = game.getContext('2d');

function clear(){
    ctx.fillStyle = "#323232";
    ctx.fillRect(0, 0, game.width, game.height);
}

function point({x, y}){
    ctx.fillStyle = "#50FF50";
    ctx.fillRect(x-10, y-10, 20, 20);
}

function line(p1, p2){
    ctx.strokeStyle = "#50FF50"
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}

function screen_convert(p){
    return {
        x: (p.x+1)/2*game.width,
        y: (1 - (p.y+1)/2)*game.height,
    }
}

function project({x, y, z}){
    return {
        x: x/z,
        y: y/z
    }
}

function translate_z({x, y, z}, dz){
    return {x, y, z: z+dz};
}

function rotate_xz({x, y, z}, angle){
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    return{
        x: x*cos-z*sin,
        y,
        z: x*sin+z*cos
    };
}

// Cube

// const vertices = [
//     {x: 0.25, y: 0.25, z: 0.25},
//     {x: -0.25, y: 0.25, z: 0.25},
//     {x: -0.25, y: -0.25, z: 0.25},
//     {x: 0.25, y: -0.25, z: 0.25},

//     {x: 0.25, y: 0.25, z: -0.25},
//     {x: -0.25, y: 0.25, z: -0.25},
//     {x: -0.25, y: -0.25, z: -0.25},
//     {x: 0.25, y: -0.25, z: -0.25},
// ]

// const faces = [
//     [0, 1, 2, 3],
//     [4, 5, 6, 7],

//     [0, 4],
//     [1, 5],
//     [2, 6],
//     [3, 7]
// ]

// Pyramid

const vertices = [
    {x:  0.0,  y:  0.75,  z:  0.0},  // 0: Top Peak
    {x: -0.5,  y: -0.25,  z:  0.5},  // 1: Front-Left Bottom
    {x:  0.5,  y: -0.25,  z:  0.5},  // 2: Front-Right Bottom
    {x:  0.5,  y: -0.25,  z: -0.5},  // 3: Back-Right Bottom
    {x: -0.5,  y: -0.25,  z: -0.5},  // 4: Back-Left Bottom
];

const faces = [
    [1, 2, 3, 4], // Square Base
    [0, 1, 2],    // Side 1
    [0, 2, 3],    // Side 2
    [0, 3, 4],    // Side 3
    [0, 4, 1]     // Side 4
];

// Octahedron

// const vertices = [
//     {x:  0,    y:  0.6,  z:  0},    // 0: Top Tip
//     {x:  0,    y: -0.6,  z:  0},    // 1: Bottom Tip
//     {x:  0.5,  y:  -0.1,    z:  0.5},  // 2: Mid Front-Right
//     {x: -0.5,  y:  -0.1,    z:  0.5},  // 3: Mid Front-Left
//     {x: -0.5,  y:  -0.1,    z: -0.5},  // 4: Mid Back-Left
//     {x:  0.5,  y:  -0.1,    z: -0.5},  // 5: Mid Back-Right
// ];

// const faces = [
//     // Top Half
//     [0, 2, 3], [0, 3, 4], [0, 4, 5], [0, 5, 2],
//     // Bottom Half
//     [1, 2, 3], [1, 3, 4], [1, 4, 5], [1, 5, 2]
// ];

const FPS = 60;
const dt = 1/FPS;
let dz = 1;
let angle = 0;

function frame(){
    clear();
    // dz += 10*dt;
    angle += Math.PI*0.5*dt;

    // for(const v of vertices){
    //     point(screen_convert(project(translate_z(rotate_xz(v, angle), dz))));
    // }

    for(const f of faces){
        for(let i = 0; i<f.length; i++){
            const a = vertices[f[i]];
            const b = vertices[f[(i+1)%f.length]];
            line(screen_convert(project(translate_z(rotate_xz(a, angle), dz))),
                screen_convert(project(translate_z(rotate_xz(b, angle), dz))))
        }
    }

    setTimeout(frame, 1000/FPS);
}

setTimeout(frame, 1000/FPS);