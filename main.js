import gsap from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/index.js";
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/ScrollTrigger.js";

gsap.registerPlugin(ScrollTrigger);

const loadingScreen = document.querySelector("#loading");

if (loadingScreen) {
    setTimeout(() => {
        loadingScreen.style.opacity = "0";

        setTimeout(() => {
            loadingScreen.style.display = "none";
        }, 600);
    }, 800);
}

const featuredDetails = {

    competitions: {
        title: "Competitions",
        tag: "Challenge • Compete • Conquer",
        text:
            "Push your limits through technical challenges spanning robotics, AI, coding, design, engineering, and innovation.",
        image:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
    },

    workshops: {
        title: "Workshops",
        tag: "LEARN • BUILD • EXPLORE",
        text:
            "Get hands-on experience with emerging technologies through expert-led workshops and practical sessions.",
        image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
    },

    sponsors: {
        title: "Sponsors",
        tag: "BACKING THE FUTURE",
        text:
            "Meet the partners and supporters driving innovation, opportunity, and a bigger stage for next-generation ideas.",
        image:
            "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80"
    },

    "tickets-stay": {
        title: "Tickets & Stay",
        tag: "PLAN • BOOK • ARRIVE",
        text:
            "Get your entry pass, explore stay options, and make your visit seamless from registration to the final day.",
        image:
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80"
    }

};

const showcaseImage = document.querySelector(".showcase-image");
const showcaseTitle = document.querySelector(".showcase-title");
const showcaseTag = document.querySelector(".showcase-tag");
const showcaseText = document.querySelector(".showcase-text");

function updateFeature(featureKey) {
    const details = featuredDetails[featureKey];
    if (!details) return;

    showcaseTag.textContent = details.tag;
    showcaseTitle.textContent = details.title;
    showcaseText.textContent = details.text;
    showcaseImage.style.backgroundImage = `linear-gradient(135deg, rgba(19, 15, 40, 0.22), rgba(7, 8, 24, 0.78)), url("${details.image}")`;
}

const cards = document.querySelectorAll(".feature-card");
const portalLayout = document.querySelector(".portal-layout");
const introPanel = document.querySelector(".intro-panel");
const showcasePanel = document.querySelector(".showcase-panel");

function revealFeatureLayout() {
    const shouldReveal = true;

    if (portalLayout) portalLayout.classList.add("visible");
    if (introPanel) introPanel.classList.add("visible");
    if (showcasePanel) showcasePanel.classList.add("visible");

    cards.forEach((card, index) => {
        card.classList.add("visible");
        card.style.transitionDelay = `${index * 0.12}s`;
    });
}

cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        cards.forEach((item) => item.classList.remove("active"));
        card.classList.add("active");
        updateFeature(card.dataset.feature);
    });

    card.addEventListener("focus", () => {
        cards.forEach((item) => item.classList.remove("active"));
        card.classList.add("active");
        updateFeature(card.dataset.feature);
    });
});

window.addEventListener("scroll", revealFeatureLayout, { passive: true });
revealFeatureLayout();

updateFeature("competitions");

// ----------------------------------
// BASIC SETUP
// ----------------------------------

const canvas = document.querySelector("#experience");
const scene = new THREE.Scene();

scene.background = new THREE.Color(0x02030a);
scene.fog = new THREE.FogExp2(0x02030a, 0.025);

// ----------------------------------
// CAMERA
// ----------------------------------

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 8;

// ----------------------------------
// RENDERER
// ----------------------------------

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ----------------------------------
// LIGHT
// ----------------------------------

const ambientLight = new THREE.AmbientLight(0xffffff, 1);
const coreLight = new THREE.PointLight(0x6b7cff, 40, 25);
coreLight.position.set(0, 0, 2);
scene.add(coreLight);

const rimLight = new THREE.PointLight(0x8fffff, 8, 15);
rimLight.position.set(-4, 2, 4);
scene.add(rimLight);
scene.add(ambientLight);

// ----------------------------------
// CENTRAL OBJECT
// ----------------------------------

const geometry = new THREE.IcosahedronGeometry(2, 2);
const material = new THREE.MeshStandardMaterial({
    color: 0x39415c,
    metalness: 1,
    roughness: 0.18,
    wireframe: true
});

const core = new THREE.Mesh(geometry, material);
scene.add(core);

const innerGeometry = new THREE.IcosahedronGeometry(1.3, 2);
const innerMaterial = new THREE.MeshStandardMaterial({
    color: 0x536080,
    metalness: 1,
    roughness: 0.1,
    wireframe: true
});

const innerCore = new THREE.Mesh(innerGeometry, innerMaterial);
scene.add(innerCore);

const glowGeometry = new THREE.SphereGeometry(0.55, 32, 32);
const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x7f8cff });
const glow = new THREE.Mesh(glowGeometry, glowMaterial);
scene.add(glow);

const haloGeometry = new THREE.SphereGeometry(0.9, 32, 32);
const haloMaterial = new THREE.MeshBasicMaterial({
    color: 0x5366ff,
    transparent: true,
    opacity: 0.08
});
const halo = new THREE.Mesh(haloGeometry, haloMaterial);
scene.add(halo);

