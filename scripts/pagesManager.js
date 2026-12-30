const routes = {
    '/' : 'home/homepage',
    '/works' : 'home/bullet-journal',
    '/bullet-journal' : 'home/bullet-journal',
    '/hootbook' : 'home/hootbook',
    '/who-said-it' : 'home/who-said-it',
    '/surrealist' : 'home/surrealist',
    '/research' : 'home/research',
    '/pixelophonia' : 'home/pixelophonia',

    '/works/bullet-journal' : 'works/bullet-journal',
    '/works/hootbook' : 'works/hootbook',
    '/works/who-said-it' : 'works/who-said-it',
    '/works/pixelophonia' : 'works/pixelophonia',
    '/works/blender-still-life' : 'works/blender-still-life',
    '/works/data-design' : 'works/data-design',
    '/works/drawing' : 'works/drawing',
    '/works/design' : 'works/design',
    '/works/surrealist' : 'works/surrealist',
    '/works/research' : 'works/research',

    '/archives' : 'archives',
    '/about-me' : 'about-me',
};

const requiredCanvas = ["/","/works", "/bullet-journal", "/hootbook","/who-said-it","/surrealist","/pixelophonia","/research",];
const worksHome = ["/works", "/bullet-journal", "/hootbook","/who-said-it","/surrealist","/pixelophonia","/research",];
const requiredSmoothScroll = ["/archives","/about-me", "/works/bullet-journal", "/works/hootbook","/works/who-said-it","/works/surrealist","/works/research","/works/pixelophonia","/works/design","/works/blender-still-life","/works/data-design","/works/drawing"];

const scrollHome = {
    '/' : ["/","/bullet-journal"],
    '/works' : ["/","/hootbook"],
    '/bullet-journal' : ["/","/hootbook"],
    '/hootbook' : ["/bullet-journal","/who-said-it"],
    '/who-said-it' : ["/hootbook","/surrealist"],
    '/surrealist' : ["/who-said-it","/pixelophonia"],
    '/pixelophonia' : ["/surrealist","/research"],
    '/research' : ["/pixelophonia","/research"],
}
    

// ----------------------------------------------- //
// ----------------- REFRESH PAGE ---------------- //
// ----------------------------------------------- //
// ----- chercher le contenu de la page Ajax ----- //

// console.log(window.location.pathname)
let pageUrl = window.location.pathname;
const section = document.querySelector('section.page-content');

let hoverables;
let idHoverables;
loadHomePage();

let homeAnimation; //variable globale pour l'animation en page d'accueil
let timeOutAnimation;

function loadHomePage() {
    fetch(`pages/${routes['/']}.html`)
        .then(function (response) {
            response.text()
                .then(function (text) {
                    section.innerHTML = text;
                })
                .then(function () {
                    startCanvas();

                    //mouse
                    updateHoverables();
                    // clickHoverables(hoverables, pageUrl);
                    updateLocomotiveScrollOnPageChange(pageUrl)
                });
    });
};

// ----------------------------------------------- //
// ----------------------------------------------- //


// ----------------------------------------------- //
// ----------------- LOADER PAGE ----------------- //
// ----------------------------------------------- //

document.onreadystatechange = function(e) {
    if(document.readyState=="interactive") {
        // all = document.getElementsByTagName("*");
        let all = document.querySelectorAll("img");
        let per_inc=1/all.length;
        let nbEleCompleted = 0;

        all.forEach((ele) => {
            ele.onload = () => {
                // console.log(ele, "KFDHGSJKKLFJ");
                nbEleCompleted++;
                document.getElementById("progress-bar").style.flexGrow=per_inc*nbEleCompleted;
            };
        });
    }
    if(document.readyState=="complete") {
        document.getElementById("progress-bar").style.flexGrow=1;
        //lancer animation de disparition du loader
        setTimeout(animEndLoader, 600);
        setTimeout(function(){
            document.getElementById("loader-container").remove(); 
            //ON MET LE SCROLL EVENT LISTENER POUR CHANGER DE PAGE
            if(requiredCanvas.includes(pageUrl)){startscrollEventHandler()}
        }, 1800);

        //start animation homepage
        setTimeout( function () {document.querySelectorAll('#canvasBg, #canvasStars').forEach(el => el.style.opacity = 1);}, 400);
        setTimeout(animEnterHomePage, 1200);
    }
}

function animEndLoader(){
    document.getElementById("loader-info-container").classList.add("end-loader");

    setTimeout(function(){
        document.getElementById("loader-container").classList.add("end-loader");
    }, 200);
}

