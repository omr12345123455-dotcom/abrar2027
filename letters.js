const letters = [
  {
    title: "افتحيها لما تكوني زعلانة مني",
    song: "يا أنا يا لأ — عمرو دياب",
    searchQuery: "عمرو دياب يا أنا يا لأ",
    text: "يا عيوني لو فتحتِ هالرسالة معناها إني جبت العيد وزعلتك بالغلط. والله يشهد إني ما أقصد أبدًا أكسر خاطرك أو أضايقك، ومرات ما أعرف أعبر صح بس قلبي دايم معك. خذي نفس عميق وتذكري إني أحبك ومستحيل يهنأ لي بال وإنتِ زعلانة مني. حقك على راسي يا أغلى من روحي ❤️"
  },
  {
    title: "افتحيها لما تشتاقي لي",
    song: "ويلك — جوزيف عطية",
    searchQuery: "جوزيف عطية ويلك",
    text: "لو الشوق غلبك وحسيتِ المسافة طويلة بيننا، اسمعي هالأغنية وتذكري إنك بقلبي وببالي بكل لحظة، وإن المسافات ما تقدر تغير مكانتك عندي. إحنا لبعض مهما بعدت البلاد، وقريب رح نعوض كل هالوقت سوا 🤍"
  },
  {
    title: "افتحيها لما يكون يومك متعب ومضغوط",
    song: "لو كان بخاطري — آمال ماهر وراشد الماجد",
    searchQuery: "آمال ماهر راشد الماجد لو كان بخاطري",
    text: "يعطيكِ ألف عافية يا بطلتي. أدري إنك تعبتِ اليوم وإن الدنيا مرات تضغطك، بس لا تنسي إنك قدها وقدود وإني فخور فيكِ دايماً. ارتاحي شوي، اشربي شي دافي، واتركي هموم اليوم وراكِ.. وأنا جنبك أسمعك وقت ما تحبي 🫂"
  },
  {
    title: "افتحيها لما ما يجيكِ نوم بالليل",
    song: "نسيني الدنيا — راغب علامة",
    searchQuery: "راغب علامة نسيني الدنيا",
    text: "سهرانة وراسك مليان أفكار؟ غمضي عيونك وهدّي بالك، ولا تفكري بأي شي يضايقك. تذكري إن في شخص بهالدنيا يدعي لك بالخير ويتمنى لك الراحة والسعادة بكل لحظة. نامي على خير يا أجمل أشيائي ✨"
  }
];

const modal = document.getElementById("letter-modal");
const title = document.getElementById("letter-modal-title");
const text = document.getElementById("letter-modal-text");
const songTitle = document.getElementById("letter-song-title");
const songLink = document.getElementById("letter-song-link");

function closeLetter() {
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
    songLink.href = `https://music.youtube.com/search?q=${encodeURIComponent(letter.searchQuery)}`;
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
