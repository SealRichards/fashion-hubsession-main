"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StorefrontLayout } from "@/layouts/StorefrontLayout";
import { OCHAKA_IMAGES } from "@/constants/editorial";
import { useBlogBySlug } from "@/hooks";
import { formatDate } from "@/utils/formatters";

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const { data: post, isLoading, isError } = useBlogBySlug(params.slug);

  return (
    <StorefrontLayout>
      <div className="w-full px-3 pt-10 pb-16 sm:px-6 lg:px-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full bg-[#EFECE6] px-4 py-2 text-xs font-medium text-brand-black hover:bg-[#E5E0D7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Journal
        </Link>

        {isLoading ? (
          <div className="mt-8 h-96 animate-pulse rounded-3xl bg-white/70" />
        ) : isError || !post ? (
          <div className="mt-8 rounded-3xl bg-white p-12 text-center">
            <h1 className="font-serif text-2xl font-bold">Article not found</h1>
            <p className="mt-2 text-sm text-brand-taupe">
              This editorial article may have been moved or unpublished.
            </p>
          </div>
        ) : (
          <article className="mx-auto mt-8 max-w-4xl space-y-8">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-[#EFECE6] px-3.5 py-1 text-xs font-medium text-brand-black">
                {post.category}
              </span>
              <h1 className="font-serif text-4xl font-bold leading-tight text-brand-black sm:text-5xl">
                {post.title}
              </h1>
              <p className="text-base text-brand-black/65">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-brand-taupe">
                <span className="font-medium text-brand-black">{post.authorName}</span>
                <span>·</span>
                <span>{post.authorRole}</span>
                <span>·</span>
                <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] bg-brand-black">
              <img
                src={post.coverImage || OCHAKA_IMAGES.editorial.press}
                alt={post.title}
                className="h-[440px] w-full object-cover"
              />
            </div>

            <div className="rounded-[2rem] border border-brand-black/10 bg-white p-8 sm:p-12 text-base leading-relaxed text-brand-black/85 whitespace-pre-line">
              {post.content}
            </div>
          </article>
        )}
      </div>
    </StorefrontLayout>
  );
}

