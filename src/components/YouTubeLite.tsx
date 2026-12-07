"use client";

import { useState } from "react";
import Image from "next/image";

/** 썸네일만 먼저 보여주고, 누르면 그때 유튜브 플레이어를 불러온다 (플레이어 스크립트가 페이지를 무겁게 만들지 않도록). */
export default function YouTubeLite({ id, title, sizes }: { id: string; title: string; sizes: string }) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);

  return (
    <div className="relative w-full h-full bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${title} 재생`}
          className="group absolute inset-0 w-full h-full cursor-pointer"
        >
          <Image
            src={thumb}
            alt=""
            fill
            sizes={sizes}
            className="object-cover"
            // 고화질 썸네일이 없는 영상은 기본 썸네일로 대체
            onError={() => setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
          />
          <span className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-11 rounded-xl bg-black/70 group-hover:bg-[#ff0000] transition-colors">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white ml-0.5" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
