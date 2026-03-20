// 曲データ
const songs = [
  {
    title: "チャンカパーナ",
    year: 2012,
    type: "single",
    month: 7,
    members: 4,
    tags: ["踊る", "再出発", "PV"],
    youtube: "https://youtu.be/Ou1UG_PC43Q?si=ALXcWC16qsbDw5BX",
    description:
      "4人体制初シングル。ライブではサビの振り付けを一緒に踊ると楽しい♪「チャンカパーナ」とは「愛しい人」という造語。",
  },
  {
    title: "weeeek",
    year: 2007,
    month: 11,
    type: "single",
    members: 6,
    tags: ["ライブ定番", "ジャンプ", "PV"],
    youtube: "https://youtu.be/bYAvL803fAE?si=87FDACmh09OwocLg",
    description:
      "「もういっちょ！」とジャンプで会場が最高潮になる、ライブ定番の盛り上げ曲。GRe4N BOYZ提供曲。",
  },
  {
    title: "U R not alone",
    year: 2017,
    month: 3,
    type: "album",
    members: 4,
    tags: ["ライブ定番", "歌う", "応援"],
    description:
      "NEVERLAND収録曲。「前を向いて歩いていく」決意表明の曲。ライブではみんなで歌って一つになり感動すること間違いなし。GRe4N BOYZ提供曲。",
  },
  {
    title: "フルスイング",
    year: 2012,
    month: 7,
    type: "single",
    members: 4,
    tags: ["応援", "再出発"],
    description:
      "また頑張ろう！と思わせてくれる応援歌。チャンカパーナの収録曲でNEWSの再スタートにぴったりの曲。",
  },
  {
    title: "劇判",
    year: 2023,
    month: 8,
    type: "album",
    members: 3,
    tags: ["応援", "歌う"],
    description:
      "NEWS EXPO収録曲。「人生の主人公は自分。そのまま進めばいい」と思わせてくれるメッセージソング。GRe4N BOYZ提供曲。",
  },
  {
    title: "NEWSニッポン",
    year: 2003,
    month: 11,
    type: "single",
    members: 9,
    tags: ["踊る", "PV"],
    youtube: "https://youtu.be/siU_aWbpfsg?si=L6djPnCKZSAtg-EG",
    description: "デビュー曲(インディーズ)で唯一の9人体制の曲。",
  },
  {
    title: "星をめざして",
    year: 2007,
    month: 3,
    type: "single",
    members: 6,
    tags: ["再出発", "踊る", "PV"],
    youtube: "https://youtu.be/xgduiwkqn90?si=N4JwnJoKLug4woYs",
    description:
      "活動休止後初シングル。メンバーの不祥事・謹慎・脱退を乗り越えて、新たなメンバーで歩き出す6人を応援するような曲。",
  },
  {
    title: "カナリヤ",
    year: 2020,
    month: 12,
    type: "single",
    members: 3,
    tags: ["再出発", "応援", "PV"],
    youtube: "https://youtu.be/zTPbbotMFMU?si=hmUQnwnQViezLI8f",
    description:
      "3人体制初シングル。「傷ついてもまた立ち上がって進んでいく」と強く歌う曲。",
  },
  {
    title: "ROOOTS",
    year: 2023,
    month: 11,
    type: "single",
    members: 3,
    tags: ["周年", "歌う"],
    description:
      "ギフテッド収録曲。20周年の年にメンバーが作詞・作曲した曲。歌詞の中にNEWSの曲のタイトルが散りばめられてる、まさにrootsと言える曲。",
  },
  {
    title: "We are Team NEWS",
    year: 2023,
    month: 8,
    type: "album",
    members: 3,
    tags: ["歌う", "ライブ定番"],
    description:
      "NEWS EXPO収録曲。ライブではコール&レスポンスでNEWSとチームになれる曲。氣志團の綾小路翔提供曲。",
  },
];

let currentTag = "all";
let currentSort = "";
let currentSearch = "";
let currentMembers = "all";

const songList = document.getElementById("song-list");

