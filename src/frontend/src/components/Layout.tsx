import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { Link, useLocation, useRouter } from "@tanstack/react-router";
import {
  Heart,
  Menu,
  Package,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

const NAV_LINKS = [
  { label: "Collections", href: "/products" },
  { label: "Sectionals", href: "/products" },
  { label: "Sofas", href: "/products" },
  { label: "Accent Chairs", href: "/products" },
];

const FOOTER_LINKS = {
  Shop: [
    { label: "All Collections", href: "/products" },
    { label: "Sectionals", href: "/products" },
    { label: "Sofas", href: "/products" },
    { label: "Accent Chairs", href: "/products" },
    { label: "Ottomans", href: "/products" },
  ],
  Help: [
    { label: "Gifting", href: "/products" },
    { label: "Care Guide", href: "/products" },
    { label: "Warranty", href: "/products" },
    { label: "Returns", href: "/products" },
    { label: "Contact Us", href: "/products" },
  ],
  Company: [
    { label: "About Us", href: "/products" },
    { label: "Showrooms", href: "/products" },
    { label: "Careers", href: "/products" },
    { label: "Press", href: "/products" },
  ],
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems } = useCart();
  const { isAuthenticated, isInitializing, isLoggingIn, login, logout } =
    useAuth();
  const location = useLocation();
  const router = useRouter();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on navigation — compare via ref to avoid linter false-positive
  if (prevPathRef.current !== location.pathname) {
    prevPathRef.current = location.pathname;
    setIsMobileMenuOpen(false);
  }

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-50 bg-card border-b transition-smooth ${isScrolled ? "shadow-subtle" : ""}`}
        data-ocid="header"
      >
        {/* Top announcement bar */}
        <div className="bg-primary text-primary-foreground text-center py-2 text-xs font-body tracking-wide">
          Free delivery on orders above ₹50,000 · EMI available · 5-year
          warranty
        </div>

        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1 shrink-0"
            data-ocid="header.logo_link"
          >
            <span className="font-display font-bold text-xl text-foreground tracking-tight">
              NIDRA
            </span>
            <span className="font-display font-light text-sm text-muted-foreground tracking-widest mt-0.5">
              LIVING
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-6"
            data-ocid="header.desktop_nav"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href as "/"}
                className="text-sm font-body text-foreground/80 hover:text-primary transition-colors"
                data-ocid="header.nav_link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search products"
              data-ocid="header.search_button"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Wishlist */}
            <Link to="/wishlist" data-ocid="header.wishlist_link">
              <Button variant="ghost" size="icon" aria-label="Wishlist">
                <Heart className="h-5 w-5" />
              </Button>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative" data-ocid="header.cart_link">
              <Button variant="ghost" size="icon" aria-label="Shopping cart">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                    data-ocid="header.cart_badge"
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="flex items-center gap-1">
                <Link to="/profile" data-ocid="header.profile_link">
                  <Button variant="ghost" size="icon" aria-label="Profile">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="hidden sm:flex text-xs"
                  data-ocid="header.logout_button"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isInitializing || isLoggingIn}
                className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90 text-xs"
                data-ocid="header.login_button"
              >
                {isInitializing
                  ? "Loading..."
                  : isLoggingIn
                    ? "Signing in..."
                    : "Sign In"}
              </Button>
            )}

            {/* Mobile hamburger */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                  data-ocid="header.mobile_menu_button"
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-72 bg-card"
                data-ocid="header.mobile_menu"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-bold text-lg">
                      NIDRA LIVING
                    </span>
                  </div>

                  <nav className="flex flex-col gap-1">
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.label}
                        to={link.href as "/"}
                        className="px-3 py-3 rounded-md text-foreground hover:bg-muted transition-colors font-body"
                        data-ocid="header.mobile_nav_link"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  <Separator className="my-4" />

                  <div className="flex flex-col gap-2">
                    <Link
                      to="/cart"
                      className="px-3 py-3 rounded-md hover:bg-muted flex items-center gap-3"
                      data-ocid="header.mobile_cart_link"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span className="font-body">
                        Cart {totalItems > 0 && `(${totalItems})`}
                      </span>
                    </Link>
                    <Link
                      to="/wishlist"
                      className="px-3 py-3 rounded-md hover:bg-muted flex items-center gap-3"
                      data-ocid="header.mobile_wishlist_link"
                    >
                      <Heart className="h-4 w-4" />
                      <span className="font-body">Wishlist</span>
                    </Link>
                    {isAuthenticated ? (
                      <>
                        <Link
                          to="/profile"
                          className="px-3 py-3 rounded-md hover:bg-muted flex items-center gap-3"
                          data-ocid="header.mobile_profile_link"
                        >
                          <User className="h-4 w-4" />
                          <span className="font-body">My Profile</span>
                        </Link>
                        <Link
                          to="/orders"
                          className="px-3 py-3 rounded-md hover:bg-muted flex items-center gap-3"
                          data-ocid="header.mobile_orders_link"
                        >
                          <Package className="h-4 w-4" />
                          <span className="font-body">My Orders</span>
                        </Link>
                        <Button
                          variant="outline"
                          onClick={logout}
                          className="mt-2"
                          data-ocid="header.mobile_logout_button"
                        >
                          Logout
                        </Button>
                      </>
                    ) : (
                      <Button
                        onClick={login}
                        disabled={isInitializing || isLoggingIn}
                        className="mt-2 bg-primary text-primary-foreground"
                        data-ocid="header.mobile_login_button"
                      >
                        Sign In
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Search bar dropdown */}
        {isSearchOpen && (
          <div className="border-t bg-card px-4 py-3">
            <div className="container mx-auto">
              <div className="relative max-w-lg mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search sofas, sectionals, accent chairs..."
                  className="w-full pl-10 pr-4 py-2.5 bg-muted rounded-lg border-0 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
                  data-ocid="header.search_input"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const val = (e.target as HTMLInputElement).value;
                      if (val) {
                        window.location.href = `/products?search=${encodeURIComponent(val)}`;
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1" data-ocid="main_content">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t shadow-elevated flex items-center justify-around h-16 px-2"
        data-ocid="mobile_bottom_nav"
        aria-label="Mobile navigation"
      >
        <Link
          to="/"
          className="flex flex-col items-center gap-0.5 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
          data-ocid="mobile_nav.home_link"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <title>Home</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H15.75v-6H8.25v6H3.75A.75.75 0 013 21V9.75z"
            />
          </svg>
          <span className="text-[10px] font-body">Home</span>
        </Link>
        <Link
          to="/products"
          className="flex flex-col items-center gap-0.5 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
          data-ocid="mobile_nav.products_link"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <title>Shop</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
            />
          </svg>
          <span className="text-[10px] font-body">Shop</span>
        </Link>
        <Link
          to="/cart"
          className="relative flex flex-col items-center gap-0.5 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
          data-ocid="mobile_nav.cart_link"
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <span className="absolute top-1 right-2 h-4 w-4 bg-primary text-primary-foreground rounded-full text-[9px] flex items-center justify-center font-bold">
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
          <span className="text-[10px] font-body">Cart</span>
        </Link>
        <Link
          to="/wishlist"
          className="flex flex-col items-center gap-0.5 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
          data-ocid="mobile_nav.wishlist_link"
        >
          <Heart className="h-5 w-5" />
          <span className="text-[10px] font-body">Saved</span>
        </Link>
        <button
          type="button"
          onClick={
            isAuthenticated ? () => router.navigate({ to: "/profile" }) : login
          }
          className="flex flex-col items-center gap-0.5 py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
          data-ocid="mobile_nav.profile_button"
        >
          <User className="h-5 w-5" />
          <span className="text-[10px] font-body">
            {isAuthenticated ? "Profile" : "Sign In"}
          </span>
        </button>
      </nav>

      {/* Footer */}
      <footer
        className="bg-primary text-primary-foreground pb-20 lg:pb-0"
        data-ocid="footer"
      >
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-display font-bold text-2xl tracking-tight">
                  NIDRA
                </span>
                <span className="font-display font-light text-sm tracking-widest opacity-70">
                  LIVING
                </span>
              </div>
              <p className="text-sm opacity-75 font-body leading-relaxed mb-6 max-w-xs">
                Crafting premium furniture for the modern Indian home. Each
                piece is designed to elevate your everyday living experience.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Facebook"
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  data-ocid="footer.facebook_link"
                >
                  <SiFacebook className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  data-ocid="footer.instagram_link"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch us on YouTube"
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  data-ocid="footer.youtube_link"
                >
                  <SiYoutube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(FOOTER_LINKS).map(([section, links]) => (
              <div key={section}>
                <h4 className="font-display font-semibold text-sm tracking-wider mb-4 opacity-90">
                  {section.toUpperCase()}
                </h4>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href as "/"}
                        className="text-sm opacity-65 hover:opacity-100 transition-opacity font-body"
                        data-ocid="footer.nav_link"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Separator className="bg-primary-foreground/20 mb-8" />

          {/* Payment methods */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs opacity-60 font-body mb-2">WE ACCEPT</p>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  "UPI",
                  "GPay",
                  "PhonePe",
                  "Paytm",
                  "RuPay",
                  "VISA",
                  "Mastercard",
                  "Amex",
                ].map((method) => (
                  <span
                    key={method}
                    className="bg-primary-foreground/10 border border-primary-foreground/20 rounded px-2 py-1 text-xs font-mono opacity-80"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-xs opacity-50 font-body text-right">
              <p>
                © {year}. Built with love using{" "}
                <a
                  href={caffeineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:opacity-80"
                >
                  caffeine.ai
                </a>
              </p>
              <p className="mt-1">
                Nidra Living · Bengaluru, India · hello@nidraliving.in
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
