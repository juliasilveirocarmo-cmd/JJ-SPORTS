// ========================================
// CONFIGURAÇÃO DA LOJA
// ========================================

// Coloque o número da loja com DDI e DDD.
// Exemplo: 5544999999999
// Deixe vazio para abrir o WhatsApp sem destinatário definido.
const NUMERO_WHATSAPP = "";

const textos = {
      pt: {
            skip: "Pular para o conteúdo",
                language: "Idioma",
                    cart: "Carrinho",
                        accessTitle: "Acessibilidade",
                            read: "🔊 Ler página",
                                stop: "⏹ Parar leitura",
                                    contrast: "Alto contraste",
                                        soft: "Cores suaves",
                                            motion: "Reduzir movimentos",
                                                reset: "Restaurar",
                                                    accessHelp: "Use Tab para avançar, Shift + Tab para voltar, Enter ou Espaço para ativar controles.",
                                                        welcomeEyebrow: "ESPORTE • INCLUSÃO • SUPERAÇÃO",
                                                            welcomeTitle: "Seja bem-vindo(a) à JJ ESPORTES!",
                                                                welcomeText: "Aqui, cada pessoa tem seu espaço. Acreditamos que o esporte é para todos, respeitando diferenças, incentivando sonhos e celebrando cada conquista.",
                                                                    enter: "ENTRAR NA LOJA",
                                                                        videoFallback: "Seu navegador não consegue reproduzir este vídeo. Você pode entrar na loja pelo botão acima.",
                                                                            videoDescription: "Vídeo de apresentação da JJ ESPORTES. A mensagem de boas-vindas também está disponível em texto.",
                                                                                shopEyebrow: "EQUIPAMENTOS PARA SEU ESPORTE",
                                                                                    shopTitle: "Encontre seu próximo desafio!",
                                                                                        shopText: "Tudo para acompanhar você em cada treino e conquista.",
                                                                                            categories: "Categorias",
                                                                                                ourSelection: "NOSSA SELEÇÃO",
                                                                                                    products: "Produtos",
                                                                                                        search: "Pesquisar produtos",
                                                                                                            searchPlaceholder: "Ex.: bola, tênis...",
                                                                                                                add: "Adicionar ao carrinho",
                                                                                                                    noResults: "Nenhum produto encontrado.",
                                                                                                                        added: "adicionado ao carrinho.",
                                                                                                                            inclusionTitle: "O esporte é para todos!",
                                                                                                                                inclusionText: "A JJ ESPORTES acredita em respeito, acessibilidade e oportunidades. Cada pessoa merece participar, aprender e encontrar seu lugar no esporte.",
                                                                                                                                    contactTitle: "Fale com a gente",
                                                                                                                                        contactText: "Envie uma mensagem. Este formulário é demonstrativo.",
                                                                                                                                            yourName: "Seu nome",
                                                                                                                                                yourEmail: "Seu e-mail",
                                                                                                                                                    yourMessage: "Sua mensagem",
                                                                                                                                                        send: "Enviar mensagem",
                                                                                                                                                            sent: "Formulário demonstrativo: nenhuma mensagem foi enviada.",
                                                                                                                                                                footer: "Esporte, respeito e inclusão.",
                                                                                                                                                                    yourCart: "Seu carrinho",
                                                                                                                                                                        total: "Total:",
                                                                                                                                                                            checkout: "Finalizar pelo WhatsApp",
                                                                                                                                                                                checkoutNote: "O WhatsApp será aberto para você enviar o pedido. Configure o número da loja no script.js.",
                                                                                                                                                                                    emptyCart: "Seu carrinho está vazio.",
                                                                                                                                                                                        remove: "Remover",
                                                                                                                                                                                            quantity: "Quantidade",
                                                                                                                                                                                                all: "Todos",
                                                                                                                                                                                                    checkoutMessage: "Olá! Gostaria de fazer este pedido:"
      },
        en: {
                skip: "Skip to content",
                    language: "Language",
                        cart: "Cart",
                            accessTitle: "Accessibility",
                                read: "🔊 Read page",
                                    stop: "⏹ Stop reading",
                                        contrast: "High contrast",
                                            soft: "Soft colors",
                                                motion: "Reduce motion",
                                                    reset: "Restore",
                                                        accessHelp: "Use Tab to move forward, Shift + Tab to go back, and Enter or Space to activate controls.",
                                                            welcomeEyebrow: "SPORT • INCLUSION • ACHIEVEMENT",
                                                                welcomeTitle: "Welcome to JJ ESPORTES!",
                                                                    welcomeText: "Everyone has a place here. We believe sports are for everyone, respecting differences, encouraging dreams and celebrating every achievement.",
                                                                        enter: "ENTER THE STORE",
                                                                            videoFallback: "Your browser cannot play this video. You can enter the store using the button above.",
                                                                                videoDescription: "JJ ESPORTES introduction video. The welcome message is also available as text.",
                                                                                    shopEyebrow: "EQUIPMENT FOR YOUR SPORT",
                                                                                        shopTitle: "Find your next challenge!",
                                                                                            shopText: "Everything to support you in every training session and achievement.",
                                                                                                categories: "Categories",
                                                                                                    ourSelection: "OUR SELECTION",
                                                                                                        products: "Products",
                                                                                                            search: "Search products",
                                                                                                                searchPlaceholder: "E.g. ball, shoes...",
                                                                                                                    add: "Add to cart",
                                                                                                                        noResults: "No products found.",
                                                                                                                            added: "added to cart.",
                                                                                                                                inclusionTitle: "Sports are for everyone!",
                                                                                                                                    inclusionText: "JJ ESPORTES believes in respect, accessibility and opportunity. Everyone deserves to participate, learn and find their place in sports.",
                                                                                                                                        contactTitle: "Contact us",
                                                                                                                                            contactText: "Send us a message. This form is for demonstration only.",
                                                                                                                                                yourName: "Your name",
                                                                                                                                                    yourEmail: "Your email",
                                                                                                                                                        yourMessage: "Your message",
                                                                                                                                                            send: "Send message",
                                                                                                                                                                sent: "Demonstration form: no message was sent.",
                                                                                                                                                                    footer: "Sport, respect and inclusion.",
                                                                                                                                                                        yourCart: "Your cart",
                                                                                                                                                                            total: "Total:",
                                                                                                                                                                                checkout: "Checkout with WhatsApp",
                                                                                                                                                                                    checkoutNote: "WhatsApp will open so you can send your order. Set the store number in script.js.",
                                                                                                                                                                                        emptyCart: "Your cart is empty.",
                                                                                                                                                                                            remove: "Remove",
                                                                                                                                                                                                quantity: "Quantity",
                                                                                                                                                                                                    all: "All",
                                                                                                                                                                                                        checkoutMessage: "Hello! I would like to place this order:"
        },
          es: {
                skip: "Saltar al contenido",
                    language: "Idioma",
                        cart: "Carrito",
                            accessTitle: "Accesibilidad",
                                read: "🔊 Leer página",
                                    stop: "⏹ Detener lectura",
                                        contrast: "Alto contraste",
                                            soft: "Colores suaves",
                                                motion: "Reducir movimiento",
                                                    reset: "Restaurar",
                                                        accessHelp: "Usa Tab para avanzar, Shift + Tab para volver, Enter o Espacio para activar los controles.",
                                                            welcomeEyebrow: "DEPORTE • INCLUSIÓN • SUPERACIÓN",
                                                                welcomeTitle: "¡Te damos la bienvenida a JJ ESPORTES!",
                                                                    welcomeText: "Aquí cada persona tiene su espacio. Creemos que el deporte es para todos, respetando las diferencias, impulsando sueños y celebrando cada logro.",
                                                                        enter: "ENTRAR A LA TIENDA",
                                                                            videoFallback: "Tu navegador no puede reproducir este vídeo. Puedes entrar a la tienda con el botón de arriba.",
                                                                                videoDescription: "Vídeo de presentación de JJ ESPORTES. El mensaje de bienvenida también está disponible en texto.",
                                                                                    shopEyebrow: "EQUIPAMIENTO PARA TU DEPORTE",
                                                                                        shopTitle: "¡Encuentra tu próximo desafío!",
                                                                                            shopText: "Todo para acompañarte en cada entrenamiento y logro.",
                                                                                                categories: "Categorías",
                                                                                                    ourSelection: "NUESTRA SELECCIÓN",
                                                                                                        products: "Productos",
                                                                                                            search: "Buscar productos",
                                                                                                                searchPlaceholder: "Ej.: pelota, zapatillas...",
                                                                                                                    add: "Añadir al carrito",
                                                                                                                        noResults: "No se encontraron productos.",
                                                                                                                            added: "añadido al carrito.",
                                                                                                                                inclusionTitle: "¡El deporte es para todos!",
                                                                                                                                    inclusionText: "JJ ESPORTES cree en el respeto, la accesibilidad y las oportunidades. Todas las personas merecen participar, aprender y encontrar su lugar en el deporte.",
                                                                                                                                        contactTitle: "Contáctanos",
                                                                                                                                            contactText: "Envíanos un mensaje. Este formulario es solo demostrativo.",
                                                                                                                                                yourName: "Tu nombre",
                                                                                                                                                    yourEmail: "Tu correo electrónico",
                                                                                                                                                        yourMessage: "Tu mensaje",
                                                                                                                                                            send: "Enviar mensaje",
                                                                                                                                                                sent: "Formulario demostrativo: no se envió ningún mensaje.",
                                                                                                                                                                    footer: "Deporte, respeto e inclusión.",
                                                                                                                                                                        yourCart: "Tu carrito",
                                                                                                                                                                            total: "Total:",
                                                                                                                                                                                checkout: "Finalizar por WhatsApp",
                                                                                                                                                                                    checkoutNote: "WhatsApp se abrirá para que envíes el pedido. Configura el número de la tienda en script.js.",
                                                                                                                                                                                        emptyCart: "Tu carrito está vacío.",
                                                                                                                                                                                            remove: "Eliminar",
                                                                                                                                                                                                quantity: "Cantidad",
                                                                                                                                                                                                    all: "Todos",
                                                                                                                                                                                                        checkoutMessage: "¡Hola! Me gustaría realizar este pedido:"
          }
};
          }
        }
      }
}

