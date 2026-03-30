import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Medvance
        </h1>
        <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400">
          最新情報をお届けします。
        </p>

        <section className="mt-16">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            最新記事
          </h2>
          <div className="mt-6 space-y-6">
            {posts.map((post) => (
              <article key={post.slug} className="border-b border-zinc-100 dark:border-zinc-800 pb-6">
                <time className="text-sm text-zinc-400">{post.date}</time>
                <h3 className="mt-1 text-lg font-medium text-zinc-900 dark:text-zinc-50">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    {post.title}
                  </Link>
                </h3>
                {post.description && (
                  <p className="mt-1 text-zinc-500 dark:text-zinc-400 text-sm">
                    {post.description}
                  </p>
                )}
              </article>
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-8 inline-block text-sm font-medium text-zinc-900 dark:text-zinc-50 hover:underline"
          >
            すべての記事を見る →
          </Link>
        </section>
      </div>
    </div>
  );
}
