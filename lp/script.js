function enviar(){
    const nome= document.getElementById("nome").value
    const assunto = document.getElementById("assunto").value
    const mensagem = `Gostaria de entrar em contato! \n\nNome: ${nome} \nAssunto: ${assunto}`
    console.log(mensagem)
    const msg = encodeURIComponent(mensagem)
    window.open(`https://wa.me/5542988704065?text=${msg}`)
}