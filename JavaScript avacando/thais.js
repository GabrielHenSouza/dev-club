
//const name ='gabriel' //Escopo Global

//function myName  ()  {
   // const myName ='gabriel' // Escopo local 
//}


//global.console.log("ola gabriel futuro DEV")

//console.log(this=== module.exports)

const person = {
    name:'gabriel',
    age:21,
    talk: function(){
        console.log(this.name)
        
        console.log(this.age)
    }
}

function myFuncion (){
    console.log(this)
}
 
myFuncion()
//person.talk()
