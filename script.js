// Get the music elements
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const volumeControl = document.getElementById("volume");

// Check whether the music player exists on this page
if (music && musicButton && volumeControl) {

    // Set starting volume
    music.volume = 0.5;

    // Play and pause music
    musicButton.addEventListener("click", function() {

        if (music.paused) {
            music.play();
            musicButton.textContent = "Ⅱ Pause Music";
        } else {
            music.pause();
            musicButton.textContent = "▶ Play Music";
        }

    });

    // Adjust volume
    volumeControl.addEventListener("input", function() {
        music.volume = volumeControl.value;
    });

    // Update button if music ends or pauses
    music.addEventListener("pause", function() {
        musicButton.textContent = "▶ Play Music";
    });

    music.addEventListener("play", function() {
        musicButton.textContent = "Ⅱ Pause Music";
    });
}