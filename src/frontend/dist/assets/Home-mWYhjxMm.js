import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, P as Package } from "./index-CIMw5PEL.js";
import { P as ProductCard } from "./ProductCard-DcX5Peiw.js";
import { I as Input } from "./input-RG8-X8Gn.js";
import { u as useProducts } from "./useProducts-Dhx4fC6c.js";
import { m as motion } from "./proxy-Cr7JZej5.js";
import { A as ArrowRight } from "./arrow-right-TtRqnFg7.js";
import { T as Truck } from "./truck-CAWieSzw.js";
import { C as CreditCard } from "./credit-card-D_hT1BIl.js";
import { S as Shield } from "./shield-CF2vHv0i.js";
import { C as CircleCheck } from "./circle-check-B9d1AGet.js";
import { C as Clock } from "./clock-DuEx-UrZ.js";
import { S as Star } from "./star-CQl647UW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi"
    }
  ]
];
const Wrench = createLucideIcon("wrench", __iconNode);
const COLLECTION_CATEGORIES = [
  {
    id: "col-1",
    label: "Accent Chairs",
    subtitle: "Bold statements",
    image: "/assets/generated/category-accent-chair.dim_600x600.jpg",
    tag: "New arrivals"
  },
  {
    id: "col-2",
    label: "2-Seater Sofas",
    subtitle: "Intimate comfort",
    image: "/assets/generated/category-2seater-sofa.dim_600x600.jpg",
    tag: "Bestseller"
  },
  {
    id: "col-3",
    label: "3-Seater Sofas",
    subtitle: "Family favourites",
    image: "/assets/generated/category-3seater-sofa.dim_600x600.jpg",
    tag: "Premium"
  },
  {
    id: "col-4",
    label: "L-Shape Sectionals",
    subtitle: "Living large",
    image: "/assets/generated/category-lshaped-sectional.dim_600x600.jpg",
    tag: "Top rated"
  }
];
const WHY_US = [
  {
    id: "wu-1",
    icon: Truck,
    title: "Free White Glove Delivery",
    body: "Complimentary delivery and in-room placement on all orders above ₹50,000 across 50+ cities."
  },
  {
    id: "wu-2",
    icon: CreditCard,
    title: "Easy EMI Options",
    body: "No-cost EMI up to 24 months via UPI, credit cards, and BNPL partners including ZestMoney."
  },
  {
    id: "wu-3",
    icon: Shield,
    title: "5-Year Warranty",
    body: "Every piece is backed by our comprehensive 5-year warranty covering frame, cushion, and fabric."
  },
  {
    id: "wu-4",
    icon: Wrench,
    title: "Expert Setup Service",
    body: "Our trained technicians assemble, place, and style your furniture — no extra charge."
  }
];
const TESTIMONIALS = [
  {
    id: "t-1",
    name: "Priya Menon",
    city: "Bengaluru",
    rating: 5,
    text: "The AURA Modular Sofa is exactly what our living room needed. Delivery was on time and the setup team was phenomenal. Absolutely worth every rupee."
  },
  {
    id: "t-2",
    name: "Rahul Sharma",
    city: "Mumbai",
    rating: 5,
    text: "Ordered the VALOR Leather Sofa and I'm blown away. The quality rivals anything I've seen in European furniture stores. Nidra Living has raised the bar."
  },
  {
    id: "t-3",
    name: "Ananya Singh",
    city: "Delhi",
    rating: 5,
    text: "Their no-cost EMI made it possible to get the SERENE Sectional we always dreamed of. Customer support was responsive throughout."
  }
];
const BRAND_FEATURES = [
  { icon: Sparkles, label: "Handcrafted in India" },
  { icon: Package, label: "Premium materials" },
  { icon: CircleCheck, label: "Quality certified" },
  { icon: Clock, label: "Delivered in 7–14 days" }
];
function Home() {
  const { featuredProducts } = useProducts();
  const [email, setEmail] = reactExports.useState("");
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-16 lg:pb-0", "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[88vh] flex items-end overflow-hidden",
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-sofa-lifestyle.dim_1600x800.jpg",
              alt: "The Indigo Collection — Nidra Living",
              className: "absolute inset-0 w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/55 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container mx-auto px-4 pb-16 lg:pb-24 pt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 32 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
              className: "max-w-xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 font-body text-[11px] tracking-[0.22em] uppercase mb-3", children: "The Indigo Collection" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-foreground leading-[1.08] mb-6", children: "Elevate Your Home with Contemporary Comfort" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 font-body text-base mb-8 max-w-sm leading-relaxed", children: "Premium handcrafted sofas and sectionals designed for the modern Indian living room." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", "data-ocid": "home.hero_shop_cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-display font-semibold tracking-wide uppercase text-sm h-12 px-8",
                      children: [
                        "Shop Collection",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "lg",
                      variant: "outline",
                      className: "border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-display uppercase text-sm tracking-wide h-12",
                      onClick: () => {
                        var _a;
                        (_a = document.getElementById("trending")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                      },
                      "data-ocid": "home.hero_trending_cta",
                      children: "Trending Now"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4", children: [
                  { icon: Truck, label: "Free delivery above ₹50,000" },
                  { icon: CreditCard, label: "No-cost EMI" },
                  { icon: Shield, label: "5-year warranty" }
                ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 text-primary-foreground/75",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "h-3.5 w-3.5 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body", children: t.label })
                    ]
                  },
                  t.label
                )) })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute bottom-4 right-4 z-10 text-primary-foreground/45 text-[10px] font-body italic", children: "Serene Indigo Sectional Sofa" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 lg:py-24 bg-background",
        "data-ocid": "home.collections_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2", children: "Curated for you" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl lg:text-4xl text-foreground", children: "Shop by Collection" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4", children: COLLECTION_CATEGORIES.map((cat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: idx * 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/products",
                  className: "group relative block overflow-hidden rounded-xl aspect-square bg-muted shadow-card hover:shadow-elevated transition-smooth",
                  "data-ocid": `home.collection_card.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: cat.image,
                        alt: cat.label,
                        className: "w-full h-full object-cover group-hover:scale-105 transition-smooth"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-body font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide", children: cat.tag }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/65 text-[10px] font-body uppercase tracking-wider mb-0.5", children: cat.subtitle }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-primary-foreground text-sm sm:text-base leading-tight", children: cat.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-smooth", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/90 text-xs font-body", children: "Explore" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 text-primary-foreground/90" })
                      ] })
                    ] })
                  ]
                }
              )
            },
            cat.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "trending",
        className: "py-16 lg:py-24 bg-muted/30",
        "data-ocid": "home.trending_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "flex items-end justify-between mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2", children: "Most loved" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl lg:text-4xl text-foreground", children: "Trending Now" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/products",
                    className: "hidden sm:flex items-center gap-1.5 text-primary font-body text-sm hover:gap-3 transition-all",
                    "data-ocid": "home.view_all_link",
                    children: [
                      "View all ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5", children: featuredProducts.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: idx * 0.08 },
              "data-ocid": `home.trending_item.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
            },
            product.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8 sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", "data-ocid": "home.mobile_view_all_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "w-full", children: [
            "View All Products",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
          ] }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 lg:py-24 bg-background",
        "data-ocid": "home.why_us_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2", children: "The Nidra promise" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl lg:text-4xl text-foreground", children: "Why Shop With Us" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: WHY_US.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.95 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: idx * 0.1 },
              className: "bg-card rounded-xl p-6 border border-border shadow-subtle text-center group hover:shadow-card transition-smooth",
              "data-ocid": `home.why_us_card.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground mb-2", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground leading-relaxed", children: item.body })
              ]
            },
            item.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 lg:py-24 bg-primary overflow-hidden",
        "data-ocid": "home.brand_story_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -32 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.7 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/60 font-body text-[11px] tracking-[0.2em] uppercase mb-3", children: "Our story" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-3xl lg:text-4xl text-primary-foreground leading-tight mb-6", children: [
                  "Born in India,",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "Built for India"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/75 font-body text-base leading-relaxed mb-5", children: "Nidra Living was founded in Bengaluru with a single mission: to bring world-class furniture craftsmanship to Indian homes at honest prices. Every piece is designed in our in-house studio and crafted by master artisans using sustainably sourced materials." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/75 font-body text-base leading-relaxed mb-8", children: "We believe your home is an extension of who you are. That's why we obsess over every detail — from foam density to precision stitching — so you never have to compromise." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mb-8", children: [
                  { value: "50,000+", label: "Happy homes" },
                  { value: "50+", label: "Cities served" },
                  { value: "4.8★", label: "Avg. rating" }
                ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-primary-foreground", children: stat.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/60 text-xs font-body mt-0.5", children: stat.label })
                ] }, stat.label)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", "data-ocid": "home.brand_story_cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
                    children: [
                      "Explore our craft",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                    ]
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: 32 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.7, delay: 0.15 },
              className: "grid grid-cols-2 gap-3",
              children: BRAND_FEATURES.map((feat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-primary-foreground/10 rounded-xl p-5 border border-primary-foreground/10",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(feat.icon, { className: "h-6 w-6 text-accent mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-primary-foreground", children: feat.label })
                  ]
                },
                feat.label
              ))
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 lg:py-24 bg-muted/30",
        "data-ocid": "home.testimonials_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2", children: "Customer love" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl lg:text-4xl text-foreground", children: "What Our Customers Say" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: TESTIMONIALS.map((t, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: idx * 0.1 },
              className: "bg-card rounded-xl p-6 border border-border shadow-subtle",
              "data-ocid": `home.testimonial_card.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex mb-3", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: `h-4 w-4 ${s <= t.rating ? "fill-accent text-accent" : "fill-muted text-muted"}`
                  },
                  s
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-foreground/80 leading-relaxed mb-4 italic", children: [
                  '"',
                  t.text,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: t.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: t.city })
                ] })
              ]
            },
            t.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 lg:py-20 bg-background border-t border-border",
        "data-ocid": "home.newsletter_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-xl text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2", children: "Stay in the loop" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl lg:text-3xl text-foreground mb-3", children: "Design Inspiration, Delivered" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mb-8 leading-relaxed", children: "Subscribe for exclusive offers, new collection launches, styling tips and early access to sales. No spam, ever." }),
              subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.9 },
                  animate: { opacity: 1, scale: 1 },
                  className: "flex items-center justify-center gap-2 text-accent font-body py-4",
                  "data-ocid": "home.newsletter_success_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "You're subscribed! Welcome to the Nidra community." })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: handleSubscribe,
                  className: "flex gap-2",
                  "data-ocid": "home.newsletter_form",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "email",
                        placeholder: "Enter your email address",
                        value: email,
                        onChange: (e) => setEmail(e.target.value),
                        required: true,
                        className: "flex-1 bg-card border-border",
                        "data-ocid": "home.newsletter_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "submit",
                        className: "shrink-0 font-display uppercase tracking-wide text-xs",
                        "data-ocid": "home.newsletter_submit_button",
                        children: "Subscribe"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-body mt-3", children: "Unsubscribe at any time. We respect your privacy." })
            ]
          }
        ) })
      }
    )
  ] });
}
export {
  Home as default
};
