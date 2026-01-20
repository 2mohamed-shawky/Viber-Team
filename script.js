const translations = {
    ar: {
        "nav-home": "الرئيسية",
        "nav-services": "خدماتنا",
        "nav-products": "المنتجات",
        "nav-jobs": "الوظائف",
        "nav-about": "من نحن",
        "nav-settings": "الإعدادات",
        "home-title": "مرحباً بكم في VIBER TEAM",
        "home-desc": "منصات تجارة إلكترونية احترافية واستراتيجيات نمو رقمي.",
        "featured-products": "منتجات مختارة",
        "view-all": "عرض كل المنتجات",
        "select-lang": "🌐 اللغة",
        "serv-1": "منصات تجارة احترافية",
        "serv-2": "تسريع نمو أعمالك",
        "serv-3": "أدوات رقمية ذكية"
    },

    en: {
        "nav-home": "Home",
        "nav-services": "Services",
        "nav-products": "Products",
        "nav-jobs": "Jobs",
        "nav-about": "About Us",
        "nav-settings": "Settings",
        "home-title": "Welcome to VIBER TEAM",
        "home-desc": "Professional e-commerce platforms & digital growth strategies.",
        "featured-products": "Featured Products",
        "view-all": "View All Products",
        "select-lang": "🌐 Language",
        "serv-1": "Professional Platforms",
        "serv-2": "Business Growth",
        "serv-3": "Smart Digital Tools"
    },

    fr: {
        "nav-home": "Accueil",
        "nav-services": "Services",
        "nav-products": "Produits",
        "nav-jobs": "Emplois",
        "nav-about": "À propos",
        "nav-settings": "Paramètres",
        "home-title": "Bienvenue chez VIBER TEAM",
        "home-desc": "Plateformes e-commerce professionnelles et stratégies de croissance numérique.",
        "featured-products": "Produits en vedette",
        "view-all": "Voir tous les produits",
        "select-lang": "🌐 Langue",
        "serv-1": "Plateformes professionnelles",
        "serv-2": "Croissance de l’entreprise",
        "serv-3": "Outils numériques intelligents"
    }
};


        const products = [
            { id: 1, name: "التالته شمال | اهلاوى - هودي قطن", price: 350, image: "https://www.egymerch.net/cached_images/designer_products/8435/mockup-2-MCtG5Ej0NK.jpeg" },
            { id: 2, name: "بنطلون جينز أزرق كلاسيك", price: 350, image: "https://ofiveegypt.com/cdn/shop/files/np-229382-tommy-hilfiger-jeans-dm0dm20178-ryan-slim-str-bi0152-co-denim-dark-men-0.jpg?v=1759274659&width=720" },
            { id: 3, name: "هودي رمادي رياضي", price: 350, image: "https://i.ebayimg.com/images/g/S10AAOSwkHRjLW-H/s-l960.webp" },
            { id: 4, name: "بنطلون كارجو بيج", price: 350, image: "https://ofiveegypt.com/cdn/shop/files/np-215966-710835172002-khaki-0.jpg?v=1745766991" },
            { id: 5, name: "هودي أوفر سايز أبيض", price: 350, image: "https://i.ebayimg.com/images/g/FIQAAOSwmpxjLW~k/s-l960.webp" },
            { id: 6, name: "بنطلون رياضي أسود", price: 350, image: "https://i.ebayimg.com/images/g/lekAAOSwpSBgs-TC/s-l1600.webp" },
            { id: 7, name: "هودي أسود سادة", price: 350, image: "https://i.ebayimg.com/images/g/fpAAAOSwPChjLW~R/s-l960.webp" },
            { id: 8, name: "بنطلون جينز فاتح (Ice Blue)", price: 350, image: "https://www.mytheresa.com/media/1094/1238/100/b3/P01138500.jpg" },
            { id: 9, name: "هودي أصفر كناري عصري", price: 350, image: "https://i.ebayimg.com/images/g/XnwAAOSwGmRnNgiD/s-l960.webp" },
            { id: 10, name: "بنطلون رياضي رمادي", price: 350, image: "https://i.ebayimg.com/images/g/LA0AAOSwRWJdnrMc/s-l1600.webp" },
            { id: 11, name: "هودي زيتي غامق", price: 350, image: "https://i.ebayimg.com/images/g/nPQAAeSw4JRpDjX1/s-l1600.webp" },
            { id: 12, name: "بنطلون جباردين كحلي", price: 350, image: "https://www.mytheresa.com/media/1094/1238/100/d9/P01046352.jpg" },
            { id: 13, name: "هودي أحمر نبيتي سادة", price: 350, image: "https://i.ebayimg.com/images/g/hQsAAOSw-Gdntr1E/s-l1600.webp" },
            { id: 14, name: "بنطلون تشينو رمادي غامق", price: 350, image: "https://www.mytheresa.com/media/1094/1238/100/e9/P00950094.jpg" },
            { id: 15, name: "هودي سماوي فاتح (Baby Blue)", price: 350, image: "https://ae01.alicdn.com/kf/S3262245801394767afb4d89204315f45T.jpg" }
        ];
        
        const jobData = [
    { 
        id: 'fash',
        img: "https://img.freepik.com/free-photo/medium-shot-women-testing-colours_23-2150538657.jpg?semt=ais_hybrid&w=740&q=80", 
        title: "Fashion Designers", 
        desc: "We are looking for a creative Fashion Designer to design new clothing collections that reflect our brand identity.",
        resp: ["Designing seasonal clothing collections.", "Staying up-to-date with fashion trends and market analysis.", "Collaborating with the production team to transform designs into products."],
        req: ["Experience in fashion design or a relevant degree.", "Proficiency in Adobe Illustrator and Photoshop."]
    },
    { 
        id: 'sewers',
        img: "https://img.freepik.com/premium-photo/tailor-senior-woman-sewing-machine-clothes-fabric-luxury-apparel-creative-design-studio-workshop-atelier-startup-small-business-designer-service-sewer-working-fashion-outfit_590464-126503.jpg?w=360", 
        title: "Sewers", 
        desc: "Professional sewer to transform designs into high-quality clothing pieces.",
        resp: ["Executing designs according to specifications and measurements.", "Maintaining high sewing and finishing quality.", "Adhering to delivery deadlines."],
        req: ["Experience in sewing and garment manufacturing.", "Accuracy and speed in work performance."]
    },
    { 
        id: 'production',
        img: "https://media.istockphoto.com/id/1462139281/photo/two-professional-heavy-industry-engineers-wearing-hard-hats-at-factory-walking-and-discussing.jpg?s=612x612&w=0&k=20&c=FnrNr4HGDxxknumX1o5LYsgaLpH4GjmaNipQ0g7OzRY=", 
        title: "Production Supervisors", 
        desc: "Managing production lines and ensuring product quality and on-time delivery.",
        resp: ["Supervising production line operations.", "Training and guiding sewing teams and technicians.", "Reducing waste and improving production efficiency."],
        req: ["Experience in garment production management.", "Excellent leadership and organizational skills."]
    },
    { 
        id: 'sales',
        img: "https://realbusiness.co.uk/wp-content/uploads/2021/08/sales-manager-role-min-1024x670.jpg", 
        title: "Sales Managers", 
        desc: "Developing sales strategies and increasing revenue.",
        resp: ["Setting sales plans and achieving targets.", "Monitoring sales team performance.", "Building strong relationships with clients."],
        req: ["Experience in sales, preferably in the apparel sector.", "Excellent negotiation skills."]
    },
    { 
        id: 'graphic',
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrKk6zJmBksN1zl66CaxJsScP-QzbEKpnW8w&s", 
        title: "Graphic Designers", 
        desc: "Creating marketing campaigns and attractive promotional materials.",
        resp: ["Designing catalogs and advertisements.", "Translating marketing ideas into visuals.", "Maintaining brand consistency."],
        req: ["Proficiency in Photoshop and Illustrator.", "High creativity and attention to detail."]
    },
    { 
        id: 'financial',
        img: "https://mc-69e30ef4-758e-4371-ac6f-2657-cdn-endpoint.azureedge.net/-/media/IMA/Images/Home/Career-Resources/Roles/Financial-Analyst-sample-pic.ashx?h=1080&w=1620&rev=ae5408f4bd934ffb8d3ac6b3e48d4c36&hash=D589523978668DDDF147DA7A282E82B0", 
        title: "Financial Analysts", 
        desc: "Monitoring the company's financial performance and providing strategic recommendations.",
        resp: ["Analyzing revenue and expenses.", "Preparing financial reports and estimated budgets."],
        req: ["Experience in financial analysis or accounting.", "Proficiency in Microsoft Excel."]
    },
    { 
        id: 'customer',
        img: "https://www.infoprolearning.com/wp-content/uploads/2025/04/TheUltimateChecklistofMust-HaveCustomerServiceSkill.webp", 
        title: "Customer Service", 
        desc: "Communicating with customers and solving their problems efficiently and professionally.",
        resp: ["Responding to customer inquiries.", "Following up on complaints and providing solutions."],
        req: ["Excellent communication skills and patience.", "Ability to work within a team."]
    },
    { 
        id: 'HR',
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3wODBNK_PnbSSD30ah-QScD5PWTWxePuLMQ&s", 
        title: "Human Resources", 
        desc: "Managing recruitment processes and employee affairs.",
        resp: ["Managing interviews and selection.", "Developing company policies.", "Enhancing employee satisfaction."],
        req: ["Experience in Human Resources.", "Strong organizational and leadership skills."]
    }
];
        


        function changeLanguage(lang) {
            document.body.dir = (lang === 'ar') ? 'rtl' : 'ltr';
            document.querySelectorAll('[data-key]').forEach(el => {
                const key = el.getAttribute('data-key');
                if (translations[lang][key]) el.innerText = translations[lang][key];
            });
        }

        function showJobInfo(id) {
            const job = jobData.find(j => j.id === id);
            const content = `
                <h2>${job.title}</h2>
                <p>${job.desc}</p>
                <h3>المسؤوليات:</h3>
                <ul>${job.resp.map(r => `<li>${r}</li>`).join('')}</ul>
                <h3>المتطلبات:</h3>
                <ul>${job.req.map(r => `<li>${r}</li>`).join('')}</ul>
                <button class="btn" onclick="closeJobInfo()">حسناً</button>
            `;
            document.getElementById('job-detail-body').innerHTML = content;
            document.getElementById('job-overlay').style.display = 'block';
        }

        function closeJobInfo() { document.getElementById('job-overlay').style.display = 'none'; }

        function showSection(id) {
            document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            document.getElementById(id).classList.add('active');
            document.getElementById('l-' + id).classList.add('active');
            window.scrollTo(0, 0);
        }

        function renderData() {
            const prodList = document.getElementById('products-list');
            const featuredList = document.getElementById('featured-list');
            const jobsList = document.getElementById('jobs-list');

            products.forEach(p => { prodList.innerHTML += `<div class="product-card"><img src="${p.image}" class="product-image"><h3>${p.name}</h3><p style="color:var(--accent)">${p.price} ج.م</p><button class="btn">🛒</button></div>`; });
            products.slice(0, 3).forEach(p => { featuredList.innerHTML += `<div class="product-card"><img src="${p.image}" class="product-image"><h3>${p.name}</h3></div>`; });
            jobData.forEach(j => { jobsList.innerHTML += `<div class="box"><img src="${j.img}" alt="job"><h3>${j.title}</h3><p>${j.desc}</p><button onclick="showJobInfo('${j.id}')" class="btn">INFO</button></div>`; });
        }
        window.onload = renderData;
