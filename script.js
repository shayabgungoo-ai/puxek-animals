const canvas = document.getElementById("pet-canvas");

const pets = {
    cat: {
        name: "Mochi", type: "CAT",
        colour: "#85818c", light: "#aaa5b1",
        dark: "#30283b", belly: "#fff5ed", pink: "#ed91ae"
    },
    dog: {
        name: "Biscuit", type: "DOG",
        colour: "#b87949", light: "#d49a6c",
        dark: "#30283b", belly: "#fff0d9", pink: "#e99c9b"
    },
    rabbit: {
        name: "Clover", type: "RABBIT",
        colour: "#eee5ec", light: "#ffffff",
        dark: "#30283b", belly: "#ffffff", pink: "#ee91b3"
    },
    penguin: {
        name: "Pebble", type: "PENGUIN",
        colour: "#34394c", light: "#565d77",
        dark: "#282b40", belly: "#fffdf5", pink: "#e8a044"
    },
    fox: {
        name: "Maple", type: "FOX",
        colour: "#e58a3d", light: "#f3ae69",
        dark: "#30283b", belly: "#fff0d9", pink: "#efa2a2"
    },
    axolotl: {
        name: "Bubbles", type: "AXOLOTL",
        colour: "#efa5c7", light: "#f8c4db",
        dark: "#39283b", belly: "#ffe9f1", pink: "#df75a9"
    }
};

let selectedPet = "cat";
let happiness = 80;
let level = 1;
let sleeping = false;

let petX = 0;
let petDirection = 1;
let petPausedUntil = 0;
let currentMood = "happy";
let hunger = 0;

let walkTimer = null;
let moodTimer = null;

// LOVE HEARTS
const MAX_LOVE_HEARTS = 5;
const CARE_DAYS_PER_HEART = 3;

let loveHearts = 1;
let careDays = 0;
let lastCareDate = "";

// ====================================
// PIXEL ART ENGINE
// ====================================

