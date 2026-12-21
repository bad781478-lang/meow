import { ArrowLeft, Bookmark, Clock, MapPin, Phone, Star } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { IndiaMapPreview } from '../components/IndiaMapPreview';
import { useApp } from '../context/AppContext';
import { DEMO_RESTAURANTS } from '../data/restaurants';

export function RestaurantDetailPage() {
  const { slug } = useParams();
  const restaurant = DEMO_RESTAURANTS.find((r) => r.slug === slug);
  const { isPlaceSaved, toggleSavedPlace, getReviewsForRestaurant, addRestaurantReview } = useApp();

  const [activeImage, setActiveImage] = useState(0);
  const [author, setAuthor] = useState('');
  const [dishTried, setDishTried] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!restaurant) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-medium">Location not found</h1>
        <p className="text-sm text-[#54584F] mt-3">
          This sample venue could not be located in our local directory.
        </p>
        <Link
          to="/discover"
          className="mt-6 inline-flex items-center gap-2 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Discover
        </Link>
      </div>
    );
  }

  const saved = isPlaceSaved(restaurant.id);
  const reviews = getReviewsForRestaurant(restaurant.id);

  function handleReviewSubmit(e: FormEvent) {
    e.preventDefault();
    if (!restaurant || !author.trim() || !comment.trim()) return;
    addRestaurantReview(restaurant.id, {
      author: `${author.trim()} (Demo)`,
      rating,
      dishTried: dishTried.trim() || undefined,
      comment: comment.trim(),
    });
    setAuthor('');
    setDishTried('');
    setRating(5);
    setComment('');
  }

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <Link
        to="/discover"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#54584F] hover:text-[#171916] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to Discover
      </Link>

      {/* Title Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-[#DDDAD0]">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-[#243C2C] text-[#F7F6F1] px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] font-medium">
              {restaurant.dietaryType}
            </span>
            <span className="bg-[#ECEAE1] text-[#54584F] px-2.5 py-1 text-[11px] uppercase tracking-[0.12em]">
              Fictional Demo Listing
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            {restaurant.name}
          </h1>
          <p className="text-sm text-[#54584F] mt-2 flex flex-wrap items-center gap-3">
            <span>{restaurant.area}, {restaurant.city}</span>
            <span>&bull;</span>
            <span className="font-semibold text-[#171916]">{restaurant.priceTier}</span>
            <span>&bull;</span>
            <span className="inline-flex items-center gap-1 text-[#171916] font-medium">
              <Star className="w-4 h-4 fill-[#243C2C] text-[#243C2C]" aria-hidden="true" />
              {restaurant.rating.toFixed(1)} ({reviews.length + restaurant.reviewCount} demo reviews)
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => toggleSavedPlace(restaurant.id)}
          aria-pressed={saved}
          className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold border transition-colors cursor-pointer shrink-0 ${
            saved
              ? 'bg-[#243C2C] text-[#F7F6F1] border-[#243C2C]'
              : 'bg-[#FFFFFF] text-[#171916] border-[#171916] hover:bg-[#171916] hover:text-[#F7F6F1]'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
          {saved ? 'Saved to Favorites' : 'Save Place'}
        </button>
      </div>

      {/* Gallery + Details */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="aspect-[16/10] overflow-hidden bg-[#ECEAE1] border border-[#DDDAD0]">
              <img
                src={restaurant.gallery[activeImage] ?? restaurant.image}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>
            {restaurant.gallery.length > 1 && (
              <div className="flex gap-3">
                {restaurant.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`View photo ${i + 1}`}
                    className={`w-24 aspect-[4/3] overflow-hidden border-2 cursor-pointer transition-opacity ${
                      activeImage === i ? 'border-[#243C2C] opacity-100' : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Story */}
          <section className="space-y-4">
            <h2 className="text-3xl font-medium">About This Kitchen</h2>
            <p className="text-base text-[#171916] leading-relaxed">{restaurant.description}</p>
            <p className="text-sm text-[#54584F] leading-relaxed">{restaurant.story}</p>
          </section>

          {/* Menu Highlights */}
          <section className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8">
            <h2 className="text-2xl font-medium mb-4">Signature Plant-Based Dishes</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {restaurant.highlights.map((dish) => (
                <li
                  key={dish}
                  className="text-sm text-[#171916] py-2.5 px-3.5 bg-[#F7F6F1] border border-[#ECEAE1]"
                >
                  {dish}
                </li>
              ))}
            </ul>
          </section>

          {/* Reviews + Form */}
          <section className="space-y-6 pt-4">
            <h2 className="text-3xl font-medium">
              Community Reviews <span className="text-base font-sans text-[#54584F] font-normal">({reviews.length})</span>
            </h2>

            {reviews.length === 0 ? (
              <p className="text-sm text-[#54584F] bg-[#FFFFFF] border border-[#DDDAD0] p-6">
                No demo reviews yet. Be the first to add a sample review below.
              </p>
            ) : (
              <ul className="space-y-4">
                {reviews.map((rev) => (
                  <li key={rev.id} className="bg-[#FFFFFF] border border-[#DDDAD0] p-6">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sm text-[#171916]">{rev.author}</p>
                        <p className="text-xs text-[#54584F]">{rev.date}{rev.dishTried ? ` · Tried: ${rev.dishTried}` : ''}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#243C2C]">
                        <Star className="w-3.5 h-3.5 fill-[#243C2C]" aria-hidden="true" />
                        {rev.rating}
                      </span>
                    </div>
                    <p className="text-sm text-[#171916] mt-3 leading-relaxed">{rev.comment}</p>
                  </li>
                ))}
              </ul>
            )}

            <form
              onSubmit={handleReviewSubmit}
              className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-2xl font-medium">Write a Demo Review</h3>
                <p className="text-xs text-[#54584F] mt-1">
                  Reviews submitted here are stored locally in your browser for presentation purposes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rev-author" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="rev-author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                  />
                </div>
                <div>
                  <label htmlFor="rev-dish" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                    Dish tried (optional)
                  </label>
                  <input
                    id="rev-dish"
                    type="text"
                    value={dishTried}
                    onChange={(e) => setDishTried(e.target.value)}
                    className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rev-rating" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Rating
                </label>
                <select
                  id="rev-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                >
                  {[5, 4.5, 4, 3.5, 3].map((v) => (
                    <option key={v} value={v}>
                      {v} stars
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rev-comment" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Your notes *
                </label>
                <textarea
                  id="rev-comment"
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                Submit Demo Review
              </button>
            </form>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 self-start">
          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 space-y-4">
            <h2 className="text-2xl font-medium">Visit Details</h2>
            <dl className="space-y-3.5 text-sm">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-[#54584F]">Address</dt>
                  <dd className="text-[#171916] mt-0.5">{restaurant.address}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-[#54584F]">Opening Hours</dt>
                  <dd className="text-[#171916] mt-0.5">{restaurant.openingHours}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-[#54584F]">Phone</dt>
                  <dd className="text-[#171916] mt-0.5">{restaurant.phone}</dd>
                </div>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#ECEAE1]">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#54584F] mb-2">Amenities</p>
              <div className="flex flex-wrap gap-1.5">
                {restaurant.amenities.map((a) => (
                  <span key={a} className="text-xs bg-[#F7F6F1] border border-[#ECEAE1] px-2.5 py-1">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <IndiaMapPreview
            restaurants={[restaurant]}
            selectedCity={restaurant.city}
            onSelectCity={() => {}}
            activeId={restaurant.id}
          />
        </aside>
      </div>
    </div>
  );
}
