const movies = [
  "images/movie1.jpg",
  "images/movie2.jpg",
  "images/movie3.jpg",
  "images/movie4.jpg",
  "images/movie1.jpg",
  "images/movie2.jpg"
];

const row = document.getElementById("row1");

movies.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  img.classList.add("movie");
  row.appendChild(img);
});
