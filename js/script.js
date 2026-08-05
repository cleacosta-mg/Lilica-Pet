/* ==========================================
   LILICA PET
   script.js
========================================== */

/*==========================================
  ROLAGEM SUAVE DOS LINKS DO MENU
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            destino.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*==========================================
  HEADER AO ROLAR A PÁGINA
==========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "#ffffff";

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.10)";

    } else {

        header.style.background = "rgba(255,255,255,.95)";

        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.08)";

    }

});

/*==========================================
        CONTADORES ANIMADOS
==========================================*/

const counters = document.querySelectorAll(".contador");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let count = 0;

            const speed = target / 80;

            function updateCounter() {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    if (target === 1500) {

                        counter.innerText = "1500+";

                    }

                    else if (target === 5) {

                        counter.innerText = "★★★★★";

                    }

                    else if (target === 100) {

                        counter.innerText = "100%";

                    }

                }

            }

            updateCounter();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    observer.observe(counter);

});

/*==========================================
  BOTÃO VOLTAR AO TOPO
==========================================*/

const voltarTopo = document.querySelector(".voltar-topo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        voltarTopo.style.opacity = "1";

        voltarTopo.style.visibility = "visible";

    } else {

        voltarTopo.style.opacity = "0";

        voltarTopo.style.visibility = "hidden";

    }

});

/*==========================================
  VALIDAÇÃO DO FORMULÁRIO
==========================================*/

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const telefone = document.getElementById("telefone").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "") {

        alert("Por favor, informe seu nome.");

        return;

    }

    if (email === "") {

        alert("Por favor, informe seu e-mail.");

        return;

    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {

        alert("Digite um e-mail válido.");

        return;

    }

    if (mensagem === "") {

        alert("Escreva uma mensagem.");

        return;

    }

    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");

    formulario.reset();

});

/*==========================================
  ANIMAÇÃO AO APARECER NA TELA
==========================================*/

const elementos = document.querySelectorAll(

    ".card, .depoimento, .card-indicador"

);

const observador = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.style.opacity = "1";

                entrada.target.style.transform = "translateY(0px)";

            }

        });

    },

    {

        threshold: 0.2

    }

);

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";

    elemento.style.transform = "translateY(40px)";

    elemento.style.transition = "all .7s ease";

    observador.observe(elemento);

});

/*==========================================
  ANO AUTOMÁTICO NO RODAPÉ
==========================================*/

const ano = new Date().getFullYear();

const copyright = document.querySelector(".copyright p");

if (copyright) {

    copyright.innerHTML = `© ${ano} Lilica Pet • Todos os direitos reservados.`;

}

/*==========================================
      MENU HAMBÚRGUER
==========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("active");

    });

    // Fecha o menu ao clicar em um link
    document.querySelectorAll(".menu a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("active");

        });

    });

}