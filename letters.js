const letters = [
  {
    title: "افتحيها لما تكوني زعلانة مني",
    song: "يا أنا يا لأ — عمرو دياب",
    source: "assets/songs/ya-ana-ya-la.mp3",
    text: "يا عيوني لو فتحتِ هالرسالة معناها إني جبت العيد وزعلتك بالغلط. والله يشهد إني ما أقصد أبدًا أكسر خاطرك أو أضايقك، ومرات ما أعرف أعبر صح بس قلبي دايم معك. خذي نفس عميق وتذكري إني أحبك ومستحيل يهنأ لي بال وإنتِ زعلانة مني. حقك على راسي يا أغلى من روحي ❤️"
  },
  {
    title: "افتحيها لما تشتاقي لي",
    song: "ويلك — جوزيف عطية",
    source: "assets/songs/welek.mp3",
    text: "لو الشوق غلبك وحسيتِ المسافة طويلة بيننا، اسمعي هالأغنية وتذكري إنك بقلبي وببالي بكل لحظة، وإن المسافات ما تقدر تغير مكانتك عندي. إحنا لبعض مهما بعدت البلاد، وقريب رح نعوض كل هالوقت سوا 🤍"
  },
  {
    title: "افتحيها لما يكون يومك متعب ومضغوط",
    song: "لو كان بخاطري — آمال ماهر وراشد الماجد",
    source: "assets/songs/law-kan-bkhateri.mp3",
    text: "يعطيكِ ألف عافية يا بطلتي. أدري إنك تعبتِ اليوم وإن الدنيا مرات تضغطك، بس لا تنسي إنك قدها وقدود وإني فخور فيكِ دايماً. ارتاحي شوي، اشربي شي دافي، واتركي هموم اليوم وراكِ.. وأنا جنبك أسمعك وقت ما تحبي 🫂"
  },
  {
    title: "افتحيها لما ما يجيكِ نوم بالليل",
    song: "نسيني الدنيا — راغب علامة",
    source: "assets/songs/nesini-ed-donya.mp3",
    text: "سهرانة وراسك مليان أفكار؟ غمضي عيونك وهدّي بالك، ولا تفكري بأي شي يضايقك. تذكري إن في شخص بهالدنيا يدعي لك بالخير ويتمنى لك الراحة والسعادة بكل لحظة. نامي على خير يا أجمل أشيائي ✨"
  }
];

const modal = document.getElementById("letter-modal");
const title = document.getElementById("letter-modal-title");
const text = document.getElementById("letter-modal-text");
const songTitle = document.getElementById("letter-song-title");
const audio = document.getElementById("letter-audio");

function closeLetter() {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  document.querySelector(".letter-card:focus")?.blur();
}

document.querySelectorAll("[data-letter]").forEach((card) => {
  card.addEventListener("click", () => {
    const letter = letters[Number(card.dataset.letter)];
    title.textContent = letter.title;
    text.textContent = letter.text;
    songTitle.textContent = letter.song;
    audio.src = letter.source;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.querySelector(".letter-close-button").focus();
  });
});

document.querySelectorAll("[data-close-letter]").forEach((button) => {
  button.addEventListener("click", closeLetter);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeLetter();
});
