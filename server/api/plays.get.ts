import type { Play } from "#shared/types/plays";

// Every play still kept, only with the password
export default defineEventHandler(async (event): Promise<Play[]> => {
  await requirePlaysPassword(event);
  return loggedPlays().catch(() => {
    throw createError({ statusCode: 503, message: "Couldn't load the plays" });
  });
});