function drawPet(key, target) {
    if (!target || !pets[key]) return;

    const pet = pets[key];

    const pixelCanvas = document.createElement("canvas");
    pixelCanvas.width = 32;
    pixelCanvas.height = 32;

    const ctx = pixelCanvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.scale(32 / 48, 32 / 48);

    const D = pet.dark;
    const F = pet.colour;
    const H = pet.light;
    const C = pet.belly;
    const P = pet.pink;
    const W = "#ffffff";

    function rect(x, y, w, h, c) {
        ctx.fillStyle = c;
        ctx.fillRect(x, y, w, h);
    }

    function poly(points, c) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        points.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
        ctx.closePath();
        ctx.fill();
    }

    function pixel(x, y, c) {
        rect(x, y, 2, 2, c);
    }

    function ellipse(x, y, rx, ry, c) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    function eyes() {
        rect(17, 20, 4, 4, D);
        rect(28, 20, 4, 4, D);
        rect(17, 20, 1, 1, W);
        rect(28, 20, 1, 1, W);
    }

    function nose() {
        rect(22, 27, 4, 2, P);
        rect(23, 29, 2, 2, D);
    }

    // MOCHI - CAT
    if (key === "cat") {
        poly([[32,34],[36,31],[41,33],[41,38],[37,40],[34,37]], D);
        poly([[35,34],[38,33],[39,36],[36,37]], H);

        poly([[10,18],[11,7],[18,11],[24,14],[30,11],[37,7],[38,18]], D);
        poly([[14,15],[14,10],[19,14]], P);
        poly([[29,14],[34,10],[34,15]], P);

        poly([[12,28],[17,26],[31,26],[36,31],[37,41],[33,44],[15,44],[11,40]], D);
        poly([[15,30],[19,28],[29,28],[33,32],[34,40],[30,42],[18,42],[14,39]], F);
        poly([[19,31],[29,31],[31,38],[28,42],[20,42],[17,38]], C);

        ellipse(24, 21, 15, 13, D);
        ellipse(24, 20, 13, 11, F);

        rect(9,24,5,4,H);
        rect(34,24,5,4,H);

        eyes();
        nose();

        rect(5,26,7,1,W);
        rect(5,29,6,1,W);
        rect(36,26,7,1,W);
        rect(37,29,6,1,W);

        rect(11,40,7,4,F);
        rect(30,40,7,4,F);
    }

    // BISCUIT - DOG
    if (key === "dog") {
        poly([[34,32],[39,29],[44,32],[44,37],[39,39],[35,36]], D);
        poly([[37,32],[41,31],[42,35],[39,37]], F);

        ellipse(11,19,7,10,D);
        ellipse(37,19,7,10,D);
        ellipse(11,19,5,8,F);
        ellipse(37,19,5,8,F);

        poly([[13,28],[18,26],[30,26],[35,31],[36,42],[31,45],[16,45],[12,41]], D);
        poly([[16,30],[20,28],[28,28],[32,32],[33,41],[29,43],[18,43],[15,40]], F);
        poly([[20,30],[28,30],[31,39],[28,43],[20,43],[17,39]], C);

        ellipse(24,21,16,13,D);
        ellipse(24,20,14,11,F);

        rect(12,14,4,4,H);
        rect(31,14,4,4,H);

        eyes();
        ellipse(24,27,9,6,C);
        nose();

        rect(22,31,5,3,"#e99c9b");
        rect(11,41,8,4,H);
        rect(29,41,8,4,H);
    }

    // CLOVER - RABBIT
    if (key === "rabbit") {
        poly([[12,18],[13,5],[18,5],[21,18]], D);
        poly([[27,18],[30,5],[35,5],[36,18]], D);
        poly([[15,15],[15,8],[18,15]], P);
        poly([[30,15],[32,8],[33,15]], P);

        poly([[13,29],[18,26],[30,26],[35,30],[36,40],[31,44],[17,44],[12,40]], D);
        ellipse(24,35,10,9,C);

        ellipse(24,22,15,13,D);
        ellipse(24,21,13,11,F);

        ellipse(13,27,5,4,W);
        ellipse(35,27,5,4,W);

        eyes();
        nose();

        rect(12,41,9,3,H);
        rect(27,41,9,3,H);
        rect(34,35,5,5,W);
    }

    // PEBBLE - PENGUIN
    if (key === "penguin") {
        poly([[10,41],[19,41],[20,44],[10,44],[8,43]], "#f4c65d");
        poly([[28,41],[37,41],[40,43],[38,44],[28,44]], "#f4c65d");

        poly([[12,23],[6,31],[10,40],[15,38],[17,30]], D);
        poly([[36,23],[42,31],[38,40],[33,38],[31,30]], D);

        ellipse(24,29,16,17,D);
        ellipse(24,32,10,12,C);
        ellipse(24,17,14,13,D);
        ellipse(24,23,11,8,C);

        rect(16,19,4,4,D);
        rect(28,19,4,4,D);
        rect(17,19,1,1,W);
        rect(29,19,1,1,W);

        poly([[20,26],[28,26],[24,31]], "#e8a044");

        pixel(10,29,H);
        pixel(36,29,H);
    }

    // MAPLE - FOX
    if (key === "fox") {
        poly([[32,32],[38,28],[44,30],[46,36],[42,42],[35,40],[32,37]], D);
        poly([[35,33],[40,31],[43,35],[41,39],[36,38]], F);
        poly([[40,34],[44,34],[43,39],[40,38]], C);

        poly([[9,19],[11,5],[22,13],[26,13],[37,5],[39,19]], D);
        poly([[13,15],[14,9],[20,15]], P);
        poly([[28,15],[34,9],[35,15]], P);

        poly([[13,29],[18,26],[30,26],[35,30],[36,42],[31,45],[16,45],[12,41]], D);
        ellipse(24,35,11,9,F);
        ellipse(24,37,6,7,C);

        ellipse(24,21,16,14,D);
        ellipse(24,20,14,12,F);
        ellipse(24,27,10,6,C);

        eyes();
        nose();

        pixel(12,24,H);
        pixel(35,24,H);

        rect(12,41,7,4,F);
        rect(29,41,7,4,F);
    }

    // BUBBLES - AXOLOTL
    if (key === "axolotl") {
        poly([[13,20],[5,13],[7,9],[15,15],[14,7],[18,7],[19,18]], D);
        poly([[35,20],[43,13],[41,9],[33,15],[34,7],[30,7],[29,18]], D);

        poly([[7,12],[13,16],[15,19],[11,16]], P);
        poly([[41,12],[35,16],[33,19],[37,16]], P);

        poly([[12,29],[18,26],[30,26],[36,30],[37,41],[32,44],[16,44],[11,41]], D);
        ellipse(24,34,11,9,F);
        ellipse(24,37,7,6,C);

        ellipse(12,42,5,3,D);
        ellipse(36,42,5,3,D);
        rect(10,40,5,3,F);
        rect(34,40,5,3,F);

        ellipse(24,21,16,13,D);
        ellipse(24,20,14,11,F);
        ellipse(24,27,9,5,C);

        eyes();
        nose();

        pixel(12,29,H);
        pixel(35,29,H);
        pixel(19,35,H);
        pixel(27,35,H);
    }

    pixel(12,17,W);
    pixel(34,17,W);

    const finalCtx = target.getContext("2d");
    finalCtx.clearRect(0, 0, target.width, target.height);
    finalCtx.imageSmoothingEnabled = false;

    finalCtx.drawImage(
        pixelCanvas,
        0, 0, 32, 32,
        0, 0, target.width, target.height
    );
}

