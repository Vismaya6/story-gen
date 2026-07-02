const customName = document.getElementById("customName");
const randomize = document.querySelector(".randomize");
const story = document.querySelector(".story");

const storyText = "It was 94 Fahrenheit outside, so :insertx: went for a walk. When they reached :inserty:, they were surprised to see :insertz:. Bob smiled because it was the funniest thing ever.";

const insertX = [
    "Willy the Goblin",
    "Big Daddy",
    "Father Christmas"
];

const insertY = [
    "the soup kitchen",
    "Disneyland",
    "the White House"
];

const insertZ = [
    "spontaneously combust",
    "melt into a puddle on the sidewalk",
    "turn into a giant hamster"
];

function randomValue(array){
    return array[Math.floor(Math.random()*array.length)];
}

randomize.addEventListener("click", ()=>{

    let newStory = storyText;

    const xItem = randomValue(insertX);
    const yItem = randomValue(insertY);
    const zItem = randomValue(insertZ);

    newStory = newStory.replace(":insertx:", xItem);
    newStory = newStory.replace(":inserty:", yItem);
    newStory = newStory.replace(":insertz:", zItem);

    if(customName.value !== ""){
        newStory = newStory.replace("Bob", customName.value);
    }

    if(document.getElementById("uk").checked){

        const weight = Math.round(300/14) + " stone";
        const temperature = Math.round((94-32)*5/9) + " centigrade";

        newStory = newStory.replace("94 Fahrenheit", temperature);
        newStory = newStory.replace("300 pounds", weight);
    }

    story.textContent = newStory;
    story.style.display = "block";
});