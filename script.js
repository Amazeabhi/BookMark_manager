// 🔖 Add a new bookmark and save to localStorage
function addBookmark() {
  const title = document.getElementById("title").value;
  const url = document.getElementById("url").value;

  if (!title || !url) {
    alert("Please enter both title and URL.");
    return;
  }

  const bookmark = { title, url };
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  displayBookmarks();
  document.getElementById("title").value = "";
  document.getElementById("url").value = "";
}

// 🔁 Load bookmarks from localStorage
function displayBookmarks() {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  const list = document.getElementById("bookmarkList");
  list.innerHTML = "";

  bookmarks.forEach((b, index) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${b.title}</strong> - <a href="${b.url}" target="_blank">Visit</a>`;
    list.appendChild(item);
  });
}

// ⏳ When page loads, show stored bookmarks
window.onload = displayBookmarks;