// ====================================
// MOOD DRAWING
// ====================================

function drawMood() {
    if (!canvas) return;

    drawPet(selectedPet, canvas);

    const ctx = canvas.getContext("2d");
    const scale = canvas.width / 48;
    ctx.imageSmoothingEnabled = false;
    const pet = pets[selectedPet];

    function pixel(x, y, w, h, colour) {
        ctx.fillStyle = colour;
        ctx.fillRect(
            Math.round(x * scale),
            Math.round(y * scale),
            Math.round(w * scale),
            Math.round(h * scale)
        );
    }

    if (currentMood === "happy") {
        pixel(17,20,4,2,pet.dark);
        pixel(28,20,4,2,pet.dark);
        pixel(22,29,4,2,pet.dark);
        pixel(23,31,2,1,pet.dark);
    }

    if (currentMood === "hungry") {
        pixel(17,20,4,4,pet.dark);
        pixel(28,20,4,4,pet.dark);
        pixel(22,28,5,4,pet.dark);
        pixel(23,29,3,2,pet.pink);
    }

    if (currentMood === "sleeping") {
        pixel(16,21,5,2,pet.dark);
        pixel(27,21,5,2,pet.dark);

        ctx.fillStyle = "#7770a0";
        ctx.font = "bold 13px monospace";
        ctx.fillText("Z", 90, 27);
        ctx.fillText("z", 105, 15);
    }
}

// ====================================
// MOOD CONTROL
// ====================================

function setMood(message) {
    const element = document.getElementById("pet-mood");
    if (element) element.textContent = message;
}

function changeMood(mood, message) {
    currentMood = mood;
    drawMood();

    if (message) setMood(message);
}

// ====================================
// PET ANIMATIONS
// ====================================

function animatePet(type) {
    if (!canvas || sleeping) return;

    const animations = {
        happy: [
            { transform: "translateY(0)" },
            { transform: "translateY(-12px)" },
            { transform: "translateY(0)" }
        ],
        excited: [
            { transform: "translateY(0) rotate(0deg)" },
            { transform: "translateY(-18px) rotate(-8deg)" },
            { transform: "translateY(0) rotate(8deg)" },
            { transform: "translateY(0) rotate(0deg)" }
        ],
        wiggle: [
            { transform: "rotate(-5deg)" },
            { transform: "rotate(5deg)" },
            { transform: "rotate(0deg)" }
        ]
    };

    canvas.animate(animations[type] || animations.happy, {
        duration: 550,
        easing: "ease-in-out"
    });
}

