import { Hero } from "@/components/public/Hero";
import { AnnouncementBar } from "@/components/public/AnnouncementBar";
import { SectionTitle } from "@/components/public/SectionTitle";
import { Counter } from "@/components/public/Counter";
import { AchievementCard } from "@/components/public/AchievementCard";
import { DevelopmentWorksSection } from "@/components/public/DevelopmentWorksSection";
import { CommunityEventsSection } from "@/components/public/CommunityEventsSection";
import { CovidSection } from "@/components/public/CovidSection";
import { SportsComplexSection } from "@/components/public/SportsComplexSection";
import { VisionSection } from "@/components/public/VisionSection";
import { Timeline } from "@/components/public/Timeline";
import { NewsCard } from "@/components/public/NewsCard";
import { VideoCard } from "@/components/public/VideoCard";
import { GalleryGrid } from "@/components/public/GalleryGrid";
import { QuoteGrid } from "@/components/public/QuoteGrid";
import { TestimonialCarousel } from "@/components/public/TestimonialCarousel";
import { readData } from "@/lib/data-server";
import type {
  HeroData, Statistic, Achievement, TimelineItem, NewsArticle,
  VideoItem, Testimonial, Quote, JourneyData, GalleryCategory, GalleryAlbum,
  DevelopmentWork, EventItem, CovidData, SportsComplexData, VisionData, Announcement,
} from "@/types";

interface GalleryData {
  categories: GalleryCategory[];
  albums: GalleryAlbum[];
}

export default async function HomePage() {
  const [
    hero, statistics, achievements, timeline, news, videos, gallery,
    testimonials, quotes, journey, developmentWorks, events, covid,
    sportsComplex, vision, announcements,
  ] = await Promise.all([
    readData<HeroData>("hero"),
    readData<Statistic[]>("statistics"),
    readData<Achievement[]>("achievements"),
    readData<TimelineItem[]>("timeline"),
    readData<NewsArticle[]>("news"),
    readData<VideoItem[]>("videos"),
    readData<GalleryData>("gallery"),
    readData<Testimonial[]>("testimonials"),
    readData<Quote[]>("quotes"),
    readData<JourneyData>("journey"),
    readData<DevelopmentWork[]>("development-works"),
    readData<EventItem[]>("events"),
    readData<CovidData>("covid"),
    readData<SportsComplexData>("sports-complex"),
    readData<VisionData>("vision"),
    readData<Announcement[]>("announcements"),
  ]);

  const publishedNews = news.filter((n) => n.published).slice(0, 6);
  const featuredVideos = videos.filter((v) => v.featured).slice(0, 3);
  const featuredAchievements = achievements.filter((a) => a.featured);
  const featuredAlbums = gallery.albums.filter((a) => a.featured).slice(0, 6);

  return (
    <>
      <Hero data={hero} />
      <AnnouncementBar announcements={announcements} />

      <section className="py-5 bg-primary">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 text-white text-sm font-medium tracking-wide">
          {["Serve", "Develop", "Engage"].map((action) => (
            <span key={action} className="flex items-center gap-2 uppercase">
              <span className="w-2 h-2 rounded-full bg-white" />
              {action}
            </span>
          ))}
        </div>
      </section>

      <QuoteGrid quotes={quotes} />

      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4">
          <SectionTitle title={journey.title} subtitle={journey.subtitle} href="/journey" />
          <p className="text-muted-foreground max-w-3xl mx-auto text-center mt-8 leading-relaxed text-lg">
            {journey.content}
          </p>
        </div>
      </section>

      <section className="py-24 md:py-28 bg-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-primary uppercase tracking-wide">Public Service Impact</h2>
          <p className="text-white/60 mb-14 max-w-xl mx-auto">Dedicated to Ward No. 131, Ghatkopar</p>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
            {statistics.map((stat) => (
              <Counter key={stat.id} stat={stat} variant="dark" />
            ))}
          </div>
        </div>
      </section>

      <DevelopmentWorksSection works={developmentWorks} />
      <CommunityEventsSection events={events} />
      <CovidSection data={covid} />
      <SportsComplexSection data={sportsComplex} />
      <VisionSection data={vision} />

      <section className="py-24 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          {featuredAchievements.map((achievement, i) => (
            <AchievementCard key={achievement.id} achievement={achievement} reverse={i % 2 !== 0} />
          ))}
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4">
          <SectionTitle title="Journey of Service" subtitle="Key milestones in public life" href="/timeline" />
          <Timeline items={timeline.slice(0, 6)} compact />
        </div>
      </section>

      <section className="py-24 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionTitle title="Latest News" subtitle="Ward updates and announcements from Ghatkopar" href="/news" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {publishedNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4">
          <SectionTitle title="Videos" subtitle="Public meetings, development works and community events" href="/videos" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionTitle title="Photo Gallery" subtitle="Development works, events and community programmes" href="/gallery" />
          <GalleryGrid albums={featuredAlbums} categories={gallery.categories} limit={6} />
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4">
          <SectionTitle title="Citizen Voices" subtitle="What residents of Ward No. 131 say" />
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </>
  );
}
