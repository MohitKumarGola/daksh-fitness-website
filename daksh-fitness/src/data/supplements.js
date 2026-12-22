// ===== PRODUCT DATA – add new products here =====
// Only add details you have verified from the brand / a trusted listing. NO PRICES in the store.
// Images: put a file named <id>.jpg (or .png/.webp) in src/assets/products/ and it is picked up automatically.
const imgs = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const imageFor = (id) => Object.entries(imgs).find(([k]) => k.split('/').pop().replace(/\.\w+$/, '') === id)?.[1] || null

export const CATEGORIES = [
  { id: 'whey', label: 'Whey Protein' }, { id: 'creatine', label: 'Creatine' }, { id: 'mass', label: 'Mass Gainer' },
  { id: 'fish', label: 'Fish Oil' }, { id: 'multi', label: 'Multivitamins' }, { id: 'pre', label: 'Pre-Workout' },
]
// Brands as you named them. "maker" = the company/product-line relationship found on the product labels/listings.
export const BRANDS = {
  ATOM: { maker: 'Product line of AS-IT-IS Nutrition' }, AVVATAR: { maker: 'Parag Milk Foods' }, ISOPURE: {}, MUSCLEBLAZE: {},
  BEASTLIFE: {}, GNC: {}, WELLCORE: { maker: 'Wellversed' }, BIGMUSCLES: { maker: 'BigMuscles Nutrition' },
  DYNAMITE: { maker: 'Wellversed Dynamite' }, NUKE: { maker: 'Product line of Big Flex' }, 'BIG DADDY': { maker: 'Product line of Black Beast' },
}
const P = (id, name, brand, category, o = {}) => ({ id, name, brand, category, image: imageFor(id), description: '', flavour: '', weight: '', sizes: [], specifications: [], featured: false, ...o })
const IN = ['Country of origin', 'India']

