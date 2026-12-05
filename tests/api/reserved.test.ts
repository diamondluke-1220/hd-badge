// The band's departments, titles and access levels: the list the editor reads
// from GET /api/reserved is the list the badge routes refuse, and a refusal
// names the field so the editor can open it.

import { describe, it, expect, beforeAll, afterAll } from 'bun:test';
import { createTestApp, cleanup, publicRequest, validBadgePayload, extractTokenCookie } from '../helpers/setup';

let ctx: ReturnType<typeof createTestApp>;
let address = 0;
/** A fresh client address per create, so these tests never meet the rate limit. */
const nextClient = () => ({ 'X-Forwarded-For': `10.40.0.${++address}` });

interface ReservedValues {
  departments: string[];
  titles: string[];
  accessLevels: string[];
}

async function readReserved(): Promise<ReservedValues> {
  const res = await publicRequest(ctx.app, 'GET', '/api/reserved');
  expect(res.status).toBe(200);
  return res.json();
}

describe('GET /api/reserved', () => {
  beforeAll(() => { ctx = createTestApp(); });
  afterAll(() => cleanup(ctx));

  it('lists the band departments, titles and access levels without auth', async () => {
    const reserved = await readReserved();
    expect(reserved.titles).toContain('CHIEF ESCALATION OFFICER');
    expect(reserved.departments).toContain('TICKET ESCALATION BUREAU');
    expect(reserved.accessLevels).toEqual(['ALL ACCESS']);
  });

  it('every listed title is refused on create, with field "title"', async () => {
    const { titles } = await readReserved();
    expect(titles.length).toBeGreaterThan(0);
    for (const title of titles) {
      // Mixed case on the way in: the check is case-blind.
      const mixed = title.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
      const res = await publicRequest(ctx.app, 'POST', '/api/badge', validBadgePayload({ title: mixed }), nextClient());
      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body).toEqual({ success: false, error: 'That title is reserved for executive staff.', field: 'title' });
    }
  });

  it('every listed department is refused on create, with field "department"', async () => {
    const { departments } = await readReserved();
    for (const department of departments) {
      const res = await publicRequest(ctx.app, 'POST', '/api/badge', validBadgePayload({ department }), nextClient());
      expect(res.status).toBe(400);
      expect((await res.json()).field).toBe('department');
    }
  });

  it('a listed access level is refused on create, with field "access"', async () => {
    const { accessLevels } = await readReserved();
    for (const accessLevel of accessLevels) {
      const res = await publicRequest(ctx.app, 'POST', '/api/badge', validBadgePayload({ accessLevel, accessCss: 'all-access' }), nextClient());
      expect(res.status).toBe(400);
      expect((await res.json()).field).toBe('access');
    }
  });

  it('a reserved title is refused on edit too, with field "title"', async () => {
    const created = await publicRequest(ctx.app, 'POST', '/api/badge', validBadgePayload(), nextClient());
    expect(created.status).toBe(200);
    const { employeeId } = await created.json();
    const token = extractTokenCookie(created);
    expect(token).not.toBeNull();

    const { titles } = await readReserved();
    const res = await publicRequest(ctx.app, 'PUT', `/api/badge/${employeeId}`,
      validBadgePayload({ title: titles[0] }), { ...nextClient(), Cookie: `hd_token=${token}` });
    expect(res.status).toBe(400);
    expect((await res.json()).field).toBe('title');
  });

  it('a title that only contains a reserved one is accepted', async () => {
    const res = await publicRequest(ctx.app, 'POST', '/api/badge',
      validBadgePayload({ title: 'Assistant Chief Escalation Officer' }), nextClient());
    expect(res.status).toBe(200);
  });
});
