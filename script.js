const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// Lógica do botão
document.getElementById('btn-revelar').addEventListener('click', function() {
    this.style.display = 'none';
    document.getElementById('mensagem-secreta').style.display = 'block';
});

function abrirModal(titulo, texto) {
    document.getElementById('modal-titulo').innerText = titulo;
    document.getElementById('modal-texto').innerText = texto;
    document.getElementById('modal').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

document.getElementById('btn-revelar').addEventListener('click', function() {
    this.style.display = 'none'; // Esconde o botão
    const carta = document.getElementById('conteudo-carta');
    carta.style.display = 'block';
    // Pequeno delay para garantir a animação fade-in
    setTimeout(() => {
        carta.classList.add('show');
    }, 100);
});

// Configuração da data do próximo encontro (Ano, Mês-1, Dia, Hora, Min)
const dataEncontro = new Date("2026-12-13T00:00:00").getTime();

function atualizarContador() {
    const agora = new Date().getTime();
    const diferenca = dataEncontro - agora;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const min = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const seg = Math.floor((diferenca % (1000 * 60)) / 1000);

    document.getElementById("contador").innerHTML = `${dias}d ${horas}h ${min}m ${seg}s`;
}

// Atualiza a cada segundo
setInterval(atualizarContador, 1000);

// Lógica do botão secreto
function revelarSegredo() {
    document.getElementById('segredo').style.display = 'block';
}

function atualizarRelogios() {
    const agora = new Date();
    
    // Hora Brasil (configurada pelo fuso local ou ajuste manual)
    document.getElementById('relogio-br').innerText = agora.toLocaleTimeString('pt-BR');
    
    // Hora Perth (UTC+8)
    const opcoesPerth = { timeZone: 'Australia/Perth', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById('relogio-perth').innerText = agora.toLocaleTimeString('pt-BR', opcoesPerth);
}

// Atualiza a cada segundo
setInterval(atualizarRelogios, 1000);
atualizarRelogios(); // Chama na inicialização
    
function iniciarExperiencia() {
    const video = document.getElementById("meuVideo");
    const btn = document.getElementById("btn-play");

    // Tira o mudo, dá play e esconde o botão
    video.muted = false;
    video.play();
    btn.style.display = "none";
}

window.addEventListener('scroll', function() {
    const indicators = document.querySelectorAll('.scroll-indicator');
    indicators.forEach(ind => {
        // Se o usuário rolou mais de 100px, o indicador desaparece
        if (window.scrollY > 100) {
            ind.style.opacity = '0';
        } else {
            ind.style.opacity = '0.7';
        }
    });
});

window.addEventListener('scroll', function() {
    const indicador = document.getElementById('indicador-scroll');
    
    // Se o usuário rolou mais que 50px, a seta desaparece
    if (window.scrollY > 50) {
        if (indicador) {
            indicador.style.opacity = '0';
            indicador.style.transition = 'opacity 0.5s';
        }
    } else {
        if (indicador) {
            indicador.style.opacity = '0.7';
        }
    }
});
