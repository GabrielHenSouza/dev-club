const valor =[44,78,89,90,6,7]

const valorNovo = valor.map(intem =>{
    return intem /2
})


console.log(valorNovo)


const list =[
    {name:"abacate",valor:8, validade:2024},
    {name:"uva",valor:10,validade:2025}
] 

const lisNovas = list.reduce((acumulador,val)=>{
    return acumulador + val.valor

},0)

console.log(lisNovas)


const notas =[
    {name:"davi" ,nota:10},
    {name:"gabriel", nota:4}
]

const notasNovas = notas.map(alunos =>{
    return {
        name:alunos.name,
        prometd : alunos.nota>5 ? "aprovados" : "reprovados"
    }
})

console.log(notasNovas)