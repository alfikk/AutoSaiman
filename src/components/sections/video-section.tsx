import { Section } from "@/components/ui/section";
import { YouTubePlayer } from "@/components/ui/youtube-player";

type VideoSectionProps = {
  id?: string;
  className?: string;
  title: string;
  description?: string;
  youtubeId: string;
};

/**
 * Блок видео по вёрстке: заголовок и подзаголовок слева, плеер 16:9
 * на всю ширину контейнера. Сам плеер грузится по клику.
 */
export function VideoSection({
  youtubeId,
  title,
  ...sectionProps
}: VideoSectionProps) {
  return (
    <Section title={title} {...sectionProps}>
      <YouTubePlayer videoId={youtubeId} title={title} />
    </Section>
  );
}
