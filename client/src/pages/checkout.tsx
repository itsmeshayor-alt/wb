import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Pencil, Trash2, ChevronRight, Trash, Search, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type CartItem = {
  id: string;
  planId: string;
  planName: string;
  type: string;
  priceMonthlyBdt: number;
  software: string;
  quantity: number;
  cycle: "monthly";
  features: string[];
};

export default function CheckoutPage() {
  const [, setLocation] = useLocation();
  const [item, setItem] = useState<CartItem | null>(null);
  const [agree, setAgree] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("edgehost_selected");
    if (!raw) { setLocation("/"); return; }
    setItem(JSON.parse(raw));
  }, [setLocation]);

  if (!item) return null;

  const total = item.priceMonthlyBdt * item.quantity;

  const waLink = `https://wa.me/8801600053783?text=${encodeURIComponent(
    `Hello EdgeHost, I want to purchase ${item.type} - ${item.planName} for ৳${total.toLocaleString()} BDT.`
  )}`;

  return (
    <div className="min-h-screen bg-[#0b1120] text-white">
      <div className="eh-container py-12">
        <h1 className="text-[42px] font-bold text-white mb-12">Review & Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          <div className="space-y-12">
            <div className="eh-card rounded-2xl border-white/10 overflow-hidden bg-[#111827]">
              <div className="grid grid-cols-[1fr_120px_200px_100px] gap-4 p-6 text-[13px] font-bold text-gray-500 bg-white/5 border-b border-white/10 uppercase tracking-wider">
                <div>Product/Options</div>
                <div className="text-center">Qty</div>
                <div className="text-center">Price/Cycle</div>
                <div></div>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-[1fr_120px_200px_100px] gap-4 items-center">
                  <div className="space-y-2">
                    <div className="text-[18px] font-bold text-white tracking-tight">{item.type} - {item.planName}</div>
                    <div className="text-[12px] text-gray-400 pl-4 border-l-2 border-blue-600 uppercase font-bold tracking-wide">
                      CPU: RYZEN 9 7900X<br/>
                      SOFTWARE: {item.software}
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <Input className="w-20 h-12 text-center border-white/10 bg-[#0b1120] rounded-xl text-[15px] font-bold text-white" defaultValue={item.quantity} />
                  </div>
                  <div className="flex justify-center">
                    <Select defaultValue="monthly">
                      <SelectTrigger className="w-full bg-[#0b1120] border-white/10 h-12 text-[14px] font-bold rounded-xl px-4 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-white/10 bg-[#111827] text-white">
                        <SelectItem value="monthly">৳{total.toLocaleString()}BDT/mo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end gap-3 text-gray-600">
                    <button onClick={() => setLocation("/configure")} className="hover:text-blue-400 transition-colors"><Pencil className="h-5 w-5" /></button>
                    <button onClick={() => setLocation("/")} className="hover:text-red-500 transition-colors"><Trash2 className="h-5 w-5" /></button>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-white/5 border-t border-white/10 flex justify-between gap-4">
                <Button variant="ghost" className="text-[13px] text-gray-400 font-bold hover:bg-white/10 h-12 px-8 rounded-xl border border-white/10" onClick={() => setLocation("/")}>
                   <span className="mr-2 rotate-180 inline-block text-blue-400">➜</span> Continue Shopping
                </Button>
                <Button variant="ghost" className="text-[13px] text-gray-400 font-bold hover:bg-white/10 h-12 px-8 rounded-xl border border-white/10" onClick={() => setLocation("/")}>
                  <Trash className="h-5 w-5 mr-2 text-red-500" /> Empty Cart
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[24px] font-normal text-gray-400 uppercase tracking-wider">Promotion</h3>
              <div className="eh-orange-gradient p-6 rounded-2xl flex flex-col sm:flex-row gap-2 shadow-lg">
                <div className="relative flex-1 group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-400 transition-colors"><Search className="h-5 w-5" /></span>
                  <Input className="w-full h-14 bg-[#0b1120] border-white/10 rounded-xl pl-12 text-[15px] font-medium text-white" placeholder="Enter promo code if you have one" />
                </div>
                <Button className="h-14 px-10 bg-blue-600 border-2 border-white/20 rounded-xl text-white font-bold text-[15px] hover:bg-blue-700 transition-all">
                  Validate Code
                </Button>
              </div>
            </div>

            <div className="pt-8">
              <h3 className="text-[28px] font-bold text-white mb-6">Billing Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider ml-1">First Name</label>
                  <Input className="h-14 rounded-xl border-white/10 bg-[#111827] text-white" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-gray-500 uppercase tracking-wider ml-1">Last Name</label>
                  <Input className="h-14 rounded-xl border-white/10 bg-[#111827] text-white" placeholder="Doe" />
                </div>
              </div>
            </div>
          </div>

          <aside>
            <div className="eh-card eh-orange-gradient rounded-3xl overflow-hidden text-white shadow-xl mb-8">
              <div className="p-8">
                <h3 className="text-[28px] font-bold mb-8">Order Summary</h3>
                <div className="space-y-6 text-[15px]">
                  <div className="flex justify-between items-center opacity-90">
                    <div className="uppercase tracking-wide font-medium">Subtotal</div>
                    <div className="font-bold">৳{total.toLocaleString()}BDT</div>
                  </div>
                  <div className="pt-6 border-t border-white/20">
                    <div className="flex justify-between items-center mb-1">
                      <div className="text-[13px] opacity-80 uppercase tracking-widest font-bold">Totals</div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="uppercase font-bold tracking-wide">MONTHLY</div>
                      <div className="font-bold text-[18px]">৳{total.toLocaleString()} BDT</div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 mb-10">
                  <div className="text-[13px] opacity-80 mb-2 uppercase tracking-widest font-bold">Total Due Today</div>
                  <div className="text-[44px] font-bold leading-none tracking-tight">
                    <span className="eh-display">৳</span>{total.toLocaleString()} BDT
                  </div>
                </div>

                <Button
                  onClick={() => agree && setPaymentOpen(true)}
                  disabled={!agree}
                  className="w-full h-16 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl font-bold text-[16px] flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 transition-all active:scale-95"
                >
                  <ChevronRight className="h-5 w-5 fill-current rotate-180" /> Checkout
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <Checkbox 
                id="terms" 
                checked={agree} 
                onCheckedChange={(v) => setAgree(Boolean(v))} 
                className="mt-1 border-gray-600 rounded-md h-5 w-5 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" 
              />
              <label htmlFor="terms" className="text-[13px] text-gray-400 font-medium leading-relaxed cursor-pointer select-none">
                I have read and agree to the <span className="text-blue-400 font-bold hover:underline">Terms of Service</span>
              </label>
            </div>
          </aside>
        </div>
      </div>

      <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
        <DialogContent className="border-none bg-[#0f172a] text-white rounded-3xl shadow-2xl p-0 overflow-hidden max-w-md">
          <div className="p-8">
            <DialogHeader className="flex-row items-center justify-between space-y-0 mb-6">
              <DialogTitle className="text-[22px] font-bold text-white">Complete Payment – EdgeHost</DialogTitle>
              <button onClick={() => setPaymentOpen(false)} className="text-gray-400 hover:text-white transition-colors">✕</button>
            </DialogHeader>
            <div className="text-[15px] text-gray-400 leading-relaxed mb-10">
              To complete your payment, please contact us using any of the options below.
            </div>
            <div className="space-y-3">
              <a href={waLink} target="_blank" rel="noreferrer" className="flex items-center justify-center w-full h-14 bg-[#22c55e] hover:brightness-110 text-white rounded-2xl font-bold transition-all">
                WhatsApp
              </a>
              <a href="https://discord.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-full h-14 bg-[#6366f1] hover:brightness-110 text-white rounded-2xl font-bold transition-all">
                Discord
              </a>
              <Button variant="ghost" className="w-full h-14 text-white hover:bg-white/5 border border-white/10 rounded-2xl font-bold mt-2" onClick={() => setPaymentOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Chat Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button className="h-[64px] w-[64px] rounded-full bg-[#111827] shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex items-center justify-center text-blue-400 relative border border-white/10">
          <span className="text-3xl font-bold">💬</span>
          <span className="absolute -top-1 -right-1 h-6 w-6 bg-blue-600 rounded-full text-[12px] font-bold text-white flex items-center justify-center">1</span>
        </button>
      </div>
    </div>
  );
}
