"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Instagram, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { InstagramPost } from "@/lib/cms-types";

const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/rossovivopizza/";

function PostMedia({ post }: { post: InstagramPost }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(containerRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !reduceMotion) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  }, [isInView, reduceMotion]);

  return (
    <div ref={containerRef} className="relative aspect-[4/5]">
      <img
        src={post.imageUrl}
        alt={post.caption}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {post.videoUrl ? (
        <video
          ref={videoRef}
          src={post.videoUrl}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}
      {post.isVideo && !isPlaying ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
            <Play className="h-6 w-6 fill-white text-white" />
          </div>
        </div>
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-transparent" />
      <div className="absolute bottom-3 left-3 right-3 text-cream sm:bottom-4 sm:left-4 sm:right-4">
        <p className="line-clamp-2 font-display text-sm sm:text-lg">{post.caption}</p>
      </div>
    </div>
  );
}

type SocialProofProps = {
  instagramUrl?: string;
  instagramHandle?: string;
  posts?: InstagramPost[];
};

export function SocialProof({
  instagramUrl = DEFAULT_INSTAGRAM_URL,
  instagramHandle = "@rossovivo",
  posts = [],
}: SocialProofProps) {
  return (
    <section className="section-padding bg-cream paper-texture">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 text-charcoal">
            <Instagram className="h-7 w-7 text-primary" />
            <span className="font-display text-2xl">{instagramHandle}</span>
          </div>
        </motion.div>

        {posts.length > 0 ? (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
            {posts.map((post, index) => (
              <motion.a
                key={post.id}
                href={post.link || instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open on Instagram: ${post.caption || `post ${index + 1}`}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="block overflow-hidden rounded-2xl bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1"
              >
                <PostMedia post={post} />
              </motion.a>
            ))}
          </div>
        ) : null}

        <div className="mt-10 flex justify-center">
          <Button asChild variant="cta" size="lg" className="gap-2">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Rossovivo on Instagram"
            >
              <Instagram className="h-5 w-5" />
              Follow us on Instagram
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
