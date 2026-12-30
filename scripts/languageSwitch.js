const allTranslations = [
    //general
    {
        en: "Works",
        fr: "Projets",
    },
    {
        en: "About me",
        fr: "À propos",
    },
    {
        en: "See more",
        fr: "Voir plus",
    },
    {
        en: "Back",
        fr: "Retour",
    },
    //home
    {
        en: "Creative engineering student in multimedia",
        fr: "Étudiante ingénieure créative multimédia",
    },
    {
        en: "Scroll down",
        fr: "Faire défiler vers le bas",
    },
    //about me
    {
        en: "Hey, wanna know more about me?",
        fr: "Pour en savoir plus sur moi",
    },
    {
        en: "I'm Estelle, I live in France, where I study all things multimedia. I am currently in IMAC, an engineering school merging art and sciences. The skills I learnt during my studies allow me to fulfill both creative and technical roles.",
        fr: "Je m'appelle Estelle, j'étudie en France dans le domaine du multimédia. Je suis actuellement à l'IMAC, une école d'ingénieurs alliant art et sciences. Les compétences que j'ai acquises au cours de mes études me permettent d'occuper des rôles autant créatifs que techniques.",
    },
    {
        en: "I believe in creating unique, kind and meaningful stories within each of my projects. I always strive to enhance my knowledge and skills in different fields, such as programming—especially web development—, UI design, and 3D modeling. During my studies in IMAC, I discovered what could be done with creative coding and more generally when making art and interactive interfaces, and I've been fascinated by it ever since.",
        fr: "J'aime façonner des histoires uniques au sein de chacun de mes projets. Je m'efforce de toujours améliorer mes connaissances et mes compétences dans différents domaines, tels que la programmation (en particulier le développement web), l'UI design et la modélisation 3D. Pendant mes études à l'IMAC, j'ai découvert ce qu'il était possible de faire en creative coding et, plus généralement, en concevant des interfaces interactives avec une touche artistique, et je me suis passionnée pour ce domaine depuis.",
    },
    {
        en: "If I'm not on my laptop coding or designing, you can find me drawing in my sketchbook.",
        fr: "Si je ne suis pas sur mon ordinateur en train de coder ou de faire du web design, vous pouvez me trouver en train de dessiner dans mon carnet de croquis.",
    },
    {
        en: "My resume (en)",
        fr: "Mon CV (en)",
    },
    {
        en: "My resume (fr)",
        fr: "Mon CV (fr)",
    },
    {
        en: "Skills",
        fr: "Compétences",
    },
    {
        en: "Languages",
        fr: "Langues",
    },
    {
        en: "French—my native language",
        fr: "Français",
    },
    {
        en: "English",
        fr: "Anglais",
    },
    {
        en: "I studied for 4 months in the United States",
        fr: "J'ai étudié aux États-Unis pendant 4 mois",
    },
    {
        en: "990/990 TOEIC Score",
        fr: "990/990 Score TOEIC",
    },
    {
        en: "109/120 TOEFL Score",
        fr: "109/120 Score TOEFL",
    },
    {
        en: "Web development",
        fr: "Développement web",
    },
    {
        en: "HTML · CSS · JS (Native, React, Next.js, Vue.js, Nuxt.js, P5.js)",
        fr: "HTML · CSS · JS (Natif, React, Next.js, Vue.js, Nuxt.js, P5.js)",
    },
    {
        en: "3D and Animation",
        fr: "3D et Motion Design",
    },
    {
        en: "Team and Project Management",
        fr: "Gestion de projet",
    },
    {
        en: "Experience and Education",
        fr: "Expériences et Formations",
    },
    {
        en: "Smotly Internship",
        fr: "Smotly - Stage de fin d'études",
    },
    {
        en: "Spring - Summer 2023",
        fr: "Février -Août 2023",
    },
    {
        en: "6 month internship in Web Design and Front End Web Development with Next.js",
        fr: "Stage de 6 mois en tant que développeuse front-end et UX/UI designeuse chez Smotly, entreprise de création de sites vitrines et sites e-commerce.",
    },
    {
        en: "UX and UI design made with Figma and Adobe Xd",
        fr: "Prototypage et UI design avec Figma et Adobe Xd",
    },
    {
        en: "Web development in React.js with Next.js",
        fr: "Développement en React avec le framework Next.js",
    },
    {
        en: "University of Louisiana at Lafayette",
        fr: "Université de Louisiane à Lafayette",
    },
    {
        en: "I studied in the United States for a semester. It allowed me to greatly improve my english speaking and writing skills. I studied Visual Arts and Computer Science, and earned a 4.0 GPA.",
        fr: "J'ai étudié aux États-Unis pendant un semestre. Cela m'a permis d'améliorer considérablement mes compétences en anglais, tant à l'oral qu'à l'écrit. J'ai étudié les arts visuels et l'informatique (GPA 4.0).",
    },
    {
        en: "New Media and Digital Art",
        fr: "Nouveaux médias et Art Digital : 3D (logiciel Maya), vidéo, compositing, étalonnage, cinématographie",
    },
    {
        en: "Social, legal, and ethical issues of computing",
        fr: "Problématiques sociales, juridiques et éthiques liées à l'informatique",
    },
    {
        en: "2020 - Ongoing",
        fr: "2020 - 2023",
    },
    {
        en: "Engineering school in web, multimedia, video and communication. Involving creative vision and science, IMAC provided me with both artistic and scientific knowledge and skills.",
        fr: "Le cursus d'ingénieur IMAC (Image, Multimédia, Audiovisuel, Communication) propose un enseignement polyvalent dans les domaines du web et du multimédia, en alliant des connaissances et des compétences à la fois artistiques et scientifiques.",
    },
    {
        en: "Computer Science: Web development, programming and 3D programming",
        fr: "Sciences & informatique : développement web (HTML, CSS, Javascript avec Vue.js et Nuxt.js), programmation (C++) et programmation 3D (OpenGL)",
    },
    {
        en: "Design and New Media: Web design, 3D modeling, and creative coding",
        fr: "Multimédia & audiovisuel : Web design (UX, UI, prototypage avec Figma), Création 3D (Blender), Esthétique algorithmique",
    },
    {
        en: "Corporate culture: communication and management",
        fr: "Culture de l'entreprise : communication, management",
    },
    {
        en: "Altelis Internship",
        fr: "Altelis - Stage",
    },
    {
        en: "Spring - Summer 2020",
        fr: "Avril - Juillet 2020",
    },
    {
        en: "Internship of 4 months in Web Design and Front End Web Development with Wordpress",
        fr: "Stage de 4 mois en tant que développeuse front-end chez Altelis, entreprise de création de sites web hôteliers (création de maquettes avec Adobe Xd, développement front-end de sites à l'aide de Wordpress, et intégration du référencement SEO).",
    },
    {
        en: "Two-year University degree in Multimedia and Internet Technologies",
        fr: "Le DUT MMI est une formation pluridisciplinaire dans différents domaines du Web : ",
    },
    {
        en: "Webdesign and web development",
        fr: "Webdesign et développement web",
    },
    {
        en: "Art and graphic design",
        fr: "Art, graphisme, et audiovisuel",
    },
    {
        en: "Credits",
        fr: "Crédits",
    },
    {
        en: "Fonts used are Boska designed by Barbara Bigosinska (FontShare) and Muli designed by Vernon Adams (Google Fonts).",
        fr: "Les polices utilisées sont Boska créée par Barbara Bigosinska (FontShare) et Muli créée par Vernon Adams (Google Fonts).",
    },
    {
        en: "Made with ♡, Vanilla Javascript, and Locomotive Scroll",
        fr: "Fait avec ♡, du Javascript Natif, et Locomotive Scroll",
    },
    //archives
    {
        en: "Archived works",
        fr: "Projets archivés",
    },
    {
        en: "See the project",
        fr: "Voir le projet",
    },
    //projets
    {
        en: "Tools and Techniques",
        fr: "Outils et techniques",
    },
    {
        en: "Tools and Technologies",
        fr: "Outils et technologies",
    },
    {
        en: "Details",
        fr: "Détails",
    },
    {
        en: "Previous project",
        fr: "Projet précédent",
    },
    {
        en: "Next project",
        fr: "Projet suivant",
    },
    {
        en: "Drawing",
        fr: "Dessin",
    },
    {
        en: "Graphite and charcoal drawings I did in a drawing class I took.",
        fr: "Dessins au crayon et au fusain réalisés dans le cadre d'un cours de dessin.",
    },
    {
        en: "Fall 2022",
        fr: "Automne 2022",
    },
    {
        en: "Graphite · Charcoal · Ink pens",
        fr: "Crayons de papier · Fusains · Feutres noirs",
    },
    {
        en: "I was able to improve my illustration skills while studying drawing. I learnt how to do line contour, gesture, and value drawings, as well as how to accurately draw shapes. I also improved on my overall illustration craftsmanship, and my mark making, value, and composition skills.",
        fr: "J'ai amélioré mes compétences en illustration en suivant ce cours de dessin. J'ai pu développer ma maîtrise générale de l'illustration, ainsi que mes compétences techniques et en matière de composition.",
    },
    {
        en: "Ink line contour drawing",
        fr: "Dessin de contour à l'encre",
    },
    {
        en: "Graphite value drawing",
        fr: "Dessin en valeurs de gris au crayon",
    },
    {
        en: "Charcoal positive and negative space drawing",
        fr: "Dessin au fusain de l'espace positif et négatif",
    },
    {
        en: "Graphite quick gesture drawing",
        fr: "Dessin de geste rapide au crayon",
    },
    {
        en: "Charcoal line contour drawing",
        fr: "Dessin de contour au fusain",
    },
    {
        en: "Charcoal value drawing",
        fr: "Dessin en valeurs de gris au fusain",
    },
    {
        en: "Graphite line and mass gesture drawing",
        fr: "Dessin de masse au crayon",
    },
    {
        en: "Graphite illuminated sphere value drawing",
        fr: "Dessin d'une sphère éclairée au crayon",
    },
    {
        en: "A little game website where you have to find the correct movie title, from a bunch of scrambled letters.",
        fr: "Création d'un jeu web où il faut trouver le bon titre de film à partir de lettres mélangées.",
    },
    {
        en: "Global warming misinformation",
        fr: "Désinformation climatique",
    },
    {
        en: "Data design projet about climate change misinformation on Twitter.",
        fr: "Projet de data design ayant pour sujet la désinformation sur Twitter concernant le réchauffement climatique.",
    },
    {
        en: "May 2022",
        fr: "Mai 2022",
    },
    {
        en: "Data design of a dataset from misinformation tweets on Climate Change. In a group of 3, we had to refine the given dataset to highlight the problematic of our choice, design the data accordingly, and develop what we had designed with interactive elements. We decided to form our design around the different semantics we could find in the tweets. I was the designer of the team for this project.",
        fr: "Conception d'un data design à partir de tweets de désinformation sur le changement climatique. En groupe de 3, nous devions affiner l'ensemble de données pour mettre en évidence la problématique de notre choix, designer une représentation des données et développer ce que nous avions conçu avec des éléments interactifs. Nous avons décidé de concentrer notre projet autour des différentes sémantiques que nous pouvions trouver dans les tweets. J'étais la designeuse de l'équipe pour ce projet.",
    },
    {
        en: "See the mockup",
        fr: "Voir les maquettes",
    },
    {
        en: "Design choices",
        fr: "Choix esthétiques",
    },
    {
        en: "We chose to use rounded shapes to represent words.",
        fr: "Nous avons choisi d'utiliser des formes arrondies pour représenter les mots.",
    },
    {
        en: "We wanted to incorporate texture in our approach to represent data. While size shows recurring words linked to a key word, we use grain to show personal implication. The grain, which emphasizes opinions, contrasts with the scientific facts behind global warming. This design choice underlines how personal implication interferes with global warming semantics represented by uniform shapes, as it is polluting them with grain.",
        fr: "Nous voulions incorporer de la texture dans notre approche de la représentation des données. Alors que la taille montre les mots récurrents liés à un mot clé, nous avons utilisé le grain pour montrer les implications personnelles. Le grain, qui met l'accent sur les opinions, contraste avec les faits scientifiques qui montrent le réchauffement climatique. Ce choix esthétique souligne comment l'implication personnelle interfère avec la sémantique du réchauffement climatique représentée par des formes unis, puisqu'elle les pollue avec du grain et de la texture.",
    },
    {
        en: "If I were...",
        fr: "Portrait chinois",
    },
    {
        en: "Made in 2019, it's the first website I ever created! Check it out if you want to know more about my personality.",
        fr: "Fait en 2019, il s'agit du tout premier site web que j'ai créé. N'hésitez pas à le consulter pour en savoir plus sur ma personnalité.",
    },
    {
        en: "Group project made in 2020, it is an interactive web story made with the purpose of bringing awareness to cyberbullying in school.",
        fr: "Projet de groupe réalisé en 2020. il s'agit d'une histoire interactive réalisée dans le but de sensibiliser au cyberharcèlement à l'école.",
    },
    {
        en: "Poetic Motion",
        fr: "Motion design poétique",
    },
    {
        en: "My very first motion design, which brings to life a french poem.",
        fr: "Mon tout premier projet de motion design, qui donne vie à un poème.",
    },
    {
        en: "Web design for a fictional community driven audiobook platform.",
        fr: "Conception de maquettes pour une plateforme fictive de livres audio.",
    },
    {
        en: "This project consisted in designing a website on a theme of our choice. I decided to make a fictional community driven audiobook platform. This project allowed me to imagine an entire platform and figure out how to best enhance the idea behind Hootbook with design.",
        fr: "Ce projet consistait en la création d'un web design pour un site internet sur le thème de notre choix. J'ai décidé de créer une plateforme de livres audio qui cherche à former une communauté de lecteurs et à encourager la discussion entre les utilisateurs. Ce projet m'a permis d'imaginer un site dans son entièreté et de comprendre comment designer pour une un public ciblé.",
    },
    {
        en: "A fun and friendly design",
        fr: "Un design ludique et convivial",
    },
    {
        en: "With 3D becoming more and more present in User Interfaces, I chose to implement it in my project. It allowed me to experiment with modeling and lighting to set the mood for every image in Blender.",
        fr: "La 3D étant de plus en plus présente dans les designs de sites web, j'ai choisi de l'implémenter dans mon projet. Cela m'a permis d'expérimenter avec la modélisation 3D et l'éclairage pour créer une ambiance spécifique pour chaque image avec l'aide de Blender.",
    },
    {
        en: "I created a design with skewed lines, fun saturated colors, and a round, friendly 3D style to emphasize the community aspect of the platform.",
        fr: "L'objectif de la plateforme est concentré sur l'humain : créer des liens entre les lecteurs autour d'un hobbie comme la lecture. C'est pourquoi j'ai créé un design avec des lignes asymétriques, des couleurs saturées et un style 3D rond et convivial pour représenter le côté humain de la plateforme.",
    },
    {
        en: "\"Who said it?\" Game",
        fr: "Qui a dit ça ?",
    },
    {
        en: "Web development of a quote game using Vue.js.",
        fr: "Développement en Vue.js d'un quiz où il faut deviner le personnage ayant prononcé certaines citations.",
    },
    {
        en: "Development of a web quiz using Vue.js. The player has to find, among a list of 4 characters, the correct character who said a given quote from one of the Lord of the Rings movies.",
        fr: "Développement d'un quiz sour forme de site web avec Vue.js. Le joueur doit trouver, parmi une liste de 4 personnages, le bon personnage qui a prononcé une citation donnée d'un des films de la trilogie du Seigneur des Anneaux.",
    },
    {
        en: "Play the game",
        fr: "Jouer au jeu",
    },
    {
        en: "Surrealist Short Film",
        fr: "Court métrage surréaliste",
    },
    {
        en: "Surrealist short film made with filmed footage and 3D.",
        fr: "Court métrage surréaliste fait avec des parties filmées et de la 3D.",
    },
    {
        en: "Cinematography",
        fr: "Cinématographie",
    },
    {
        en: "Nov 2022",
        fr: "Novembre 2022",
    },
    {
        en: "I created a short film based on the concepts of surrealism—by disengaging the conscious mind and by letting the realm of dreams take over. To carry out this project, I learnt how to use Maya and how to realistically incorporate 3D elements in footage I filmed. I also improved my cinematographic and my color grading skills.",
        fr: "J'ai créé un court métrage en suivant les concepts du surréalisme présentés par André Breton dans le Manifeste du surréalisme : en laissant le domaine des rêves prendre le dessus. Pour mener à bien ce projet, j'ai appris à utiliser Maya et à incorporer de manière réaliste des éléments 3D dans des scènes que j'avais filmées en amont. J'ai également amélioré mes compétences cinématographiques et mes compétences en étalonnage.",
    },
    {
        en: "Watch the short film",
        fr: "Regarder le court métrage",
    },
    {
        en: "Computer Ethics Paper",
        fr: "Article d'éthique en informatique",
    },
    {
        en: "Paper I wrote on the topic of inclusivity when designing digital experiences.",
        fr: "Rédaction d'un article ayant pour sujet l'inclusivité dans le design d'expériences digitales.",
    },
    {
        en: "Computer Science",
        fr: "Informatique",
    },
    {
        en: "This is a paper I wrote in a Computer Science class where I studied the social, legal, and ethical issues of computing. I chose the topic of inclusivity when designing digital experiences to better educate myself on the subject. This project allowed me to improve my english writing skills—I also learnt how to write a paper based on research in a professional manner.",
        fr: "Il s'agit d'un article que j'ai écrit lors d'un cours d'informatique suivi pendant mon semestre aux États-Unis. J'y ai alors étudié les problèmes sociaux, juridiques et éthiques de l'informatique. J'ai choisi le thème de l'inclusivité lors de la conception d'expériences numériques pour mieux connaitre le sujet. Ce projet m'a permis d'améliorer mes compétences en rédaction en anglais. J'ai également appris à rédiger un article de recherche de manière professionnelle.",
    },
    {
        en: "Read the paper",
        fr: "Lire l'article",
    },
    {
        en: "Mentored project where we created, in a group of 4, a polling web platform for interactive video-game concerts.",
        fr: "Projet tutoré où nous avons créé, en équipe de 4 personnes, une plateforme web de sondage pour des concerts interactifs sur les jeux vidéo.",
    },
    {
        en: "Jan 2022",
        fr: "Janvier 2022",
    },
    {
        en: "Mentored project where we created, in a group of 4, a polling web platform for interactive video-game concerts. I was a full-stack developer during this project.",
        fr: "Projet tutoré où nous avons créé, en groupe de 4, une plateforme web de sondage pour des concerts interactifs sur  le thème des jeux vidéo. J'étais développeuse full-stack pendant ce projet.",
    },
    {
        en: "See Pixelophonia",
        fr: "Voir Pixelophonia",
    },
    {
        en: "Various projects I did during a design class I took.",
        fr: "Projets réalisés dans le cadre d'un cours de design.",
    },
    {
        en: "Graphite · Ink pens · Printmaking",
        fr: "Crayons · Feutres noirs · Gravure",
    },
    {
        en: "I was able to improve my illustration skills and craftsmanship while studying design. I also discovered printmaking and enhanced my composition skills.",
        fr: "J'ai pu améliorer mes compétences en illustration et mon savoir-faire tout en étudiant le design. J'ai également découvert la gravure et amélioré mes compétences en composition.",
    },
    {
        en: "Ink line project",
        fr: "Travail sur les lignes, feutres noirs",
    },
    {
        en: "Ink shape project",
        fr: "Travail sur les formes, feutres noirs",
    },
    {
        en: "Graphite texture project",
        fr: "Travail sur la texture, crayons de papier",
    },
    {
        en: "Printmaking project on the concept of \"Sanctuary\"",
        fr: "Gravure avec pour thème le mot \"Sanctuaire\"",
    },
    {
        en:"The Writer's Console",
        fr:"La commode de l'écrivaine",
    },
    {
        en: "3D creation of a still life scene in Blender.",
        fr: "Création d'une nature morte en 3D dans Blender.",
    },
    {
        en: "Dec 2021",
        fr: "Décembre 2021",
    },
    {
        en: "3D creation of a still life scene in Blender. I loved working on this project because it allowed me to create a story that goes beyond what we only see in the image, to provide it with a context and fill it with wonder.",
        fr: "Création d'une nature morte en 3D dans Blender. J'ai adoré travailler sur ce projet car il m'a permis de mettre en forme une histoire qui va au-delà de ce que l'on ne voit qu'à l'image.",
    },
    {
        en: "Digital bullet journal",
        fr: "Bullet journal digital",
    },
    {
        en: "Web development of a to-do list website in a bullet journal format using Vue.js.",
        fr: "Développent d'un site web de to-do list sous forme de bullet journal en Vue.js.",
    },
    {
        en: "Feb 2023",
        fr: "Février 2023",
    },
    {
        en: "Web development of a to-do list website in a bullet journal format using Vue.js.",
        fr: "Développement d'un site de to-do list sous forme de bullet journal avec Vue.js.",
    },
    {
        en: "",
        fr: "",
    },
]


