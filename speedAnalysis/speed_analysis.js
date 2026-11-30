let testTexts = [
    "The quick brown fox jumps over the lazy dog.",
    "Practice makes progress, and progress leads to success.",
    "The sun disappeared behind the mountains as the evening grew colder.",
    "Learning something new every day can open the door to endless possibilities.",
    "She grabbed her coffee, opened her laptop, and started working.",
    "Technology continues to change the way we communicate with one another.",
    "A journey of a thousand miles begins with a single step.",
    "The library was quiet except for the sound of turning pages.",
    "Small improvements made consistently can lead to remarkable results.",
    "The best way to learn programming is to build projects and solve problems.",
    "Birds were singing outside while the gentle rain covered the city.",
    "Creativity is the ability to look at ordinary things in extraordinary ways.",
    "He packed his camera and went outside to capture the beautiful sunset.",
    "Sometimes the smallest decisions can make the biggest difference in life.",
    "The smell of freshly baked bread filled the entire kitchen.",
    "Every mistake is an opportunity to learn and improve your skills.",
    "Time management is an important skill for both students and professionals.",
    "The ocean waves crashed against the rocks beneath the bright blue sky.",
    "Good communication requires listening, understanding, and responding thoughtfully.",
    "Building a website requires patience, creativity, and attention to detail.",
    "The train arrived at the station exactly five minutes before departure.",
    "Success is not always about speed, but about consistency and determination.",
    "After finishing her homework, she decided to watch her favorite movie.",
    "Programming allows us to turn creative ideas into functional applications.",
    "The streets were covered with snow on a cold December morning.",
    "Taking regular breaks can help improve concentration and productivity.",
    "A good developer writes code that is easy to read, understand, and maintain.",
    "Would you rather explore a busy city or relax on a quiet beach?",
    "Remember to check your work carefully before submitting the final version.",
    "The world is full of interesting places, fascinating people, and new experiences."
];

let startTime, endTime;

// Random number generated
let randomNum = Math.floor(Math.random() * testTexts.length);
console.log(randomNum);

function startTest() {
// Set the test text
document.getElementById("inputText").value = testTexts[randomNum];

// Reset user input and output
let userInput = document.getElementById("userInput");
userInput.value = "";
userInput.readOnly = false;
userInput.focus();

document.getElementById("output").innerHTML = "";

// Start timer
startTime = new Date().getTime();
}

 function endTest() {
            endTime = new Date().getTime();

            // Disable user input
            document.getElementById("userInput").readOnly = true;

            // Calculate time elapsed and words per minute (WPM)
            var timeElapsed = (endTime - startTime) / 1000; // in seconds
            var userTypedText = document.getElementById("userInput").value;

            // Split the text using regex to count words correctly
            var typedWords = userTypedText.split(/\s+/).filter(function (word) {
                return word !== "";
            }).length;

            var wpm = 0; // Default value

            if (timeElapsed !== 0 && !isNaN(typedWords)) {
                wpm = Math.round((typedWords / timeElapsed) * 60);
            }

            // Display the results
            var outputDiv = document.getElementById("output");
            
            outputDiv.innerHTML = "<h2>Typing Test Results:</h2>" +
                "<p>Total Length: " + (userTypedText.trim().length) + "</p>" +
                "<p>Words Typed: " + typedWords + "</p>" +
                "<p>Time Elapsed: " + timeElapsed.toFixed(2) + " seconds</p>" +
                "<p>Words Per Minute (WPM): " + wpm + "</p>";
            }
function resetTest(){
    document.getElementById("inputText").value = "";
    document.getElementById("userInput").value ="";
    document.getElementById("output").innerHTML = "";

}