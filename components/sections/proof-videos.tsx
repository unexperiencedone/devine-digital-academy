import { Heading, Lede, Section } from "../ui";
import { VideoFacade } from "../video-facade";
import { VIDEOS } from "@/lib/content";

export function ProofVideos() {
  const { overview, stories } = VIDEOS;
  return (
    <Section>
      <Heading>Watch the overview, then hear from students</Heading>
      <Lede className="mt-4">Real people who finished the course, talking about what they do now.</Lede>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-[2.1fr_1fr_1fr] lg:gap-5">
        <article className="col-span-2 lg:col-span-1">
          <VideoFacade id={overview.id} title={overview.title} sizes="(max-width: 1024px) 100vw, 600px" />
          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{overview.title}</h3>
          <p className="mt-1 text-[15px] text-ink-2">{overview.desc}</p>
        </article>

        {stories.map((story) => (
          <article key={story.id}>
            <VideoFacade
              id={story.id}
              title={`${story.name}'s student story`}
              shape="short"
              sizes="(max-width: 1024px) 50vw, 260px"
            />
            <h3 className="mt-4 font-semibold">{story.name}</h3>
            <p className="mt-1 text-sm text-ink-2">{story.desc}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
