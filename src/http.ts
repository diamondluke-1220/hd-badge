// The server's one error-response shape: { success: false, error }, plus
// `field` when the refusal is about one badge field the editor can open.
// Messages stay generic: no internal state, paths or stack traces.

import type { Context } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';

/**
 * Answers with { success: false, error: message } and the given HTTP status.
 * When `field` is given it is added as { field }, naming the badge field
 * (for example 'title') the refusal is about.
 */
export function fail(c: Context, status: ContentfulStatusCode, message: string, field?: string) {
  return c.json(field ? { success: false, error: message, field } : { success: false, error: message }, status);
}
