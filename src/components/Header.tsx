import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  Gem,
  Heart,
  Hash,
  User,
  LogOut,
  Sparkles,
  ChevronDown,
  ShoppingBag,
  ShieldCheck,
  Sun,
  Search,
  ArrowRight,
  X,
  SpellCheck,
  FileText,
  Store,
  Compass
} from 'lucide-react';
import { ChartStyle } from '../types/astrology.ts';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext.tsx';
import { AppTabType } from '../utils/sitemap';
import { Globe } from 'lucide-react';
import { INDIAN_LANGUAGES, IndianLanguage } from '../utils/languages.ts';

interface HeaderProps {
  activeTab: AppTabType;
  setActiveTab: (tab: AppTabType) => void;
  chartStyle: ChartStyle;
  setChartStyle: (style: ChartStyle) => void;
  onOpenSearch: () => void;
  onOpenFullReport?: () => void;
}

interface ServiceItem {
  id: string;
  name: string;
  category: 'core' | 'remedies';
  tagline: string;
  icon: React.FC<{ className?: string }>;
  tab: AppTabType;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  onOpenFullReport,
}) => {
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [serviceSearch, setServiceSearch] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(() => {
    return localStorage.getItem('astronava_lang') || 'en';
  });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const { user, openAuthModal, signOut } = useAuth();
  const { navigateToAdmin, cartCount, openCart } = useStore();

  const ADMIN_EMAILS = ['himaghnamedhi1@gmail.com'];
  const isAdminUser = Boolean(user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase().trim()));

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const servicesList: ServiceItem[] = [
    {
      id: 'kundli-maker',
      name: 'Kundli Maker',
      category: 'core',
      tagline: 'Janam Kundli, D1, D9 Navamsha & Bhavat Bhavam',
      icon: Sparkles,
      tab: 'generator',
    },
    {
      id: 'daily-horoscope',
      name: 'Daily Horoscope',
      category: 'core',
      tagline: 'Personalized transit predictions using natal lagna',
      icon: Sun,
      tab: 'horoscope',
    },
    {
      id: 'match-finder',
      name: 'Match Finder (Kundli Milan)',
      category: 'core',
      tagline: '36 Guna Ashtakoota Milan, Manglik dosha & synastry compatibility',
      icon: Heart,
      tab: 'match',
    },
    {
      id: 'account',
      name: 'Account & Profile',
      category: 'core',
      tagline: 'Manage saved birth charts, user preferences and profile',
      icon: User,
      tab: 'profile',
    },
    {
      id: 'numerology',
      name: 'Numerology',
      category: 'remedies',
      tagline: 'Mulank, Bhagyank, and Namank destiny vibration numbers',
      icon: Hash,
      tab: 'numerology',
    },
    {
      id: 'name-correction',
      name: 'Name Correction',
      category: 'remedies',
      tagline: 'Chaldean & Pythagorean spelling tuning for fortune & alignment',
      icon: SpellCheck,
      tab: 'name-correction',
    },
    {
      id: '3d-temple',
      name: '3D Vedic Temple',
      category: 'core',
      tagline: 'Immersive PBR 3D celestial observatory & Navagraha orrery',
      icon: Sparkles,
      tab: '3d-temple',
    },
  ];

  const filteredServices = servicesList.filter((s) => {
    if (!serviceSearch.trim()) return true;
    const q = serviceSearch.toLowerCase().trim();
    return s.name.toLowerCase().includes(q) || s.tagline.toLowerCase().includes(q);
  });

  const isServicesActive = ['generator', 'horoscope', 'match', 'profile', 'numerology', 'name-correction', 'builder', '3d-temple'].includes(activeTab);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-amber-900/10 shadow-xs w-full max-w-full">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-2 sm:gap-4">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer shrink-0" 
            onClick={() => setActiveTab('home')}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl shadow-md ring-2 ring-amber-500/40 overflow-hidden shrink-0 bg-[#2a0e05]">
              <img
                src="/icons/app_logo.svg"
                alt="Astronava Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-wider text-amber-950 font-vedic leading-tight">
                  ASTR<span className="relative inline-flex items-center justify-center">O<span className="absolute inset-0 flex items-center justify-center text-[9px] sm:text-[11px] text-amber-500 select-none pointer-events-none">✦</span></span>NAVA
                </span>
              </div>
            </div>
          </div>


          {/* Desktop Navigation: Home | Services ▼ | Store */}
          <nav className="hidden md:flex items-center gap-1 bg-stone-200/50 p-1 rounded-xl border border-stone-300/60 text-xs lg:text-sm font-medium shrink-0">
            {/* 1. Home */}
            <button
              id="nav-tab-home"
              onClick={() => setActiveTab('home')}
              className={`px-3 lg:px-4 py-3 min-h-[44px] rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-amber-900 text-amber-50 shadow-xs font-semibold'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>Home</span>
            </button>

            {/* 2. Services Dropdown ▼ */}
            <div className="relative" ref={dropdownRef}>
              <button
                id="nav-tab-services"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`px-3 lg:px-4 py-3 min-h-[44px] rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isServicesActive
                    ? 'bg-amber-900 text-amber-50 shadow-xs font-semibold'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                }`}
                aria-expanded={servicesDropdownOpen}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Animated, Modern, Searchable Services Dropdown */}
              {servicesDropdownOpen && (
                <div className="absolute top-[calc(100%+14px)] sm:top-[calc(100%+16px)] left-0 sm:left-1/2 sm:-translate-x-1/2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-stone-200 shadow-2xl p-3 z-50 animate-fadeIn space-y-3">
                  {/* Subtle top indicator arrow */}
                  <div className="hidden sm:block absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-stone-200 rotate-45" />



                  {/* Search bar inside Services Dropdown */}
                  <div className="relative z-10">
                    <Search className="w-3.5 h-3.5 text-amber-800/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={serviceSearch}
                      onChange={(e) => setServiceSearch(e.target.value)}
                      placeholder="Search astrology services..."
                      className="w-full pl-8.5 pr-8 py-3 min-h-[44px] text-xs rounded-xl border border-stone-200 bg-stone-50/80 focus:outline-none focus:ring-2 focus:ring-amber-800/20 focus:border-amber-800 focus:bg-white transition-all text-stone-900 placeholder:text-stone-400 font-medium"
                      autoFocus
                    />
                    {serviceSearch && (
                      <button
                        onClick={() => setServiceSearch('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-md text-stone-400 hover:text-stone-600 transition-colors"
                        title="Clear search"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {/* Services List Grouped */}
                  <div className="max-h-72 overflow-y-auto space-y-1 divide-y divide-stone-100 pr-1 relative z-10">
                    {filteredServices.length === 0 ? (
                      <div className="p-4 text-center text-xs text-stone-400">
                        No service found matching "{serviceSearch}"
                      </div>
                    ) : (
                      filteredServices.map((service) => {
                        const Icon = service.icon;
                        const isCurrent = activeTab === service.tab;
                        return (
                          <div
                            key={service.id}
                            onClick={() => {
                              if (service.id === 'full-astrology-report' && onOpenFullReport) {
                                onOpenFullReport();
                              } else {
                                setActiveTab(service.tab);
                              }
                              setServicesDropdownOpen(false);
                              setServiceSearch('');
                            }}
                            className={`py-3 px-3 min-h-[44px] rounded-xl transition-all flex items-center justify-between gap-2.5 cursor-pointer hover:bg-amber-50/70 group ${
                              isCurrent ? 'bg-amber-50 border border-amber-200/60' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-amber-100/70 text-amber-900 group-hover:bg-amber-900 group-hover:text-white transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-bold text-stone-900 truncate">
                                    {service.name}
                                  </span>
                                </div>
                                <p className="text-[11px] text-stone-500 leading-tight mt-0.5 line-clamp-1">
                                  {service.tagline}
                                </p>
                              </div>
                            </div>

                            <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-900 group-hover:translate-x-0.5 transition-all shrink-0" />
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Footer link to Global Life Topics Search & About Us */}
                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between px-1 relative z-10 text-xs gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setServicesDropdownOpen(false);
                        onOpenSearch();
                      }}
                      className="py-2.5 min-h-[44px] text-xs font-semibold text-amber-800 hover:text-amber-950 flex items-center gap-1.5 transition-colors cursor-pointer group"
                    >
                      <Search className="w-3.5 h-3.5 text-amber-700 group-hover:scale-110 transition-transform" />
                      <span>Search topics &rarr;</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setServicesDropdownOpen(false);
                        setActiveTab('about');
                      }}
                      className="py-2.5 min-h-[44px] text-xs font-bold text-stone-600 hover:text-amber-900 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>About Us &rarr;</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Store (Always visible, NEVER placed inside services) */}
            <button
              id="nav-tab-store"
              onClick={() => setActiveTab('store')}
              className={`px-3 lg:px-4 py-3 min-h-[44px] rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'store'
                  ? 'bg-amber-900 text-amber-50 shadow-xs font-semibold'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Store</span>
            </button>
          </nav>

          {/* Quick Actions (Language Selector + Mobile Search + Cart + User) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* 22 Indian Languages Selector Dropdown */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                title="Select Indian Official Language"
              >
                <Globe className="w-3.5 h-3.5 text-amber-800" />
                <span className="hidden md:inline font-bold">
                  {INDIAN_LANGUAGES.find((l) => l.code === selectedLanguage)?.nativeName || 'English'}
                </span>
                <span className="md:hidden font-mono uppercase">{selectedLanguage}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-stone-200 p-2 z-50 animate-fadeIn max-h-96 overflow-y-auto no-scrollbar">
                  <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-100">
                    22 Official Indian Languages (+ English)
                  </div>
                  <div className="py-1 space-y-0.5">
                    {INDIAN_LANGUAGES.map((lang) => {
                      const isSelected = selectedLanguage === lang.code;
                      return (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setSelectedLanguage(lang.code);
                            localStorage.setItem('astronava_lang', lang.code);
                            setLangDropdownOpen(false);
                            window.dispatchEvent(new CustomEvent('astronava-lang-change', { detail: lang.code }));
                          }}
                          className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-amber-900 text-white shadow-2xs'
                              : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                          }`}
                        >
                          <div>
                            <span className="font-bold">{lang.nativeName}</span>
                          </div>
                          {isSelected && <span className="text-[10px] font-mono bg-amber-800 px-1.5 py-0.5 rounded text-amber-100">Active</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Search Button */}
            <button
              id="btn-mobile-search"
              type="button"
              onClick={onOpenSearch}
              className="sm:hidden w-9 h-9 rounded-xl flex items-center justify-center bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 transition-colors cursor-pointer"
              title="Search astrology topics"
            >
              <Search className="w-4 h-4 text-amber-800" />
            </button>

            {/* Quick Cart Button */}
            <button
              id="btn-header-cart"
              type="button"
              onClick={openCart}
              className="relative h-9 px-2.5 sm:px-3 rounded-xl bg-stone-100 hover:bg-amber-100/70 text-stone-700 hover:text-amber-950 border border-stone-200 hover:border-amber-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-amber-800" />
              <span className="hidden sm:inline text-xs font-semibold">Cart</span>
            </button>

            {user ? (
              <div className="relative" ref={userDropdownRef}>
                <button
                  id="btn-user-profile"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="h-9 px-3.5 sm:px-4 rounded-full bg-[#78350F] hover:bg-[#5f280a] text-white text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 ease-out hover:scale-105 active:scale-95 shadow-md hover:shadow-lg cursor-pointer border border-amber-800/80"
                >
                  <div className="w-6 h-6 rounded-full bg-amber-950 text-amber-200 flex items-center justify-center text-[11px] font-extrabold shadow-sm ring-1 ring-amber-400/30">
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="max-w-[70px] sm:max-w-[100px] truncate hidden xs:inline">
                    {user.displayName || 'Member'}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 top-[calc(100%+8px)] w-56 bg-white rounded-2xl border border-stone-200 shadow-xl p-3 z-50 animate-fadeIn space-y-2"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-2 py-1.5 border-b border-stone-100">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        <span>Astronava Member</span>
                      </div>
                      <p className="text-[11px] text-stone-500 truncate mt-0.5">
                        {user.email || 'Member Account'}
                      </p>
                    </div>

                    
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="w-full px-2.5 py-1.5 text-left text-xs font-semibold text-stone-800 hover:bg-stone-100 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-amber-800" />
                      <span>My Profile &amp; Birth Details</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('horoscope')}
                      className="w-full px-2.5 py-1.5 text-left text-xs font-medium text-stone-700 hover:bg-stone-100 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <Sun className="w-3.5 h-3.5 text-amber-600" />
                      <span>Personalized Horoscope</span>
                    </button>

                    {isAdminUser && (
                      <button
                        onClick={() => {
                          window.location.href = '/mastercontrol';
                        }}
                        className="w-full px-2.5 py-2 text-left text-xs font-bold text-amber-950 bg-amber-500/15 hover:bg-amber-500/25 rounded-xl transition-colors flex items-center gap-2 cursor-pointer border border-amber-500/30"
                      >
                        <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="truncate">Master Control Console</span>
                          <span className="text-[10px] font-medium text-amber-800">astronava.com/mastercontrol</span>
                        </div>
                      </button>
                    )}

                    <button
                      onClick={() => signOut()}
                      className="w-full px-2 py-1.5 text-left text-xs font-semibold text-rose-700 hover:bg-rose-50 rounded-lg transition-colors flex items-center gap-2 cursor-pointer border-t border-stone-100 pt-2"
                    >
                      <LogOut className="w-3.5 h-3.5 text-rose-600" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="btn-user-profile"
                onClick={() => openAuthModal('Sign in to access your Astronava Member Profile & Birth Details')}
                className={`h-9 px-4 sm:px-5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all duration-200 ease-out hover:scale-105 active:scale-95 shadow-md hover:shadow-lg cursor-pointer shrink-0 border ${
                  activeTab === 'profile'
                    ? 'bg-[#78350F] text-amber-50 border-amber-800 shadow-md ring-1 ring-amber-400/30'
                    : 'bg-[#78350F] hover:bg-[#5f280a] text-white border-amber-800/80'
                }`}
                title="Astronava Member Profile"
              >
                <User className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                <span>Profile</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Row (TASK 9) */}
        <div className="flex md:hidden overflow-x-auto py-2.5 gap-2 border-t border-stone-200/80 no-scrollbar -mx-3.5 px-3.5 sm:-mx-6 sm:px-6">
            {/* Quick Search Tab for Mobile */}
            <button
              id="mobile-nav-search"
              onClick={onOpenSearch}
              className="whitespace-nowrap px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all active:scale-95 bg-amber-100/70 hover:bg-amber-100 text-amber-950 border border-amber-300/80 shadow-2xs cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-amber-800" />
              <span>Search</span>
            </button>
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'generator', label: 'Kundli', icon: Sparkles },
              { id: 'horoscope', label: 'Horoscope', icon: Sun },
              { id: 'match', label: 'Match', icon: Heart },
              { id: 'gemstones', label: 'Gemstones', icon: Gem },
              { id: 'numerology', label: 'Numerology', icon: Hash },
              { id: 'name-correction', label: 'Name Correction', icon: SpellCheck },
              { id: 'store', label: 'Store', icon: ShoppingBag },
              { id: 'profile', label: 'Profile', icon: User },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'profile' && !user) {
                      openAuthModal('Sign in to access your Profile');
                    } else {
                      setActiveTab(item.id as any);
                    }
                  }}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 shrink-0 transition-all active:scale-95 shadow-2xs ${
                    isActive
                      ? 'bg-amber-900 text-amber-50 font-bold shadow-xs'
                      : 'bg-stone-100/90 text-stone-700 hover:bg-stone-200 border border-stone-200/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
      </div>
    </header>
  );
};
