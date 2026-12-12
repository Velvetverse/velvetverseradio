export async function onRequestGet() {
  const url = "https://podcasts.velvetverseradio.com/entrevistas/Entrevista%20-%20Catia%20Azevedo.mp3";
  const upstream = await fetch(url);
  if (!upstream.ok) return new Response("Ficheiro indisponível.", {status: 502});
  const headers = new Headers({"Content-Type":"audio/mpeg","Content-Disposition":"attachment; filename=\"Entrevista - Catia Azevedo.mp3\"","Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"});
  const length = upstream.headers.get("Content-Length");
  if (length) headers.set("Content-Length",length);
  return new Response(upstream.body,{headers});
}