// ====================================
// SOUND SYSTEM
// ====================================

let soundEnabled = true;
let audioContext = null;

function getAudioContext() {
    if (!soundEnabled) return null;

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return null;

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    return audioContext;
}

function tone(
    frequency,
    duration,
    type = "sine",
    volume = 0.1,
    endFrequency = null
) {
    if (!soundEnabled) return;

    const audio = getAudioContext();
    if (!audio) return;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);

    if (endFrequency !== null) {
        oscillator.frequency.exponentialRampToValueAtTime(
            Math.max(1, endFrequency),
            now + duration
        );
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + duration
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(now);
    oscillator.stop(now + duration);
}

function playPetSound(pet) {
    if (!soundEnabled) return;

    switch (pet) {
        case "cat":
            // Mochi's meow
            tone(650, 0.18, "sawtooth", 0.07, 420);
            setTimeout(() => {
                tone(420, 0.22, "sawtooth", 0.07, 700);
            }, 130);
            break;

        case "dog":
            // Biscuit's woof
            tone(180, 0.12, "square", 0.07, 110);
            setTimeout(() => {
                tone(150, 0.15, "square", 0.07, 90);
            }, 170);
            break;

        case "rabbit":
            // Clover's squeak
            tone(950, 0.12, "sine", 0.07, 1250);
            setTimeout(() => {
                tone(1100, 0.12, "sine", 0.06, 850);
            }, 140);
            break;

        case "penguin":
            // Pebble's chirp
            tone(700, 0.15, "triangle", 0.07, 950);
            setTimeout(() => {
                tone(950, 0.18, "triangle", 0.06, 650);
            }, 160);
            break;

        case "fox":
            // Maple's yip
            tone(500, 0.12, "triangle", 0.07, 850);
            setTimeout(() => {
                tone(850, 0.16, "triangle", 0.06, 500);
            }, 140);
            break;

        case "axolotl":
            // Bubbles' bubbly sound
            tone(400, 0.16, "sine", 0.07, 650);
            setTimeout(() => {
                tone(600, 0.16, "sine", 0.06, 350);
            }, 150);
            setTimeout(() => {
                tone(500, 0.20, "sine", 0.06, 750);
            }, 300);
            break;
    }
}

function playActionSound(action) {
    if (!soundEnabled) return;

    if (action === "feed") {
        tone(500, 0.10, "sine", 0.07);
        setTimeout(() => tone(750, 0.13, "sine", 0.07), 120);
    }

    if (action === "play") {
        tone(600, 0.12, "triangle", 0.07);
        setTimeout(() => tone(800, 0.12, "triangle", 0.07), 120);
        setTimeout(() => tone(1000, 0.18, "triangle", 0.07), 240);
    }

    if (action === "sleep") {
        tone(450, 0.35, "sine", 0.06, 220);
    }
}

const soundButton = document.getElementById("sound-toggle");

if (soundButton) {
    soundButton.addEventListener("click", () => {
        soundEnabled = !soundEnabled;

        soundButton.textContent = soundEnabled
            ? "🔊 Sound ON"
            : "🔇 Sound OFF";

        if (soundEnabled) {
            getAudioContext();
        }
    });
}

// ====================================
// LOVE HEARTS
// ====================================

function updateLoveHearts() {
    const display = document.getElementById("love-hearts");
    const count = document.getElementById("love-count");
    const progress = document.getElementById("care-progress");

    if (display) {
        display.innerHTML = "";

        for (let i = 0; i < MAX_LOVE_HEARTS; i++) {
            const heart = document.createElement("span");

            heart.className =
                i < loveHearts
                    ? "pixel-heart earned"
                    : "pixel-heart locked";

            heart.setAttribute(
                "aria-label",
                i < loveHearts ? "Earned heart" : "Locked heart"
            );

            display.appendChild(heart);
        }

        display.setAttribute(
            "aria-label",
            `${loveHearts} of ${MAX_LOVE_HEARTS} love hearts earned`
        );
    }

    if (count) {
        count.textContent = `${loveHearts} / ${MAX_LOVE_HEARTS}`;
    }

    if (progress) {
        if (loveHearts >= MAX_LOVE_HEARTS) {
            progress.textContent =
                "Your pet feels so loved! All hearts earned! ♡";
        } else {
            progress.textContent =
                `${careDays}/${CARE_DAYS_PER_HEART} care days towards your next heart`;
        }
    }
}