// ----------------------------------
// PORTAL RINGS
// ----------------------------------

const portalGeometry = new THREE.TorusGeometry(2.8, 0.035, 16, 128);
const portalMaterial = new THREE.MeshBasicMaterial({
    color: 0x6574ff,
    transparent: true,
    opacity: 0
});
const portal = new THREE.Mesh(portalGeometry, portalMaterial);
portal.rotation.x = Math.PI / 2;
portal.scale.set(0.1, 0.1, 0.1);
scene.add(portal);

const portal2Geometry = new THREE.TorusGeometry(3.2, 0.018, 16, 128);
const portal2Material = new THREE.MeshBasicMaterial({
    color: 0x9fffff,
    transparent: true,
    opacity: 0
});
const portal2 = new THREE.Mesh(portal2Geometry, portal2Material);
portal2.rotation.x = Math.PI / 2;
portal2.scale.set(0.1, 0.1, 0.1);
scene.add(portal2);

// ----------------------------------
// PARTICLES
// ----------------------------------

const particleGeometry = new THREE.BufferGeometry();
const particleCount = 900;
const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 80;
}

particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

const particleMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.035
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// ----------------------------------
// MOUSE
// ----------------------------------

const mouse = { x: 0, y: 0 };

window.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

// ----------------------------------
// ANIMATION
// ----------------------------------

function animate() {
    requestAnimationFrame(animate);

    core.rotation.x += 0.002;
    core.rotation.y += 0.004;
    innerCore.rotation.x += 0.003;
    innerCore.rotation.y += 0.005;

    glow.scale.x = 1 + Math.sin(Date.now() * 0.003) * 0.08;
    glow.scale.y = 1 + Math.sin(Date.now() * 0.003) * 0.08;
    glow.scale.z = 1 + Math.sin(Date.now() * 0.003) * 0.08;

    particles.rotation.y += 0.0003;
    particles.rotation.x += 0.0005;

    camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.03;
    camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    portal.rotation.z += 0.002;
    portal2.rotation.z -= 0.003;

    renderer.render(scene, camera);
}

animate();

// ----------------------------------
// SCROLL EXPERIENCE
// ----------------------------------

const scrollSpace = document.querySelector("#scroll-space");

if (gsap && ScrollTrigger) {
    gsap.to(camera.position, {
        z: 0.5,
        scrollTrigger: {
            trigger: scrollSpace || document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            markers: false
        }
    });

    gsap.to(".core-overlay", {
        autoAlpha: 0.9,
        scrollTrigger: {
            trigger: scrollSpace || document.documentElement,
            start: "top top",
            end: "35% top",
            scrub: true
        }
    });

    if (scrollSpace) {
        gsap.to(core.scale, {
            x: 4.2,
            y: 4.2,
            z: 4.2,
            scrollTrigger: {
                trigger: scrollSpace,
                start: "top top",
                end: "70% top",
                scrub: 1
            }
        });

        gsap.to(innerCore.scale, {
            x: 5.2,
            y: 5.2,
            z: 5.2,
            scrollTrigger: {
                trigger: scrollSpace,
                start: "top top",
                end: "70% top",
                scrub: 1
            }
        });

        gsap.to(coreLight, {
            intensity: 95,
            scrollTrigger: {
                trigger: scrollSpace,
                start: "20% top",
                end: "70% top",
                scrub: 1
            }
        });

        gsap.to(glow.scale, {
            x: 2.4,
            y: 2.4,
            z: 2.4,
            scrollTrigger: {
                trigger: scrollSpace,
                start: "40% top",
                end: "70% top",
                scrub: 1
            }
        });

        gsap.to(core.rotation, {
            x: Math.PI * 2,
            y: Math.PI * 3,
            scrollTrigger: {
                trigger: scrollSpace,
                start: "top top",
                end: "70% top",
                scrub: 1
            }
        });

        gsap.to(innerCore.rotation, {
            x: -Math.PI * 3,
            y: -Math.PI * 4,
            scrollTrigger: {
                trigger: scrollSpace,
                start: "top top",
                end: "70% top",
                scrub: 1
            }
        });
    }

    gsap.to(portal.scale, {
        x: 1,
        y: 1,
        z: 1,
        scrollTrigger: {
            trigger: scrollSpace || document.documentElement,
            start: "45% top",
            end: "70% top",
            scrub: 1
        }
    });

    gsap.to(portal2.scale, {
        x: 1,
        y: 1,
        z: 1,
        scrollTrigger: {
            trigger: scrollSpace || document.documentElement,
            start: "50% top",
            end: "75% top",
            scrub: 1
        }
    });

    gsap.to(portalMaterial, {
        opacity: 0.8,
        scrollTrigger: {
            trigger: scrollSpace || document.documentElement,
            start: "45% top",
            end: "65% top",
            scrub: 1
        }
    });

    gsap.to(portal2Material, {
        opacity: 0.5,
        scrollTrigger: {
            trigger: scrollSpace || document.documentElement,
            start: "50% top",
            end: "70% top",
            scrub: 1
        }
    });
}

// ----------------------------------
// RESPONSIVE
// ----------------------------------

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

