import { ArrowUpRight, Bookmark, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Article } from '../types';

export function ArticleCard({ article }: { article: Article }) {
  const { isArticleSaved, toggleSavedArticle } = useApp();
  const saved = isArticleSaved(article.id);

  return (
    <article className="editorial-card group flex flex-col bg-[#FFFFFF] border border-[#DDDAD0]/80 hover:border-[#243C2C]/40 transition-colors">
      <div className="relative aspect-[16/10] overflow-hidden editorial-image-wrap bg-[#ECEAE1]">
        <Link to={`/nutrition/${article.slug}`} className="block w-full h-full">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleSavedArticle(article.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${article.title} from reading list` : `Save ${article.title}`}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center border transition-colors cursor-pointer ${
            saved
              ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
              : 'bg-[#FFFFFF]/92 text-[#171916] border-[#DDDAD0] hover:bg-[#FFFFFF]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em]">
          <span className="text-[#243C2C] font-semibold">{article.topic}</span>
          <span className="inline-flex items-center gap-1 text-[#54584F]">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>

        <h3 className="text-2xl font-medium text-[#171916] mt-2 leading-tight">
          <Link to={`/nutrition/${article.slug}`} className="hover:text-[#243C2C] transition-colors">
            {article.title}
          </Link>
        </h3>

        <p className="text-sm text-[#54584F] mt-2.5 line-clamp-2 leading-relaxed">
          {article.summary}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#ECEAE1] text-xs">
          <span className="text-[#54584F]">Updated {article.updatedAt}</span>
          <Link
            to={`/nutrition/${article.slug}`}
            className="inline-flex items-center gap-1 font-medium text-[#171916] group-hover:text-[#243C2C]"
          >
            Read guide
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
