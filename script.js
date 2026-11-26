const BtnGato = document.querySelector("button");
const ImgGato = document.querySelector("img");


async function BuscarGato(){
    try{
        
        const resp = await fetch("https://api.thecatapi.com/v1/images/search");

        const dados = await resp.json();
        
        ImgGato.src = dados[0].url

    } catch (MsgErro){
        alert("Erro ao carregar gato!");
        console.error(erro)
    }
}

BtnGato.addEventListener("click", BuscarGato);