// ----------------------------------------------- //
// ----------------------------------------------- //


// ----------------------------------------------- //
// --------------- CHANGER DE PAGE --------------- //
// ----------------------------------------------- //
const delayAnim = ms => new Promise(res => setTimeout(res, ms));

async function changePage(urlDepart, urlArrivee) {
        // locomotiveScroll.scrollTo(0);

        pageUrl = urlArrivee;

        // console.log(urlDepart, urlArrivee);

        updateActivatedPageMenu(pageUrl);

        // ur bg du menu en responsive mobile
        document.querySelector('.menu.top').classList.remove('backdrop-blur');
        document.querySelector('.menu.bottom').classList.remove('backdrop-blur');
        if(!requiredCanvas.includes(urlArrivee)){//si on est pas dans les pages avec le canvas
            document.querySelector('.menu.top').classList.add('backdrop-blur');
            document.querySelector('.menu.bottom').classList.add('backdrop-blur');
        }
        //-----------------------------------

        if(worksHome.includes(urlArrivee)){
            document.querySelector('.menu.top').children[1].removeEventListener('mouseenter', onMouseHover);
            // document.querySelector('.menu.top').children[1].removeEventListener('mouseleave', onMouseHoverOut);
        }

        if(requiredCanvas.includes(urlDepart)){
            stopscrollEventHandler()
        }


        await animExitPage(urlDepart, urlArrivee)


        fetch(`pages/${routes[urlArrivee]}.html`)
        .then(function (response) {
            response.text()
                .then(function (text) {
                    if(requiredCanvas.includes(urlDepart) && requiredCanvas.includes(urlArrivee)){ //si on doit garder le canvas en fond, ou que des bouts d'infos pour les travaux
                        if(worksHome.includes(urlDepart) && worksHome.includes(urlArrivee)){
                            // console.log('Changer que des bouts !!!!!!!!!!!!!')
                            const parser = new DOMParser();
                            section.querySelector('.content-canvas-infos .visuel-works img').src = parser.parseFromString(text, "text/html").querySelector('.content-canvas-infos .visuel-works img').src;
                            section.querySelector('.content-canvas-infos .visuel-works h3').innerHTML = parser.parseFromString(text, "text/html").querySelector('.content-canvas-infos .visuel-works h3').innerHTML;
                            section.querySelector('.content-canvas-infos .infos-works').innerHTML = parser.parseFromString(text, "text/html").querySelector('.content-canvas-infos .infos-works').innerHTML;
                        }
                        else{
                            const parser = new DOMParser();
                            section.querySelector('.content-canvas-infos').innerHTML = parser.parseFromString(text, "text/html").querySelector('.content-canvas-infos').innerHTML;
                        }
                    }
                    else{
                        section.innerHTML = text;

                        switch (urlArrivee) {
                            case "/":
                            case"/works":
                            case"/bullet-journal":
                            case"/hootbook":
                            case"/who-said-it":
                            case"/surrealist":
                            case"/research":
                            case"/pixelophonia":
                                startCanvas();
                                break;
                            
                            case "/about-me":
                                stopCanvas();
                                break;
                            case "/archives":
                                stopCanvas();
                                break;
    
                            default:
                                stopCanvas();
                        }
                    }
                    updateHoverables();
                    
                    //------  update le texte si on est pas dans la langue initiale
                    if(LANGUAGE_IN_USE!=initialLang){
                        updateHTMLText()
                        console.log('updateText')
                    } 
                    //------

                    // console.log(document.querySelector('.page-content').getBoundingClientRect())
                    

                    updateLocomotiveScrollOnPageChange(urlArrivee)

                    //-------- WAIT FOR ALL CONTENT TO BE LOADED BEFORE ANIMATION (ENTREE PAGE) AND LOCOMOTIVE SCROLL UPDATE   
                    var imagesLoaded = 0;
                    var images= section.querySelectorAll('section.page-content img')
                    var totalImages = images.length;
                    // console.log(images.length)

                    //s'assure que toute nos images sont prise en compte pour le loaded (si jamais y a des images qui on déjà été loadée avant)
                    images.forEach( img => {
                        var newImg = new Image();
                        // console.log(newImg)
                        newImg.onload = imageLoaded();
                        newImg.src = img.src;
                    })
                    
                    function imageLoaded() {
                        imagesLoaded++;
                        if (imagesLoaded == totalImages) {
                            allImagesLoaded();
                        }
                    }

                    //une fois que toutes les images de la nouvelle page sont chargées, on update locomotive scroll pour que la hauteur de la page ne coupe pas le bas de la page
                    function allImagesLoaded() {
                        // console.log("ALL NEW IMAGES ARE LOADED");

                        //setTimeout because we wait a tiny bit before going on the other page (solution temporaire pour les images qui chargent)
                        setTimeout(function(){
                            // on attend la fin de l'animation d'entrée dans la page pour declancher le scroll (pour les pages avec le fond particules, qui ont le scroll, parce que sinon on scroll trop vite entre les pages)
                            animEnterPage(urlDepart, urlArrivee).then( () => {
                                if(requiredCanvas.includes(urlArrivee)){
                                    // console.log('animEnterPage est fini')
                                    startscrollEventHandler();
                                }                                
                                locomotiveScroll.update();
                            })
                        }, 120)
                    }
                    
                    //------------------------------------------------------------------------------------------
                    
                })
                
        });
        

}

