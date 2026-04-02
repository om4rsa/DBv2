// ============================================
// DOLCE BLOSSOM - Interactive Functionality
// ============================================

// --- Cart State ---
let cart = [];

// --- DOM Elements ---
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const startShopping = document.getElementById('startShopping');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const contactForm = document.getElementById('contactForm');
const checkoutBtn = document.getElementById('checkoutBtn');
const spinBtn = document.getElementById('spinBtn');
const luckyName = document.getElementById('luckyName');
const luckyResult = document.getElementById('luckyResult');
const luckyWheel = document.getElementById('luckyWheel');

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Menu ---
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// --- Cart Functions ---
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

if (startShopping) {
    startShopping.addEventListener('click', (e) => {
        e.preventDefault();
        closeCart();
        document.getElementById('flowers').scrollIntoView({ behavior: 'smooth' });
    });
}

function getItemEmoji(name) {
    const n = name.toLowerCase();
    if (n.includes('tulip')) return '🌷';
    if (n.includes('lily') || n.includes('lilies')) return '🌸';
    if (n.includes('rose')) return '🌹';
    if (n.includes('belt') || n.includes('worm') || n.includes('watermelon') || n.includes('blossom mix')) return '🍬';
    if (n.includes('cherry') || n.includes('lollipop')) return '🍭';
    return '🎁';
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price: parseFloat(price), qty: 1 });
    }
    updateCartUI();
    showToast(currentLang === 'ar' ? `تمت إضافة ${name} إلى السلة` : `${name} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        const emptyText = currentLang === 'ar' ? 'سلتك فارغة' : 'Your cart is empty';
        const startShoppingText = currentLang === 'ar' ? 'ابدأ التسوق' : 'Start Shopping';
        cartItems.innerHTML = `
            <div class="cart-empty">
                <span class="cart-empty-icon">🛒</span>
                <p>${emptyText}</p>
                <a href="#flowers" class="btn btn-secondary" onclick="closeCart(); return false;">${startShoppingText}</a>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        let html = '';
        cart.forEach((item, i) => {
            html += `
                <div class="cart-item">
                    <div class="cart-item-emoji">${getItemEmoji(item.name)}</div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">${item.price.toFixed(2)} <img src="ph/Saudi_Riyal_Symbol.svg.png" class="sar-icon" alt="ر.س"></span>
                    </div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQty(${i}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${i}, 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${i})" aria-label="Remove item">&times;</button>
                </div>
            `;
        });
        cartItems.innerHTML = html;
        cartFooter.style.display = 'block';

        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        cartTotal.innerHTML = `${total.toFixed(2)} <img src="ph/Saudi_Riyal_Symbol.svg.png" class="sar-icon" alt="ر.س">`;
    }
}

// --- Add to Cart Buttons ---
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = btn.dataset.price;
        addToCart(name, price);
    });
});

// --- Checkout ---
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        showToast(currentLang === 'ar' ? 'شكرًا لطلبك! 🎉' : 'Thank you for your order! 🎉');
        cart = [];
        updateCartUI();
        closeCart();
    });
}

// --- Toast Notification ---
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// --- Contact Form ---
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast(
        currentLang === 'ar'
            ? 'تم إرسال رسالتك بنجاح! سنعود إليك قريبًا.'
            : 'Message sent successfully! We\'ll get back to you soon.'
    );
    contactForm.reset();
});

// --- Language Switch (EN / AR) ---
const langSwitch = document.getElementById('langSwitch');
const langLabel = document.getElementById('langLabel');
let currentLang = 'en';

