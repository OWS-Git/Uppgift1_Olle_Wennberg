
// Variabler för inputvärden
let foo 
foo = 0
let bar
bar = 0



// Funktion för att återställa värdena i inputfälten och resultatfältet.
let resetvalue
resetvalue = ""



// Funktion för att dela värdena och visa resultatet i en alert och konsolen samt i resultatfältet. Om resultatet är NaN visas en alert.
function divideValues() {
    foo = document.getElementById("foo").value
    bar = document.getElementById("bar").value
    let result = foo / bar
    console.log('divide')
    console.log("Result: " + result)
    resultField = document.getElementById("result")
    resultField.value = result
    if (isNaN(result)) {
        alert("You can't divide us!")
    }
}
// Funktion för att återställa värdena i inputfälten, resultatfältet och logga återställningen i konsolen.
function resetValues() {
    document.getElementById("foo").value = resetvalue
    document.getElementById("bar").value = resetvalue
    document.getElementById("result").value = resetvalue
    console.log('reset')
}