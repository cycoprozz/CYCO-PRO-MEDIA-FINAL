export async function onRequest(context) {
  const { request, env, next } = context;
  const user = env.PORTAL_USER || "";
  const pass = env.PORTAL_PASS || "";
  const auth = request.headers.get("Authorization") || "";
  let ok = false;
  if (pass && auth.startsWith("Basic ")) {
    try {
      const decoded = atob(auth.slice(6));
      const sep = decoded.indexOf(":");
      ok = decoded.slice(0, sep) === user && decoded.slice(sep + 1) === pass;
    } catch (e) { ok = false; }
  }
  if (!ok) {
    return new Response("This is a private client area. Please use the username and password provided by CyCo Pro Media.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="CyCo Pro Media Client Portal", charset="UTF-8"',
        "Content-Type": "text/plain; charset=utf-8"
      }
    });
  }
  return next();
}
