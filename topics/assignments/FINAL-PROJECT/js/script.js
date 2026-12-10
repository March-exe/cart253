/**
 * FINAL PROJECT, title: creaky floorboards
 * Marciano Faugno
 * 
 * This an expanded and rebuilt version of a previous class prototype. the narrative experience is mostly the same while more emphasis was put on practicing the skills learned throughout the semester
 */

// A global variable to store our data in
let sceneJson;
let song;


//counts what scene you are in, which dialogue line you are at in the scene, and whether you reached the end of the dialogue to go to the next scene
let dialogueIndex = 0
let sceneIndex = 0
let nextScene = false

//variables for showing the continue and choices buttons
let optionShow = false
let continueShow = true

//variables concerning endings and restarting the game after finding an ending
let reset = false;
let endingsDone = 0;


//variables for which colour of PJ you picked
let green = false;
let blue = false;
let black = false;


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

//underneath middle button - not in use currently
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

let timer;
let clickSound
let timerPassed = false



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

    song = await loadSound('./assets/sounds/atwt.wav');

    clickSound = await loadSound('./assets/sounds/click.wav');

    restartSound = await loadSound('./assets/sounds/restart.wav')

    cityNoise = await loadSound('./assets/sounds/citysound.mp3')
    cityNoise.start();


    //makes a 1000x500px canvas
    createCanvas(1000, 500)

    timer = setTimeout(music, 60000);


}
function music() {

    if (timerPassed == false) {

    }

}






function draw() {

    background(0, 15, 15);

    console.log(sceneJson.scenes[sceneIndex].dialogue[dialogueIndex]);

    if (reset == true) {
        push();
        textFont(DTM);
        textSize(15);

        fill(255);
        text(`endings complete: ${endingsDone}/5`, 300, 80)
        pop();

    }

    screenObjects();




    //debugging();
}

function mouseClicked() {

    //when continue is clicked, advanced dialogue index.
    //when an option is clicked, advance to the cooresponding scene


    //buttons
    //left
    if (mouseX > buttonOne.x && mouseX < buttonOne.x + buttonOne.w && mouseY > buttonOne.y && mouseY < buttonOne.y + buttonOne.h) {

        clickSound.play();
        if (nextScene == true) {
            //increases by 1 during the first scene
            if (sceneIndex == 0) {
                sceneIndex += 1

            }
            //increases by 5 and takes you to the pj scene during the second scene - if you click to get out of bed
            else if (sceneIndex == 1 && dialogueIndex == 2) {
                sceneIndex += 5
            }
            //increases by 3 and takes you to the pj scene during the second scene - if you click to get out of bed
            else if (sceneIndex == 2) {
                sceneIndex += 3
            }
            else if (sceneIndex == 4) {
                sceneIndex += 2
            }
            else if (sceneIndex == 6) {
                black = true
                sceneIndex += 3
            }
            else if (sceneIndex == 10) {
                sceneIndex += 2
            }
            else if (sceneIndex == 12) {
                sceneIndex += 1
            }
            //vice -> go inside
            else if (sceneIndex == 13) {
                sceneIndex += 2
            }


            else {
                sceneIndex++
            }

            dialogueIndex = 0
        }

    }

    //middle - continue
    if (mouseX > buttonTwo.x && mouseX < buttonTwo.x + buttonTwo.w && mouseY > buttonTwo.y && mouseY < buttonTwo.y + buttonTwo.h) {
        clickSound.play();
        if (nextScene == false) {


            if (continueShow == true) {
                dialogueIndex++
            }

            if (sceneIndex == 0) {
                cityNoise.stop();
                timerPassed = true
            }

            if (sceneIndex == 5 && dialogueIndex == 2) {

                restart()
            }
            else if (sceneIndex == 11 && dialogueIndex == 2) {

                restart()
            }
            else if (sceneIndex == 16 && dialogueIndex == 4) {

                restart()
            }
            else if (sceneIndex == 15 && dialogueIndex == 6) {

                sceneIndex += 2
                dialogueIndex = 0
            }
            else if (sceneIndex == 18 && dialogueIndex == 4) {

                restart()
            }
            else if (sceneIndex == 17 && dialogueIndex == 4) {

                restart()
            }
        }
        //this is specifically for the pajama choice, where the next scene happens immediatly after
        //this will check which choice you made, and according to that, take you to scene index 10
        else if (nextScene == true) {

            //blue pajamas
            if (sceneIndex == 6) {
                blue = true
                sceneIndex += 2;
                dialogueIndex = 0;
            }
            //continue button on green pjs
            else if (sceneIndex == 7 && dialogueIndex == 0) {
                sceneIndex += 3;
                dialogueIndex = 0;
            }
            //continue button on blue pjs
            else if (sceneIndex == 8 && dialogueIndex == 0) {
                sceneIndex += 2;
                dialogueIndex = 0;
            }
            //continue button on black pjs
            else if (sceneIndex == 9 && dialogueIndex == 0) {
                sceneIndex += 1;
                dialogueIndex = 0;
            }
            else if (sceneIndex == 15 && dialogueIndex == 5) {
                if (endingsDone == 0) {
                    sceneIndex += 3
                    dialogueIndex = 0
                }
                else if (endingsDone > 0) {
                    sceneIndex += 2
                    dialogueIndex = 0
                }
            }


        }



    }

    //right
    if (mouseX > buttonThree.x && mouseX < buttonThree.x + buttonThree.w && mouseY > buttonThree.y && mouseY < buttonThree.y + buttonThree.h) {
        clickSound.play();
        //next scene becomes true when the dialogue end has been reached, allowing you to move to the next scene
        if (nextScene == true) {


            if (sceneIndex == 0) {
                sceneIndex += 5
            }
            //trying to figure out a way to make the buttons stop working while keeping the else sceneIndex++
            else if (sceneIndex == 4) {

            }
            else if (sceneIndex == 6) {
                green = true
                sceneIndex += 1
            }
            else if (sceneIndex == 12) {
                sceneIndex -= 1
            }
            else if (sceneIndex == 14) {
                sceneIndex += 2
            }
            else {
                sceneIndex++
            }


        }

        dialogueIndex = 0
    }
}

