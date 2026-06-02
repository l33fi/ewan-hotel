AOS.init({
    once: true,
    duration: 900
});

let currentLang = 'ar';

const roomData = {
    ar: {
        deluxe: {
            img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
            meta: "المميزات: سرير كينج فخم | إنترنت سريع | إطلالة مدينة جزئية",
            title: "الغرفة الفاخرة المطلة على معالم طيبة الطيبة (Deluxe)",
            desc: "غرفة واسعة بمساحة 45 متراً مربعاً مجهزة بأفخم أنواع الأثاث والسجاد الفاخر، تحتوي على شاشة ذكية، آلة صنع القهوة المخصصة، وحمام رخامي متكامل ومصممة لتوفر أعلى مستويات الهدوء والراحة الجسدية والنفسية بعد أداء المناسك."
        },
        executive: {
            img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
            meta: "المميزات: جناح عائلي منفصل | صالة جلوس مستقلة | إطلالة كاملة على الحرم النبوي",
            title: "الجناح التنفيذي العائلي المطل على الساحات النبوية الشريفة",
            desc: "صُمم هذا الجناح بمساحة 85 متراً مربعاً ليلائم العائلات؛ حيث يضم غرفة نوم رئيسية فاخرة، مجلس مستقل لاستقبال الضيوف، وطاولة طعام خاصة، بالإضافة إلى إطلالات مباشرة تمكنكم من تتبع مواقيت الصلوات والروحانية اللحظية من داخل أجنحتكم."
        },
        royal: {
            img: "Room2.png",
            meta: "المميزات: إطلالة مباشرة على الحرم | صالة معيشة مستقلة | ركن مخصص للقهوة",
            title: "جناح طيبة الفاخر المطل على الحرم النبوي الشريف",
            desc: "جناح واسع ومريح بمساحة 70 متراً مربعاً، يجمع بين الأناقة البصرية والراحة الفائقة. يحتوي على غرفة نوم رئيسية بسرير كينج فاخر، صالة جلوس منفصلة ومجهزة بالكامل، ونوافذ كبيرة توفر إطلالة مميزة ومباشرة على ساحات المسجد النبوي الشريف لتعيش الأجواء الروحانية بكل تفاصيلها."
        }
    },
    en: {
        deluxe: {
            img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
            meta: "Features: Luxury King Bed | High-Speed Wi-Fi | Partial City View",
            title: "Deluxe Room with Views of Al Madinah Landmarks",
            desc: "A spacious 45 square meter room equipped with premium furniture and luxurious carpets. It features a smart TV, dedicated coffee machine, and a full marble bathroom, designed to provide the highest levels of peace and comfort."
        },
        executive: {
            img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
            meta: "Features: Separate Family Suite | Independent Living Room | Full Haram View",
            title: "Family Executive Suite Overlooking the Sacred Courtyards",
            desc: "Designed at 85 square meters to perfectly accommodate families. It features a master bedroom, an independent living space for guests, and a private dining table, along with direct views to follow prayer times from your suite."
        },
        royal: {
            img: "Room2.png",
            meta: "Features: Direct Prophet's Mosque View | Separate Living Room | Dedicated Coffee Station",
            title: "Tayba Luxury Suite with Direct Haram View",
            desc: "A spacious 70 square meter suite blending elegant architecture with ultimate comfort. It features a master bedroom with a luxury king bed, a fully furnished independent living area, and large windows offering direct views of the Prophet's Mosque courtyards to experience the spiritual atmosphere."
        }
    }
};

