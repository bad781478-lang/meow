import { Bookmark, Heart, MessageCircle, PenLine, TrendingUp, X } from 'lucide-react';
import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { TRENDING_DISCUSSIONS } from '../data/community';
import { useApp } from '../context/AppContext';
import type { CommunityPostType } from '../types';

const POST_TYPES: (CommunityPostType | 'All')[] = [
  'All',
  'Meal Share',
  'Lifestyle Tip',
  'Restaurant Pick',
  'Experience',
];

export function CommunityPage() {
  const {
    communityPosts,
    addCommunityPost,
    isPostSaved,
    toggleSavedPost,
    isPostLiked,
    toggleLikePost,
    notify,
  } = useApp();

  const [filterType, setFilterType] = useState<CommunityPostType | 'All'>('All');
  const [composerOpen, setComposerOpen] = useState(false);
  const [type, setType] = useState<CommunityPostType>('Meal Share');
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('Jaipur');
  const [tagsText, setTagsText] = useState('');
  const [body, setBody] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (composerOpen && !d.open) d.showModal();
    if (!composerOpen && d.open) d.close();
  }, [composerOpen]);

  const filtered = useMemo(() => {
    if (filterType === 'All') return communityPosts;
    return communityPosts.filter((p) => p.type === filterType);
  }, [communityPosts, filterType]);

  function handleShare(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addCommunityPost({
      type,
      title: title.trim(),
      body: body.trim(),
      city: city.trim() || 'India',
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setTitle('');
    setBody('');
    setTagsText('');
    setComposerOpen(false);
  }

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="border-b border-[#DDDAD0] pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
            Community &bull; Demo Feed
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] mt-2">
            The PLANTERA Table
          </h1>
          <p className="mt-3 text-base text-[#54584F] max-w-xl leading-relaxed">
            Share home-cooked plant-based meals, swap city dining notes, and discover thoughtful
            daily habits from fellow members (local demo feed).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setComposerOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer shrink-0"
        >
          <PenLine className="w-4 h-4" aria-hidden="true" />
          Share a Post
        </button>
      </div>

      {/* Category Filter */}
      <div className="py-6 flex flex-wrap gap-2 border-b border-[#DDDAD0]">
        {POST_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filterType === t}
            onClick={() => setFilterType(t)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.1em] font-medium border transition-colors cursor-pointer ${
              filterType === t
                ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
                : 'bg-[#FFFFFF] text-[#171916] border-[#DDDAD0] hover:border-[#243C2C]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Feed + Trending Sidebar */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-6">
          {filtered.map((post) => {
            const saved = isPostSaved(post.id);
            const liked = isPostLiked(post.id);
            return (
              <article key={post.id} className="bg-[#FFFFFF] border border-[#DDDAD0] overflow-hidden">
                {post.image && (
                  <div className="aspect-[16/9] bg-[#ECEAE1] overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#54584F]">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#171916]">{post.author}</span>
                      <span>&bull;</span>
                      <span>{post.city}</span>
                      <span>&bull;</span>
                      <span>{post.timestamp}</span>
                    </div>
                    <span className="bg-[#ECEAE1] text-[#243C2C] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] font-semibold">
                      {post.type}
                    </span>
                  </div>

                  <h2 className="text-3xl font-medium mt-3 leading-tight text-[#171916]">
                    {post.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#54584F] mt-3 leading-relaxed">
                    {post.body}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[11px] bg-[#F7F6F1] border border-[#ECEAE1] px-2.5 py-0.5 text-[#54584F]">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#ECEAE1] flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => toggleLikePost(post.id)}
                        aria-pressed={liked}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
                          liked ? 'text-[#D27BA9]' : 'text-[#54584F] hover:text-[#171916]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} aria-hidden="true" />
                        {post.likes + (liked ? 1 : 0)}
                      </button>
                      <button
                        type="button"
                        onClick={() => notify('Inline comments will connect when backend is enabled', 'info')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#54584F] hover:text-[#171916] cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        {post.comments}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSavedPost(post.id)}
                      aria-pressed={saved}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
                        saved ? 'text-[#243C2C]' : 'text-[#54584F] hover:text-[#171916]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                      {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Trending Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 self-start">
          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-6">
            <h2 className="font-serif text-2xl font-medium flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#F18B61]" aria-hidden="true" />
              Trending Discussions
            </h2>
            <ul className="divide-y divide-[#ECEAE1]">
              {TRENDING_DISCUSSIONS.map((disc) => (
                <li key={disc.id} className="py-3.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => notify('Discussion threads are simulated in this demo', 'info')}
                    className="text-left w-full group cursor-pointer"
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#76966D] font-semibold">
                      {disc.tag}
                    </p>
                    <p className="text-sm font-medium text-[#171916] group-hover:text-[#243C2C] mt-1 leading-snug">
                      {disc.topic}
                    </p>
                    <p className="text-xs text-[#54584F] mt-1">{disc.replies} demo replies</p>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#243C2C] text-[#F7F6F1] p-6 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#D8E2D5]">Community Ethos</p>
            <h3 className="text-2xl font-medium">Curious, kind &amp; practical.</h3>
            <p className="text-sm text-[#D7DDD4] leading-relaxed">
              Everyone arrives at plant-based living differently. Share what works in your kitchen
              without perfectionism.
            </p>
          </div>
        </aside>
      </div>

      {/* Share Composer Modal (<dialog>) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="composer-title"
        onCancel={(e) => {
          e.preventDefault();
          setComposerOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setComposerOpen(false);
        }}
        className="m-auto w-[calc(100vw-2rem)] max-w-lg bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-5">
          <h1 id="composer-title" className="text-3xl font-medium">Share With the Table</h1>
          <button
            type="button"
            onClick={() => setComposerOpen(false)}
            aria-label="Close post composer"
            className="w-8 h-8 flex items-center justify-center border border-[#DDDAD0] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleShare} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="post-type" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1">
                Category
              </label>
              <select
                id="post-type"
                value={type}
                onChange={(e) => setType(e.target.value as CommunityPostType)}
                className="w-full border border-[#DDDAD0] px-3 py-2.5 text-sm bg-[#F7F6F1]/50 outline-none"
              >
                {POST_TYPES.filter((x) => x !== 'All').map((x) => (
                  <option key={x} value={x}>{x}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="post-city" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1">
                City
              </label>
              <input
                id="post-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-[#DDDAD0] px-3 py-2.5 text-sm bg-[#F7F6F1]/50 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-title" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1">
              Headline *
            </label>
            <input
              id="post-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Easy ragi pancakes with berry compote"
              className="w-full border border-[#DDDAD0] px-3 py-2.5 text-sm bg-[#F7F6F1]/50 outline-none focus:border-[#243C2C]"
            />
          </div>

          <div>
            <label htmlFor="post-body" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1">
              Your story or tip *
            </label>
            <textarea
              id="post-body"
              rows={4}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share details, ingredients, or a helpful note…"
              className="w-full border border-[#DDDAD0] px-3 py-2.5 text-sm bg-[#F7F6F1]/50 outline-none focus:border-[#243C2C]"
            />
          </div>

          <div>
            <label htmlFor="post-tags" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1">
              Tags (comma separated)
            </label>
            <input
              id="post-tags"
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="Jaipur, Breakfast, Meal Prep"
              className="w-full border border-[#DDDAD0] px-3 py-2.5 text-sm bg-[#F7F6F1]/50 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors py-3.5 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
          >
            Publish Demo Post
          </button>
        </form>
      </dialog>
    </div>
  );
}