//displays the grey boxes on screen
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

    buttonLabel();


    scene();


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

function scene() {

    textFont(DTM)
    textSize(12)
    fill(255);

    //displays the dialogue text from the json file. changes based on the dialogue index which is controlled via the click of the user, but locked based on if the dialogue tree is finished or not
    text(sceneJson.scenes[sceneIndex].dialogue[dialogueIndex], photoA.x + 5, photoA.y + 20);




    // sceneJson.scenes	- The emtire scenes array
    // sceneJson.scenes[0] - The first scene with all the elements
    // sceneJson.scenes[0].id - That scene's ID
    // sceneJson.scenes[0].dialogue	- Its dialogue array
    // sceneJson.scenes[0].dialogue[0] - Its first dialogue line
    // sceneJson.scenes[0].buttons.left - Its left button label

}

//checks for any special resquest for the button labels. if something needs to hidden or shown, the checker will handle that
function checker() {

    //checks for when you reach the end of the dialogue tree then will make the continue button false and allow for options to be shown and progression to the next scene will be made
    if (dialogueIndex == sceneJson.scenes[sceneIndex].dialogue.length - 1) {

        continueShow = false
        optionShow = true
        nextScene = true
        // pajama scene requires an additional button option that isnt continue
        if (sceneIndex == 6) {

            continueShow = true
        }
        //index 5 is the first ending. i show continue for the reset button, hide the other labels and no new scene will occur
        else if (sceneIndex == 5) {

            continueShow = true
            optionShow = false
            nextScene = false
        }
        //if its scene index 7, 8 or 9, then continueshow is true and option show is false, making continue the only option after selection a PJ colour
        else if (sceneIndex == 7 || sceneIndex == 8 || sceneIndex == 9) {

            continueShow = true
            optionShow = false

        }
        //index 11  is the Second ending. i show continue for the reset button, hide the other labels and no new scene will occur
        else if (sceneIndex == 11) {

            continueShow = true
            optionShow = false
            nextScene = false
        }
        //index 11 is the 5th ending. i show continue for the reset button, hide the other labels and no new scene will occur
        else if (sceneIndex == 11) {

            continueShow = true
            optionShow = false
            nextScene = false
        }
        //index 15 is the 5th ending. i show continue for the reset button, hide the other labels and no new scene will occur
        else if (sceneIndex == 15) {

            continueShow = true
            optionShow = false
            nextScene = true
        }
        else if (sceneIndex == 17) {

            continueShow = true
            optionShow = false
            nextScene = false
        }
        else if (sceneIndex == 18) {

            continueShow = true
            optionShow = false
            nextScene = false
        }
    }
    else {

        continueShow = true
        optionShow = false
        nextScene = false
    }
}


