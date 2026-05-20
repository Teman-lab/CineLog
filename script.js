const API_KEY = "3acf8fb";
let currentMovie = null;

// --- Elements ---
const searchBtn = document.getElementById("searchBtn");
const actionPortal = document.getElementById("actionPortal");
const diaryForm = document.getElementById("diaryForm");
const diaryList = document.getElementById("diaryList");
const wishlistDisplay = document.getElementById("wishlistDisplay");

// 1. SEARCH LOGIC
if (searchBtn) {
  searchBtn.addEventListener("click", async () => {
    const title = document.getElementById("movieInput").value;
    const res = await fetch(
      `https://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`,
    );
    const data = await res.json();

    if (data.Response === "True") {
      currentMovie = data; // Select movie
      document.getElementById("resultCard").innerHTML = `
                <div class="movie-card">
                    <img src="${data.Poster}" style="width:150px; border-radius:8px;">
                    <h2>${data.Title} (${data.Year})</h2>
                </div>`;
      actionPortal.style.display = "block";
    } else {
      alert("Movie not found!");
    }
  });
}

// 2. TOGGLE DIARY FORM
if (document.getElementById("showDiaryForm")) {
  document.getElementById("showDiaryForm").addEventListener("click", () => {
    diaryForm.style.display = "block";
  });
}

// 3. SAVE TO DIARY (Watched)
if (document.getElementById("confirmDiaryBtn")) {
  document.getElementById("confirmDiaryBtn").addEventListener("click", () => {
    const entry = {
      title: currentMovie.Title,
      year: currentMovie.Year,
      poster: currentMovie.Poster,
      rating: document.getElementById("userRating").value,
      notes: document.getElementById("userNotes").value,
    };
    let list = JSON.parse(localStorage.getItem("cineDiary")) || [];
    list.push(entry);
    localStorage.setItem("cineDiary", JSON.stringify(list));
    alert("Saved to Diary!");
    window.location.href = "diary.html";
  });
}

// 4. SAVE TO WISHLIST (Yet to Watch)
if (document.getElementById("addToWishlistBtn")) {
  document.getElementById("addToWishlistBtn").addEventListener("click", () => {
    const entry = {
      title: currentMovie.Title,
      year: currentMovie.Year,
      poster: currentMovie.Poster,
    };
    let list = JSON.parse(localStorage.getItem("cineWishlist")) || [];
    list.push(entry);
    localStorage.setItem("cineWishlist", JSON.stringify(list));
    alert("Added to Wishlist!");
    window.location.href = "wishlist.html";
  });
}

// 5. RENDER LISTS
window.onload = () => {
  if (diaryList) {
    const list = JSON.parse(localStorage.getItem("cineDiary")) || [];
    list.forEach((item) => {
      const div = document.createElement("div");
      div.className = "diary-item";
      div.innerHTML = `<img src="${item.poster}"><div><h3>${item.title}</h3><p>Rating: ${item.rating}/5</p><p>${item.notes}</p></div>`;
      diaryList.appendChild(div);
    });
  }

  if (wishlistDisplay) {
    const list = JSON.parse(localStorage.getItem("cineWishlist")) || [];
    list.forEach((item) => {
      const div = document.createElement("div");
      div.className = "diary-item";
      div.style.borderLeft = "5px solid #007bff";
      div.innerHTML = `<img src="${item.poster}"><div><h3>${item.title}</h3><p>Status: Yet to Watch</p></div>`;
      wishlistDisplay.appendChild(div);
    });
  }
};

// HELPER: CLEAR DATA
function clearData(type) {
  if (confirm(`Clear all ${type} entries?`)) {
    localStorage.removeItem(type === "diary" ? "cineDiary" : "cineWishlist");
    location.reload();
  }
}
