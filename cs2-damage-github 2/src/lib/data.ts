// CS2 Damage Calculator — Comprehensive Weapon Data
// All values based on CS2 game data (updated 2025)

export interface Weapon {
  slug: string;
  name: string;
  category: string;
  price: number;
  killReward: number;
  damage: number;
  armorPen: number; // percentage 0-100
  headshotMultiplier: number;
  rangeModifier: number; // damage multiplier per 500 units (percentage 0-100)
  rpm: number; // rounds per minute
  magSize: number;
  reserveAmmo: number;
  reloadTime: number; // seconds
  moveSpeed: number; // units/second
  penetration: number; // wall bang power 1-3 (low/med/high)
  tags: string[];
  description: string;
  tips: string[];
}

export interface WeaponCategory {
  slug: string;
  name: string;
  description: string;
}

export const CATEGORIES: WeaponCategory[] = [
  { slug: 'pistols', name: 'Pistols', description: 'Sidearms available in pistol rounds and as secondary weapons. Key to eco rounds and force buys.' },
  { slug: 'smgs', name: 'SMGs', description: 'Submachine guns offering high fire rate, good movement speed, and bonus kill rewards. Ideal for anti-eco rounds.' },
  { slug: 'rifles', name: 'Rifles', description: 'The backbone of CS2 gameplay. High damage, accuracy, and versatility make rifles essential for full buy rounds.' },
  { slug: 'shotguns', name: 'Shotguns', description: 'Close-range specialists with devastating damage per shot. Effective on tight angles and eco rounds.' },
  { slug: 'machine-guns', name: 'Machine Guns', description: 'Heavy weapons with massive magazines and suppressive fire capability. Expensive but powerful in the right hands.' },
  { slug: 'equipment', name: 'Equipment', description: 'Special weapons including the Zeus and knife with unique damage mechanics.' }
];

