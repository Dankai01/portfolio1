// Navegação suave para âncoras
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
        link.addEventListener("click", function (e) {
            const targetId = link.getAttribute("href").slice(1);
            const section = document.getElementById(targetId);
            if (section) {
                e.preventDefault();
                section.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    const headers = document.querySelectorAll(".accordion-header");
    headers.forEach((header) => {
        header.addEventListener("click", () => {
            headers.forEach((h) => {
                if (h !== header) {
                    h.classList.remove("active");
                    h.nextElementSibling.style.maxHeight = null;
                }
            });
            header.classList.toggle("active");
            const content = header.nextElementSibling;
            if (header.classList.contains("active")) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    const destaques = document.querySelector("#destaques");
    const numbers = document.querySelectorAll(".stat-number");
    if (destaques && numbers.length) {
        const animateNumber = (el) => {
            const target = Number(el.dataset.count || "0");
            const duration = 1200;
            const start = performance.now();
            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const value = Math.round(progress * target);
                el.textContent = value.toString();
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        numbers.forEach(animateNumber);
                        obs.disconnect();
                    }
                });
            },
            { threshold: 0.4 }
        );

        observer.observe(destaques);
    }

    // Inicializar EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.init("AztYYVbRjRuchkdOu");
    }

    // Formulário de contato
    const contatoForm = document.getElementById("contatoForm");
    if (contatoForm) {
        contatoForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const assunto = document.getElementById("assunto").value.trim();
            const mensagem = document.getElementById("mensagem").value.trim();

            // Validação básica
            if (!nome || !email || !assunto || !mensagem) {
                mostrarMensagem("Por favor, preencha todos os campos.", "erro");
                return;
            }

            // Desabilitar botão durante envio
            const btnSubmit = contatoForm.querySelector(".btn-submit");
            btnSubmit.disabled = true;
            btnSubmit.textContent = "Enviando...";

            // Enviar via EmailJS
            const templateParams = {
                from_name: nome,
                from_email: email,
                subject: assunto,
                message: mensagem,
                email: "caua.francisco892@gmail.com"
            };

            emailjs.send("service_5vt6tma", "template_y2bciet", templateParams)
                .then(function(response) {
                    mostrarMensagem("Mensagem enviada com sucesso! Entrarei em contato em breve.", "sucesso");
                    contatoForm.reset();
                }, function(error) {
                    mostrarMensagem("Erro ao enviar mensagem. Tente novamente ou envie um email diretamente.", "erro");
                    console.error("Erro EmailJS:", error);
                })
                .finally(function() {
                    btnSubmit.disabled = false;
                    btnSubmit.textContent = "Enviar Mensagem";
                });
        });
    }

    // Função para mostrar mensagens
    function mostrarMensagem(texto, tipo) {
        // Remove mensagem anterior se existir
        const mensagemAnterior = document.querySelector(".mensagem-form");
        if (mensagemAnterior) {
            mensagemAnterior.remove();
        }

        const mensagem = document.createElement("div");
        mensagem.className = `mensagem-form mensagem-${tipo}`;
        mensagem.textContent = texto;
        
        const form = document.getElementById("contatoForm");
        form.insertBefore(mensagem, form.firstChild);

        // Remover após 5 segundos
        setTimeout(() => {
            mensagem.remove();
        }, 5000);
    }

    // Theme Toggle
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle.querySelector(".theme-icon");
    
    // Verificar tema salvo ou padrão
    const currentTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener("click", function() {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
        
        // Animação extra
        themeToggle.style.transform = "rotate(360deg) scale(1.2)";
        setTimeout(() => {
            themeToggle.style.transform = "";
        }, 300);
    });

    function updateThemeIcon(theme) {
        themeIcon.textContent = theme === "dark" ? "🌙" : "☀️";
    }
});

