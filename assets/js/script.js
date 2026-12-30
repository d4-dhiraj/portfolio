$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        }, 500, 'linear')
    });

    // <!-- emailjs to mail contact form data -->
    $("#contact-form").submit(async function (event) {
        event.preventDefault();
        const form = this;
        const button = form.querySelector('button[type="submit"]');
        const result = form.querySelector('#contact-result');
        if (button.disabled) return;

        result.textContent = 'Sending...';
        result.className = 'contact-result';
        button.disabled = true;
        try {
            if (!window.emailjs || typeof emailjs.sendForm !== 'function') throw new Error('EmailJS unavailable');
            emailjs.init('wwIrfqWwHTamCiA2I');
            const response = await emailjs.sendForm('contact_service', 'template_contact', form);
            if (Number(response.status) !== 200) throw new Error('EmailJS did not accept the message');
            form.reset();
            result.textContent = 'Service accepted your message. Delivery unconfirmed.';
            result.classList.add('contact-result-success');
            try {
                if (window.portfolioAnalytics) window.portfolioAnalytics.capture('contact_submission_succeeded');
            } catch (analyticsError) {
                console.warn('Contact action tracking failed', analyticsError);
            }
        } catch (error) {
            console.error('Contact form send failed', error);
            result.textContent = "Couldn't send. Retry or email Dhiraj.";
            result.classList.add('contact-result-error');
        } finally {
            button.disabled = false;
        }
    });
    // <!-- emailjs to mail contact form data -->

});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Dhiraj Maurya";
            $("#favicon").attr("href", "assets/images/favicon.png");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "assets/images/favhand.png");
        }
    });


// <!-- typed js effect starts -->
if (document.querySelector(".typing-text")) {
    new Typed(".typing-text", {
        strings: ["MERN Stack Developer", "Open Source Contributor", "DSA Learner", "Problem Solver", "Competitive Programming Learner"],
        loop: true,
        typeSpeed: 50,
        backSpeed: 25,
        backDelay: 500,
    });
}
// <!-- typed js effect ends -->

async function fetchData(type = "skills") {
    let response
    type === "skills" ?
        response = await fetch("skills.json")
        :
        response = await fetch("./projects/projects.json")
    const data = await response.json();
    return data;
}

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
        const groups = [
                {
                        title: "Languages",
                        skills: ["C++", "JavaScript", "HTML5", "CSS3"]
                },
                {
                        title: "Frontend",
                        skills: ["ReactJS", "TailwindCSS", "Bootstrap"]
                },
                {
                        title: "Backend & Database",
                        skills: ["NodeJS", "ExpressJS", "MongoDB", "REST API"]
                },
                {
                        title: "Tools & Platforms",
                        skills: ["Git", "GitHub", "Linux", "Cloudinary"]
                },
                {
                        title: "Problem Solving & AI",
                        skills: ["Data Structures & Algorithms", "Competitive Programming", "Gemini API"]
                }
        ];

        const skillByName = new Map(skills.map(skill => [skill.name, skill]));
        let skillHTML = groups.map(group => `
                <article class="skill-group">
                    <h3>${group.title}</h3>
                    <div class="skill-list">
                        ${group.skills.map(name => {
                                const skill = skillByName.get(name);
                                if (!skill) return "";
                                return `
                                    <div class="skill-item">
                                        <img src="${skill.icon}" alt="${skill.name} icon" />
                                        <span>${skill.name}</span>
                                    </div>`;
                        }).join("")}
                    </div>
                </article>
        `).join("");

    skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
    let projectsContainer = document.querySelector("#work .box-container");
    let projectHTML = "";
    projects.slice(0, 3).filter(project => project.category != "android").forEach(project => {
        projectHTML += `
        <div class="box tilt">
      <img draggable="false" src="/assets/images/projects/${project.image}.png" alt="project" />
      <div class="content">
        <div class="tag">
        <h3>${project.name}</h3>
        </div>
        <div class="desc">
          <p>${project.desc}</p>
          <div class="btns">
            <a href="${project.links.view}" class="btn" target="_blank" rel="noopener noreferrer"><i class="fas fa-eye"></i> Live Demo</a>
            <a href="${project.links.code}" class="btn" target="_blank" rel="noopener noreferrer"><i class="fas fa-code"></i> GitHub</a>
          </div>
          ${project.article ? `<a href="${project.article}" class="article-link" aria-label="Read article about ${project.name}">Read article</a>` : ''}
        </div>
      </div>
    </div>`
    });
    projectsContainer.innerHTML = projectHTML;

    // <!-- tilt js effect starts -->
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
    // <!-- tilt js effect ends -->

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });

    /* SCROLL PROJECTS */
    srtop.reveal('.work .box', { interval: 200 });

}

fetchData().then(data => {
    showSkills(data);
});

fetchData("projects").then(data => {
    showProjects(data);
});

// <!-- tilt js effect starts -->
VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
    if (e.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
}

/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL SKILLS */
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });
