// Asks for the password before the play log opens
export default defineEventHandler(async (event) => {
  const path = getRequestURL(event).pathname.toLowerCase();
  if (/^\/plays(\/|$)/.test(path)) await requirePlaysPassword(event);
});
