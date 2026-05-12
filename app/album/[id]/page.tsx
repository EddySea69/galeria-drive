import { getAlbumImages, getAlbums } from '@/lib/googleDrive';
import AlbumClient from './AlbumClient';

export default async function Page({ params }: any) {
  const images = await getAlbumImages(params.id);
  const albums = await getAlbums();

  const album = albums.find((a: any) => a.id === params.id);

  return <AlbumClient images={images} albumName={album?.title || 'Álbum'} />;
}
