const botao = document.getElementById('searchBtn')
const local = document.getElementById('placeInput')
const lista = document.getElementById('results')

async function buscarTempo() {
    const cidade = local.value
    const apiToken = "f4f7b88191824874c5d25a84f432d890"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiToken}&units=metric&lang=pt_br`

    const resposta = await fetch(url)

    const resposta_json = await resposta.json()

    console.log(resposta_json)


}