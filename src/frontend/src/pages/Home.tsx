import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/hooks/useProducts";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Package,
  Shield,
  Sparkles,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// ─── Data ──────────────────────────────────────────────────────────────────

const COLLECTION_CATEGORIES = [
  {
    id: "col-1",
    label: "Accent Chairs",
    subtitle: "Bold statements",
    image: "/assets/generated/category-accent-chair.dim_600x600.jpg",
    tag: "New arrivals",
  },
  {
    id: "col-2",
    label: "2-Seater Sofas",
    subtitle: "Intimate comfort",
    image: "/assets/generated/category-2seater-sofa.dim_600x600.jpg",
    tag: "Bestseller",
  },
  {
    id: "col-3",
    label: "3-Seater Sofas",
    subtitle: "Family favourites",
    image: "/assets/generated/category-3seater-sofa.dim_600x600.jpg",
    tag: "Premium",
  },
  {
    id: "col-4",
    label: "L-Shape Sectionals",
    subtitle: "Living large",
    image: "/assets/generated/category-lshaped-sectional.dim_600x600.jpg",
    tag: "Top rated",
  },
];

const WHY_US = [
  {
    id: "wu-1",
    icon: Truck,
    title: "Free White Glove Delivery",
    body: "Complimentary delivery and in-room placement on all orders above ₹50,000 across 50+ cities.",
  },
  {
    id: "wu-2",
    icon: CreditCard,
    title: "Easy EMI Options",
    body: "No-cost EMI up to 24 months via UPI, credit cards, and BNPL partners including ZestMoney.",
  },
  {
    id: "wu-3",
    icon: Shield,
    title: "5-Year Warranty",
    body: "Every piece is backed by our comprehensive 5-year warranty covering frame, cushion, and fabric.",
  },
  {
    id: "wu-4",
    icon: Wrench,
    title: "Expert Setup Service",
    body: "Our trained technicians assemble, place, and style your furniture — no extra charge.",
  },
];

const TESTIMONIALS = [
  {
    id: "t-1",
    name: "Priya Menon",
    city: "Bengaluru",
    rating: 5,
    text: "The AURA Modular Sofa is exactly what our living room needed. Delivery was on time and the setup team was phenomenal. Absolutely worth every rupee.",
  },
  {
    id: "t-2",
    name: "Rahul Sharma",
    city: "Mumbai",
    rating: 5,
    text: "Ordered the VALOR Leather Sofa and I'm blown away. The quality rivals anything I've seen in European furniture stores. Nidra Living has raised the bar.",
  },
  {
    id: "t-3",
    name: "Ananya Singh",
    city: "Delhi",
    rating: 5,
    text: "Their no-cost EMI made it possible to get the SERENE Sectional we always dreamed of. Customer support was responsive throughout.",
  },
];

const BRAND_FEATURES = [
  { icon: Sparkles, label: "Handcrafted in India" },
  { icon: Package, label: "Premium materials" },
  { icon: CheckCircle2, label: "Quality certified" },
  { icon: Clock, label: "Delivered in 7–14 days" },
];

// ─── Page ───────────────────────────────────────────────────────────────────

