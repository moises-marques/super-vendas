// ============================================================
//  CONFIGURAÇÕES — ALTERE AQUI
// ============================================================

// Coloque seu número com 55 + DDD + número (somente números)
// Exemplo: 5592999999999
const TELEFONE_WHATSAPP = "5592981100041";

// Lista de produtos.
// Para adicionar imagens, coloque os arquivos na pasta "imagens"
// e escreva o nome deles dentro de "imagens: [ ... ]".
// Pode colocar quantas fotos quiser em cada produto.
const produtos = [
  {
    nome: "Cabo Adaptador Multiplicador de Energia SATA em Y",
    preco: "R$ 15,00",
    descricao: [
      "Ele duplica uma saída de energia da sua fonte de alimentação", 
      "Permite que você ligue até dois dispositivos com entrada SATA",
      "Conexão no (HD, SSD ou Leitores de DVD) conexão interna do PC",
      "Serve também pra aumentar o tamanho, caso o cabo da fonte, não alcance."
    ],
    imagens: [
      "img/y1.jpeg",
      "img/y2.jpeg",
      "img/y3.jpeg",
      "img/y4.jpeg",
      "img/y5.jpeg",
      "img/y6.jpeg",
      "img/y7.jpeg",
      "img/y8.jpeg",
      "img/y9.jpeg",
      "img/y10.jpeg"
    ]
  },
  {
    nome: "Fone Gamer Headset FON-009 Para PC, PS4 e Nintendo Switch, com microfone",
    preco: "R$ 90,00",
    descricao: [
      "Alto-falantes com excelente definição para você ouvir passos, explosões e comandos com total clareza.",
      "Microfone Ajustável: Comunique-se com sua equipe sem ruídos. ",
      "Compatibilidade Versátil: Conector padrão de 3.5mm compatível com P4, N-Switch, notebooks e celulares."
    ],
    imagens: [
      "img/f1.jpg",
      "img/f2.jpeg",
      "img/f3.jpeg",
      "img/f4.jpeg",
      "img/f5.jpeg",
      "img/f6.jpeg"
    ]
  },
  {
    nome: "Monopé Selfie Stick + Tripé 3 em 1",
    preco: "R$ 45,00",
    descricao: [
      "Suporte para celular",
      "70CM de altura, quando esta totalmente esticado",
      "Multi Directions Rotating — permite ajustar a direção do celular",
      "Base com 3 pernas, proporcionando apoio sobre superfícies",
      "Fácil de transportar",
      "Botão Bluetooth para você Abrir a câmera do seu celular e pressionar o botão do controle para tirar a foto ou iniciar/parar o vídeo."
    ],
    imagens: [
      "img/m1.jpg",
      "img/m2.jpg",
      "img/m3.jpg",
      "img/m4.jpeg",
      "img/m5.jpeg"
    ]
  },
  {
    nome: "Kit Gamer Teclado Mecânico e Mouse AOAS M-300 com Iluminação LED RGB USB",
    preco: "R$ 110,00",
    descricao: [
      " Possui teclado numérico integrado (Full Size), ideal tanto para jogos quanto para tarefas do dia a dia ou escritório.",
      "Mouse Ergonômico: Tem o encaixe perfeito na mão, reduzindo a fadiga após longas sessões de uso.",
      "Basta conectar os cabos nas saídas USB do seu computador ou notebook e começar a usar.",
      "Recursos do mouse: Sensor óptico de precisão e iluminação LED dinâmica."
    ],
    imagens: [
      "img/t1.jpeg",
      "img/t2.jpeg",
      "img/t3.jpeg",
      "img/t4.jpeg",
      "img/t5.jpeg",
      "img/t6.jpeg",
      "img/t7.jpeg"
    ]
  },
  {
    nome: "Cabo com Conexão SATA",
    preco: "R$ 15,00 a Unidade",
    descricao: [
      "Cabo com conexão Sata",
      "Conexão de entrada pra hd, ssd e leitor de dvd.",
      "Seu computador com melhor desempenho e mais rapidez."
    ],
    imagens: [
      "img/s1.jpg",
      "img/s2.png",
      "img/s3.png"
    ]
  },
  {
    nome: "Lâmpada Rotativa Color RGB 3W E27 LED",
    preco: "R$ 28,00 a Unidade",
    descricao: [
      "Sistema rotativo em globo de cristal",
      "Ideal para qualquer cômodo da casa, festas e eventos",
      "Efeito de iluminação cênica, efeito estroboscópico",
      "Base de fabricação: E27 (Bocal de lâmpada comum)",
      "Cor da luz: RGB",
      "Tensão (V): 110V / 220V Bivolt automático",
      "Fonte de Luz: LED de Alta Performance"
    ],
    imagens: [
      "img/l1.jpeg",
      "img/l2.jpeg",
      "img/l3.jpeg",
      "img/l4.jpg",
      "img/l5.jpg",
      "img/l6.jpg",
      "img/l7.jpg"
    ]
  },
  {
    nome: "Suporte Magnético para Celular Dobrável sendo para Carro E Mesa LE-087",
    preco: "R$ 45,00 a Unidade",
    descricao: [
      "Fixação Magnética Super Potente",
      "Totalmente Articulado e Dobrável",
      "Uso com Apenas Uma Mão",
      "Versátil (Carro, Escritório ou Casa)",
      "Compatibilidade Universal, sendo para ",
      "qualquer tipo de Celular, utilizando a",
      "placa metálica que já vai inclusa"
    ],
    imagens: [
      "img/ne1.jpeg",
      "img/ne3.jpg",
      "img/ne3.jpg",
      "img/ne4.jpg",
      "img/ne5.jpeg",
    ]
  },
  {
    nome: "Hub USB 4 Portas Slim Para Notebook, PC",
    preco: "R$ 45,00 a Unidade",
    descricao: [
      "4 Portas Simultâneas: Conta com 1",
      "porta USB 3.0 na ponta. Alta",
      "Compatibilidade. Design Slim e Portátil",
      "Funciona perfeitamente. Produto de ",
      "Ótima qualidade"
    ],
    imagens: [
      "img/ub1.jpeg",
      "img/ub2.jpeg",
      "img/ub3.jpeg",
      "img/ub4.jpg",
    ]
  },
  {
    nome: "Relógio Digital LED M4 com Visualização LED Brilhante. Leia a descrição do Produto",
    preco: "R$ 28,00 a Unidade",
    descricao: [
      "Relógio Digital com LED Brilhante.",
      "Função de data e hora. Design",
      "moderno. É a prova D'água",
      "Ideal para uso diário, esporte ou lazer",
      "Ajuste Unissex. Pulseira em plástico ",
      "resistente e confortável. Serve tanto de",
      "relógio como de pulseira. Disponível na cor Preta"
    ],
    imagens: [
      "img/reu1.png",
      "img/reu2.jpeg",
      "img/reu3.jpeg",
      "img/reu4.jpeg",
    ]
  }
];

