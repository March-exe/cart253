/**
 * Fortune 8 ball
 * Marciano Faugno
 * 
 * Fortune 8 ball is a project that makes the imfamous fortune telling 8 ball digital.
 * when you click the screen, the ball will give you one of 20 answers avalible to decide your fortune
 * good luck!
 */
-
    "use strict";

/**
 * setup function is only to create the canvas, but i also create an array with all the avalible answers in it
 * and i create two variables to handle if the mouse has been clicked, and what answer is generated/displayed
*/

const amount = ["sketch", "comic strip", "full-page", "full spread", "6 frame animation"]
const focusS = ["landscape", "still-life", "chracter", "building", "action"]
const world = ["Science Fiction", "dark fantasy", "present day", "apocolyptic", "utopic"]
const colour = ["B & W", "Monochrome", "Complementary", "Analogus", "Split-complementary"]
const device = ["allegory", "satire", "paradox", "tragic-flaw", "|EMPTY|"]
const modifier = ["Draw it Twice", "Have it critiqued", "Cross-hatched", "horribly drawn", "|EMPTY|"]

let amountText = undefined
let focusStext = undefined
let worldText = undefined
let colourText = undefined
let deviceText = undefined
let modifierText = undefined

const arrays = [amount, focusS, world, colour, device, modifier]

let press = false
let answer = []
function setup() {
    createCanvas(600, 600)

    amountText = amount[random(0, 5)]
    focusStext = random(0, 5);
    worldText = random(0, 5);
    colourText = random(0, 5);
    deviceText = random(0, 5);
    emodifierText = random(0, 5);

}


/**
 * my draw builds the 8 ball and displays a random string based on the index of the array
 * it also checks for press being true to display the answer given
*/



function draw() {
    background(100, 0, 30)


    text(`${amountText}`, 200, 200)
    //create8ball();
    displayText();

    debugging();

    if (press == false) {

        push();
        fill(255);
        textSize(30);
        textAlign(CENTER, CENTER)
        text('8', 250, 250, 100, 100);
        pop();
    }
    if (press == true) {

        generateAnswer();
        //displayAnswer(amount, focusS, world, colour, device, modifier);

    }
}

//display instructional text for the user to play the ball
function displayText() {

    push();
    fill(0);
    textSize(25);
    textAlign(CENTER, CENTER);
    text("Click to generate answer\nClick twice to regenerate", 300, 100);
    pop();

}


//simply changes a variables based on if the player clicked or not. when the player reclicks it changes press to false and resets the answer for another question
function mouseClicked() {

    if (press == false) {

        press = true
    }
    else if (press == true) {

        press = false
        answer = undefined
    }
}

function create8ball() {
    //black ball
    push();
    noStroke();
    fill(0)
    ellipse(300, 300, 300)
    pop();

    //answer section
    push();
    noStroke();
    fill(100, 0, 100)
    triangle(300, 200, 200, 350, 400, 350)
    pop();
    //shine on the ball
    push();
    noStroke();
    fill(255)
    ellipse(240, 200, 40)
    ellipse(210, 230, 20)
    pop();


}

function generateAnswer() {

    // if (answer > 5) {


    //     // arrays[array][index] -- arrays[1][3] = portrait
    //     //arrays[0] = sketch, comic, page, spread, animation
    //     //arrays[arrays]

    //     for (let array of arrays) {
    //         const ran = floor(random(0, 4))

    //         let category = array[ran]

    //         answer.push(category)

    //         text(`hi: ${category}`, 200, 200)

    //     }

    // }




    return answer;
}




function displayAnswer(answer) {

    push();
    fill(255);
    textSize(15);
    textAlign(CENTER, CENTER)
    text(answer, 250, 250, 100, 100);
    pop();
}

function debugging() {

    text(`answer array: ${answer}`, 100, 150)
    text(` arrays: ${arrays[5]}`, 100, 40)
}
