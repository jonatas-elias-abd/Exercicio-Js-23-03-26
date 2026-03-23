// MANIPULAÇÃO DE DOM
// DOM -> Document Object Model
// É uma interface que permite acessar e manipular o conteúdo de uma página HTML

// PRINCIPAIS MÉTODOS DE SELEÇÃO no DOM
// getElementById()
// querySelector()
// querySelectorAll()

// getElementById()
// Retorna o elemento com o id especificado
// Exemplo: document.getElementById("titulo")
// document.getElementById("titulo").innerHTML = "Título alterado";
let titulo = document.getElementById("titulo");
let valor = document.getElementById("titulo");

console.log(valor);
console.log(titulo);




// querySelector()
// Retorna o primeiro elemento com o seletor especificado
// Exemplo: document.querySelector("#titulo")
// document.querySelector("#titulo").innerHTML = "Título alterado";
const titulo2    = document.querySelector("#titulo2");   // chamando ID com #                -> #nome_do_ID      (é o mesmo que usar o getElementById) 
const paragrafo  = document.querySelector(".paragrafo"); // chamando classe com .            -> .nome_da_classe  (é o mesmo que usar o getElementsByClassName) 
const h2         = document.querySelector("h2");         // chamando tag com o nome da tag   -> h2               (é o mesmo que usar o getElementsByTagName) 

console.log(titulo2);
console.log(paragrafo);
console.log(h2);




// querySelectorAll()
// Retorna uma coleção de elementos com o seletor especificado
// É como se fosse um array, mas não é um array
// Exemplo: document.querySelectorAll(".titulo")
// document.querySelectorAll(".titulo")[0].innerHTML = "Título alterado";
const textos = document.querySelectorAll(".texto");
console.log(textos);    

// Percorrendo a Lista
textos.forEach(texto => {
    console.log(texto.innerText);
});


// Alterando textos
const itens = document.querySelectorAll(".texto");

// Trocamos o texto que está dentro da tag 
itens.forEach(item => {
    item.innerText = "Texto alterado";
});

// Trocamos o texto que está dentro da tag e adicionamos uma tag <h2>
itens.forEach(item => {
    item.innerHTML = "<h2>Item</h2>";
});

// Trocando a cor
itens.forEach(item => {
    item.style.color = "#0000FF";
});




// Eventos com JS
// Oq são Eventos?
// Ações do Usuário
// Ex: Clique, Teclado, Mouse, etc

const botao = document.getElementById("btn");

botao.addEventListener("click", () => {
    alert("Você Clicou");
});


// Evento de Digitação (input / keyup)

// evento input -> dispara sempre que digita em tempo real
const campo = document.getElementById("campo");
const resultado = document.getElementById("resultado");

campo.addEventListener("input", () => {
    resultado.innerText = campo.value;  // resultado recebe o valor digitado em tempo real
});



// evento keyup -> dispara quando solta a tecla
campo.addEventListener("keyup", () => {
    resultado.innerText = campo.value;  // resultado recebe o valor digitado em tempo real
    console.log("Tecla Precionada");
});


// evento de mouse 
const Elemento = document.getElementById("TrocaCor");

Elemento.addEventListener("mouseover", () => {
    Elemento.style.backgroundColor = "#FF0000";
});

Elemento.addEventListener("mouseout", () => {
    Elemento.style.backgroundColor = "";
});

// Acompanhar movimento do mouse na página
document.addEventListener("mousemove", (evento) => {
    console.log("Posição X: " + evento.clientX + " | Posição Y: " + evento.clientY);
});


const form = document.querySelector("form");

form.addEventListener("submit", (evento) => {
    evento.preventDefault();                                                // impede o comportamento padrão do formulário (recarregar a página)
    const nome = document.getElementById("nome").value;                     // pega o valor do input
    console.log(`Olá ${nome}, seu formulário foi enviado com sucesso!`);    // exibe o valor do input no console
});


// criando elementos na página
const novoElemento = document.createElement("p");   // cria um elemento p
novoElemento.innerText = "Texto criado com JS";     // cria o texto dentro do elemento

const form2 = document.getElementById("form");   // seleciona o form
form.appendChild(novoElemento);                 // adiciona o elemento no final do form


// Removendo elementos
const botao3 = document.createElement("button");   // cria um botão
botao3.innerText = "Excluir Elemento";           
form.appendChild(botao3);                        // adiciona o botão no final do form
// remover a funcao de recarregar a pagina


botao3.addEventListener("click", (e) => {
    e.preventDefault();
    novoElemento.remove();                      // remove o elemento
});




// adicionando elementos em uma lista a partir de um input
const input = document.getElementById("input");
const botao4 = document.getElementById("btn3");
const lista = document.getElementById("lista");

botao4.addEventListener("click", () => {
    const valor = input.value;

    const li = document.createElement("li");
    li.innerText = valor;

    lista.appendChild(li);

    input.value = "";
});




let contador = 0;
const botao5 = document.getElementById("btn4");
const resultado2 = document.getElementById("resultado2");

botao5.addEventListener("click", () => {
    contador++;
    resultado2.innerText = contador;
});