const translations = {
    ar: {
        pageTitle: "فندق إيوان طيبة الفاخر | تجربة إقامة روحانية فاخرة",
        navBrand: "إيوان طَيْبَة",
        lnkAbout: "عن الفندق",
        lnkRooms: "الأجنحة والغرف",
        lnkDining: "المطاعم الفاخرة",
        lnkBooking: "الحجز الإلكتروني",
        navBookBtn: "احجز إقامتك الآن",
        heroBadge: "على بعد خطوات من المسجد النبوي الشريف",
        heroTitle1: "حيث تلتقي",
        heroTitle2: "الروحانية والرفاهية",
        heroDesc: "استمتع بإقامة استثنائية في قلب المدينة المنورة، واستيقظ على الإطلالات البانورامية الساحرة لساحات الحرم الشريف الشاسعة، مع تجربة كرم الضيافة الأصيل الممتد عبر الأجيال.",
        heroBtn1: "التأكد من التوفر والأسعار",
        heroBtn2: "اكتشف الخيارات الملكية",
        aboutTitle: "ملاذك السكني الفاخر بطيبة الطيبة",
        aboutDesc: "يقع فندق إيوان طيبة الفاخر في المنطقة المركزية الشمالية المواجهة لساحات الحرم النبوي. تم تصميم كل ركن في الفندق بدقة متناهية ليعكس الطراز المعماري الإسلامي الرفيع، مدمجاً بأحدث التقنيات ووسائل الراحة ليوفر لضيوف الرحمن والزوار تجربة سكنية ممتلئة بالهدوء والسلام النفسي.",
        aboutQuote: '"نحن لا نقدم مجرد غرف للإقامة؛ بل نهيئ لكِ ولعائلتك أجواءً إيمانية مريحة، متكاملة بخدمات الكونسيرج الفاخرة وخدمة الغرف على مدار الساعة."',
        cardBadge: "امتيازات حصرية لضيوفنا",
        cardTitle: "استقبال بالقهوة السعودية الفاخرة والتمر العجوة",
        cardDesc: "منذ لحظة وصولك الأولى إلى بهو الفندق، ستختبر عراقة الحفاوة والترحيب بالبخور والقهوة الفاخرة المنعشة.",
        roomsHeading: "الأجنحة والغرف البانورامية",
        roomsSubheading: "انقري فوق الفئة لتستكشفي تفاصيل الأثاث والإطلالة المباشرة على ساحات المسجد النبوي",
        btnDeluxe: "الغرفة الفاخرة (Deluxe)",
        btnExecutive: "جناح تنفيذي عائلي",
        btnRoyal: "جناح طيبة الفاخر",
        diningHeading: "تذوق أشهى المأكولات العالمية والحجازية",
        diningSubheading: "مطاعم حائزة على جوائز عالمية لتقديم بوفيهات ممتدة تلائم أذواق ضيوفنا الكرام من جميع دول العالم",
        dinTitle1: 'مطعم "الروضة" الشرقي',
        dinDesc1: "يقدم تشكيلة غنية وفخمة من المأكولات الشرقية، الطواجن العربية الأصيلة، والمخبوزات الحجازية الساخنة يومياً في بوفيه الإفطار والعشاء.",
        dinTitle2: 'مقهى "المَجْلس" بالبهو',
        dinDesc2: "مكانك المثالي للاسترخاء واحتساء أفخم أنواع الشاي والقهوة المختصة والتمور الفاخرة، مع إطلالة هادئة ومريحة وتصميم تراثي جذاب.",
        dinTitle3: "خدمات التوصيل الفاخرة",
        dinDesc3: "نوفر سيارات خاصة فاخرة وسائقين مؤهلين لتأمين تنقلاتك من وإلى مطار الأمير محمد بن عبدالعزيز الدولي ومحطة قطار الحرمين السريع بآمان وسرعة.",
        bookHeading: "بوابة الحجز والتأكيد اللحظي",
        bookSubheading: "اضمن إقامتك المباشرة والآمنة الآن بأفضل الأسعار المتاحة وبدون رسوم مخفية",
        lblCheckin: "تاريخ تسجيل الوصول",
        lblCheckout: "تاريخ تسجيل المغادرة",
        lblRoomtype: "نوع الجناح أو الغرفة المطلوبة",
        lblAdults: "عدد الضيوف البالغين",
        lblChildren: "عدد الأطفال",
        lblName: "اسم الضيف الكامل (كما في جواز السفر / الهوية)",
        guestNamePlaceholder: "مثال: فرح حسين عيسى",
        submitBookBtn: "تأكيد الحجز اللحظي الآمن",
        successHeading: "مبارك، تم تأكيد حجزكِ بنجاح!",
        successCode: "رقم تأكيد الحجز الإلكتروني: ET-2026-9843",
        successResetBtn: "تعديل البيانات أو إجراء حجز آخر",
        footerRightTitle: "فندق إيوان طيبة الفاخر",
        footerRightDesc: "المنطقة المركزية الشمالية، على بعد 50 متراً من ساحات الحرم النبوي",
        footerLeft: "© 2026 فندق إيوان طيبة. جميع الحقوق محفوظة لضيوف الرحمن.",
        optDeluxe: "غرفة فارخة مطلة على المدينة (Deluxe Room)",
        optExecutive: "جناح تنفيذي عائلي مطل على الحرم (Executive Suite)",
        optRoyal: "جناح طيبة الفاخر المطل على الحرم (Tayba Luxury Suite)"
    },
    en: {
        pageTitle: "Ewan Tayba Luxury Hotel | Sacred & Premium Stay Experience",
        navBrand: "EWAN TAYBA",
        lnkAbout: "About",
        lnkRooms: "Rooms & Suites",
        lnkDining: "Dining",
        lnkBooking: "Reservation",
        navBookBtn: "Book Your Stay",
        heroBadge: "Steps Away From The Prophet's Mosque",
        heroTitle1: "Where Spirituality",
        heroTitle2: "Meets Luxury",
        heroDesc: "Experience an exceptional stay in the heart of Madinah. Wake up to panoramic views of the Prophet's Holy Mosque courtyards with authentic hospitality.",
        heroBtn1: "Check Availability",
        heroBtn2: "Discover Royal Options",
        aboutTitle: "Your Luxury Sanctuary in Al Madinah",
        aboutDesc: "Located in the Northern Central Area facing the Prophet's Mosque. Every corner is meticulously designed to reflect elegant Islamic architecture combined with modern amenities to provide maximum peace and tranquility.",
        aboutQuote: '"We do not just offer rooms; we create a comfortable spiritual atmosphere for you and your family, complete with premium concierge and 24/7 room service."',
        cardBadge: "Exclusive Guest Privileges",
        cardTitle: "Traditional Saudi Coffee & Ajwa Dates Welcome",
        cardDesc: "From your very first moment in the lobby, experience the rich heritage of warm hospitality with premium incense and fresh luxury coffee.",
        roomsHeading: "Panoramic Rooms & Suites",
        roomsSubheading: "Click on a category to explore room features and direct views of the Prophet's Mosque courtyards",
        btnDeluxe: "Deluxe Room",
        btnExecutive: "Family Executive Suite",
        btnRoyal: "Tayba Luxury Suite",
        diningHeading: "Savor International & Hijazi Delicacies",
        diningSubheading: "Award-winning restaurants serving extensive buffets tailored to our guests from all around the world",
        dinTitle1: 'Al Rawdah Restaurant',
        dinDesc1: "Offers a rich selection of oriental dishes, authentic Arabic stews, and fresh Hijazi bread daily for breakfast and dinner buffets.",
        dinTitle2: 'Al Majlis Lobby Lounge',
        dinDesc2: "The perfect spot to unwind and enjoy premium teas, specialty coffees, and luxury dates in a calm heritage setting.",
        dinTitle3: "Chauffeur & Luxury Transport",
        dinDesc3: "We provide private luxury cars and professional drivers to secure your transfers to and from the airport and Haramain High-Speed Railway station.",
        bookHeading: "Instant Booking Portal",
        bookSubheading: "Secure your reservation instantly at the best available rates with no hidden fees",
        lblCheckin: "Check-In Date",
        lblCheckout: "Check-Out Date",
        lblRoomtype: "Room or Suite Type",
        lblAdults: "Adults",
        lblChildren: "Children",
        lblName: "Full Guest Name (as in Passport / ID)",
        guestNamePlaceholder: "e.g., Farah Hussain",
        submitBookBtn: "Secure Instant Confirmation",
        successHeading: "Congratulations, Your Booking is Confirmed!",
        successCode: "Electronic Booking Confirmation: ET-2026-9843",
        successResetBtn: "Modify Data or Make Another Booking",
        footerRightTitle: "Ewan Tayba Luxury Hotel",
        footerRightDesc: "Northern Central Area, 50 meters from the Prophet's Mosque courtyards",
        footerLeft: "© 2026 Ewan Tayba Hotel. All rights reserved.",
        optDeluxe: "Deluxe Room (City View)",
        optExecutive: "Executive Suite (Haram View)",
        optRoyal: "Tayba Luxury Suite (Haram View)"
    }
};

