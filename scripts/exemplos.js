//---------------------- exemplo 1 ----------------------//
function exercicio1() {
    alert("OIE")
}
// getElement
const batata = document.getElementById("exercicio1")
// addEventlistner
batata.addEventListener('click', () => { exercicio1() })