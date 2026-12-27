rat = 0;
scrolling = false;
currentImg = 1;
pause = false;

function page(num) {
    const pages = {
        1: `<h2>About Me...</h2>
        <p>
        <li>Im 16 <button popovertarget="popup" class="hidden-button" style="cursor: progress; text-decoration: underline;">years</button> old.
        <li>I like coding, even though im not the best at it.
        <li>I mod my old consoles.
        <li>My top favorite game is Minecraft.
        <li>I would much rather be at school than spend all my time at home.
        <li>I have too many intrests and can never finish a project.
        <li>I have a dog named Dahlia.
        <li>My favorite color is teal.
        <li>I have gone through chemotherapy for Acute Myeloid Leukemia (AML).
        </p>`,
        2: `<h2>Pets</h2>
        <p>I got a dog named Dahlia!<br>
        Here are some pictures of her:</p>
        <img class="dog-image" title="Hovering over the image will pause the scroll effect" id="dog-image" onmouseover="mouseover()" onmouseout="mouseoff()" src="media/baby-dog.jpg" alt="Dahlia the dog">`,
        3: `<h2>Big Life Events</h2>
        <p>Some big events in my life include...</br>WIP...</p>`
    };
    if (num == 2) {rat += 1;}
    if (rat >= 7) {
        document.getElementById("popup1").togglePopover();
        if (rat >= 50) {
            offline();
        };
    };
    document.getElementById("pages").innerHTML = pages[num] || `<error>smt went wrong</error>`;
    const navButtons = document.getElementsByClassName("nav-button");
    for (let i = 0; i < navButtons.length; i++) {
        navButtons[i].style.color = "#fff";
        navButtons[i].style.backgroundColor = "#404e3b";
    }
    document.getElementById(num).style.color = "#bac8b1";
    document.getElementById(num).style.backgroundColor = "#000";
}

function mouseover() {
    pause = true;
}

function mouseoff() {
    pause = false;
}

function scrollimg() {
    const images = {
        1: "media/baby-dog.jpg",
        2: "media/bush-dog.jpg",
        3: "media/christmas-dog.jpg",
        4: "media/happy-dog.jpg",
        5: "media/lonely-dog.jpg",
        6: "media/scary-dog.jpg",
        7: "media/window-dog.jpg"
    };

    if (currentImg > 7) {
        currentImg = 1;
    };
    if (pause) {
        setTimeout(scrollimg, 3000);
        return;
    }
    document.getElementById("dog-image").src = images[currentImg];
    currentImg++;
    setTimeout(scrollimg, 3000); 
}

function offline() {
    document.write('<body><style>body {background-color: #000; color: #fff;} b {color: red;} div {display: flex; justify-content: center; align-items: center; min-height: 100vh;}</style><title>rotatin&apos; rat</title><div><h1>TOTALY <b>RAT</b>ICAL<br>HIDDEN PAGE!</h1><img src="media/rat.gif" alt="rotating rat"></div></body>')
    }
scrollimg();