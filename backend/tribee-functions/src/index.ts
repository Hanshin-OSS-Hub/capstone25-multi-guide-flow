import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { CONFIG } from "./config";

admin.initializeApp();
const db = admin.firestore();

export const ssrShare = functions.https.onRequest(async (req, res) => {
  try {
    const planId = (req.path.split("/").pop() || "").trim();
    if (!planId) {
      res.status(400).send("Bad request");
      return;
    }

    const snap = await db.collection("plans").doc(planId).get();
    const data = snap.data() || {};
    const title = (data.title || "Tribee 여행 일정") as string;
    const desc = (data.summary || "여행 일정 공유") as string;
    const image = (data.ogImageUrl || CONFIG.DEFAULT_OG) as string;
    const url = `${CONFIG.SITE_ORIGIN}/share/${planId}`;

    const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${escapeHtml(title)}</title>
<meta property="og:type" content="website"/>
<meta property="og:title" content="${escapeHtml(title)}"/>
<meta property="og:description" content="${escapeHtml(desc)}"/>
<meta property="og:image" content="${image}"/>
<meta property="og:url" content="${url}"/>
<meta name="twitter:card" content="summary_large_image"/>
<script>
  if (!/bot|crawl|spider|slurp|facebook|twitter|embed/i.test(navigator.userAgent)) {
    location.replace("${url}#client");
  }
</script>
</head>
<body>Share preview</body>
</html>`;
    res.set("Cache-Control", "public, max-age=300, s-maxage=600");
    res.status(200).send(html);
  } catch (e) {
    console.error(e);
    res.status(500).send("error");
  }
});

function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (ch) =>
      ((
        {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        } as any
      )[ch])
  );
}
