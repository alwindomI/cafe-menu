"use client";

import { useCartStore } from "@/lib/store";
import { Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";

export function MenuItemCard({ item }: { item: any }) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const addItem = useCartStore((state) => state.addItem);

  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const triggerFlyAnimation = (e: React.MouseEvent) => {
    // 1. Starting coordinates
    const rect = e.currentTarget.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    // 2. Ending coordinates (bottom-right cart button)
    const cartBtn = document.querySelector('.customer-cart-btn');
    let endX = window.innerWidth - 56;
    let endY = window.innerHeight - 56;
    
    if (cartBtn) {
      const cartRect = cartBtn.getBoundingClientRect();
      endX = cartRect.left + cartRect.width / 2;
      endY = cartRect.top + cartRect.height / 2;
    }

    // 3. Create flying clone element
    const flyer = document.createElement('div');
    flyer.style.position = 'fixed';
    flyer.style.zIndex = '99999';
    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;
    flyer.style.width = '64px';
    flyer.style.height = '64px';
    flyer.style.borderRadius = '50%';
    flyer.style.pointerEvents = 'none';
    flyer.style.transform = 'translate(-50%, -50%) scale(1)';
    flyer.style.transition = 'all 0.75s cubic-bezier(0.25, 1, 0.5, 1)';
    flyer.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.95), 0 0 40px rgba(59, 130, 246, 0.7)';
    flyer.style.border = '2.5px solid rgba(255, 255, 255, 0.95)';
    flyer.style.overflow = 'hidden';
    flyer.style.backgroundColor = '#000';

    if (item.image_url) {
      const img = document.createElement('img');
      img.src = item.image_url;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      flyer.appendChild(img);
    } else {
      flyer.innerText = '☕';
      flyer.style.display = 'flex';
      flyer.style.alignItems = 'center';
      flyer.style.justifyContent = 'center';
      flyer.style.fontSize = '28px';
    }

    document.body.appendChild(flyer);

    // Force a reflow and start the transition
    requestAnimationFrame(() => {
      flyer.style.left = `${endX}px`;
      flyer.style.top = `${endY}px`;
      flyer.style.transform = 'translate(-50%, -50%) scale(0.2)';
      flyer.style.opacity = '0.3';
    });

    // Animate and bounce the cart trigger
    setTimeout(() => {
      flyer.remove();
      if (cartBtn) {
        cartBtn.classList.add('animate-bounce-quick');
        setTimeout(() => {
          cartBtn.classList.remove('animate-bounce-quick');
        }, 400);
      }
    }, 750);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`aspect-square relative rounded-[24px] overflow-hidden group cursor-pointer border border-white/5 bg-black/45 backdrop-blur-md hover:border-white/12 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] flex flex-col p-2.5 ${
        item.is_veg 
          ? 'hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)]' 
          : 'hover:shadow-[0_8px_30px_rgba(239,68,68,0.06)]'
      }`}
    >
      {/* Framed Image Container (Decreased Size!) */}
      <div className="w-full h-[52%] rounded-[14px] overflow-hidden bg-white/5 relative shrink-0 border border-white/5">
        {item.image_url ? (
          <img 
            src={item.image_url} 
            alt={item.name} 
            className="w-full h-full object-contain p-1.5 transition-transform duration-700 group-hover:scale-105" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/5 uppercase tracking-widest text-[9px]">☕</div>
        )}
        
        {/* Authentic Restaurant Food Dot Indicator inside the image frame */}
        <div className="absolute top-2 left-2 z-20 backdrop-blur-md bg-black/60 rounded-md p-1 border border-white/10">
          {item.is_veg ? (
            <div className="w-3.5 h-3.5 border-2 border-emerald-500 flex items-center justify-center rounded-[3px] bg-emerald-500/10">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 border-2 border-red-500 flex items-center justify-center rounded-[3px] bg-red-500/10">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            </div>
          )}
        </div>
      </div>

      {/* Details & Info Section (Sits cleanly below the image) */}
      <div className="flex-1 flex flex-col justify-between pt-2 select-none">
        <div>
          <h3 className="text-[12px] font-bold text-white tracking-wide truncate group-hover:text-amber-200 transition-colors">{item.name}</h3>
          <p className="hidden sm:block text-[9px] text-white/40 font-light leading-relaxed line-clamp-1 mt-0.5">
            {item.description}
          </p>
        </div>

        <div className="flex justify-between items-center pt-1.5 border-t border-white/5 mt-1">
          <span className="text-[11px] font-mono font-bold text-white/90">₹{item.price.toFixed(2)}</span>
          
          {quantity > 0 ? (
            <div className="flex items-center gap-1 bg-white/5 rounded-md px-1 py-0.5 border border-white/10 backdrop-blur-md transition-all duration-300">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  updateQuantity(item.id, quantity - 1);
                }}
                className="w-4 h-4 rounded-md hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <Minus size={8} />
              </button>
              
              <span className="text-[9px] font-mono font-bold w-3 text-center text-white">{quantity}</span>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  triggerFlyAnimation(e);
                  updateQuantity(item.id, quantity + 1);
                }}
                className="w-4 h-4 rounded-md hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <Plus size={8} />
              </button>
            </div>
          ) : (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                triggerFlyAnimation(e);
                addItem(item);
              }}
              className="w-6 h-6 rounded-md glass-md hover:bg-white hover:text-black flex items-center justify-center transition-all duration-300 shrink-0 text-white animate-fade-in"
            >
              <Plus size={12} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