function toggleLanguage() {
    currentLang = (currentLang === 'ar') ? 'en' : 'ar';
    document.getElementById('lang-btn').innerText = (currentLang === 'ar') ? 'English' : 'العربية';
    
    const htmlTag = document.documentElement;
    if (currentLang === 'en') {
        htmlTag.setAttribute('dir', 'ltr');
        htmlTag.setAttribute('lang', 'en');
        htmlTag.classList.remove('scroll-smooth');
        document.getElementById('nav-links').classList.remove('space-x-reverse');
        document.getElementById('nav-links').classList.add('space-x-8');
    } else {
        htmlTag.setAttribute('dir', 'rtl');
        htmlTag.setAttribute('lang', 'ar');
        document.getElementById('nav-links').classList.remove('space-x-8');
        document.getElementById('nav-links').classList.add('space-x-reverse');
    }

    updateDOMTexts();
    switchRoomTab('deluxe');
}

function updateDOMTexts() {
    const langData = translations[currentLang];
    
    document.getElementById('page-title').innerText = langData.pageTitle;
    document.getElementById('nav-brand').innerText = langData.navBrand;
    document.getElementById('lnk-about').innerText = langData.lnkAbout;
    document.getElementById('lnk-rooms').innerText = langData.lnkRooms;
    document.getElementById('lnk-dining').innerText = langData.lnkDining;
    document.getElementById('lnk-booking').innerText = langData.lnkBooking;
    document.getElementById('nav-book-btn').innerText = langData.navBookBtn;
    
    document.getElementById('hero-badge').innerText = langData.heroBadge;
    document.getElementById('hero-title-1').innerText = langData.heroTitle1;
    document.getElementById('hero-title-2').innerText = langData.heroTitle2;
    document.getElementById('hero-desc').innerText = langData.heroDesc;
    document.getElementById('hero-btn-1').innerText = langData.heroBtn1;
    document.getElementById('hero-btn-2').innerText = langData.heroBtn2;
    
    document.getElementById('about-title').innerText = langData.aboutTitle;
    document.getElementById('about-desc').innerText = langData.aboutDesc;
    document.getElementById('about-quote').innerText = langData.aboutQuote;
    document.getElementById('card-badge').innerText = langData.cardBadge;
    document.getElementById('card-title').innerText = langData.cardTitle;
    document.getElementById('card-desc').innerText = langData.cardDesc;
    
    document.getElementById('rooms-heading').innerText = langData.roomsHeading;
    document.getElementById('rooms-subheading').innerText = langData.roomsSubheading;
    document.getElementById('btn-deluxe').innerText = langData.btnDeluxe;
    document.getElementById('btn-executive').innerText = langData.btnExecutive;
    document.getElementById('btn-royal').innerText = langData.btnRoyal;
    
    document.getElementById('dining-heading').innerText = langData.diningHeading;
    document.getElementById('dining-subheading').innerText = langData.diningSubheading;
    document.getElementById('din-title-1').innerText = langData.dinTitle1;
    document.getElementById('din-desc-1').innerText = langData.dinDesc1;
    document.getElementById('din-title-2').innerText = langData.dinTitle2;
    document.getElementById('din-desc-2').innerText = langData.dinDesc2;
    document.getElementById('din-title-3').innerText = langData.dinTitle3;
    document.getElementById('din-desc-3').innerText = langData.dinDesc3;
    
    document.getElementById('book-heading').innerText = langData.bookHeading;
    document.getElementById('book-subheading').innerText = langData.bookSubheading;
    document.getElementById('lbl-checkin').innerText = langData.lblCheckin;
    document.getElementById('lbl-checkout').innerText = langData.lblCheckout;
    document.getElementById('lbl-roomtype').innerText = langData.lblRoomtype;
    document.getElementById('lbl-adults').innerText = langData.lblAdults;
    document.getElementById('lbl-children').innerText = langData.lblChildren;
    document.getElementById('lbl-name').innerText = langData.lblName;
    document.getElementById('guest-name').placeholder = langData.guestNamePlaceholder;
    document.getElementById('submit-book-btn').innerText = langData.submitBookBtn;
    
    document.getElementById('opt-deluxe').innerText = langData.optDeluxe;
    document.getElementById('opt-executive').innerText = langData.optExecutive;
    document.getElementById('opt-royal').innerText = langData.optRoyal;
    
    document.getElementById('success-heading').innerText = langData.successHeading;
    document.getElementById('success-code').innerText = langData.successCode;
    document.getElementById('success-reset-btn').innerText = langData.successResetBtn;
    
    const footerRight = document.getElementById('footer-right');
    footerRight.children[0].innerText = langData.footerRightTitle;
    footerRight.children[1].innerText = langData.footerRightDesc;
    document.getElementById('footer-left').innerText = langData.footerLeft;
}

