import { PlayCircle } from "lucide-react";
import { isTodo } from "@/lib/utils";

/** YouTube player (privacy-enhanced domain). Shows a placeholder until the video ID is set. */
export function VideoEmbed({ youtubeId, title }: { youtubeId: string; title: string }) {
  if (isTodo(youtubeId)) {
    return (
      <div className="bp-grid relative flex aspect-video w-full items-center justify-center border border-line bg-surface">
        <div className="text-center">
          <PlayCircle className="mx-auto h-12 w-12 text-accent-ink" aria-hidden="true" />
          <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Video slot — hosting to be chosen</p>
        </div>
      </div>
    );
  }
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-ink">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
