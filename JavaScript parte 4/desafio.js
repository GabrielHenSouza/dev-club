

const compaines =[
    {name:"samgung",marktvalue:50,ceo:"davi",foundedOn:1990},
    {name:"coca-cola", marktvalue:70, ceo:"gabriel",foundedOn:2004},
    {name:"bata-pif-pat",marktvalue:58,ceo:"rafael", foundedOn:1989}
]

const filt= compaines.filter(compaines =>{
    if (compaines<1990) return true
    else return false
})

console.log(compaines)