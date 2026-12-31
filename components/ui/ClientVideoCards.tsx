"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { ScrubViewer } from "@/components/ui/ScrubViewer";
import type { ClientStory } from "@/lib/clients";

interface Props {
  stories: ClientStory[];
  className: string;
  /** Extra classes per card, by position, for uneven layouts. */
  itemClassNames?: string[];
}

export function ClientVideoCards({ stories, className, itemClassNames = [] }: Props) {
  const [active, setActive] = useState<{ story: ClientStory; origin: DOMRect } | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <div className={className}>
        {stories.map((story, i) => (
          <figure key={story.id} className={itemClassNames[i]}>
            <button
              type="button"
              onClick={(e) => setActive({ story, origin: e.currentTarget.getBoundingClientRect() })}
              aria-label={`Play video: ${story.name}`}
              className="group relative block aspect-video w-full overflow-hidden border border-white/10 bg-neutral-900 transition-colors duration-300 hover:border-amber-400/40 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <Image
                src={story.poster}
                alt=""
                fill
                sizes="(min-width: 768px) 360px, 92vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors duration-300 group-hover:bg-black/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 backdrop-blur-xs transition-transform duration-300 ease-out group-hover:scale-110">
                  <Play className="h-4 w-4 translate-x-px fill-white text-white" aria-hidden="true" />
                </span>
              </span>
            </button>
            <figcaption className="mt-2 text-left">
              <p className="text-xs font-light text-white sm:text-sm">{story.name}</p>
              <p className="mt-1 text-[10px] font-light text-neutral-400 sm:text-xs">{story.detail}</p>
              <p className="mt-1 hidden text-xs font-light text-neutral-300 md:block">{story.summary}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      {active && <ScrubViewer story={active.story} origin={active.origin} onClose={close} />}
    </>
  );
}