const categorias = [
      { id: "volei", pt: "Vôlei", en: "Volleyball", es: "Voleibol", emoji: "🏐" },
        { id: "praia", pt: "Vôlei de praia", en: "Beach volleyball", es: "Vóley playa", emoji: "🏖️" },
          { id: "basquete", pt: "Basquete", en: "Basketball", es: "Baloncesto", emoji: "🏀" },
            { id: "tenis", pt: "Tênis de mesa", en: "Table tennis", es: "Tenis de mesa", emoji: "🏓" },
              { id: "corrida", pt: "Corrida", en: "Running", es: "Running", emoji: "🏃" },
                { id: "academia", pt: "Academia", en: "Gym", es: "Gimnasio", emoji: "🏋️" },
                  { id: "futebol", pt: "Futebol", en: "Football", es: "Fútbol", emoji: "⚽" },
                    { id: "ciclismo", pt: "Ciclismo", en: "Cycling", es: "Ciclismo", emoji: "🚴" },
                      { id: "natacao", pt: "Natação", en: "Swimming", es: "Natación", emoji: "🏊" },
                        { id: "handebol", pt: "Handebol", en: "Handball", es: "Balonmano", emoji: "🤾" }
                        ];

                        const produtos = [
                          { id: 1, cat: "volei", nome: ["Bola de vôlei", "Volleyball", "Balón de voleibol"], desc: ["Bola para treinos e partidas.", "Ball for training and matches.", "Balón para entrenamientos y partidos."], preco: 129.90, img: "https://images.unsplash.com/photo-1592656094267-764a45160876?w=700" },
                            { id: 2, cat: "volei", nome: ["Joelheira esportiva", "Sports knee pads", "Rodilleras deportivas"], desc: ["Proteção e conforto para jogar.", "Protection and comfort while playing.", "Protección y comodidad para jugar."], preco: 59.90, img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700" },
                              { id: 3, cat: "volei", nome: ["Rede de vôlei", "Volleyball net", "Red de voleibol"], desc: ["Rede para montar sua quadra.", "Net for your court.", "Red para montar tu cancha."], preco: 189.90, img: "https://images.unsplash.com/photo-1562552052-7c7c9b6b6c1d?w=700" },

                                { id: 4, cat: "praia", nome: ["Bola de vôlei de praia", "Beach volleyball", "Balón de vóley playa"], desc: ["Ideal para jogar na areia.", "Great for playing on the sand.", "Ideal para jugar en la arena."], preco: 149.90, img: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=700" },
                                  { id: 5, cat: "praia", nome: ["Óculos esportivos", "Sports sunglasses", "Gafas deportivas"], desc: ["Conforto para atividades ao ar livre.", "Comfort for outdoor activities.", "Comodidad para actividades al aire libre."], preco: 79.90, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700" },
                                    { id: 6, cat: "praia", nome: ["Bolsa esportiva", "Sports bag", "Bolsa deportiva"], desc: ["Espaço para seus itens de treino.", "Space for your training gear.", "Espacio para tus artículos de entrenamiento."], preco: 99.90, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },

                                      { id: 7, cat: "basquete", nome: ["Bola de basquete", "Basketball", "Balón de baloncesto"], desc: ["Para treinos e jogos.", "For training and games.", "Para entrenamientos y partidos."], preco: 139.90, img: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700" },
                                        { id: 8, cat: "basquete", nome: ["Munhequeira", "Wristband", "Muñequera"], desc: ["Acessório para acompanhar seu jogo.", "An accessory for your game.", "Accesorio para acompañar tu juego."], preco: 29.90, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700" },
                                          { id: 9, cat: "basquete", nome: ["Mochila esportiva", "Sports backpack", "Mochila deportiva"], desc: ["Leve seus acessórios com praticidade.", "Carry your gear with ease.", "Lleva tus accesorios fácilmente."], preco: 119.90, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },

                                            { id: 10, cat: "tenis", nome: ["Raquete de tênis de mesa", "Table tennis paddle", "Raqueta de tenis de mesa"], desc: ["Para partidas e momentos de lazer.", "For matches and leisure.", "Para partidos y momentos de ocio."], preco: 69.90, img: "https://images.unsplash.com/photo-1611251135345-18c56206b863?w=700" },
                                              { id: 11, cat: "tenis", nome: ["Bolas de tênis de mesa", "Table tennis balls", "Pelotas de tenis de mesa"], desc: ["Kit de bolas para jogar.", "Ball set for playing.", "Kit de pelotas para jugar."], preco: 24.90, img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=700" },
                                                { id: 12, cat: "tenis", nome: ["Rede de tênis de mesa", "Table tennis net", "Red de tenis de mesa"], desc: ["Acessório para sua mesa.", "Accessory for your table.", "Accesorio para tu mesa."], preco: 39.90, img: "https://images.unsplash.com/photo-1611251135345-18c56206b863?w=700" },

                                                  { id: 13, cat: "corrida", nome: ["Tênis de corrida", "Running shoes", "Zapatillas para correr"], desc: ["Calçado para suas atividades.", "Footwear for your activities.", "Calzado para tus actividades."], preco: 249.90, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
                                                    { id: 14, cat: "corrida", nome: ["Garrafa esportiva", "Sports water bottle", "Botella deportiva"], desc: ["Para levar água aos treinos.", "Take water to your workouts.", "Lleva agua a tus entrenamientos."], preco: 34.90, img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700" },
                                                      { id: 15, cat: "corrida", nome: ["Boné esportivo", "Sports cap", "Gorra deportiva"], desc: ["Acessório para atividades ao ar livre.", "Accessory for outdoor activities.", "Accesorio para actividades al aire libre."], preco: 49.90, img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700" },

                                                        { id: 16, cat: "academia", nome: ["Halteres", "Dumbbells", "Mancuernas"], desc: ["Equipamento para exercícios de força.", "Equipment for strength exercises.", "Equipo para ejercicios de fuerza."], preco: 89.90, img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700" },
                                                          { id: 17, cat: "academia", nome: ["Colchonete", "Exercise mat", "Colchoneta"], desc: ["Para exercícios no chão.", "For floor exercises.", "Para ejercicios en el suelo."], preco: 69.90, img: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=700" },
                                                            { id: 18, cat: "academia", nome: ["Elástico de resistência", "Resistance band", "Banda elástica"], desc: ["Acessório versátil para exercícios.", "Versatile exercise accessory.", "Accesorio versátil para ejercicios."], preco: 39.90, img: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=700" },

                                                              { id: 19, cat: "futebol", nome: ["Bola de futebol", "Football", "Balón de fútbol"], desc: ["Para partidas e treinos.", "For matches and training.", "Para partidos y entrenamientos."], preco: 119.90, img: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0c7c?w=700" },
                                                                { id: 20, cat: "futebol", nome: ["Chuteira", "Football boots", "Botas de fútbol"], desc: ["Calçado para jogar futebol.", "Footwear for playing football.", "Calzado para jugar al fútbol."], preco: 219.90, img: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=700" },
                                                                  { id: 21, cat: "futebol", nome: ["Caneleira", "Shin guards", "Espinilleras"], desc: ["Acessório de proteção esportiva.", "Sports protection accessory.", "Accesorio de protección deportiva."], preco: 44.90, img: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700" },

                                                                    { id: 22, cat: "ciclismo", nome: ["Capacete de ciclismo", "Cycling helmet", "Casco de ciclismo"], desc: ["Equipamento de proteção para pedalar.", "Protective gear for cycling.", "Equipo de protección para pedalear."], preco: 159.90, img: "https://images.unsplash.com/photo- helmet?w=700" },
                                                                      { id: 23, cat: "ciclismo", nome: ["Luva de ciclismo", "Cycling gloves", "Guantes de ciclismo"], desc: ["Acessório para pedalar com conforto.", "Accessory for comfortable cycling.", "Accesorio para pedalear cómodamente."], preco: 49.90, img: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=700" },
                                                                        { id: 24, cat: "ciclismo", nome: ["Garrafa para bicicleta", "Cycling bottle", "Botella para bicicleta"], desc: ["Para levar água durante o pedal.", "Carry water while cycling.", "Lleva agua durante el paseo."], preco: 29.90, img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700" },

                                                                          { id: 25, cat: "natacao", nome: ["Óculos de natação", "Swimming goggles", "Gafas de natación"], desc: ["Para atividades na piscina.", "For pool activities.", "Para actividades en la piscina."], preco: 59.90, img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=700" },
                                                                            { id: 26, cat: "natacao", nome: ["Touca de natação", "Swimming cap", "Gorro de natación"], desc: ["Acessório para nadar.", "Swimming accessory.", "Accesorio para nadar."], preco: 29.90, img: "https://images.unsplash.com/photo-1560090995-01632a28895b?w=700" },
                                                                              { id: 27, cat: "natacao", nome: ["Prancha de natação", "Swimming kickboard", "Tabla de natación"], desc: ["Acessório para atividades aquáticas.", "Accessory for water activities.", "Accesorio para actividades acuáticas."], preco: 49.90, img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=700" },

                                                                                { id: 28, cat: "handebol", nome: ["Bola de handebol", "Handball", "Balón de balonmano"], desc: ["Para treinos e partidas.", "For training and matches.", "Para entrenamientos y partidos."], preco: 109.90, img: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700" },
                                                                                  { id: 29, cat: "handebol", nome: ["Joelheira para handebol", "Handball knee pads", "Rodilleras para balonmano"], desc: ["Acessório de proteção esportiva.", "Sports protection accessory.", "Accesorio de protección deportiva."], preco: 54.90, img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700" },
                                                                                    { id: 30, cat: "handebol", nome: ["Bolsa para handebol", "Handball bag", "Bolsa para balonmano"], desc: ["Para transportar seus equipamentos.", "Carry your equipment.", "Para transportar tu equipo."], preco: 89.90, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" }
                                                                                    ];

                                                                                    let idiomaAtual = "pt";
                                                                                    let categoriaAtual = "todas";
                                                                                    let carrinho = [];
                                                                                    let tamanhoFonte = 16;

                                                                                    const $ = (seletor) => document.querySelector(seletor);

                                                                                    function texto(chave) {
                                                                                      return textos[idiomaAtual][chave] || textos.pt[chave] || chave;
                                                                                      }

                                                                                      function nomeCategoria(cat) {
                                                                                        const categoria = categorias.find(item => item.id === cat);
                                                                                          return categoria ? categoria[idiomaAtual] : "";
                                                                                          }
]

function formatarPreco(valor) {
      const locale = idiomaAtual === "en" ? "en-US" : idiomaAtual === "es" ? "es-ES" : "pt-BR";
        const moeda = idiomaAtual === "en" ? "USD" : idiomaAtual === "es" ? "EUR" : "BRL";

          // Os preços da loja são exemplos em reais.
            return valor.toLocaleString(locale, {
                    style: "currency",
                        currency: "BRL"
            });
}

function atualizarIdioma() {
      document.documentElement.lang = idiomaAtual === "pt" ? "pt-BR" : idiomaAtual;

        document.querySelectorAll("[data-i18n]").forEach(elemento => {
                const chave = elemento.dataset.i18n;
                    if (textos[idiomaAtual][chave]) {
                              elemento.textContent = textos[idiomaAtual][chave];
                    }
        });

          document.querySelectorAll("[data-i18n-placeholder]").forEach(elemento => {
                const chave = elemento.dataset.i18nPlaceholder;
                    if (textos[idiomaAtual][chave]) {
                              elemento.placeholder = textos[idiomaAtual][chave];
                    }
          });

            renderizarCategorias();
              renderizarProdutos();
                renderizarCarrinho();
}

function renderizarCategorias() {
      const area = $("#categorias");
        area.innerHTML = "";

          const todas = document.createElement("button");
            todas.type = "button";
              todas.className = `category-button ${categoriaAtual === "todas" ? "active" : ""}`;
                todas.textContent = texto("all");
                  todas.setAttribute("aria-pressed", categoriaAtual === "todas");
                    todas.addEventListener("click", () => {
                            categoriaAtual = "todas";
                                renderizarCategorias();
                                    renderizarProdutos();
                    });
                      area.appendChild(todas);

                        categorias.forEach(cat => {
                                const botao = document.createElement("button");
                                    botao.type = "button";
                                        botao.className = `category-button ${categoriaAtual === cat.id ? "active" : ""}`;
                                            botao.textContent = `${cat.emoji} ${cat[idiomaAtual]}`;
                                                botao.setAttribute("aria-pressed", categoriaAtual === cat.id);
                                                    botao.addEventListener("click", () => {
                                                              categoriaAtual = cat.id;
                                                                    renderizarCategorias();
                                                                          renderizarProdutos();
                                                    });
                                                        area.appendChild(botao);
                        });
}

function renderizarProdutos() {
      const area = $("#listaProdutos");
        const pesquisa = $("#pesquisa").value.trim().toLocaleLowerCase();
          area.innerHTML = "";

            const filtrados = produtos.filter(produto => {
                    const correspondeCategoria = categoriaAtual === "todas" || produto.cat === categoriaAtual;
                        const nome = produto.nome[idiomaAtual].toLocaleLowerCase();
                            const descricao = produto.desc[idiomaAtual].toLocaleLowerCase();
                                const correspondePesquisa = !pesquisa || nome.includes(pesquisa) || descricao.includes(pesquisa);
                                    return correspondeCategoria && correspondePesquisa;
            });

              $("#resultadoPesquisa").textContent = filtrados.length
                  ? `${filtrados.length} ${texto("products").toLocaleLowerCase()}`
                      : texto("noResults");

                        filtrados.forEach(produto => {
                                const card = document.createElement("article");
                                    card.className = "product-card";

                                        const imagem = document.createElement("img");
                                            imagem.src = produto.img;
                                                imagem.alt = produto.nome[idiomaAtual];
                                                    imagem.loading = "lazy";
                                                        imagem.onerror = () => {
                                                                  imagem.src = "https://placehold.co/700x450?text=JJ+ESPORTES";
                                                                        imagem.alt = produto.nome[idiomaAtual];
                                                        };

                                                            const info = document.createElement("div");
                                                                info.className = "product-info";

                                                                    const categoria = document.createElement("span");
                                                                        categoria.className = "product-category";
                                                                            categoria.textContent = nomeCategoria(produto.cat);

                                                                                const titulo = document.createElement("h3");
                                                                                    titulo.textContent = produto.nome[idiomaAtual];

                                                                                        const descricao = document.createElement("p");
                                                                                            descricao.textContent = produto.desc[idiomaAtual];

                                                                                                const preco = document.createElement("span");
                                                                                                    preco.className = "product-price";
                                                                                                        preco.textContent = formatarPreco(produto.preco);

                                                                                                            const botao = document.createElement("button");
                                                                                                                botao.className = "add-button";
                                                                                                                    botao.type = "button";
                                                                                                                        botao.textContent = texto("add");
                                                                                                                            botao.addEventListener("click", () => adicionarCarrinho(produto.id));

                                                                                                                                info.append(categoria, titulo, descricao, preco, botao);
                                                                                                                                    card.append(imagem, info);
                                                                                                                                        area.appendChild(card);
                        });
}

function anunciar(mensagem) {
      $("#anuncioAcessivel").textContent = "";
        window.setTimeout(() => {
                $("#anuncioAcessivel").textContent = mensagem;
        }, 30);
}

function adicionarCarrinho(id) {
      const produto = produtos.find(item => item.id === id);
        const existente = carrinho.find(item => item.id === id);

          if (existente) {
                existente.quantidade++;
          } else {
                carrinho.push({ id, quantidade: 1 });
          }

            atualizarQuantidade();
              anunciar(`${produto.nome[idiomaAtual]} ${texto("added")}`);
}

function atualizarQuantidade() {
      const quantidade = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
        $("#quantidadeCarrinho").textContent = quantidade;
}

function renderizarCarrinho() {
      const area = $("#itensCarrinho");
        area.innerHTML = "";

          if (carrinho.length === 0) {
                area.textContent = texto("emptyCart");
          }

            carrinho.forEach(item => {
                    const produto = produtos.find(p => p.id === item.id);
                        const linha = document.createElement("div");
                            linha.className = "cart-item";

                                const detalhes = document.createElement("div");
                                    const nome = document.createElement("p");
                                        nome.textContent = produto.nome[idiomaAtual];

                                            const preco = document.createElement("p");
                                                preco.textContent = formatarPreco(produto.preco * item.quantidade);

                                                    detalhes.append(nome, preco);

                                                        const controles = document.createElement("div");
                                                            controles.className = "cart-controls";

                                                                const menos = document.createElement("button");
                                                                    menos.type = "button";
                                                                        menos.textContent = "−";
                                                                            menos.setAttribute("aria-label", `${texto("quantity")} -`);
                                                                                menos.addEventListener("click", () => alterarQuantidade(item.id, -1));

                                                                                    const numero = document.createElement("span");
                                                                                        numero.textContent = item.quantidade;
                                                                                            numero.setAttribute("aria-label", `${texto("quantity")}: ${item.quantidade}`);

                                                                                                const mais = document.createElement("button");
                                                                                                    mais.type = "button";
                                                                                                        mais.textContent = "+";
                                                                                                            mais.setAttribute("aria-label", `${texto("quantity")} +`);
                                                                                                                mais.addEventListener("click", () => alterarQuantidade(item.id, 1));

                                                                                                                    const remover = document.createElement("button");
                                                                                                                        remover.type = "button";
                                                                                                                            remover.textContent = "×";
                                                                                                                                remover.setAttribute("aria-label", `${texto("remove")} ${produto.nome[idiomaAtual]}`);
                                                                                                                                    remover.addEventListener("click", () => removerCarrinho(item.id));

                                                                                                                                        controles.append(menos, numero, mais, remover);
                                                                                                                                            linha.append(detalhes, controles);
                                                                                                                                                area.appendChild(linha);
            });

              const total = carrinho.reduce((soma, item) => {
                    const produto = produtos.find(p => p.id === item.id);
                        return soma + produto.preco * item.quantidade;
              }, 0);

                $("#totalCarrinho").textContent = formatarPreco(total);
                  atualizarQuantidade();
}

function alterarQuantidade(id, mudanca) {
      const item = carrinho.find(p => p.id === id);
        if (!item) return;

          item.quantidade += mudanca;

            if (item.quantidade <= 0) {
                    carrinho = carrinho.filter(p => p.id !== id);
            }

              renderizarCarrinho();
}

function removerCarrinho(id) {
      carrinho = carrinho.filter(item => item.id !== id);
        renderizarCarrinho();
}

function finalizarPedido() {
      if (carrinho.length === 0) {
            anunciar(texto("emptyCart"));
                return;
      }

        const linhas = carrinho.map(item => {
                const produto = produtos.find(p => p.id === item.id);
                    return `- ${produto.nome[idiomaAtual]} x${item.quantidade} — ${formatarPreco(produto.preco * item.quantidade)}`;
        });
        })
      }
}
}
            }
}
              })
            })
          }
}
}
          }
          }
}
        })
}
                                                        }
                        })
            })
}
                                                    })
                        })
                    })
}
                    }
          })
                    }
        })
}
            })
}

const total = carrinho.reduce((soma, item) => {
        const produto = produtos.find(p => p.id === item.id);
            return soma + produto.preco * item.quantidade;
              }, 0);

                const mensagem = `${texto("checkoutMessage")}\n\n${linhas.join("\n")}\n\n${texto("total")} ${formatarPreco(total)}`;
                  const telefone = NUMERO_WHATSAPP.replace(/\D/g, "");
                    const url = telefone
                        ? `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`
                            : `https://wa.me/?text=${encodeURIComponent(mensagem)}`;

                              window.open(url, "_blank", "noopener,noreferrer");
                              }
})