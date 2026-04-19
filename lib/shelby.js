const BASE_URL = "https://api.shelbynet.shelby.xyz/v1";

export async function getBlob(blobName) {
  const res = await fetch(`${BASE_URL}/blobs/${blobName}`);
  return res.json();
}