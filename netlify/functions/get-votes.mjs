import { getStore } from "@netlify/blobs";

// Returns the current vote tally: { s: <Life Sound>, m: <Life Media> }
export default async () => {
  try {
    const store = getStore("matchday");
    const tally = (await store.get("tally", { type: "json" })) || { s: 0, m: 0 };
    return Response.json({ s: tally.s | 0, m: tally.m | 0 });
  } catch (err) {
    return new Response("Could not read votes", { status: 500 });
  }
};
