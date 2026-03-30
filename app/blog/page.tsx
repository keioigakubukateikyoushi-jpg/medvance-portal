import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "ブログ | Medvance",
  description: "Medvanceの最新情報をお届けします。",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          ← ホームに戻る
        </Link>
        <h1 className="mt-8 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          ブログ
        </h1>
        <div className="mt-12 space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-zinc-100 dark:border-zinc-800 pb-8">
              <time className="text-sm text-zinc-400">{post.date}</time>
              <h2 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  {post.title}
                </Link>
              </h2>
              {post.description && (
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                  {post.description}
                </p>
              )}
              <Link
                href={`/blog/${post.slug}`}
                className="mt-3 inline-block text-sm font-medium text-zinc-900 dark:text-zinc-50 hover:underline"
              >
                続きを読む →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