function switchRoomTab(roomKey) {
    const contentArea = document.getElementById('room-content-area');
    const imgElement = document.getElementById('room-img-element');
    const data = roomData[currentLang][roomKey];
    
    contentArea.style.opacity = '0';
    contentArea.style.transform = 'translateY(12px)';
    imgElement.style.opacity = '0';
    
    setTimeout(() => {
        imgElement.src = data.img;
        contentArea.innerHTML = `
            <span id="room-meta-txt" class="text-amber-600 font-bold text-sm block mb-1">${data.meta}</span>
            <h3 id="room-title-txt" class="text-2xl font-black text-emerald-900 mb-4">${data.title}</h3>
            <p id="room-desc-txt" class="text-stone-600 leading-relaxed text-base">${data.desc}</p>
        `;
        contentArea.style.opacity = '1';
        contentArea.style.transform = 'translateY(0)';
        imgElement.style.opacity = '1';
    }, 350);

    document.querySelectorAll('.room-tab-btn').forEach(btn => {
        btn.className = "room-tab-btn bg-white text-stone-700 font-bold px-6 py-3 rounded-xl shadow-sm hover:bg-stone-50 transition-all duration-300";
    });
    
    const activeBtn = document.getElementById(`btn-${roomKey}`);
    activeBtn.className = "room-tab-btn bg-emerald-800 text-amber-400 font-bold px-6 py-3 rounded-xl shadow-md transition-all duration-300";
}

