// EventsGuide JavaScript functionality

// Language and translations
const translations = {
    en: {
        // Navigation
        home: "Home",
        events: "Events",
        about: "About",
        contact: "Contact",
        
        // Hero Section
        heroTitle1: "Discover Amazing Local Events",
        heroDesc1: "Join thousands of people discovering incredible experiences right in your neighborhood. From concerts to workshops, find your next adventure.",
        heroButton1: "Start Exploring",
        
        heroTitle2: "Connect Through Shared Passions",
        heroDesc2: "Meet like-minded people and build lasting connections through events that celebrate your interests and hobbies.",
        heroButton2: "Find Your Community",
        
        heroTitle3: "Create Unforgettable Memories",
        heroDesc3: "From intimate workshops to grand celebrations, every event is an opportunity to create stories worth sharing.",
        heroButton3: "Make Memories",
        
        // Sections
        featuredEvents: "Featured Events",
        featuredEventsDesc: "Discover the most popular events happening this week",
        exploreCategories: "Explore Categories",
        exploreCategoriesDesc: "Find events that match your interests and passions",
        trendingNow: "Trending Now",
        trendingNowDesc: "Don't miss out on these amazing upcoming events",
        discoverAllEvents: "Discover All Events",
        
        // Categories
        musicShows: "Music & Shows",
        artsCulture: "Arts & Culture",
        sportsFitness: "Sports & Fitness",
        familyFun: "Family Fun",
        foodDrink: "Food & Drink",
        networking: "Networking",
        
        // Footer
        footerDesc: "Your ultimate companion for discovering extraordinary local events and unforgettable experiences in your city.",
        quickLinks: "Quick Links",
        browseEvents: "Browse Events",
        aboutUs: "About Us",
        submitEvent: "Submit Event",
        categories: "Categories",
        music: "Music",
        culture: "Culture",
        sports: "Sports",
        food: "Food",
        getInTouch: "Get in Touch",
        footerCopyright: "Crafted with ❤️ for amazing experiences.",
        
        // Events Page
        discoverEvents: "Discover Events",
        discoverEventsDesc: "Find your next amazing experience in the city",
        findPerfectEvent: "Find Your Perfect Event",
        findPerfectEventDesc: "Use our smart filters to discover events tailored to your interests",
        searchPlaceholder: "Search events, locations, or keywords...",
        allCategories: "All Categories",
        reset: "Reset",
        availableEvents: "Available Events",
        noEventsFound: "No events found",
        noEventsDesc: "Try adjusting your search criteria or browse all categories to discover amazing events.",
        browseAllEvents: "Browse All Events",
        
        // Event Details
        eventGallery: "Event Gallery",
        aboutThisEvent: "About This Event",
        eventDetails: "Event Details",
        addToCalendar: "Add to Calendar",
        shareEvent: "Share Event",
        eventLocation: "Event Location",
        youMightAlsoLike: "You Might Also Like",
        youMightAlsoLikeDesc: "Discover more events in the same category",
        
        // About Page
        aboutEventsGuide: "About EventsGuide",
        aboutDesc: "Connecting communities through extraordinary experiences",
        ourMission: "Our Mission",
        ourVision: "Our Vision",
        meetOurTeam: "Meet Our Team",
        meetOurTeamDesc: "The passionate people behind EventsGuide",
        ourValues: "Our Values",
        ourValuesDesc: "The principles that guide everything we do",
        
        // Contact Page
        getInTouchTitle: "Get In Touch",
        getInTouchDesc: "We'd love to hear from you. Let's start a conversation!",
        sendMessage: "Send us a Message",
        sendMessageDesc: "Have a question, suggestion, or want to partner with us? We're here to help and would love to hear from you.",
        firstName: "First Name",
        lastName: "Last Name",
        emailAddress: "Email Address",
        subject: "Subject",
        message: "Message",
        sendMessageBtn: "Send Message",
        contactInformation: "Contact Information",
        visitUs: "Visit Us",
        callUs: "Call Us",
        emailUs: "Email Us",
        officeHours: "Office Hours",
        connectWithUs: "Connect With Us",
        connectDesc: "Stay updated with the latest events and community news",
        
        // Common
        viewDetails: "View Details",
        date: "Date",
        time: "Time",
        location: "Location",
        price: "Price",
        organizer: "Organizer",
        website: "Website",
        loading: "Loading...",
        
        // Days and Months
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        sunday: "Sunday"
    },
    ar: {
        // Navigation
        home: "الرئيسية",
        events: "الفعاليات",
        about: "من نحن",
        contact: "اتصل بنا",
        
        // Hero Section
        heroTitle1: "اكتشف الفعاليات المحلية المذهلة",
        heroDesc1: "انضم إلى آلاف الأشخاص الذين يكتشفون تجارب لا تصدق في حيهم. من الحفلات الموسيقية إلى ورش العمل، اعثر على مغامرتك القادمة.",
        heroButton1: "ابدأ الاستكشاف",
        
        heroTitle2: "تواصل من خلال الاهتمامات المشتركة",
        heroDesc2: "التق بأشخاص متشابهين في التفكير وابن علاقات دائمة من خلال الفعاليات التي تحتفي باهتماماتك وهواياتك.",
        heroButton2: "اعثر على مجتمعك",
        
        heroTitle3: "اصنع ذكريات لا تُنسى",
        heroDesc3: "من ورش العمل الحميمة إلى الاحتفالات الكبرى، كل فعالية هي فرصة لخلق قصص تستحق المشاركة.",
        heroButton3: "اصنع الذكريات",
        
        // Sections
        featuredEvents: "الفعاليات المميزة",
        featuredEventsDesc: "اكتشف أشهر الفعاليات التي تحدث هذا الأسبوع",
        exploreCategories: "استكشف الفئات",
        exploreCategoriesDesc: "اعثر على الفعاليات التي تتناسب مع اهتماماتك وشغفك",
        trendingNow: "الأكثر رواجاً الآن",
        trendingNowDesc: "لا تفوت هذه الفعاليات المذهلة القادمة",
        discoverAllEvents: "اكتشف جميع الفعاليات",
        
        // Categories
        musicShows: "الموسيقى والعروض",
        artsCulture: "الفنون والثقافة",
        sportsFitness: "الرياضة واللياقة",
        familyFun: "المرح العائلي",
        foodDrink: "الطعام والشراب",
        networking: "التواصل المهني",
        
        // Footer
        footerDesc: "رفيقك المثالي لاكتشاف الفعاليات المحلية الاستثنائية والتجارب التي لا تُنسى في مدينتك.",
        quickLinks: "روابط سريعة",
        browseEvents: "تصفح الفعاليات",
        aboutUs: "من نحن",
        submitEvent: "إرسال فعالية",
        categories: "الفئات",
        music: "الموسيقى",
        culture: "الثقافة",
        sports: "الرياضة",
        food: "الطعام",
        getInTouch: "تواصل معنا",
        footerCopyright: "صُنع بـ ❤️ للتجارب المذهلة.",
        
        // Events Page
        discoverEvents: "اكتشف الفعاليات",
        discoverEventsDesc: "اعثر على تجربتك المذهلة القادمة في المدينة",
        findPerfectEvent: "اعثر على الفعالية المثالية",
        findPerfectEventDesc: "استخدم مرشحاتنا الذكية لاكتشاف الفعاليات المصممة خصيصاً لاهتماماتك",
        searchPlaceholder: "ابحث عن الفعاليات أو المواقع أو الكلمات المفتاحية...",
        allCategories: "جميع الفئات",
        reset: "إعادة تعيين",
        availableEvents: "الفعاليات المتاحة",
        noEventsFound: "لم يتم العثور على فعاليات",
        noEventsDesc: "حاول تعديل معايير البحث أو تصفح جميع الفئات لاكتشاف فعاليات مذهلة.",
        browseAllEvents: "تصفح جميع الفعاليات",
        
        // Event Details
        eventGallery: "معرض الفعالية",
        aboutThisEvent: "حول هذه الفعالية",
        eventDetails: "تفاصيل الفعالية",
        addToCalendar: "أضف إلى التقويم",
        shareEvent: "شارك الفعالية",
        eventLocation: "موقع الفعالية",
        youMightAlsoLike: "قد يعجبك أيضاً",
        youMightAlsoLikeDesc: "اكتشف المزيد من الفعاليات في نفس الفئة",
        
        // About Page
        aboutEventsGuide: "حول دليل الفعاليات",
        aboutDesc: "ربط المجتمعات من خلال التجارب الاستثنائية",
        ourMission: "مهمتنا",
        ourVision: "رؤيتنا",
        meetOurTeam: "تعرف على فريقنا",
        meetOurTeamDesc: "الأشخاص المتحمسون وراء دليل الفعاليات",
        ourValues: "قيمنا",
        ourValuesDesc: "المبادئ التي توجه كل ما نقوم به",
        
        // Contact Page
        getInTouchTitle: "تواصل معنا",
        getInTouchDesc: "نحب أن نسمع منك. لنبدأ محادثة!",
        sendMessage: "أرسل لنا رسالة",
        sendMessageDesc: "هل لديك سؤال أو اقتراح أو تريد الشراكة معنا؟ نحن هنا للمساعدة ونحب أن نسمع منك.",
        firstName: "الاسم الأول",
        lastName: "اسم العائلة",
        emailAddress: "عنوان البريد الإلكتروني",
        subject: "الموضوع",
        message: "الرسالة",
        sendMessageBtn: "إرسال الرسالة",
        contactInformation: "معلومات الاتصال",
        visitUs: "زرنا",
        callUs: "اتصل بنا",
        emailUs: "راسلنا",
        officeHours: "ساعات العمل",
        connectWithUs: "تواصل معنا",
        connectDesc: "ابق على اطلاع بأحدث الفعاليات وأخبار المجتمع",
        
        // Common
        viewDetails: "عرض التفاصيل",
        date: "التاريخ",
        time: "الوقت",
        location: "الموقع",
        price: "السعر",
        organizer: "المنظم",
        website: "الموقع الإلكتروني",
        loading: "جاري التحميل...",
        
        // Days and Months
        monday: "الاثنين",
        tuesday: "الثلاثاء",
        wednesday: "الأربعاء",
        thursday: "الخميس",
        friday: "الجمعة",
        saturday: "السبت",
        sunday: "الأحد"
    }
};

