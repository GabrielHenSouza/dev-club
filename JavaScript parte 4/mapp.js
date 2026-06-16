

const list = [
    { name: "gabriel", vip: true },
    { name: "maria", vip: false },
    { name: "joao", vip: true },
    { name: "bruno", vip: true },
    { name: "carla", vip: false },
    { name: "ana", vip: true },
    { name: "julio", vip: false }

]

const newList=list.map(user =>{
    const newUser={
        name: user.name,
        braceletColor: user.vip ? "black" :"green"
   }
    return newUser
})

console.log(newList)


const piquinique =[
    {name:"maça",piq:true},
    {name:"pao", piq:true},
    {name:"balde" ,piq: false},
    {name:"lota ", piq: false},
    {name:"Bolo" , piq:true}

]

const truPiquinique= piquinique.map(pique =>{
    const trueb={
        name:pique.name,
        lazer: pique.piq ? "e piquinique" :"não e piquinique"
    }
    return trueb
})


console.log(truPiquinique)





let notaDosAlunos =[
    {name:"gabriel", nota: 7},
    {name:"marcos", nota:2},
    {name:"rafael", nota:8},
    {name:"davi", nota:5}
]

const newStudes= notaDosAlunos.map(alunos=>{
    return{
        name:alunos.name,
        prometed: alunos.nota >=5 ? "aprovados": "reprovados"
    }
})

console.log(newStudes)
