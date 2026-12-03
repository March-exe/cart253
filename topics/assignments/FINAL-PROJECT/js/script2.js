/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

// A global variable to store our data in
let scenes;

async function preload() {
    // Used in preload, loadJSON will just return the data into our variable
    scenes = await loadJSON("assets/data/dialogue.json")
    // The await means the program will wait here until the file is loaded
}

async function setup() {
    // Wait for preload to finish before continuing
    await preload();
}

function draw() {

}