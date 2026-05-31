// ==========================
// QUIZ PREMIUM
// ==========================

let respostaSelecionada = null;

const botoesQuiz = document.querySelectorAll(".quiz-btn");
const resultadoQuiz = document.getElementById("resultadoQuiz");
const btnResultado = document.getElementById("verResultado");

botoesQuiz.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesQuiz.forEach(btn => {
            btn.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");

        respostaSelecionada = parseInt(
            botao.getAttribute("data-score")
        );

    });

});

btnResultado.addEventListener("click", () => {

    if (respostaSelecionada === null) {

        resultadoQuiz.innerHTML =
            "⚠️ Escolha uma opção antes de ver o resultado.";

        return;
    }

    if (respostaSelecionada >= 5) {

        resultadoQuiz.innerHTML =
            "😄 Excelente! Você demonstra um bom nível de bem-estar emocional. Continue cuidando da sua saúde mental.";

    } else if (respostaSelecionada >= 4) {

        resultadoQuiz.innerHTML =
            "🙂 Você parece estar bem. Continue valorizando momentos de descanso, lazer e autocuidado.";

    } else if (respostaSelecionada >= 3) {

        resultadoQuiz.innerHTML =
            "😐 Você pode estar enfrentando alguns desafios. Conversar com pessoas de confiança pode ajudar.";

    } else if (respostaSelecionada >= 2) {

        resultadoQuiz.innerHTML =
            "😔 Atenção. Talvez seja um bom momento para procurar apoio emocional ou profissional.";

    } else {

        resultadoQuiz.innerHTML =
            "💜 Você merece cuidado e acolhimento. Procure ajuda profissional ou serviços de apoio quando necessário.";

    }

});

// ==========================
// ANIMAÇÃO DOS CARDS
// ==========================

const elementos = document.querySelectorAll(
    ".card, .impact-card, .membro, .referencia-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("mostrar");

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {

    observer.observe(elemento);

});

// ==========================
// BOTÃO VOLTAR AO TOPO
// ==========================

const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        btnTopo.style.opacity = "1";
        btnTopo.style.visibility = "visible";

    } else {

        btnTopo.style.opacity = "0";
        btnTopo.style.visibility = "hidden";

    }

});

btnTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================
// EFEITO MENU ATIVO
// ==========================

const secoes = document.querySelectorAll("section");
const linksMenu = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let atual = "";

    secoes.forEach(secao => {

        const topo = secao.offsetTop - 200;
        const altura = secao.clientHeight;

        if (window.scrollY >= topo) {

            atual = secao.getAttribute("id");

        }

    });

    linksMenu.forEach(link => {

        link.classList.remove("ativo");

        if (
            link.getAttribute("href") === "#" + atual
        ) {
            link.classList.add("ativo");
        }

    });

});

// ==========================
// CONTADOR ANIMADO
// ==========================

const numeros = document.querySelectorAll(".contador");

numeros.forEach(numero => {

    const atualizar = () => {

        const alvo = +numero.getAttribute("data-target");
        const atual = +numero.innerText;

        const incremento = alvo / 80;

        if (atual < alvo) {

            numero.innerText =
                Math.ceil(atual + incremento);

            setTimeout(atualizar, 25);

        } else {

            numero.innerText = alvo;

        }

    };

    atualizar();

});

// ==========================
// PARALLAX SUAVE
// ==========================

window.addEventListener("scroll", () => {

    const scroll = window.pageYOffset;

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.style.backgroundPositionY =
            scroll * 0.4 + "px";

    }

});

// ==========================
// BOAS-VINDAS
// ==========================

window.addEventListener("load", () => {

    setTimeout(() => {

        console.log(
            "Mente em Equilíbrio carregado com sucesso 💜"
        );

    }, 500);

});

// ==========================
// EFEITO BRILHO NOS CARDS
// ==========================

const cards = document.querySelectorAll(
    ".card, .impact-card"
);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
            `radial-gradient(circle at ${x}px ${y}px,
            rgba(192,132,252,.25),
            rgba(255,255,255,.05))`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =
            "rgba(255,255,255,.06)";

    });

});