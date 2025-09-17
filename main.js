
var arrayNomes = nomes;
var arrayNum = numeros;

let pn = document.querySelector('#nomes');
let pt = document.querySelector('#tamanho');
let add = document.querySelector('#adicionar');
let rp = document.querySelector('#rest-spread');

pt.innerHTML = arrayNomes.length

exibirArray(arrayNomes);
exibirRP(arrayNum[0], arrayNum[1], arrayNum[2], arrayNum[3], arrayNum[4], arrayNum[5]);

function exibirArray(array) {
    pn.innerHTML = '';
    for (i in array) {
        pn.innerHTML += array[i] + '<br>';
    }
}

function validarInput() {
    if (add.value != '' && add.value != null) {
        return true;
    } else {
        return false;
    }
}

function adicionarValorFinal() {
    if (validarInput()) {
        arrayNomes.push(add.value);
        exibirArray(arrayNomes);
    }
}

function adicionarValorInicio() {
    if (validarInput()) {
        arrayNomes.unshift(add.value);
        exibirArray(arrayNomes);
    }
}

function removerPrimeiro() {
    arrayNomes.shift();
    exibirArray(arrayNomes);
}

function removerUltimo() {
    arrayNomes.pop();
    exibirArray(arrayNomes);
}

function ordenar() {
    arrayNomes.sort();
    exibirArray(arrayNomes);
}
function ordenarInverso() {
    arrayNomes.reverse();
    exibirArray(arrayNomes);
}

function exibirRP(num1, num2,...outros) {
    rp.innerHTML = '';
    rp.innerHTML += `num 1: ${num1}` + '<br>'
    rp.innerHTML += `num 2: ${num2}` + '<br>'
    rp.innerHTML += `outros: ${outros}`
}

function funcaoprincipal(callback) {
    alert('Função principal, após fechar, abrirá outro alert da função callback');
    callback('Lucas');
}