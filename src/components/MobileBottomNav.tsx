import React from 'react';
import {
  Compass,
  Briefcase,
  Trophy,
  Sparkles,
  Code2,
  Menu,
} from 'lucide-react';

interface MobileBottomNavProps {
  activeView: string;
  onNavigate: (view: string) => void;
  onOpenMenu: () => void;
  menuOpen: boolean;
  userAppliedCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  onNavigate,
  onOpenMenu,
  menuOpen,
  userAppliedCount = 0,
}) => {
  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Compass,
      badge: null,
    },
    {
      id: 'jobs',
      label: 'Jobs',
      icon: Briefcase,
      badge: userAppliedCount > 0 ? String(userAppliedCount) : '25+',
      badgeColor: 'bg-indigo-600 text-white',
    },
    {
      id: 'competitions',
      label: 'Contests',
      icon: Trophy,
      badge: 'Live',
      badgeColor: 'bg-amber-500 text-white',
    },
    {
      id: 'resume_ai',
      label: 'AI ATS',
      icon: Sparkles,
      badge: 'AI',
      badgeColor: 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white',
    },
    {
      id: 'exercises',
      label: 'Arena',
      icon: Code2,
      badge: null,
    },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-[0_-4px_24px_rgba(15,23,42,0.08)] pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-1.5 px-2">
      <div className="max-w-md mx-auto grid grid-cols-6 items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer relative group active:scale-90 ${
                isActive ? 'text-indigo-600 font-bold' : 'text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              {/* Active Indicator bar */}
              {isActive && (
                <span className="absolute -top-1.5 w-6 h-0.5 bg-indigo-600 rounded-full" />
              )}

              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? 'scale-110 text-indigo-600' : 'text-slate-500 group-hover:text-slate-800'
                  }`}
                />
                {item.badge && (
                  <span
                    className={`absolute -top-1.5 -right-2 text-[8px] font-black px-1 py-0.2 rounded-full uppercase leading-none ${
                      item.badgeColor || 'bg-indigo-600 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              <span className="text-[10px] tracking-tight mt-1 truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Menu toggle button */}
        <button
          onClick={onOpenMenu}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer relative group active:scale-90 ${
            menuOpen ? 'text-indigo-600 font-bold' : 'text-slate-500 hover:text-slate-900 font-medium'
          }`}
          aria-label="Toggle All Menus"
        >
          {menuOpen && (
            <span className="absolute -top-1.5 w-6 h-0.5 bg-indigo-600 rounded-full" />
          )}

          <div className="w-5 h-5 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 text-slate-700">
            <Menu className="w-3.5 h-3.5" />
          </div>

          <span className="text-[10px] tracking-tight mt-1 truncate">
            Menu
          </span>
        </button>
      </div>
    </div>
  );
};
