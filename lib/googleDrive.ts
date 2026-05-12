const API_KEY = process.env.GOOGLE_API_KEY;
const FOLDER_ID = process.env.GOOGLE_FOLDER_ID;

async function fetchDrive(query: string) {
  const params = new URLSearchParams({
    q: query,
    key: API_KEY!,
    fields: 'files(id,name,mimeType)',
    pageSize: '1000',
  });

  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`
  );

  const data = await res.json();

  return data.files || [];
}

export async function getAlbums() {
  const folders = await fetchDrive(
    `'${FOLDER_ID}' in parents and mimeType='application/vnd.google-apps.folder'`
  );

  const albums = [];

  for (const folder of folders) {
    const images = await fetchDrive(
      `'${folder.id}' in parents and mimeType contains 'image/'`
    );

    if (!images.length) continue;

    const cover = images[0]; // ✔ simples e seguro

    albums.push({
      id: folder.id,
      title: folder.name,
      cover: {
        id: cover.id,
      },
      count: images.length,
    });
  }

  return albums;
}

export async function getAlbumImages(albumId: string) {
  const images = await fetchDrive(
    `'${albumId}' in parents and mimeType contains 'image/'`
  );

  return images.map((img: any) => ({
    id: img.id,
    url: `https://drive.google.com/thumbnail?id=${img.id}&sz=w1000`,
  }));
}
