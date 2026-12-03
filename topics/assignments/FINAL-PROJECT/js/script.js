/**
 * FINAL PROJECT, title: creaky floorboards
 * Marciano Faugno
 * 
 * This an expanded and rebuilt version of a previous class prototype. the narrative experience is mostly the same while more emphasis was put on practicing the skills learned throughout the semester
 */

// A global variable to store our data in
let sceneJson;

let sceneID;
let dialogueIndex = 0

//photo area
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
    sceneJson = await loadJSON("assets/data/Scenes.json")
    // The await means the program will wait here until the file is loaded
}

async function setup() {
    // Wait for preload to finish before continuing
    await preload();

    //waits for font to load
    DTM = await loadFont('./assets/fonts/DTM-Mono.otf');

    //makes a 1000x500px canvas
    createCanvas(1000, 500)
}

function draw() {

    background(0);

    screenObjects();



    // debugging(); leave this commented the things its checking for dont exist 
}

function test() {

    textFont(DTM)
    //Get the description in a variable by following the correct path through the tarot object
    let description = sceneJson.scenes[0].one;

    // Display the meaning
    push();

    textSize(12)
    fill(255);
    text(description, photoA.x + 5, photoA.y + 50);
    pop();


}


function screenObjects() {

    push();
    fill(photoA.fill.r, photoA.fill.g, photoA.fill.b)
    rect(photoA.x, photoA.y, photoA.w, photoA.h);
    pop();



    makeButton(buttonOne);
    makeButton(buttonTwo);
    makeButton(buttonThree);
    //makeButton(buttonFour);
    onHover(buttonOne, buttonTwo, buttonThree);


    test()

    //  ifHandler();

}


//takes in a button object with position and size then creates a rectangle
function makeButton(button) {

    push();
    fill(50);
    rect(button.x, button.y, button.w, button.h)
    pop();


}
//takes in all the buttons on screen and changes the cursor when you are ontop of the button
function onHover(button, buttonTwo, buttonThree) {



    if (mouseX > button.x && mouseX < button.x + button.w && mouseY > button.y && mouseY < button.y + button.h) {

        cursor(HAND);

    }
    else if (mouseX > buttonTwo.x && mouseX < buttonTwo.x + buttonTwo.w && mouseY > buttonTwo.y && mouseY < buttonTwo.y + buttonTwo.h) {

        cursor(HAND);

    }
    else if (mouseX > buttonThree.x && mouseX < buttonThree.x + buttonThree.w && mouseY > buttonThree.y && mouseY < buttonThree.y + buttonThree.h) {
        cursor(HAND);
    }
    else {
        cursor(ARROW);

    }



}

function scene(ID) {
    push();

    textFont(DTM);
    textSize(15);






}

//specfic variables get shown on screen to help with fixing problems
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