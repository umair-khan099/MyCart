import React from "react";
import Button from "../common/Button";

const CartInvoice = ({ cartItems }) => {
  let granTotal = 0;

  cartItems.map((item) => (granTotal += item.totalPrice));
  console.log(granTotal);
  return (
    <>
      {cartItems.length > 0 && (
        <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#121215]/90 p-5 text-zinc-100 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#c8ff00] shadow-[0_0_10px_rgba(200,255,0,0.85)]" />
              <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                Order <span className="text-[#c8ff00]">Invoice</span>
              </h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium tracking-widest text-zinc-400 uppercase">
              summary
            </span>
          </div>

          {/* Column Labels */}
          <div className="hidden grid-cols-12 items-center gap-4 px-2 font-mono text-[10px] font-medium tracking-widest text-zinc-500 uppercase sm:grid">
            <span className="col-span-6">Item</span>
            <span className="col-span-2 text-center">Qty</span>
            <span className="col-span-4 text-right">Amount</span>
          </div>

          {/* Line Items */}
          <div className="flex flex-col divide-y divide-white/[0.06] rounded-xl border border-white/[0.06] bg-[#0a0a0b]/50">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-center gap-x-4 gap-y-2 px-4 py-3.5 transition-colors duration-150 hover:bg-white/[0.025]"
              >
                <div className="col-span-12 min-w-0 sm:col-span-6">
                  <h4 className="truncate font-display text-sm font-bold tracking-tight text-white sm:text-base">
                    {item.name}
                  </h4>
                  <p className="line-clamp-1 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <div className="col-span-4 flex items-center sm:col-span-2 sm:justify-center">
                  <span className="inline-flex min-w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-xs font-bold text-zinc-200 tabular-nums">
                    ×{item.quantity}
                  </span>
                </div>

                <div className="col-span-8 text-right font-mono text-sm font-bold tracking-tight text-zinc-100 tabular-nums sm:col-span-4 sm:text-base">
                  ₹{item.totalPrice}
                </div>
              </div>
            ))}
          </div>

          {/* Footer: Grand Total + Buy Now */}
          <div className="flex flex-col gap-4 border-t border-dashed border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] font-medium tracking-widest text-zinc-400 uppercase">
                Grand Total
              </span>
              <span className="font-mono text-2xl font-bold tracking-tight text-[#c8ff00] tabular-nums sm:text-3xl">
                ₹{granTotal}
              </span>
            </div>

            <div className="w-full shrink-0 sm:w-52">
              <Button btnTxt={"Buy Now"} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CartInvoice;