function renderSongs(songArray) {
  songList.innerHTML = "";

  const resultCount = document.getElementById("result-count");
  resultCount.textContent = `${songs.length}曲中 ${songArray.length}曲表示`;

  songArray.forEach((song) => {
    const li = document.createElement("li");

    li.className =
      "bg-white p-6 rounded-2xl shadow hover:shadow-lg transition duration-300 cursor-pointer";

    li.innerHTML = `
      <h3 class="text-xl font-bold mb-2">${song.title}</h3>
      <p class="text-gray-500 text-sm mb-2">${song.year}年 / ${song.type}</p>

      <div class="flex flex-wrap gap-1">
        ${
          song.tags
            ? song.tags
                .map(
                  (tag) =>
                    `<span class="text-xs bg-gray-200 px-2 py-1 rounded-full">${tag}</span>`,
                )
                .join("")
            : ""
        }
    </div>
    `;

    // モーダル
    li.addEventListener("click", () => {
      document.getElementById("modal-title").textContent = song.title;
      document.getElementById("modal-year").textContent =
        `発売年: ${song.year}`;
      document.getElementById("modal-type").textContent = `種類: ${song.type}`;
      document.getElementById("modal-description").textContent =
        song.description;

      const modalTags = document.getElementById("modal-tags");
      modalTags.innerHTML = "";

      const youtubeLink = document.getElementById("youtube-link");

      if (song.tags) {
        song.tags.forEach((tag) => {
          const span = document.createElement("span");
          span.className = "text-xs bg-gray-200 px-2 py-1 rounded-full";
          span.textContent = tag;
          modalTags.appendChild(span);
        });
      }

      if (song.youtube) {
        youtubeLink.href = song.youtube;
        youtubeLink.style.display = "block";
      } else {
        youtubeLink.style.display = "none";
      }

      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });

    songList.appendChild(li);
  });
}
renderSongs(songs);

function updateSongs() {
  let filtered = [...songs];

  if (currentSearch !== "") {
    filtered = filtered.filter((song) =>
      song.title.toLowerCase().includes(currentSearch),
    );
  }

  if (currentTag !== "all") {
    filtered = filtered.filter(
      (song) => song.tags && song.tags.includes(currentTag),
    );
  }

  if (currentMembers !== "all") {
    filtered = filtered.filter((song) => song.members == currentMembers);
  }

  if (currentSort === "new") {
    filtered.sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      return b.month - a.month;
    });
  }

  if (currentSort === "old") {
    filtered.sort((a, b) => {
      if (a.year !== b.year) return a.year - b.year;
      return a.month - b.month;
    });
  }

  renderSongs(filtered);
  updateURL();
}

const closeModal = document.getElementById("close-modal");
const modal = document.getElementById("modal");

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
});

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value.toLowerCase();
  updateSongs();
});

const sortSelect = document.getElementById("sort");

sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  updateSongs();
});

const buttons = document.querySelectorAll("#tag-filter button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => {
      btn.classList.remove("bg-blue-500", "text-white");
    });

    button.classList.add("bg-blue-500", "text-white");

    const tag = button.dataset.tag;
    currentTag = tag;
    updateSongs();
  });
});

const memberFilter = document.getElementById("member-filter");

memberFilter.addEventListener("change", () => {
  currentMembers = memberFilter.value;
  updateSongs();
});

// URL保存
function updateURL() {
  const params = new URLSearchParams();

  if (currentTag !== "all") {
    params.set("tag", currentTag);
  }

  if (currentMembers !== "all") {
    params.set("members", currentMembers);
  }

  if (currentSort !== "") {
    params.set("sort", currentSort);
  }

  if (currentSearch !== "") {
    params.set("search", currentSearch);
  }

  const newURL = "?" + params.toString();
  history.replaceState(null, "", newURL);
}

const params = new URLSearchParams(window.location.search);

if (params.get("tag")) {
  currentTag = params.get("tag");
}

if (params.get("members")) {
  currentMembers = params.get("members");
}

if (params.get("sort")) {
  currentSort = params.get("sort");
  sortSelect.value = currentSort;
}

if (params.get("search")) {
  currentSearch = params.get("search");
  searchInput.value = currentSearch;
}

updateSongs();

console.log(songs);
