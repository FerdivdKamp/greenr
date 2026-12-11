import { Link, useParams } from "react-router-dom";
import { stories, type Story } from "./stories";
import "./stories.css";

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

function PublicationDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

function StoryArticle({ story }: { story: Story }) {
  return (
    <article className="story-article" aria-labelledby="story-title">
      <PublicationDate date={story.publishedOn} />
      <h1 id="story-title">{story.title}</h1>
      {story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </article>
  );
}

function StoryList({ entries }: { entries: readonly Story[] }) {
  return (
    <ul className="story-list">
      {entries.map(story => (
        <li key={story.slug}>
          <Link to={`/stories/${story.slug}`}>{story.title}</Link>
          <PublicationDate date={story.publishedOn} />
        </li>
      ))}
    </ul>
  );
}

export function LatestStoryPage() {
  const [latest] = stories;

  return (
    <div className="stories-page">
      <StoryArticle story={latest} />
      <section className="story-footer" aria-labelledby="previous-stories">
        <h2 id="previous-stories">Previous stories</h2>
        <StoryList entries={stories.slice(1, 4)} />
        <Link to="/stories/archive">All stories</Link>
      </section>
    </div>
  );
}

export function StoryArchivePage() {
  return (
    <section className="stories-page" aria-labelledby="story-archive">
      <h1 id="story-archive">All stories</h1>
      <StoryList entries={stories} />
    </section>
  );
}

export function StoryPage() {
  const { slug } = useParams();
  const story = stories.find(entry => entry.slug === slug);

  return (
    <div className="stories-page">
      {story ? <StoryArticle story={story} /> : <h1>Story not found</h1>}
      <p className="story-footer"><Link to="/stories/archive">All stories</Link></p>
    </div>
  );
}
