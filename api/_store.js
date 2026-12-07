// Shared helper for the sign-up functions: talks to the Upstash Redis
// database over its REST API using plain fetch (no npm packages).
//
// Vercel sets these environment variables when the Upstash integration is
// added to the project (either naming scheme works):
//   KV_REST_API_URL / KV_REST_API_TOKEN
//   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN

function creds() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('Sign-up storage is not configured');
  return { url: url.replace(/\/$/, ''), token };
}

// Run several Redis commands in one request. Each command is an array,
// e.g. ['HSET', 'key', 'field', 'value']. Returns an array of results.
async function pipeline(commands) {
  const { url, token } = creds();
  const r = await fetch(url + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error('Storage request failed (' + r.status + ')');
  const out = await r.json();
  return out.map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}

module.exports = { pipeline };