// ============================================================
//  CÓDIGO DA PÁGINA — NÃO PRECISA MEXER DAQUI PRA BAIXO
// ============================================================

const grade = document.getElementById("grade-produtos");

const iconeWhatsapp = `
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.88 2.4 1 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/>
</svg>`;

// Cria o card de cada produto
function criarCard(produto, indice) {
  const card = document.createElement("article");
  card.className = "card";

  const descricao = produto.descricao
  ? `<ul class="descricao">${produto.descricao.map((item) => `<li>${item}</li>`).join("")}</ul>`
  : "";

  const slides = produto.imagens.map((src, i) => `
    <div class="slide">
      <img src="${src}" alt="${produto.nome} - foto ${i + 1}" loading="lazy">
    </div>
  `).join("");

  const bolinhas = produto.imagens.map((_, i) => `
    <button class="bolinha ${i === 0 ? "ativa" : ""}" aria-label="Ir para foto ${i + 1}"></button>
  `).join("");

  const mensagem = encodeURIComponent(`Olá! Tenho interesse no produto: ${produto.nome}`);
  const link = `https://wa.me/${TELEFONE_WHATSAPP}?text=${mensagem}`;

  card.innerHTML = `
    <div class="carrossel">
      <div class="trilho">${slides}</div>
      <button class="seta anterior" aria-label="Foto anterior">&#10094;</button>
      <button class="seta proximo" aria-label="Próxima foto">&#10095;</button>
      <div class="bolinhas">${bolinhas}</div>
    </div>
    <div class="info">
      <div>
        <h3>${produto.nome}</h3>
        <p class="preco">${produto.preco}</p>
        ${descricao}
      </div>  
      <a class="btn-whatsapp" href="${link}" target="_blank" rel="noopener">
        ${iconeWhatsapp} Chamar no WhatsApp
      </a>
    </div>
  `;

  // Se a imagem ainda não existir, mostra um aviso no lugar
  card.querySelectorAll(".slide img").forEach((img) => {
    img.addEventListener("error", () => {
      const slide = img.parentElement;
      slide.classList.add("sem-imagem");
      slide.innerHTML = `<span>📷 Coloque a imagem:<br>${img.getAttribute("src")}</span>`;
    });
  });

  iniciarCarrossel(card, produto.imagens.length);
  return card;
}

// Controla o carrossel de cada card
function iniciarCarrossel(card, total) {
  const trilho = card.querySelector(".trilho");
  const bolinhas = card.querySelectorAll(".bolinha");
  const btnAnterior = card.querySelector(".anterior");
  const btnProximo = card.querySelector(".proximo");
  const carrossel = card.querySelector(".carrossel");
  let atual = 0;

  function irPara(indice) {
    atual = (indice + total) % total; // volta ao início/fim
    trilho.style.transform = `translateX(-${atual * 100}%)`;
    bolinhas.forEach((b, i) => b.classList.toggle("ativa", i === atual));
  }

  btnAnterior.addEventListener("click", () => irPara(atual - 1));
  btnProximo.addEventListener("click", () => irPara(atual + 1));
  bolinhas.forEach((b, i) => b.addEventListener("click", () => irPara(i)));

  // Arrastar com o dedo no celular
  let inicioX = 0;
  carrossel.addEventListener("touchstart", (e) => {
    inicioX = e.touches[0].clientX;
  }, { passive: true });

  carrossel.addEventListener("touchend", (e) => {
    const diferenca = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(diferenca) > 40) {
      irPara(diferenca < 0 ? atual + 1 : atual - 1);
    }
  });
}

// Monta todos os cards na página
produtos.forEach((produto, i) => grade.appendChild(criarCard(produto, i)));

// Efeito leve: o card aparece suavemente ao rolar a página
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".card").forEach((card) => observador.observe(card));