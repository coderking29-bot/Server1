import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// =====================================================
// FIREBASE
// =====================================================

const firebaseConfig = {
    apiKey: "AIzaSyAhX2bLIQHXCwdLqsKhMAm8Vx3TXfrGmFk",
    authDomain: "fir-for-otp-login.firebaseapp.com",
    projectId: "fir-for-otp-login",
    storageBucket: "fir-for-otp-login.firebasestorage.app",
    messagingSenderId: "606953308850",
    appId: "1:606953308850:web:3dc08723edd705f93f3fab"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

console.log("Firebase Connected");


// =====================================================
// SONG DATA
// =====================================================

const allSongs = [
    {
        title: "2 Murder",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/2_murder.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/2_Murder(128k).m4a"
    },
    {
        title: "Aakh Ye Taalibaani",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/1f36b461e0f3799b210ae8014c6490ae0445d931/Aakha%20ye%20taalibani.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Aakh_Ye_Taalibaani(128k).m4a"
    },
    {
        title: "BLACK RIDE",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Black_ride.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/BLACK_RIDE(128k).m4a"
    },
    {
        title: "Dad Daroga",
        artist: "Pranjal Dahiya",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Ded daroga.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Dad_Daroga__feat._Pranjal_Dahiya_(128k).m4a"
    },
    {
        title: "Financer",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Finencer.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Financer(128k).m4a"
    },
    {
        title: "Daman M Daag",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Daman me dag.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Daman_M_Daag(128k).m4a"
    },
    {
        title: "Ghode 3",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Ghode3.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Ghode_3(128k).m4a"
    },
    {
        title: "Hathyar",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Hathyar.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Hathyar(128k).m4a"
    },
    {
        title: "Hopeless",
        artist: "Chandan",
        category: "Relax",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Hopeless.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Hopeless(128k).m4a"
    },
    {
        title: "I Like That",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/I like that.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/I_Like_That(128k).m4a"
    },
    {
        title: "Jail Byali",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Jail.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Jail_Byali(128k).m4a"
    },
    {
        title: "Knife Brows",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/21dea4db79caf104c5b1e4ab39020f1fe43bc1c0/knife.jpg",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Knife_Brows_128KBPS.mp4"
    },
    {
        title: "Nature",
        artist: "Chandan",
        category: "Relax",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Nature.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Nature(128k).m4a"
    },
    {
        title: "Nazra Ke Teer",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Nazara ke teer.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Nazra_Ke_Teer(128k).m4a"
    },
    {
        title: "Number Plate",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Number_plate.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Number_Plate_-_Refixed_Beretta(128k).m4a"
    },
    {
        title: "Raakshas Slowed",
        artist: "Chandan",
        category: "Relax",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Rakshas.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Raakshas__Slowed_Lofi_(128k).m4a"
    },
    {
        title: "Rohtak 3",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Rohtak3.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Rohtak_3__feat._Tijara_Vines_(128k).m4a"
    },
    {
        title: "Shooter 2",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/shooter_2.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/SHOOTER_2__Haryanvi_DJ_Song_(128k).m4a"
    },
    {
        title: "Shooter",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/5ff1e9ca6cf19d40d0e307b0d5d480e71c04b801/shooter.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Shooter(128k).m4a"
    },
    {
        title: "System Tagda",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/System_ragda.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/System_Tagda__feat._Khushi_Baliyan_(128k).m4a"
    },
    {
        title: "Tabahi",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Tabahi.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Tabahi(128k).m4a"
    },
    {
        title: "Tag Awara Ke",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/b42692a4e57ce5bded8b1b8436628823bc12acf9/Awara.png",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/main/Tag_Awara_Ke(128k).m4a"
    },
    {
        title: "Affidavit",
        artist: "Chandan",
        category: "Party",
        img: "https://raw.githubusercontent.com/ckking47-webdevloper/Songs_photo/6096eac7e93ce491d3cf4764fb6a16051b2e0e3d/Affidavit_.jpg",
        src: "https://raw.githubusercontent.com/ckking47-webdevloper/Chandan-songs/8de86b41e15699e2e754184349aefcee1fd955eb/AMIT_SAINI_ROHTAKIYA_Affidavit.m4a"
    }
];


// =====================================================
// PLAYER VARIABLES
// =====================================================

let currentIndex = 0;
let isPlaying = false;

const audio = document.getElementById("audio-player");
const playBtn = document.getElementById("play-pause-btn");
const progressBar = document.getElementById("progress-bar");


// =====================================================
// HISTORY
// =====================================================

function addToHistory(song) {

    let history =
        JSON.parse(localStorage.getItem("musicHistory")) || [];

    history = history.filter(
        item => item.title !== song.title
    );

    history.unshift(song);

    if (history.length > 8) {
        history.pop();
    }

    localStorage.setItem(
        "musicHistory",
        JSON.stringify(history)
    );

    renderHistory();
}


function renderHistory() {

    const container =
        document.getElementById("history-list");

    if (!container) return;

    const historyData =
        JSON.parse(localStorage.getItem("musicHistory")) || [];

    if (historyData.length === 0) {

        container.innerHTML =
            `<div style="color:#aaa;font-size:14px;margin:20px 0;">
                No history yet.
            </div>`;

        return;
    }

    let html = `
        <div style="
            display:flex;
            justify-content:space-between;
            align-items:center;
            margin-bottom:15px;
        ">
            <div style="
                color:var(--yt-red);
                font-size:14px;
                font-weight:bold;
            ">
                Recently Played
            </div>

            <div
                onclick="clearAllHistory()"
                style="
                    color:var(--text-gray);
                    font-size:12px;
                    cursor:pointer;
                "
            >
                <i class="fas fa-trash-can"></i>
                Clear All
            </div>
        </div>
    `;

    historyData.forEach((song, index) => {

        html += `
            <div
                class="lib-item"
                style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                "
            >

                <div
                    style="
                        display:flex;
                        align-items:center;
                        gap:15px;
                        flex:1;
                    "
                    onclick="playSongByName('${song.title.replace(/'/g, "\\'")}')"
                >

                    <div class="lib-icon">
                        <img
                            src="${song.img}"
                            style="
                                width:100%;
                                height:100%;
                                border-radius:50%;
                                object-fit:cover;
                            "
                        >
                    </div>

                    <div>
                        ${song.title}
                        <br>
                        <span style="
                            color:#aaa;
                            font-size:11px;
                        ">
                            ${song.artist}
                        </span>
                    </div>

                </div>

                <i
                    class="fas fa-xmark"
                    onclick="deleteHistoryItem(${index})"
                    style="
                        color:#666;
                        padding:10px;
                        cursor:pointer;
                    "
                ></i>

            </div>
        `;
    });

    container.innerHTML = html;
}


function deleteHistoryItem(index) {

    let history =
        JSON.parse(localStorage.getItem("musicHistory")) || [];

    history.splice(index, 1);

    localStorage.setItem(
        "musicHistory",
        JSON.stringify(history)
    );

    renderHistory();
}


function clearAllHistory() {

    if (confirm("Delete all history?")) {

        localStorage.removeItem("musicHistory");

        renderHistory();
    }
}


// =====================================================
// DOWNLOAD
// =====================================================

function downloadCurrentSong() {

    if (!allSongs[currentIndex]) {
        alert("Pehle koi gaana play karein!");
        return;
    }

    const song = allSongs[currentIndex];

    const link = document.createElement("a");

    link.href = song.src;
    link.download = `${song.title}.m4a`;

    link.target = "_blank";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
}


// =====================================================
// RENDER MUSIC GRID
// =====================================================

function renderGrid(songs) {

    const grid =
        document.getElementById("grid-container");

    if (!grid) return;

    grid.innerHTML = "";

    songs.forEach(song => {

        const card =
            document.createElement("div");

        card.className = "music-card";

        card.innerHTML = `
            <img src="${song.img}">
            <div class="card-label">
                ${song.title}
            </div>
        `;

        card.onclick =
            () => playSongByName(song.title);

        grid.appendChild(card);
    });
}


// =====================================================
// PLAY SONG
// =====================================================

function playSongByName(title) {

    const index =
        allSongs.findIndex(
            song => song.title === title
        );

    if (index === -1) return;

    currentIndex = index;

    const song =
        allSongs[index];

    document.getElementById(
        "mini-player"
    ).style.display = "flex";

    document.getElementById(
        "mini-img"
    ).src = song.img;

    document.getElementById(
        "mini-title"
    ).innerText = song.title;

    document.getElementById(
        "mini-artist"
    ).innerText = song.artist;

    audio.src = song.src;

    audio.play()
        .then(() => {

            isPlaying = true;

            playBtn.className =
                "fas fa-pause";

        })
        .catch(error => {

            console.log(
                "Audio play error:",
                error
            );

        });

    addToHistory(song);
}


// =====================================================
// PLAYER CONTROLS
// =====================================================

playBtn.onclick = () => {

    if (audio.paused) {

        audio.play();

        isPlaying = true;

        playBtn.className =
            "fas fa-pause";

    } else {

        audio.pause();

        isPlaying = false;

        playBtn.className =
            "fas fa-play";
    }
};


document.getElementById(
    "next-btn"
).onclick = () => {

    currentIndex =
        (currentIndex + 1) %
        allSongs.length;

    playSongByName(
        allSongs[currentIndex].title
    );
};


document.getElementById(
    "prev-btn"
).onclick = () => {

    currentIndex =
        (currentIndex - 1 + allSongs.length) %
        allSongs.length;

    playSongByName(
        allSongs[currentIndex].title
    );
};


audio.ontimeupdate = () => {

    if (audio.duration) {

        progressBar.value =
            (audio.currentTime /
                audio.duration) * 100;
    }
};


progressBar.oninput = () => {

    if (audio.duration) {

        audio.currentTime =
            (progressBar.value / 100) *
            audio.duration;
    }
};


audio.onended = () => {

    currentIndex =
        (currentIndex + 1) %
        allSongs.length;

    playSongByName(
        allSongs[currentIndex].title
    );
};


// =====================================================
// FILTER
// =====================================================

function filterMusic(category, element) {

    document
        .querySelectorAll(".chip")
        .forEach(chip =>
            chip.classList.remove("active")
        );

    if (element) {
        element.classList.add("active");
    }

    const filtered =
        category === "all"
            ? allSongs
            : allSongs.filter(
                song => song.category === category
            );

    renderGrid(filtered);
}


// =====================================================
// NAVIGATION
// =====================================================

function switchTab(tab, element) {

    document
        .querySelectorAll(".nav-item")
        .forEach(item =>
            item.classList.remove("active")
        );

    if (element) {
        element.classList.add("active");
    }

    document
        .querySelectorAll(".view-section")
        .forEach(section =>
            section.classList.remove("active")
        );

    const section =
        document.getElementById(
            "view-" + tab
        );

    if (section) {
        section.classList.add("active");
    }

    if (tab === "library") {
        renderHistory();
    }
}


// =====================================================
// MAKE FUNCTIONS AVAILABLE TO HTML
// =====================================================

window.filterMusic = filterMusic;
window.switchTab = switchTab;
window.downloadCurrentSong = downloadCurrentSong;
window.playSongByName = playSongByName;
window.clearAllHistory = clearAllHistory;
window.deleteHistoryItem = deleteHistoryItem;


// =====================================================
// INITIALIZE
// =====================================================

renderGrid(allSongs);
renderHistory();


// =====================================================
// FIREBASE LOGIN CHECK
// =====================================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.replace("../index.html");

        return;
    }

    try {

        await user.reload();

        if (!user.emailVerified) {

            await auth.signOut();

            window.location.replace("../index.html");

            return;
        }

        console.log(
            "Verified user:",
            user.email
        );

    } catch (error) {

        console.error(
            "Authentication error:",
            error
        );

    }

});
