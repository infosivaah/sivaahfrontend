import { useState } from "react";
import { parseProductVideo } from "../lib/productVideo";

// Autoplaying, muted, looping inline product video.
// Admin only pastes a link (YouTube / Instagram / direct mp4) in videoUrl.
// If the link is missing/invalid, or a direct file fails to load,
// `fallback` (the product image) is rendered instead.
export default function ProductVideo({ videoUrl, title, poster, fallback }) {
  const [failed, setFailed] = useState(false);
  const video = parseProductVideo(videoUrl);

  if (!video || failed) return fallback || null;

  const style = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    border: 0,
    background: "#000",
  };

  if (video.type === "file") {
    return (
      <video
        src={video.src}
        poster={poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={title ? `${title} video` : "Product video"}
        style={style}
        onError={() => setFailed(true)}
      />
    );
  }

  // YouTube autoplays muted via embed params. Instagram embeds do not
  // reliably autoplay; the reel shows with its own play control.
  return (
    <iframe
      src={video.embedUrl}
      title={title ? `${title} video` : "Product video"}
      style={style}
      loading="lazy"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
