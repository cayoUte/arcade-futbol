import React, { useEffect, useState } from 'react';
import { getPost, Post } from '../api/posts';

// Tarea: H2-05 - Inicio, dificultad y nombre del equipo
export const Home = () => {

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPost() {
      try {
        const data = await getPost();
        setPost(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Error desconocido"
        );
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, []);
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <section className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-bold">
          Fútbol Arcade
        </h1>

        <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-xl font-semibold">
            Prueba de conexión API
          </h2>

          {loading && <p>Cargando información...</p>}

          {error && (
            <p className="text-red-400">
              Error: {error}
            </p>
          )}

          {post && (
            <article>
              <p className="mb-2 text-sm text-green-400">
                Conexión exitosa
              </p>

              <h3 className="mb-3 text-lg font-bold">
                {post.title}
              </h3>

              <p className="text-slate-300">
                {post.body}
              </p>

              <p className="mt-4 text-sm text-slate-500">
                ID: {post.id}
              </p>
            </article>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;
