import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  if (!post) return null;

  return (
    <article className="post-card">
      <h3>
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h3>
      <p>{post.content}</p>
      <small>By {post.author?.name || "Unknown"}</small>
    </article>
  );
}
