
var user = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png",
        music: "audio1.mp3",
        background: "color1.gif"
    },
    {
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png",
        music: "audio2.mp3",
        background: "color2.gif"
    }
];

var curId = 0;

var music = document.getElementById("backgroundMusic");

var speechRequestId = 0;
var interactionId = 0;
var isInitialized = false;


// DISPLAY USER DETAILS
function displayUser(selectedUser) {

    document.getElementById("name").innerText =
        selectedUser.name;

    document.getElementById("gender").innerText =
        selectedUser.gender;

    document.getElementById("image").src =
        selectedUser.image;

    if (selectedUser.background) {

        document.body.style.backgroundImage =
            "url('" + selectedUser.background + "')";

    }
}


// GET MALE OR FEMALE VOICE
function getVoice(gender) {

    var voices = window.speechSynthesis.getVoices();

    var preferredVoice;

    if (gender.toLowerCase() === "female") {

        preferredVoice = voices.find(function(voice) {

            return /female|samantha|zira|victoria|karen|susan/i.test(
                voice.name
            );

        });

    }

    else if (gender.toLowerCase() === "male") {

        preferredVoice = voices.find(function(voice) {

            return /male|david|mark|alex|daniel|james/i.test(
                voice.name
            );

        });

    }

    return preferredVoice || null;

}


// INTRODUCE THE DISPLAYED USER
function introduceUser(name, gender) {

    // Stop background music
    music.pause();

    // Stop previous speech
    window.speechSynthesis.cancel();

    speechRequestId++;

    var currentRequest = speechRequestId;

    var message =
        "Hello everyone! " +
        "I am " + name + ". " +
        "I am " + gender + ". " +
        "Welcome to Being Infinity Workshop! " +
        "I am happy to be here with you. " +
        "Let's learn, build and grow together!";

    var speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    // Select voice according to gender
    var selectedVoice = getVoice(gender);

    if (selectedVoice) {

        speech.voice = selectedVoice;

    }

    // Resume music after speaking
    speech.onend = function() {

        if (
            currentRequest === speechRequestId &&
            !document.hidden
        ) {

            music.play().catch(function(error) {

                console.log("Music playback blocked:", error);

            });

        }

    };

    // Handle speech errors
    speech.onerror = function(error) {

        console.log("Speech error:", error);

        if (
            currentRequest === speechRequestId &&
            !document.hidden
        ) {

            music.play().catch(function(error) {

                console.log("Music playback blocked:", error);

            });

        }

    };

    window.speechSynthesis.speak(speech);

}


// TOGGLE USER
function toggleUser() {

    interactionId++;

    curId = 1 - curId;

    var selectedUser = user[curId];

    // Display selected user
    displayUser(selectedUser);

    // Change background music
    music.pause();

    music.src = selectedUser.music;

    music.load();

    // User introduces themselves
    introduceUser(
        selectedUser.name,
        selectedUser.gender
    );

}


// RANDOM USER
function randomUser() {

    interactionId++;

    var currentInteraction = interactionId;

    music.pause();

    window.speechSynthesis.cancel();

    speechRequestId++;

    fetch("https://randomuser.me/api/")

        .then(function(response) {

            if (!response.ok) {

                throw new Error("Unable to fetch user");

            }

            return response.json();

        })

        .then(function(data) {

            // Ignore old requests
            if (currentInteraction !== interactionId) {

                return;

            }

            var random = data.results[0];

            var randomUserData = {

                name: random.name.first + " " + random.name.last,

                gender:
                    random.gender.charAt(0).toUpperCase() +
                    random.gender.slice(1),

                image: random.picture.large

            };

            // Display random user
            displayUser(randomUserData);

            // Introduce random user using gender voice
            introduceUser(
                randomUserData.name,
                randomUserData.gender
            );

        })

        .catch(function(error) {

            if (currentInteraction !== interactionId) {

                return;

            }

            console.log("Error fetching random user:", error);

            alert("Unable to fetch random user. Please try again.");

            if (!document.hidden) {

                music.play().catch(function(error) {

                    console.log("Music playback blocked:", error);

                });

            }

        });

}


// INITIALIZE APPLICATION
function initializeApp() {

    if (isInitialized) {

        return;

    }

    isInitialized = true;

    // Initial displayed user
    var selectedUser = user[curId];

    displayUser(selectedUser);

    music.src = selectedUser.music;

    music.load();

    document.body.style.backgroundImage =
        "url('" + selectedUser.background + "')";

    // Initial user introduces themselves
    introduceUser(
        selectedUser.name,
        selectedUser.gender
    );

}


// WAIT UNTIL SPEECH VOICES ARE AVAILABLE
function loadApplication() {

    var voices = window.speechSynthesis.getVoices();

    if (voices.length > 0) {

        initializeApp();

    } else {

        window.speechSynthesis.onvoiceschanged = function() {

            initializeApp();

            window.speechSynthesis.onvoiceschanged = null;

        };

        // Fallback if voice list is not provided
        setTimeout(function() {

            if (!isInitialized) {

                initializeApp();

            }

        }, 1000);

    }

}


// START APPLICATION
loadApplication();


// HANDLE TAB SWITCHING
document.addEventListener("visibilitychange", function() {

    if (document.hidden) {

        // Stop music
        music.pause();

        // Stop speech
        window.speechSynthesis.cancel();

        speechRequestId++;

        interactionId++;

    } else {

        // Get currently displayed user
        var currentName =
            document.getElementById("name").innerText;

        var currentGender =
            document.getElementById("gender").innerText;

        // Welcome back using the displayed user's voice
        introduceUser(
            currentName,
            currentGender
        );

    }

});


// HANDLE BROWSER BACK/FORWARD CACHE
window.addEventListener("pageshow", function(event) {

    if (event.persisted && !document.hidden) {

        var currentName =
            document.getElementById("name").innerText;

        var currentGender =
            document.getElementById("gender").innerText;

        introduceUser(
            currentName,
            currentGender
        );

    }

});
