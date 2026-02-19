async function searchMovie() {
    const movieName = document.getElementById("movieInput").value.trim();
    const resultDiv = document.getElementById("result");
  
    if (!movieName) {
      resultDiv.innerHTML = "<p class='error'>Please enter a movie name.</p>";
      return;
    }
  
    const apiKey = "a95da6c";  // Replace with your OMDb API key
    const url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;
  
    try {
      const response = await fetch(url);
      const data = await response.json();
  
      if (data.Response === "False") {
        resultDiv.innerHTML = "<p class='error'>Movie not found.</p>";
        return;
      }
  
      resultDiv.innerHTML = `
        <div class="movie-card">
          <img src="${data.Poster}" alt="Poster">
          <div class="movie-info">
            <h2>${data.Title} (${data.Year})</h2>
            <p><strong>Genre:</strong> ${data.Genre}</p>
            <p><strong>Director:</strong> ${data.Director}</p>
            <p><strong>Actors:</strong> ${data.Actors}</p>
            <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
            <p>${data.Plot}</p>
          </div>
        </div>
      `;
  
    } catch (error) {
      resultDiv.innerHTML = "<p class='error'>Something went wrong. Try again.</p>";
    }
  }
  