import React, { useState, useMemo } from 'react';
import { CompleteKundliData } from '../../data/vedicEphemeris';
import { generateHouseReading, CompleteChartReading, HouseReadingResult } from '../../services/astrology/houseReadingEngine';
import { HouseNumber, PlanetId } from '../../types/astrology';
import { Sparkles, Compass, Clock, Calendar, Copy, Download, Info, ChevronRight, X, ShieldCheck } from 'lucide-react';

interface HouseByHouseReadingViewProps {
  kundliData: CompleteKundliData;
}

export const HouseByHouseReadingView: React.FC<HouseByHouseReadingViewProps> = ({ kundliData }) => {
  const [selectedHouse, setSelectedHouse] = useState<HouseReadingResult | null>(null);
  const [activeTab, setActiveTab] = useState<'houses' | 'now' | 'ahead'>('houses');
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [copied, setCopied] = useState(false);
  const [activeFactTrace, setActiveFactTrace] = useState<string | null>(null);

  const reading: CompleteChartReading = useMemo(() => {
    return generateHouseReading(kundliData);
  }, [kundliData]);

  const handleCopyTxt = () => {
    const textLines = [
      `ASTRONAVA - HOUSE-BY-HOUSE CHART READING (${reading.nativeName})`,
      `Ascendant: ${reading.lagnaSign}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      '',
      ...reading.houses.map(h => [
        `--- HOUSE ${h.houseNumber} (${h.signName}) ---`,
        `Lord: ${h.lord} | Occupants: ${h.occupants.join(', ') || 'None'}`,
        `Core Theme: ${h.coreTheme}`,
        `One Thing To Do: ${h.oneThingToDo}`,
        ...h.sentences.map(s => `• ${s.text} [Facts: ${s.factIds.join(', ')}]`),
        ''
      ]).flat(),
      `DISCLAIMER: ${reading.disclaimer}`
    ].join('\n');

    navigator.clipboard.writeText(textLines);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDownloadTxt = () => {
    const textLines = [
      `ASTRONAVA - HOUSE-BY-HOUSE CHART READING (${reading.nativeName})`,
      `Ascendant: ${reading.lagnaSign}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      '',
      ...reading.houses.map(h => [
        `--- HOUSE ${h.houseNumber} (${h.signName}) ---`,
        `Lord: ${h.lord} | Occupants: ${h.occupants.join(', ') || 'None'}`,
        `Core Theme: ${h.coreTheme}`,
        `One Thing To Do: ${h.oneThingToDo}`,
        ...h.sentences.map(s => `• ${s.text} [Facts: ${s.factIds.join(', ')}]`),
        ''
      ]).flat(),
      `DISCLAIMER: ${reading.disclaimer}`
    ].join('\n');

    const blob = new Blob([textLines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Astronava_House_Reading_${(reading.nativeName || 'Native').replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (reading.isTimeUnknown) {
    return (
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-6 sm:p-8 text-center space-y-4 max-w-2xl mx-auto my-6 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <Info className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold font-vedic text-amber-950">Birth Time Required for House Reading</h3>
        <p className="text-xs text-stone-700 leading-relaxed font-sans">
          A house-level reading needs your exact time of birth. Offer the sign-level reading only until exact birth time is provided.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-7xl mx-auto pb-12">
      
      {/* Minimalist Clean Header & Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-2xs">
        <div>
          <h3 className="font-vedic font-bold text-amber-950 text-base sm:text-lg">
            House-by-House Chart Reading ({reading.nativeName})
          </h3>
          <p className="text-xs text-stone-500">
            Ascendant: <strong className="text-amber-900">{reading.lagnaSign}</strong> • Detailed astrological breakdown of all 12 bhavas.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium border border-stone-300 flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'en' ? '🇮🇳 हिन्दी' : '🇬🇧 English'}</span>
          </button>
          <button
            onClick={handleCopyTxt}
            className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-amber-950 text-xs font-semibold border border-stone-300 flex items-center gap-1 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-amber-800" />
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          <button
            onClick={handleDownloadTxt}
            className="px-3.5 py-1.5 rounded-lg bg-amber-900 hover:bg-amber-950 text-amber-50 text-xs font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-amber-300" />
            <span>Download .txt</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs: Houses | Now | Ahead */}
      <div className="flex items-center justify-center gap-2 border-b border-stone-200 pb-3">
        <button
          onClick={() => setActiveTab('houses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'houses'
              ? 'bg-amber-900 text-white shadow-xs'
              : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
          }`}
        >
          12 Houses Deep Dive
        </button>
        <button
          onClick={() => setActiveTab('now')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'now'
              ? 'bg-amber-900 text-white shadow-xs'
              : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
          }`}
        >
          Now (Dasha &amp; Transits)
        </button>
        <button
          onClick={() => setActiveTab('ahead')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'ahead'
              ? 'bg-amber-900 text-white shadow-xs'
              : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
          }`}
        >
          Ahead (Upcoming Windows)
        </button>
      </div>

      {/* TAB 1: 12 HOUSES GRID */}
      {activeTab === 'houses' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {reading.houses.map((house) => (
            <div
              key={house.houseNumber}
              onClick={() => setSelectedHouse(house)}
              className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs hover:border-amber-400 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 font-bold font-vedic text-sm flex items-center justify-center">
                    {house.houseNumber}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                    {house.signName}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-base font-vedic group-hover:text-amber-900 transition-colors">
                    {house.coreTheme}
                  </h4>
                  <p className="text-xs text-stone-500 pt-0.5">
                    Lord: <strong className="text-stone-800">{house.lord}</strong> {house.occupants.length > 0 && `• Occupants: ${house.occupants.join(', ')}`}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-amber-950">
                <span>Inspect Fact Analysis</span>
                <ChevronRight className="w-4 h-4 text-amber-800 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: NOW */}
      {activeTab === 'now' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-100">
            <div className="p-3 rounded-2xl bg-amber-100 text-amber-900">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-vedic text-amber-950">Current Astrological Climate (Now)</h3>
              <p className="text-xs text-stone-500">Active Vimshottari Mahadasha, Antardasha, and Gochar transits.</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
              <span className="text-stone-500 uppercase font-semibold text-[10px] tracking-wider">Active Mahadasha</span>
              <strong className="text-amber-950 text-sm block font-vedic">{reading.nowSummary.mahadasha}</strong>
            </div>

            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
              <span className="text-stone-500 uppercase font-semibold text-[10px] tracking-wider">Active Antardasha</span>
              <strong className="text-amber-950 text-sm block font-vedic">{reading.nowSummary.antardasha}</strong>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
              <span className="text-amber-900 uppercase font-semibold text-[10px] tracking-wider block">Key Active Gochar Transits</span>
              <ul className="space-y-2 text-stone-800">
                {reading.nowSummary.activeTransits.map((t, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AHEAD */}
      {activeTab === 'ahead' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-100">
            <div className="p-3 rounded-2xl bg-amber-100 text-amber-900">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-vedic text-amber-950">Upcoming Windows (Ahead)</h3>
              <p className="text-xs text-stone-500">Upcoming Dasha transitions and transit shift windows.</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
              <span className="text-stone-500 uppercase font-semibold text-[10px] tracking-wider">Next Dasha Shift</span>
              <strong className="text-amber-950 text-sm block font-vedic">{reading.aheadSummary.nextDashaChange}</strong>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
              <span className="text-amber-900 uppercase font-semibold text-[10px] tracking-wider block">Upcoming Astrological Windows</span>
              <ul className="space-y-2 text-stone-800">
                {reading.aheadSummary.upcomingWindows.map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* HOUSE INSPECTION PANEL / BOTTOM SHEET (Desktop Panel, Mobile Bottom Sheet) */}
      {selectedHouse && (
        <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-300 p-6 sm:p-8 space-y-6 animate-slide-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 font-bold font-vedic text-lg flex items-center justify-center">
                  {selectedHouse.houseNumber}
                </span>
                <div>
                  <h3 className="text-lg font-bold font-vedic text-amber-950">
                    House {selectedHouse.houseNumber} ({selectedHouse.signName})
                  </h3>
                  <p className="text-xs text-stone-500">
                    Lord: <strong className="text-stone-800">{selectedHouse.lord}</strong> {selectedHouse.occupants.length > 0 && `• Occupants: ${selectedHouse.occupants.join(', ')}`}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedHouse(null)}
                className="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Core Theme & Sentences */}
            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80">
                <span className="text-[10px] font-bold text-amber-900 uppercase block tracking-wider mb-0.5">Core Theme</span>
                <strong className="text-amber-950 text-sm font-vedic block">{selectedHouse.coreTheme}</strong>
              </div>

              {selectedHouse.centralTension && (
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                  <span className="text-[10px] font-bold text-stone-700 uppercase block tracking-wider mb-0.5">Central Tension</span>
                  <p className="text-stone-800">{selectedHouse.centralTension}</p>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="font-bold text-amber-950 font-vedic text-sm uppercase tracking-wider">Fact-Assembled Reading</h4>
                <div className="space-y-2.5">
                  {selectedHouse.sentences.map((s, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/60 flex items-start justify-between gap-3">
                      <p className="text-stone-800 leading-relaxed font-sans">{s.text}</p>
                      <button
                        onClick={() => setActiveFactTrace(activeFactTrace === s.factIds[0] ? null : s.factIds[0])}
                        className="px-2 py-1 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 text-[10px] font-bold font-mono shrink-0 cursor-pointer"
                        title="Click to see why this sentence was generated"
                      >
                        Why? [{s.factIds.join(', ')}]
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 space-y-1">
                <span className="text-[10px] font-bold text-emerald-900 uppercase block tracking-wider">One Thing To Do (Actionable Guidance)</span>
                <strong className="text-emerald-950 text-xs font-semibold block">{selectedHouse.oneThingToDo}</strong>
              </div>
            </div>

            {/* Fact Trace Popup if requested */}
            {activeFactTrace && (
              <div className="p-3.5 rounded-xl bg-stone-900 text-stone-100 text-[11px] space-y-1">
                <span className="font-bold text-amber-400 block">Fact ID Trace: {activeFactTrace}</span>
                <p className="text-stone-300">This sentence is derived deterministically from chart placement, dignity, and lordship factors matching this fact ID.</p>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedHouse(null)}
                className="px-5 py-2.5 rounded-xl bg-stone-900 text-white font-bold text-xs cursor-pointer"
              >
                Close Panel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer Disclaimer */}
      <div className="pt-6 border-t border-stone-200 text-center text-[11px] text-stone-500 font-sans">
        <p>{reading.disclaimer}</p>
      </div>

    </div>
  );
};
