import Link from "next/link";
import { publishedPosts } from "@/lib/blog/store";
import "./blog.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Blog", alternates: { canonical: "/blog" } };

export default async function BlogIndex() {
  const posts = await publishedPosts().catch(() => []);
  return <main id="main-content" className="blog-article">
    <h1>Blog</h1>
    <div className="article-prose">
      {posts.map(post => <p key={post.slug}><Link href={"/blog/" + post.slug}>{post.title}</Link></p>)}
      {!posts.length && <p>No articles are available yet.</p>}
      <Link href="/newsletter">The Dreki Dispatch</Link>
    </div>
  </main>;
}
