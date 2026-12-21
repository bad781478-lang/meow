import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { DEMO_COMMUNITY_POSTS } from '../data/community';
import { DEMO_PRODUCTS } from '../data/products';
import { DEMO_RESTAURANTS } from '../data/restaurants';
import type {
  CartItem,
  CommunityPost,
  CommunityPostType,
  DemoOrder,
  DemoUser,
  RestaurantReview,
  ToastMessage,
} from '../types';

const STORAGE_KEY = 'plantera_demo_state_v1';

interface PersistedState {
  cart: CartItem[];
  wishlist: string[];
  savedPlaces: string[];
  savedArticles: string[];
  savedPosts: string[];
  likedPosts: string[];
  user: DemoUser | null;
  orders: DemoOrder[];
  customReviews: Record<string, RestaurantReview[]>;
  communityPosts: CommunityPost[];
}

const DEFAULT_DEMO_ORDERS: DemoOrder[] = [
  {
    id: 'PLT-2026-8421',
    date: '14 Dec 2026',
    status: 'Delivered (Demo)',
    subtotal: 1330,
    shipping: 0,
    total: 1330,
    shippingCity: 'Bengaluru',
    items: [
      {
        productId: 'prod-1',
        name: 'Barista Reserve Oat Milk',
        image: '/images/shop-oatmilk.jpg',
        price: 295,
        quantity: 2,
      },
      {
        productId: 'prod-5',
        name: 'Idukki 72% Sea Salt Dark Bar',
        image: '/images/shop-chocolate.jpg',
        price: 345,
        quantity: 1,
      },
      {
        productId: 'prod-6',
        name: 'Heirloom Turmeric & Pepper Makhana',
        image: '/images/shop-groceries.jpg',
        price: 225,
        quantity: 1,
      },
    ],
  },
];

const INITIAL_PERSISTED: PersistedState = {
  cart: [
    { productId: 'prod-1', quantity: 1 },
    { productId: 'prod-3', quantity: 1 },
  ],
  wishlist: ['prod-5', 'prod-8'],
  savedPlaces: ['rest-jpr-1', 'rest-bom-1'],
  savedArticles: ['art-b12'],
  savedPosts: ['post-1'],
  likedPosts: [],
  user: null,
  orders: DEFAULT_DEMO_ORDERS,
  customReviews: {},
  communityPosts: DEMO_COMMUNITY_POSTS,
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...INITIAL_PERSISTED, ...parsed };
  } catch {
    return INITIAL_PERSISTED;
  }
}

