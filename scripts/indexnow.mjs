// Tells Bing and the other IndexNow engines which pages changed. Google does not use it.
// Run after a deploy is live: node scripts/indexnow.mjs /guides /guides/some-slug
const host = "hammadahmad.dev";
// Public by design: the same key is served at /<key>.txt to prove ownership.
const key = "bfdfb8947a5206d65172c7d43f4f0b91";

const urlList = process.argv.slice(2).map((path) => {
  const url = new URL(path, `https://${host}`);
  if (url.host !== host) throw new Error(`Not a ${host} page: ${path}`);
  return url.href;
});
if (urlList.length === 0) throw new Error("Pass at least one page path.");

for (const url of [`https://${host}/${key}.txt`, ...urlList]) {
  const { status } = await fetch(url, { method: "HEAD", redirect: "manual" });
  if (status !== 200) throw new Error(`${url} returned ${status}`);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, urlList }),
});
console.log(response.status, response.statusText, urlList);
if (!response.ok) process.exit(1);