function updateLocomotiveScrollOnPageChange(urlPage) {    
    locomotiveScroll.smooth = false;    
    
    document.querySelector('.page-content').style.width = "100%"
    if (requiredSmoothScroll.includes(urlPage)) {
        locomotiveScroll.smooth = true;
    } 
    else {
        locomotiveScroll.smooth = false;
    }

    locomotiveScroll.destroy()
    locomotiveScroll.init()
    locomotiveScroll.update();

    // console.log(locomotiveScroll.smooth)
}


function updateActivatedPageMenu(url){
    document.querySelector('.menu.bottom').children[0].classList.remove('menu-btn-activated');
    document.querySelector('.menu.bottom').children[1].classList.remove('menu-btn-activated');
    document.querySelector('.menu.top').children[0].classList.remove('menu-btn-activated');
    document.querySelector('.menu.top').children[1].classList.remove('menu-btn-activated');
    document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.remove('activated');
    document.querySelector('.menu.top .vertical-bar').children[0].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.remove('activated');
    document.querySelector('.menu.top .vertical-bar').children[1].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.remove('activated');
    document.querySelector('.menu.top .vertical-bar').children[2].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.remove('activated');
    document.querySelector('.menu.top .vertical-bar').children[3].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.remove('activated');
    document.querySelector('.menu.top .vertical-bar').children[4].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.remove('activated');
    document.querySelector('.menu.top .vertical-bar').children[5].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.remove('activated');

    switch (url) {
        case "/":
            document.querySelector('.menu.top').children[0].classList.add('menu-btn-activated');
            break;
        case"/works":
        case"/bullet-journal":
            document.querySelector('.menu.top').children[1].classList.add('menu-btn-activated');
            document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.add('activated');
            document.querySelector('.menu.top').children[1].removeEventListener('click', onMouseClick); 

            document.querySelector('.menu.top .vertical-bar').children[0].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.add('activated');
            break;
        case"/hootbook":
            document.querySelector('.menu.top').children[1].classList.add('menu-btn-activated');
            document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.add('activated');
            document.querySelector('.menu.top').children[1].removeEventListener('click', onMouseClick); 

            document.querySelector('.menu.top .vertical-bar').children[1].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.add('activated');
            break;
        case"/who-said-it":
            document.querySelector('.menu.top').children[1].classList.add('menu-btn-activated');
            document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.add('activated');
            document.querySelector('.menu.top').children[1].removeEventListener('click', onMouseClick); 

            document.querySelector('.menu.top .vertical-bar').children[2].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.add('activated');
            break;
        case"/surrealist":
            document.querySelector('.menu.top').children[1].classList.add('menu-btn-activated');
            document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.add('activated');
            document.querySelector('.menu.top').children[1].removeEventListener('click', onMouseClick); 

            document.querySelector('.menu.top .vertical-bar').children[3].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.add('activated');
            break;
        case"/pixelophonia":
            document.querySelector('.menu.top').children[1].classList.add('menu-btn-activated');
            document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.add('activated');
            document.querySelector('.menu.top').children[1].removeEventListener('click', onMouseClick); 

            document.querySelector('.menu.top .vertical-bar').children[4].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.add('activated');
            break;
        case"/research":
            document.querySelector('.menu.top').children[1].classList.add('menu-btn-activated');
            document.querySelector('.menu.top').querySelector('.works-choose-sparkle').contentDocument.querySelector('.sparkle').classList.add('activated');
            document.querySelector('.menu.top').children[1].removeEventListener('click', onMouseClick); 

            document.querySelector('.menu.top .vertical-bar').children[5].querySelector('.menu-btn-work').contentDocument.querySelector('.spark-full').classList.add('activated');
            break;
        case "/about-me":
            document.querySelector('.menu.bottom').children[0].classList.add('menu-btn-activated');
            break;
        case "/archives":
            document.querySelector('.menu.bottom').children[1].classList.add('menu-btn-activated');
            break;
    }
}

