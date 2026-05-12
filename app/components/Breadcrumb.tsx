"use client";

import { useRouter } from "next/navigation";

export default function Breadcrumb({ albumName }: { albumName?: string }) {
  const router = useRouter();

  return (
    <div style={styles.container}>
      <span style={styles.link} onClick={() => router.push("/")}>
        🏠 Home
      </span>

      <span style={styles.separator}>›</span>

      <span style={styles.current}>{albumName || "Álbum"}</span>
    </div>
  );
}

const styles: any = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
    color: "#bbb",
    marginBottom: 16,
  },

  link: {
    cursor: "pointer",
    color: "#fff",
    opacity: 0.8,
  },

  separator: {
    opacity: 0.4,
  },

  current: {
    color: "#fff",
    fontWeight: 500,
  },
};