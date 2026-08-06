import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPost } from "../api/api";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await getPost(id);
        setPost(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <small>By {post.author?.name || "Unknown"}</small>
    </article>
  );
}
