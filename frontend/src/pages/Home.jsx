import { useEffect, useState } from "react";
import api from "../api/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await api.get("/api/posts");
        setPosts(response.data);
      } catch (error) {
        console.error("Failed to load posts", error);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  return (
    <section>
      <h1>Welcome to DevBlog</h1>
      <p>Browse posts from the backend API.</p>
      {loading ? <p>Loading posts...</p> : posts.length === 0 ? <p>No posts yet.</p> : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.content}</p>
              <small>By {post.author?.name || "Unknown"}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