function recordCare(action) {
    if (loveHearts >= MAX_LOVE_HEARTS) return;

    const today = new Date().toLocaleDateString();

    if (lastCareDate === today) {
        updateLoveHearts();
        return;
    }

    if (action === "feed" && hunger < 20) return;
    if (action === "play" && happiness > 85) return;

    lastCareDate = today;
    careDays++;

    if (careDays >= CARE_DAYS_PER_HEART) {
        loveHearts = Math.min(MAX_LOVE_HEARTS, loveHearts + 1);
        careDays = 0;

        setMood("You earned a new Love Heart! ❤️");
        animatePet("excited");
    } else {
        setMood("Thank you for taking care of me! ♡");
    }

    updateLoveHearts();
    save();
}

// ====================================
// COLLECTION
// ====================================

function buildCollection() {
    const grid = document.getElementById("animal-grid");
    if (!grid) return;

    grid.innerHTML = "";

    Object.keys(pets).forEach(key => {
        const button = document.createElement("button");
        button.className = "animal-choice";
        button.dataset.pet = key;
        button.type = "button";

        const miniCanvas = document.createElement("canvas");
        miniCanvas.width = 128;
        miniCanvas.height = 128;

        drawPet(key, miniCanvas);

        const name = document.createElement("span");
        name.textContent = pets[key].name;

        button.append(miniCanvas, name);
        button.addEventListener("click", () => selectPet(key));

        grid.appendChild(button);
    });
}

// ====================================
// SELECT PET
// ====================================

function selectPet(key) {
    if (!pets[key] || !canvas) return;

    selectedPet = key;
    sleeping = false;
    currentMood = "happy";

    petX = 0;
    petDirection = 1;
    petPausedUntil = 0;

    canvas.style.left = "0px";
    canvas.style.transform = "scaleX(1)";
    canvas.style.animation = "";

    changeMood("happy", "Hello! I'm happy you're here! ♡");

    const name = document.getElementById("pet-name");
    const type = document.getElementById("pet-type");

    if (name) name.textContent = pets[key].name;
    if (type) type.textContent = pets[key].type;

    document.querySelectorAll(".animal-choice").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.pet === key
        );
    });

    startWalking();
    startPersonality();
    updateHappiness();
    save();
}

// ====================================
// WALKING
// ====================================

function walkPet() {
    const stage = document.getElementById("pet-stage");

    if (!stage || !canvas || sleeping) return;
    if (Date.now() < petPausedUntil) return;

    const maxX = Math.max(0, stage.clientWidth - canvas.width);

    if (maxX <= 0) return;

    petX += petDirection * 0.8;

    if (petX >= maxX) {
        petX = maxX;
        petDirection = -1;
    }

    if (petX <= 0) {
        petX = 0;
        petDirection = 1;
    }

    canvas.style.left = petX + "px";
    canvas.style.transform =
        petDirection === -1 ? "scaleX(-1)" : "scaleX(1)";

    if (Math.random() < 0.003) {
        petPausedUntil = Date.now() + 2500;
    }
}

function startWalking() {
    if (walkTimer) clearInterval(walkTimer);
    walkTimer = setInterval(walkPet, 40);
}

// ====================================
// PET THOUGHTS
// ====================================

