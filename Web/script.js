const quotes = [
  "BLACKPINK is the revolution",
  "In Your Area",
  "Queens of K-pop",
  "BLINK forever"
];

const quoteBtn = document.getElementById("quoteBtn");
const quoteText = document.getElementById("quote");
const themeBtn = document.getElementById("themeBtn");

quoteBtn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[random];
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});

const songs = [
  "DDU-DU DDU-DU",
  "Kill This Love",
  "How You Like That",
  "Pink Venom"
];

const songList = document.getElementById("songList");

songs.forEach(song => {
  const li = document.createElement("li");
  li.textContent = song;
  songList.appendChild(li);
});
