import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

export default function ConfigurePage() {
  const [, setLocation] = useLocation();
  const [item, setItem] = useState<CartItem | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("edgehost_selected");
    if (!raw) { setLocation("/"); return; }
    setItem(JSON.parse(raw));
  }, [setLocation]);

  if (!item) return null;

  const total = item.priceMonthlyBdt * item.quantity;

  return (
    <div className="min-h-screen bg-[#0b1120] text-white">
      <div className="eh-container py-12">
        <h1 className="text-[42px] font-bold text-white mb-12">Configure</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          <div className="space-y-12">
            <Card className="eh-card p-12 border-none shadow-none bg-[#111827]/50">
              <h2 className="text-[20px] font-bold text-white mb-8 uppercase tracking-wide">
                {item.type} - {item.planName}
              </h2>
              <div className="space-y-3 text-[15px] font-medium text-gray-300">
                <div className="flex justify-between items-center pb-1 border-b border-white/10">
                  <span className="text-gray-500">CPU</span>
                  <span className="font-bold">RYZEN 9 7900X</span>
                </div>
                <div className="pb-1 border-b border-white/10 w-fit">{item.planName.includes("Starter") ? "2 GB DDR5" : item.planName.includes("Plus") ? "4 GB DDR5" : "6 GB DDR5"} RAM</div>
                <div className="pb-1 border-b border-white/10 w-fit">{item.features[0]}</div>
                <div className="pb-1 border-b border-white/10 w-fit">{item.features[1]} Shared Logical Core*</div>
                <div className="pb-1 border-b border-white/10 w-fit">{item.features[2]}</div>
                <div className="pb-1 border-b border-white/10 w-fit">{item.features[3]}</div>
                <div className="pb-1 border-b border-white/10 w-fit">{item.features[4]}</div>
              </div>
            </Card>

            <div>
              <h3 className="text-[24px] font-normal text-gray-400 mb-6 uppercase tracking-wider">SOFTWARE</h3>
              <div className="eh-card p-8 border-white/10 bg-[#111827]">
                <Select
                  value={item.software}
                  onValueChange={(v) => {
                    const next = { ...item, software: v };
                    setItem(next);
                    localStorage.setItem("edgehost_selected", JSON.stringify(next));
                  }}
                >
                  <SelectTrigger className="w-full bg-[#0b1120] border-white/10 h-14 text-[15px] px-6 rounded-xl text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-white/10 bg-[#111827] text-white">
                    <SelectItem value="Paper">Paper</SelectItem>
                    <SelectItem value="Spigot">Spigot</SelectItem>
                    <SelectItem value="Vanilla">Vanilla</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <aside>
            <div className="eh-card eh-orange-gradient rounded-3xl overflow-hidden text-white shadow-xl">
              <div className="p-8">
                <h3 className="text-[28px] font-bold mb-8">Order Summary</h3>
                <div className="space-y-6 text-[15px]">
                  <div className="flex justify-between items-start gap-4">
                    <div className="font-bold flex-1 uppercase tracking-tight">{item.quantity} x {item.type} - {item.planName}</div>
                    <div className="text-right">
                      <div className="font-bold">৳{item.priceMonthlyBdt.toLocaleString()}</div>
                      <div className="text-[11px] opacity-80 uppercase font-bold tracking-widest">BDT</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center opacity-90">
                    <div className="uppercase tracking-wide font-medium">SOFTWARE: {item.software}</div>
                    <div className="text-right font-bold">৳0.00 BDT</div>
                  </div>
                  <div className="pt-6 border-t border-white/20">
                    <div className="flex justify-between items-center mb-1">
                      <div className="text-[13px] opacity-80 uppercase tracking-widest font-bold">Total Recurring</div>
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
                  onClick={() => setLocation("/checkout")}
                  className="w-full h-16 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl font-bold text-[16px] flex items-center justify-center gap-2 shadow-lg hover:-translate-y-1 transition-all"
                >
                  <ChevronRight className="h-5 w-5 fill-current rotate-180" /> Continue
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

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
