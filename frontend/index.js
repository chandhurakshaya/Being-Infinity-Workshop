
var user = [
    {
        "name": "John Doe",
        "Gender": "Male",
        "image": "john.png",
        "music": "audio1.mp3",
        "background": "gif.gif"
    },
    {
        "name": "Jane Doe",
        "Gender": "Female",
        "image": "jane.png",
        "music": "audio2.mp3",
        "background": "gif1.gif"
    }
];

var curId = 0;

var music = document.getElementById("backgroundMusic");

music.src = "audio1.mp3";
music.load();

// Try autoplay when webpage opens
music.play().catch(function(error) {
    console.log("Autoplay blocked. Waiting for user interaction.");
});

// Start audio after the first interaction
document.addEventListener("click", function() {
    if (curId === 0 && music.paused) {
        music.play();
    }
}, { once: true });

function toggleUser() {
    curId = 1 - curId;

    var userName = document.getElementById("name");
    var userGender = document.getElementById("gender");
    var userImage = document.getElementById("image");

    userName.innerHTML = user[curId].name;
    userGender.innerHTML = user[curId].Gender;
    userImage.src = user[curId].image;

    // Change GIF
    document.body.style.backgroundImage =
        "url('" + user[curId].background + "')";

    // Change audio
    music.src = user[curId].music;
    music.load();

    // Always try to play the selected audio
    music.play().catch(function(error) {
        console.log("Audio playback error:", error);
    });
}

function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userName = document.getElementById("name");
            var userGender = document.getElementById("gender");
            var userImage = document.getElementById("image");

            userName.innerHTML =
                data.results[0].name.first + " " +
                data.results[0].name.last;

            userGender.innerHTML = data.results[0].gender;
            userImage.src = data.results[0].picture.large;
        })
        .catch(function(error) {
            console.log("Error occurred:", error);
        });
}

// Stop music when the user switches to another browser tab
document.addEventListener("visibilitychange", function() {
    if (document.hidden) {
        music.pause();
    }
});