// Damage values at point-blank range, armorPen as percentage, rangeModifier as percentage retained per 500u
export const WEAPONS: Weapon[] = [
  // ===== PISTOLS =====
  {
    slug: 'glock-18', name: 'Glock-18', category: 'pistols', price: 200, killReward: 300,
    damage: 30, armorPen: 47, headshotMultiplier: 4, rangeModifier: 75,
    rpm: 400, magSize: 20, reserveAmmo: 120, reloadTime: 2.2, moveSpeed: 240, penetration: 1,
    tags: ['T-side', 'starter', 'burst-fire', 'pistol-round'],
    description: 'The default Terrorist pistol. High magazine capacity and burst-fire mode compensate for low damage per bullet. Devastating in pistol rounds when aiming for headshots.',
    tips: ['Use burst-fire mode at close range for faster fire rate', 'Always aim for the head — body shots are weak against armor', 'The 20-round magazine lets you spam angles other pistols cannot', 'Running accuracy is decent — strafe and shoot in pistol rounds']
  },
  {
    slug: 'usp-s', name: 'USP-S', category: 'pistols', price: 200, killReward: 300,
    damage: 35, armorPen: 50.5, headshotMultiplier: 4, rangeModifier: 79,
    rpm: 352, magSize: 12, reserveAmmo: 24, reloadTime: 2.2, moveSpeed: 240, penetration: 1,
    tags: ['CT-side', 'starter', 'silenced', 'accurate'],
    description: 'The default CT silenced pistol. Exceptional first-shot accuracy and no tracers make it lethal at range. One-shot headshot kill on unarmored opponents at any distance.',
    tips: ['Tap fire at range for maximum accuracy', 'The silencer hides tracers — great for holding long angles', 'Swap to P2000 if you need more ammo for spammy playstyles', 'One-shot headshot at any range in pistol rounds']
  },
  {
    slug: 'p2000', name: 'P2000', category: 'pistols', price: 200, killReward: 300,
    damage: 35, armorPen: 50.5, headshotMultiplier: 4, rangeModifier: 79,
    rpm: 352, magSize: 13, reserveAmmo: 52, reloadTime: 2.2, moveSpeed: 240, penetration: 1,
    tags: ['CT-side', 'starter', 'accurate'],
    description: 'Alternative CT starter pistol. Same damage as USP-S but with more reserve ammunition and a slightly larger magazine. No silencer means visible tracers.',
    tips: ['Choose P2000 over USP-S if you tend to spray more', '52 reserve rounds vs 24 for USP-S — huge ammo advantage', 'First-shot accuracy is nearly identical to USP-S', 'Better for wallbanging since you have more ammo to work with']
  },
  {
    slug: 'p250', name: 'P250', category: 'pistols', price: 300, killReward: 300,
    damage: 38, armorPen: 63.5, headshotMultiplier: 4, rangeModifier: 77,
    rpm: 352, magSize: 13, reserveAmmo: 26, reloadTime: 2.2, moveSpeed: 240, penetration: 1,
    tags: ['eco', 'armor-pen', 'budget'],
    description: 'Affordable upgrade pistol with strong armor penetration. One-shot headshot kill at close range even against helmeted opponents. A staple eco-round purchase.',
    tips: ['Best budget pistol for eco rounds at $300', 'Can one-shot headshot helmeted opponents at very close range', 'Higher armor penetration than Glock or USP-S', 'Good alternative when you cannot afford a Deagle']
  },
  {
    slug: 'five-seven', name: 'Five-SeveN', category: 'pistols', price: 500, killReward: 300,
    damage: 32, armorPen: 91.15, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 400, magSize: 20, reserveAmmo: 100, reloadTime: 2.2, moveSpeed: 240, penetration: 1,
    tags: ['CT-side', 'armor-pen', 'eco'],
    description: 'CT-exclusive pistol with excellent armor penetration and a 20-round magazine. Reliable headshot damage against armored opponents makes it a strong eco choice.',
    tips: ['91% armor penetration is among the highest for pistols', 'One-shot headshot on helmeted opponents at close-medium range', '20-round magazine allows aggressive pushes', 'Best CT eco pistol for aggressive plays']
  },
  {
    slug: 'tec-9', name: 'Tec-9', category: 'pistols', price: 500, killReward: 300,
    damage: 33, armorPen: 90.6, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 500, magSize: 18, reserveAmmo: 90, reloadTime: 2.2, moveSpeed: 240, penetration: 1,
    tags: ['T-side', 'armor-pen', 'eco', 'rush'],
    description: 'T-exclusive semi-auto pistol with high armor penetration and a fast fire rate. Excellent for rushing and overwhelming opponents in eco rounds.',
    tips: ['Best T-side eco pistol for fast-paced rushes', 'High fire rate rewards aggressive peeks', '90% armor penetration shreds through helmets', 'Running accuracy is good — keep moving while shooting']
  },
  {
    slug: 'dual-berettas', name: 'Dual Berettas', category: 'pistols', price: 300, killReward: 300,
    damage: 38, armorPen: 52, headshotMultiplier: 4, rangeModifier: 75,
    rpm: 500, magSize: 30, reserveAmmo: 120, reloadTime: 3.7, moveSpeed: 240, penetration: 1,
    tags: ['dual-wield', 'high-capacity'],
    description: 'Dual-wielded pistols with 30-round combined magazine and a fast fire rate. Low armor penetration limits effectiveness against bought opponents.',
    tips: ['30-round magazine is the largest of any pistol', 'Weak armor penetration — only good against unarmored opponents', 'Fun for pistol rounds but outclassed by P250/Five-SeveN on ecos', 'Very long reload at 3.7 seconds — do not get caught reloading']
  },
  {
    slug: 'cz75-auto', name: 'CZ75-Auto', category: 'pistols', price: 500, killReward: 100,
    damage: 31, armorPen: 77.65, headshotMultiplier: 4, rangeModifier: 77,
    rpm: 600, magSize: 12, reserveAmmo: 12, reloadTime: 2.7, moveSpeed: 240, penetration: 1,
    tags: ['full-auto', 'eco', 'close-range'],
    description: 'The only fully automatic pistol in CS2. Devastating at close range but limited by a tiny 12+12 ammo pool and long draw time.',
    tips: ['Only 24 total rounds — make every bullet count', 'Full-auto fire rate melts opponents at close range', '$100 kill reward is the lowest in the game', 'Long draw time means you cannot quick-switch to it reliably']
  },
  {
    slug: 'desert-eagle', name: 'Desert Eagle', category: 'pistols', price: 700, killReward: 300,
    damage: 63, armorPen: 93.2, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 267, magSize: 7, reserveAmmo: 35, reloadTime: 2.2, moveSpeed: 230, penetration: 2,
    tags: ['one-shot', 'high-damage', 'eco', 'iconic'],
    description: 'The iconic hand cannon. One-shot headshot kill at any range against helmeted opponents. High skill ceiling with devastating reward for accurate players.',
    tips: ['One-shot headshot at any range — even through helmets', 'Crouching significantly improves accuracy for follow-up shots', 'Do NOT spam — wait for recoil to reset between shots', 'Can wallbang through medium penetration surfaces']
  },
  {
    slug: 'r8-revolver', name: 'R8 Revolver', category: 'pistols', price: 600, killReward: 300,
    damage: 86, armorPen: 93.2, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 120, magSize: 8, reserveAmmo: 8, reloadTime: 2.3, moveSpeed: 220, penetration: 2,
    tags: ['high-damage', 'slow-fire', 'niche'],
    description: 'Extremely high damage revolver with a unique trigger delay mechanic. Primary fire charges for ~0.4 seconds before firing with pinpoint accuracy. Right-click fires instantly but inaccurately.',
    tips: ['Primary fire has a delay but is extremely accurate', 'Right-click (fan fire) is instant but wildly inaccurate', 'Highest pistol body damage at 86 — two-shot body kill', 'Very niche — Deagle is preferred in almost all situations']
  },

  // ===== SMGS =====
  {
    slug: 'mac-10', name: 'MAC-10', category: 'smgs', price: 1050, killReward: 600,
    damage: 29, armorPen: 57.5, headshotMultiplier: 4, rangeModifier: 82,
    rpm: 800, magSize: 30, reserveAmmo: 100, reloadTime: 2.6, moveSpeed: 240, penetration: 1,
    tags: ['T-side', 'rush', 'anti-eco', 'budget'],
    description: 'Cheap T-side SMG with incredible fire rate and $600 kill reward. Perfect for anti-eco rounds and aggressive pushes where you can close the distance.',
    tips: ['$600 kill reward makes this extremely profitable on anti-ecos', 'Spray at close range — the fire rate overwhelms opponents', 'Very inaccurate at range — avoid long-distance fights', 'Fastest movement speed of any SMG at 240 units/sec']
  },
  {
    slug: 'mp9', name: 'MP9', category: 'smgs', price: 1250, killReward: 600,
    damage: 26, armorPen: 60, headshotMultiplier: 4, rangeModifier: 78,
    rpm: 857, magSize: 30, reserveAmmo: 120, reloadTime: 2.1, moveSpeed: 240, penetration: 1,
    tags: ['CT-side', 'anti-eco', 'fast-fire'],
    description: 'CT-side SMG with the highest fire rate among SMGs. Excellent for holding close angles against unarmored eco rushes. $600 kill reward pays for itself quickly.',
    tips: ['Highest SMG fire rate at 857 RPM', 'Hold tight angles and spray down rushes', '$600 kill reward — 2 kills pays for the gun', 'Avoid long-range engagements where rifles dominate']
  },
  {
    slug: 'mp7', name: 'MP7', category: 'smgs', price: 1500, killReward: 600,
    damage: 29, armorPen: 62.5, headshotMultiplier: 4, rangeModifier: 82,
    rpm: 750, magSize: 30, reserveAmmo: 120, reloadTime: 2.0, moveSpeed: 220, penetration: 1,
    tags: ['versatile', 'anti-eco'],
    description: 'Well-rounded SMG balancing fire rate, accuracy, and armor penetration. More forgiving than the MP9 at medium range while still earning $600 per kill.',
    tips: ['Good balance of accuracy and fire rate', 'Better at medium range than MAC-10 or MP9', 'Decent armor penetration for an SMG at 62.5%', 'Consider on CT side when expecting a T force buy']
  },
  {
    slug: 'ump-45', name: 'UMP-45', category: 'smgs', price: 1200, killReward: 600,
    damage: 35, armorPen: 65, headshotMultiplier: 4, rangeModifier: 75,
    rpm: 667, magSize: 25, reserveAmmo: 100, reloadTime: 3.5, moveSpeed: 230, penetration: 1,
    tags: ['budget', 'armor-pen', 'quasi-rifle'],
    description: 'Budget-friendly SMG with the highest armor penetration in its class. Deals respectable damage against armored opponents, making it a viable budget rifle alternative.',
    tips: ['65% armor pen is highest among SMGs — viable vs armor', 'Best SMG choice when opponents might have armor', 'Slow fire rate compensated by higher per-bullet damage', 'At $1200 with $600 kill reward, incredible value on anti-ecos']
  },
  {
    slug: 'p90', name: 'P90', category: 'smgs', price: 2350, killReward: 300,
    damage: 26, armorPen: 69, headshotMultiplier: 4, rangeModifier: 79,
    rpm: 857, magSize: 50, reserveAmmo: 100, reloadTime: 3.4, moveSpeed: 230, penetration: 1,
    tags: ['high-capacity', 'run-and-gun', 'spray'],
    description: '50-round magazine SMG with high fire rate and good armor penetration. Only $300 kill reward reduces its economy advantage. Favored for aggressive run-and-gun plays.',
    tips: ['50-round magazine lets you spray freely without reloading', 'Only $300 kill reward — not as profitable as other SMGs', 'Good armor penetration at 69% for an SMG', 'Hold W and spray — the P90 way']
  },
  {
    slug: 'pp-bizon', name: 'PP-Bizon', category: 'smgs', price: 1400, killReward: 600,
    damage: 27, armorPen: 47.5, headshotMultiplier: 4, rangeModifier: 78,
    rpm: 750, magSize: 64, reserveAmmo: 120, reloadTime: 2.4, moveSpeed: 240, penetration: 1,
    tags: ['high-capacity', 'anti-eco', 'niche'],
    description: '64-round helical magazine SMG. Massive ammo pool but very weak armor penetration makes it only useful against unarmored opponents in anti-eco rounds.',
    tips: ['64-round magazine is the largest of any SMG', 'Extremely weak against armor — only 47.5% penetration', 'Only buy against guaranteed unarmored opponents', 'Fun for spraying down groups but unreliable against buy rounds']
  },
  {
    slug: 'mp5-sd', name: 'MP5-SD', category: 'smgs', price: 1500, killReward: 600,
    damage: 27, armorPen: 62.5, headshotMultiplier: 4, rangeModifier: 82,
    rpm: 750, magSize: 30, reserveAmmo: 120, reloadTime: 2.0, moveSpeed: 235, penetration: 1,
    tags: ['silenced', 'no-tracers', 'stealthy'],
    description: 'Silenced SMG alternative to the MP7. No tracers and suppressed sound make it excellent for stealthy flanks. Slightly less damage but same armor penetration.',
    tips: ['No tracers — enemies cannot see where shots come from', 'Silenced shots make flanking much more effective', 'Replaces MP7 in loadout — choose one or the other', 'Best SMG for lurking and catching rotations']
  },

  // ===== RIFLES =====
  {
    slug: 'famas', name: 'FAMAS', category: 'rifles', price: 2050, killReward: 300,
    damage: 30, armorPen: 70, headshotMultiplier: 4, rangeModifier: 83,
    rpm: 667, magSize: 25, reserveAmmo: 90, reloadTime: 3.3, moveSpeed: 220, penetration: 2,
    tags: ['CT-side', 'budget-rifle', 'burst-fire'],
    description: 'Budget CT rifle with burst-fire mode. Decent armor penetration and accuracy for its price, making it the go-to CT force buy weapon.',
    tips: ['Burst-fire mode is very accurate at medium range', 'Best CT option for force buy rounds at $2050', 'Three-round burst can headshot at longer ranges than full auto', 'Full auto spray is harder to control than M4']
  },
  {
    slug: 'galil-ar', name: 'Galil AR', category: 'rifles', price: 1800, killReward: 300,
    damage: 30, armorPen: 77.5, headshotMultiplier: 4, rangeModifier: 80,
    rpm: 667, magSize: 30, reserveAmmo: 90, reloadTime: 3.0, moveSpeed: 215, penetration: 2,
    tags: ['T-side', 'budget-rifle'],
    description: 'Budget T rifle with better armor penetration than the FAMAS. Reliable force buy weapon that can compete with M4s at medium range.',
    tips: ['Cheapest rifle at $1800 — essential for T force buys', 'Higher armor pen than FAMAS at 77.5%', '30-round magazine vs FAMAS 25 — more forgiving', 'Spray pattern pulls up and to the right']
  },
  {
    slug: 'ak-47', name: 'AK-47', category: 'rifles', price: 2700, killReward: 300,
    damage: 36, armorPen: 77.5, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 600, magSize: 30, reserveAmmo: 90, reloadTime: 2.5, moveSpeed: 215, penetration: 2,
    tags: ['T-side', 'one-shot-headshot', 'iconic', 'essential'],
    description: 'The most iconic weapon in Counter-Strike. One-shot headshot kill at any range against helmeted opponents. High damage output with a learnable spray pattern.',
    tips: ['One-shot headshot at any range — even through helmets', 'First 10 bullets pull straight up — pull down to compensate', 'Tap or burst at long range, spray up close', 'The most important weapon to master in CS2']
  },
  {
    slug: 'm4a4', name: 'M4A4', category: 'rifles', price: 3100, killReward: 300,
    damage: 33, armorPen: 70, headshotMultiplier: 4, rangeModifier: 83,
    rpm: 667, magSize: 30, reserveAmmo: 90, reloadTime: 3.1, moveSpeed: 225, penetration: 2,
    tags: ['CT-side', 'essential', 'versatile'],
    description: 'Primary CT rifle with a 30-round magazine. Does NOT one-shot headshot against helmeted opponents (91 damage with helmet). Reliable spray pattern and good fire rate.',
    tips: ['Does NOT one-shot headshot vs helmet — need 2 head hits or head+body', 'Spray pattern is easier to learn than AK-47', '30-round magazine is more forgiving than M4A1-S', 'Choose M4A4 if you spray frequently or hold aggressive angles']
  },
  {
    slug: 'm4a1-s', name: 'M4A1-S', category: 'rifles', price: 2900, killReward: 300,
    damage: 38, armorPen: 70, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 600, magSize: 20, reserveAmmo: 40, reloadTime: 3.1, moveSpeed: 225, penetration: 2,
    tags: ['CT-side', 'silenced', 'accurate', 'essential'],
    description: 'Silenced CT rifle with higher damage per bullet than M4A4 but smaller magazine. No tracers and tighter spray pattern. Does NOT one-shot headshot helmeted opponents.',
    tips: ['Higher damage than M4A4 (38 vs 33) but only 20-round mag', 'No tracers — enemies cannot trace your position from shots', '$200 cheaper than M4A4 — slight economy advantage', 'Tight spray pattern rewards accurate players']
  },
  {
    slug: 'sg-553', name: 'SG 553', category: 'rifles', price: 3000, killReward: 300,
    damage: 30, armorPen: 100, headshotMultiplier: 4, rangeModifier: 83,
    rpm: 667, magSize: 30, reserveAmmo: 90, reloadTime: 2.8, moveSpeed: 210, penetration: 2,
    tags: ['T-side', 'scoped', 'armor-pen'],
    description: 'Scoped T-side rifle with 100% armor penetration. The scope provides pixel-perfect accuracy at long range. Higher price than AK-47 limits its usage.',
    tips: ['100% armor penetration — full damage through armor', 'Scope gives perfect accuracy at long range', 'Slower movement speed than AK-47 at 210 u/s', 'Great on maps with long sight lines like Dust2 or Nuke']
  },
  {
    slug: 'aug', name: 'AUG', category: 'rifles', price: 3300, killReward: 300,
    damage: 28, armorPen: 90, headshotMultiplier: 4, rangeModifier: 83,
    rpm: 667, magSize: 30, reserveAmmo: 90, reloadTime: 3.8, moveSpeed: 220, penetration: 2,
    tags: ['CT-side', 'scoped', 'armor-pen'],
    description: 'Scoped CT rifle with high armor penetration. The scope makes it effective at longer ranges than the M4 variants. Popular on maps with long angles.',
    tips: ['Scope provides excellent long-range accuracy', '90% armor penetration is higher than M4 variants', 'Unscoped spray pattern is different from scoped', 'Good on CT sides of Dust2, Nuke, and Train']
  },
  {
    slug: 'ssg-08', name: 'SSG 08', category: 'rifles', price: 1700, killReward: 300,
    damage: 88, armorPen: 85, headshotMultiplier: 4, rangeModifier: 98,
    rpm: 48, magSize: 10, reserveAmmo: 90, reloadTime: 3.7, moveSpeed: 230, penetration: 2,
    tags: ['sniper', 'budget', 'scout', 'jump-shot'],
    description: 'Budget bolt-action sniper nicknamed the "Scout". One-shot headshot at any range. Famous for jump-shot accuracy — can kill while airborne. Fastest movement speed of any scoped weapon.',
    tips: ['One-shot headshot at any range against any armor', 'Can jump and shoot accurately — unique among snipers', 'Stomach shot deals 88 damage — follow up with a pistol', 'At $1700, it is the cheapest sniper rifle']
  },
  {
    slug: 'awp', name: 'AWP', category: 'rifles', price: 4750, killReward: 100,
    damage: 115, armorPen: 97.5, headshotMultiplier: 4, rangeModifier: 99,
    rpm: 41, magSize: 5, reserveAmmo: 30, reloadTime: 3.7, moveSpeed: 200, penetration: 3,
    tags: ['sniper', 'one-shot', 'iconic', 'essential'],
    description: 'The most powerful weapon in CS2. One-shot kill to the chest, stomach, or head at any range. Only a leg shot fails to kill. Extremely expensive with a $100 kill reward.',
    tips: ['One-shot kill anywhere except legs at any range', 'Hold angles — do not repeak the same angle twice', '$100 kill reward means you need to stay alive to profit', 'Highest wall penetration in the game at level 3']
  },
  {
    slug: 'scar-20', name: 'SCAR-20', category: 'rifles', price: 5000, killReward: 300,
    damage: 80, armorPen: 82.5, headshotMultiplier: 4, rangeModifier: 95,
    rpm: 240, magSize: 20, reserveAmmo: 90, reloadTime: 3.1, moveSpeed: 215, penetration: 3,
    tags: ['CT-side', 'auto-sniper', 'suppressive'],
    description: 'CT auto-sniper with semi-automatic fire. Two-shot body kill at most ranges. Extremely powerful for holding angles but costs $5000 and generates salt from opponents.',
    tips: ['Two rapid body shots kill any opponent', 'Hold long angles where the fire rate overwhelms pushers', 'Most expensive non-knife weapon at $5000', 'Generates maximum tilt from the enemy team']
  },
  {
    slug: 'g3sg1', name: 'G3SG1', category: 'rifles', price: 5000, killReward: 300,
    damage: 80, armorPen: 82.5, headshotMultiplier: 4, rangeModifier: 95,
    rpm: 240, magSize: 20, reserveAmmo: 90, reloadTime: 4.7, moveSpeed: 215, penetration: 3,
    tags: ['T-side', 'auto-sniper', 'suppressive'],
    description: 'T-side auto-sniper. Identical damage profile to the SCAR-20 but with a longer reload time. Same two-shot kill capability and angle-holding dominance.',
    tips: ['Identical damage to SCAR-20 but longer reload (4.7s vs 3.1s)', 'Hold B tunnels on Dust2 or banana on Inferno', 'Buy only when your economy is very healthy', 'Pair with a teammate who can trade if you get flanked']
  },

  // ===== SHOTGUNS =====
  {
    slug: 'nova', name: 'Nova', category: 'shotguns', price: 1050, killReward: 900,
    damage: 26, armorPen: 50, headshotMultiplier: 4, rangeModifier: 70,
    rpm: 68, magSize: 8, reserveAmmo: 32, reloadTime: 0.55, moveSpeed: 220, penetration: 1,
    tags: ['budget', 'anti-eco', 'high-reward'],
    description: 'Pump-action shotgun firing 9 pellets per shot. Maximum $900 kill reward makes it incredibly profitable. Each pellet deals 26 damage — a close-range headshot is lethal.',
    tips: ['$900 kill reward — highest in the game, 2 kills = profit', '9 pellets x 26 damage = 234 max damage per shot', 'Must be point-blank range for full damage', 'Hold tight corners where enemies must walk into your crosshair']
  },
  {
    slug: 'xm1014', name: 'XM1014', category: 'shotguns', price: 2000, killReward: 900,
    damage: 20, armorPen: 50, headshotMultiplier: 4, rangeModifier: 70,
    rpm: 171, magSize: 7, reserveAmmo: 32, reloadTime: 0.5, moveSpeed: 215, penetration: 1,
    tags: ['semi-auto', 'anti-eco', 'high-reward'],
    description: 'Semi-automatic shotgun with rapid follow-up shots. Each trigger pull fires 6 pellets. Higher fire rate than Nova but less damage per pellet.',
    tips: ['Semi-auto lets you fire rapidly at close range', '6 pellets per shot — need to be close for full damage', '$900 kill reward same as Nova', 'Auto-loading reload — can fire between individual shell reloads']
  },
  {
    slug: 'mag-7', name: 'MAG-7', category: 'shotguns', price: 1300, killReward: 900,
    damage: 30, armorPen: 75, headshotMultiplier: 4, rangeModifier: 70,
    rpm: 71, magSize: 5, reserveAmmo: 32, reloadTime: 2.3, moveSpeed: 225, penetration: 1,
    tags: ['CT-side', 'high-damage', 'high-reward'],
    description: 'CT-exclusive pump-action with the highest damage per pellet of any shotgun. Exceptional armor penetration for a shotgun. Magazine-fed for faster full reloads.',
    tips: ['Highest pellet damage at 30 with 75% armor pen', 'Can one-shot even armored opponents at close range', 'Magazine reload is faster than shell-by-shell loading', 'Best shotgun for CT close-angle holds']
  },
  {
    slug: 'sawed-off', name: 'Sawed-Off', category: 'shotguns', price: 1100, killReward: 900,
    damage: 32, armorPen: 75, headshotMultiplier: 4, rangeModifier: 55,
    rpm: 68, magSize: 7, reserveAmmo: 32, reloadTime: 0.5, moveSpeed: 210, penetration: 1,
    tags: ['T-side', 'close-range', 'high-reward'],
    description: 'T-exclusive shotgun with the highest per-pellet damage but worst range modifier. Devastating at point-blank but damage drops off extremely quickly.',
    tips: ['Highest per-pellet damage at 32 but terrible range', '55% range modifier means damage vanishes after a few meters', 'Must be nearly touching the enemy for a kill', 'Only viable on very tight corners or surprise pushes']
  },

  // ===== MACHINE GUNS =====
  {
    slug: 'negev', name: 'Negev', category: 'machine-guns', price: 1700, killReward: 300,
    damage: 35, armorPen: 75, headshotMultiplier: 4, rangeModifier: 81,
    rpm: 800, magSize: 150, reserveAmmo: 200, reloadTime: 5.7, moveSpeed: 195, penetration: 2,
    tags: ['suppressive', 'laser', 'area-denial'],
    description: 'Light machine gun with a unique recoil mechanic — after an initial wild spray, it settles into a laser-accurate beam. 150-round belt feeds continuous suppressive fire.',
    tips: ['First ~15 bullets are wildly inaccurate — then it becomes a laser', 'Pre-fire angles and let it settle into the beam', '150-round belt means rarely needing to reload mid-fight', 'At $1700 it is surprisingly cheap for the damage output']
  },
  {
    slug: 'm249', name: 'M249', category: 'machine-guns', price: 5200, killReward: 300,
    damage: 32, armorPen: 80, headshotMultiplier: 4, rangeModifier: 83,
    rpm: 750, magSize: 100, reserveAmmo: 200, reloadTime: 5.7, moveSpeed: 195, penetration: 2,
    tags: ['suppressive', 'expensive', 'niche'],
    description: 'Heavy machine gun with 100-round magazine and good armor penetration. Extremely expensive at $5200 and rarely purchased in competitive play.',
    tips: ['100-round magazine with 80% armor penetration', 'At $5200 it costs more than an AWP', 'Almost never worth buying in competitive', 'Negev does essentially the same job for $1700']
  },

  // ===== EQUIPMENT =====
  {
    slug: 'knife', name: 'Knife', category: 'equipment', price: 0, killReward: 1500,
    damage: 34, armorPen: 85, headshotMultiplier: 1, rangeModifier: 100,
    rpm: 120, magSize: 0, reserveAmmo: 0, reloadTime: 0, moveSpeed: 250, penetration: 0,
    tags: ['melee', 'humiliation', 'fastest'],
    description: 'Melee weapon with no ammo. Left click slashes for 34 damage, right click stabs for 55 (front) or 180 (back). $1500 kill reward — the highest in the game alongside shotguns.',
    tips: ['Back stab (right click from behind) deals 180 damage — instant kill', 'Front stab deals 55 damage, front slash deals 34', '$1500 kill reward — the ultimate humiliation bonus', 'Fastest movement at 250 u/s — use for rotations']
  },
  {
    slug: 'zeus-x27', name: 'Zeus x27', category: 'equipment', price: 200, killReward: 0,
    damage: 195, armorPen: 100, headshotMultiplier: 1, rangeModifier: 1,
    rpm: 0, magSize: 1, reserveAmmo: 0, reloadTime: 0, moveSpeed: 245, penetration: 0,
    tags: ['one-shot', 'single-use', 'close-range', 'troll'],
    description: 'Single-use taser that kills any opponent in one hit at very close range. Disappears after use. $0 kill reward. Purely for style points.',
    tips: ['195 damage = instant kill at close range', 'Single use — it disappears after firing (hit or miss)', '$0 kill reward — you literally lose money using it', 'Range is extremely short — nearly melee distance']
  }
];

