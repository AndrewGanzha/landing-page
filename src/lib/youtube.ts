interface VideoEntry {
  url: string;
  title?: string;
  description?: string;
}

interface YouTubeVideo {
  title: string;
  description?: string;
  embedUrl: string;
  watchUrl: string;
}

export function getYouTubeVideo(entry: VideoEntry, index: number): YouTubeVideo {
  if (!URL.canParse(entry.url)) {
    throw new Error(`Invalid video URL in src/data/videos.json: ${entry.url}`);
  }

  const url = new URL(entry.url);
  const host = url.hostname.toLowerCase();
  const path = url.pathname.split("/").filter(Boolean);
  const isYouTube = ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(host);
  let videoId: string | null | undefined;

  if (host === "youtu.be") {
    videoId = path[0];
  } else if (isYouTube && url.pathname === "/watch") {
    videoId = url.searchParams.get("v");
  } else if (isYouTube && ["shorts", "embed", "live"].includes(path[0])) {
    videoId = path[1];
  }

  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    !videoId ||
    !/^[\w-]{11}$/.test(videoId)
  ) {
    throw new Error(`Expected a YouTube video link in src/data/videos.json: ${entry.url}`);
  }

  return {
    title: entry.title?.trim() || `Video ${String(index + 1).padStart(2, "0")}`,
    description: entry.description?.trim(),
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
  };
}