const thoughts = {
    cat: [
        "Mochi is wondering about something...",
        "Prrr... hello!",
        "Could I have a snack?",
        "I like it here. ♡"
    ],
    dog: [
        "Biscuit wants to play!",
        "WOOF! Hello!",
        "Where are my treats?",
        "You're my favourite!"
    ],
    rabbit: [
        "Clover is thinking about carrots...",
        "Hop hop!",
        "Hello there! ♡",
        "I feel fluffy today!"
    ],
    penguin: [
        "Pebble wants to go swimming!",
        "Brrr... cosy!",
        "Waddle waddle!",
        "You're pretty cool!"
    ],
    fox: [
        "Maple has a secret...",
        "Time for an adventure?",
        "Hehe!",
        "I wonder what's outside."
    ],
    axolotl: [
        "Bubbles bubbles!",
        "Blub blub!",
        "Let's explore!",
        "I like you! ♡"
    ]
};

const clickMessages = [
    "You found me!",
    "Hello!! ♡",
    "Hehe, that tickles!",
    "Did you need me?",
    "I'm right here!"
];

function randomThought() {
    if (sleeping) return;

    if (hunger >= 70) {
        changeMood("hungry", "I'm really hungry... 🥺");
        return;
    }

    const messages = thoughts[selectedPet];
    const message = messages[
        Math.floor(Math.random() * messages.length)
    ];

    changeMood("happy", message);

    if (Math.random() < 0.5) {
        animatePet("wiggle");
    }
}

function startPersonality() {
    if (moodTimer) clearInterval(moodTimer);

    moodTimer = setInterval(() => {
        if (sleeping) return;

        if (Math.random() < 0.65) {
            randomThought();
        }
    }, 8000);
}

// ====================================
// CLICK PET
// ====================================

if (canvas) {
    canvas.addEventListener("click", () => {
        if (sleeping) {
            wakePet();
            setMood("You woke me up! ♡");
            return;
        }

        playPetSound(selectedPet);

        const message = clickMessages[
            Math.floor(Math.random() * clickMessages.length)
        ];

        changeMood("happy", message);
        animatePet("excited");
    });
}

// ====================================
// HAPPINESS
// ====================================

function updateHappiness() {
    happiness = Math.max(0, Math.min(100, happiness));

    const number = document.getElementById("happiness-number");
    const bar = document.getElementById("happiness-bar");

    if (number) number.textContent = happiness + "%";
    if (bar) bar.style.width = happiness + "%";
}

// ====================================
// FEED
// ====================================

function feed() {
    wakePet();
    playActionSound("feed");

    const wasHungry = hunger >= 20;

    happiness += 12;
    hunger = Math.max(0, hunger - 40);

    changeMood("happy", "YUMMY! Thank you! ♡");
    animatePet("excited");

    updateHappiness();

    if (wasHungry) {
        recordCare("feed");
    } else {
        setMood("That was yummy! I'm not hungry anymore. ♡");
    }

    save();
}

// ====================================
// PLAY
// ====================================

function play() {
    wakePet();
    playActionSound("play");

    const neededCheering = happiness <= 85;

    happiness += 15;
    hunger += 8;
    level++;

    changeMood("happy", "THAT WAS SO MUCH FUN!! ✨");
    animatePet("excited");

    const levelElement = document.querySelector(".level");

    if (levelElement) {
        levelElement.textContent =
            "LVL " + String(level).padStart(2, "0");
    }

    updateHappiness();

    if (neededCheering) {
        recordCare("play");
    } else {
        setMood("That was fun! Let's play again later! ♡");
    }

    save();
}

// ====================================
// SLEEP
// ====================================

function sleep() {
    if (!canvas || sleeping) return;

    sleeping = true;
    petPausedUntil = Date.now() + 999999999;

    playActionSound("sleep");

    changeMood("sleeping", "Zzz... sweet dreams ♡");

    canvas.getAnimations().forEach(animation => {
        animation.cancel();
    });

    canvas.style.animation = "none";
    canvas.style.transform = "none";

    save();
}

// ====================================
// WAKE UP
// ====================================

