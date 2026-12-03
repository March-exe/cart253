/**
 * FINAL PROJECT, title: creaky floorboards
 * Marciano Faugno
 * 
 * This an expanded and rebuilt version of a previous class prototype. the narrative experience is mostly the same while more emphasis was put on practicing the skills learned throughout the semester
 */

// A global variable to store our data in
let scenes;



let photoA = {

    x: 300,
    y: 100,
    w: 400,
    h: 200,
    fill: { r: 50, g: 50, b: 50, }
}

//left button
let buttonOne = {

    x: 300,
    y: 350,
    w: 100,
    h: 50,
}

//middle button
let buttonTwo = {

    x: 450,
    y: 350,
    w: 100,
    h: 50,
}

let buttonFour = {

    x: 450,
    y: 425,
    w: 100,
    h: 50,
}

//right button
let buttonThree = {

    x: 600,
    y: 350,
    w: 100,
    h: 50,
}

async function preload() {
    // Used in preload, loadJSON will just return the data into our variable
    sceneJson = await loadJSON("assets/data/dialogue.json")
    // The await means the program will wait here until the file is loaded
}

async function setup() {
    // Wait for preload to finish before continuing
    await preload();

    createCanvas(1000, 500)
}

function draw() {

    background(0);

    // Get the description in a variable by following the correct path through the tarot object
    // let description = sceneJson.description;

    // // Display the meaning
    // push();

    // textAlign(CENTER);
    // fill(255, 255, 0);
    // text(description, width / 2, height / 2);
    // pop();


    screenObjects();

    //debugging();


}


function screenObjects() {

    push();
    fill(photoA.fill.r, photoA.fill.g, photoA.fill.b)
    rect(photoA.x, photoA.y, photoA.w, photoA.h);
    pop();


    onHover(buttonOne, buttonTwo, buttonThree);

    makeButton(buttonOne);
    makeButton(buttonTwo);
    makeButton(buttonThree);
    //makeButton(buttonFour);




    //  ifHandler();



}

//takes in a button object with position and size then creates a rectangle
function makeButton(button) {

    push();
    fill(50);
    rect(button.x, button.y, button.w, button.h)
    pop();


}

function onHover(button, buttonTwo, buttonThree) {

    cursor(ARROW);


    if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {

        cursor(HAND);

    }
    else if (mouseX > buttonTwo.x && mouseX < buttonTwo.x + buttonTwo.w && mouseY > buttonTwo.y && mouseY < buttonTwo.y + buttonTwo.h) {

        cursor(HAND);

    }
    else if (mouseX > buttonThree.x && mouseX < buttonThree.x + buttonThree.w && mouseY > buttonThree.y && mouseY < buttonThree.y + buttonThree.h) {
        cursor(HAND);
    }



}

function debugging() {

    push();
    fill(255);
    //text(`mX:${mouseX}`, 350, 80)
    //text(`mY:${mouseY}`, 350, 50)
    text(`Doption:${dialogueOption}`, 220, 100)
    text(`ContU?:${continu}`, 220, 120)
    text(`ConGate:${continuGate}`, 220, 140)

    text(`green:${greenOpen}`, 220, 160)
    text(`blue:${blueOpen}`, 220, 180)
    text(`black:${blackOpen}`, 220, 200)

    pop();

}