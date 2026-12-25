// Public music APIs ask apps to name themselves; nothing personal. Give up after 4s.
export const musicApi = $fetch.create({
  headers: { "User-Agent": "portfolio-now-playing/1.0" },
  timeout: 4000,
});

// Deezer's errors, like too many requests, come as a 200.
// As a 429 they're tried again, a second apart.
export const deezerApi = musicApi.create({
  baseURL: "https://api.deezer.com",
  retry: 2,
  retryDelay: 1000,
  onResponse(context) {
    if (context.response._data?.error)
      context.response = new Response(null, { status: 429 });
  },
});

// iTunes labels its JSON as JavaScript
export const itunesApi = musicApi.create({ parseResponse: JSON.parse });
