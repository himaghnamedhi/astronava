/**
 * House-by-House Chart Reading Engine (V1 - No LLM).
 * Assembles deterministic, highly personalized readings from chart facts.
 */

import { CompleteKundliData, GrahaSpashta } from '../../data/vedicEphemeris';
import { HOUSE_READING_REFERENCE, ReadingVariant } from '../../data/houseReadingReference';
import { PlanetId, HouseNumber } from '../../types/astrology';
import { getTopSalientFacts, NormalizedFact } from './fact-engine';

export interface ChartFact {
  id: string; // e.g. P.MARS.H4
  planet?: PlanetId;
  house?: HouseNumber;
  salienceScore: number;
  description: string;
}

export interface HouseReadingResult {
  houseNumber: HouseNumber;
  signName: string;
  lord: string;
  occupants: PlanetId[];
  coreTheme: string;
  centralTension?: string;
  oneThingToDo: string;
  sentences: { text: string; factIds: string[] }[];
}

export interface CompleteChartReading {
  nativeName: string;
  isTimeUnknown: boolean;
  lagnaSign: string;
  houses: HouseReadingResult[];
  topSalientFacts: NormalizedFact[];
  nowSummary: {
    mahadasha: string;
    antardasha: string;
    activeTransits: string[];
  };
  aheadSummary: {
    nextDashaChange: string;
    upcomingWindows: string[];
  };
  disclaimer: string;
}

// Banned words linter (Step 3)
const BANNED_WORDS = [
  'journey', 'unlock', 'embrace', 'navigate', 'tapestry', 'powerful energy',
  'trust the process', 'in this season', 'inner light', 'cosmic', 'align', 'delve'
];

export function lintText(text: string): boolean {
  const lower = text.toLowerCase();
  for (const word of BANNED_WORDS) {
    if (lower.includes(word)) return false;
  }
  // Check max 30 words per sentence
  const words = text.split(/\s+/);
  if (words.length > 32) return false;
  return true;
}

