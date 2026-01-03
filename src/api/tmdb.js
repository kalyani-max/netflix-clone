export const API_KEY = "6053b0e9fbcb61488aefad127f69e50a";
export const BASE_URL = "https://api.themoviedb.org/3";

export const requests = {
  fetchTrending: `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  fetchAction: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedy: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorror: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomance: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
};
