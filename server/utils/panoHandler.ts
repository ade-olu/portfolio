import type { EventHandlerRequest, H3Event } from "h3";

// Checks the token, and sends errors the way ListenBrainz does; Pano can't read Nitro's
export function definePanoHandler(
  answer: (event: H3Event<EventHandlerRequest>) => unknown,
) {
  return defineEventHandler(async (event) => {
    try {
      await requirePanoToken(event);
      return await answer(event);
    } catch (error) {
      const { statusCode, message } = createError(error as Error);
      setResponseStatus(event, statusCode);
      return { code: statusCode, error: message };
    }
  });
}
