/**
 * Deterministic Reference Table for House-by-House Chart Reading (V1 - No LLM).
 * Provides base variants per graha x bhava pair, dignity modifiers, and action guidelines.
 */

import { PlanetId, HouseNumber } from '../types/astrology';

export interface ReadingVariant {
  id: string;
  theme: string;
  tension?: string;
  action: string;
  variants: string[];
}

// Graha x Bhava base reading reference entries (at least 3 variants per cell)
export const HOUSE_READING_REFERENCE: Record<PlanetId, Record<HouseNumber, ReadingVariant>> = {
  sun: {
    1: {
      id: 'sun_1',
      theme: 'Vitality and Self-Expression',
      action: 'Maintain consistent daily physical exercise and conscious leadership.',
      variants: [
        'Solar energy focused in the first house grants strong physical constitution and commanding personal presence.',
        'With the Sun in the ascendant, leadership inclination is pronounced, though ego sensitivity requires conscious moderation.',
        'A strong solar placement in the first house directs focus toward self-realization, vitality, and independent authority.'
      ]
    },
    2: {
      id: 'sun_2',
      theme: 'Speech and Resource Allocation',
      action: 'Practice measured speech and structured financial budgeting.',
      variants: [
        'Sun in the second house directs ambition toward family resources, financial accumulation, and authoritative speech.',
        'Financial matters carry solar intensity here, bringing earning capacity through independent ventures or government associations.',
        'Speech tends to be direct and persuasive, while wealth acquisition relies on personal assertiveness rather than speculation.'
      ]
    },
    3: {
      id: 'sun_3',
      theme: 'Courage and Skill Development',
      action: 'Channel initiative into structured creative writing or technical mastery.',
      variants: [
        'The third house placement of the Sun increases personal courage, manual dexterity, and resolve in enterprise.',
        'Short journeys and interactions with siblings are marked by high expectations and active leadership roles.',
        'Communications carry authoritative weight, favoring technical disciplines, writing, or administrative coordination.'
      ]
    },
    4: {
      id: 'sun_4',
      theme: 'Domestic Foundation and Inner Peace',
      action: 'Establish a quiet, well-lit home study and prioritize emotional grounding.',
      variants: [
        'Sun in the fourth house links personal identity with home ownership, property, and inner emotional anchorage.',
        'Domestic environment operates under strict personal standards, requiring intentional relaxation to balance inner tension.',
        'Property matters and residential stability receive concentrated focus, often involving land or structural improvements.'
      ]
    },
    5: {
      id: 'sun_5',
      theme: 'Intellect, Creativity and Progeny',
      action: 'Direct speculative energy into disciplined long-term creative projects.',
      variants: [
        'Intellectual pursuits and creative self-expression are illuminated by the Sun in the fifth house.',
        'Relations with children carry high expectations, while speculative ventures demand rigorous risk management.',
        'Mental sharpness and administrative intelligence shine in educational or advisory roles.'
      ]
    },
    6: {
      id: 'sun_6',
      theme: 'Competition, Health and Adversity',
      action: 'Maintain disciplined daily routines and preventive health checkups.',
      variants: [
        'Sun in the sixth house provides resilience against legal opposition, debt burdens, and physical ailments.',
        'Professional conflicts are met with direct resolve, favoring competitive corporate or administrative environments.',
        'Regular checkups and structured dietary discipline are worth keeping up to sustain vitality.'
      ]
    },
    7: {
      id: 'sun_7',
      theme: 'Partnerships and Public Relations',
      action: 'Cultivate collaborative listening in business and marital partnerships.',
      variants: [
        'Sun in the seventh house brings strong-willed business partners or marital dynamics characterized by mutual ambition.',
        'Public visibility is high, though relationship harmony requires balancing personal independence with compromise.',
        'Collaborative ventures succeed best when roles and authority boundaries are clearly defined.'
      ]
    },
    8: {
      id: 'sun_8',
      theme: 'Transformation, Research and Longevity',
      action: 'Investigate deep technical or financial research with systematic rigor.',
      variants: [
        'Sun in the eighth house directs investigative focus toward taxation, research, insurance, or occult studies.',
        'Vitality experiences periodic transformation phases, requiring stress management and prudent rest.',
        'Inherited resources or joint finances demand meticulous documentation and cautious handling.'
      ]
    },
    9: {
      id: 'sun_9',
      theme: 'Higher Philosophy, Ethics and Travel',
      action: 'Pursue structured higher learning or ethical mentorship.',
      variants: [
        'Sun in the ninth house emphasizes higher education, legal philosophy, ethics, and long-distance travel.',
        'Relations with mentors or paternal figures shape worldview, favoring principled leadership positions.',
        'Global perspectives and philosophical inquiry form a core pillar of personal development.'
      ]
    },
    10: {
      id: 'sun_10',
      theme: 'Career Authority and Public Status',
      action: 'Focus executive drive on high-impact administrative or leadership objectives.',
      variants: [
        'Sun in its natural tenth house zenith elevates career ambition, executive responsibility, and public standing.',
        'Professional recognition comes through independent authority, management, or government-related sectors.',
        'Career decisions carry long-term significance, rewarding structured planning and ethical leadership.'
      ]
    },
    11: {
      id: 'sun_11',
      theme: 'Network Gains and Long-Term Goals',
      action: 'Build strategic professional networks aligned with long-term aspirations.',
      variants: [
        'Sun in the eleventh house drives ambition toward financial gains, professional associations, and group influence.',
        'Friend circles often include influential figures, and aspirations are pursued with focused determination.',
        'Income from career is augmented by strategic networking and institutional collaboration.'
      ]
    },
    12: {
      id: 'sun_12',
      theme: 'Isolation, Foreign Connection and Spirit',
      action: 'Allocate daily time for solitary reflection and adequate sleep hygiene.',
      variants: [
        'Sun in the twelfth house directs energy toward foreign lands, institutional settings, or introspective study.',
        'Spiritual retreat and quiet contemplation help restore vitality expended in public engagements.',
        'Expenditures benefit from structured budgeting to avoid impulsive financial outflows.'
      ]
    }
  },
  moon: {
    1: {
      id: 'moon_1',
      theme: 'Emotional Sensitivity and Public Persona',
      action: 'Practice mindfulness to process shifting emotional impressions calmly.',
      variants: [
        'Moon in the ascendant heightens emotional responsiveness, intuition, and public relatability.',
        'Mood fluctuations influence physical vitality, making emotional stability a key asset for success.',
        'Personal presentation is naturally empathetic, drawing cooperation from peers and the public.'
      ]
    },
    2: {
      id: 'moon_2',
      theme: 'Family Security and Expressive Tone',
      action: 'Keep financial records organized and maintain calm family communications.',
      variants: [
        'Moon in the second house ties emotional security to family harmony and stable financial reserves.',
        'Speech is emotionally expressive and persuasive, influencing listeners through empathy.',
        'Dietary habits and monetary choices fluctuate with emotional states, favoring conscious budgeting.'
      ]
    },
    3: {
      id: 'moon_3',
      theme: 'Curiosity and Short Inquiries',
      action: 'Direct restless curiosity into creative writing or skill acquisition.',
      variants: [
        'Moon in the third house stimulates mental agility, short travels, and expressive communication.',
        'Interactions with siblings and neighbors carry emotional weight and frequent contact.',
        'Creative arts, media, or teaching benefit from imaginative versatility and receptive listening.'
      ]
    },
    4: {
      id: 'moon_4',
      theme: 'Emotional Sanctuary and Domestic Life',
      action: 'Create a peaceful home sanctuary with comfortable natural lighting.',
      variants: [
        'Moon in the fourth house anchors emotional well-being in domestic comfort and maternal connection.',
        'Real estate and residential environment deeply impact peace of mind.',
        'Creating a serene living space is essential for emotional recharging.'
      ]
    },
    5: {
      id: 'moon_5',
      theme: 'Imaginative Intellect and Progeny',
      action: 'Engage in creative arts, poetry, or nurturing educational pursuits.',
      variants: [
        'Moon in the fifth house confers intuitive intelligence, creative imagination, and affection for children.',
        'Decision-making blends analytical logic with strong gut feelings.',
        'Hobbies involving art, literature, or music provide restorative mental pleasure.'
      ]
    },
    6: {
      id: 'moon_6',
      theme: 'Daily Wellness and Service Mindset',
      action: 'Prioritize consistent sleep schedules and balanced hydration.',
      variants: [
        'Moon in the sixth house links emotional health directly with daily routines and workplace wellness.',
        'Service to others brings personal fulfillment, though stress management is vital.',
        'Regular checkups are worth keeping up to maintain steady physical vitality.'
      ]
    },
    7: {
      id: 'moon_7',
      theme: 'Partnership Harmony and Client Relations',
      action: 'Foster supportive, communicative dialogues with close partners.',
      variants: [
        'Moon in the seventh house emphasizes emotional closeness in marriage and client-facing roles.',
        'Public perception and partnership dynamics fluctuate with emotional tides.',
        'Success in collaborative ventures depends on mutual emotional reassurance.'
      ]
    },
    8: {
      id: 'moon_8',
      theme: 'Deep Psychology and Intuitive Research',
      action: 'Journal feelings and maintain methodical financial planning.',
      variants: [
        'Moon in the eighth house brings intense emotional depth, psychological intuition, and interest in hidden subjects.',
        'Unpredictable income or joint finances require careful budgeting and calm planning.',
        'Private reflection helps process deep emotional transformations.'
      ]
    },
    9: {
      id: 'moon_9',
      theme: 'Higher Learning and Inspirational Travel',
      action: 'Explore philosophical reading and inspiring cultural travel.',
      variants: [
        'Moon in the ninth house inspires a love for higher philosophy, foreign cultures, and ethical mentorship.',
        'Long journeys bring refreshing mental expansion and new perspectives.',
        'Intuitive faith guides moral decision-making and worldview.'
      ]
    },
    10: {
      id: 'moon_10',
      theme: 'Public Career and Adaptable Leadership',
      action: 'Align career projects with roles that involve public service or community care.',
      variants: [
        'Moon in the tenth house connects professional life with public visibility, commerce, or hospitality.',
        'Career trajectory benefits from adaptability, public relations, and client advocacy.',
        'Professional reputation is sensitive to public sentiment and ethical consistency.'
      ]
    },
    11: {
      id: 'moon_11',
      theme: 'Community Networks and Social Aspirations',
      action: 'Engage actively in collaborative community or professional groups.',
      variants: [
        'Moon in the eleventh house drives ambitions toward social networks, community groups, and financial gains.',
        'Friends and elder mentors offer valuable emotional and practical support.',
        'Group projects flourish when guided by cooperative teamwork.'
      ]
    },
    12: {
      id: 'moon_12',
      theme: 'Subconscious Repose and Foreign Places',
      action: 'Practice meditation and ensure restful solitude before sleep.',
      variants: [
        'Moon in the twelfth house fosters vivid imagination, foreign travels, and charitable empathy.',
        'Solitude is necessary to process subconscious impressions and prevent emotional fatigue.',
        'Mindful budgeting helps navigate fluctuating expenditures.'
      ]
    }
  },
  mars: {
    1: {
      id: 'mars_1',
      theme: 'Physical Drive and Assertive Energy',
      action: 'Channel high physical energy into disciplined athletic training or martial arts.',
      variants: [
        'Mars in the first house confers robust physical stamina, competitive drive, and decisive action.',
        'Impulsive reactions require conscious moderation through structured physical exercise.',
        'Leadership style is direct, courageous, and proactive in overcoming obstacles.'
      ]
    },
    2: {
      id: 'mars_2',
      theme: 'Financial Initiative and Direct Speech',
      action: 'Exercise calm deliberation before making rapid financial commitments.',
      variants: [
        'Mars in the second house drives aggressive wealth accumulation and straightforward speech.',
        'Family matters may experience assertive debates, requiring patience and tact.',
        'Financial enterprise thrives on calculated risk-taking and self-reliance.'
      ]
    },
    3: {
      id: 'mars_3',
      theme: 'Courage, Skill and Technical Mastery',
      action: 'Direct competitive zeal into engineering, sports, or technical proficiency.',
      variants: [
        'Mars in the third house empowers exceptional physical courage, manual skill, and competitive prowess.',
        'Short-term projects and interactions with peers move at a rapid, energetic pace.',
        'Technical aptitude and problem-solving abilities are sharply pronounced.'
      ]
    },
    4: {
      id: 'mars_4',
      theme: 'Property Enterprise and Domestic Drive',
      action: 'Channel domestic energy into home improvements or property development.',
      variants: [
        'Mars in the fourth house directs strong drive toward real estate, vehicles, and home protection.',
        'Domestic environment operates with high activity levels, requiring deliberate moments of calm.',
        'Property ventures benefit from careful legal review before final acquisition.'
      ]
    },
    5: {
      id: 'mars_5',
      theme: 'Strategic Intellect and Competitive Play',
      action: 'Apply tactical thinking to competitive games, coding, or investments.',
      variants: [
        'Mars in the fifth house sharpens tactical intelligence, competitive hobbies, and quick wit.',
        'Relations with children call for patient guidance rather than rigid discipline.',
        'Creative projects are executed with bold strokes and rapid implementation.'
      ]
    },
    6: {
      id: 'mars_6',
      theme: 'Overcoming Obstacles and Legal Defense',
      action: 'Leverage disciplined perseverance to overcome workplace competition.',
      variants: [
        'Mars in the sixth house grants formidable capacity to defeat rivals, debts, and obstacles.',
        'Physical vitality is high, though overexertion should be avoided.',
        'Regular checkups are worth keeping up to maintain optimal stamina.'
      ]
    },
    7: {
      id: 'mars_7',
      theme: 'Partnership Dynamics and Assertive Drive',
      action: 'Practice active compromise and patient listening in partnerships.',
      variants: [
        'Mars in the seventh house brings energetic, ambitious partners and dynamic business collaborations.',
        'Disagreements in partnerships require mindful patience to maintain harmony.',
        'Joint ventures succeed when competitive friction is channeled into shared goals.'
      ]
    },
    8: {
      id: 'mars_8',
      theme: 'Technical Research and Crisis Management',
      action: 'Handle equipment, surgery, or technical repairs with strict safety protocols.',
      variants: [
        'Mars in the eighth house favors technical research, surgery, engineering, or crisis management.',
        'Joint finances and insurance matters require meticulous documentation.',
        'Caution is advised with machinery and sharp instruments.'
      ]
    },
    9: {
      id: 'mars_9',
      theme: 'Principled Action and Dynamic Travel',
      action: 'Channel vigorous energy into defending ethical principles or physical expeditions.',
      variants: [
        'Mars in the ninth house inspires passionate advocacy for beliefs, athletics, and long journeys.',
        'Paternal or mentorship relations may feature lively debates on core principles.',
        'Higher education is pursued with determined focus and energetic persistence.'
      ]
    },
    10: {
      id: 'mars_10',
      theme: 'Executive Command and Career Ambition',
      action: 'Direct assertive leadership into high-stakes management or technical projects.',
      variants: [
        'Mars in the tenth house drives executive ambition, engineering prowess, and corporate leadership.',
        'Professional obstacles are tackled with fierce determination and decisive execution.',
        'Career rewards those who take calculated risks and lead by example.'
      ]
    },
    11: {
      id: 'mars_11',
      theme: 'Venture Gains and Goal Achievement',
      action: 'Drive collective team efforts toward ambitious financial targets.',
      variants: [
        'Mars in the eleventh house accelerates income generation through competitive enterprise and networks.',
        'Aspirations are pursued with relentless energy and targeted action.',
        'Collaborative group ventures thrive under energetic leadership.'
      ]
    },
    12: {
      id: 'mars_12',
      theme: 'Hidden Expenses and Solitary Drive',
      action: 'Channel drive into private research or rigorous physical workouts.',
      variants: [
        'Mars in the twelfth house directs energy toward foreign locations or behind-the-scenes projects.',
        'Impulsive expenditures require careful oversight and disciplined budgeting.',
        'Regular physical exercise helps release pent-up nervous tension.'
      ]
    }
  },
  mercury: {
    1: {
      id: 'mercury_1',
      theme: 'Analytical Intellect and Articulate Speech',
      action: 'Engage in continuous learning and articulate communication.',
      variants: [
        'Mercury in the first house confers sharp intellect, linguistic fluency, and youthful versatility.',
        'Decision-making is driven by logic, data analysis, and intellectual curiosity.',
        'Personal presentation is articulate, witty, and intellectually engaging.'
      ]
    },
    2: {
      id: 'mercury_2',
      theme: 'Financial Accounting and Commercial Speech',
      action: 'Maintain meticulous accounting and clear contractual agreements.',
      variants: [
        'Mercury in the second house favors financial commerce, accounting, writing, and eloquent speech.',
        'Family discussions benefit from diplomatic, well-reasoned dialogue.',
        'Earning potential is enhanced by advisory, sales, or analytical skills.'
      ]
    },
    3: {
      id: 'mercury_3',
      theme: 'Writing, Media and Technical Communication',
      action: 'Channel analytical skill into writing, coding, or media production.',
      variants: [
        'Mercury in the third house empowers writing, publishing, coding, and media proficiency.',
        'Short travels and peer networking are intellectually stimulating and frequent.',
        'Manual dexterity and technical learning happen with remarkable speed.'
      ]
    },
    4: {
      id: 'mercury_4',
      theme: 'Domestic Studies and Organized Home',
      action: 'Set up an organized home office or study library.',
      variants: [
        'Mercury in the fourth house favors home-based intellectual work, real estate documentation, and study.',
        'Domestic atmosphere thrives on lively conversation and educational activities.',
        'Property paperwork requires careful, detailed verification.'
      ]
    },
    5: {
      id: 'mercury_5',
      theme: 'Academic Brilliance and Strategic Wit',
      action: 'Pursue advanced studies, mathematics, or strategic games.',
      variants: [
        'Mercury in the fifth house enhances academic scholarship, wit, writing, and financial analysis.',
        'Relations with children involve playful, educational dialogue.',
        'Creative writing and problem-solving are executed with nimble brilliance.'
      ]
    },
    6: {
      id: 'mercury_6',
      theme: 'Problem Solving, Editing and Health Analysis',
      action: 'Apply methodical analysis to resolve complex workplace problems.',
      variants: [
        'Mercury in the sixth house favors accounting, editing, medical diagnostics, and dispute resolution.',
        'Workplace communication is precise and efficient.',
        'Regular checkups are worth keeping up to maintain balanced nervous energy.'
      ]
    },
    7: {
      id: 'mercury_7',
      theme: 'Contractual Partnerships and Diplomatic Negotiation',
      action: 'Ensure all partnership terms are explicitly documented in writing.',
      variants: [
        'Mercury in the seventh house brings intellectual, communicative partners and successful negotiations.',
        'Marital harmony relies on open, articulate conversation and mutual mental respect.',
        'Business collaborations thrive on clear contracts and transparent communication.'
      ]
    },
    8: {
      id: 'mercury_8',
      theme: 'Actuarial Research, Taxation and Investigation',
      action: 'Apply detailed analytical rigor to taxation, audits, or technical research.',
      variants: [
        'Mercury in the eighth house favors actuarial science, tax auditing, research, and data security.',
        'Hidden information or complex puzzles are investigated with keen fascination.',
        'Financial records demand scrupulous attention to detail.'
      ]
    },
    9: {
      id: 'mercury_9',
      theme: 'Higher Scholarship and Publishing',
      action: 'Pursue academic publishing, teaching, or philosophical study.',
      variants: [
        'Mercury in the ninth house favors higher education, publishing, law, and international communication.',
        'Mentors and teachers appreciate intellectual engagement and thoughtful inquiry.',
        'Travel combines leisure with educational exploration.'
      ]
    },
    10: {
      id: 'mercury_10',
      theme: 'Professional Advisory and Commerce',
      action: 'Channel intellectual agility into consulting, commerce, or administration.',
      variants: [
        'Mercury in the tenth house elevates careers in consulting, journalism, commerce, or IT.',
        'Professional reputation rests on clear communication, strategy, and problem-solving.',
        'Multi-tasking and administrative coordination are handled with ease.'
      ]
    },
    11: {
      id: 'mercury_11',
      theme: 'Commercial Networks and Strategic Alliances',
      action: 'Build professional alliances through trade associations and networking.',
      variants: [
        'Mercury in the eleventh house fosters profitable commercial networks and intellectual friendships.',
        'Gains arrive through writing, trading, consulting, or group collaborations.',
        'Long-term goals are planned with meticulous calculation.'
      ]
    },
    12: {
      id: 'mercury_12',
      theme: 'Foreign Correspondence and Research Writing',
      action: 'Engage in solitary writing, coding, or foreign correspondence.',
      variants: [
        'Mercury in the twelfth house favors foreign correspondence, research, coding, or contemplative writing.',
        'Quiet solitude enhances concentration and creative output.',
        'Budget tracking helps manage incidental expenses.'
      ]
    }
  },
  jupiter: {
    1: {
      id: 'jupiter_1',
      theme: 'Wisdom, Optimism and Personal Growth',
      action: 'Embrace lifelong learning and ethical mentorship.',
      variants: [
        'Jupiter in the first house confers dignity, optimism, philosophical wisdom, and robust health.',
        'Personal presence is naturally inspiring, commanding respect through fairness and knowledge.',
        'Life path benefits from natural protection and expansive opportunities.'
      ]
    },
    2: {
      id: 'jupiter_2',
      theme: 'Prosperity, Family Values and Eloquence',
      action: 'Invest wisely in stable assets and practice generous stewardship.',
      variants: [
        'Jupiter in the second house attracts steady wealth accumulation, ethical speech, and family harmony.',
        'Financial resources grow through advisory, educational, or banking channels.',
        'Speech is wise, measured, and well-received in social gatherings.'
      ]
    },
    3: {
      id: 'jupiter_3',
      theme: 'Noble Enterprise and Scholarly Communication',
      action: 'Share knowledge through teaching, mentoring, or publishing.',
      variants: [
        'Jupiter in the third house supports ethical enterprise, teaching, and supportive sibling ties.',
        'Communications carry an educational and uplifting tone.',
        'Short journeys bring fortunate encounters and learning experiences.'
      ]
    },
    4: {
      id: 'jupiter_4',
      theme: 'Domestic Happiness, Property and Inner Peace',
      action: 'Create a welcoming family home that honors traditional values.',
      variants: [
        'Jupiter in the fourth house brings domestic peace, comfortable real estate, and maternal support.',
        'Family life is centered around moral values, hospitality, and comfort.',
        'Property acquisitions prove fortunate and stable over time.'
      ]
    },
    5: {
      id: 'jupiter_5',
      theme: 'Higher Knowledge, Creativity and Wise Progeny',
      action: 'Mentor younger students or study classical philosophy and wisdom.',
      variants: [
        'Jupiter in the fifth house blesses intellectual wisdom, creative genius, and promising progeny.',
        'Advisory and teaching roles bring natural authority and fulfillment.',
        'Speculative investments succeed when guided by long-term ethical principles.'
      ]
    },
    6: {
      id: 'jupiter_6',
      theme: 'Service, Healing and Ethical Resolution',
      action: 'Offer counseling, mentorship, or healthcare support to those in need.',
      variants: [
        'Jupiter in the sixth house aids recovery from illness and graceful resolution of disputes.',
        'Workplace contributions are valued for fairness and wise counsel.',
        'Regular checkups are worth keeping up to maintain balanced vitality.'
      ]
    },
    7: {
      id: 'jupiter_7',
      theme: 'Fortunate Partnerships and Harmonious Marriage',
      action: 'Cultivate mutual respect and shared philosophical goals in partnerships.',
      variants: [
        'Jupiter in the seventh house brings supportive, ethical partners and successful joint ventures.',
        'Marital harmony is anchored in mutual respect and shared wisdom.',
        'Client relationships flourish through trustworthy and honorable dealings.'
      ]
    },
    8: {
      id: 'jupiter_8',
      theme: 'Esoteric Wisdom, Inheritance and Research',
      action: 'Study metaphysics, taxation law, or deep psychological healing.',
      variants: [
        'Jupiter in the eighth house favors esoteric research, inheritance, insurance, and longevity.',
        'Crisis situations are navigated with inner philosophical resilience.',
        'Joint financial matters benefit from transparent, ethical management.'
      ]
    },
    9: {
      id: 'jupiter_9',
      theme: 'Higher Philosophy, Dharma and Global Travel',
      action: 'Immerse in higher studies, spiritual philosophy, and mentoring.',
      variants: [
        'Jupiter in its natural ninth house zenith brings profound fortune, higher wisdom, and global travel.',
        'Relations with teachers and mentors open doors to significant life breakthroughs.',
        'Ethical principles guide every major decision and long-term aspiration.'
      ]
    },
    10: {
      id: 'jupiter_10',
      theme: 'Ethical Leadership and Esteemed Career',
      action: 'Pursue leadership in education, law, governance, or advisory fields.',
      variants: [
        'Jupiter in the tenth house elevates professional standing through integrity, wisdom, and leadership.',
        'Career path often involves teaching, consulting, law, or institutional guidance.',
        'Professional reputation remains exceptionally strong and respected.'
      ]
    },
    11: {
      id: 'jupiter_11',
      theme: 'Prosperous Networks and Abundant Gains',
      action: 'Collaborate with progressive groups to achieve expansive goals.',
      variants: [
        'Jupiter in the eleventh house multiplies financial gains and supportive professional networks.',
        'Aspirations are fulfilled with the backing of wise mentors and affluent friends.',
        'Long-term investments yield steady, rewarding returns.'
      ]
    },
    12: {
      id: 'jupiter_12',
      theme: 'Spiritual Liberation, Charity and Retreat',
      action: 'Dedicate time to charitable giving, meditation, and quiet study.',
      variants: [
        'Jupiter in the twelfth house inspires charitable giving, spiritual retreat, and foreign connections.',
        'Inner peace is found through contemplative study and selfless service.',
        'Expenditures support noble causes, education, or spiritual growth.'
      ]
    }
  },
  venus: {
    1: {
      id: 'venus_1',
      theme: 'Charm, Aesthetic Grace and Physical Harmony',
      action: 'Cultivate personal artistry, design, and graceful presentation.',
      variants: [
        'Venus in the first house confers personal charm, aesthetic refinement, and graceful presence.',
        'Relationships and social harmony hold high priority in daily life.',
        'Appreciation for arts, music, and comfortable living is naturally pronounced.'
      ]
    },
    2: {
      id: 'venus_2',
      theme: 'Aesthetic Wealth, Fine Speech and Comforts',
      action: 'Invest in quality assets and practice pleasant, diplomatic speech.',
      variants: [
        'Venus in the second house attracts luxury, fine foods, pleasant voice, and steady wealth.',
        'Family life is nurtured with warmth, hospitality, and aesthetic comforts.',
        'Financial earnings flow through arts, fashion, hospitality, or luxury goods.'
      ]
    },
    3: {
      id: 'venus_3',
      theme: 'Creative Arts, Music and Harmonious Bonds',
      action: 'Channel artistic taste into music, design, or written expression.',
      variants: [
        'Venus in the third house brings artistic talent, musical inclination, and warm sibling ties.',
        'Communications are polite, persuasive, and aesthetically pleasing.',
        'Short travels bring pleasant social encounters and creative inspiration.'
      ]
    },
    4: {
      id: 'venus_4',
      theme: 'Luxurious Home, Vehicles and Inner Joy',
      action: 'Decorate the home with fine art, plants, and harmonious lighting.',
      variants: [
        'Venus in the fourth house ensures a beautiful home, comfortable vehicles, and deep domestic contentment.',
        'Family environment is peaceful, affectionate, and welcoming.',
        'Real estate investments focus on aesthetic appeal and prime locations.'
      ]
    },
    5: {
      id: 'venus_5',
      theme: 'Romantic Arts, Creativity and Joyful Progeny',
      action: 'Engage in fine arts, romantic poetry, or creative design.',
      variants: [
        'Venus in the fifth house inspires artistic creativity, romance, and affectionate bonds with children.',
        'Entertainment, theater, or design bring great personal joy.',
        'Intellectual pursuits are approached with creative flair and aesthetic appreciation.'
      ]
    },
    6: {
      id: 'venus_6',
      theme: 'Refined Workplace and Wellness Balance',
      action: 'Maintain a balanced, stress-free lifestyle and artistic hobbies.',
      variants: [
        'Venus in the sixth house favors pleasant work environments and supportive colleagues.',
        'Health is maintained best through artistic expression and balanced diet.',
        'Regular checkups are worth keeping up to sustain vitality.'
      ]
    },
    7: {
      id: 'venus_7',
      theme: 'Blissful Partnership and Social Popularity',
      action: 'Nurture mutual appreciation and romance in marital partnership.',
      variants: [
        'Venus in its natural seventh house zenith brings charm, devoted partnership, and public popularity.',
        'Marital relationship is characterized by affection, shared beauty, and harmony.',
        'Client relations and public dealings benefit from natural diplomacy.'
      ]
    },
    8: {
      id: 'venus_8',
      theme: 'Shared Assets, Privacy and Artistry',
      action: 'Manage joint finances and private investments with careful oversight.',
      variants: [
        'Venus in the eighth house favors management of shared wealth, insurance, and private art collections.',
        'Emotional depth combines with aesthetic appreciation in private life.',
        'Financial planning ensures long-term security.'
      ]
    },
    9: {
      id: 'venus_9',
      theme: 'Cultural Travel, Ethics and Refined Philosophy',
      action: 'Explore art history, cultural travel, and ethical philosophies.',
      variants: [
        'Venus in the ninth house inspires love for culture, art, philosophy, and foreign travel.',
        'Mentorship and higher learning are approached with grace and open-mindedness.',
        'Long journeys bring delightful cultural and social experiences.'
      ]
    },
    10: {
      id: 'venus_10',
      theme: 'Creative Career, Fashion and Public Grace',
      action: 'Pursue professional paths in design, entertainment, luxury, or diplomacy.',
      variants: [
        'Venus in the tenth house favors careers in design, fashion, architecture, arts, or public relations.',
        'Professional reputation rests on charm, fairness, and aesthetic excellence.',
        'Working relationships are handled with polished diplomacy.'
      ]
    },
    11: {
      id: 'venus_11',
      theme: 'Social Gains, Luxury and Affluent Networks',
      action: 'Cultivate inspiring friendships and enjoy artistic community events.',
      variants: [
        'Venus in the eleventh house multiplies financial gains and brings affluent, cultured friends.',
        'Aspirations for luxury and social harmony are successfully realized.',
        'Group projects benefit from diplomatic coordination.'
      ]
    },
    12: {
      id: 'venus_12',
      theme: 'Private Retreat, Sleep Comfort and Charity',
      action: 'Create a restful bedroom sanctuary and engage in charitable arts.',
      variants: [
        'Venus in the twelfth house favors luxurious bedroom comforts, private retreat, and charitable giving.',
        'Spiritual devotion is expressed through beauty, music, and quiet contemplation.',
        'Mindful budgeting helps balance lifestyle expenditures.'
      ]
    }
  },
  saturn: {
    1: {
      id: 'saturn_1',
      theme: 'Discipline, Maturity and Enduring Patience',
      action: 'Embrace steady, long-term discipline and regular physical conditioning.',
      variants: [
        'Saturn in the first house fosters profound maturity, disciplined work ethic, and quiet resilience.',
        'Life path unfolds through patient effort and structured personal responsibility.',
        'Physical vitality is sustained by consistent routines and moderation.'
      ]
    },
    2: {
      id: 'saturn_2',
      theme: 'Financial Conservatism and Measured Speech',
      action: 'Practice prudent financial saving and thoughtful, sparing speech.',
      variants: [
        'Saturn in the second house encourages frugal financial management and careful speech.',
        'Wealth is built slowly and securely through persistent, diligent effort.',
        'Family obligations are met with solemn dedication and practical support.'
      ]
    },
    3: {
      id: 'saturn_3',
      theme: 'Stamina, Perseverance and Detailed Labor',
      action: 'Apply persistent effort to long-term technical or writing projects.',
      variants: [
        'Saturn in the third house grants immense endurance, meticulous craftsmanship, and courage.',
        'Short projects require sustained focus and systematic execution.',
        'Sibling relationships are characterized by practical loyalty.'
      ]
    },
    4: {
      id: 'saturn_4',
      theme: 'Home Responsibility and Structural Stability',
      action: 'Invest in sturdy, long-lasting property and structured domestic routines.',
      variants: [
        'Saturn in the fourth house anchors domestic life in property duties and structured routines.',
        'Home maintenance requires diligent, ongoing attention.',
        'Emotional security is found through steady, reliable foundations.'
      ]
    },
    5: {
      id: 'saturn_5',
      theme: 'Methodical Intellect and Calculated Focus',
      action: 'Approach creative or educational goals with rigorous discipline.',
      variants: [
        'Saturn in the fifth house favors methodical study, technical research, and cautious investing.',
        'Relations with children require patient understanding and steady support.',
        'Creative output is polished through patient, repeated refinement.'
      ]
    },
    6: {
      id: 'saturn_6',
      theme: 'Workplace Resilience and Duty to Service',
      action: 'Maintain rigorous daily health routines and reliable workplace service.',
      variants: [
        'Saturn in its strong sixth house position grants endurance against debts, illness, and rivals.',
        'Professional duties are executed with unmatched reliability and stamina.',
        'Regular checkups are worth keeping up to maintain consistent physical well-being.'
      ]
    },
    7: {
      id: 'saturn_7',
      theme: 'Commitment in Partnerships and Mature Bonding',
      action: 'Build long-term trust and mutual reliability in all partnerships.',
      variants: [
        'Saturn in the seventh house brings mature, hardworking partners and stable business contracts.',
        'Marital commitments are taken very seriously, deepening steadily over time.',
        'Partnerships thrive when built on shared responsibility and patience.'
      ]
    },
    8: {
      id: 'saturn_8',
      theme: 'Longevity, Structural Research and Caution',
      action: 'Maintain meticulous records for insurance, taxation, and joint assets.',
      variants: [
        'Saturn in the eighth house favors long life, deep technical research, and prudent asset management.',
        'Unforeseen changes are met with stoic endurance and careful planning.',
        'Joint financial matters require rigorous transparency and caution.'
      ]
    },
    9: {
      id: 'saturn_9',
      theme: 'Traditional Philosophy, Duty and Long Travel',
      action: 'Commit to traditional studies, ethical duty, and structured travel.',
      variants: [
        'Saturn in the ninth house emphasizes traditional values, law, ethics, and steady perseverance.',
        'Higher learning is achieved through persistent, disciplined study.',
        'Long journeys are undertaken for practical or professional purposes.'
      ]
    },
    10: {
      id: 'saturn_10',
      theme: 'Career Mastery, Industry and Public Duty',
      action: 'Dedicate steady effort to long-term career mastery and organizational duty.',
      variants: [
        'Saturn in its natural tenth house zenith brings lasting professional success through tireless industry.',
        'Career rewards patience, administrative structure, and unwavering reliability.',
        'Public standing is built solidly over years of dedicated service.'
      ]
    },
    11: {
      id: 'saturn_11',
      theme: 'Gradual Gains and Long-Term Objectives',
      action: 'Invest steadily in long-term financial plans and reliable networks.',
      variants: [
        'Saturn in the eleventh house ensures steady, enduring financial gains through patient enterprise.',
        'Aspirations are realized through disciplined saving and loyal professional alliances.',
        'Friendships are selective, durable, and deeply dependable.'
      ]
    },
    12: {
      id: 'saturn_12',
      theme: 'Solitary Labor, Foreign Duty and Rest',
      action: 'Allocate time for quiet solitude and structured rest.',
      variants: [
        'Saturn in the twelfth house favors behind-the-scenes research, foreign assignments, and solitude.',
        'Expenditures are kept under strict, conservative control.',
        'Rest and meditation help restore energy expended in heavy duties.'
      ]
    }
  },
  rahu: {
    1: {
      id: 'rahu_1',
      theme: 'Unconventional Ambition and Magnetic Persona',
      action: 'Channel unconventional drive into innovative ventures with ethical grounding.',
      variants: [
        'Rahu in the first house bestows intense personal magnetism, unconventional style, and soaring ambition.',
        'Self-image is driven by a desire to break boundaries and pioneer new paths.',
        'Mindfulness helps balance high ambitions with grounded daily realism.'
      ]
    },
    2: {
      id: 'rahu_2',
      theme: 'Ambitious Wealth and Distinctive Speech',
      action: 'Pursue financial growth while maintaining prudent budgeting.',
      variants: [
        'Rahu in the second house drives unconventional financial enterprise and persuasive speech.',
        'Family traditions may be reinterpreted through modern, independent perspectives.',
        'Earnings can arrive through foreign or innovative commercial channels.'
      ]
    },
    3: {
      id: 'rahu_3',
      theme: 'Bold Initiative and Digital Media',
      action: 'Direct restless enterprise into digital media, tech, or bold ventures.',
      variants: [
        'Rahu in the third house fuels exceptional courage, digital media talent, and restless ambition.',
        'Short projects and networking are approached with innovative, disruptive flair.',
        'Technical learning happens through rapid experimentation.'
      ]
    },
    4: {
      id: 'rahu_4',
      theme: 'Unconventional Home and Foreign Residence',
      action: 'Ground restless domestic energy with stable routines and mindfulness.',
      variants: [
        'Rahu in the fourth house can indicate foreign residences, unique home decor, or shifting environments.',
        'Inner peace is sought through exploring new horizons rather than traditional routines.',
        'Property matters may involve unusual transactions or locations.'
      ]
    },
    5: {
      id: 'rahu_5',
      theme: 'Genius Innovation and Speculative Risk',
      action: 'Channel inventive ideas into structured technology or creative media.',
      variants: [
        'Rahu in the fifth house inspires brilliant, unconventional intellect and creative risk-taking.',
        'Speculative ventures require strict risk limits to safeguard assets.',
        'Educational interests lean toward cutting-edge science, tech, or esoteric studies.'
      ]
    },
    6: {
      id: 'rahu_6',
      theme: 'Overcoming Rivals and Breaking Conventions',
      action: 'Leverage strategic innovation to outmaneuver workplace competition.',
      variants: [
        'Rahu in the sixth house provides unique leverage over competitors, obstacles, and critics.',
        'Health is managed best by avoiding erratic habits and keeping regular checkups.',
        'Workplace challenges are solved with unorthodox, effective methods.'
      ]
    },
    7: {
      id: 'rahu_7',
      theme: 'Fascinating Partnerships and Foreign Connections',
      action: 'Build transparent, grounded communication in all close partnerships.',
      variants: [
        'Rahu in the seventh house attracts unusual, foreign, or highly ambitious partners.',
        'Public dealings benefit from charismatic branding and networking.',
        'Partnerships thrive when anchored in shared, realistic objectives.'
      ]
    },
    8: {
      id: 'rahu_8',
      theme: 'Occult Fascination and Sudden Research Breakthroughs',
      action: 'Investigate complex research or technology with meticulous safety.',
      variants: [
        'Rahu in the eighth house sparks deep fascination with hidden knowledge, research, and occult sciences.',
        'Financial windfalls or sudden shifts require prudent, conservative management.',
        'Private investigations yield fascinating, unexpected discoveries.'
      ]
    },
    9: {
      id: 'rahu_9',
      theme: 'Global Exploration and Unorthodox Philosophy',
      action: 'Broaden horizons through international travel and modern philosophy.',
      variants: [
        'Rahu in the ninth house encourages international travel, cross-cultural studies, and unorthodox beliefs.',
        'Higher learning is pursued with a desire to challenge conventional dogmas.',
        'Mentorship or worldview evolves through global experiences.'
      ]
    },
    10: {
      id: 'rahu_10',
      theme: 'Disruptive Career Success and Public Fame',
      action: 'Direct ambitious vision into high-profile, modern professional leadership.',
      variants: [
        'Rahu in the tenth house drives extraordinary career ambition, public fame, and industry disruption.',
        'Professional ascent happens through innovative strategies and media visibility.',
        'Career milestones are achieved by challenging status quo norms.'
      ]
    },
    11: {
      id: 'rahu_11',
      theme: 'Expansive Gains and Massive Networks',
      action: 'Network strategically with diverse, global professional groups.',
      variants: [
        'Rahu in the eleventh house magnifies financial ambitions and expansive social networks.',
        'Gains arrive through technology, foreign trade, or large-scale media projects.',
        'Aspirations are pursued on a grand, visionary scale.'
      ]
    },
    12: {
      id: 'rahu_12',
      theme: 'Foreign Lands and Subconscious Exploration',
      action: 'Channel imaginative drive into foreign projects and meditation.',
      variants: [
        'Rahu in the twelfth house strongly favors foreign travel, distant settlements, and vivid imagination.',
        'Contemplative practices help channel restless subconscious energy into peace.',
        'Mindful budgeting prevents unexpected financial leakages.'
      ]
    }
  },
  ketu: {
    1: {
      id: 'ketu_1',
      theme: 'Introspection, Spirituality and Detachment',
      action: 'Balance inner spiritual reflection with engaged physical presence.',
      variants: [
        'Ketu in the first house confers spiritual detachment, sharp intuition, and a contemplative aura.',
        'Personal identity is viewed with philosophical detachment from worldly ego.',
        'Grounding daily routines help maintain physical vitality.'
      ]
    },
    2: {
      id: 'ketu_2',
      theme: 'Minimalist Speech and Non-Attachment to Wealth',
      action: 'Practice concise, truthful speech and mindful financial stewardship.',
      variants: [
        'Ketu in the second house fosters minimalist speech and spiritual priorities over material accumulation.',
        'Financial matters are approached with effortless non-attachment.',
        'Speech is direct, penetrating, and economical.'
      ]
    },
    3: {
      id: 'ketu_3',
      theme: 'Spiritual Courage and Intuitive Insight',
      action: 'Channel intuitive perception into writing, healing, or silent focus.',
      variants: [
        'Ketu in the third house brings intuitive problem-solving and quiet courage in crisis.',
        'Interactions with peers and siblings are brief, philosophical, and unattached.',
        'Technical or spiritual texts are grasped with effortless ease.'
      ]
    },
    4: {
      id: 'ketu_4',
      theme: 'Detachment from Property and Inner Liberation',
      action: 'Cultivate inner spiritual sanctuary regardless of external surroundings.',
      variants: [
        'Ketu in the fourth house minimizes attachment to physical property and domestic routine.',
        'Emotional peace is found through inner meditation rather than external comforts.',
        'Residential moves or changes are accepted with philosophical ease.'
      ]
    },
    5: {
      id: 'ketu_5',
      theme: 'Past-Life Wisdom and Intuitive Intellect',
      action: 'Apply innate intuitive wisdom to education, counseling, or research.',
      variants: [
        'Ketu in the fifth house bestows past-life wisdom, profound intuition, and effortless learning.',
        'Creative inspiration arrives in sudden flashes of insight.',
        'Relations with children feature mutual spiritual understanding.'
      ]
    },
    6: {
      id: 'ketu_6',
      theme: 'Healing Mastery and Karmic Clearance',
      action: 'Maintain holistic health practices and serene daily discipline.',
      variants: [
        'Ketu in the sixth house aids healing, resolution of past conflicts, and spiritual service.',
        'Workplace politics are viewed with complete detachment.',
        'Regular checkups are worth keeping up to maintain balanced health.'
      ]
    },
    7: {
      id: 'ketu_7',
      theme: 'Spiritual Partnerships and Independent Soul',
      action: 'Cultivate spiritual companionship and honest autonomy in relationships.',
      variants: [
        'Ketu in the seventh house can bring spiritual or unconventional partnership dynamics.',
        'Relationships require conscious effort to maintain emotional warmth and closeness.',
        'Independence of spirit is cherished alongside shared commitment.'
      ]
    },
    8: {
      id: 'ketu_8',
      theme: 'Deep Occult Insight and Karmic Release',
      action: 'Explore metaphysical study, meditation, and quiet psychological healing.',
      variants: [
        'Ketu in the eighth house grants profound psychic intuition, occult insight, and fearlessness.',
        'Sudden transformations are navigated with calm spiritual surrender.',
        'Research into hidden subjects comes naturally.'
      ]
    },
    9: {
      id: 'ketu_9',
      theme: 'Higher Pilgrimage and Moksha Aspiration',
      action: 'Embark on spiritual pilgrimages and study sacred philosophy.',
      variants: [
        'Ketu in the ninth house inspires deep spiritual pilgrimage, quest for truth, and liberation.',
        'Traditional dogmas are transcended in favor of direct mystical experience.',
        'Guidance from enlightened mentors illuminates the inner path.'
      ]
    },
    10: {
      id: 'ketu_10',
      theme: 'Detached Professional Service and Duty',
      action: 'Execute professional duties with excellence while remaining unattached to praise.',
      variants: [
        'Ketu in the tenth house fosters dedicated professional service without obsession over status.',
        'Career achievements come naturally while maintaining inner spiritual focus.',
        'Leadership style is quiet, efficient, and ego-free.'
      ]
    },
    11: {
      id: 'ketu_11',
      theme: 'Spiritual Friendships and Detached Gains',
      action: 'Connect with spiritually minded groups and charitable communities.',
      variants: [
        'Ketu in the eleventh house brings selective, spiritually oriented friendships and modest material attachment.',
        'Aspirations focus more on inner fulfillment than worldly accumulation.',
        'Gains are accepted with equanimity and gratitude.'
      ]
    },
    12: {
      id: 'ketu_12',
      theme: 'Ultimate Liberation, Meditation and Samadhi',
      action: 'Dedicate daily time to silent meditation and contemplation of the divine.',
      variants: [
        'Ketu in its natural twelfth house zenith strongly supports meditation, ashram retreat, and spiritual liberation.',
        'Subconscious mind is deeply intuitive and receptive to higher realms.',
        'Material expenditures are minimal and purposeful.'
      ]
    }
  }
};
