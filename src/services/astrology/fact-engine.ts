/**
 * Fact Engine (fact-engine.ts)
 * Maps chart parameters (Planets, Houses, Signs, Aspects, Dignity, Lordship)
 * into a strictly normalized array of standardized fact IDs (e.g. P.MARS.H4).
 * Ensures UI consistently references source data for each insight deterministically.
 */

import { CompleteKundliData, GrahaSpashta } from '../../data/vedicEphemeris';
import { PlanetId, HouseNumber } from '../../types/astrology';

export interface NormalizedFact {
  id: string; // e.g. 'P.MARS.H4', 'DIGNITY.EXALTED.SUN', 'LORD.H1.IN.H10', 'HOUSE.4.OCCUPANT.MARS'
  category: 'Placement' | 'Dignity' | 'Aspect' | 'Lordship' | 'Yoga' | 'Dasha' | 'House';
  planet?: PlanetId;
  house?: HouseNumber;
  salienceScore: number;
  description: string;
}

export function extractChartFacts(kundliData: CompleteKundliData): NormalizedFact[] {
  const facts: NormalizedFact[] = [];
  const grahas = kundliData.grahas || {};
  const lagnaSign = kundliData.lagna?.signNumber || 1;
  const houseOccupants = kundliData.houseOccupants || {};
  const bhavaSummaries = kundliData.bhavaSummaries || [];

  // 1. Placement, Dignity, Retrogression, Combustion facts
  Object.values(grahas).forEach((g: GrahaSpashta) => {
    const planetKey = g.id.toUpperCase();
    const placeId = `P.${planetKey}.H${g.house}`;
    let salience = 5;

    // Dignity evaluation
    if (g.dignity?.includes('Exalted')) {
      salience += 4;
      facts.push({
        id: `DIGNITY.EXALTED.${planetKey}`,
        category: 'Dignity',
        planet: g.id,
        house: g.house,
        salienceScore: 8,
        description: `${g.name} is Exalted in ${g.rashiName}, providing peak constructive potential.`
      });
    } else if (g.dignity?.includes('Debilitated')) {
      salience += 3;
      facts.push({
        id: `DIGNITY.DEBILITATED.${planetKey}`,
        category: 'Dignity',
        planet: g.id,
        house: g.house,
        salienceScore: 7,
        description: `${g.name} is Debilitated in ${g.rashiName}, requiring conscious remedial balance.`
      });
    } else if (g.dignity?.includes('Own') || g.dignity?.includes('Moolatrikona')) {
      salience += 3;
      facts.push({
        id: `DIGNITY.OWN.${planetKey}`,
        category: 'Dignity',
        planet: g.id,
        house: g.house,
        salienceScore: 6,
        description: `${g.name} occupies its Own or Moolatrikona sign in house ${g.house}.`
      });
    } else {
      facts.push({
        id: `DIGNITY.NEUTRAL.${planetKey}`,
        category: 'Dignity',
        planet: g.id,
        house: g.house,
        salienceScore: 5,
        description: `${g.name} maintains neutral dignity in house ${g.house}.`
      });
    }

    if (g.isRetrograde) {
      salience += 2;
      facts.push({
        id: `RETRO.${planetKey}`,
        category: 'Placement',
        planet: g.id,
        house: g.house,
        salienceScore: 6,
        description: `${g.name} is Retrograde (Vakra) in house ${g.house}, turning energy inward.`
      });
    }

    if (g.isCombust) {
      salience += 1;
      facts.push({
        id: `COMBUST.${planetKey}`,
        category: 'Placement',
        planet: g.id,
        house: g.house,
        salienceScore: 5,
        description: `${g.name} is combust near the Sun in house ${g.house}.`
      });
    }

    facts.push({
      id: placeId,
      category: 'Placement',
      planet: g.id,
      house: g.house,
      salienceScore: salience,
      description: `${g.name} positioned in house ${g.house} (${g.rashiName})`
    });
  });

  // 2. Lordship facts (House Lords mapped strictly: LORD.H{num}.IN.H{house})
  const rashiLords = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  
  ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as HouseNumber[]).forEach((hNum) => {
    const signNum = (((lagnaSign - 1 + (hNum - 1)) % 12) + 1);
    const lordName = rashiLords[signNum - 1];
    const lordPlanetId = Object.keys(grahas).find((pId) => {
      const g = grahas[pId as PlanetId];
      return g.rashiLord === lordName || g.name.toLowerCase() === lordName.toLowerCase();
    }) as PlanetId | undefined;

    if (lordPlanetId && grahas[lordPlanetId]) {
      const lordHouse = grahas[lordPlanetId].house;
      const lordshipFactId = `LORD.H${hNum}.IN.H${lordHouse}`;
      let lordSalience = hNum === 1 || hNum === 10 || hNum === 9 || hNum === 5 ? 7 : 5;

      facts.push({
        id: lordshipFactId,
        category: 'Lordship',
        planet: lordPlanetId,
        house: lordHouse,
        salienceScore: lordSalience,
        description: `Lord of house ${hNum} (${lordName}) sits in house ${lordHouse}.`
      });
    }
  });

  // 3. Strict House-Level Normalization Facts (HOUSE.{num}.OCCUPANT.{planet} & HOUSE.{num}.SIGN)
  ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as HouseNumber[]).forEach((hNum) => {
    const occupants = houseOccupants[hNum] || [];
    occupants.forEach((pId) => {
      facts.push({
        id: `HOUSE.${hNum}.OCCUPANT.${pId.toUpperCase()}`,
        category: 'House',
        planet: pId,
        house: hNum,
        salienceScore: 6,
        description: `House ${hNum} is occupied by ${pId.toUpperCase()}`
      });
    });

    const bhava = bhavaSummaries.find((b) => b.houseNumber === hNum);
    if (bhava) {
      facts.push({
        id: `HOUSE.${hNum}.SIGN.${bhava.signName.toUpperCase()}`,
        category: 'House',
        house: hNum,
        salienceScore: 5,
        description: `House ${hNum} governed by sign ${bhava.signName} (Lord: ${bhava.lord})`
      });
    }
  });

  // 4. Yoga facts
  if (kundliData.yogas && kundliData.yogas.length > 0) {
    kundliData.yogas.forEach((yoga, idx) => {
      facts.push({
        id: `YOGA.${idx + 1}`,
        category: 'Yoga',
        salienceScore: 9,
        description: `${yoga.name}: ${yoga.description}`
      });
    });
  }

  // 5. Dasha facts
  const currentMahadasha = kundliData.vimshottariDasha?.currentMahadasha;
  if (currentMahadasha) {
    facts.push({
      id: `DASHA.MAHA.${currentMahadasha.lordName.toUpperCase()}`,
      category: 'Dasha',
      salienceScore: 8,
      description: `Active Mahadasha of ${currentMahadasha.lordName} shaping current life focus.`
    });
  }

  // Sort by salience descending
  facts.sort((a, b) => b.salienceScore - a.salienceScore);

  return facts;
}

/**
 * Selects only the top 6-8 most salient facts as required by the technical specification.
 */
export function getTopSalientFacts(kundliData: CompleteKundliData, limit: number = 8): NormalizedFact[] {
  const allFacts = extractChartFacts(kundliData);
  // Deduplicate by fact ID
  const uniqueMap = new Map<string, NormalizedFact>();
  allFacts.forEach((f) => {
    if (!uniqueMap.has(f.id)) {
      uniqueMap.set(f.id, f);
    }
  });
  const uniqueFacts = Array.from(uniqueMap.values());
  uniqueFacts.sort((a, b) => b.salienceScore - a.salienceScore);
  return uniqueFacts.slice(0, limit);
}

/**
 * Retrieves normalized facts strictly associated with a given house number.
 */
export function getFactsForHouse(houseNum: HouseNumber, kundliData: CompleteKundliData): NormalizedFact[] {
  const allFacts = extractChartFacts(kundliData);
  return allFacts.filter((f) => f.house === houseNum);
}
