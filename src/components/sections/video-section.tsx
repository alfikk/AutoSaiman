import { Section } from "@/components/ui/section";
import { YouTubePlayer } from "@/components/ui/youtube-player";

type VideoSectionProps = {
  id?: string;
  className?: string;
  title: string;
  description?: string;
  youtubeId: string;
};

/** Блок видео из вёрстки: ролик о работе AutoSaiman, плеер грузится по клику. */
export function VideoSection({
  youtubeId,
  title,
  ...sectionProps
}: VideoSectionProps) {
  return (
    <Section title={title} align="center" {...sectionProps}>
      <div className="mx-auto max-w-4xl">
        <YouTubePlayer videoId={youtubeId} title={title} />
      </div>
    </Section>
  );
}
