const videoIdPattern = /^[\w-]{11}$/;
const pathsWithVideoId = new Set(["shorts", "embed", "live", "v"]);
const youTubeHosts = new Set([
  "youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
]);

function parseUrl(text: string): URL | null {
  const withProtocol = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  return URL.parse(withProtocol);
}

export function videoIdFromUrl(text: string): string | null {
  const url = parseUrl(text.trim());
  if (!url) return null;
  const host = url.hostname.replace(/^(www|m)\./, "");
  const [first = "", second = ""] = url.pathname.split("/").filter(Boolean);
  let id: string | null = null;
  if (host === "youtu.be") id = first;
  else if (youTubeHosts.has(host)) {
    id = pathsWithVideoId.has(first) ? second : url.searchParams.get("v");
  }
  return id !== null && videoIdPattern.test(id) ? id : null;
}

export function watchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
