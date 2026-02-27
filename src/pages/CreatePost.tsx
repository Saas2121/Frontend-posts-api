import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPost } from "../api/postsApi";

export default function CreatePost() {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!imageUrl || !title || !description) {
      setError("Completa imageUrl, title y description.");
      return;
    }

    try {
      await createPost({ imageUrl, title, description });
      navigate("/"); // vuelve a listar
    } catch (e2) {
      setError(e2 instanceof Error ? e2.message : "Error creando post");
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Crear Post</h1>
        <Link to="/">Volver</Link>
      </div>

      {error && (
        <p style={{ marginTop: 12, color: "crimson" }}>
          {error}
        </p>
      )}

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10, marginTop: 16 }}>
        <input
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />

        <button type="submit">Crear</button>
      </form>
    </div>
  );
}