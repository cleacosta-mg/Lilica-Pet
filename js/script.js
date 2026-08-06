// ======================================================
// MENU HAMBÚRGUER
// ======================================================

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if(menuToggle){

    menuToggle.addEventListener("click", ()=>{

        menu.classList.toggle("ativo");

    });

}

// Fecha o menu ao clicar em um link

document.querySelectorAll(".menu a").forEach(link=>{

    link.addEventListener("click", ()=>{

        menu.classList.remove("ativo");

    });

});

// ======================================================
// SCROLL SUAVE
// ======================================================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click", function(e){

        const destino=document.querySelector(this.getAttribute("href"));

        if(destino){

            e.preventDefault();

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ======================================================
// BOTÃO VOLTAR AO TOPO
// ======================================================

const voltar=document.querySelector(".voltar-topo");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        voltar.style.opacity="1";

        voltar.style.visibility="visible";

    }else{

        voltar.style.opacity="0";

        voltar.style.visibility="hidden";

    }

});

// ======================================================
// CONTADORES ANIMADOS
// ======================================================

const contadores = document.querySelectorAll(".contador");

const iniciarContadores = () => {
  contadores.forEach(contador => {
    const alvo = Number(contador.dataset.target);
    const ehEstrela = contador.classList.contains("estrelas");
    const duracao = ehEstrela ? 1200 : 1800;
    const inicio = performance.now();

    const atualizar = tempoAtual => {
      const progresso = Math.min((tempoAtual - inicio) / duracao, 1);
      const valorAtual = Math.floor(progresso * alvo);

      if (ehEstrela) {
        contador.textContent = "★".repeat(valorAtual);
      } else if (alvo === 100) {
        contador.textContent = `${valorAtual}%`;
      } else {
        contador.textContent = valorAtual;
      }

      if (progresso < 1) {
        requestAnimationFrame(atualizar);
      } else {
        if (ehEstrela) {
          contador.textContent = "★★★★★";
        } else if (alvo === 100) {
          contador.textContent = "100%";
        } else {
          contador.textContent = alvo;
        }
      }
    };

    requestAnimationFrame(atualizar);
  });
};

const indicadores = document.querySelector(".indicadores");

if (indicadores) {
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        iniciarContadores();
        observador.disconnect();
      }
    });
  });

  observador.observe(indicadores);
}

// ======================================================
// ANIMAÇÃO AO ROLAR
// ======================================================

const elementos=document.querySelectorAll(

".card, .depoimento, .sobre-imagem, .sobre-texto"

);

const revelar=()=>{

    elementos.forEach(el=>{

        const topo=el.getBoundingClientRect().top;

        const tela=window.innerHeight*0.85;

        if(topo<tela){

            el.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll",revelar);

window.addEventListener("load",revelar);

// ======================================================
// FORMULÁRIO
// ======================================================

const formulario=document.getElementById("formContato");

if(formulario){

    formulario.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");

        formulario.reset();

    });

}

// ======================================================
// HEADER FIXO
// ======================================================

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        header.classList.add("header-scroll");

    }else{

        header.classList.remove("header-scroll");

    }

});