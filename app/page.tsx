import Link from 'next/link';
import { getAlbums } from '@/lib/googleDrive';

export default async function Home() {
  const albums = await getAlbums();

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>📸 Galeria</h1>

      <div style={styles.grid}>
        {albums.map((album: any) => (
          <Link key={album.id} href={`/album/${album.id}`}>
            <div style={styles.card}>
              <img
                src={`https://drive.google.com/thumbnail?id=${album.cover.id}&sz=w1000`}
                style={styles.image}
              />

              <div style={styles.overlay}>
                <h2 style={styles.text}>{album.title}</h2>
                <p style={styles.sub}>{album.count} fotos</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

const styles: any = {
  container: {
    background: '#0b0b0b',
    minHeight: '100vh',
    padding: 30,
    color: 'white',
  },

  title: {
    fontSize: 30,
    marginBottom: 20,
    fontWeight: 600,
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 18,
  },

  card: {
    position: 'relative',
    borderRadius: 18,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: '0.25s',
  },

  image: {
    width: '100%',
    height: 180,
    objectFit: 'cover',
    display: 'block',
    transition: '0.3s',
  },

  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    background: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
  },

  text: {
    fontSize: 16,
    margin: 0,
  },

  sub: {
    fontSize: 12,
    opacity: 0.8,
    marginTop: 4,
  },
};
