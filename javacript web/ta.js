/*
Alterando e Acessando textos

textContent -> pega todo o conteudo
innerText -> pega Apenas  o texto
innerHTML -> permite adicionar  hTML em texto


*/

const element = document.querySelector(".paragraph-js")

console.log(element.textContent)//so HTML
console.log(element.innerText)// leva em conta  o css
console.log(element.innerHTML)// tras tudo -> permite adicionar html 