/* =====================================================
   CUSTOMIZATION SECTION: edit only the words below.
   Keep the quotes "..." and backticks `...` around them.
   ===================================================== */
const CONFIG = {
  // CHANGE THIS TO YOUR NAME
  myName: "Vince",
  // CHANGE THIS TO HER NAME
  herName: "Setty",

  greeting: "Merry Christmas, Baby! ❤️",
  heroSubtitle: "Even miles apart, you're still my favorite part of every day. *ENGLISH YARN!?* HAHAHAHA",

  // INSERT YOUR PERSONAL CHRISTMAS LETTER HERE
  // Leave an empty line between paragraphs. {myName} becomes your name.
  letterMessage: `
    My Dear Rosette,

    Merry Christmas lovelove!

    I wish I could be beside you right now, celebrating this special day together. Even though we're separated by distance, I hope this little gift reminds you how much you mean to me.

    Thank you sa pagiging mabait(duda pa ako dito e XD) mo sa akin lovelove, sa mga tawanan natin, sa mga inside jokes, sa lahat ng memories natin lovelove. I thank God and also tito and tita for making you HAHAHA kasi ibinigay ka ng Panginoon sa akin. Alam kong maliit na gift lang ito and you like reading letters so I came up with this kind of virtual gift, wala mang physical na material pero gusto ko lang malaman mo na sobrang espesyal nito para sa akin. Pero ginawa ko ito by myself para maging mas special ba. Wala eh, wala pa. Pero yunnnnn, continue mo lang pagiging masiyahin mo and bawasan ang pagiging matapang HAHHAHA. I love you!!! Here's to more memories with you lovelove. <3 

    I hope this little surprise makes you smile.

    With all my love,
    {myName}
  `,

  // REPLACE WITH YOUR PHOTO (put the file in the assets folder)
  photo: "assets/our-photo.jpg",
  photoCaption: "Alam moooo, isa ito sa pinakafavorite kong picture natin, sayang nga at iisa lang e pero looking forward ako sa mga susunod na memories natin together. Kakamiss ka!!!",
  photoNote: "Baguio - 2k26",

  // REPLACE WITH YOUR VOICE RECORDING (put the file in the assets folder)
  voiceMessage: "assets/voice-message.mp3",

  // ENTER YOUR EMAIL ADDRESS HERE
  emailAddress: "liriovin1999@gmail.com",

  // Optional. Example: "February 14, 2025". Leave "" to hide this section.
  specialDateLabel: "The day our story began",
  specialDate: "",

  // CUSTOMIZE YOUR FINAL MESSAGE HERE
  finalMessage: `

    I know na malayo tayo sa isa't-isa kaya hindi kita mahug man lang, pero hindi naman magbabago ang pagmamahal ko sayo dahil lang dun.

    Here's to more Christmases, more memories, and hopefully next time ay magkasama na tayong nagcecelebrate ng Christmas and New years mwhehehhe.

    I love you.
  `
};

/* ============ No need to edit below this line ============ */
const $ = (id) => document.getElementById(id);
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clean = (text) => text.replace(/^[ \t]+/gm, "").trim();

// Put your words on the page
document.querySelectorAll("[data-k]").forEach((el) => {
  el.textContent = clean(CONFIG[el.dataset.k]);
});
$("forHer").textContent = CONFIG.herName ? ", " + CONFIG.herName : "";
$("dateSection").hidden = !CONFIG.specialDate.trim();

// Floating hearts or sparkles from a button
function burst(source, symbol = "♥", count = 10) {
  if (calm) return;
  const box = source.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const item = document.createElement("span");
    item.className = "pop";
    item.textContent = symbol;
    item.style.left = box.left + box.width / 2 + "px";
    item.style.top = box.top + "px";
    item.style.setProperty("--x", Math.random() * 240 - 120 + "px");
    item.style.setProperty("--y", -(Math.random() * 180 + 40) + "px");
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 1500);
  }
}

$("openGift").addEventListener("click", () => {
  burst($("openGift"));
  $("letterSection").scrollIntoView();
  $("envelope").classList.add("wiggle");
});

// Envelope and letter
function showLetter() {
  const paragraphs = clean(CONFIG.letterMessage).replace("{myName}", CONFIG.myName).split(/\n\s*\n/);
  $("letterText").replaceChildren(...paragraphs.map((text, i) => {
    const p = document.createElement("p");
    p.textContent = text;
    p.style.animationDelay = 0.4 + i * 0.6 + "s";
    return p;
  }));
  if (!$("letter").open) $("letter").showModal();
  $("letter").scrollTop = 0;
}

