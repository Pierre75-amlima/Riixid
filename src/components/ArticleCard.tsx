type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_url: string;
  category: string | null;
  published_at: string;
};

const MONTHS = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];

function formatDate(iso: string) {
  const d = new Date(iso);
  return `Le ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col">
      <div className="overflow-hidden rounded-3xl bg-muted aspect-[4/3]">
        <img
          src={article.cover_url}
          alt={article.title}
          loading="lazy"
          width={1200}
          height={900}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </div>
      <div className="mt-5 space-y-3">
        {article.category && (
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary">
            {article.category}
          </span>
        )}
        <h2 className="text-2xl md:text-[26px] leading-[1.15] font-bold text-foreground group-hover:text-primary transition-colors">
          {article.title}
        </h2>
        <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
        <p className="text-xs text-muted-foreground/80 pt-1">{formatDate(article.published_at)}</p>
      </div>
    </article>
  );
}

export type { Article };
