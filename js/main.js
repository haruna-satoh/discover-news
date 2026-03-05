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
    <h3 class="text-xl font-bold md-2">${song.title}</h3>
    <p class="text-gray-500 text-sm">${song.year}年 / ${song.type}</p>
  `;

  songList.appendChild(li);
});

console.log(songs);
