const corvertBUTTno = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")


function convertValeus() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValeuToConvert = document.querySelector(".currency-valeu-to-convert")//valor em real
    const currencyValeuToConverted = document.querySelector(".currency-value")//outras moedas


    const dolarToday = 5.06
    const euroToday = 5.44
    const libraToday=6.35
    const bitcoinToday= 352.115





    if (currencySelect.value == "dolar") {
        currencyValeuToConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)

    }

    if (currencySelect.value == "euro") {
        currencyValeuToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

if(currencySelect.value=="libra"){
    currencyValeuToConverted.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
}).format(inputCurrencyValue/libraToday)

}

if(currencySelect.value=="bitcoin"){
    currencyValeuToConverted.innerHTML = new Intl.NumberFormat("de-De",{
        style:"currency",
        currency:"XBT"
    }).format(inputCurrencyValue/bitcoinToday)
}


    currencyValeuToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)


}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currency = document.querySelector(".currency-img")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar americano"
        currency.src = './assestes/brasil.jpeg'

    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currency.src = './assestes/transferir.jpeg'
    }

    if(currencySelect.value == "libra"){
        currencyName.innerHTML = "Libra"
        currency.src ='./assestes/transferir.jpeg'
    }
if(currencySelect.value=="bitcoin"){
    currencyName.innerHTML ="Bitcoin"
    currency.src = './assestes/transferir.png'
}

    convertValeus()
}

currencySelect.addEventListener("change", changeCurrency)

corvertBUTTno.addEventListener("click", convertValeus)