const translations = {
    ar: {
        // Nav
        'Home': 'الرئيسية',
        'Flowers': 'الزهور',
        'Candies': 'الحلويات',
        'About': 'من نحن',
        'Contact': 'تواصل معنا',
        // Hero
        'Fresh Flowers & Sweet Treats': 'زهور طازجة وحلويات شهية',
        'Where': 'حيث تلتقي',
        'Blossoms': 'الأزهار',
        'Meet': 'مع',
        'Sweetness': 'الحلاوة',
        'Handpicked flowers and handcrafted sour candies to brighten every moment. From elegant bouquets to tangy delights, we bring joy to your doorstep.': 'زهور منتقاة بعناية وحلويات حامضة مصنوعة يدويًا لتبهج كل لحظة. من الباقات الأنيقة إلى النكهات المنعشة، نوصّل الفرح إلى باب منزلك.',
        'Shop Flowers': 'تسوّق الزهور',
        'Shop Candies': 'تسوّق الحلويات',
        // Features
        'Free Delivery': 'توصيل مجاني',
        'Made with Love': 'مصنوع بحب',
        'Handcrafted products': 'منتجات يدوية',
        'Premium Quality': 'جودة عالية',
        'Always fresh & delicious': 'طازجة وشهية دائمًا',
        '24/7 Support': 'دعم على مدار الساعة',
        "We're here to help": 'نحن هنا لمساعدتك',
        // Flowers Section
        'Our Collection': 'مجموعتنا',
        'Beautiful': 'أجمل',
        'Fresh, hand-picked blooms arranged with care and delivered with love': 'أزهار طازجة منتقاة بعناية، تُنسَّق بحب وتُسلَّم بكل اهتمام.',
        'Popular': 'الأكثر طلبًا',
        'New': 'جديد',
        'Best Seller': 'الأكثر مبيعًا',
        'Tulip Bouquet 🌷': 'باقة توليب 🌷',
        '🌷 Gorgeous pink tulips that radiate elegance and softness. A perfect way to add beauty and warmth to any moment! ✨': '🌷 توليب وردي رائع يشعّ بالأناقة والنعومة. طريقة مثالية لإضافة الجمال والدفء لأي لحظة! ✨',
        'Lily Bundle 🌸': 'باقة الزنبق 🌸',
        '🌿 Elegant & fragrant lilies in dreamy pink and white tones. A touch of magic for every occasion! 💫': '🌿 زنبق أنيق وعطره بدرجات وردية وبيضاء حالمة. لمسة سحرية لكل مناسبة! 💫',
        'Rose Bouquet 🌹': 'باقة الجوري 🌹',
        '❤️ A dozen premium long-stem red roses — the timeless symbol of love & romance. Say it with roses! 💐': '❤️ دزينة من الجوري الأحمر الفاخر طويل الساق — رمز الحب والرومانسية الخالد. عبّر بالورد! 💐',
        'Add to Cart': 'أضف إلى السلة',
        // Candies Section
        'Sweet Treats': 'حلوياتنا',
        'Our Sweets': 'حلوياتنا',
        'Handcrafted candy experiences that bring joy to every bite': 'تجارب حلوى مصنوعة يدويًا تجلب السعادة مع كل قضمة',
        'Fan Favorite': 'المفضلة لدى الجميع',
        'Lucky Scoop 🍨': 'سكوب الحظ 🍨',
        '🎲 Test your luck with every scoop! A surprise mix of candies in exciting flavors & colors. Every scoop is a new adventure! 🍬🎉': '🎲 اختبر حظك مع كل سكوب! مزيج مفاجئ من الحلويات بنكهات وألوان مثيرة. كل سكوب مغامرة جديدة! 🍬🎉',
        'Blossom Box 🎁': 'بلوسوم بوكس 🎁',
        '🌺 A curated candy experience! Hand-picked sweets in various flavors & shapes with delicious dipping sauces. Mix, match & enjoy! Perfect as a gift or for sharing sweet moments 💝🍭': '🌺 تجربة حلوى مميزة! حلويات مختارة بعناية بنكهات وأشكال متنوعة مع صوصات لذيذة للغمس. امزج، جرّب واستمتع! هدية مثالية أو لمشاركة أحلى اللحظات 💝🍭',
        // About
        'Our Story': 'قصتنا',
        'About ': 'عن ',
        'Dolce Blossom': 'دولتشي بلوسوم',
        'Born from a love of beautiful flowers and sweet treats, Dolce Blossom is your one-stop shop for brightening someone\'s day. We believe that the combination of fresh blooms and handcrafted sour candies creates the perfect gift for any occasion.': 'وُلدت دولتشي بلوسوم من حب الزهور الجميلة والحلويات الشهية، لتكون وجهتك المتكاملة لإسعاد من تحب. نؤمن أن الجمع بين الأزهار الطازجة والحلويات الحامضة المصنوعة يدويًا يصنع الهدية المثالية لكل مناسبة.',
        'Every bouquet is hand-arranged by our talented florists, and every candy is crafted with the finest ingredients. We take pride in delivering happiness, one blossom and one candy at a time.': 'كل باقة ينسّقها خبراء الزهور لدينا يدويًا، وكل حلوى تُحضَّر بأجود المكونات. نفخر بتوصيل السعادة، زهرةً وحلوى في كل مرة.',
        'Happy Customers': 'عملاء سعداء',
        'Arrangements': 'تنسيقات',
        'Candy Flavors': 'نكهات الحلوى',
        // Testimonials
        'Reviews': 'التقييمات',
        'What Our Customers Say': 'ماذا يقولون العملاء عنا',
        '"The tulips were absolutely stunning and lasted over two weeks! And the sour belts are dangerously addictive. Best combo ever!"': '"التوليب يهبل مرّة وقعد أكثر من أسبوعين! والحلاو الحامض لذيذ مرّة. أفضل توليفة بدون منازع."',
        '"Ordered the rose bouquet and Blossom Mix Box for my mom\'s birthday. She was thrilled! The packaging was gorgeous too."': '"طلبت باقة الجوري وصندوق بلوسوم ميكس لعيد ميلاد أمي. مرّة انبسطت، والتغليف كان بعد مرّة مرتب."',
        '"Dolce Blossom never disappoints! The lilies smell heavenly and the sour worms are my kids\' absolute favorite treat."': '"دولتشي بلوسوم ما يخيب أبدًا! ريحة الزنبق خيال، والحلاو الحامض هو المفضل عند عيالي."',
        'Verified Buyer': 'عميل موثّق',
        'Sarah M.': 'العنزي',
        'James L.': 'الشمري',
        'Emma T.': 'العتيبي',
        'S': 'ر',
        'J': 'ج',
        'E': 'س',
        // Contact
        'Get in Touch': 'خلّنا على تواصل',
        'We’re Here to Help': 'حنا هنا نساعدك',
        'Have questions or special requests? We\'d love to hear from you!': 'هل لديك أسئلة أو طلبات خاصة؟ يسعدنا التواصل معك!',
        'Your Name': 'اسمك',
        'Enter your name': 'أدخل اسمك',
        'Your Email': 'بريدك الإلكتروني',
        'Enter your email': 'أدخل بريدك الإلكتروني',
        'Subject': 'الموضوع',
        'How can we help?': 'كيف يمكننا مساعدتك؟',
        'Message': 'الرسالة',
        'Tell us what you need...': 'أخبرنا ما تحتاج...',
        'Send Message': 'إرسال الرسالة',
        'Visit Us': 'زورونا',
        '123 Blossom Street': '123 شارع بلوسوم',
        'Flower District, FL 33101': 'حي الزهور، FL 33101',
        'Call Us': 'اتصل بنا',
        'Mon - Sat, 9am - 7pm': 'الاثنين - السبت، 9 ص - 7 م',
        'Email Us': 'راسلنا',
        // Footer
        'Quick Links': 'روابط سريعة',
        'Shop': 'تسوّق',
        'About Us': 'من نحن',
        'Tulips': 'توليب',
        'Lilies': 'زنبق',
        'Roses': 'جوري',
        'Bouquets': 'باقات',
        'Follow Us': 'تابعنا',
        'Where blooms meet sweetness. Spreading joy with flowers and sweets since 2026.': 'حيث تلتقي الأزهار بالحلاوة. ننشر الفرح بالزهور والحلويات منذ 2026.',
        '© 2026 Dolce Blossom. All rights reserved. Crafted with love.': '© 2026 دولتشي بلوسوم. جميع الحقوق محفوظة. صُنع بحب.',
        // Cart
        'Your Cart': 'سلتك',
        'Your cart is empty': 'سلتك فارغة',
        'Start Shopping': 'ابدأ التسوق',
        'Total:': 'المجموع:',
        'Checkout': 'إتمام الشراء',
        // Lucky Draw
        'Lucky Draw': 'سحب الحظ',
        'Spin &': 'اسحب و',
        'Win': 'اربح',
        'Spin & Win': 'اسحب واربح',
        'Enter your name, spin the wheel, and you might get your invoice for free!': 'اكتب اسمك واسحب العجلة، ويمكن تكون فاتورتك مجانية!',
        'Enter your name to spin': 'اكتب اسمك للسحب',
        'Spin the Wheel': 'اسحب العجلة',
        'Result will appear here.': 'النتيجة راح تظهر هنا.',
        'Free Invoice': 'فاتورتك مجانية',
        '10% Off': 'خصم 10%',
        'Free Delivery': 'توصيل مجاني',
        'Try Again': 'حاول مرة ثانية',
        'Sweet Gift': 'هدية حلوى',
        '5% Off': 'خصم 5%',
        'Lucky Next Time': 'الحظ المرة الجاية',
        'Bonus Treat': 'حلوى إضافية',
    }
};

