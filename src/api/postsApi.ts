import type { CreatePostDTO, Post } from "../types/post";

const API_URL = import.meta.env.VITE_API_URL as string;

async function handleJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`);
  return handleJson<Post[]>(res);
}

export async function createPost(dto: CreatePostDTO): Promise<Post> {
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });
  return handleJson<Post>(res);
}

export async function deletePost(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/posts/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Delete failed: ${res.status}`);
  }
}