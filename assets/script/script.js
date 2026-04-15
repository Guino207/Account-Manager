const btnLogin = document.getElementById("btnLogin");
const btnCadastro = document.getElementById("btnCadastro");
const indicador = document.getElementById("indicador");


const frame = document.getElementById("frame");

btnLogin.onclick = () => {
    indicador.style.left = "0";
    btnCadastro.classList.add("active");

    btnCadastro.classList.remove("active");
    frame.src = "Login.html";
}

btnCadastro.onclick = () => {
    indicador.style.left = "50%";

    btnCadastro.classList.add("active");
    btnLogin.classList.remove("active");
    frame.src = "Cadastro.html";
}