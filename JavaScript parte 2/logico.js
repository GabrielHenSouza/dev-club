/*
operadores logicos

&& -> E -> pessoa EXIgente
true && true= true
true && false = false
false && false = false 

|| -> tanto faz
true ||true = true
true ||false = true
false || false =false

-> negação 
! true =false
false = true


 */


const digitarASenha = true
const digitarOtoken =true
const numeroDaConta= false


if(digitarASenha||digitarOtoken||numeroDaConta){
    console.log("logado com sucesso")
}else{
    console.log("Autenticacao falhou ")
}

if(digitarASenha&&digitarOtoken&&numeroDaConta){
    console.log("logado com sucesso")
}else{
    console.log("Autenticaçao falhou!")
}

if(!(digitarASenha&&digitarOtoken&&numeroDaConta)){
    console.log("logado com sucesso")
}else{
    console.log("Autenticaçao falhou!")
}