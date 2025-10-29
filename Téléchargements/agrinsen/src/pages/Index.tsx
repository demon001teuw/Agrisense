import { useState } from 'react';
import { Dashboard } from '@/components/Dashboard';
import { PlantDiagnostic } from '@/components/PlantDiagnostic';
import { IrrigationOptimization } from '@/components/IrrigationOptimization';
import { FertilizerRecommendations } from '@/components/FertilizerRecommendations';
import { Shop } from '@/components/Shop';
import { AgriBot } from '@/components/AgriBot';
import { Community } from '@/components/Community';
import { BottomNav } from '@/components/BottomNav';
import { LanguageSelector } from '@/components/LanguageSelector';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export default function Index() {
  const [activeTab, setActiveTab] = useState('home');
  const [language, setLanguage] = useState('fr');
  const { logout } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard language={language} />;
      case 'diagnostic':
        return <PlantDiagnostic language={language} />;
      case 'irrigation':
        return <IrrigationOptimization language={language} />;
      case 'fertilizer':
        return <FertilizerRecommendations language={language} />;
      case 'shop':
        return <Shop language={language} />;
      case 'agribot':
        return <AgriBot language={language} />;
      case 'community':
        return <Community language={language} />;
      default:
        return <Dashboard language={language} />;
    }
  };

  const Screen = ({ isCompact }: { isCompact?: boolean }) => (
    <div className={
      isCompact
        ? 'w-full h-full bg-background overflow-hidden relative'
        : 'w-full h-full bg-background rounded-[48px] overflow-hidden relative'
    }>
      {/* Dynamic Island */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-foreground rounded-b-[20px] z-50" />
      
      {/* Status Bar */}
      <div className="absolute top-[10px] left-[50px] right-[50px] z-40 flex justify-between text-xs">
        <div className="text-background font-medium">9:41</div>
        <div className="flex items-center gap-1 text-background">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
          </svg>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <rect x="2" y="7" width="20" height="10" rx="2" />
            <path d="M22 12h1v-2h-1v2z" />
          </svg>
        </div>
      </div>

      {/* Language Selector and Logout Button */}
      <div className="absolute top-[50px] right-4 z-50 flex items-center gap-2">
        <LanguageSelector
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={logout}
          className="bg-background/80 backdrop-blur-sm"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Déconnexion
        </Button>
      </div>

      {/* Main Content */}
      <main className="w-full h-full overflow-y-auto pt-[50px] pb-[90px]">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} language={language} />
      
      {/* iPhone Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-36 h-1.5 bg-foreground rounded-full opacity-40 z-50" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted via-background to-primary/5 flex items-center justify-center p-4">
      {/* Framed phone mockup (shown on md+ to avoid double-phone on small screens) */}
      <div className="hidden md:block">
        <div className="relative">
          {/* iPhone Body */}
          <div className="w-[393px] h-[852px] bg-foreground rounded-[60px] p-3 shadow-2xl">
            <Screen />
          </div>

          {/* Power Button */}
          <div className="absolute -right-1 top-[200px] w-1 h-20 bg-foreground/80 rounded-l-sm" />
          
          {/* Volume Buttons */}
          <div className="absolute -left-1 top-[180px] w-1 h-12 bg-foreground/80 rounded-r-sm" />
          <div className="absolute -left-1 top-[220px] w-1 h-12 bg-foreground/80 rounded-r-sm" />
        </div>
      </div>

      {/* Compact / native phone view: render the app without the phone frame to prevent overlap */}
      <div className="block md:hidden w-full max-w-[430px]">
        <div className="w-full bg-background rounded-none overflow-hidden relative min-h-screen">
          <Screen isCompact />
        </div>
      </div>
    </div>
  );
}
