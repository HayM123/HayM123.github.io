const customName = 
document.getElementById("custom-name");
const generateBtn =
document.querySelector(".generate");
const story = 
document.querySelector(".story");

function randomValueFromArray(array) {
	const random = Math.floor(Math.random()* array.length);
	return array[random];
}

const characters = ["Willy the Goblin", "Big Daddy", "Father Christmas"];
const places = ["the soup kitchen", "Disneyland", "the Wthite House"];
const events = ["spontaneously combusted", "melted into a puddle on the sidewalk", "turned into a slug and slithered away",];

function returnRandomStoryString() {
	const randomCharacter = randomValueFromArray(characters);
	const randomPlace = randomValueFromArray(places);
	const randomEvent = randomValueFromArray(events);

