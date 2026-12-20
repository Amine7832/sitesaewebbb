// youtube does not play inside a page opened from the computer (file://, error 153)
// so in that case the video becomes a picture that opens youtube
if (location.protocol === "file:") {
  document.querySelectorAll('iframe[src*="youtube.com/embed/"]').forEach(function (frame) {
    var id = frame.src.split("/embed/")[1].split("?")[0];
    var link = document.createElement("a");
    link.className = "yt-link";
    link.href = "https://youtu.be/" + id;
    link.target = "_blank";
    link.title = frame.title;
    link.innerHTML = '<img src="https://img.youtube.com/vi/' + id + '/hqdefault.jpg" alt="' + frame.title + '"><span>&#9654;</span>';
    frame.replaceWith(link);
  });
}
