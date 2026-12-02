/*
    Student Name: Jatia Cameron
    File Name: script.js
    Date: November 30, 2026
*/

// Function to display the last modified date
function displayLastModified() {
    var lastMod = document.lastModified;

    document.getElementById("lastModified").innerHTML =
        "This page was last modified on: " + lastMod;
}