// Store original English text
const originalTexts = new Map();

function collectTextNodes(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) {
        const text = walker.currentNode.textContent.trim();
        if (text) nodes.push(walker.currentNode);
    }
    return nodes;
}

function switchLanguage() {
    const html = document.documentElement;

    if (currentLang === 'en') {
        // Switch to Arabic
        currentLang = 'ar';
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        langLabel.textContent = 'EN';

        // Translate all visible text
        document.querySelectorAll('h1, h2, h3, h4, h5, p, span, a, button, label, li, .product-badge').forEach(el => {
            // Skip elements inside script/style
            if (el.closest('script') || el.closest('style')) return;

            el.childNodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const rawText = node.textContent;
                    const trimmedText = rawText.trim();
                    if (trimmedText && translations.ar[trimmedText]) {
                        if (!originalTexts.has(node)) {
                            originalTexts.set(node, node.textContent);
                        }
                        node.textContent = rawText.replace(trimmedText, translations.ar[trimmedText]);
                    }
                }
            });

            // Translate placeholders
            if (el.placeholder && translations.ar[el.placeholder]) {
                if (!originalTexts.has(el)) {
                    originalTexts.set(el, el.placeholder);
                }
                el.placeholder = translations.ar[el.placeholder];
            }
        });

        // Translate input placeholders
        document.querySelectorAll('input, textarea').forEach(el => {
            if (el.placeholder && translations.ar[el.placeholder]) {
                if (!originalTexts.has(el)) {
                    originalTexts.set(el, el.placeholder);
                }
                el.placeholder = translations.ar[el.placeholder];
            }
        });

        // Feature: Free delivery amount (keep currency as image)
        const freeDeliveryText = document.querySelector('.features-bar .feature p');
        if (freeDeliveryText) {
            freeDeliveryText.innerHTML = 'للطلبات اللي فوق 50 <img src="ph/Saudi_Riyal_Symbol.svg.png" class="sar-icon" alt="﷼">';
        }

        // Contact title with highlighted word
        const contactTitle = document.querySelector('.contact-section .section-header h2');
        if (contactTitle) {
            contactTitle.innerHTML = 'خلّنا على <span class="highlight">تواصل</span>';
        }

        // Candies title with highlighted word
        const candiesTitle = document.querySelector('.candies-section .section-header h2');
        if (candiesTitle) {
            candiesTitle.innerHTML = 'حلويات <span class="highlight">لذيذة</span>';
        }

        // Testimonials title (keep highlight on "العملاء")
        const testimonialsTitle = document.querySelector('.testimonials-section .section-header h2');
        if (testimonialsTitle) {
            testimonialsTitle.innerHTML = 'ماذا يقولون <span class="highlight">العملاء</span> عنا';
        }

        // Lucky draw title with highlight
        const luckyTitle = document.querySelector('.lucky-section .section-header h2');
        if (luckyTitle) {
            luckyTitle.innerHTML = 'اسحب و <span class="highlight">اربح</span>';
        }

        updateWheelLabels();

    } else {
        // Switch back to English
        currentLang = 'en';
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        langLabel.textContent = 'عربي';

        // Restore original text
        originalTexts.forEach((originalText, node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                node.textContent = originalText;
            } else if (node.placeholder !== undefined) {
                node.placeholder = originalText;
            }
        });

        // Feature: Free delivery amount (keep currency as image)
        const freeDeliveryText = document.querySelector('.features-bar .feature p');
        if (freeDeliveryText) {
            freeDeliveryText.innerHTML = 'On orders over 50 <img src="ph/Saudi_Riyal_Symbol.svg.png" class="sar-icon" alt="﷼">';
        }

        // Contact title with highlighted word
        const contactTitle = document.querySelector('.contact-section .section-header h2');
        if (contactTitle) {
            contactTitle.innerHTML = 'Get in <span class="highlight">Touch</span>';
        }

        // Candies title with highlighted word
        const candiesTitle = document.querySelector('.candies-section .section-header h2');
        if (candiesTitle) {
            candiesTitle.innerHTML = 'Delicious <span class="highlight">Sweets</span>';
        }

        // Testimonials title (keep highlight on "Customers")
        const testimonialsTitle = document.querySelector('.testimonials-section .section-header h2');
        if (testimonialsTitle) {
            testimonialsTitle.innerHTML = 'What Our <span class="highlight">Customers</span> Say';
        }

        // Lucky draw title with highlight
        const luckyTitle = document.querySelector('.lucky-section .section-header h2');
        if (luckyTitle) {
            luckyTitle.innerHTML = 'Spin & <span class="highlight">Win</span>';
        }

        updateWheelLabels();
    }
}