function buttonLabel() {

    checker();

    push();
    textFont(DTM)
    textSize(12)
    fill(255);

    //continue button
    if (continueShow == true) {

        //if its the pajama scene and you finished the dialogue, then "blue pj" will appear instead of a continue 
        if (sceneIndex == 6 && dialogueIndex == 2) {

            text(sceneJson.scenes[sceneIndex].buttons.middle, buttonTwo.x + 18, buttonTwo.y + 30)
        }
        //if its the endingOne scene and you finished the dialogue, then "restart" will appear instead of a continue 

        else if (sceneIndex == 5 && dialogueIndex == 1) {

            text(sceneJson.scenes[sceneIndex].buttons.restart, buttonTwo.x + 18, buttonTwo.y + 30)
        }
        //shows the restart button when you have reached ending 2
        else if (sceneIndex == 11 && dialogueIndex == 1) {

            text(sceneJson.scenes[sceneIndex].buttons.restart, buttonTwo.x + 18, buttonTwo.y + 30)
        }
        else if (sceneIndex == 16 && dialogueIndex == 4) {

            text(sceneJson.scenes[sceneIndex].buttons.restart, buttonTwo.x + 18, buttonTwo.y + 30)
        }
        else if (sceneIndex == 17 && dialogueIndex == 3) {

            text(sceneJson.scenes[sceneIndex].buttons.restart, buttonTwo.x + 18, buttonTwo.y + 30)
        }
        else if (sceneIndex == 18 && dialogueIndex == 3) {

            text(sceneJson.scenes[sceneIndex].buttons.restart, buttonTwo.x + 18, buttonTwo.y + 30)
        }
        //displays continue if theres no special exception ^
        else {
            text(sceneJson.scenes[sceneIndex].buttons.continue, buttonTwo.x + 18, buttonTwo.y + 30)
        }
    }

    //right button
    if (optionShow == true) {
        text(sceneJson.scenes[sceneIndex].buttons.right, buttonOne.x + 16, buttonOne.y + 25)
    }

    //left button
    if (optionShow == true) {
        text(sceneJson.scenes[sceneIndex].buttons.left, buttonThree.x + 18, buttonThree.y + 30)
    }
    pop();
}

//resets variables to the start of the game. activates a variables that shows you the ending completed
function restart() {

    restartSound.play();

    reset = true;
    endingsDone += 1;
    sceneIndex = 0;
    dialogueIndex = 0;
    nextScene = false;
    optionShow = false;



    // draw();

}


//specfic variables get shown on screen to help with fixing problems
function debugging() {

    push();
    fill(255);
    text(`dialogue index: ${dialogueIndex}`, 160, 110)
    text(`scene index: ${sceneIndex}`, 160, 130)
    text(`next scene: ${nextScene}`, 160, 150)

    text(`# of D lines: ${sceneJson.scenes[sceneIndex].dialogue.length}`, 160, 170)

    text(`show continue: ${continueShow}`, 160, 190)
    text(`show options: ${optionShow}`, 160, 210)

    text(`blue:${blue}`, 800, 180)
    text(`black:${black}`, 800, 200)
    text(`green:${green}`, 800, 220)
    text(`woken up:${timerPassed}`, 800, 240)
    pop();


}
