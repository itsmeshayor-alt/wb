import { Link, useLocation } from "wouter";
import { useState } from "react";
import { ChevronRight, ShoppingCart, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Plan = {
  id: string;
  name: string;
  ramLabel: string;
  priceMonthlyBdt: number;
  features: string[];
  type: string;
};

type Category = {
  id: string;
  label: string;
  sub: string;
  plans: Plan[];
};

const CATEGORIES: Category[] = [
  {
    id: "minecraft-india",
    label: "Minecraft (INDIA)",
    sub: "Low-latency for local players",
    plans: [
      { id: "starter-realm", name: "Starter Realm", ramLabel: "2 GB DDR5", priceMonthlyBdt: 650, type: "Minecraft (INDIA)", features: ["25 GB NVMe", "2 vCPU", "Weekly snapshots", "2 ports", "1 MySQL"] },
      { id: "plus-realm", name: "Plus Realm", ramLabel: "4 GB DDR5", priceMonthlyBdt: 980, type: "Minecraft (INDIA)", features: ["45 GB NVMe", "3 vCPU", "Daily snapshots", "3 ports", "2 MySQL"] },
      { id: "pro-realm", name: "Pro Realm", ramLabel: "6 GB DDR5", priceMonthlyBdt: 1450, type: "Minecraft (INDIA)", features: ["70 GB NVMe", "4 vCPU", "Daily + rollback", "4 ports", "3 MySQL"] },
    ],
  },
  {
    id: "minecraft-sg",
    label: "Minecraft (SG)",
    sub: "Balanced global routing",
    plans: [
      { id: "sg-starter", name: "SG Starter", ramLabel: "2 GB DDR5", priceMonthlyBdt: 720, type: "Minecraft (SG)", features: ["30 GB NVMe", "2 vCPU", "Weekly snapshots", "2 ports", "1 MySQL"] },
      { id: "sg-plus", name: "SG Plus", ramLabel: "4 GB DDR5", priceMonthlyBdt: 1050, type: "Minecraft (SG)", features: ["55 GB NVMe", "3 vCPU", "Daily snapshots", "3 ports", "2 MySQL"] },
      { id: "sg-pro", name: "SG Pro", ramLabel: "8 GB DDR5", priceMonthlyBdt: 1580, type: "Minecraft (SG)", features: ["90 GB NVMe", "4 vCPU", "Daily + rollback", "4 ports", "3 MySQL"] },
    ],
  },
  {
    id: "discord",
    label: "Discord Bot Hosting",
    sub: "Always-on Node runtimes",
    plans: [
      { id: "bot-lite", name: "Bot Lite", ramLabel: "512 MB", priceMonthlyBdt: 350, type: "Discord Bot Hosting", features: ["10 GB SSD", "1 vCPU", "Config export", "1 port", "SQLite"] },
      { id: "bot-core", name: "Bot Core", ramLabel: "1 GB", priceMonthlyBdt: 520, type: "Discord Bot Hosting", features: ["20 GB SSD", "1 vCPU", "Daily snapshots", "1 port", "1 PostgreSQL"] },
      { id: "bot-scale", name: "Bot Scale", ramLabel: "2 GB", priceMonthlyBdt: 790, type: "Discord Bot Hosting", features: ["35 GB SSD", "2 vCPU", "Daily snapshots", "2 ports", "1 PostgreSQL"] },
    ],
  },
  {
    id: "vps",
    label: "DDR5 VPS",
    sub: "Fast cores for apps",
    plans: [
      { id: "compute-entry", name: "Compute Entry", ramLabel: "2 GB DDR5", priceMonthlyBdt: 990, type: "DDR5 VPS", features: ["50 GB NVMe", "2 vCPU", "Optional backups", "IPv4 + IPv6", "Managed add-on"] },
      { id: "compute-growth", name: "Compute Growth", ramLabel: "4 GB DDR5", priceMonthlyBdt: 1590, type: "DDR5 VPS", features: ["80 GB NVMe", "3 vCPU", "Weekly snapshots", "IPv4 + IPv6", "Managed add-on"] },
      { id: "compute-performance", name: "Compute Performance", ramLabel: "8 GB DDR5", priceMonthlyBdt: 2290, type: "DDR5 VPS", features: ["160 GB NVMe", "4 vCPU", "Daily snapshots", "IPv4 + IPv6", "Managed add-on"] },
    ],
  },
  {
    id: "rdp",
    label: "DDR5 RDP",
    sub: "Windows-ready compute",
    plans: [
      { id: "rdp-basic", name: "RDP Basic", ramLabel: "4 GB DDR5", priceMonthlyBdt: 1490, type: "DDR5 RDP", features: ["80 GB NVMe", "2 vCPU", "Weekly snapshots", "RDP + SSH", "Managed add-on"] },
      { id: "rdp-pro", name: "RDP Pro", ramLabel: "8 GB DDR5", priceMonthlyBdt: 2190, type: "DDR5 RDP", features: ["160 GB NVMe", "4 vCPU", "Daily snapshots", "RDP + SSH", "Managed add-on"] },
    ],
  },
  {
    id: "sg-vps",
    label: "SG VPS",
    sub: "Singapore region",
    plans: [],
  },
];

function Header({ onSelectCategory }: { onSelectCategory?: (id: string) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#0b1120]/80 backdrop-blur-md sticky top-0 z-50 py-4 border-b border-white/10">
      <div className="eh-container flex items-center justify-between gap-2">
        <div className="flex items-center gap-4 lg:gap-8 min-w-0">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer shrink-0">
              <div className="h-8 w-8 eh-orange-bg rounded-lg flex items-center justify-center text-white font-bold">E</div>
              <span className="text-[18px] lg:text-[20px] font-bold text-white">EdgeHost</span>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            <div className="relative group">
              <button className="eh-header-link text-blue-400">Products <ChevronRight className="h-4 w-4 rotate-90" /></button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-[#111827] border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 z-50">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => onSelectCategory?.(cat.id)}
                    className="w-full text-left px-4 py-3 hover:bg-blue-600/20 hover:text-blue-400 transition-colors text-[14px] font-medium text-gray-300"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            <button className="eh-header-link">Domains</button>
            <button className="eh-header-link">Support</button>
          </nav>
        </div>
        
        <div className="flex items-center gap-2 lg:gap-4 shrink-0">
          <Link href="/checkout">
            <button className="eh-header-link whitespace-nowrap">
              <ShoppingCart className="h-4 w-4" /> 
              <span className="text-[13px] sm:text-[14px] ml-1">View Cart</span>
            </button>
          </Link>
          <div className="hidden sm:flex items-center gap-1 text-[13px] border border-white/10 rounded-full px-3 py-1.5 font-medium text-gray-300">
            BDT <ChevronRight className="h-3 w-3 rotate-90" />
          </div>
          <Button className="rounded-full eh-orange-bg hover:brightness-110 h-9 lg:h-10 px-4 lg:px-6 font-bold text-[13px] lg:text-[14px]">Register</Button>
          <button className="hidden sm:block text-[13px] lg:text-[14px] font-bold text-gray-300 ml-1 lg:ml-2">Login</button>
          
          <button 
            className="lg:hidden p-1 text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#111827] border-b border-white/10 py-4 px-6 z-40 shadow-xl">
          <div className="space-y-4">
            <div className="font-bold text-[14px] text-gray-500 uppercase tracking-wider">Products</div>
            <div className="grid grid-cols-1 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory?.(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left py-2 text-[15px] font-medium text-gray-300 hover:text-blue-400"
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="pt-4 border-t border-white/10 space-y-4">
              <button className="block w-full text-left font-bold text-gray-300">Domains</button>
              <button className="block w-full text-left font-bold text-gray-300">Support</button>
              <button className="block w-full text-left font-bold text-gray-300">Login</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default function ProductsPage() {
  const [, setLocation] = useLocation();
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const activeCategory = CATEGORIES.find(c => c.id === activeId) || CATEGORIES[0];

  const handleCategorySelect = (id: string) => {
    setActiveId(id);
    const element = document.getElementById('plans-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120]">
      <Header onSelectCategory={handleCategorySelect} />

      {/* Hero Section */}
      <section className="py-12 lg:py-20 bg-gradient-to-b from-[#111827] to-transparent overflow-hidden">
        <div className="eh-container text-center">
          <h1 className="text-[32px] sm:text-[48px] lg:text-[64px] font-bold text-white leading-tight max-w-2xl mx-auto px-4">
            Find a domain name that feels like a brand.
          </h1>
          <p className="mt-6 text-[15px] lg:text-[18px] text-gray-400 max-w-2xl mx-auto px-4">
            Search, compare, and reserve in seconds. Pair it with a low-latency game server when you're ready to launch.
          </p>

          <div className="mt-12 max-w-3xl mx-auto relative group px-4">
            <div className="absolute inset-y-0 left-10 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-500" />
            </div>
            <Input 
              className="h-14 lg:h-16 pl-14 pr-32 rounded-full border-white/10 bg-[#111827] text-white text-[15px] lg:text-[16px] shadow-sm group-hover:shadow-md transition-shadow" 
              placeholder="Search your domain"
            />
            <Button className="absolute right-6 lg:right-2 top-2 bottom-2 eh-orange-bg hover:brightness-110 rounded-full px-4 lg:px-8 text-white font-bold flex items-center gap-2 text-[14px]">
              Search <ChevronRight className="h-4 w-4 hidden sm:inline" />
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2 px-4">
            {[".com ৳1,099", ".net ৳1,199", ".org ৳999", ".xyz ৳299"].map(tag => (
              <span key={tag} className="px-3 lg:px-4 py-1.5 lg:py-2 bg-[#111827] border border-white/10 rounded-full text-[12px] lg:text-[13px] font-medium text-gray-400 shadow-sm whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans-section" className="py-12 lg:py-20 border-t border-white/10">
        <div className="eh-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 lg:mb-12 gap-6">
            <div>
              <h2 className="text-[28px] lg:text-[32px] font-bold text-white">Plans that scale with you</h2>
              <p className="mt-2 text-[14px] lg:text-[16px] text-gray-400">Pick a category, compare specs, and order in one click.</p>
            </div>
            <div className="flex items-center gap-3 lg:gap-4 text-[12px] lg:text-[13px] font-medium text-gray-500 bg-[#111827] border border-white/10 rounded-full px-4 py-2 w-fit">
              <span>Regions:</span>
              <button className="text-blue-400 font-bold">INDIA</button>
              <span>—</span>
              <button className="hover:text-blue-400">SG</button>
              <span>—</span>
              <button className="hover:text-blue-400">Global</button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
            <aside className="eh-card p-6 h-fit bg-[#111827]/50 border-white/10">
              <div className="mb-6">
                <h3 className="text-[16px] font-bold text-white">Categories</h3>
                <p className="text-[12px] text-gray-500">Pick what you want to launch</p>
              </div>
              <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveId(cat.id)}
                    className={`eh-sidebar-item shrink-0 lg:w-full min-w-[200px] lg:min-w-0 ${cat.id === activeId ? 'active' : ''}`}
                  >
                    <div>
                      <div className="font-bold text-left">{cat.label}</div>
                      <div className="text-[11px] opacity-70 text-left">{cat.sub}</div>
                    </div>
                    <ChevronRight className={`h-4 w-4 hidden lg:block ${cat.id === activeId ? 'text-blue-400' : 'text-gray-600'}`} />
                  </button>
                ))}
              </div>
            </aside>

            <main>
              {activeCategory.plans.length === 0 ? (
                <div className="eh-card p-20 text-center text-gray-500 font-medium">Coming Soon</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {activeCategory.plans.map((p) => (
                    <Card key={p.id} className="eh-card overflow-hidden group border-white/10 bg-[#111827]">
                      <div className="p-8">
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <h3 className="text-[20px] font-bold text-white">{p.name}</h3>
                            <div className="text-[13px] text-gray-500">{p.type}</div>
                          </div>
                          <span className="text-[11px] font-bold bg-blue-600/20 text-blue-400 px-2 py-1 rounded-full uppercase tracking-wider">Popular</span>
                        </div>

                        <div className="flex items-baseline gap-1 mb-8">
                          <span className="text-[32px] font-bold text-white">৳{p.priceMonthlyBdt.toLocaleString()}</span>
                          <span className="text-[14px] text-gray-500">/mo</span>
                        </div>

                        <div className="space-y-4 mb-8">
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ CPU</span>
                            <span className="font-bold text-gray-300">RYZEN 9 7900X</span>
                          </div>
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ RAM</span>
                            <span className="font-bold text-gray-300">{p.ramLabel}</span>
                          </div>
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ Disk</span>
                            <span className="font-bold text-gray-300">{p.features[0]}</span>
                          </div>
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ Core</span>
                            <span className="font-bold text-gray-300">{p.features[1]}</span>
                          </div>
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ Backups</span>
                            <span className="font-bold text-gray-300 text-right max-w-[120px]">{p.features[2]}</span>
                          </div>
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ Ports</span>
                            <span className="font-bold text-gray-300">{p.features[3]}</span>
                          </div>
                          <div className="flex justify-between items-center text-[14px]">
                            <span className="text-gray-500 flex items-center gap-2">□ Databases</span>
                            <span className="font-bold text-gray-300">{p.features[4]}</span>
                          </div>
                        </div>

                        <Button
                          onClick={() => {
                            localStorage.setItem("edgehost_selected", JSON.stringify({
                              id: `cart_${Date.now()}`,
                              planId: p.id,
                              planName: p.name,
                              type: p.type,
                              priceMonthlyBdt: p.priceMonthlyBdt,
                              software: "Paper",
                              quantity: 2,
                              cycle: "monthly",
                              features: p.features
                            }));
                            setLocation("/configure");
                          }}
                          className="w-full h-12 eh-orange-bg hover:brightness-110 text-white rounded-xl font-bold text-[14px] flex items-center justify-center gap-2"
                        >
                          Order Now <ChevronRight className="h-4 w-4" />
                        </Button>
                        <div className="mt-4 text-center text-[11px] text-gray-600">Cancel anytime — no hidden fees</div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-12 lg:py-20">
        <div className="eh-container">
          <div className="eh-card p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8 bg-[#111827]/80 border-white/10">
            <div className="text-center md:text-left">
              <h2 className="text-[20px] lg:text-[24px] font-bold text-white">Need a hand choosing?</h2>
              <p className="text-gray-400 mt-1 text-[14px] lg:text-[16px]">This is UI-only, but the flow is ready for live chat.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Button variant="outline" className="rounded-full h-12 px-8 font-bold border-white/10 text-white hover:bg-white/5 w-full sm:w-auto">View Docs</Button>
              <Button className="rounded-full h-12 px-8 eh-orange-bg hover:brightness-110 font-bold w-full sm:w-auto text-white">Contact Support</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#0b1120] border-t border-white/10">
        <div className="eh-container">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-6 eh-orange-bg rounded flex items-center justify-center text-white font-bold text-[12px]">E</div>
                <span className="text-[18px] font-bold text-white">EdgeHost</span>
              </div>
              <p className="text-[14px] text-gray-500 leading-relaxed">
                Modern domains and game server hosting with a warm, crafted feel. UI prototype only.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h4 className="text-[14px] font-bold text-white mb-4">Game Servers</h4>
                <ul className="space-y-2 text-[13px] text-gray-500">
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Minecraft (INDIA)</li>
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Minecraft (SG)</li>
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Discord Bot</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-white mb-4">Platforms</h4>
                <ul className="space-y-2 text-[13px] text-gray-500">
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">DDR5 VPS</li>
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">DDR5 RDP</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-white mb-4">Support</h4>
                <ul className="space-y-2 text-[13px] text-gray-500">
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Documentation</li>
                  <li className="hover:text-blue-400 cursor-pointer transition-colors">Status</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[12px] text-gray-600">
            <p>© 2026 EdgeHost. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-gray-400 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <div className="fixed bottom-6 left-6 z-50">
        <button className="h-[56px] w-[56px] rounded-full bg-[#111827] shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex items-center justify-center text-blue-400 relative border border-white/10 hover:scale-105 transition-all">
          <span className="text-2xl font-bold">💬</span>
          <span className="absolute -top-1 -right-1 h-5 w-5 bg-blue-600 rounded-full text-[11px] font-bold text-white flex items-center justify-center">1</span>
        </button>
      </div>
    </div>
  );
}
