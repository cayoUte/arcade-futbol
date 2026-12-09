
const API_URL = import.meta.env.VITE_API_URL;

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export async function getPost(): Promise<Post> {
  const response = await fetch(`${API_URL}/posts/1`);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return response.json() as Promise<Post>;
}