interface AppContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartShipping: number;
  cartTotal: number;
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  savedPlaces: string[];
  toggleSavedPlace: (restaurantId: string) => void;
  isPlaceSaved: (restaurantId: string) => boolean;

  savedArticles: string[];
  toggleSavedArticle: (articleId: string) => void;
  isArticleSaved: (articleId: string) => boolean;

  savedPosts: string[];
  toggleSavedPost: (postId: string) => void;
  isPostSaved: (postId: string) => boolean;

  likedPosts: string[];
  toggleLikePost: (postId: string) => void;
  isPostLiked: (postId: string) => boolean;

  user: DemoUser | null;
  loginDemo: (email: string, name?: string) => void;
  logoutDemo: () => void;
  updateUserProfile: (patch: Partial<DemoUser>) => void;

  orders: DemoOrder[];
  placeDemoOrder: (shippingCity: string) => DemoOrder;

  getReviewsForRestaurant: (restaurantId: string) => RestaurantReview[];
  addRestaurantReview: (
    restaurantId: string,
    review: Omit<RestaurantReview, 'id' | 'date'>
  ) => void;

  communityPosts: CommunityPost[];
  addCommunityPost: (input: {
    type: CommunityPostType;
    title: string;
    body: string;
    city: string;
    tags: string[];
  }) => void;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  toasts: ToastMessage[];
  notify: (text: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (text: string, variant: ToastMessage['variant'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      const product = DEMO_PRODUCTS.find((p) => p.id === productId);
      setState((prev) => {
        const existing = prev.cart.find((i) => i.productId === productId);
        const cart = existing
          ? prev.cart.map((i) =>
              i.productId === productId ? { ...i, quantity: i.quantity + qty } : i
            )
          : [...prev.cart, { productId, quantity: qty }];
        return { ...prev, cart };
      });
      if (product) {
        notify(`Added ${product.name} to bag`);
      }
    },
    [notify]
  );

  const updateCartQty = useCallback((productId: string, qty: number) => {
    setState((prev) => ({
      ...prev,
      cart:
        qty <= 0
          ? prev.cart.filter((i) => i.productId !== productId)
          : prev.cart.map((i) =>
              i.productId === productId ? { ...i, quantity: qty } : i
            ),
    }));
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = DEMO_PRODUCTS.find((p) => p.id === productId);
      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter((i) => i.productId !== productId),
      }));
      if (product) notify(`Removed ${product.name}`, 'info');
    },
    [notify]
  );

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = DEMO_PRODUCTS.find((p) => p.id === productId);
      setState((prev) => {
        const exists = prev.wishlist.includes(productId);
        if (product) {
          notify(
            exists
              ? `Removed ${product.name} from wishlist`
              : `Saved ${product.name} to wishlist`,
            exists ? 'info' : 'success'
          );
        }
        return {
          ...prev,
          wishlist: exists
            ? prev.wishlist.filter((id) => id !== productId)
            : [...prev.wishlist, productId],
        };
      });
    },
    [notify]
  );

  const toggleSavedPlace = useCallback(
    (restaurantId: string) => {
      const rest = DEMO_RESTAURANTS.find((r) => r.id === restaurantId);
      setState((prev) => {
        const exists = prev.savedPlaces.includes(restaurantId);
        if (rest) {
          notify(
            exists
              ? `Removed ${rest.name} from saved places`
              : `Saved ${rest.name}`,
            exists ? 'info' : 'success'
          );
        }
        return {
          ...prev,
          savedPlaces: exists
            ? prev.savedPlaces.filter((id) => id !== restaurantId)
            : [...prev.savedPlaces, restaurantId],
        };
      });
    },
    [notify]
  );

  const toggleSavedArticle = useCallback(
    (articleId: string) => {
      setState((prev) => {
        const exists = prev.savedArticles.includes(articleId);
        notify(
          exists ? 'Removed from reading list' : 'Saved to reading list',
          exists ? 'info' : 'success'
        );
        return {
          ...prev,
          savedArticles: exists
            ? prev.savedArticles.filter((id) => id !== articleId)
            : [...prev.savedArticles, articleId],
        };
      });
    },
    [notify]
  );

  const toggleSavedPost = useCallback(
    (postId: string) => {
      setState((prev) => {
        const exists = prev.savedPosts.includes(postId);
        notify(
          exists ? 'Removed post from saved' : 'Saved community post',
          exists ? 'info' : 'success'
        );
        return {
          ...prev,
          savedPosts: exists
            ? prev.savedPosts.filter((id) => id !== postId)
            : [...prev.savedPosts, postId],
        };
      });
    },
    [notify]
  );

  const toggleLikePost = useCallback((postId: string) => {
    setState((prev) => {
      const exists = prev.likedPosts.includes(postId);
      return {
        ...prev,
        likedPosts: exists
          ? prev.likedPosts.filter((id) => id !== postId)
          : [...prev.likedPosts, postId],
      };
    });
  }, []);

  const loginDemo = useCallback(
    (email: string, name?: string) => {
      const displayName =
        name?.trim() ||
        email
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
      const demoUser: DemoUser = {
        name: displayName || 'Aarav Demo',
        email,
        city: 'Jaipur',
        memberSince: 'December 2026',
        bio: 'Exploring seasonal plant-based kitchens, mindful pantry staples, and evidence-based nutrition.',
        dietPreference: '100% Plant-Based',
      };
      setState((prev) => ({ ...prev, user: demoUser }));
      notify(`Welcome, ${demoUser.name} (demo session)`);
    },
    [notify]
  );

  const logoutDemo = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
    notify('Signed out of demo account', 'info');
  }, [notify]);

  const updateUserProfile = useCallback(
    (patch: Partial<DemoUser>) => {
      setState((prev) =>
        prev.user ? { ...prev, user: { ...prev.user, ...patch } } : prev
      );
      notify('Profile preferences saved locally');
    },
    [notify]
  );

  const { cartCount, cartSubtotal, cartShipping, cartTotal } = useMemo(() => {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.cart.reduce((sum, item) => {
      const p = DEMO_PRODUCTS.find((prod) => prod.id === item.productId);
      return sum + (p ? p.price * item.quantity : 0);
    }, 0);
    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;
    return {
      cartCount: count,
      cartSubtotal: subtotal,
      cartShipping: shipping,
      cartTotal: subtotal + shipping,
    };
  }, [state.cart]);

  const placeDemoOrder = useCallback(
    (shippingCity: string): DemoOrder => {
      const items = state.cart
        .map((ci) => {
          const p = DEMO_PRODUCTS.find((prod) => prod.id === ci.productId);
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            image: p.image,
            price: p.price,
            quantity: ci.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
      const shipping = subtotal >= 999 ? 0 : 79;
      const newOrder: DemoOrder = {
        id: `PLT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        date: '22 Dec 2026',
        status: 'Confirmed (Demo)',
        items,
        subtotal,
        shipping,
        total: subtotal + shipping,
        shippingCity: shippingCity || 'Jaipur',
      };
      setState((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
        cart: [],
      }));
      notify(`Demo order ${newOrder.id} created`);
      return newOrder;
    },
    [notify, state.cart]
  );

  const getReviewsForRestaurant = useCallback(
    (restaurantId: string) => {
      const rest = DEMO_RESTAURANTS.find((r) => r.id === restaurantId);
      const base = rest?.demoReviews ?? [];
      const added = state.customReviews[restaurantId] ?? [];
      return [...added, ...base];
    },
    [state.customReviews]
  );

  const addRestaurantReview = useCallback(
    (restaurantId: string, review: Omit<RestaurantReview, 'id' | 'date'>) => {
      const newRev: RestaurantReview = {
        ...review,
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        customReviews: {
          ...prev.customReviews,
          [restaurantId]: [newRev, ...(prev.customReviews[restaurantId] ?? [])],
        },
      }));
      notify('Demo review submitted locally');
    },
    [notify]
  );

  const addCommunityPost = useCallback(
    (input: {
      type: CommunityPostType;
      title: string;
      body: string;
      city: string;
      tags: string[];
    }) => {
      const authorName = state.user?.name ?? 'Guest Member (Demo)';
      const newPost: CommunityPost = {
        id: `post-${Date.now()}`,
        author: authorName,
        handle: `@${authorName.toLowerCase().replace(/[^a-z0-9]/g, '')}.demo`,
        city: input.city || 'India',
        type: input.type,
        title: input.title,
        excerpt: input.body.slice(0, 118) + (input.body.length > 118 ? '…' : ''),
        body: input.body,
        tags: input.tags.length ? input.tags : ['Community'],
        likes: 1,
        comments: 0,
        timestamp: 'Just now',
      };
      setState((prev) => ({
        ...prev,
        communityPosts: [newPost, ...prev.communityPosts],
        likedPosts: [newPost.id, ...prev.likedPosts],
      }));
      notify('Post shared to community demo feed');
    },
    [notify, state.user]
  );

  const value: AppContextValue = {
    cart: state.cart,
    cartCount,
    cartSubtotal,
    cartShipping,
    cartTotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,

    wishlist: state.wishlist,
    toggleWishlist,
    isWishlisted: (id) => state.wishlist.includes(id),

    savedPlaces: state.savedPlaces,
    toggleSavedPlace,
    isPlaceSaved: (id) => state.savedPlaces.includes(id),

    savedArticles: state.savedArticles,
    toggleSavedArticle,
    isArticleSaved: (id) => state.savedArticles.includes(id),

    savedPosts: state.savedPosts,
    toggleSavedPost,
    isPostSaved: (id) => state.savedPosts.includes(id),

    likedPosts: state.likedPosts,
    toggleLikePost,
    isPostLiked: (id) => state.likedPosts.includes(id),

    user: state.user,
    loginDemo,
    logoutDemo,
    updateUserProfile,

    orders: state.orders,
    placeDemoOrder,

    getReviewsForRestaurant,
    addRestaurantReview,

    communityPosts: state.communityPosts,
    addCommunityPost,

    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),

    toasts,
    notify,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