// Damage calculation helpers
export const HEAD_MULTIPLIER = 4;
export const CHEST_MULTIPLIER = 1;
export const STOMACH_MULTIPLIER = 1.25;
export const LEG_MULTIPLIER = 0.75;

export const HITBOXES = [
  { slug: 'head', name: 'Head', multiplier: 4, armorProtected: true },
  { slug: 'chest', name: 'Chest', multiplier: 1, armorProtected: true },
  { slug: 'stomach', name: 'Stomach', multiplier: 1.25, armorProtected: true },
  { slug: 'legs', name: 'Legs', multiplier: 0.75, armorProtected: false }
];

// Standard distances in CS2 (in game units, 500u = ~12.5m)
export const DISTANCES = [
  { label: 'Point Blank', units: 0, meters: 0 },
  { label: 'Close', units: 500, meters: 12.5 },
  { label: 'Medium', units: 1000, meters: 25 },
  { label: 'Medium-Long', units: 1500, meters: 37.5 },
  { label: 'Long', units: 2000, meters: 50 },
  { label: 'Very Long', units: 3000, meters: 75 }
];

// Calculate damage at a specific distance for a hitbox
export function calcDamage(weapon: Weapon, distanceUnits: number, hitbox: string, hasArmor: boolean): number {
  const hb = HITBOXES.find(h => h.slug === hitbox);
  if (!hb) return 0;

  let dmg = weapon.damage * hb.multiplier;

  // Range dropoff: rangeModifier is percentage retained per 500 units
  const rangeMultiplier = Math.pow(weapon.rangeModifier / 100, distanceUnits / 500);
  dmg *= rangeMultiplier;

  // Armor reduction
  if (hasArmor && hb.armorProtected) {
    dmg *= weapon.armorPen / 100;
  }

  return Math.floor(dmg);
}

// Calculate shots to kill
export function shotsToKill(weapon: Weapon, distanceUnits: number, hitbox: string, hasArmor: boolean, hp: number = 100): number {
  const dmg = calcDamage(weapon, distanceUnits, hitbox, hasArmor);
  if (dmg <= 0) return Infinity;
  return Math.ceil(hp / dmg);
}

// Get all weapons by category
export function getWeaponsByCategory(category: string): Weapon[] {
  return WEAPONS.filter(w => w.category === category);
}

// Get weapon by slug
export function getWeaponBySlug(slug: string): Weapon | undefined {
  return WEAPONS.find(w => w.slug === slug);
}

// Get category by slug
export function getCategoryBySlug(slug: string): WeaponCategory | undefined {
  return CATEGORIES.find(c => c.slug === slug);
}

// JSON-LD helpers
export function faqSchema(pairs: { q: string; a: string }[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(p => ({
      '@type': 'Question',
      name: p.q,
      acceptedAnswer: { '@type': 'Answer', text: p.a }
    }))
  });
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItemList',
      position: i + 1,
      name: item.name,
      item: item.url
    }))
  });
}
