// Boots the real src/server.ts, for tests of the live stream path and the
// full startup, which only the running server has.
//
// Run as a child process with its working directory set to a temp folder that
// holds a `public` symlink; server.ts creates ./data there. Each request's
// socket peer is taken from the `x-test-peer` header (default 127.0.0.1), so a
// test can play a trusted proxy or an untrusted direct client. Prints
// `READY <port>` on stdout once listening.
//
// Listens on PORT when it is set, otherwise on any free port. The badge
// renderer loads the editor from localhost:PORT, so a test that creates
// badges must set PORT.

const serverModule = await import(`${process.env.HDBADGE_REPO}/src/server.ts`);
const appHandler = serverModule.default;

const listener = Bun.serve({
  port: Number(process.env.PORT) || 0,
  idleTimeout: 30,
  maxRequestBodySize: 64 * 1024 * 1024,
  fetch(req) {
    const peer = req.headers.get('x-test-peer') || '127.0.0.1';
    const fakeServer = { requestIP: () => ({ address: peer, family: 'IPv4', port: 40000 }) };
    return appHandler.fetch(req, fakeServer);
  },
});

console.log(`READY ${listener.port}`);
