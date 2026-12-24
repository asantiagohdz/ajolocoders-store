document.addEventListener("DOMContentLoaded", () => {
    // Base de conocimiento del MVP agrupada por categoría
    const faqData = {
        compras: {
            title: "COMPRAS Y PAGOS",
            items: [
                {
                    question: "¿Cuáles son los pasos para comprar en el sitio?",
                    answer: "1. Explora el catálogo o filtra por categoría (Playeras, Sudaderas, Tazas, Accesorios y Stickers). 2. Selecciona tu producto favorito y agrégalo al carrito. 3. Revisa tu selección y el subtotal en MXN dentro del carrito. 4. Completa tus datos de envío y confirma tu método de pago.",
                },
                {
                    question: "¿Qué métodos de pago aceptan?",
                    answer: "Aceptamos tarjetas de crédito y débito, transferencias electrónicas y pagos digitales habilitados al finalizar tu compra. Todas las transacciones se procesan de forma segura y los precios se muestran en pesos mexicanos (MXN).",
                },
            ],
        },
        envios: {
            title: "ENVÍOS Y DEVOLUCIONES",
            items: [
                {
                    question: "¿Cuál es el precio y tiempo de envío?",
                    answer: "Realizamos envíos a todo México. El costo de envío se calcula al finalizar tu compra según tu código postal y el peso del pedido. El tiempo estimado de entrega es de 3 a 7 días hábiles una vez confirmado tu pago.",
                },
                {
                    question: "¿Cuál es la política de devoluciones?",
                    answer: "Puedes solicitar un cambio o devolución dentro de los primeros 15 días naturales posteriores a recibir tu pedido si el artículo llegó dañado, presenta algún defecto de fabricación o hubo un error en el envío. El producto debe conservarse sin uso y en buen estado.",
                },
            ],
        },
        productos: {
            title: "PRODUCTOS Y CALIDAD",
            items: [
                {
                    question:
                        "¿Cómo es el proceso y la calidad de los productos?",
                    answer: "Cada pieza de AjoloCoders combina diseños originales inspirados en la talavera mexicana y la cultura developer con materiales seleccionados para el uso diario. Cuidamos los acabados, textiles y estampados para garantizar durabilidad y comodidad en tu setup.",
                },
            ],
        },
    };

    // Referencias al DOM
    const categoryButtons = document.querySelectorAll(".faq-cat-btn");
    const activeCategoryTitle = document.getElementById("activeCategoryTitle");
    const faqCardsContainer = document.getElementById("faqCardsContainer");
    const btnContact = document.getElementById("btnContact");

    // Renderiza las tarjetas desplegables de la categoría seleccionada
    function renderCategory(categoryKey) {
        const category = faqData[categoryKey];
        if (!category || !faqCardsContainer) return;

        activeCategoryTitle.textContent = category.title;
        faqCardsContainer.innerHTML = "";

        category.items.forEach((item, index) => {
            const answerId = `faq-answer-${categoryKey}-${index}`;

            const card = document.createElement("article");
            card.className = "faq-card";

            const questionBtn = document.createElement("button");
            questionBtn.type = "button";
            questionBtn.className = "faq-question-btn";
            questionBtn.setAttribute("aria-expanded", "false");
            questionBtn.setAttribute("aria-controls", answerId);
            questionBtn.innerHTML = `
        <span>${item.question}</span>
        <span class="faq-toggle-icon" aria-hidden="true">+</span>
      `;

            const answerDiv = document.createElement("div");
            answerDiv.id = answerId;
            answerDiv.className = "faq-answer-body d-none";
            answerDiv.textContent = item.answer;

            // Abrir/cerrar tarjeta individual
            questionBtn.addEventListener("click", () => {
                const isOpen = card.classList.toggle("is-open");
                answerDiv.classList.toggle("d-none", !isOpen);
                questionBtn.setAttribute("aria-expanded", String(isOpen));
                questionBtn.querySelector(".faq-toggle-icon").textContent =
                    isOpen ? "−" : "+";
            });

            card.appendChild(questionBtn);
            card.appendChild(answerDiv);
            faqCardsContainer.appendChild(card);
        });
    }

    // Eventos de los botones de categoría
    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            renderCategory(btn.dataset.category);
        });
    });

    // TODO (Compañero de formulario): Conectar aquí la acción de #btnContact
    // para mostrar/enfocar el formulario cuando lo integre.
    if (btnContact) {
        btnContact.addEventListener("click", () => {
            const formSlot = document.getElementById("contactFormSlot");
            if (formSlot) {
                formSlot.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                });
            }
        });
    }

    // Carga inicial por defecto: Compras y pagos
    renderCategory("compras");
});
