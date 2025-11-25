# Idea
Crear una versión del juego impostor.

# Pantallas
- Descripción del juego (opcional)
- Nuevo Juego
- Cantidad de jugadores
- Ver palabra/Impostor

## Descripción
Como esta sección es opcional, por ahora no la describo en profundidad

## Nuevo Juego / Cantidad de jugadores
Permite elegir la cantidad de jugadores, mediante un input (probablemente de tipo number)
Tiene un botón con el texto 'Nueva Palabra'. Al hacer click, pasa a la pantalla 'Ver palabra/Impostor'

## Ver Palabra/Impostor
Por cada jugadores, muestra un texto durante 5 segundos. Supongamos que hay 6 jugadores. A 5 de los jugadores, le mostrará la palabra que tienen que describir. Al sexto (no necesariamente el último), le muestra la palabra impostor.


# Funciones
* newWord() {
    Al hacer click en el botón 'Nueva Palabra': 
        Elige la palabra con la cual jugar, mediante choseWord().
        Elige un índice mediante choseIndex()
        Crea la lista mediante makeList
}

* choseWord(){
    Elige la palabra con la cual jugar de una lista de palabras (en otro archivo)
}

* choseIndex(){
    Elige un número al azar entre 0 y la cantidad de jugadores para elegir en qué lugar estará la palabra Impostor dentro de la lista
}

* makeList{
    Crea una lista de longitud igual a la cantidad de jugadores. En el índice obtenido en choseIndex, inserta la palabra 'Impostor'. En el resto la palabra obtenida en choseWord
}

* showWord(){
    En la pantalla 'Ver palabra/Impostor', al hacer cick en 'Ver Palabra', muestra la palabra o 'Impostor' durante 5 segundos. Después, la vuelve a ocultar.
}

* newGame(){
    Resetea todo o vuelve a correr la función newWord (después lo decido).
}

## Intento de usar Ver Palabra en vez de lista
Creo una variable (turn) inicializada en 0, que sirve como índice del jugador que hizo click en 'Ver Palabra';
Al hacer click en 'Ver Palabra':
    - Si turn es igual choseIndex:
        - Muestro 'Impostor'
    - Caso contrario:
        - Muestro la palabra
    
    En cualquier caso, sumo 1 a la variable turn

# Tutorial para borde dinámico
