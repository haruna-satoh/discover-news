const songs = [
  {
    title: "チャンカパーナ",
    year: 2012,
    type: "single",
    month: 7,
    members: 4,
    description:
      "4人体制初シングル。ライブではサビの振り付けを一緒に踊ると楽しい♪「チャンカパーナ」とは「愛しい人」という造語。",
  },
  {
    title: "weeeek",
    year: 2007,
    month: 11,
    type: "single",
    members: 6,
    description:
      "「もういっちょ！」とジャンプで会場が最高潮になる、ライブ定番の盛り上げ曲。GRe4N BOYZ提供曲。",
  },
  {
    title: "U R not alone",
    year: 2017,
    month: 3,
    type: "album",
    members: 4,
    description:
      "NEVERLAND収録曲。「前を向いて歩いていく」決意表明の曲。ライブではみんなで歌って一つになり感動すること間違いなし。GRe4N BOYZ提供曲。",
  },
  {
    title: "フルスイング",
    year: 2012,
    month: 7,
    type: "single",
    members: 4,
    description:
      "また頑張ろう！と思わせてくれる応援歌。チャンカパーナの収録曲でNEWSの再スタートにぴったりの曲。",
  },
  {
    title: "劇判",
    year: 2023,
    month: 8,
    type: "album",
    members: 3,
    description:
      "NEWS EXPO収録曲。「人生の主人公は自分。そのまま進めばいい」と思わせてくれるメッセージソング。GRe4N BOYZ提供曲。",
  },
  {
    title: "NEWSニッポン",
    year: 2003,
    month: 11,
    type: "single",
    members: 9,
    description: "デビュー曲で唯一の9人体制の曲。",
  },
  {
    title: "星をめざして",
    year: 2007,
    month: 3,
    type: "single",
    members: 6,
    description:
      "活動休止後初シングル。メンバーの不祥事・謹慎・脱退を乗り越えて、新たなメンバーで歩き出す6人を応援するような曲。",
  },
  {
    title: "カナリヤ",
    year: 2020,
    month: 12,
    type: "single",
    description:
      "3人体制初シングル。「傷ついてもまた立ち上がって進んでいく」と強く歌う曲。",
  },
  {
    title: "ROOOTS",
    year: 2023,
    month: 11,
    type: "single",
    description:
      "ギフテッド収録曲。20周年の年にメンバーが作詞・作曲した曲。歌詞の中にNEWSの曲のタイトルが散りばめられてる、まさにrootsと言える曲。",
  },
  {
    title: "We are Team NEWS",
    year: 2023,
    month: 8,
    type: "album",
    description:
      "NEWS EXPO収録曲。ライブではコール&レスポンスでNEWSとチームになれる曲。氣志團の綾小路翔提供曲。",
  },
];

const songList = document.getElementById("song-list");

function renderSongs(songArray) {
  songList.innerHTML = "";

  songArray.forEach((song) => {
    const li = document.createElement("li");

    li.className =
      "bg-white p-6 rounded-2xl shadow hover:shadow-lg transition duration-300 cursor-pointer";

    li.innerHTML = `
      <h3 class="text-xl font-bold mb-2">${song.title}</h3>
    <p class="text-gray-500 text-sm">${song.year}年 / ${song.type}</p>
    `;

    li.addEventListener("click", () => {
      document.getElementById("modal-title").textContent = song.title;
      document.getElementById("modal-year").textContent =
        `発売年: ${song.year}`;
      document.getElementById("modal-type").textContent = `種類: ${song.type}`;
      document.getElementById("modal-description").textContent =
        song.description;

      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });

    songList.appendChild(li);
  });
}
renderSongs(songs);

const closeModal = document.getElementById("close-modal");
const modal = document.getElementById("modal");

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    (modal, classList.remove("flex"));
  }
});

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(keyword),
  );

  renderSongs(filteredSongs);
});

const sortSelect = document.getElementById("sort");

sortSelect.addEventListener("change", () => {
  searchInput.value = "";

  const value = sortSelect.value;

  songs.sort((a, b) => {
    if (value === "new") {
      if (a.year !== b.year) {
        return b.year - a.year;
      }
      return b.month - a.month;
    }

    if (value === "old") {
      if (a.year !== b.year) {
        return a.year - b.year;
      }
      return a.month - b.month;
    }
  });

  renderSongs(songs);
});

console.log(songs);