// Current language
let currentLanguage = localStorage.getItem('language') || 'en';

// Hero slides data
const heroSlides = [
    {
        titleKey: "heroTitle1",
        descriptionKey: "heroDesc1",
        buttonTextKey: "heroButton1",
        buttonLink: "events.html",
        image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg",
        alt: "Vibrant music festival with crowd"
    },
    {
        titleKey: "heroTitle2",
        descriptionKey: "heroDesc2",
        buttonTextKey: "heroButton2",
        buttonLink: "events.html?category=culture",
        image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
        alt: "People networking at conference"
    },
    {
        titleKey: "heroTitle3",
        descriptionKey: "heroDesc3",
        buttonTextKey: "heroButton3",
        buttonLink: "events.html?category=sports",
        image: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg",
        alt: "Happy people at celebration"
    }
];

// Categories data
const categories = [
    {
        nameKey: "musicShows",
        icon: "fas fa-music",
        link: "events.html?category=music"
    },
    {
        nameKey: "artsCulture",
        icon: "fas fa-theater-masks",
        link: "events.html?category=culture"
    },
    {
        nameKey: "sportsFitness",
        icon: "fas fa-football-ball",
        link: "events.html?category=sports"
    },
    {
        nameKey: "familyFun",
        icon: "fas fa-users",
        link: "events.html?category=family"
    },
    {
        nameKey: "foodDrink",
        icon: "fas fa-utensils",
        link: "events.html?category=food"
    },
    {
        nameKey: "networking",
        icon: "fas fa-briefcase",
        link: "events.html?category=business"
    }
];

