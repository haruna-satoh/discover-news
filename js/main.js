const songs = [
  {
    title: "チャンカパーナ",
    year: 2012,
    type: "single",
  },
];

const songList = document.getElementById("song-list");

songs.forEach((song) => {
  const li = document.createElement("li");

  li.className =
    "bg-white p-6 rounded-2xl shadow hover:shadow-lg transition duration-300";

  li.innerHTML = `
    <h3 class="text-xl font-bold mb-2">${song.title}</h3>
    <p class="text-gray-500 text-sm">${song.year}年 / ${song.type}</p>
  `;

  li.classList.add("cursor-pointer");

  li.addEventListener("click", () => {
    const modal = document.getElementById("modal");
    document.getElementById("modal-title").textContent = song.title;
    document.getElementById("modal-year").textContent = `発売年: ${song.year}`;
    document.getElementById("modal-type").textContent = `種類: ${song.type}`;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });

  songList.appendChild(li);
});

const closeModal = document.getElementById("close-modal");
const modal = document.getElementById("modal");

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    modal, classList.remove("flex");
  }
});

console.log(songs);
