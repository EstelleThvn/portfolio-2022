async function animExitPage(urlDepart, urlArrivee){
    switch(urlDepart){
        case "/":
            animExitHomePage(urlArrivee);
            await delayAnim(800);
            break;
        case"/works":
        case"/bullet-journal":
        case"/hootbook":
        case"/who-said-it":
        case"/surrealist":
        case"/pixelophonia":
        case"/research":
            animExitWorks(urlArrivee);
            await delayAnim(900);
            break;
        case "/works/bullet-journal":
        case "/works/hootbook":
        case "/works/who-said-it":
        case "/works/surrealist":
        case "/works/research":
        case "/works/pixelophonia":
        case "/works/design":
        case "/works/blender-still-life":
        case "/works/data-design":
        case "/works/drawing":
            animExitWorkDetails();
            await delayAnim(800);
            break;
        case "/about-me":
            animExitAboutMe();
            await delayAnim(800);
            break;
        case "/archives":
            animExitArchives();
            await delayAnim(800);
            break;
    }
    // console.log('fin anim exit page')
}

async function animEnterPage(urlDepart, urlArrivee){
    // console.log('debut de anim enter page')
    switch(urlArrivee){
        case "/":
            animEnterHomePage(urlDepart);
            await delayAnim(400);
            break;
        case"/works":
        case"/bullet-journal":
        case"/hootbook":
        case"/who-said-it":
        case"/surrealist":
        case"/pixelophonia":
        case"/research":
            animEnterWorks(urlDepart);
            await delayAnim(800);
            break;
        case "/works/bullet-journal":
        case "/works/hootbook":
        case "/works/who-said-it":
        case "/works/surrealist":
        case "/works/research":
        case "/works/pixelophonia":
        case "/works/design":
        case "/works/blender-still-life":
        case "/works/data-design":
        case "/works/drawing":
            animEnterWorkDetails();
            break;
        case "/about-me":
            animEnterAboutMe();
            break;
        case "/archives":
            animEnterArchives();
            break;
    }
}


async function animEnterHomePage(urlDepart){
    if(!requiredCanvas.includes(urlDepart)){
        //ANIMER L'APPARITION DU CANVAS
        document.querySelectorAll('#canvasBg, #canvasStars').forEach(el => el.style.opacity = 1);
        await delayAnim(200);
    }
    document.querySelector('.content-homepage').classList.add("anim-visible");

    // document.querySelector('.content-homepage').onload = function () {
        // document.querySelector('.content-homepage .object-decor-svg').contentDocument.querySelector('svg').classList.add("anim-visible");
    // }
}

async function animExitHomePage(urlArrivee){
    document.querySelector('.content-homepage').classList.remove("anim-visible");
    
    if(!requiredCanvas.includes(urlArrivee)){
        //ANIMER LA DISPARITION DU CANVAS
        await delayAnim(200);
        document.querySelectorAll('#canvasBg, #canvasStars').forEach(el => el.style.opacity = 0);
    }
}

async function animEnterWorks(urlDepart){
    if(!requiredCanvas.includes(urlDepart)){
        //ANIMER L'APPARITION DU CANVAS
        document.querySelectorAll('#canvasBg, #canvasStars').forEach(el => el.style.opacity = 1);
        await delayAnim(200);
    }
    document.querySelector('.content-homepage').classList.add("anim-visible");
}

async function animExitWorks(urlArrivee){
    document.querySelector('.content-homepage').classList.remove("anim-visible");

    if(worksHome.includes(urlArrivee)){
        document.querySelectorAll('.home-works-content .visuel-works .border-img img').forEach(el => el.style.opacity = 1);
        document.querySelector('.home-works-content .visuel-works .background-visuel').style.width = "100%"
    }
    else{
        document.querySelectorAll('.home-works-content .visuel-works .border-img img').forEach(el => el.style.opacity = 0);
        document.querySelector('.home-works-content .visuel-works .background-visuel').style.width = "0"
    }

    if(!requiredCanvas.includes(urlArrivee)){
        //ANIMER LA DISPARITION DU CANVAS
        await delayAnim(200);
        document.querySelectorAll('#canvasBg, #canvasStars').forEach(el => el.style.opacity = 0);
    }
}

function animEnterWorkDetails(){
    document.querySelector('.work-details-container').classList.add("anim-visible");
}

function animExitWorkDetails(){
    document.querySelector('.work-details-container').classList.remove("anim-visible");
}

function animEnterArchives(){
    document.querySelector('.archives-container').classList.add("anim-visible");
}

function animExitArchives(){
    document.querySelector('.archives-container').classList.remove("anim-visible");
}

function animEnterAboutMe(){
    document.querySelector('.about-me-container').classList.add("anim-visible");
}

function animExitAboutMe(){
    document.querySelector('.about-me-container').classList.remove("anim-visible");
}