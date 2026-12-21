import { ArrowLeft, Bookmark, Clock, ExternalLink, Info } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { useApp } from '../context/AppContext';
import { DEMO_ARTICLES } from '../data/articles';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = DEMO_ARTICLES.find((a) => a.slug === slug);
  const { isArticleSaved, toggleSavedArticle } = useApp();

  if (!article) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-medium">Article not found</h1>
        <Link
          to="/nutrition"
          className="mt-6 inline-flex items-center gap-2 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Nutrition Hub
        </Link>
      </div>
    );
  }

  const saved = isArticleSaved(article.id);
  const related = article.relatedIds
    .map((id) => DEMO_ARTICLES.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="page-enter">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-16">
        <Link
          to="/nutrition"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#54584F] hover:text-[#171916] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Nutrition Hub
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
            <span className="text-[#243C2C] font-semibold">{article.topic}</span>
            <span className="text-[#777B72]">&bull;</span>
            <span className="inline-flex items-center gap-1 text-[#54584F]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
            <span className="text-[#777B72]">&bull;</span>
            <span className="text-[#54584F]">Updated {article.updatedAt}</span>
          </div>

          <button
            type="button"
            onClick={() => toggleSavedArticle(article.id)}
            aria-pressed={saved}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.12em] font-medium border transition-colors cursor-pointer ${
              saved
                ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
                : 'bg-[#FFFFFF] text-[#171916] border-[#DDDAD0] hover:border-[#243C2C]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
            {saved ? 'Saved' : 'Save Guide'}
          </button>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] mt-5">
          {article.title}
        </h1>
        <p className="text-lg sm:text-xl text-[#54584F] mt-4 leading-relaxed font-serif italic">
          {article.subtitle}
        </p>

        {/* Medical Disclaimer */}
        <div className="mt-7 flex items-start gap-2.5 bg-[#ECEAE1] border-l-2 border-[#243C2C] px-4 py-3 text-xs text-[#54584F] leading-relaxed">
          <Info className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            This educational summary reflects general public-health nutrition principles and does
            not constitute individual medical or dietary advice. Discuss lab testing and
            supplementation with a licensed clinician or registered dietitian.
          </span>
        </div>

        {/* Hero Image */}
        <figure className="mt-8">
          <div className="aspect-[16/9] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0]">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          </div>
          <figcaption className="text-xs text-[#54584F] mt-2">
            PLANTERA Editorial Library — Educational illustration photo.
          </figcaption>
        </figure>

        {/* Key Takeaways */}
        <aside className="mt-10 bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8">
          <h2 className="font-sans text-xs uppercase tracking-[0.18em] font-semibold text-[#243C2C] mb-4">
            Key Takeaways
          </h2>
          <ul className="space-y-2.5 list-disc pl-5 text-sm sm:text-base text-[#171916] leading-relaxed">
            {article.keyTakeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>

        {/* Long-form Sections */}
        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-medium text-[#171916]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-base sm:text-[17px] text-[#2A2D28] leading-[1.78]">
                  {p}
                </p>
              ))}
              {section.table && (
                <div className="mt-5 overflow-x-auto border border-[#DDDAD0] bg-[#FFFFFF]">
                  <table className="w-full text-sm border-collapse min-w-[480px]">
                    <caption className="text-left px-4 py-3 text-xs uppercase tracking-[0.12em] font-semibold bg-[#ECEAE1] text-[#171916]">
                      {section.table.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-[#DDDAD0]">
                        {section.table.headers.map((h) => (
                          <th key={h} scope="col" className="text-left px-4 py-3 font-semibold text-[#171916]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE1]">
                      {section.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-4 py-3 text-[#54584F]">
                              {ci === 0 ? <strong className="font-medium text-[#171916]">{cell}</strong> : cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* References */}
        <section className="mt-14 pt-8 border-t border-[#DDDAD0]">
          <h2 className="text-2xl font-medium mb-4">Sources &amp; Further Reading</h2>
          <ol className="space-y-3 list-decimal pl-5 text-sm text-[#54584F]">
            {article.references.map((ref) => (
              <li key={ref.title}>
                <span className="text-[#171916] font-medium">{ref.title}</span> — {ref.source}
                {ref.year ? ` (${ref.year})` : ''}{' '}
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#243C2C] underline underline-offset-2 ml-1"
                >
                  Source
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-[#ECEAE1]/55 border-t border-[#DDDAD0] py-16">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-3xl sm:text-4xl font-medium mb-8">Related Reading</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
