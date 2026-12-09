// console.log() escreve uma mensagem na consola (F12)
function mostrarLog() {
    console.log("Encontraste a mensagem secreta! 🕵️");
}

// alert() mostra uma janela com uma mensagem e o botão OK
function mostrarAlert() {
    alert("Alerta! Estás a aprender JavaScript!");
}

// confirm() mostra uma janela com OK e Cancelar
// Devolve true se carregares em OK e false se carregares em Cancelar
function mostrarConfirm() {
    let resposta = confirm("Estás a gostar da apresentação?");
    console.log("Resposta:", resposta);

    // O ? escolhe a primeira mensagem se a resposta for true (OK)
    // e a segunda se for false (Cancelar)
    alert(resposta ? "Boa! Obrigado!" : "Fica até ao fim, vais mudar de ideias!");
}

// Programa: envia mensagens para a consola e pede confirmação antes de avançar
function iniciar() {
    console.log("A iniciar o programa...");

    let continuar = confirm("Queres continuar?");

    if (continuar) {
        console.log("O utilizador carregou em OK.");
        alert("Programa concluído!");
    } else {
        console.log("O utilizador carregou em Cancelar.");
        alert("Programa cancelado.");
    }
}
