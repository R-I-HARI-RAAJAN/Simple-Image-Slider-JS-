let images = [
  "https://m.media-amazon.com/images/I/61zwK7mmLtL._UF1000,1000_QL80_.jpg",
  "https://www.phoneplacekenya.com/wp-content/uploads/2024/03/Apple-iPhone-16-a.jpg",
  "https://hrd-live.cdn.scayle.cloud/images/037ca6e3d765ed399a4a609f7d4a243f.jpg?brightness=1&width=922&height=1230&quality=75&bg=ffffff"
];

let index = 0;

function showSlide() {
    document.getElementById("slide").src = images[index];
}

function nextSlide() {
  index = (index + 1) % images.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + images.length) % images.length;
  showSlide();
}