// Sample events data
const eventsData = [
    {
        id: 1,
        title: "Sunset Jazz & Wine Festival",
        category: "music",
        date: "2025-02-20",
        time: "6:00 PM",
        location: "Waterfront Jazz Garden",
        image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg",
        shortDescription: "An enchanting evening of smooth jazz paired with premium wines as the sun sets over the waterfront.",
        fullDescription: "Experience the magic of live jazz music combined with exquisite wine tastings in our beautiful waterfront setting. This sophisticated evening features renowned jazz artists, carefully selected wines from local vineyards, and gourmet appetizers. Watch the sunset paint the sky while enjoying world-class entertainment in an intimate, elegant atmosphere.",
        price: "$65-120",
        organizer: "Waterfront Cultural Society",
        website: "www.sunsetjazzfest.com",
        gallery: [
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
            "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg"
        ]
    },
    {
        id: 2,
        title: "Digital Art Revolution",
        category: "culture",
        date: "2025-02-25",
        time: "10:00 AM",
        location: "Innovation Art Center",
        image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
        shortDescription: "Explore the future of art through immersive digital installations, VR experiences, and AI-generated masterpieces.",
        fullDescription: "Step into tomorrow's art world with this groundbreaking exhibition featuring cutting-edge digital installations, virtual reality art experiences, and collaborative AI artworks. Discover how technology is revolutionizing creative expression through interactive displays, holographic sculptures, and immersive environments that blur the line between reality and imagination.",
        price: "$25-40",
        organizer: "Digital Arts Collective",
        website: "www.digitalartrevolution.com",
        gallery: [
            "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
            "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg"
        ]
    },
    {
        id: 3,
        title: "Global Street Food Carnival",
        category: "food",
        date: "2025-03-01",
        time: "11:00 AM",
        location: "Downtown Food Plaza",
        image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
        shortDescription: "A vibrant celebration of international street food with authentic dishes from 40+ countries and live cultural performances.",
        fullDescription: "Take your taste buds on a global adventure at this spectacular street food carnival featuring authentic cuisines from over 40 countries. Watch master chefs prepare traditional dishes, enjoy live cultural performances, participate in cooking workshops, and discover the stories behind each culinary tradition. From Asian night markets to European food trucks, experience the world's flavors in one amazing location.",
        price: "$15 Entry + Food",
        organizer: "Global Food Network",
        website: "www.streetfoodcarnival.com",
        gallery: [
            "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
            "https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg"
        ]
    },
    {
        id: 4,
        title: "Coastal Trail Challenge",
        category: "sports",
        date: "2025-03-05",
        time: "7:00 AM",
        location: "Pacific Coastal Trail",
        image: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg",
        shortDescription: "A scenic running and hiking challenge along the beautiful coastal trail with ocean views and eco-friendly focus.",
        fullDescription: "Challenge yourself in this breathtaking coastal trail event featuring multiple distance options from 5K fun runs to full marathon challenges. Experience stunning ocean views, diverse wildlife, and pristine natural landscapes while supporting environmental conservation. The event includes eco-friendly practices, local organic refreshments, professional timing, and post-race beach celebration with live music.",
        price: "$40-80",
        organizer: "Coastal Sports Alliance",
        website: "www.coastaltrailchallenge.com",
        gallery: [
            "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg",
            "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
            "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg"
        ]
    },
    {
        id: 5,
        title: "Adventure Family Festival",
        category: "family",
        date: "2025-03-10",
        time: "10:00 AM",
        location: "Adventure Park Central",
        image: "https://images.pexels.com/photos/1709003/pexels-photo-1709003.jpeg",
        shortDescription: "Action-packed family adventure featuring outdoor activities, treasure hunts, and exciting challenges for all ages.",
        fullDescription: "Create unforgettable family memories at this action-packed adventure festival featuring rock climbing walls, treasure hunts, obstacle courses, nature workshops, and team challenges designed for all ages. Professional instructors ensure safety while families bond through exciting outdoor activities. Includes healthy meals, adventure gear rentals, and commemorative family photos.",
        price: "Free",
        organizer: "Adventure Families Network",
        website: "www.adventurefamilyfest.com",
        gallery: [
            "https://images.pexels.com/photos/1709003/pexels-photo-1709003.jpeg",
            "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
            "https://images.pexels.com/photos/1497394/pexels-photo-1497394.jpeg"
        ]
    },
    {
        id: 6,
        title: "Innovation Summit 2025",
        category: "business",
        date: "2025-03-10",
        time: "9:00 AM",
        location: "Tech Hub Convention Center",
        image: "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg",
        shortDescription: "Premier technology conference featuring industry leaders, startup showcases, and networking opportunities.",
        fullDescription: "Connect with industry leaders, discover breakthrough technologies, and expand your professional network at this premier innovation summit. Features keynote presentations from Fortune 500 executives, hands-on workshops, startup pitch competitions, and exclusive networking sessions with investors and entrepreneurs.",
        price: "$250-500",
        organizer: "Innovation Network Global",
        website: "www.innovationsummit.tech",
        gallery: [
            "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg",
            "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg",
            "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
        ]
    },
    {
        id: 7,
        title: "Rock Concert Night",
        category: "music",
        date: "2025-01-12",
        time: "8:00 PM",
        location: "City Arena",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
        shortDescription: "High-energy rock concert featuring local and international bands.",
        fullDescription: "Get ready to rock! This electrifying concert features three amazing bands performing their greatest hits and new material. From classic rock to modern alternative, this night promises non-stop energy and unforgettable performances. VIP packages include meet and greet opportunities.",
        price: "$35-75",
        organizer: "Rock City Productions",
        website: "www.rockcityproductions.com",
        gallery: [
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
            "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
            "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg"
        ]
    },
    {
        id: 8,
        title: "Photography Workshop",
        category: "culture",
        date: "2025-01-15",
        time: "2:00 PM",
        location: "Community Center",
        image: "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
        shortDescription: "Learn professional photography techniques from expert photographers.",
        fullDescription: "Master the art of photography in this comprehensive workshop. Learn about composition, lighting, editing, and storytelling through images. Suitable for beginners and intermediate photographers. Bring your camera or smartphone - all equipment levels welcome.",
        price: "$45",
        organizer: "Creative Arts Society",
        website: "www.creativeartssociety.org",
        gallery: [
            "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
        ]
    },
    {
        id: 9,
        title: "Basketball Tournament",
        category: "sports",
        date: "2025-01-18",
        time: "10:00 AM",
        location: "Sports Complex",
        image: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg",
        shortDescription: "Annual community basketball tournament for all age groups.",
        fullDescription: "Join the excitement of our annual basketball tournament! Categories for youth, adults, and seniors. Teams compete for trophies and prizes. Registration includes tournament t-shirt and refreshments. Spectators welcome - food trucks and entertainment throughout the day.",
        price: "$25 per team",
        organizer: "City Sports League",
        website: "www.citysportsleague.com",
        gallery: [
            "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg",
            "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
            "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg"
        ]
    },
    {
        id: 10,
        title: "Children's Theater Show",
        category: "family",
        date: "2025-01-20",
        time: "3:00 PM",
        location: "Municipal Theater",
        image: "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
        shortDescription: "Magical theater performance designed especially for children and families.",
        fullDescription: "Bring your little ones to this enchanting theater performance! Professional actors bring beloved fairy tales to life with colorful costumes, catchy songs, and interactive elements. Perfect for ages 3-12, but the whole family will enjoy this magical experience.",
        price: "$12-18",
        organizer: "Children's Theater Company",
        website: "www.childrenstheater.org",
        gallery: [
            "https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg",
            "https://images.pexels.com/photos/1720186/pexels-photo-1720186.jpeg",
            "https://images.pexels.com/photos/1497394/pexels-photo-1497394.jpeg"
        ]
    },
    {
        id: 11,
        title: "Wine Tasting Evening",
        category: "food",
        date: "2025-01-22",
        time: "6:30 PM",
        location: "Vineyard Restaurant",
        image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
        shortDescription: "Elegant wine tasting featuring local and international selections.",
        fullDescription: "Discover exceptional wines in this sophisticated tasting event. Expert sommeliers guide you through carefully selected wines paired with artisanal cheeses and appetizers. Learn about wine regions, tasting techniques, and food pairings in an intimate setting.",
        price: "$65",
        organizer: "Wine Enthusiasts Club",
        website: "www.wineenthusiasts.com",
        gallery: [
            "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
            "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            "https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg"
        ]
    },
    {
        id: 12,
        title: "Startup Pitch Competition",
        category: "business",
        date: "2025-01-25",
        time: "1:00 PM",
        location: "Innovation Hub",
        image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
        shortDescription: "Entrepreneurs compete for funding and mentorship opportunities.",
        fullDescription: "Watch innovative startups pitch their ideas to a panel of investors and industry experts. Competing companies will present their business models, market strategies, and growth plans. Networking opportunities, workshops, and prizes for winners. Great for entrepreneurs and investors alike.",
        price: "Free",
        organizer: "Entrepreneur Network",
        website: "www.entrepreneurnetwork.org",
        gallery: [
            "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg",
            "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg",
            "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg"
        ]
    },
    {
        id: 13,
        title: "Classical Music Concert",
        category: "music",
        date: "2025-01-28",
        time: "7:30 PM",
        location: "Symphony Hall",
        image: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
        shortDescription: "Beautiful classical music performed by the city symphony orchestra.",
        fullDescription: "Experience the timeless beauty of classical music with our city symphony orchestra. This evening features masterpieces by Mozart, Beethoven, and Tchaikovsky. The program includes both beloved classics and lesser-known gems, performed by world-class musicians in our acoustically perfect symphony hall.",
        price: "$25-85",
        organizer: "City Symphony Orchestra",
        website: "www.citysymphony.org",
        gallery: [
            "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
            "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
        ]
    },
    {
        id: 14,
        title: "Street Art Festival",
        category: "culture",
        date: "2025-01-30",
        time: "12:00 PM",
        location: "Arts District",
        image: "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
        shortDescription: "Celebrate urban art with live murals, graffiti, and street performances.",
        fullDescription: "Immerse yourself in the vibrant world of street art! Watch talented artists create live murals, enjoy street performances, and explore interactive art installations. Food trucks, live music, and workshops for all ages. This festival celebrates the creativity and culture of urban art.",
        price: "Free",
        organizer: "Urban Arts Collective",
        website: "www.urbanartscollective.com",
        gallery: [
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg",
            "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
            "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
        ]
    },
    {
        id: 15,
        title: "Cycling Challenge",
        category: "sports",
        date: "2025-02-02",
        time: "8:00 AM",
        location: "Lakeside Trail",
        image: "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
        shortDescription: "Scenic cycling event with multiple route options for all fitness levels.",
        fullDescription: "Join fellow cycling enthusiasts for a scenic ride around our beautiful lakeside trail. Multiple route options: 10km family ride, 25km recreational route, and 50km challenge course. Registration includes event jersey, refreshments, and post-ride celebration. Bike rentals available.",
        price: "$20-35",
        organizer: "Cycling Club United",
        website: "www.cyclingclubunited.com",
        gallery: [
            "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg",
            "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg",
            "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg"
        ]
    }
];

