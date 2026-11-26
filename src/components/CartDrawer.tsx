import { useState, type FormEvent } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, CheckCircle2 } from 'lucide-react';
import { formatNaira, type FurnitureProduct } from '../data/furniture';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  product: FurnitureProduct;
  finish: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, finish: string, delta: number) => void;
  onRemoveItem: (productId: string, finish: string) => void;
  onClearCart: () => void;
  onBrowseCollection: () => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  deliveryMethod: 'delivery' | 'pickup';
  total: number;
  itemCount: number;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCollection,
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee =
    deliveryMethod === 'pickup' || subtotal === 0 || subtotal >= 500000 ? 0 : 15000;
  const grandTotal = subtotal + deliveryFee;

  function handleCheckoutSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setCheckoutError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setCheckoutError('Please enter a valid phone number.');
      return;
    }
    if (deliveryMethod === 'delivery' && trimmedAddress.length < 5) {
      setCheckoutError('Please enter your delivery address in Taraba or nearby states.');
      return;
    }

    setCheckoutError('');
    const orderNumber = `PBF-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderNumber,
      customerName: trimmedName,
      phone: trimmedPhone,
      deliveryMethod,
      total: grandTotal,
      itemCount: totalCount,
    });
    onClearCart();
    setIsCheckingOut(false);
    setCustomerName('');
    setPhone('');
    setAddress('');
  }

  function handleCloseDrawer() {
    setConfirmedOrder(null);
    setIsCheckingOut(false);
    setCheckoutError('');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={handleCloseDrawer}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAFAF8] text-[#18181B] shadow-2xl border-l border-[#E6E2D8]">
        <div className="flex items-center justify-between border-b border-[#E6E2D8] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#8B5A2B]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[#18181B]">
              Shopping Cart
            </h2>
            {totalCount > 0 && (
              <span className="font-mono-tabular text-xs text-[#6B655D]">
                ({totalCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close shopping cart"
            className="flex h-10 w-10 items-center justify-center rounded-md text-[#5C5346] hover:bg-[#F3F1EC] hover:text-[#18181B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5A2B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="rounded-lg border border-[#E6E2D8] bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#2E5A36]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold">
                  Order #{confirmedOrder.orderNumber} Confirmed
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#524E48]">
                Thank you, <strong className="text-[#18181B]">{confirmedOrder.customerName}</strong>.
                We have received your order for {confirmedOrder.itemCount}{' '}
                {confirmedOrder.itemCount === 1 ? 'piece' : 'pieces'} and will call{' '}
                <span className="font-mono-tabular text-[#18181B]">
                  {confirmedOrder.phone}
                </span>{' '}
                shortly to schedule{' '}
                {confirmedOrder.deliveryMethod === 'pickup'
                  ? 'showroom pickup at Katsina Ala Road, Wukari'
                  : 'white-glove delivery'}.
              </p>
              <div className="mt-5 border-t border-[#E6E2D8] pt-4 flex items-center justify-between text-sm">
                <span className="text-[#6B655D]">Order Total (Pay on Delivery / Transfer)</span>
                <span className="font-mono-tabular font-semibold text-[#18181B]">
                  {formatNaira(confirmedOrder.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                  onBrowseCollection();
                }}
                className="mt-6 w-full rounded-md bg-[#18181B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2E2C29] transition-colors whitespace-nowrap"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-[#A8A095] mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-medium text-[#18181B]">
                Your cart is currently empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#6B655D]">
                Select handcrafted sofas, dining sets, or bedroom pieces from our collection to begin your order.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCollection();
                }}
                className="mt-6 rounded-md bg-[#8B5A2B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#734922] transition-colors whitespace-nowrap"
              >
                Explore Collection
              </button>
            </div>
          ) : isCheckingOut ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4" noValidate>
              <div className="flex items-center justify-between border-b border-[#E6E2D8] pb-3">
                <h3 className="text-sm font-semibold text-[#18181B]">
                  Delivery & Verification
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setIsCheckingOut(false);
                    setCheckoutError('');
                  }}
                  className="text-xs font-medium text-[#8B5A2B] hover:underline"
                >
                  Edit items
                </button>
              </div>

              {checkoutError && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {checkoutError}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#524E48] mb-1.5">
                  Fulfillment Option
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                      deliveryMethod === 'delivery'
                        ? 'border-[#8B5A2B] bg-[#8B5A2B]/10 text-[#5C3A1B]'
                        : 'border-[#E6E2D8] bg-white text-[#524E48] hover:border-[#C9C3B8]'
                    }`}
                  >
                    Home Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                      deliveryMethod === 'pickup'
                        ? 'border-[#8B5A2B] bg-[#8B5A2B]/10 text-[#5C3A1B]'
                        : 'border-[#E6E2D8] bg-white text-[#524E48] hover:border-[#C9C3B8]'
                    }`}
                  >
                    Wukari Pickup
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#524E48] mb-1">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Amina Danjuma"
                  required
                  className="w-full rounded-md border border-[#D8D3C8] bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#9A948A] focus:border-[#8B5A2B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#524E48] mb-1">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0803 000 0000"
                  required
                  className="w-full rounded-md border border-[#D8D3C8] bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#9A948A] focus:border-[#8B5A2B] focus:outline-none"
                />
              </div>

              {deliveryMethod === 'delivery' && (
                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-[#524E48] mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, town, and landmark (e.g. Wukari, Jalingo, Takum)"
                    required
                    className="w-full rounded-md border border-[#D8D3C8] bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#9A948A] focus:border-[#8B5A2B] focus:outline-none"
                  />
                </div>
              )}

              <p className="text-xs leading-relaxed text-[#6B655D]">
                Payment is confirmed via bank transfer or cash on delivery after our Wukari workshop verifies your pieces.
              </p>

              <button
                type="submit"
                className="w-full rounded-md bg-[#8B5A2B] px-4 py-3 text-sm font-medium text-white hover:bg-[#734922] transition-colors whitespace-nowrap"
              >
                Confirm Order · {formatNaira(grandTotal)}
              </button>
            </form>
          ) : (
            <ul className="divide-y divide-[#E6E2D8]">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.finish}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#F3F1EC]">
                    <ResilientImage
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#18181B] truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#6B655D] mt-0.5 truncate">
                          {item.finish}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.finish)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1 text-[#8C857B] hover:text-red-700 transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#D8D3C8] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.finish, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#524E48] hover:bg-[#F3F1EC] transition-colors"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-tabular w-8 text-center text-xs font-medium text-[#18181B]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.finish, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#524E48] hover:bg-[#F3F1EC] transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono-tabular text-sm font-semibold text-[#18181B]">
                        {formatNaira(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !confirmedOrder && !isCheckingOut && (
          <div className="border-t border-[#E6E2D8] bg-white px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#6B655D]">
              <span>Subtotal</span>
              <span className="font-mono-tabular font-medium text-[#18181B]">
                {formatNaira(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#6B655D]">
              <span>Wukari & Taraba Delivery (Free over ₦500,000)</span>
              <span className="font-mono-tabular font-medium text-[#18181B]">
                {deliveryFee === 0 ? 'Complimentary' : formatNaira(deliveryFee)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-[#E6E2D8] pt-3">
              <span className="text-sm font-semibold text-[#18181B]">Total</span>
              <span className="font-mono-tabular text-lg font-semibold text-[#18181B]">
                {formatNaira(grandTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCheckingOut(true)}
              className="w-full rounded-md bg-[#8B5A2B] px-4 py-3 text-sm font-medium text-white hover:bg-[#734922] transition-colors whitespace-nowrap"
            >
              Proceed to Order Details
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