langSwitch.addEventListener('click', switchLanguage);

// --- Lucky Draw Wheel ---
const wheelSegments = [
    { id: 'free', en: 'Free Invoice', ar: 'فاتورتك مجانًا' },
    { id: '10', en: '10% Off', ar: 'خصم 10%' },
    { id: 'delivery', en: 'Free Delivery', ar: 'توصيل علينا' },
    { id: 'try', en: 'Try Again', ar: 'جرّب مرة ثانية' },
    { id: 'gift', en: 'Sweet Gift', ar: 'هدية حلوة' },
    { id: '5', en: '5% Off', ar: 'خصم 5%' },
    { id: 'next', en: 'Lucky Next Time', ar: 'جرب حظك المرة الجاية' },
    { id: 'bonus', en: 'Bonus Treat', ar: 'حلاوة زيادة' }
];

let wheelRotation = 0;
let isSpinning = false;
const luckyWinnerName = 'ريم العنزي';
const wheelOffset = -22.5;
const funnyMessages = {
    ar: [
        'حظ أوفر يا وحش 😂🍀',
        'اليوم مو يومك.. بكرا أحلى 😅✨',
        'يا كثر الحظ بس اليوم مو نصيبك 😜🎯',
        'الدنيا حظوظ.. جرّب مرة ثانية 😉✨',
        'اللي يفوز اليوم بكرا يعزم 😅🍔',
        'خذها بروح حلوة.. حظك قريب 😂🍀'
    ],
    en: [
        'Better luck next time 😂🍀',
        'Try again 😅✨',
        'Snack time instead 😜🍿',
        'Luck is taking a nap today 😹🌀',
        'Not your day… tomorrow will be better 😅🎯'
    ]
};

