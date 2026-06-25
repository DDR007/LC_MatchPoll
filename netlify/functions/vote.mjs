import { getStore } from "@netlify/blobs";

// Records a single vote for "s" (Life Sound) or "m" (Life Media)
// and returns the updated tally. A tiny retry loop reduces the chance
// of two near-simultaneous votes overwriting each other.
export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let team;
  try {
    team = (await req.json()).team;
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  if (team !== "s" && team !== "m") {
    return new Response("Invalid team", { status: 400 });
  }

  const store = getStore("matchday");

  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await store.getWithMetadata("tally", { type: "json" });
    const current = (res && res.data) || { s: 0, m: 0 };
    const next = { s: current.s | 0, m: current.m | 0 };
    next[team] += 1;

    try {
      // Only write if the stored value hasn't changed since we read it.
      const opts = res && res.etag ? { onlyIfMatch: res.etag } : { onlyIfNew: true };
      const result = await store.setJSON("tally", next, opts);
      if (!result || result.modified !== false) {
        return Response.json(next);
      }
      // Someone else wrote first — loop and try again.
    } catch {
      // Conditional write unsupported or failed — fall back below.
      break;
    }
  }

  // Best-effort fallback (no conditional write).
  const current = (await store.get("tally", { type: "json" })) || { s: 0, m: 0 };
  const next = { s: current.s | 0, m: current.m | 0 };
  next[team] += 1;
  await store.setJSON("tally", next);
  return Response.json(next);
};
