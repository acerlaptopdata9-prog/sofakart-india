import { c as createLucideIcon, j as jsxRuntimeExports, h as cn, q as useParams, s as useCart, r as reactExports, L as Link, l as Badge, B as Button, H as Heart, p as Separator, t as ShoppingCart } from "./index-CIMw5PEL.js";
import { E as EmptyState } from "./EmptyState-Dvf_L_Af.js";
import { P as PriceDisplay } from "./PriceDisplay-KdjhdD9U.js";
import { S as Star } from "./star-CQl647UW.js";
import { u as useProducts, P as PRODUCTS } from "./useProducts-Dhx4fC6c.js";
import { C as ChevronRight } from "./chevron-right-Boc752ly.js";
import { S as Share2 } from "./share-2-BhUI2tMi.js";
import { M as Minus } from "./minus-BpUb7KF1.js";
import { P as Plus } from "./plus-CiJUqzMt.js";
import { C as Check } from "./check-Ij9chX_0.js";
import { T as Truck } from "./truck-CAWieSzw.js";
import { S as Shield } from "./shield-CF2vHv0i.js";
import "./shopping-bag-DaZ-l1Xe.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
const sizeMap = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5"
};
const textSizeMap = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base"
};
function RatingStars({
  rating,
  reviewCount,
  size = "md",
  showCount = true,
  className = ""
}) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  const iconClass = sizeMap[size];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center gap-1.5 ${className}`,
      "aria-label": `Rating: ${rating} out of 5`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
          Array.from({ length: fullStars }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: `${iconClass} fill-accent text-accent`
            },
            `full-${i}`
          )),
          hasHalfStar && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `${iconClass} text-muted` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden w-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `${iconClass} fill-accent text-accent` }) })
          ] }),
          Array.from({ length: emptyStars }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `${iconClass} text-muted` }, `empty-${i}`))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `font-body text-foreground font-medium ${textSizeMap[size]}`,
            children: rating.toFixed(1)
          }
        ),
        showCount && reviewCount !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `font-body text-muted-foreground ${textSizeMap[size]}`,
            children: [
              "(",
              reviewCount.toLocaleString("en-IN"),
              " reviews)"
            ]
          }
        )
      ]
    }
  );
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const MOCK_REVIEWS = [
  {
    id: "r1",
    author: "Priya Sharma",
    city: "Bengaluru",
    rating: 5,
    date: "12 Feb 2025",
    title: "Absolutely stunning — worth every rupee",
    body: "Delivered in 8 days to Bengaluru. Assembly team was professional and the sofa looks even better in person. The fabric quality is exceptional, very different from what I've seen at physical stores. Highly recommend!",
    verified: true,
    helpful: 34
  },
  {
    id: "r2",
    author: "Rohan Mehta",
    city: "Mumbai",
    rating: 5,
    date: "5 Mar 2025",
    title: "Transformed our living room",
    body: "We've been searching for a premium sofa for months. The AURA is exactly what we wanted — deep colour, firm cushions, solid frame. My guests keep asking where we got it. Customer service was superb too.",
    verified: true,
    helpful: 28
  },
  {
    id: "r3",
    author: "Anjali Nair",
    city: "Hyderabad",
    rating: 4,
    date: "20 Jan 2025",
    title: "Great quality, minor delivery delay",
    body: "The sofa itself is fantastic — well-stitched, comfortable, elegant. Delivery was delayed by 3 days but Nidra kept me informed throughout. Would definitely buy again.",
    verified: true,
    helpful: 17
  },
  {
    id: "r4",
    author: "Vikram Singh",
    city: "Delhi",
    rating: 5,
    date: "8 Apr 2025",
    title: "Premium product, premium experience",
    body: "White-glove delivery service was immaculate. The team set everything up, removed all packaging, and even arranged the sofa exactly as I wanted. The product quality matches the price.",
    verified: false,
    helpful: 22
  },
  {
    id: "r5",
    author: "Sneha Patel",
    city: "Ahmedabad",
    rating: 4,
    date: "1 Mar 2025",
    title: "Beautiful but check dimensions first",
    body: "Stunning sofa — the colour in person is even richer than the photos. Make sure you measure your space carefully. Fits perfectly in our 18×14 ft living room. Very happy with the purchase.",
    verified: true,
    helpful: 11
  }
];
function AccordionItem({
  title,
  children,
  defaultOpen = false
}) {
  const [open, setOpen] = reactExports.useState(defaultOpen);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border-b border-border",
      "data-ocid": "product_detail.spec_accordion",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setOpen((o) => !o),
            className: "w-full flex items-center justify-between py-4 text-left",
            "aria-expanded": open,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronRight,
                {
                  className: `h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`
                }
              )
            ]
          }
        ),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-4 text-sm font-body text-muted-foreground leading-relaxed", children })
      ]
    }
  );
}
function ReviewCard({ review }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-5 shadow-subtle border border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: review.author }),
          review.verified && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-primary/20 border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-2.5 w-2.5 mr-0.5" }),
            " Verified"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
          review.city,
          " · ",
          review.date
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex shrink-0", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: `h-3.5 w-3.5 ${i < review.rating ? "fill-accent text-accent" : "text-muted fill-muted"}`
        },
        i
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground mb-2", children: review.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed", children: review.body }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground mt-3", children: [
      review.helpful,
      " people found this helpful"
    ] })
  ] });
}
function RelatedCard({ product }) {
  const [imgErr, setImgErr] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products/$id",
      params: { id: product.id },
      className: "group shrink-0 w-44 sm:w-52 block",
      "data-ocid": "product_detail.related_item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-3 shadow-card", children: !imgErr ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: product.images[0],
            alt: product.name,
            className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
            onError: () => setImgErr(true)
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-muted text-4xl", children: "🛋️" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground mb-1", children: [
          product.dimensions.length,
          " × ",
          product.dimensions.width,
          " cm"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground", children: [
          "₹",
          product.price.toLocaleString("en-IN")
        ] })
      ]
    }
  );
}
function RatingBar({
  stars,
  count,
  total
}) {
  const pct = total > 0 ? Math.round(count / total * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs font-body", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 text-right text-muted-foreground", children: stars }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3 fill-accent text-accent shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full bg-accent rounded-full",
        style: { width: `${pct}%` }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-muted-foreground", children: count })
  ] });
}
function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const { getProduct } = useProducts();
  const { addToCart, isInCart } = useCart(PRODUCTS);
  const product = getProduct(id);
  const [selectedColor, setSelectedColor] = reactExports.useState((product == null ? void 0 : product.colors[0]) ?? "");
  const [selectedImage, setSelectedImage] = reactExports.useState(0);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [added, setAdded] = reactExports.useState(false);
  const [wishlisted, setWishlisted] = reactExports.useState(false);
  const [reviewSort, setReviewSort] = reactExports.useState("recent");
  const [showAllReviews, setShowAllReviews] = reactExports.useState(false);
  const [imageLoaded, setImageLoaded] = reactExports.useState(false);
  const relatedScrollRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedImage(0);
      setQuantity(1);
      setAdded(false);
      setImageLoaded(false);
    }
  }, [product]);
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        title: "Product not found",
        description: "This product may have been removed or the link is invalid.",
        actionLabel: "Browse All Products",
        actionHref: "/products"
      }
    ) });
  }
  const inCart = isInCart(product.id);
  const discount = product.originalPrice ? Math.round(
    (product.originalPrice - product.price) / product.originalPrice * 100
  ) : 0;
  const handleAddToCart = () => {
    addToCart(product.id, quantity, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };
  const prevImage = () => setSelectedImage((i) => Math.max(0, i - 1));
  const nextImage = () => setSelectedImage((i) => Math.min(product.images.length - 1, i + 1));
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const sortedReviews = [...MOCK_REVIEWS].sort(
    (a, b) => reviewSort === "helpful" ? b.helpful - a.helpful : new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const visibleReviews = showAllReviews ? sortedReviews : sortedReviews.slice(0, 3);
  const scrollRelated = (dir) => {
    var _a;
    (_a = relatedScrollRef.current) == null ? void 0 : _a.scrollBy({
      left: dir === "left" ? -220 : 220,
      behavior: "smooth"
    });
  };
  const ratingDist = [5, 4, 3, 2, 1].map((s) => ({
    stars: s,
    count: MOCK_REVIEWS.filter((r) => r.rating === s).length
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "pb-20 lg:pb-0 bg-background",
      "data-ocid": "product_detail.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            className: "flex items-center gap-1.5 text-xs font-body text-muted-foreground mb-8",
            "aria-label": "Breadcrumb",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/",
                  className: "hover:text-foreground transition-colors",
                  "data-ocid": "product_detail.home_link",
                  children: "Home"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  className: "hover:text-foreground transition-colors",
                  "data-ocid": "product_detail.products_link",
                  children: "Collections"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[200px]", children: product.name })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[1fr_1fr] gap-8 xl:gap-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "product_detail.images",
              className: "lg:sticky lg:top-24 lg:self-start",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden bg-muted shadow-elevated aspect-[4/3] lg:aspect-square mb-3", children: [
                  !imageLoaded && /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "absolute inset-0 rounded-2xl" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: product.images[selectedImage] ?? product.images[0],
                      alt: `${product.name} — view ${selectedImage + 1}`,
                      className: `w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`,
                      onLoad: () => setImageLoaded(true),
                      onError: (e) => {
                        e.target.src = "/assets/images/placeholder.svg";
                        setImageLoaded(true);
                      }
                    },
                    product.images[selectedImage]
                  ),
                  product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: prevImage,
                        disabled: selectedImage === 0,
                        "aria-label": "Previous image",
                        className: "absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-card hover:bg-card transition-smooth disabled:opacity-30",
                        "data-ocid": "product_detail.image_prev",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: nextImage,
                        disabled: selectedImage === product.images.length - 1,
                        "aria-label": "Next image",
                        className: "absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-card hover:bg-card transition-smooth disabled:opacity-30",
                        "data-ocid": "product_detail.image_next",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 flex flex-col gap-1.5", children: [
                    discount >= 10 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent text-accent-foreground text-xs font-display font-semibold px-2.5 py-1 shadow-card", children: [
                      "Save ",
                      discount,
                      "%"
                    ] }),
                    product.tags.includes("bestseller") && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "secondary",
                        className: "text-xs font-display font-semibold px-2.5 py-1 shadow-card",
                        children: "Bestseller"
                      }
                    )
                  ] }),
                  product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 right-4 bg-foreground/70 text-card text-[10px] font-body px-2 py-0.5 rounded-full", children: [
                    selectedImage + 1,
                    " / ",
                    product.images.length
                  ] })
                ] }),
                product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-2 overflow-x-auto pb-1 scrollbar-none",
                    "data-ocid": "product_detail.thumbnails",
                    children: product.images.map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setSelectedImage(idx);
                          setImageLoaded(false);
                        },
                        "aria-label": `View image ${idx + 1}`,
                        className: `shrink-0 h-16 w-16 sm:h-20 sm:w-20 rounded-lg overflow-hidden border-2 transition-smooth ${selectedImage === idx ? "border-primary shadow-card" : "border-border opacity-70 hover:opacity-100 hover:border-primary/50"}`,
                        "data-ocid": `product_detail.thumbnail.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: img,
                            alt: `${product.name} view ${idx + 1}`,
                            className: "w-full h-full object-cover"
                          }
                        )
                      },
                      img
                    ))
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.info", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "mb-2 text-xs tracking-wide uppercase font-body font-semibold",
                    children: product.category
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl xl:text-4xl text-foreground leading-tight", children: product.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 gap-1 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    "aria-label": "Share product",
                    onClick: handleShare,
                    className: "text-muted-foreground hover:text-foreground",
                    "data-ocid": "product_detail.share_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    "aria-label": wishlisted ? "Remove from wishlist" : "Add to wishlist",
                    onClick: () => setWishlisted((w) => !w),
                    className: wishlisted ? "text-accent" : "text-muted-foreground hover:text-accent",
                    "data-ocid": "product_detail.wishlist_toggle",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Heart,
                      {
                        className: `h-5 w-5 transition-smooth ${wishlisted ? "fill-accent" : ""}`
                      }
                    )
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5 mt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RatingStars,
                {
                  rating: product.rating,
                  reviewCount: product.reviewCount,
                  size: "sm"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
                "SKU: ",
                product.sku
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PriceDisplay,
                {
                  amount: product.price,
                  originalAmount: product.originalPrice,
                  size: "xl"
                }
              ),
              discount >= 10 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-accent font-semibold mt-1", children: [
                "You save ₹",
                (product.originalPrice - product.price).toLocaleString(
                  "en-IN"
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground mt-1", children: "Inclusive of all taxes" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm leading-relaxed mb-6", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm font-semibold text-foreground mb-3", children: [
                "Colour:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted-foreground", children: selectedColor })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex flex-wrap gap-2",
                  "data-ocid": "product_detail.color_options",
                  children: product.colors.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedColor(color),
                      className: `px-4 py-2 rounded-lg text-xs font-body font-medium border transition-smooth ${selectedColor === color ? "border-primary bg-primary/10 text-primary shadow-subtle" : "border-border hover:border-primary/60 text-foreground bg-card"}`,
                      "data-ocid": "product_detail.color_option",
                      children: color
                    },
                    color
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-xl px-4 py-3.5 mb-6 border border-border/50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-wider mb-1", children: "Material" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: product.material })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-semibold text-foreground", children: "Qty:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-xl overflow-hidden bg-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                    className: "flex items-center justify-center h-10 w-10 hover:bg-muted transition-colors text-foreground disabled:opacity-40",
                    disabled: quantity <= 1,
                    "aria-label": "Decrease quantity",
                    "data-ocid": "product_detail.qty_decrease",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "px-4 py-2 font-display font-bold text-foreground min-w-[3rem] text-center text-sm",
                    "data-ocid": "product_detail.qty_value",
                    children: quantity
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQuantity((q) => Math.min(product.stockCount, q + 1)),
                    className: "flex items-center justify-center h-10 w-10 hover:bg-muted transition-colors text-foreground disabled:opacity-40",
                    disabled: quantity >= product.stockCount,
                    "aria-label": "Increase quantity",
                    "data-ocid": "product_detail.qty_increase",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: product.stockCount <= 5 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-semibold", children: [
                "Only ",
                product.stockCount,
                " left!"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                product.stockCount,
                " in stock"
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex gap-3 mb-6",
                "data-ocid": "product_detail.cta_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      className: "flex-1 h-13 text-base font-display font-semibold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated transition-smooth",
                      onClick: handleAddToCart,
                      disabled: added || !product.inStock,
                      "data-ocid": "product_detail.add_to_cart_button",
                      children: added ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5 mr-2" }),
                        "Added to Cart"
                      ] }) : inCart ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-5 w-5 mr-2" }),
                        "Update Cart"
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-5 w-5 mr-2" }),
                        "Add to Cart"
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/cart",
                      className: "inline-flex items-center justify-center h-12 px-5 rounded-lg border border-primary text-primary font-display font-semibold text-sm hover:bg-primary/5 transition-smooth shrink-0",
                      "data-ocid": "product_detail.buy_now_button",
                      children: "Buy Now"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-6", children: [
              { icon: Truck, label: "Free Delivery", sub: "Above ₹50,000" },
              { icon: Shield, label: "5-Year Warranty", sub: "Manufacturer" },
              {
                icon: RotateCcw,
                label: "30-Day Returns",
                sub: "Hassle-free"
              }
            ].map(({ icon: Icon, label, sub }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center text-center bg-muted/40 rounded-xl p-3 border border-border/50 gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-semibold text-foreground leading-tight", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground", children: sub })
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.specs_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionItem, { title: "Dimensions & Size", defaultOpen: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-muted-foreground w-1/2", children: "Length" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 font-semibold text-foreground", children: [
                    product.dimensions.length,
                    " cm"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-muted-foreground", children: "Width (Depth)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 font-semibold text-foreground", children: [
                    product.dimensions.width,
                    " cm"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-muted-foreground", children: "Height" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 font-semibold text-foreground", children: [
                    product.dimensions.height,
                    " cm"
                  ] })
                ] })
              ] }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionItem, { title: "Materials & Construction", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
                  "Upholstery:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: product.material })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
                  "Frame:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Kiln-dried solid sheesham wood" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
                  "Filling:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "High-density foam (35 kg/m³) + sinuous spring base" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
                  "Legs:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Solid teak with matte finish" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionItem, { title: "Care Instructions", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Vacuum regularly with a soft brush attachment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Spot clean with a dry cloth; avoid soaking" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Keep away from direct sunlight to preserve colour" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Professional cleaning recommended annually" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionItem, { title: "Warranty & Returns", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "5-year structural warranty against manufacturing defects" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "1-year fabric warranty against pilling and seam breakage" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "30-day returns — full refund if product is unused and in original packaging" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Free pickup for returns across all major Indian cities" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionItem, { title: "Delivery & Installation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Free white-glove delivery + professional assembly included" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Estimated delivery: 7–14 business days" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Delivery available across 200+ Indian cities" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Track your order via SMS + email updates" })
              ] }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-20", "data-ocid": "product_detail.reviews_section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-6", children: "Customer Reviews" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-4 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-5xl text-foreground", children: product.rating.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex mb-1", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: `h-5 w-5 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted fill-muted"}`
                    },
                    i
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                    product.reviewCount.toLocaleString("en-IN"),
                    " reviews"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ratingDist.map(({ stars, count }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                RatingBar,
                {
                  stars,
                  count,
                  total: MOCK_REVIEWS.length
                },
                stars
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground", children: [
                  MOCK_REVIEWS.length,
                  " reviews"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-2",
                    "data-ocid": "product_detail.review_sort",
                    children: ["recent", "helpful"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setReviewSort(s),
                        className: `px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-smooth capitalize ${reviewSort === s ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`,
                        "data-ocid": `product_detail.sort_${s}`,
                        children: s === "recent" ? "Most Recent" : "Most Helpful"
                      },
                      s
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: visibleReviews.map((review) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review }, review.id)) }),
              MOCK_REVIEWS.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowAllReviews((v) => !v),
                  className: "mt-6 text-sm font-body font-semibold text-primary hover:text-primary/80 transition-colors underline-offset-2 hover:underline",
                  "data-ocid": "product_detail.show_all_reviews",
                  children: showAllReviews ? "Show fewer reviews" : `Show all ${MOCK_REVIEWS.length} reviews`
                }
              )
            ] })
          ] })
        ] }),
        related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-20", "data-ocid": "product_detail.related_section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground", children: "You May Also Like" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => scrollRelated("left"),
                  "aria-label": "Scroll related products left",
                  className: "h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-smooth",
                  "data-ocid": "product_detail.related_prev",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => scrollRelated("right"),
                  "aria-label": "Scroll related products right",
                  className: "h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-smooth",
                  "data-ocid": "product_detail.related_next",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              ref: relatedScrollRef,
              className: "flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory",
              "data-ocid": "product_detail.related_list",
              children: related.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "snap-start", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RelatedCard, { product: p }) }, p.id))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/products",
              className: "mt-6 inline-flex items-center gap-2 text-sm font-body font-semibold text-primary hover:text-primary/80 transition-colors",
              "data-ocid": "product_detail.view_all_link",
              children: [
                "View all collections ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
              ]
            }
          )
        ] })
      ] })
    }
  );
}
export {
  ProductDetailPage as default
};
