// Anything else Pano asks for, like stats and loved songs
export default definePanoHandler(() => {
  throw createError({ statusCode: 404, message: "Only on ListenBrainz" });
});
