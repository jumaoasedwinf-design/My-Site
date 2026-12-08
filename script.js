// EXTERNAL JAVASCRIPT (script.js)

const videos = [
  "Merry.mp4",
  "cat.mp4",
  
];
let currentVideo = 0;

const answers = { name: "", age: "", location: "", status: "" };

function startWebsite() {
  showPage("namePage");
}

function submitName() {
  const name = document.getElementById("fullName").value;
  if (!validateInput(name, "Please enter your full name.")) return;
  answers.name = name.trim();
  showPage("agePage");
}

function submitAge() {
  const age = document.getElementById("age").value;
  if (!validateInput(age, "Please enter your age.")) return;
  const n = Number(age);
  if (!Number.isInteger(n) || n < 1 || n > 120) {
    alert("Please enter a valid age (1-120).");
    return;
  }
  answers.age = n;
  showPage("locationPage");
}

function submitLocation() {
  const location = document.getElementById("location").value;
  if (!validateInput(location, "Please enter your town, city, or barangay.")) return;
  answers.location = location.trim();
  showPage("statusPage");
}

function submitStatus() {
  const status = document.getElementById("status").value;
  if (!validateInput(status, "Please choose a relationship status.")) return;
  answers.status = status;

  let ageMessage = "";
  if (answers.age >= 1 && answers.age <= 18) {
    ageMessage = "BATA-BATA PA";
  } else if (answers.age >= 19 && answers.age <= 25) {
    ageMessage = "PADUHONG NA GUWANG";
  }

  let statusMessage = "";
  if (answers.status === "Single") {
    statusMessage = "WAY UYAB HAHAHA";
  } else if (answers.status === "Taken") {
    statusMessage = "SANA ALL MAY UYAB, MAG BUWAG GYAPON MO";
  }

  document.getElementById("hello").textContent = "Hello, " + answers.name + "!";
  document.getElementById("outAge").textContent = answers.age;
  document.getElementById("ageMessage").textContent = ageMessage;
  document.getElementById("outLocation").textContent = answers.location;
  document.getElementById("outStatus").textContent = answers.status;
  document.getElementById("statusMessage").textContent = statusMessage;

  currentVideo = 0;
  loadVideo(true);
  showPage("finalPage");
}

function loadVideo(autoplay) {
  const player = document.getElementById("myVideo");
  player.src = videos[currentVideo];
  player.load();
  if (autoplay) player.play().catch(function () {});
  document.getElementById("videoCount").textContent =
    "Video " + (currentVideo + 1) + " of " + videos.length;
}

function nextVideo() {
  currentVideo = (currentVideo + 1) % videos.length;
  loadVideo(true);
}

function restartWebsite() {
  document.getElementById("myVideo").pause();
  ["fullName", "age", "location", "status"].forEach(function (id) {
    document.getElementById(id).value = "";
  });
  showPage("home");
}
