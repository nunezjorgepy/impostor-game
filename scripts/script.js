import wordList from "../utils/word-list.js";

const playersElement = document.getElementById('players')

let players = 0

playersElement.addEventListener(
    'change',
    () => {
        players = playersElement.value
    }
)
