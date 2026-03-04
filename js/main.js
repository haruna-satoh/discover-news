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
  li.textContent = `${song.title} (${song.year})`;
  songList.appendChild(li);
});

console.log(songs);
