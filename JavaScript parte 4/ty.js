

//const list =[1,2,3,4,5,6,7]

//const sum =list.reduce((acumulador,valorAtual)=>{
    //console.log(acumulador+'acc')
    //console.log(valorAtual+'valorAtual')

    //return acumulador + valorAtual

//},0)

//console.log(sum)



const  compras =[
    {name:'laraja',marktvalue:5,ceo:'gabriel', validade:2024},
    {name:"macarrao",marktvalue:4, ceo:"davi", validade:2024},
    {name:"dorito",marktvalue:17, ceo:"rafael", validade:2025},
    {name:"cerveja",marktvalue:70, ceo:'danilo',validade: 2025},
    {name:"carne", marktvalue:120, ceo:"sergio", validade:2025}
]

const marktvalue= compras.reduce((acumuladorr,valortt)=>{
   return  acumuladorr * valortt.marktvalue
},0)

console.log(marktvalue)
console.log(compras)


const cart =[
    {name:"Abobora",priceperKG:5,kg:1},
    {name:"carne",priceperKG:345,kg:9}
]


const finalValue= cart.reduce((acc,value)=>{
    const abc= value.priceperKG * value.kg
    return acc+abc
},0)

console.log(finalValue)