let opening = false;
$("envelope").addEventListener("click", () => {
  if (opening) return;
  opening = true;
  const envelope = $("envelope");
  const wait = calm || envelope.classList.contains("open") ? 0 : 1600;
  envelope.classList.remove("wiggle");
  envelope.classList.add("open");
  setTimeout(() => { showLetter(); opening = false; }, wait);
});

document.querySelectorAll(".close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

// Photo: the placeholder stays until the file loads successfully
const test = new Image();
test.onload = () => {
  $("photo").src = $("bigPhoto").src = CONFIG.photo;
  $("photo").hidden = false;
  $("photoHolder").hidden = true;
  $("photoButton").disabled = false;
};
test.src = CONFIG.photo;
$("photoButton").addEventListener("click", () => $("lightbox").showModal());

// Voice message
const audio = $("audio");
const play = $("play");
const seek = $("seek");
const format = (s) => Number.isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

for (let i = 0; i < 24; i++) {
  const bar = document.createElement("span");
  bar.style.animationDelay = -Math.random() + "s";
  document.querySelector(".wave").appendChild(bar);
}

function setPlaying(isPlaying) {
  $("player").classList.toggle("playing", isPlaying);
  play.textContent = isPlaying ? "❚❚" : audio.ended ? "↻" : "▶\uFE0E";
  play.setAttribute("aria-label", isPlaying ? "Pause" : audio.ended ? "Replay" : "Play voice message");
}
function updateTime() {
  $("time").textContent = format(audio.currentTime) + " / " + format(audio.duration);
  seek.value = (audio.currentTime / audio.duration) * 100 || 0;
}

play.disabled = false;
audio.addEventListener("loadedmetadata", () => {
  seek.disabled = false;
  $("voiceStatus").textContent = "Press play to hear my voice.";
  updateTime();
});
audio.addEventListener("error", () => {
  play.disabled = seek.disabled = true;
  setPlaying(false);
  $("voiceStatus").textContent = "A little voice message is waiting for you.";
});
audio.addEventListener("playing", () => setPlaying(true));
["pause", "ended", "waiting"].forEach((name) => audio.addEventListener(name, () => setPlaying(false)));
audio.addEventListener("timeupdate", updateTime);
seek.addEventListener("input", () => { audio.currentTime = (seek.value / 100) * audio.duration; });
play.addEventListener("click", () => {
  if (audio.paused) audio.play().catch(() => { $("voiceStatus").textContent = "The message couldn't play. Please try again."; });
  else audio.pause();
});
audio.src = CONFIG.voiceMessage;

// Reply form (opens her email app; nothing is sent or stored by this site)
$("replyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = $("message").value.trim();
  const from = $("email").value.trim();
  const status = $("formStatus");
  if (!message) { status.textContent = "Write a few words first, then send."; $("message").focus(); return; }
  if (!$("email").checkValidity()) { status.textContent = "Check your email address, or leave it blank."; $("email").focus(); return; }

  const body = (from ? message + "\n\nReply to: " + from : message).replace(/\r?\n/g, "\r\n");
  burst(event.target.querySelector("button"));
  window.location.href = "mailto:" + CONFIG.emailAddress +
    "?subject=" + encodeURIComponent("My Christmas Reply ❤️") +
    "&body=" + encodeURIComponent(body);
  status.textContent = "Press Send in your email app to deliver your reply. If nothing opened, copy your message and email it to " + CONFIG.emailAddress;
});

// Final surprise
$("surprise").addEventListener("click", () => {
  $("secret").classList.add("show");
  $("surprise").setAttribute("aria-expanded", "true");
  burst($("surprise"), "♥", 20);
  burst($("surprise"), "✦", 12);
});

// Snow and gentle section fade-ins
if (!calm) {
  for (let i = 0; i < 35; i++) {
    const flake = document.createElement("span");
    flake.style.left = Math.random() * 100 + "%";
    flake.style.width = flake.style.height = Math.random() * 4 + 2 + "px";
    flake.style.animationDuration = Math.random() * 10 + 9 + "s";
    flake.style.animationDelay = -Math.random() * 19 + "s";
    $("snow").appendChild(flake);
  }
  if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("seen"); });
    }, { threshold: 0.1 });
    document.querySelectorAll("section").forEach((s) => { s.classList.add("reveal"); watcher.observe(s); });
  }
}
