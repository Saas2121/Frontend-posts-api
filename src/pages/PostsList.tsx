import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Post } from "../types/post";
import { deletePost, getPosts } from "../api/postsApi";

export default function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const load = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error cargando posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const onDelete = async (id: string) => {
    setError("");
    try {
      await deletePost(id);
      await load(); // recargar para que se vea actualizado sin refrescar
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error borrando post");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Posts</h1>
        <Link to="/create">Crear Post</Link>
      </div>

      {error && (
        <p style={{ marginTop: 12, color: "crimson" }}>
          {error}
        </p>
      )}

      {loading ? (
        <p style={{ marginTop: 16 }}>Cargando...</p>
      ) : (
        <div style={{ display: "grid", gap: 16, marginTop: 20 }}>
          {posts.length === 0 ? (
            <p>No hay posts todavía.</p>
          ) : (
            posts.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #ddd",
                  padding: 12,
                  borderRadius: 8,
                }}
              >
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  style={{
                    width: "100%",
                    maxHeight: 260,
                    objectFit: "cover",
                    borderRadius: 6,
                  }}
                />
                <h3 style={{ margin: "12px 0 6px" }}>{p.title}</h3>
                <p style={{ margin: 0 }}>{p.description}</p>

                <button onClick={() => void onDelete(p.id)} style={{ marginTop: 12 }}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}