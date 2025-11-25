import wordList from "../utils/word-list.js";

/* Elementos HTML */
const playersElement = document.getElementById('players')
const newWord = document.getElementById('new-word')
const showWordBtn = document.getElementById('btn-show-word')
const outerWordContainer = document.getElementById('outer-word-container')
const wordToPlayWith = document.getElementById('word-to-play-with')

/* Variables */
let players = 0
let word = ''
let index = 0
let turn = 0


/* EventListeners */
playersElement.addEventListener(
    'change',
    () => {
        /* En realida, tendría que validar que sea un número, pero lo dejo para después */
        players = Number(playersElement.value)
        choseIndex()
    }
)

newWord.addEventListener(
    'click',
    () => {
        word = choseWord()
        index = choseIndex()
        turn = 0
    }
)

showWordBtn.addEventListener(
    'click',
    () => {
        showWord()
    }
)


/* Funciones */
function choseWord(){
    const randomNumber = Math.floor(Math.random() * wordList.length)
    return wordList[randomNumber]
}

function choseIndex() {
    const randomIndex = Math.floor(Math.random() * players)
    return randomIndex
}

function showWord() {
    if (turn === players) return

    if (turn === index) {
        wordToPlayWith.textContent = 'IMPOSTOR'
    } else {
        wordToPlayWith.textContent = word
    }

    setTimeout(
        () => {
            wordToPlayWith.textContent = ''
        }, 3000
    )

    addAndRemoveAnimation()

    turn++
}

function addAndRemoveAnimation() {
    outerWordContainer.classList.add('border-animation')
    setTimeout(
        () => {
            outerWordContainer.classList.remove('border-animation')
        },
        3000
    )
}