export const PRODUCTS = [
  // ---- WHEY PROTEIN ----
  P('atom-whey-protein', 'ATOM Whey Protein', 'ATOM', 'whey', { featured: true, description: 'Whey protein from the ATOM range by AS-IT-IS Nutrition.', flavour: 'Double Rich Chocolate, Cafe Latte', weight: '1 kg, 2 kg, 4 kg', sizes: ['1 kg', '2 kg', '4 kg'], specifications: [['Protein per serving', '27 g (36 g serving)'], ['Servings (1 kg pack)', '28'], ['Diet', 'Vegetarian'], IN] }),
  P('atom-beginners-whey', 'ATOM Beginners Whey Protein', 'ATOM', 'whey', { description: 'Beginner-focused whey blend from the ATOM range by AS-IT-IS Nutrition.', flavour: 'Mango, Choco Hazel Fusion', weight: '1 kg', sizes: ['1 kg'], specifications: [['Type', 'Whey protein concentrate & isolate blend with enzymes'], IN] }),
  P('atom-nitro-whey', 'ATOM Nitro Whey with Creatine', 'ATOM', 'whey', { description: 'Whey protein with added creatine monohydrate and BCAAs, from the ATOM range.', flavour: 'Double Rich Chocolate', weight: '1 kg', sizes: ['1 kg'], specifications: [['Protein per serving', '33 g'], ['Creatine monohydrate', '3 g per serving'], ['BCAA', '7.4 g per serving'], IN] }),
  P('atom-whey-isolate', 'ATOM Whey Protein Isolate', 'ATOM', 'whey', { description: 'Whey protein isolate from the ATOM range by AS-IT-IS Nutrition.', flavour: 'Choco Hazel Fusion', weight: '1 kg', sizes: ['1 kg'] }),
  P('avvatar-absolute-whey', 'Avvatar Absolute 100% Whey Protein', 'AVVATAR', 'whey', { featured: true, description: 'Whey protein concentrate from Avvatar (Parag Milk Foods). The brand states it is made in India from cow’s milk.', flavour: 'Unflavoured, Malai Kulfi, Belgian Chocolate', weight: '1 kg, 2 kg, 4 kg', sizes: ['1 kg', '2 kg', '4 kg'], specifications: [['Protein per serving', '24 g (35 g serving)'], ['Diet', 'Vegetarian (per brand)'], IN] }),
  P('avvatar-performance-whey', 'Avvatar Performance Whey Protein', 'AVVATAR', 'whey', { description: 'Everyday whey protein from the Avvatar range.', flavour: 'Belgian Chocolate, Cold Coffee', weight: '1 kg, 2 kg', sizes: ['1 kg', '2 kg'], specifications: [['Servings (1 kg pack)', '29'], ['Diet', 'Vegetarian (per brand)'], IN] }),
  P('avvatar-alpha-whey', 'Avvatar Alpha Whey Protein', 'AVVATAR', 'whey', { description: 'Alpha Whey from the Avvatar range.', flavour: 'Belgian Chocolate', weight: '2 kg', sizes: ['2 kg'], specifications: [IN] }),
  P('avvatar-isorich-whey', 'Avvatar Isorich Whey Protein Isolate', 'AVVATAR', 'whey', { description: 'Whey protein isolate from the Avvatar range.', flavour: 'Malai Kulfi', weight: '1 kg', sizes: ['1 kg'], specifications: [['Protein per serving', '29 g'], ['Servings', '29'], IN] }),
  P('isopure-zero-carb', 'Isopure Zero Carb Whey Protein Isolate', 'ISOPURE', 'whey', { description: 'Whey protein isolate from the Isopure range. Please ask us which flavours and pack sizes are available.' }),
  P('muscleblaze-biozyme-performance-whey', 'MuscleBlaze Biozyme Performance Whey', 'MUSCLEBLAZE', 'whey', { featured: true, description: 'Performance whey protein from MuscleBlaze. Please ask us for available flavours and pack sizes.' }),
  P('muscleblaze-biozyme-iso-zero', 'MuscleBlaze Biozyme Iso-Zero Whey Isolate', 'MUSCLEBLAZE', 'whey', { description: 'Zero/low-carb whey protein isolate from MuscleBlaze.' }),
  P('muscleblaze-raw-whey', 'MuscleBlaze Raw Whey Protein', 'MUSCLEBLAZE', 'whey', { description: 'Raw whey protein concentrate from MuscleBlaze.' }),
  P('beastlife-pro-concentrate-whey', 'BeastLife Pro Concentrate Whey Protein', 'BEASTLIFE', 'whey', { description: 'Whey protein concentrate from BeastLife.', flavour: 'Rich Chocolate' }),
  P('beastlife-isorich-whey', 'BeastLife Isorich Blend Whey Protein', 'BEASTLIFE', 'whey', { description: 'Isolate-blend whey protein from BeastLife.', flavour: 'Double Rich Chocolate', specifications: [['Diet', 'Vegetarian'], IN] }),
  P('gnc-pro-performance-whey', 'GNC Pro Performance 100% Whey Protein', 'GNC', 'whey', { description: 'Whey protein from the GNC Pro Performance range. Please ask us for available flavours and pack sizes.' }),
  // ---- CREATINE ----
  P('wellcore-micronised-creatine', 'Wellcore Pure Micronised Creatine Monohydrate', 'WELLCORE', 'creatine', { featured: true, description: 'Micronised creatine monohydrate from Wellcore (Wellversed).', flavour: 'Unflavoured, Fruit Fusion, Tropical Tango, Kiwi Kick, Lemon Lime', weight: '100 g – 307 g', sizes: ['100 g (33 servings)', '122 g (33 servings)', '250 g (83 servings)', '307 g (83 servings)'], specifications: [['Form', 'Micronised creatine monohydrate powder'], IN] }),
  P('muscleblaze-micronised-creatine', 'MuscleBlaze Micronised Creatine Monohydrate', 'MUSCLEBLAZE', 'creatine', { description: 'Micronised creatine monohydrate powder from MuscleBlaze. Please ask us for available sizes.' }),
  P('bigmuscles-creatine', 'BigMuscles Nutrition Creatine Monohydrate', 'BIGMUSCLES', 'creatine', { featured: true, description: 'Micronised creatine monohydrate from BigMuscles Nutrition.', flavour: 'Unflavoured, Blueberry, Mango Martini, Green Apple', weight: '155 g, 204 g, 310 g', sizes: ['155 g (50 servings)', '204 g (66 servings)', '310 g (100 servings)'], specifications: [['Serving size', '3 g'], ['Form', 'Micronised creatine monohydrate powder'], IN] }),
  P('atom-creatine', 'ATOM Creatine Monohydrate', 'ATOM', 'creatine', { description: 'Creatine monohydrate from the ATOM range by AS-IT-IS Nutrition. Please ask us for available flavours and sizes.' }),
  // ---- MASS GAINER ----
  P('beastlife-anabolic-mass-gainer', 'BeastLife Anabolic Mass Gainer', 'BEASTLIFE', 'mass', { featured: true, description: 'Cereal/millet-based mass gainer from BeastLife with Ultrasorb Tech. The brand states it contains no maltodextrin.', flavour: 'Belgian Chocolate', weight: '3 kg', sizes: ['3 kg'], specifications: [['Protein per scoop', '22 g'], ['Carbohydrates per scoop', '92 g'], IN] }),
  P('muscleblaze-mass-gainer-xxl', 'MuscleBlaze Mass Gainer XXL', 'MUSCLEBLAZE', 'mass', { description: 'Mass gainer from MuscleBlaze. Please ask us for available flavours and pack sizes.' }),
  P('gnc-pro-performance-weight-gainer', 'GNC Pro Performance Weight Gainer', 'GNC', 'mass', { description: 'Weight gainer from the GNC Pro Performance range. Please ask us for available flavours and pack sizes.' }),
  P('atom-pwr-lean-mass-gainer', 'ATOM PWR Lean Mass Gainer', 'ATOM', 'mass', { description: 'Lean mass gainer from the ATOM range. Please ask us for available flavours and pack sizes.' }),
  // ---- FISH OIL / MULTIVITAMIN ----
  P('muscleblaze-fish-oil', 'MuscleBlaze Fish Oil (Omega-3)', 'MUSCLEBLAZE', 'fish', { description: 'Omega-3 fish oil capsules from MuscleBlaze. Please ask us for available pack sizes.' }),
  P('muscleblaze-multivitamin', 'MuscleBlaze Multivitamin', 'MUSCLEBLAZE', 'multi', { description: 'Multivitamin from MuscleBlaze. Please ask us for available pack sizes.' }),
  // ---- PRE-WORKOUT ----
  P('bigmuscles-karnage', 'BigMuscles Karnage Pre-Workout', 'BIGMUSCLES', 'pre', { description: 'Pre-workout powder from BigMuscles Nutrition.', flavour: 'Arctic Blast, Sex on the Beach', weight: '300 g', sizes: ['300 g (60 servings)'], specifications: [IN] }),
  P('bigmuscles-karnage-black', 'BigMuscles Karnage Black Pre-Workout', 'BIGMUSCLES', 'pre', { description: 'Karnage Black pre-workout from BigMuscles Nutrition.', flavour: 'Tiger’s Blood', sizes: ['30 servings'] }),
  P('bigmuscles-freak', 'BigMuscles Freak Pre-Workout', 'BIGMUSCLES', 'pre', { description: 'High-stimulant pre-workout from BigMuscles Nutrition.', flavour: 'Tiger’s Blood, Strawberry Kiwi', weight: '300 g', sizes: ['30 servings', '60 servings'] }),
  P('dynamite-original-pre-workout', 'Dynamite Original Pre-Workout', 'DYNAMITE', 'pre', { featured: true, description: 'Pre-workout from Dynamite by Wellversed.', flavour: 'Fruit Blast, Valencia Orange', weight: '210 g, 420 g', sizes: ['210 g (15 servings)', '420 g (30 servings)'], specifications: [['Citrulline complex', '6500 mg per serving'], ['Caffeine', '200 mg per serving'], ['Alpha GPC', '200 mg per serving'], IN] }),
  P('dynamite-caffeine-free-pre-workout', 'Dynamite Caffeine-Free Pre-Workout', 'DYNAMITE', 'pre', { description: 'Caffeine-free pre-workout from Dynamite by Wellversed.', flavour: 'Aam Panna', weight: '195 g', sizes: ['195 g (15 servings)'], specifications: [['Citrulline complex', '6500 mg per serving'], ['Alpha GPC', '200 mg per serving'], IN] }),
  P('nuke-pre-workout', 'NUKE Pre-Workout', 'NUKE', 'pre', { featured: true, description: 'NUKE is a pre-workout product line from the brand Big Flex.', flavour: 'Watermelon, Guava, Fruit Punch, Green Apple, Litchi, Strawberry Kiwi, Black Currant', weight: '400 g', sizes: ['400 g (33 servings)'], specifications: [['Serving size', '12 g'], ['Diet', 'Vegetarian'], IN] }),
  P('nuke-2-pre-workout', 'NUKE 2.0 Pre-Workout', 'NUKE', 'pre', { description: 'NUKE 2.0 – the updated NUKE formula from Big Flex.', flavour: 'Watermelon', weight: '400 g', sizes: ['400 g'], specifications: [['Serving size', '12 g'], IN] }),
  P('big-daddy-inferno', 'The Big Daddy Inferno Pre-Workout', 'BIG DADDY', 'pre', { featured: true, description: 'The Big Daddy Inferno is a pre-workout product from the brand Black Beast.', flavour: 'Psychopath Punch, Zombie Juice', weight: '300 g', sizes: ['300 g (50 servings)'], specifications: [IN] }),
  P('big-daddy-xtreme', 'The Big Daddy Xtreme Pre-Workout', 'BIG DADDY', 'pre', { description: 'The Big Daddy Xtreme is a creatine-infused pre-workout from the brand Black Beast.', weight: '400 g', sizes: ['400 g (45 servings)'], specifications: [['Scoop size', '18 g']] }),
]
export const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label || id