// DOM elements
let allEvents = [...eventsData];
let currentEvent = null;

// Language functions
function getCurrentLanguage() {
    return currentLanguage;
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update document direction and font
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Update all text content
    updatePageContent();
    
    // Reload dynamic content
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPage === 'index.html' || currentPage === '' || currentPage === '/') {
        setTimeout(() => {
            loadHeroCarousel();
            loadCategories();
        }, 100);
    }
}

function t(key) {
    return translations[currentLanguage][key] || key;
}

function updatePageContent() {
    // Update navigation
    const navLinks = document.querySelectorAll('[data-translate]');
    navLinks.forEach(link => {
        const key = link.getAttribute('data-translate');
        link.textContent = t(key);
    });
    
    // Update section titles and descriptions
    const elements = document.querySelectorAll('[data-translate-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate-key');
        element.textContent = t(key);
    });
    
    // Update placeholders
    const placeholders = document.querySelectorAll('[data-translate-placeholder]');
    placeholders.forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        element.placeholder = t(key);
    });
    
    // Update language toggle button
    const langToggle = document.getElementById('languageToggle');
    if (langToggle) {
        langToggle.textContent = currentLanguage === 'en' ? 'العربية' : 'English';
    }
}

function initializeLanguage() {
    // Set initial language and direction
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
    
    // Add language toggle event listener
    const langToggle = document.getElementById('languageToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLanguage === 'en' ? 'ar' : 'en';
            setLanguage(newLang);
        });
        
        // Set initial button text
        langToggle.textContent = currentLanguage === 'en' ? 'العربية' : 'English';
    }
    
    // Update content
    updatePageContent();
}

