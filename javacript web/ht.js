/*

document -> HTML

getElementbyID ->  tras um Elemento pelo Id
getElementbyClassName -> tras todos elementos com essa classe
getElementbyTagName -> tras todos elementos com essa tag
getElementbyName -> tras todos elementos com essa tag

queryselector -> tras  um elemento, o primeiro que encontrar
queryselector -> tras todos os elementos  que encontrar

*/

const id=  document.getElementById("main-input")
console.log(id)

 const elemest=   document.getElementsByClassName("gabriel.24")
 console.log(elemest)

 const nam= document.getElementsByTagName ("p")
 console.log(nam)

 const na= document.getElementsByName ("")
 console.log(na)

 const col= document.querySelector ("")

 console.log(col)

 const al =document.querySelectorAll("")

 console.log(al)