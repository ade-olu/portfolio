// Public music APIs ask apps to name themselves; nothing personal. Give up after 4s.
export const musicApi = $fetch.create({
  headers: { "User-Agent": "portfolio-now-playing/1.0" },
  timeout: 4000,
});

// iTunes labels its JSON as JavaScript
export const itunesApi = musicApi.create({ parseResponse: JSON.parse });