// Dark mode functionality
function initializeDarkMode() {
    console.log('Initializing dark mode...');
    const darkModeToggle = document.getElementById('darkModeToggle');
    console.log('Dark mode toggle element:', darkModeToggle);
    
    const savedTheme = localStorage.getItem('theme');
    const currentTheme = savedTheme || 'light';
    console.log('Current theme:', currentTheme);
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateDarkModeButton(currentTheme);
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
}

function toggleDarkMode() {
    console.log('Toggling dark mode...');
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    console.log('Switching from', currentTheme, 'to', newTheme);
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeButton(newTheme);
}

function updateDarkModeButton(theme) {
    console.log('Updating dark mode button for theme:', theme);
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        const icon = darkModeToggle.querySelector('i');
        console.log('Dark mode icon element:', icon);
        if (icon) {
            if (theme === 'dark') {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        }
    } else {
        console.error('Dark mode toggle button not found!');
    }
}

// Event rendering functions
function createEventCard(event, showDetails = true) {
    return `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card event-card h-100" ${showDetails ? `onclick="goToEventDetails(${event.id})"` : ''}>
                <img src="${event.image}" class="card-img-top" alt="${event.title}">
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-primary mb-2 align-self-start">${event.category.toUpperCase()}</span>
                    <h5 class="card-title">${event.title}</h5>
                    <p class="card-text flex-grow-1">${event.shortDescription}</p>
                    <div class="mt-auto">
                        <small class="text-muted">
                            <i class="fas fa-calendar me-1"></i>${formatDate(event.date)}
                            <i class="fas fa-clock ms-3 me-1"></i>${event.time}
                        </small>
                        <br>
                        <small class="text-muted">
                            <i class="fas fa-map-marker-alt me-1"></i>${event.location}
                        </small>
                        ${showDetails ? `
                        <div class="mt-2">
                            <button class="btn btn-outline-primary btn-sm">View Details</button>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Page-specific initialization
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    console.log('Initializing page:', currentPage);
    
    switch (currentPage) {
        case 'index.html':
        case '':
        case '/':
            initializeHomePage();
            break;
        case 'events.html':
            initializeEventsPage();
            break;
        case 'event.html':
            initializeEventDetailsPage();
            break;
        case 'contact.html':
            initializeContactPage();
            break;
    }
}