export default function Home() {
  const { featuredProducts } = useProducts();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <div className="pb-16 lg:pb-0" data-ocid="home.page">
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[88vh] flex items-end overflow-hidden"
        data-ocid="home.hero_section"
      >
        <img
          src="/assets/generated/hero-sofa-lifestyle.dim_1600x800.jpg"
          alt="The Indigo Collection — Nidra Living"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />

        <div className="relative z-10 container mx-auto px-4 pb-16 lg:pb-24 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-xl"
          >
            <p className="text-primary-foreground/70 font-body text-[11px] tracking-[0.22em] uppercase mb-3">
              The Indigo Collection
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary-foreground leading-[1.08] mb-6">
              Elevate Your Home with Contemporary Comfort
            </h1>
            <p className="text-primary-foreground/80 font-body text-base mb-8 max-w-sm leading-relaxed">
              Premium handcrafted sofas and sectionals designed for the modern
              Indian living room.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="/products" data-ocid="home.hero_shop_cta">
                <Button
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-display font-semibold tracking-wide uppercase text-sm h-12 px-8"
                >
                  Shop Collection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-display uppercase text-sm tracking-wide h-12"
                onClick={() => {
                  document
                    .getElementById("trending")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="home.hero_trending_cta"
              >
                Trending Now
              </Button>
            </div>

            {/* Micro-trust row */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Truck, label: "Free delivery above ₹50,000" },
                { icon: CreditCard, label: "No-cost EMI" },
                { icon: Shield, label: "5-year warranty" },
              ].map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-2 text-primary-foreground/75"
                >
                  <t.icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="text-xs font-body">{t.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <p className="absolute bottom-4 right-4 z-10 text-primary-foreground/45 text-[10px] font-body italic">
          Serene Indigo Sectional Sofa
        </p>
      </section>

      {/* ── Collections Grid ──────────────────────────────────────── */}
      <section
        className="py-16 lg:py-24 bg-background"
        data-ocid="home.collections_section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2">
              Curated for you
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground">
              Shop by Collection
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {COLLECTION_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link
                  to="/products"
                  className="group relative block overflow-hidden rounded-xl aspect-square bg-muted shadow-card hover:shadow-elevated transition-smooth"
                  data-ocid={`home.collection_card.${idx + 1}`}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                  <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-body font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {cat.tag}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-primary-foreground/65 text-[10px] font-body uppercase tracking-wider mb-0.5">
                      {cat.subtitle}
                    </p>
                    <h3 className="font-display font-semibold text-primary-foreground text-sm sm:text-base leading-tight">
                      {cat.label}
                    </h3>
                    <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-smooth">
                      <span className="text-primary-foreground/90 text-xs font-body">
                        Explore
                      </span>
                      <ArrowRight className="h-3 w-3 text-primary-foreground/90" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Products ─────────────────────────────────────── */}
      <section
        id="trending"
        className="py-16 lg:py-24 bg-muted/30"
        data-ocid="home.trending_section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2">
                Most loved
              </p>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground">
                Trending Now
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-1.5 text-primary font-body text-sm hover:gap-3 transition-all"
              data-ocid="home.view_all_link"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                data-ocid={`home.trending_item.${idx + 1}`}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/products" data-ocid="home.mobile_view_all_link">
              <Button variant="outline" className="w-full">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Shop With Us ──────────────────────────────────────── */}
      <section
        className="py-16 lg:py-24 bg-background"
        data-ocid="home.why_us_section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2">
              The Nidra promise
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground">
              Why Shop With Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border shadow-subtle text-center group hover:shadow-card transition-smooth"
                data-ocid={`home.why_us_card.${idx + 1}`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-smooth">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-base text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm font-body text-muted-foreground leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand Story ───────────────────────────────────────────── */}
      <section
        className="py-16 lg:py-24 bg-primary overflow-hidden"
        data-ocid="home.brand_story_section"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-primary-foreground/60 font-body text-[11px] tracking-[0.2em] uppercase mb-3">
                Our story
              </p>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-primary-foreground leading-tight mb-6">
                Born in India,
                <br />
                Built for India
              </h2>
              <p className="text-primary-foreground/75 font-body text-base leading-relaxed mb-5">
                Nidra Living was founded in Bengaluru with a single mission: to
                bring world-class furniture craftsmanship to Indian homes at
                honest prices. Every piece is designed in our in-house studio
                and crafted by master artisans using sustainably sourced
                materials.
              </p>
              <p className="text-primary-foreground/75 font-body text-base leading-relaxed mb-8">
                We believe your home is an extension of who you are. That's why
                we obsess over every detail — from foam density to precision
                stitching — so you never have to compromise.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { value: "50,000+", label: "Happy homes" },
                  { value: "50+", label: "Cities served" },
                  { value: "4.8★", label: "Avg. rating" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display font-bold text-2xl text-primary-foreground">
                      {stat.value}
                    </p>
                    <p className="text-primary-foreground/60 text-xs font-body mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <Link to="/products" data-ocid="home.brand_story_cta">
                <Button
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Explore our craft
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="grid grid-cols-2 gap-3"
            >
              {BRAND_FEATURES.map((feat) => (
                <div
                  key={feat.label}
                  className="bg-primary-foreground/10 rounded-xl p-5 border border-primary-foreground/10"
                >
                  <feat.icon className="h-6 w-6 text-accent mb-3" />
                  <p className="font-display font-semibold text-sm text-primary-foreground">
                    {feat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────── */}
      <section
        className="py-16 lg:py-24 bg-muted/30"
        data-ocid="home.testimonials_section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2">
              Customer love
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-foreground">
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border shadow-subtle"
                data-ocid={`home.testimonial_card.${idx + 1}`}
              >
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${s <= t.rating ? "fill-accent text-accent" : "fill-muted text-muted"}`}
                    />
                  ))}
                </div>
                <p className="text-sm font-body text-foreground/80 leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs font-body text-muted-foreground">
                    {t.city}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ────────────────────────────────────────────── */}
      <section
        className="py-16 lg:py-20 bg-background border-t border-border"
        data-ocid="home.newsletter_section"
      >
        <div className="container mx-auto px-4 max-w-xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-2">
              Stay in the loop
            </p>
            <h2 className="font-display font-bold text-2xl lg:text-3xl text-foreground mb-3">
              Design Inspiration, Delivered
            </h2>
            <p className="text-muted-foreground font-body text-sm mb-8 leading-relaxed">
              Subscribe for exclusive offers, new collection launches, styling
              tips and early access to sales. No spam, ever.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-2 text-accent font-body py-4"
                data-ocid="home.newsletter_success_state"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-semibold">
                  You're subscribed! Welcome to the Nidra community.
                </span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex gap-2"
                data-ocid="home.newsletter_form"
              >
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-card border-border"
                  data-ocid="home.newsletter_input"
                />
                <Button
                  type="submit"
                  className="shrink-0 font-display uppercase tracking-wide text-xs"
                  data-ocid="home.newsletter_submit_button"
                >
                  Subscribe
                </Button>
              </form>
            )}
            <p className="text-[11px] text-muted-foreground font-body mt-3">
              Unsubscribe at any time. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
