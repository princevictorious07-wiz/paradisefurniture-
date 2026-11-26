import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Menu, ShoppingBag, X } from 'lucide-react';
import {
  FURNITURE_CATALOG,
  HERO_IMAGE,
  formatNaira,
  type FurnitureCategory,
  type FurnitureProduct,
} from './data/furniture';
import { ResilientImage } from './components/ResilientImage';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';

type FilterTab = 'All' | FurnitureCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const FILTER_TABS: FilterTab[] = [
  'All',
  'Living Room',
  'Dining',
  'Bedroom',
  'Workspace',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<FurnitureProduct | null>(null);
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Consultation request form state
  const [consultName, setConsultName] = useState('');
  const [consultPhone, setConsultPhone] = useState('');
  const [consultNotes, setConsultNotes] = useState('');
  const [consultError, setConsultError] = useState('');
  const [consultSuccess, setConsultSuccess] = useState<{
    name: string;
    phone: string;
    referenceId: string;
  } | null>(null);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalCartValue = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? FURNITURE_CATALOG
        : FURNITURE_CATALOG.filter((item) => item.category === activeCategory);

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortBy]);

  function scrollToSection(id: string) {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleAddToCart(product: FurnitureProduct, finish?: string) {
    const chosenFinish = finish || product.finishes[0];
    setCartItems((prev) => {
      const existing = prev.find(
        (entry) => entry.product.id === product.id && entry.finish === chosenFinish
      );
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id && entry.finish === chosenFinish
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, finish: chosenFinish, quantity: 1 }];
    });
    setRecentlyAdded(product.name);
    window.setTimeout(() => {
      setRecentlyAdded((current) => (current === product.name ? null : current));
    }, 2800);
  }

  function handleUpdateQuantity(productId: string, finish: string, delta: number) {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.finish === finish
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(productId: string, finish: string) {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.finish === finish))
    );
  }

  function handleClearCart() {
    setCartItems([]);
  }

  function handleConsultationSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = consultName.trim();
    const trimmedPhone = consultPhone.trim();

    if (trimmedName.length < 2) {
      setConsultError('Please enter your full name so we can address your request.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setConsultError('Please enter a valid phone number (at least 7 digits).');
      return;
    }

    setConsultError('');
    const referenceId = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setConsultSuccess({
      name: trimmedName,
      phone: trimmedPhone,
      referenceId,
    });
    setConsultName('');
    setConsultPhone('');
    setConsultNotes('');
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#18181B]">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E6E2D8] bg-[#FAFAF8]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
          >
            Prince Best Furniture
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524E48]"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('products');
              }}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Collection
            </a>
            <a
              href="#reserve"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('reserve');
              }}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Order
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping cart with ${totalCartCount} items`}
              className="inline-flex items-center gap-2 rounded-md bg-[#18181B] px-4 py-2 text-xs font-medium text-white hover:bg-[#2E2C29] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5A2B]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cart</span>
              <span className="font-mono-tabular">({totalCartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E6E2D8] bg-white text-[#18181B] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#E6E2D8] bg-[#FAFAF8] px-4 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1 text-sm font-medium text-[#524E48]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('home');
                  }}
                  className="block rounded-md px-3 py-2.5 hover:bg-[#F3F1EC] hover:text-[#18181B]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('products');
                  }}
                  className="block rounded-md px-3 py-2.5 hover:bg-[#F3F1EC] hover:text-[#18181B]"
                >
                  Collection
                </a>
              </li>
              <li>
                <a
                  href="#reserve"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('reserve');
                  }}
                  className="block rounded-md px-3 py-2.5 hover:bg-[#F3F1EC] hover:text-[#18181B]"
                >
                  Order
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="block rounded-md px-3 py-2.5 hover:bg-[#F3F1EC] hover:text-[#18181B]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Section 1: Hero */}
        <section id="home" className="border-b border-[#E6E2D8]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-medium tracking-wide text-[#8B5A2B]">
                  Wukari Showroom · Taraba State
                </p>

                <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#18181B] sm:text-5xl text-balance">
                  Elegance for Your Space
                </h1>

                <p className="mt-5 max-w-md text-base leading-relaxed text-[#524E48]">
                  Premium Quality Furniture Designed for Comfort and Style. Crafted from seasoned Nigerian hardwood and tailored upholstery for enduring homes and executive interiors.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('products')}
                    className="rounded-md bg-[#8B5A2B] px-6 py-3 text-sm font-medium text-white hover:bg-[#734922] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5A2B]"
                  >
                    Explore Collection
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('reserve')}
                    className="rounded-md border border-[#D8D3C8] bg-white px-5 py-3 text-sm font-medium text-[#18181B] hover:border-[#8B5A2B] transition-colors whitespace-nowrap shrink-0"
                  >
                    Request Consultation
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden rounded-lg bg-[#F3F1EC] border border-[#E6E2D8]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Sunlit living room furnished with a sculptural cream bouclé sofa and solid walnut coffee table from Prince Best Furniture"
                    className="h-full w-full object-cover"
                    fallbackLabel="Prince Best Furniture Showcase"
                  />
                </div>
              </div>
            </div>

            {/* 4-Column Craftsmanship Strip Below Hero Split */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E6E2D8] pt-8 sm:grid-cols-4">
              <div>
                <p className="text-sm font-semibold text-[#18181B]">Seasoned Timber</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B655D]">
                  Kiln-dried mahogany, teak, and walnut joinery
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">Tailored Finishes</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B655D]">
                  Custom upholstery and dimensions on request
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">Transparent Pricing</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B655D]">
                  Direct workshop rates in Naira with zero hidden fees
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">Taraba Delivery</p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B655D]">
                  Complimentary Wukari delivery on orders over ₦500,000
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection */}
        <section id="products" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 border-b border-[#E6E2D8] pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#18181B]">
                  Our Collection
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#524E48]">
                  Every piece is built to order or ready in our Wukari showroom. Select a piece to inspect dimensions and finish options.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Interactive Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter collection by room"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F3F1EC] p-1"
                >
                  {FILTER_TABS.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === category}
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        activeCategory === category
                          ? 'bg-white text-[#18181B] shadow-sm'
                          : 'text-[#524E48] hover:text-[#18181B]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <label htmlFor="sort-select" className="sr-only">
                  Sort furniture collection
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-md border border-[#D8D3C8] bg-white px-3 py-2 text-xs font-medium text-[#18181B] focus:border-[#8B5A2B] focus:outline-none"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Live Cart Feedback Banner (only visible right after adding an item) */}
            {recentlyAdded && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#8B5A2B]/30 bg-[#8B5A2B]/5 px-4 py-3 text-sm"
              >
                <span className="text-[#18181B]">
                  Added <strong>{recentlyAdded}</strong> to your cart ({totalCartCount}{' '}
                  {totalCartCount === 1 ? 'item' : 'items'} ·{' '}
                  <span className="font-mono-tabular font-semibold">
                    {formatNaira(totalCartValue)}
                  </span>
                  ).
                </span>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="text-xs font-semibold text-[#8B5A2B] hover:underline whitespace-nowrap"
                >
                  View Shopping Cart
                </button>
              </div>
            )}

            {/* 3-Column Product Grid */}
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-lg border border-[#E6E2D8] bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="block w-full aspect-[4/3] overflow-hidden bg-[#F3F1EC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5A2B]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-5">
                      {/* Clean unboxed metadata */}
                      <div className="flex items-center gap-2 text-xs text-[#6B655D]">
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.availability}</span>
                      </div>

                      <h3 className="mt-2 text-base font-semibold text-[#18181B] leading-snug">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="text-left hover:text-[#8B5A2B] transition-colors"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-1 text-xs text-[#6B655D]">
                        {product.material}
                      </p>
                      <p className="mt-0.5 font-mono-tabular text-xs text-[#8C857B]">
                        {product.dimensions}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#F0EDE6] px-5 py-4 bg-[#FAF9F6]">
                    <span className="font-mono-tabular text-[15px] font-semibold text-[#18181B]">
                      {formatNaira(product.price)}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="rounded-md px-3 py-2 text-xs font-medium text-[#524E48] hover:bg-[#EFECE4] hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="rounded-md bg-[#18181B] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#8B5A2B] transition-colors whitespace-nowrap shrink-0"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Shopping Cart Summary + Consultation Request */}
        <section
          id="reserve"
          className="border-t border-[#E6E2D8] bg-[#F3F1EC] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Showroom Craftsmanship & Live Cart Summary */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#18181B]">
                    Request a Consultation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#524E48]">
                    Need custom measurements for a residence, campus office, or hospitality suite? Leave your contact details and our Wukari workshop team will call you within one business day.
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-[#DFDBD0] pt-6 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-[#6B655D]">Showroom Location</dt>
                      <dd className="mt-0.5 text-[#18181B]">
                        Along Katsina Ala Road, Federal University Wukari, Taraba State.
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#6B655D]">Workshop Hours</dt>
                      <dd className="mt-0.5 text-[#18181B]">
                        Monday – Saturday, 8:30 AM – 6:00 PM
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Live Shopping Cart Summary Box */}
                <div className="rounded-lg border border-[#DFDBD0] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#18181B]">
                      Current Shopping Cart
                    </h3>
                    <span className="font-mono-tabular text-xs font-medium text-[#6B655D]">
                      {totalCartCount} {totalCartCount === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  {cartItems.length === 0 ? (
                    <p className="mt-2 text-xs text-[#6B655D]">
                      No furniture selected yet. Add pieces from the collection above to calculate your total.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2 border-t border-[#F0EDE6] pt-3">
                      {cartItems.map((item) => (
                        <div
                          key={`${item.product.id}-${item.finish}`}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="truncate text-[#524E48]">
                            {item.quantity}× {item.product.name}
                          </span>
                          <span className="font-mono-tabular font-medium text-[#18181B] shrink-0">
                            {formatNaira(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-[#E6E2D8] pt-3">
                    <span className="text-xs font-medium text-[#524E48]">Estimated Total</span>
                    <span className="font-mono-tabular text-base font-semibold text-[#18181B]">
                      {formatNaira(totalCartValue)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="mt-4 w-full rounded-md border border-[#18181B] bg-white px-4 py-2 text-xs font-medium text-[#18181B] hover:bg-[#18181B] hover:text-white transition-colors whitespace-nowrap"
                  >
                    {cartItems.length > 0 ? 'Review Cart & Checkout' : 'Open Shopping Cart'}
                  </button>
                </div>
              </div>

              {/* Right Column: Debugged Consultation Form */}
              <div className="lg:col-span-7">
                <div className="rounded-lg border border-[#E6E2D8] bg-white p-6 sm:p-8 shadow-sm">
                  {consultSuccess ? (
                    <div className="py-6">
                      <div className="flex items-center gap-2.5 text-[#2E5A36]">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="text-sm font-semibold">
                          Consultation Request Received · {consultSuccess.referenceId}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#18181B]">
                        Thank you, {consultSuccess.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#524E48]">
                        Our furniture specialist in Wukari has logged your inquiry and will reach out on{' '}
                        <span className="font-mono-tabular font-medium text-[#18181B]">
                          {consultSuccess.phone}
                        </span>{' '}
                        to discuss finishes, sizing, and delivery scheduling.
                      </p>
                      <button
                        type="button"
                        onClick={() => setConsultSuccess(null)}
                        className="mt-6 rounded-md bg-[#18181B] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#2E2C29] transition-colors whitespace-nowrap"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleConsultationSubmit} noValidate className="space-y-5">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#18181B]">
                          Schedule a Call or Showroom Visit
                        </h3>
                        <p className="mt-1 text-xs text-[#6B655D]">
                          Fill in your name and phone number to speak directly with our craftspeople.
                        </p>
                      </div>

                      {consultError && (
                        <div
                          role="alert"
                          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                        >
                          {consultError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-xs font-medium text-[#524E48] mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            value={consultName}
                            onChange={(e) => setConsultName(e.target.value)}
                            placeholder="Full Name"
                            required
                            className="w-full rounded-md border border-[#D8D3C8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#9A948A] focus:border-[#8B5A2B] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs font-medium text-[#524E48] mb-1.5"
                          >
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={consultPhone}
                            onChange={(e) => setConsultPhone(e.target.value)}
                            placeholder="Phone Number"
                            required
                            className="w-full rounded-md border border-[#D8D3C8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#9A948A] focus:border-[#8B5A2B] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="consult-notes"
                          className="block text-xs font-medium text-[#524E48] mb-1.5"
                        >
                          Project or Custom Sizing Notes (Optional)
                        </label>
                        <textarea
                          id="consult-notes"
                          name="notes"
                          rows={3}
                          value={consultNotes}
                          onChange={(e) => setConsultNotes(e.target.value)}
                          placeholder="Tell us which rooms you are furnishing, preferred wood tone, or custom measurements..."
                          className="w-full rounded-md border border-[#D8D3C8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#9A948A] focus:border-[#8B5A2B] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-[#6B655D]">
                          Direct workshop response · No obligation
                        </span>
                        <button
                          type="submit"
                          className="rounded-md bg-[#8B5A2B] px-6 py-3 text-sm font-medium text-white hover:bg-[#734922] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5A2B]"
                        >
                          Submit Request
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-[#E6E2D8] bg-[#18181B] text-[#E6E2D8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <p className="font-display text-lg font-semibold text-white">
                Prince Best Furniture
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A8A29E]">
                Handcrafted hardwood furniture designed for comfort, longevity, and refined spaces across Taraba State and beyond.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wide text-white">
                Showroom & Workshop
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#D6D3CE]">
                Along Katsina Ala Road, Federal University Wukari, Taraba State.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wide text-white">
                Direct Contact
              </p>
              <p className="mt-2 text-sm text-[#D6D3CE]">
                <a
                  href="mailto:princevictorious07@gmail.com"
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  princevictorious07@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-[#2E2C29] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A8A29E]">
            <p>© 2026 Prince Best Furniture. All rights reserved.</p>
            <p>Wukari, Taraba State</p>
          </div>
        </div>
      </footer>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseCollection={() => scrollToSection('products')}
      />

      {/* Product Detail Modal */}
      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
