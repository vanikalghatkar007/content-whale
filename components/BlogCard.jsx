// components/BlogCard.jsx
"use client";

import Image from "next/image";

/**
 * Post card: large left text + right image (fits screenshot)
 */
export default function BlogCard({ post }) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white shadow overflow-hidden md:flex">
      <div className="p-6 md:w-2/3">
        <div className="flex items-center gap-3 text-sm text-ink-mute">
          {post.tags?.slice(0, 2).map((t) => (
            <span key={t} className="bg-gray-100 px-2 py-1 rounded text-xs">
              {t}
            </span>
          ))}
        </div>

        <h3 className="mt-3 text-2xl font-semibold leading-tight">{post.title}</h3>
        <p className="mt-3 text-ink-light">{post.excerpt}</p>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={post.author?.avatar || "/avatar-1.png"}
              width={40}
              height={40}
              alt={post.author?.name || "Author"}
              className="rounded-full object-cover"
            />
            <div>
              <div className="text-sm font-medium">{post.author?.name}</div>
              <div className="text-xs text-ink-mute">{post.date}</div>
            </div>
          </div>

          <a
            href={`/blog/${post.slug || post.id}`}
            className="text-sm text-indigo-600 font-medium"
          >
            Read full → 
          </a>
        </div>
      </div>

      <div className="md:w-1/3 w-full h-56 bg-gray-50 flex items-center justify-center">
        <Image
          src={post.image || "/blog-1.jpg"}
          alt={post.title}
          width={600}
          height={400}
          className="object-contain w-full h-full"
        />
      </div>
    </article>
  );
}
