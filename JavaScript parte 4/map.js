const number = [1, 2, 3, 4, 5, 6, 7]

const double = number.map((item, index, arrayOriginal) => {
    console.log(item + '-> item')
    console.log(index + '-> index')
    console.log(arrayOriginal + ' arrayOriginal')
   return item * 2
})

console.log(double)
const abacate =[12,4,8,10,12,14,4]

const doublee=abacate.map((item)=> item *2)

console.log(doublee)
