// Parse an admin-pasted product video link.
// Supported: YouTube (watch / shorts / youtu.be / embed), Instagram (reel / p / tv),
// and direct video files (mp4 / webm / mov). Returns null for anything else,
// so the product page can fall back to the product image.
export function parseProductVideo(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const url = rawUrl.trim();
  if (!url) return null;

  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(parsed.protocol)) return null;

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
  const path = parsed.pathname;

  // Direct video file
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
    return { type: "file", src: url };
  }

  // YouTube
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    let id = parsed.searchParams.get("v");
    if (!id) {
      const m = path.match(/^\/(shorts|embed|live)\/([\w-]{6,})/);
      if (m) id = m[2];
    }
    if (id && /^[\w-]{6,}$/.test(id)) {
      return {
        type: "youtube",
        id,
        embedUrl:
          `https://www.youtube-nocookie.com/embed/${id}` +
          `?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&modestbranding=1`,
      };
    }
    return null;
  }
  if (host === "youtu.be") {
    const id = path.replace(/^\//, "").split("/")[0];
    if (id && /^[\w-]{6,}$/.test(id)) {
      return {
        type: "youtube",
        id,
        embedUrl:
          `https://www.youtube-nocookie.com/embed/${id}` +
          `?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&modestbranding=1`,
      };
    }
    return null;
  }

  // Instagram reel / post / tv
  if (host === "instagram.com") {
    const m = path.match(/^\/(reel|reels|p|tv)\/([\w-]+)/);
    if (m) {
      const kind = m[1] === "reels" ? "reel" : m[1];
      return {
        type: "instagram",
        id: m[2],
        embedUrl: `https://www.instagram.com/${kind}/${m[2]}/embed/`,
      };
    }
    return null;
  }

  return null;
}
