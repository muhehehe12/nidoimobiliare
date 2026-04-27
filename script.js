/**
 * NIDO Imobiliare - Main Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // 0. Preloader
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500);
        }
    });

    // 1. Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
    }

    // 3. Sticky Header
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 5. Language Toggle System
    const translations = {
        ro: {
            // Navigation
            nav_home: "Acasă",
            nav_properties: "Proprietăți",
            nav_services: "Servicii",
            nav_about: "Despre",
            nav_contact: "Contact",
            
            // Mobile CTA
            call: "SUNĂ",
            contact_short: "CONTACT",

            // Hero
            hero_headline: "Găsește proprietatea potrivită pentru tine",
            hero_sub: "Experiență premium în imobiliare.",
            btn_call_now: "SUNĂ ACUM",
            btn_request_offer: "CERE OFERTĂ",

            // Properties
            properties_title: "Proprietăți Reprezentative",
            badge_sale: "De vânzare",
            badge_rent: "De închiriat",
            prop1_desc: "Apartament spațios, complet decomandat, ideal pentru familii, finisaje premium.",
            prop2_desc: "Apartament modern într-un complex nou, complet mobilat și utilat, gata de mutare.",
            prop3_desc: "Vilă cu arhitectură modernă, curte proprie, zonă liniștită, ideală pentru locuit.",
            price_month: "/lună",
            btn_details: "Detalii",
            btn_view_all: "Vezi Toate Proprietățile",

            // Services
            services_title: "Serviciile Noastre",
            services_subtitle: "Soluții imobiliare complete, adaptate nevoilor dumneavoastră.",
            service1_title: "Vânzări Proprietăți",
            service1_desc: "Vă ghidăm pas cu pas în procesul de vânzare pentru a obține cel mai bun preț într-un timp optim, asigurând o tranzacție sigură și eficientă.",
            service2_title: "Închirieri Proprietăți",
            service2_desc: "Găsim chiriașul ideal pentru proprietatea dumneavoastră sau locuința perfectă pentru nevoile dumneavoastră, cu contracte securizate.",
            service3_title: "Evaluare Imobiliară",
            service3_desc: "Oferim evaluări precise bazate pe analize de piață actualizate, pentru a poziționa corect proprietatea pe piață.",
            service4_title: "Consultanță Investiții",
            service4_desc: "Asistență dedicată pentru investitori, identificând oportunități cu randament ridicat în piața imobiliară din București.",

            // Lead Capture
            lead_title1: "Cauți o proprietate?",
            lead_title2: "Vrei să vinzi rapid?",
            lead_desc: "Echipa noastră de experți este pregătită să îți ofere cele mai bune soluții imobiliare. Contactează-ne acum pentru o evaluare gratuită sau pentru a discuta despre următoarea ta investiție.",
            btn_call: "Sună Acum",
            
            // Form
            form_title: "Solicită Consultanță",
            form_name: "Nume complet",
            form_phone: "Telefon",
            form_intent: "Doresc să...",
            form_intent_buy: "Cumpăr",
            form_intent_sell: "Vând",
            form_intent_rent: "Închiriez",
            btn_submit: "Trimite Cererea",

            // Gallery & Reviews
            gallery_title: "Portofoliu & Stil de viață",
            reviews_title: "Ce Spun Clienții Noștri",

            // Location
            location_title: "Locația Noastră",
            btn_directions: "Obține Indicații",

            // Footer
            footer_desc: "Agenție imobiliară premium în București. Vă ajutăm să vindeți, să cumpărați sau să închiriați proprietăți la cele mai înalte standarde.",
            footer_links_title: "Link-uri Rapide",
            
            // Chatbot
            chat_welcome: "Bună! Cu ce te pot ajuta astăzi?",
            chat_placeholder: "Scrie un mesaj...",
            chat_response1: "Un agent NIDO vă va contacta în curând. Vă rugăm să lăsați numărul de telefon.",
            chat_response2: "Proprietățile noastre sunt actualizate zilnic. Doriți să cumpărați sau să închiriați?",
            chat_qr_buy: "Vreau să cumpăr",
            chat_qr_rent: "Vreau să închiriez",
            chat_qr_sell: "Vreau să vând",
            chat_resp_buy: "Excelent! Căutați un apartament sau o casă?",
            chat_resp_rent: "Avem oferte atractive pentru închiriere. Ce buget lunar aveți?",
            chat_resp_sell: "Vă putem ajuta cu evaluarea gratuită a proprietății. Ne puteți lăsa un număr de telefon?"
        },
        en: {
            // Navigation
            nav_home: "Home",
            nav_properties: "Properties",
            nav_services: "Services",
            nav_about: "About",
            nav_contact: "Contact",
            
            // Mobile CTA
            call: "CALL",
            contact_short: "CONTACT",

            // Hero
            hero_headline: "Find the perfect property for you",
            hero_sub: "Premium real estate experience.",
            btn_call_now: "CALL NOW",
            btn_request_offer: "REQUEST OFFER",

            // Properties
            properties_title: "Featured Properties",
            badge_sale: "For Sale",
            badge_rent: "For Rent",
            prop1_desc: "Spacious apartment, fully detached, ideal for families, premium finishes.",
            prop2_desc: "Modern apartment in a new complex, fully furnished and equipped, ready to move in.",
            prop3_desc: "Villa with modern architecture, private yard, quiet area, ideal for living.",
            price_month: "/month",
            btn_details: "Details",
            btn_view_all: "View All Properties",

            // Services
            services_title: "Our Services",
            services_subtitle: "Complete real estate solutions tailored to your needs.",
            service1_title: "Property Sales",
            service1_desc: "We guide you step by step through the sales process to get the best price in optimal time, ensuring a safe and efficient transaction.",
            service2_title: "Property Rentals",
            service2_desc: "We find the ideal tenant for your property or the perfect home for your needs, with secure contracts.",
            service3_title: "Property Evaluation",
            service3_desc: "We offer precise evaluations based on updated market analysis to correctly position your property on the market.",
            service4_title: "Investment Consulting",
            service4_desc: "Dedicated assistance for investors, identifying high-yield opportunities in the Bucharest real estate market.",

            // Lead Capture
            lead_title1: "Looking for a property?",
            lead_title2: "Want to sell quickly?",
            lead_desc: "Our team of experts is ready to offer you the best real estate solutions. Contact us now for a free evaluation or to discuss your next investment.",
            btn_call: "Call Now",
            
            // Form
            form_title: "Request Consultation",
            form_name: "Full Name",
            form_phone: "Phone",
            form_intent: "I want to...",
            form_intent_buy: "Buy",
            form_intent_sell: "Sell",
            form_intent_rent: "Rent",
            btn_submit: "Submit Request",

            // Gallery & Reviews
            gallery_title: "Portfolio & Lifestyle",
            reviews_title: "What Our Clients Say",

            // Location
            location_title: "Our Location",
            btn_directions: "Get Directions",

            // Footer
            footer_desc: "Premium real estate agency in Bucharest. We help you sell, buy or rent properties at the highest standards.",
            footer_links_title: "Quick Links",
            
            // Chatbot
            chat_welcome: "Hello! How can I help you today?",
            chat_placeholder: "Type a message...",
            chat_response1: "A NIDO agent will contact you shortly. Please leave your phone number.",
            chat_response2: "Our properties are updated daily. Are you looking to buy or rent?",
            chat_qr_buy: "I want to buy",
            chat_qr_rent: "I want to rent",
            chat_qr_sell: "I want to sell",
            chat_resp_buy: "Great! Are you looking for an apartment or a house?",
            chat_resp_rent: "We have attractive rental offers. What is your monthly budget?",
            chat_resp_sell: "We can help with a free property evaluation. Can you leave a phone number?"
        }
    };

    // Elements
    const btnRo = document.getElementById('lang-ro');
    const btnEn = document.getElementById('lang-en');
    const htmlLang = document.documentElement;

    // Check localStorage for saved language
    let currentLang = localStorage.getItem('nido_lang') || 'ro';
    
    // Apply initial language
    setLanguage(currentLang);

    // Event Listeners
    if (btnRo && btnEn) {
        btnRo.addEventListener('click', () => setLanguage('ro'));
        btnEn.addEventListener('click', () => setLanguage('en'));
    }

    function setLanguage(lang) {
        if (!translations[lang]) return;

        // Update active class on buttons
        if (lang === 'ro') {
            btnRo.classList.add('active');
            btnEn.classList.remove('active');
        } else {
            btnEn.classList.add('active');
            btnRo.classList.remove('active');
        }

        // Update HTML lang attribute
        htmlLang.setAttribute('lang', lang);

        // Update all elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Update placeholder texts
        const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
        placeholderElements.forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        // Save preference
        localStorage.setItem('nido_lang', lang);
    }

    // 6. Chatbot Logic
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatWindow = document.getElementById('chatbot-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chat-body');
    const qrContainer = document.getElementById('chat-quick-replies');

    if (chatToggle && chatWindow) {
        chatToggle.addEventListener('click', () => {
            chatWindow.classList.toggle('hidden');
        });

        chatClose.addEventListener('click', () => {
            chatWindow.classList.add('hidden');
        });

        function appendUserMsg(text) {
            const userMsg = document.createElement('div');
            userMsg.className = 'chat-msg user-msg';
            userMsg.innerHTML = `<p>${text}</p>`;
            if (qrContainer) {
                chatBody.insertBefore(userMsg, qrContainer);
            } else {
                chatBody.appendChild(userMsg);
            }
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        function appendBotMsg(textKey) {
            setTimeout(() => {
                const current = localStorage.getItem('nido_lang') || 'ro';
                const botMsg = document.createElement('div');
                botMsg.className = 'chat-msg bot-msg';
                botMsg.innerHTML = `<p>${translations[current][textKey]}</p>`;
                
                if (qrContainer) {
                    chatBody.insertBefore(botMsg, qrContainer);
                } else {
                    chatBody.appendChild(botMsg);
                }
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 800);
        }

        function sendMsg() {
            const text = chatInput.value.trim();
            if (!text) return;
            appendUserMsg(text);
            chatInput.value = '';
            
            const replyKey = Math.random() > 0.5 ? 'chat_response1' : 'chat_response2';
            appendBotMsg(replyKey);
        }

        chatSend.addEventListener('click', sendMsg);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMsg();
        });

        // Quick replies
        const quickReplies = document.querySelectorAll('.quick-reply');
        quickReplies.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const text = e.target.textContent;
                const key = e.target.getAttribute('data-i18n');
                appendUserMsg(text);
                
                if (key === 'chat_qr_buy') appendBotMsg('chat_resp_buy');
                else if (key === 'chat_qr_rent') appendBotMsg('chat_resp_rent');
                else if (key === 'chat_qr_sell') appendBotMsg('chat_resp_sell');

                if (qrContainer) qrContainer.style.display = 'none';
            });
        });
    }
});
