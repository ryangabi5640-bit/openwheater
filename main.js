const key = "192516866f0cbdd49daca3de023bfd91"


function pesquisarCidade(){
    let cidade = document.getElementById("cidade").value
    console.log(cidade);
    dadosAPI(cidade)
}

async function dadosAPI(cidade) {
    let dados = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&units=metric&lang=pt_br`)
    .then(response => response.json())
    console.log(dados); 
    trocarDados(dados)
}

function trocarDados(dados){
    document.getElementById("nomeCidade").innerHTML = "Tempo em:" + dados.name
    document.getElementById("Temp").innerHTML = Math.floor(dados.main.temp) + "°C"
    document.getElementById("Umi").innerHTML = "Umidade Relativa do ar:" + dados.main.humidity + "%"
    document.getElementById("img-icon").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`

}