'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Breadcrumb from '@/app/components/Breadcrumb';

export default function AlbumClient({ images, albumName }: any){
  const [selected, setSelected] = useState<any>(null);

  return (
    <main style={styles.container}>
      <Breadcrumb albumName={albumName} />
      <h1 style={styles.title}>📂 Álbum</h1>

      <div className="masonry-grid">
        {images.map((img: any) => (
          <motion.div
            key={img.id}
            whileHover={{ scale: 1.02 }}
            style={styles.card}
            onClick={() => setSelected(img)}
          >
            <img src={img.url} style={styles.image} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={styles.lightbox}
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={selected.url}
              style={styles.full}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

const styles: any = {
  container: {
    background: '#0b0b0b',
    minHeight: '100vh',
    padding: '20px 16px',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  title: {
    width: '100%',
    maxWidth: 1280,
    marginBottom: 20,
    fontSize: 24,
    fontWeight: 600,
  },

  grid: {
    columnCount: 5,
    columnGap: '12px',
    maxWidth: 1280,
    width: '100%',
  },

  card: {
    breakInside: 'avoid',
    marginBottom: '12px',
    borderRadius: 16,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: '0.2s',
  },

  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
    borderRadius: 16,
  },

  lightbox: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  full: {
    maxWidth: '90%',
    maxHeight: '90%',
    borderRadius: 16,
  },
};
