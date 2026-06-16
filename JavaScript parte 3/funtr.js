//function sum (value,value2){
//   const result= value+value2
//   return result
//}

//const result= sum(10,20)
//console.log(result + " resultado")






const cart = [10, 244, 99, 2, 20, 33,290]
let finalValue = 0

function calculetateDiscount(price, discount) {
    const result = (price * discount) / 100
    return result

}

cart.forEach(value => {
    if (value > 30) {
        const discount = calculetateDiscount(value, 10)
        finalValue = finalValue + (value - discount)
    } else {
        finalValue = finalValue
    }


});

console.log(finalValue)