//======================================================


const initialLang = "fr"
document.getElementById(initialLang).checked = true;

let LANGUAGE_IN_USE = initialLang


//======================================================

document.querySelectorAll('input[name="langSwitch"]').forEach((el) => {
    el.addEventListener("change", function(event) {
        LANGUAGE_IN_USE = el.value;
        document.querySelectorAll('input[name="langSwitch"]').forEach((el) => {el.parentNode.classList.remove('active')})
        el.parentNode.classList.add('active')

        // console.log(LANGUAGE_IN_USE);
        updateHTMLText()
    });
});

//updates the text according to the current chosen language
function updateHTMLText(){
    let stringsToBeResolved = document.querySelectorAll(`[translate]`);
    // console.log(stringsToBeResolved)
    stringsToBeResolved.forEach(stringToBeResolved => {
        let originaltextContent = stringToBeResolved.textContent;
        let resolvedText = translateText(originaltextContent, allTranslations);
        stringToBeResolved.textContent = resolvedText;
    });
}

function translateText(stringToBeResolved, allTranslations) {
    // console.log(stringToBeResolved)
    var matchingStringIndex = allTranslations.find(function(stringObj) {
        // Create an array of the objects values:
        let stringValues = Object.values(stringObj);
        // Now return if we can find that string anywhere in there
        return stringValues.includes(stringToBeResolved);
    });
    if (matchingStringIndex) {
        return matchingStringIndex[LANGUAGE_IN_USE];
    } else {
        // If we don't have a match in our language strings, return the original
        return stringToBeResolved;
    }
}