// Home page initialization
function initializeHomePage() {
    console.log('Loading home page components...');
    
    // Add small delay to ensure DOM is fully ready
    setTimeout(() => {
        loadHeroCarousel();
        loadTopEventsCarousel();
        loadCategories();
        loadLatestEvents();
    }, 100);
}

// Load hero carousel
function loadHeroCarousel() {
    const heroContainer = document.getElementById('heroCarousel');
    if (!heroContainer) {
        console.log('Hero container not found');
        return;
    }
    
    console.log('Loading hero carousel...');
    
    if (!heroContainer) {
        console.error('Hero container not found!');
        return;
    }
    
    const indicators = heroSlides.map((_, index) => 
        `<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active"' : ''}></button>`
    ).join('');
    
    const slides = heroSlides.map((slide, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <h1 class="display-4 fw-bold mb-4">${t(slide.titleKey)}</h1>
                    <p class="lead mb-4">${t(slide.descriptionKey)}</p>
                    <a href="${slide.buttonLink}" class="btn btn-secondary btn-lg">${t(slide.buttonTextKey)}</a>
                </div>
                <div class="col-lg-6">
                    <img src="${slide.image}" class="img-fluid rounded shadow hero-image" alt="${slide.alt}">
                </div>
            </div>
        </div>
    `).join('');
    
    heroContainer.innerHTML = `
        <div class="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
            <div class="carousel-indicators">
                ${indicators}
            </div>
            <div class="carousel-inner">
                ${slides}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel .carousel" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel .carousel" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    `;
    
    console.log('Hero carousel loaded successfully');
}

// Load top events carousel
function loadTopEventsCarousel() {
    const eventsContainer = document.getElementById('eventsCarousel');
    if (!eventsContainer) {
        console.log('Events carousel container not found');
        return;
    }
    
    console.log('Loading top events carousel...');
    
    if (!eventsContainer) {
        console.error('Events carousel container not found!');
        return;
    }
    
    const topEvents = allEvents.slice(0, 9); // Get first 9 events
    console.log('Top events to display:', topEvents.length);
    
    const eventsPerSlide = 3;
    const totalSlides = Math.ceil(topEvents.length / eventsPerSlide);
    console.log('Total slides needed:', totalSlides);
    
    const indicators = Array.from({length: totalSlides}, (_, index) => 
        `<button type="button" data-bs-target="#topEventsCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active"' : ''}></button>`
    ).join('');
    
    const slides = [];
    for (let i = 0; i < totalSlides; i++) {
        const slideEvents = topEvents.slice(i * eventsPerSlide, (i + 1) * eventsPerSlide);
        const slideCards = slideEvents.map(event => createEventCard(event)).join('');
        
        slides.push(`
            <div class="carousel-item ${i === 0 ? 'active' : ''}">
                <div class="row">
                    ${slideCards}
                </div>
            </div>
        `);
    }
    
    eventsContainer.innerHTML = `
        <div id="topEventsCarousel" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
            <div class="carousel-indicators">
                ${indicators}
            </div>
            <div class="carousel-inner">
                ${slides.join('')}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#topEventsCarousel" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#topEventsCarousel" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    `;
    
    console.log('Top events carousel loaded successfully');
}

// Load categories
function loadCategories() {
    const categoriesContainer = document.getElementById('categoriesContainer');
    if (!categoriesContainer) {
        console.log('Categories container not found');
        return;
    }
    
    console.log('Loading categories...');
    
    if (!categoriesContainer) {
        console.error('Categories container not found!');
        return;
    }
    
    const categoryButtons = categories.map(category => `
        <div class="col-6 col-md-4 col-lg-2 mb-4">
            <a href="${category.link}" class="category-btn">
                <div class="category-icon mb-3">
                    <i class="${category.icon}"></i>
                </div>
                <h5>${t(category.nameKey)}</h5>
            </a>
        </div>
    `).join('');
    
    categoriesContainer.innerHTML = categoryButtons;
    console.log('Categories loaded successfully');
}

function loadLatestEvents() {
    const latestEventsContainer = document.getElementById('latestEvents');
    if (!latestEventsContainer) {
        console.log('Latest events container not found');
        return;
    }
    
    console.log('Loading latest events...');
    const latestEvents = allEvents.slice(0, 6);
    console.log('Latest events to display:', latestEvents.length);
    
    if (!latestEventsContainer) {
        console.error('Latest events container not found!');
        return;
    }
    
    latestEventsContainer.innerHTML = latestEvents.map(event => createEventCard(event)).join('');
    console.log('Latest events loaded successfully');
}

// Events page initialization
function initializeEventsPage() {
    console.log('Initializing events page...');
    loadAllEvents();
    initializeFilters();
    handleURLParameters();
}

function loadAllEvents() {
    const eventsContainer = document.getElementById('eventsContainer');
    if (!eventsContainer) {
        console.log('Events container not found');
        return;
    }
    console.log('Loading all events...');
    renderEvents(allEvents);
}

function renderEvents(events) {
    const eventsContainer = document.getElementById('eventsContainer');
    const noEventsMessage = document.getElementById('noEvents');
    
    if (!eventsContainer) {
        console.log('Events container not found for rendering');
        return;
    }
    
    if (events.length === 0) {
        eventsContainer.innerHTML = '';
        if (noEventsMessage) noEventsMessage.style.display = 'block';
    } else {
        eventsContainer.innerHTML = events.map(event => createEventCard(event)).join('');
        if (noEventsMessage) noEventsMessage.style.display = 'none';
    }
    
    console.log(`Rendered ${events.length} events`);
}

function initializeFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const clearFilters = document.getElementById('clearFilters');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterEvents);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterEvents);
    }
    if (dateFilter) {
        dateFilter.addEventListener('change', filterEvents);
    }
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }
}

