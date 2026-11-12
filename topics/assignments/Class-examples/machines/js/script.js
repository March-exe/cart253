/**
 * Machines
 * Pippin Barr
 * 
 * A starting point for a project that displays different machines
 * on the canvas. Eventually I'd like to be able to drag and drop
 * items onto the machines and have them act in different ways.
 * For now I'm happy to just show that they're distinct.
 */

"use strict";

/**
 * Create the canvas
 */// In this program at least
const machineWidth = 100;
const machineHeight = 100;

let incinerator = {
    x: 0,
    y: 100,
    width: machineWidth,
    height: machineHeight,
    fill: "#ff4400",
};

let freezer = {
    x: 150,
    y: 100,
    width: machineWidth,
    height: machineHeight,
    fill: "#bbbbff",
};

let crusher = {
    x: 300,
    y: 100,
    width: machineWidth,
    height: machineHeight,
    fill: "#777777"
};

function setup() {
    createCanvas(400, 200);
}

function draw() {
    background(0);

    drawMachine(incinerator);
    drawMachine(freezer);
    drawMachine(crusher);
}

function drawMachine(machine) {
    push();
    noStroke();
    fill(machine.fill);
    rect(machine.x, machine.y, machine.width, machine.height);
    pop();
}