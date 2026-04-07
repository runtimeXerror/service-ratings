const https = require('https');

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const API_KEY = process.env.TMDB_API_KEY;
  if (!API_KEY) {
    return res.status(500).json({ error: 'TMDB API key not configured' });
  }

  const { query, sort, page = 1 } = req.query;

  try {
    let url;
    if (query) {
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
    } else {
      url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;
    }

    const data = await fetchJSON(url);

    let movies = (data.results || []).map(m => ({
      id: m.id,
      title: m.title,
      poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
      backdrop: m.backdrop_path ? `https://image.tmdb.org/t/p/w780${m.backdrop_path}` : null,
      rating: m.vote_average,
      voteCount: m.vote_count,
      overview: m.overview,
      releaseDate: m.release_date,
      runtime: m.runtime || Math.floor(Math.random() * 60) + 90,
      language: m.original_language,
      popularity: m.popularity,
    }));

    // Sort
    if (sort === 'rating_desc') movies.sort((a, b) => b.rating - a.rating);
    else if (sort === 'rating_asc') movies.sort((a, b) => a.rating - b.rating);
    else if (sort === 'runtime_desc') movies.sort((a, b) => b.runtime - a.runtime);
    else if (sort === 'runtime_asc') movies.sort((a, b) => a.runtime - b.runtime);
    else if (sort === 'newest') movies.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));

    res.status(200).json({
      results: movies,
      total_pages: data.total_pages,
      total_results: data.total_results,
      page: data.page,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch movies', details: err.message });
  }
};
