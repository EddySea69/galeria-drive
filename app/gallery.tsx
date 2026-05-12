"use client"

import { useState } from "react"

export default function Gallery({ albums }: any) {
  const [selectedImage, setSelectedImage] = useState<any>(null)

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      
      {albums.map((album: any) => (
        <div key={album.title}>
          
          {/* Título do álbum */}
          <h2 style={{ color: "white", marginBottom: 10 }}>
            📂 {album.title}
          </h2>

          {/* Masonry grid */}
          <div
            style={{
              columnCount: 3,
              columnGap: "12px",
            }}
          >
            {album.images.map((img: any) => (
              <img
                key={img.id}
                src={img.url}
                onClick={() => setSelectedImage(img)}
                style={{
                  width: "100%",
                  marginBottom: "12px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  breakInside: "avoid",
                }}
              />
            ))}
          </div>
        </div>
      ))}

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.9)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <img
            src={selectedImage.url}
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "12px",
            }}
          />
        </div>
      )}
    </div>
  )
}