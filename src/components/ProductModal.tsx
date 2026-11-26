import { useState } from 'react';
import { X } from 'lucide-react';
import { formatNaira, type FurnitureProduct } from '../data/furniture';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: FurnitureProduct | null;
  onClose: () => void;
  onAddToCart: (product: FurnitureProduct, finish: string) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  if (!product) return null;

  const activeFinish =
    selectedFinish && product.finishes.includes(selectedFinish)
      ? selectedFinish
      : product.finishes[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-lg bg-[#FAFAF8] border border-[#E6E2D8] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-[#18181B] shadow-sm hover:bg-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-[#F3F1EC] aspect-[4/3] md:aspect-auto md:h-full">
          <ResilientImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6B655D]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-semibold text-[#18181B]">
              {product.name}
            </h3>

            <p className="mt-2 font-mono-tabular text-xl font-semibold text-[#8B5A2B]">
              {formatNaira(product.price)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#524E48]">
              {product.description}
            </p>

            <dl className="mt-5 space-y-2 border-t border-[#E6E2D8] pt-4 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B655D]">Materials</dt>
                <dd className="font-medium text-[#18181B] text-right">{product.material}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B655D]">Dimensions</dt>
                <dd className="font-mono-tabular font-medium text-[#18181B] text-right">
                  {product.dimensions}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B655D]">Availability</dt>
                <dd className="font-medium text-[#18181B] text-right">{product.leadTime}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <span className="block text-xs font-medium text-[#524E48] mb-2">
                Select Finish
              </span>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((finish) => (
                  <button
                    key={finish}
                    type="button"
                    onClick={() => setSelectedFinish(finish)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      activeFinish === finish
                        ? 'border-[#8B5A2B] bg-[#8B5A2B]/10 text-[#5C3A1B]'
                        : 'border-[#D8D3C8] bg-white text-[#524E48] hover:border-[#8B5A2B]/60'
                    }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, activeFinish);
              onClose();
            }}
            className="mt-6 w-full rounded-md bg-[#8B5A2B] px-5 py-3 text-sm font-medium text-white hover:bg-[#734922] transition-colors whitespace-nowrap"
          >
            Add to Cart · {formatNaira(product.price)}
          </button>
        </div>
      </div>
    </div>
  );
}