function normalizeName(value) {
    return value.replace(/\s+/g, ' ').trim();
}

function updateWheelLabels() {
    if (!luckyWheel) return;
    const labels = luckyWheel.querySelectorAll('span');
    labels.forEach((label, i) => {
        const segment = wheelSegments[i];
        if (!segment) return;
        label.textContent = currentLang === 'ar' ? segment.ar : segment.en;
    });
}

updateWheelLabels();

if (spinBtn && luckyWheel) {
    spinBtn.addEventListener('click', () => {
        if (isSpinning) return;
        const name = luckyName ? luckyName.value.trim() : '';

        if (!name) {
            showToast(currentLang === 'ar' ? 'اكتب اسمك قبل السحب' : 'Please enter your name to spin.');
            if (luckyName) luckyName.focus();
            return;
        }

        isSpinning = true;
        spinBtn.disabled = true;
        spinBtn.style.opacity = '0.7';
        if (luckyResult) {
            luckyResult.textContent = currentLang === 'ar' ? 'جاري السحب...' : 'Spinning...';
        }

        const segmentCount = wheelSegments.length;
        const segmentAngle = 360 / segmentCount;
        const spins = 4 + Math.floor(Math.random() * 3);
        const currentNormalized = ((wheelRotation % 360) + 360) % 360;
        const normalizedName = normalizeName(name);
        const freeIndex = 0;
        const tryAgainIndex = 3;
        const luckyNextIndex = 6;

        let targetIndex = freeIndex;
        if (normalizedName !== luckyWinnerName) {
            targetIndex = Math.random() < 0.65 ? luckyNextIndex : tryAgainIndex;
        }

        const targetCenter = (wheelOffset + targetIndex * segmentAngle + segmentAngle / 2 + 360) % 360;
        const targetNormalized = (360 - targetCenter + 360) % 360;
        const delta = (targetNormalized - currentNormalized + 360) % 360;

        wheelRotation += spins * 360 + delta;
        luckyWheel.style.transform = `rotate(${wheelRotation}deg)`;

        setTimeout(() => {
            const normalized = ((wheelRotation % 360) + 360) % 360;
            const theta = (360 - normalized + 360) % 360;
            const adjusted = (theta - wheelOffset + 360) % 360;
            const index = Math.floor(adjusted / segmentAngle) % segmentCount;
            const segment = wheelSegments[index];
            if (luckyResult) {
                if (segment.id === 'free') {
                    luckyResult.textContent =
                        currentLang === 'ar'
                            ? `مبروك يا ${name}! فاتورتك مجانية يا بطلة 🎉🧾`
                            : `Congrats ${name}! Your invoice is free 🎉🧾`;
                } else {
                    const isTry = segment.id === 'try';
                    if (currentLang === 'ar') {
                        const msg = funnyMessages.ar[Math.floor(Math.random() * funnyMessages.ar.length)];
                        luckyResult.textContent = msg;
                    } else {
                        const msg = funnyMessages.en[Math.floor(Math.random() * funnyMessages.en.length)];
                        luckyResult.textContent = msg;
                    }
                }
            }

            isSpinning = false;
            spinBtn.disabled = false;
            spinBtn.style.opacity = '1';
        }, 4000);
    });
}

// --- Scroll Reveal Animation ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .testimonial-card, .contact-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
