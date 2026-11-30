export const PRACTICE_CATEGORIES = [
  { id: 'general', label: 'General Prose', shortLabel: 'Prose' },
  { id: 'speed', label: 'Speed Drills', shortLabel: 'Speed' },
  { id: 'accuracy', label: 'Accuracy & Tough Words', shortLabel: 'Accuracy' },
  { id: 'punctuation', label: 'Punctuation & Numbers', shortLabel: 'Symbols' },
  { id: 'code', label: 'Code Snippets', shortLabel: 'Code' },
  { id: 'custom', label: 'Custom Text', shortLabel: 'Custom' },
];

export const DEFAULT_CUSTOM_TEXT =
  'Paste any article, notes, or code snippet here to practice typing your own material with full speed and accuracy analytics.';

export const PRACTICE_TEXTS = {
  general: [
    'The quick brown fox jumps over the lazy dog while morning mist drifts across the quiet valley. Small habits repeated daily compound into remarkable skill over time.',
    'Clear thinking often begins with clear writing. When you slow down enough to choose exact words, complex ideas become easier to test, share, and refine.',
    'Ocean currents carry warmth from the equator toward the poles, shaping regional climates and guiding marine migrations across thousands of miles of open water.',
    'Good software rarely arrives fully formed on the first draft. It emerges through patient iteration, honest feedback, and a willingness to simplify what feels unnecessarily clever.',
    'A well-organized workspace reduces friction before the real work even starts. When every tool has a predictable home, your attention stays anchored on the problem in front of you.',
    'During the golden hour before sunset, long shadows stretch across brick facades and cobblestone streets, turning ordinary neighborhoods into scenes from a quiet film.',
    'Learning a musical instrument trains the ear and the hands together. At first every transition feels deliberate, until muscle memory frees your mind to focus on phrasing and tone.',
    'Public libraries remain among the most generous institutions in modern cities. Inside their reading rooms, anyone can explore centuries of human curiosity without spending a dime.',
    'Mountain weather shifts without warning, rewarding travelers who pack light layers and watch the ridgeline clouds. Preparation turns an unexpected squall from a crisis into a brief detour.',
    'Great teams communicate with calm precision during tense moments. Instead of assigning blame when something breaks, they trace the root cause, document the fix, and move forward stronger.',
    'Coffee beans roasted in small batches reveal subtle notes of cocoa, citrus, and toasted almond. Brewing temperature and grind size quietly decide whether those flavors shine or fade.',
    'Architecture is the art of shaping how people feel inside a space. Natural light, acoustic warmth, and thoughtful proportions can make a modest room feel effortlessly welcoming.',
    'Reading widely across unrelated fields sparks unexpected connections. An insight from ecology might clarify a bottleneck in logistics, while a lesson from history can steady a modern decision.',
    'Consistency beats intensity when building physical endurance or mental focus. Twenty focused minutes every single morning will carry you much farther than an exhausting marathon once a month.',
    'Night trains gliding through sleeping towns offer a rare pause between destinations. Watching distant station lights flicker past the window makes time feel wonderfully unhurried.',
    'Curiosity keeps routine work from turning stale. Asking why a process exists, and whether a simpler path is hiding in plain sight, often uncovers the cleanest solution.',
  ],

  speed: [
    'the and for that with have this will your from they know want been good much some time very when come here just like long make many more only over such take than them well were what',
    'about after again could every first found great house large might never other place right shall should small sound still study such there these thing think those three under water where which world would write',
    'people work back call came day each even find give hand high keep last left life line little look made man may mean men most move must name need new next number old part point put read same say see seem',
    'always around because before between change country different does down earth enough example family father follow form group grow hard head help home important kind land learn letter light live mile mind mother',
    'near night often once open own page paper picture play problem question quite real really room school second sentence set show side since something soon start state story talk tell thought together took turn',
    'until walk want watch way week while white whole why without word work world year young above almost along also although among another answer area ask away became become began begin behind being below best better',
  ],

  accuracy: [
    'accommodate achievement acquaintance acquire aggressive amateur apparent argument atheist awkward basically beginning believe bureaucracy calendar camouflage category cemetery changeable colleague committed conscience conscientious conscious consensus',
    'definitely discipline dumbbell embarrass environment equipped exaggerate excellent existence experience familiar fluorescent foreign forty gauge grateful guarantee harass height hierarchy humorous hygiene ignorance immediate independent',
    'indispensable inoculate intelligence interrupt irresistible judgment kernel leisure liaison library license lightning maintenance maneuver medieval miniature mischievous misspell necessary neighbor noticeable occasion occurred occurrence',
    'parallel parliament pastime perseverance personnel pharaoh playwright possession potato precede presence principal principle privilege pronunciation publicly questionnaire queue receipt receive recommend reference relevant restaurant',
    'rhythm schedule scissors secretary seize separate sergeant silhouette similar sincerely sophomore souvenir specific strength subtle succeed sufficient supersede surprise temperature temporary threshold tomorrow truly twelfth',
    'tyranny ukulele unanimous undoubtedly unnecessary until vacuum vegetable vehicle vengeance vicious villain visible Wednesday weird wherever whether which wholly whose withhold yacht yield zealous',
  ],

  punctuation: [
    'Order #4829 shipped on 11/30/2026 at 09:45 AM; total due: $1,249.50 (including 8.25% tax & free delivery!).',
    '"Wait -- did you check the server logs?" asked Maya. "CPU usage spiked to 98.4% between 14:05 and 14:12 UTC!"',
    'Use `Ctrl + Shift + P` (or `Cmd + Shift + P` on macOS) to open the command palette; press `Esc` to dismiss it.',
    'Q3 revenue rose +14.7% year-over-year ($3.8M -> $4.36M), while churn dropped from 4.2% to 2.9% across 120+ accounts.',
    'Meeting agenda [Room 4B]: 1) Budget review ($50k-$75k); 2) Hiring timeline (Jan-Mar 2027); 3) Vendor SLA @ 99.95%.',
    'Please verify: email = "alex.chen@example.org", phone = "+1 (415) 555-0198", zip = "94107-1234", active = true.',
  ],

  code: [
    'const debounce = (fn, delay = 250) => { let id; return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), delay); }; };',
    'async function fetchProfile(userId) { const res = await fetch(`/api/users/${userId}`); if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); }',
    'const grouped = items.reduce((acc, item) => { const key = item.category ?? "other"; (acc[key] ??= []).push(item); return acc; }, {});',
    'def binary_search(nums: list[int], target: int) -> int: lo, hi = 0, len(nums) - 1; return next((i for i, v in enumerate(nums) if v == target), -1)',
    'def normalize_scores(values: list[float]) -> list[float]: peak = max(values) or 1.0; return [round(v / peak * 100, 2) for v in values]',
    'class LRUCache: def __init__(self, cap: int): self.cap = cap; self.store = {} def get(self, k: str): return self.store.get(k, -1)',
    '<button type="button" class="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500" aria-label="Start session">Start</button>',
    'const clamp = (val, min, max) => Math.min(Math.max(val, min), max); export const formatPct = (n) => `${clamp(Math.round(n), 0, 100)}%`;',
  ],
};

/**
 * Picks a passage from the given category, avoiding `excludeIndex` when
 * more than one passage exists so users never see the same passage twice in a row.
 */
export function getNextPassage(categoryId, excludeIndex = -1, customText = DEFAULT_CUSTOM_TEXT) {
  if (categoryId === 'custom') {
    const cleaned = (customText || '').replace(/\s+/g, ' ').trim();
    return {
      text: cleaned.length > 0 ? cleaned : DEFAULT_CUSTOM_TEXT,
      index: 0,
    };
  }

  const list = PRACTICE_TEXTS[categoryId] || PRACTICE_TEXTS.general;
  if (list.length === 0) {
    return { text: DEFAULT_CUSTOM_TEXT, index: 0 };
  }
  if (list.length === 1) {
    return { text: list[0], index: 0 };
  }

  let nextIndex = Math.floor(Math.random() * list.length);
  if (nextIndex === excludeIndex) {
    nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
  }

  return { text: list[nextIndex], index: nextIndex };
}
