/* 
CLASSES = sempre com letra maiucula
const person ={
    name:'gabriel',
    age: 21,
    talk : function(){
        console.log(`Hello, my name is ${this.name}`)
    }
}


*/

class Person{
    constructor(name,age){
console.log(`Hello,I , m ${name}`)

this.name=name
this.age=age
    }


talk(){
    console.log(`Hello, my name is ${this.name} and I, m ${this.age}`)
}

}

const newPerson = new Person("Gabriel",21)

newPerson.talk()