function submitHotelBooking() {
    const guestName = document.getElementById('guest-name').value;
    const roomSelect = document.getElementById('room-type-select');
    const roomTypeText = roomSelect.options[roomSelect.selectedIndex].text;
    const checkin = document.getElementById('checkin-date').value;
    const checkout = document.getElementById('checkout-date').value;

    if(!guestName || !checkin || !checkout) {
        const errMsg = (currentLang === 'ar') ? "الرجاء تحديد تواريخ الإقامة وكتابة اسم الضيف بالكامل!" : "Please select dates and enter your full name!";
        alert(errMsg);
        return;
    }

    const msgBox = document.getElementById('success-msg-box');
    if (currentLang === 'ar') {
        msgBox.innerHTML = `أهلاً بكِ يا <span class="font-bold text-emerald-800">${guestName}</span> في رحاب المدينة المنورة، لقد تم تأكيد حجزك على: <span class="font-bold text-emerald-800">${roomTypeText}</span> وبانتظار تشريفكِ لنا للاستمتاع بروحانية الإقامة.`;
    } else {
        msgBox.innerHTML = `Welcome <span class="font-bold text-emerald-800">${guestName}</span> to Al Madinah, your reservation is confirmed for: <span class="font-bold text-emerald-800">${roomTypeText}</span>. We look forward to welcoming you for a peaceful stay.`;
    }

    document.getElementById('hotel-booking-form').classList.add('hidden');
    document.getElementById('booking-success-area').classList.remove('hidden');
}

function resetHotelForm() {
    document.getElementById('hotel-booking-form').reset();
    document.getElementById('booking-success-area').classList.add('hidden');
    document.getElementById('hotel-booking-form').classList.remove('hidden');
}