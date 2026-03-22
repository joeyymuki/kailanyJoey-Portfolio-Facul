
//validar os campos do formulário
const form = document.getElementById("formContato")
form.addEventListener("submit", function(event){

event.preventDefault()

let nome = document.getElementById("nome").value
let email = document.getElementById("email").value
let mensagem = document.getElementById("mensagem").value

if(nome === "" || email === "" || mensagem === ""){
    alert("Preencha todos os campos!")
    return
    }

let emailValido = /\S+@\S+\.\S+/
    if(!emailValido.test(email)){
    alert("Digite um email válido!")
    return
    }

alert("Mensagem enviada com sucesso!")

form.reset()
})


// Mudar o tema do site (começa no modo escuro) 
const botao = document.getElementById("tema")
const body = document.body
body.classList.add("dark")

botao.addEventListener("click", () => {

    if(body.classList.contains("dark")){
        body.classList.remove("dark")
        body.classList.add("light")} 

    else {
        body.classList.remove("light")
        body.classList.add("dark")}

    })