function filterEvents() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const selectedCategory = document.getElementById('categoryFilter')?.value || '';
    const selectedDate = document.getElementById('dateFilter')?.value || '';
    
    let filteredEvents = allEvents.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm) ||
                             event.shortDescription.toLowerCase().includes(searchTerm) ||
                             event.location.toLowerCase().includes(searchTerm);
        const matchesCategory = !selectedCategory || event.category === selectedCategory;
        const matchesDate = !selectedDate || event.date === selectedDate;
        
        return matchesSearch && matchesCategory && matchesDate;
    });
    
    renderEvents(filteredEvents);
}

function clearAllFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    
    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = '';
    if (dateFilter) dateFilter.value = '';
    
    renderEvents(allEvents);
}

function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = category;
            filterEvents();
        }
    }
}

// Event details page
function initializeEventDetailsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = parseInt(urlParams.get('id'));
    
    if (eventId) {
        currentEvent = allEvents.find(event => event.id === eventId);
        if (currentEvent) {
            renderEventDetails(currentEvent);
            loadRelatedEvents(currentEvent);
        }
    }
    
    initializeEventActions();
}

function renderEventDetails(event) {
    // Event header
    const eventHeader = document.getElementById('eventHeader');
    if (eventHeader) {
        eventHeader.innerHTML = `
            <h1 class="display-5 fw-bold mb-3">${event.title}</h1>
            <div class="d-flex flex-wrap gap-3 mb-4">
                <span class="badge bg-primary fs-6">${event.category.toUpperCase()}</span>
                <span class="text-muted">
                    <i class="fas fa-calendar me-1"></i>${formatDate(event.date)}
                </span>
                <span class="text-muted">
                    <i class="fas fa-clock me-1"></i>${event.time}
                </span>
                <span class="text-muted">
                    <i class="fas fa-map-marker-alt me-1"></i>${event.location}
                </span>
            </div>
            <img src="${event.image}" class="img-fluid rounded shadow mb-4" alt="${event.title}">
        `;
    }
    
    // Event info card
    const eventInfo = document.getElementById('eventInfo');
    if (eventInfo) {
        eventInfo.innerHTML = `
            <div class="info-item mb-3">
                <strong>Date:</strong><br>
                <span class="text-muted">${formatDate(event.date)} at ${event.time}</span>
            </div>
            <div class="info-item mb-3">
                <strong>Location:</strong><br>
                <span class="text-muted">${event.location}</span>
            </div>
            <div class="info-item mb-3">
                <strong>Price:</strong><br>
                <span class="text-muted">${event.price}</span>
            </div>
            <div class="info-item mb-3">
                <strong>Organizer:</strong><br>
                <span class="text-muted">${event.organizer}</span>
            </div>
            <div class="info-item">
                <strong>Website:</strong><br>
                <a href="https://${event.website}" target="_blank" class="text-primary">${event.website}</a>
            </div>
        `;
    }
    
    // Event description
    const eventDescription = document.getElementById('eventDescription');
    if (eventDescription) {
        eventDescription.innerHTML = `<p class="lead">${event.fullDescription}</p>`;
    }
    
    // Event gallery
    const eventGallery = document.getElementById('eventGallery');
    if (eventGallery && event.gallery) {
        eventGallery.innerHTML = event.gallery.map((image, index) => `
            <div class="col-md-4 mb-3">
                <img src="${image}" class="img-fluid rounded shadow" alt="Event Image ${index + 1}">
            </div>
        `).join('');
    }
}