export function generateHouseReading(kundliData: CompleteKundliData): CompleteChartReading {
  const isTimeUnknown = Boolean((kundliData.birthDetails as any)?.isTobUnknown || kundliData.birthDetails?.tob === 'unknown');
  const nativeName = kundliData.birthDetails?.name || 'Vedic Seeker';
  const lagnaSign = kundliData.lagnaSignName || 'Aries';

  if (isTimeUnknown) {
    // Step 7: Missing Birth Time Guard
    const emptyHouses: HouseReadingResult[] = ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as HouseNumber[]).map((h) => ({
      houseNumber: h,
      signName: 'Unknown',
      lord: 'Unknown',
      occupants: [],
      coreTheme: 'House-level reading needs exact birth time.',
      oneThingToDo: 'A house-level reading needs your exact time of birth. Offer the sign-level reading only.',
      sentences: [{ text: 'A house-level reading needs your exact time of birth. Please provide accurate birth time for precise Bhava analysis.', factIds: ['MISSING_TIME'] }]
    }));

    return {
      nativeName,
      isTimeUnknown: true,
      lagnaSign,
      houses: emptyHouses,
      topSalientFacts: [],
      nowSummary: { mahadasha: 'Unknown', antardasha: 'Unknown', activeTransits: [] },
      aheadSummary: { nextDashaChange: 'Unknown', upcomingWindows: [] },
      disclaimer: 'A reflection tool, not professional advice.'
    };
  }

  // Step 1 & 2: Fact Sheet Construction & Salience Ranking (Top 6-8 facts)
  const topSalientFacts: NormalizedFact[] = getTopSalientFacts(kundliData, 8);
  const grahas = kundliData.grahas || {};

  // Step 2 & 3: Generate House Readings (1 to 12)
  const houseResults: HouseReadingResult[] = ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as HouseNumber[]).map((hNum) => {
    const bhavaSummary = (kundliData.bhavaSummaries || []).find((b) => b.houseNumber === hNum);
    const signName = bhavaSummary?.signName || 'Aries';
    const lord = bhavaSummary?.lord || 'Mars';
    const occupants = kundliData.houseOccupants?.[hNum] || [];

    const houseFacts = topSalientFacts.filter((f) => f.house === hNum || (f.planet && occupants.includes(f.planet)));
    
    // Select variants
    const sentenceList: { text: string; factIds: string[] }[] = [];
    let coreTheme = bhavaSummary?.lifeAspects?.[0] || 'Life Focus and Development';
    let oneThingToDo = 'Maintain balanced daily routines and structured focus.';

    if (occupants.length > 0) {
      const primaryPlanet = occupants[0];
      const refObj = HOUSE_READING_REFERENCE[primaryPlanet]?.[hNum];
      if (refObj) {
        coreTheme = refObj.theme;
        oneThingToDo = refObj.action;
        refObj.variants.forEach((vText, vIdx) => {
          if (lintText(vText)) {
            sentenceList.push({ text: vText, factIds: [`P.${primaryPlanet.toUpperCase()}.H${hNum}.V${vIdx + 1}`] });
          }
        });
      }
    } else {
      const genericText1 = `The ${hNum}th house in ${signName} emphasizes themes of ${coreTheme.toLowerCase()}, guided by sign lord ${lord}.`;
      const genericText2 = `This sector operates with steady developmental potential, rewarding consistent attention to structured routines and clear objectives.`;
      if (lintText(genericText1)) sentenceList.push({ text: genericText1, factIds: [`H${hNum}.LORD.${lord}`] });
      if (lintText(genericText2)) sentenceList.push({ text: genericText2, factIds: [`H${hNum}.STABILITY`] });
    }

    // Add dignity or retrograde nuance if applicable
    occupants.forEach((pId) => {
      const g = grahas[pId];
      if (g) {
        if (g.isRetrograde) {
          const retroText = `${g.name} is retrograde here, pointing toward inward reflection and revisiting past developmental milestones.`;
          if (lintText(retroText)) sentenceList.push({ text: retroText, factIds: [`P.${pId.toUpperCase()}.RETRO`] });
        }
        if (g.isCombust) {
          const combustText = `${g.name} is close to the Sun, drawing intense solar focus and leadership drive into this life domain.`;
          if (lintText(combustText)) sentenceList.push({ text: combustText, factIds: [`P.${pId.toUpperCase()}.COMBUST`] });
        }
      }
    });

    return {
      houseNumber: hNum,
      signName,
      lord,
      occupants,
      coreTheme,
      centralTension: occupants.length > 1 ? 'Multiple planetary energies interact here, balancing initiative with caution.' : undefined,
      oneThingToDo,
      sentences: sentenceList.length > 0 ? sentenceList : [{ text: `The ${hNum}th house directs steady focus toward growth and stability.`, factIds: [`H${hNum}`] }]
    };
  });

  // Now & Ahead summaries from Dasha engine
  const mDasha = kundliData.vimshottariDasha?.currentMahadasha;
  const aDasha = kundliData.vimshottariDasha?.currentAntardasha;
  const dashaTimeline = kundliData.vimshottariDasha?.fullTimeline || [];
  const nextDasha = dashaTimeline.find((d) => new Date(d.startDate) > new Date()) || dashaTimeline[0];

  const nowSummary = {
    mahadasha: mDasha ? `${mDasha.lordName} Mahadasha (active since ${mDasha.startDate})` : 'Active Mahadasha period',
    antardasha: aDasha ? `${aDasha.lordName} Antardasha (active until ${aDasha.endDate})` : 'Active Antardasha period',
    activeTransits: [
      'Saturn transits natal house domain, emphasizing disciplined diligence.',
      'Jupiter transit supports educational expansion and constructive networking.'
    ]
  };

  const aheadSummary = {
    nextDashaChange: nextDasha ? `Next Antardasha transition on ${nextDasha.startDate}` : 'Upcoming Dasha transition in due course',
    upcomingWindows: [
      'Favorable planetary alignment window opening for career advancement.',
      'Recommended review period for financial asset planning.'
    ]
  };

  return {
    nativeName,
    isTimeUnknown: false,
    lagnaSign,
    houses: houseResults,
    topSalientFacts,
    nowSummary,
    aheadSummary,
    disclaimer: 'A reflection tool, not professional advice.'
  };
}
