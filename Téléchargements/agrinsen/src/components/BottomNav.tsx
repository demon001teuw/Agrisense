import { Home, Camera, Droplets, Leaf, MessageCircle, Users, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  language: string;
}

const translations = {
  fr: {
    home: "Accueil",
    diagnostic: "Diagnostic",
    irrigation: "Irrigation",
    fertilizer: "Engrais",
    shop: "Boutique",
    agribot: "AgriBot",
    community: "Communauté",
  },
  en: {
    home: "Home",
    diagnostic: "Diagnostic",
    irrigation: "Irrigation",
    fertilizer: "Fertilizer",
    shop: "Shop",
    agribot: "AgriBot",
    community: "Community",
  },
  wo: {
    home: "Kër",
    diagnostic: "Xët",
    irrigation: "Ndox",
    fertilizer: "Loxo",
    shop: "Boutique",
    agribot: "AgriBot",
    community: "Mbooloo",
  },
  ff: {
    home: "Galle",
    diagnostic: "Yiytude",
    irrigation: "Ndiyam",
    fertilizer: "Toɓɓere",
    shop: "Boutique",
    agribot: "AgriBot",
    community: "Renndo",
  },
};

export function BottomNav({ activeTab, onTabChange, language }: BottomNavProps) {
  const t = translations[language as keyof typeof translations] || translations.fr;

  const tabs = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'diagnostic', icon: Camera, label: t.diagnostic },
    { id: 'irrigation', icon: Droplets, label: t.irrigation },
    { id: 'fertilizer', icon: Leaf, label: t.fertilizer },
    { id: 'shop', icon: ShoppingCart, label: t.shop },
    { id: 'agribot', icon: MessageCircle, label: t.agribot },
    { id: 'community', icon: Users, label: t.community },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-card border-t border-border z-40 pb-6">
      <div className="grid grid-cols-7 gap-1 px-2 pt-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <Icon className={cn("h-5 w-5 mb-0.5", isActive && "stroke-[2.5]")} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