function loadRelatedEvents(currentEvent) {
    const relatedEventsContainer = document.getElementById('relatedEvents');
    if (relatedEventsContainer) {
        const relatedEvents = allEvents
            .filter(event => event.id !== currentEvent.id && event.category === currentEvent.category)
            .slice(0, 3);
        
        relatedEventsContainer.innerHTML = relatedEvents.map(event => createEventCard(event)).join('');
    }
}

function initializeEventActions() {
    const addToCalendarBtn = document.getElementById('addToCalendar');
    const shareEventBtn = document.getElementById('shareEvent');
    
    if (addToCalendarBtn) {
        addToCalendarBtn.addEventListener('click', addToCalendar);
    }
    if (shareEventBtn) {
        shareEventBtn.addEventListener('click', showShareModal);
    }
}

function addToCalendar() {
    if (currentEvent) {
        const startDate = new Date(`${currentEvent.date}T${convertTo24Hour(currentEvent.time)}`);
        const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Add 2 hours
        
        const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(currentEvent.title)}&dates=${formatDateForCalendar(startDate)}/${formatDateForCalendar(endDate)}&details=${encodeURIComponent(currentEvent.fullDescription)}&location=${encodeURIComponent(currentEvent.location)}`;
        
        window.open(calendarUrl, '_blank');
    }
}

function convertTo24Hour(time12h) {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') {
        hours = '00';
    }
    if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12;
    }
    return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
}

function formatDateForCalendar(date) {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

function showShareModal() {
    const shareModal = new bootstrap.Modal(document.getElementById('shareModal'));
    shareModal.show();
}

// Share functions
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(currentEvent ? currentEvent.title : 'Check out this event!');
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

function shareOnWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(currentEvent ? `Check out this event: ${currentEvent.title}` : 'Check out this event!');
    window.open(`https://wa.me/?text=${text} ${url}`, '_blank');
}

// Contact page functionality
function initializeContactPage() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    // Clear previous alerts
    const alertContainer = document.getElementById('alertContainer');
    alertContainer.innerHTML = '';
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value.trim()
    };
    
    // Validate form
    const validation = validateContactForm(formData);
    
    if (validation.isValid) {
        // Simulate form submission
        showAlert('success', 'Thank you for your message! We will get back to you within 24 hours.');
        document.getElementById('contactForm').reset();
        removeValidationClasses();
    } else {
        showAlert('danger', 'Please correct the errors below and try again.');
        showValidationErrors(validation.errors);
    }
}

function validateContactForm(data) {
    const errors = {};
    let isValid = true;
    
    // Validate first name
    if (!data.firstName) {
        errors.firstName = 'First name is required.';
        isValid = false;
    }
    
    // Validate last name
    if (!data.lastName) {
        errors.lastName = 'Last name is required.';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email) {
        errors.email = 'Email is required.';
        isValid = false;
    } else if (!emailRegex.test(data.email)) {
        errors.email = 'Please enter a valid email address.';
        isValid = false;
    }
    
    // Validate subject
    if (!data.subject) {
        errors.subject = 'Please select a subject.';
        isValid = false;
    }
    
    // Validate message
    if (!data.message) {
        errors.message = 'Message is required.';
        isValid = false;
    } else if (data.message.length < 10) {
        errors.message = 'Message must be at least 10 characters long.';
        isValid = false;
    }
    
    return { isValid, errors };
}

function showValidationErrors(errors) {
    Object.keys(errors).forEach(field => {
        const input = document.getElementById(field);
        const feedback = input.nextElementSibling;
        
        input.classList.add('is-invalid');
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = errors[field];
        }
    });
}

function removeValidationClasses() {
    const inputs = ['firstName', 'lastName', 'email', 'subject', 'message'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.classList.remove('is-invalid', 'is-valid');
        }
    });
}

function showAlert(type, message) {
    const alertContainer = document.getElementById('alertContainer');
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    alertContainer.innerHTML = alertHtml;
    
    // Auto dismiss success alerts after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            const alert = alertContainer.querySelector('.alert');
            if (alert) {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }
        }, 5000);
    }
}

// Navigation function
function goToEventDetails(eventId) {
    window.location.href = `event.html?id=${eventId}`;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Starting initialization...');
    
    initializeLanguage();
    initializeDarkMode();
    initializePage();
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
});