const translations = {
    fr: {
        home: "Accueil",
        courses: "Cours",
        about: "À propos",
        heroTitle: "Apprenez la programmation facilement",
        heroText: "Découvrez nos cours interactifs et développez vos compétences pas à pas.",
        start: "Commencer maintenant",
        ourCourses: "Nos Cours",
        courseSubtitle: "Choisissez un cours et commencez à apprendre.",
        htmlDesc: "Apprenez à structurer vos pages web.",
        cssDesc: "Découvrez le style et le design web.",
        jsDesc: "Rendez vos sites interactifs.",
        learn: "Commencer →",
        aboutTitle: "À propos de EasyLearn",
        aboutText: "Une plateforme simple pour apprendre la programmation."
    },

    en: {
        home: "Home",
        courses: "Courses",
        about: "About",
        heroTitle: "Learn Programming Easily",
        heroText: "Discover our interactive courses and develop your skills step by step.",
        start: "Start Learning",
        ourCourses: "Our Courses",
        courseSubtitle: "Choose a course and start learning.",
        htmlDesc: "Learn how to structure your web pages.",
        cssDesc: "Discover web styling and design.",
        jsDesc: "Make your websites interactive.",
        learn: "Start →",
        aboutTitle: "About EasyLearn",
        aboutText: "A simple platform to learn programming."
    },

    ar: {
        home: "الرئيسية",
        courses: "الدروس",
        about: "من نحن",
        heroTitle: "تعلم البرمجة بسهولة",
        heroText: "اكتشف دروسنا التفاعلية وطوّر مهاراتك خطوة بخطوة.",
        start: "ابدأ التعلم الآن",
        ourCourses: "دروسنا",
        courseSubtitle: "اختر درساً وابدأ التعلم.",
        htmlDesc: "تعلم كيفية بناء صفحات الويب.",
        cssDesc: "تعلم تنسيق وتصميم المواقع.",
        jsDesc: "اجعل مواقعك تفاعلية.",
        learn: "ابدأ →",
        aboutTitle: "حول EasyLearn",
        aboutText: "منصة بسيطة لتعلم البرمجة."
    }
};

const languageSelect = document.getElementById("language");

function changeLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

languageSelect.addEventListener("change", function () {
    changeLanguage(this.value);
});

changeLanguage("fr");
// Select course buttons
const courseButtons = document.querySelectorAll("[data-course]");

// Open selected course
courseButtons.forEach(button => {
    button.addEventListener("click", function () {

        const courseName = this.dataset.course;
        const selectedCourse = courses[courseName];

        if (!selectedCourse) return;

        let lessonContent = `
            <h2>${selectedCourse.title}</h2>
        `;

        selectedCourse.lessons.forEach(lesson => {
            lessonContent += `
                <div class="lesson-card">
                    <h3>${lesson.title}</h3>
                    <p>${lesson.description}</p>
                    <pre><code>${lesson.example
                        .replace(/&/g, "&amp;")
                        .replace(/</g, "&lt;")
                        .replace(/>/g, "&gt;")}</code></pre>
                </div>
            `;
        });

        const lessonSection = document.getElementById("lessonSection");

        lessonSection.innerHTML = lessonContent;

        lessonSection.style.display = "block";

        lessonSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});