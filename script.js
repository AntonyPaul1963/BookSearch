const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.querySelector(".results-container");
const darkModeToggle = document.getElementById("darkModeToggle");

// Loading Indicator
const loading = document.createElement("p");
loading.textContent = "Loading...";
loading.style.display = "none";
loading.style.textAlign = "center";
resultsContainer.before(loading);

// Fetch Books Function
async function fetchBooks(query) {
  try {
    loading.style.display = "block";
    resultsContainer.innerHTML = ""; // Clear old results

    const response = await fetch(`https://openlibrary.org/search.json?q=${query}`);
    if (!response.ok) throw new Error("Failed to fetch data");

    const data = await response.json();
    loading.style.display = "none";

    if (data.docs.length === 0) {
      resultsContainer.innerHTML = "<p>No results found.</p>";
      return;
    }

    // Generate book cards
    data.docs.slice(0, 12).forEach(book => {
      const card = document.createElement("article");
      card.classList.add("card");

      const img = document.createElement("img");
      img.src = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : "https://via.placeholder.com/200x300?text=No+Cover";
      img.alt = book.title;

      const title = document.createElement("h3");
      title.textContent = book.title;

      const author = document.createElement("p");
      author.textContent = `Author: ${book.author_name ? book.author_name[0] : "Unknown"}`;

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(author);

      resultsContainer.appendChild(card);
    });
  } catch (error) {
    loading.style.display = "none";
    resultsContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

// Handle Search Form Submit
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = searchInput.value.trim();
  if (query) {
    localStorage.setItem("lastSearch", query); // Save user preference
    fetchBooks(query);
  }
});

// Load last search if exists
document.addEventListener("DOMContentLoaded", () => {
  const lastSearch = localStorage.getItem("lastSearch");
  if (lastSearch) {
    searchInput.value = lastSearch;
    fetchBooks(lastSearch);
  }
});

// Dark Mode Toggle
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    darkModeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    darkModeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  darkModeToggle.textContent = "☀️ Light Mode";
}
