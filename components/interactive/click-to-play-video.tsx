"use client";

import type { DemoVideo } from "@/data/assistant-demo";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Props = { video: DemoVideo; label: string; playLabel: string };

/**
 * Safari sesli videoyu ancak tıklama sırasında çağrılan play() ile başlatır; autoPlay yeterli olmaz.
 * Tarayıcı yine de engellerse video duraklamış kalır, ziyaretçi denetimlerden başlatır.
 */
function startPlayback(video: HTMLVideoElement | null) {
  if (!video) return;
  video.focus();
  video.play().catch(() => undefined);
}

/** Önce yalnız kapak yüklenir; video dosyası ziyaretçi oynat düğmesine basınca istenir ve sesli başlar. */
export function ClickToPlayVideo({ video, label, playLabel }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const { file, poster, width, height } = video;

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-border bg-black shadow-2xl shadow-accent/10"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {isPlaying ? (
        <video
          ref={startPlayback}
          className="h-full w-full"
          src={`/api/videos/${file}`}
          poster={poster}
          aria-label={label}
          controls
          playsInline
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`${playLabel}: ${label}`}
          className="group absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
        >
          <Image src={poster} alt="" fill sizes="(min-width: 640px) 340px, 80vw" className="object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/0">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-[var(--color-on-accent)] shadow-xl shadow-black/50 transition group-hover:scale-105">
              <Play className="ml-1 h-8 w-8 fill-current" aria-hidden />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