function startCanvas(){
    init();
    homeAnimation = requestAnimationFrame(animate);
    window.addEventListener('resize', onResize);
}
function stopCanvas(){
    clearTimeout(timeOutAnimation);
    cancelAnimationFrame(homeAnimation);
    window.removeEventListener('resize', onResize);
}
// ----------------------------------------------- //
// ----------------------------------------------- //


// ----------------------------------------------- //
// -------------------- CURSOR ------------------- //
// ----------------------------------------------- //

let smallCursor = document.querySelector('.cursor').querySelector('.small-circle');
let bigCursor = document.querySelector('.cursor').querySelector('.big-circle');

let mousePosX = 0; 
let mousePosY = 0;

document.addEventListener('mousemove', (e) => {
    mousePosX = e.clientX;
    mousePosY = e.clientY;
    smallCursor.style.left = (mousePosX - 3) + "px";
    smallCursor.style.top = (mousePosY - 3) + "px";

    bigCursor.style.left = (mousePosX - 12) + "px";
    bigCursor.style.top = (mousePosY - 12) + "px";

    
});

let delay = 5, revisedMousePosX = 0, revisedMousePosY = 0;

function delayMouseFollow() {
    requestAnimationFrame(delayMouseFollow);

    revisedMousePosX += (mousePosX - 12 - revisedMousePosX) / delay;
    revisedMousePosY += (mousePosY - 12 - revisedMousePosY) / delay; 

    bigCursor.style.top = revisedMousePosY + 'px';
    bigCursor.style.left = revisedMousePosX + 'px';
}
delayMouseFollow();


function onMouseHover() {
    bigCursor.style.transform = "scale(3)";
    bigCursor.style.opacity = "0.2";
    document.querySelector("body").style.cursor = "pointer";
}
function onMouseHoverOut() {
    bigCursor.style.transform = "scale(1)";
    bigCursor.style.opacity = "0.4";
    document.querySelector("body").style.cursor = "default";
}

function onMouseClick(e) {
    e.preventDefault();

    const urlDepart = pageUrl;

    const urlArrivee = this.getAttribute("href");

    if(urlDepart!=urlArrivee){
        // console.log(urlDepart, urlArrivee)
        changePage(urlDepart, urlArrivee);
    }

    // console.log('e.target', e.target)

    if(this.classList.contains('works-btn-interne')){ //remettre le curseur à 1 quand c'est le bouton interne des works home
        bigCursor.style.transform = "scale(1)";
    }
    
    
}

function updateHoverables() {  

    hoverables = document.querySelectorAll('.link:not(.menu-btn-activated), a, .language-switch-ctn>label');
    // console.log(hoverables)

    for (let i = 0; i < hoverables.length; i++) {
        hoverables[i].addEventListener('mouseenter', onMouseHover);
        hoverables[i].addEventListener('mouseleave', onMouseHoverOut);
        if(!hoverables[i].classList.contains('ext-link')){
            hoverables[i].addEventListener('click', onMouseClick);
        }
    }
}


function onScroll(event) {
    // console.log('FAIT LE SCROLL')
    if (requiredCanvas.includes(pageUrl)) {
        const urlDepart = pageUrl;

        let urlArrivee;
        
        if (event.deltaY < 0) {
            // console.log('scrolling up');
            urlArrivee = scrollHome[urlDepart][0];
        } else if (event.deltaY > 0) {
            // console.log('scrolling down');
            urlArrivee = scrollHome[urlDepart][1];
        }
        else{
            //si c'est pas un scroll vertical on fait rien et on arrete
            return;
        }

        if (urlDepart!=urlArrivee) {
            // console.log(urlDepart, urlArrivee)
            scrollingHomeWorks = true;
            
            changePage(urlDepart, urlArrivee);
        }
    }
}


function createScrollEventHandler(milliseconds)
{
  let allowed = true;
  return (event) =>
  {
        if (allowed)
        {
        onScroll(event)
          allowed = false;
          setTimeout(()=>
          {
            allowed = true;
          },milliseconds);
        }  
  }
}

let scrollEventHandler = createScrollEventHandler(1000); // 1 seconds


function startscrollEventHandler(){
    window.addEventListener("wheel", scrollEventHandler);
}

function stopscrollEventHandler(){
    window.removeEventListener("wheel", scrollEventHandler);
}


// ----------------------------------------------- //
// ----------------------------------------------- //