function wakePet() {
    sleeping = false;
    petPausedUntil = Date.now() + 1000;

    if (canvas) {
        canvas.style.animation = "";
        canvas.style.transform =
            petDirection === -1 ? "scaleX(-1)" : "scaleX(1)";
    }

    changeMood("happy", "I'm awake! ♡");
}

// ====================================
// HUNGER
// ====================================

setInterval(() => {
    if (sleeping) return;

    hunger = Math.min(100, hunger + 5);

    if (hunger >= 70) {
        changeMood("hungry", "I'm getting hungry... 🥺");
    }

    save();
}, 30000);

// ====================================
// SAVE
// ====================================

function save() {
    try {
        localStorage.setItem("puxek-pet", JSON.stringify({
            selectedPet,
            happiness,
            level,
            hunger,
            loveHearts,
            careDays,
            lastCareDate
        }));
    } catch (error) {
        console.log("Could not save pet data.", error);
    }
}

// ====================================
// LOAD
// ====================================

function load() {
    try {
        const savedData = localStorage.getItem("puxek-pet");
        if (!savedData) return;

        const data = JSON.parse(savedData);

        selectedPet = pets[data.selectedPet]
            ? data.selectedPet
            : "cat";

        happiness = Number(data.happiness ?? 80);
        level = Number(data.level ?? 1);
        hunger = Number(data.hunger ?? 0);
        loveHearts = Number(data.loveHearts ?? 1);
        careDays = Number(data.careDays ?? 0);
        lastCareDate = data.lastCareDate ?? "";

        if (!Number.isFinite(happiness)) happiness = 80;
        if (!Number.isFinite(level)) level = 1;
        if (!Number.isFinite(hunger)) hunger = 0;
        if (!Number.isFinite(loveHearts)) loveHearts = 1;
        if (!Number.isFinite(careDays)) careDays = 0;

        happiness = Math.max(0, Math.min(100, happiness));
        level = Math.max(1, Math.floor(level));
        hunger = Math.max(0, Math.min(100, hunger));

        loveHearts = Math.max(
            1,
            Math.min(MAX_LOVE_HEARTS, Math.floor(loveHearts))
        );

        careDays = Math.max(
            0,
            Math.min(CARE_DAYS_PER_HEART - 1, Math.floor(careDays))
        );

        if (typeof lastCareDate !== "string") {
            lastCareDate = "";
        }

    } catch (error) {
        console.log("Starting a new Puxek pet!");
    }
}

// ====================================
// BUTTONS
// ====================================

const feedButton = document.getElementById("feed-button");
const playButton = document.getElementById("play-button");
const sleepButton = document.getElementById("sleep-button");

if (feedButton) feedButton.addEventListener("click", feed);
if (playButton) playButton.addEventListener("click", play);
if (sleepButton) sleepButton.addEventListener("click", sleep);

// ====================================
// START APP — ONE-TIME RESET
// ====================================

if (!localStorage.getItem("puxek-reset-v1")) {
    localStorage.removeItem("puxek-pet");
    localStorage.setItem("puxek-reset-v1", "done");
}

load();
buildCollection();

if (canvas) {
    selectPet(selectedPet);
}

updateHappiness();
updateLoveHearts();

const levelElement = document.querySelector(".level");

if (levelElement) {
    levelElement.textContent =
        "LVL " + String(level).padStart(2, "0");
}

// ====================================
// LOADING SCREEN
// ====================================

window.addEventListener("load", () => {
    const progress = document.getElementById("loading-progress");
    const loadingScreen = document.getElementById("loading-screen");
    const mainInterface = document.getElementById("main-interface");

    let amount = 0;

    const loadingTimer = setInterval(() => {
        amount += 5;

        if (progress) {
            progress.style.width = amount + "%";
        }

        if (amount >= 100) {
            clearInterval(loadingTimer);

            setTimeout(() => {
                if (loadingScreen) {
                    loadingScreen.style.display = "none";
                }

                if (mainInterface) {
                    mainInterface.style.display = "block";
                }
            }, 300);
        }
    }, 70);
});