
const gifts = {
    1: {
        title: "A Little Wish ✨",
        message: "Giáng Sinh an lànhhhhh Trâm cuteeeee ❤️"
    },
    2: {
        title: "A Sweet Memory 💗",
        message: "Năm nay tuy hơi nhiều cãi vã nhưng mà anh vẫn ở đây, ở bên cạnh yiuuu hehe."
    },
    3: {
        title: "A Little Promise 🌷",
        message: "Mong rằng chúng mình sẽ luôn cố gắng thấu hiểu và trân trọng nhau."
    },
    4: {
        title: "A Warm Hug 🧸",
        message: "Chúc em luôn vui vẻ, hạnh phúc và có thật nhiều điều tốt đẹp."
    },
    5: {
        title: "The Biggest Gift ❤️",
        message: "Món quà lớn nhất của anh chính là những kỷ niệm mà chúng mình đã cùng tạo nên."
    }
};

let currentScene = 1;
const totalScenes = 5;

function showScene(number) {
    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const target = document.getElementById("scene-" + number);

    if (target) {
        target.classList.add("active");
        currentScene = number;
    }

    if (number === 5) {
        replayCinema();
    }
}

function nextScene() {
    if (currentScene < totalScenes) {
        showScene(currentScene + 1);
    }
}

function prevScene() {
    if (currentScene > 1) {
        showScene(currentScene - 1);
    }
}

/* HỘP QUÀ */
function openGift(number) {
    document.getElementById("popup-title").textContent = gifts[number].title;
    document.getElementById("popup-message").textContent = gifts[number].message;
    document.getElementById("popup").classList.add("show");
}

function closeGift() {
    document.getElementById("popup").classList.remove("show");
}

document.getElementById("popup").addEventListener("click", function(event) {
    if (event.target === this) {
        closeGift();
    }
});

/* LÁ THƯ */
function openLetter() {
    document.getElementById("letter-content").classList.toggle("show");
}

/* TUYẾT */
function createSnow() {
    const snow = document.getElementById("snow");

    setInterval(() => {
        const flake = document.createElement("div");
        flake.className = "snowflake";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "vw";
        flake.style.fontSize = (Math.random() * 10 + 8) + "px";
        flake.style.animationDuration = (Math.random() * 5 + 5) + "s";

        snow.appendChild(flake);

        setTimeout(() => flake.remove(), 10000);
    }, 180);
}

/* BỘ ĐẾM NGÀY */
function updateLoveMeter() {
    const startDate = new Date(2025, 11, 24);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const days = Math.max(
        1,
        Math.floor((today - startDate) / 86400000) + 1
    );

    document.getElementById("love-count").textContent = days;
}

/* CINEMATIC ALBUM */
let cinemaTimer;

function replayCinema() {
    const stage = document.getElementById("cinema-stage");

    stage.style.animation = "none";

    const photos = document.querySelectorAll(".cinema-photo");
    const backgrounds = document.querySelectorAll(".cinema-bg");
    const caption = document.getElementById("cinema-caption");

    photos.forEach(photo => {
        photo.style.animation = "none";
    });

    backgrounds.forEach(bg => {
        bg.style.animation = "none";
    });

    caption.style.animation = "none";

    void stage.offsetWidth;

    photos.forEach(photo => {
        photo.style.animation = "";
    });

    backgrounds.forEach(bg => {
        bg.style.animation = "";
    });

    caption.style.animation = "";

    stage.style.animation = "";
}

/* KHỞI ĐỘNG */
createSnow();
updateLoveMeter();
showScene(1);
// NHẠC NỀN
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

let musicPlaying = false;

function toggleMusic() {
    if (!musicPlaying) {
        music.play().then(() => {
            musicPlaying = true;
            musicBtn.textContent = "⏸ Tắt nhạc 🎵";
        }).catch(() => {
            musicBtn.textContent = "▶ Thử lại 🎵";
        });
    } else {
        music.pause();
        musicPlaying = false;
        musicBtn.textContent = "▶ Bật nhạc 🎵";
    }
}