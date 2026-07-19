import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listArticles } from "@/lib/articles.functions";
import { ArticleCard, type Article } from "@/components/ArticleCard";
import { PromoCard } from "@/components/PromoCard";

const articlesQuery = () =>
  queryOptions({
    queryKey: ["articles"],
    queryFn: () => listArticles(),
  });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Creativpills — L'actualité créative & publicitaire" },
      { name: "description", content: "Chaque jour, les meilleures idées créatives, campagnes de pub et innovations design du monde entier." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(articlesQuery());
  },
  errorComponent: ({ error }) => (
    <div className="max-w-2xl mx-auto p-8 text-center">
      <h1 className="text-2xl font-bold">Impossible de charger les articles</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: Home,
});

function Home() {
  const { data: articles } = useSuspenseQuery(articlesQuery());
  const list = articles as Article[];

  // Insert the promo card as the 4th item in the grid.
  const before = list.slice(0, 3);
  const after = list.slice(3);

  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-8 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {before.map((a) => <ArticleCard key={a.id} article={a} />)}
        <PromoCard />
        {after.map((a) => <ArticleCard key={a.id} article={a} />)}
      </div>
    </section>
  );
}
