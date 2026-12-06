import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit = "", dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// NEET UG CLASS 11 BIOLOGY — BASIC (50 Qs)
// Official NMC/NTA NCERT units: Diversity in Living World, Structural
// Organisation in Animals & Plants, Cell Structure & Function,
// Plant Physiology, Human Physiology
// ============================================================================
const c11BasicList: McqDraft[] = [
  {
    chapter: "Diversity in the Living World",
    text: "Who proposed the Five Kingdom Classification (Monera, Protista, Fungi, Plantae, Animalia)?",
    options: ["Carolus Linnaeus", "R.H. Whittaker", "Ernst Haeckel", "Carl Woese"],
    answer: "B",
    explanation: "R.H. Whittaker (1969) proposed the five-kingdom system based on cell type and nutrition.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "In binomial nomenclature, the first word in a scientific name represents the:",
    options: ["Species epithet", "Genus", "Family", "Order"],
    answer: "B",
    explanation: "Linnaeus's binomial name consists of Genus (capitalized) followed by specific epithet.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Which organisms are known as 'amphibians of the plant kingdom'?",
    options: ["Algae", "Bryophytes", "Pteridophytes", "Gymnosperms"],
    answer: "B",
    explanation: "Bryophytes live on soil but require external water for sexual reproduction (motile sperm).",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Collar cells (choanocytes) lining the spongocoel are characteristic of phylum:",
    options: ["Cnidaria", "Porifera", "Platyhelminthes", "Annelida"],
    answer: "B",
    explanation: "Flagellated choanocytes drive water currents in sponges (Phylum Porifera).",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Which organelle is absent in all prokaryotic bacteria (Kingdom Monera)?",
    options: ["Ribosomes", "Plasma membrane", "Membrane-bound nucleus", "Circular DNA"],
    answer: "C",
    explanation: "Prokaryotes lack a nuclear envelope and membrane-bound organelles; DNA lies in nucleoid.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Cell walls of most true fungi are composed primarily of:",
    options: ["Cellulose", "Chitin", "Peptidoglycan", "Silica"],
    answer: "B",
    explanation: "Fungal cell walls contain chitin (N-acetylglucosamine polymer) and polysaccharides.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Double fertilization is a unique defining feature of:",
    options: ["Bryophytes", "Pteridophytes", "Gymnosperms", "Angiosperms"],
    answer: "D",
    explanation: "In angiosperms, one male gamete fuses with egg (syngamy) and the other with polar nuclei.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Which meristem is responsible for primary increase in length of roots and stems?",
    options: ["Lateral meristem", "Apical meristem", "Cork cambium", "Vascular cambium"],
    answer: "B",
    explanation: "Root and shoot apical meristems drive primary longitudinal plant growth.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Which plant vascular tissue transports water and minerals upward from roots?",
    options: ["Phloem", "Xylem", "Parenchyma", "Collenchyma"],
    answer: "B",
    explanation: "Xylem vessels and tracheids conduct water and dissolved minerals from roots to shoots.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "In a frog (Rana tigrina), how many chambers does the heart possess?",
    options: ["Two", "Three", "Four", "Five"],
    answer: "B",
    explanation: "Amphibians like frogs have a 3-chambered heart (two atria and one ventricle).",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Which animal tissue stores fat droplets inside adipocytes?",
    options: ["Areolar tissue", "Adipose connective tissue", "Squamous epithelium", "Cardiac muscle"],
    answer: "B",
    explanation: "Adipose tissue is a loose connective tissue specialized for lipid storage.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Pneumatophores (respiratory roots growing vertically upward) are found in:",
    options: ["Banyan", "Rhizophora (mangroves)", "Turnip", "Sweet potato"],
    answer: "B",
    explanation: "Swampy mangrove plants like Rhizophora grow pneumatophores to obtain oxygen.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which organelle is called the 'powerhouse of the cell' because it synthesizes most ATP?",
    options: ["Golgi apparatus", "Mitochondrion", "Lysosome", "Peroxisome"],
    answer: "B",
    explanation: "Mitochondria carry out oxidative phosphorylation to generate cellular ATP.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which cell organelle contains hydrolytic enzymes active at acidic pH ('suicidal bags')?",
    options: ["Ribosome", "Lysosome", "Centrosome", "Vacuole"],
    answer: "B",
    explanation: "Lysosomes digest macromolecules and damaged organelles using acid hydrolases.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Ribosomes found in eukaryotic cytoplasm (80S) consist of which two subunits?",
    options: ["50S and 30S", "60S and 40S", "70S and 10S", "40S and 40S"],
    answer: "B",
    explanation: "Eukaryotic 80S ribosomes comprise a large 60S and a small 40S subunit.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "During which phase of the cell cycle does DNA replication occur?",
    options: ["G₁ phase", "S phase", "G₂ phase", "M phase"],
    answer: "B",
    explanation: "DNA synthesis doubles DNA content from 2C to 4C during S (Synthesis) phase.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Fluid mosaic model of plasma membrane structure was proposed by:",
    options: ["Robert Hooke", "Singer and Nicolson", "Schleiden and Schwann", "Watson and Crick"],
    answer: "B",
    explanation: "Singer and Nicolson (1972) described the phospholipid bilayer with fluid embedded proteins.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which polysaccharide is the primary storage carbohydrate in animal liver and muscle?",
    options: ["Starch", "Cellulose", "Glycogen", "Chitin"],
    answer: "C",
    explanation: "Glycogen is a highly branched α-glucose polymer stored in animal tissues.",
  },
  {
    chapter: "Plant Physiology",
    text: "Stomatal opening in leaves is regulated directly by turgidity changes of:",
    options: ["Mesophyll cells", "Guard cells", "Epidermal hairs", "Companion cells"],
    answer: "B",
    explanation: "Swelling of kidney/dumbbell-shaped guard cells opens the stomatal pore.",
  },
  {
    chapter: "Plant Physiology",
    text: "Which mineral element is the central atom in the porphyrin ring of chlorophyll?",
    options: ["Iron", "Magnesium", "Manganese", "Zinc"],
    answer: "B",
    explanation: "Chlorophyll a and b contain a central Mg²⁺ ion coordinated to four pyrrole nitrogens.",
  },
  {
    chapter: "Plant Physiology",
    text: "Where do the light-dependent reactions of photosynthesis take place inside chloroplasts?",
    options: ["Stroma", "Thylakoid membranes (grana)", "Outer envelope", "Cytoplasm"],
    answer: "B",
    explanation: "Photosystems I and II and ATP synthase reside in thylakoid membranes.",
  },
  {
    chapter: "Plant Physiology",
    text: "Which enzyme fixes atmospheric CO₂ in the Calvin (C₃) cycle?",
    options: ["PEP carboxylase", "RuBisCO", "Hexokinase", "Catalase"],
    answer: "B",
    explanation: "RuBisCO catalyzes carboxylation of RuBP (5C) to two molecules of 3-PGA.",
  },
  {
    chapter: "Plant Physiology",
    text: "Glycolysis (Embden–Meyerhof–Parnas pathway) occurs in which part of the cell?",
    options: ["Mitochondrial matrix", "Cytoplasm (cytosol)", "Inner mitochondrial membrane", "Chloroplast stroma"],
    answer: "B",
    explanation: "All ten enzymes of glycolysis operate in the cytosol in both aerobes and anaerobes.",
  },
  {
    chapter: "Plant Physiology",
    text: "Which gaseous plant hormone promotes fruit ripening and senescence?",
    options: ["Auxin", "Gibberellin", "Ethylene", "Cytokinin"],
    answer: "C",
    explanation: "Ethylene (C₂H₄) triggers the respiratory climacteric during fruit ripening.",
  },
  {
    chapter: "Plant Physiology",
    text: "Which hormone breaks seed dormancy and causes bolting in rosette plants?",
    options: ["Abscisic acid (ABA)", "Gibberellic acid (GA₃)", "Ethylene", "Auxin"],
    answer: "B",
    explanation: "Gibberellins promote internode elongation (bolting) and seed germination.",
  },
  {
    chapter: "Human Physiology",
    text: "Which enzyme in human saliva begins digestion of starch into maltose?",
    options: ["Pepsin", "Salivary amylase (ptyalin)", "Trypsin", "Lipase"],
    answer: "B",
    explanation: "Salivary amylase hydrolyzes ~30% of dietary starch in the buccal cavity at pH 6.8.",
  },
  {
    chapter: "Human Physiology",
    text: "Bile juice, which emulsifies dietary fats in the duodenum, is synthesized by:",
    options: ["Gall bladder", "Liver hepatocytes", "Pancreas", "Gastric glands"],
    answer: "B",
    explanation: "The liver produces bile; the gall bladder only stores and concentrates it.",
  },
  {
    chapter: "Human Physiology",
    text: "Which respiratory pigment in human RBCs carries most oxygen in blood?",
    options: ["Myoglobin", "Haemoglobin", "Haemocyanin", "Albumin"],
    answer: "B",
    explanation: "Each haemoglobin tetramer binds up to four O₂ molecules reversibly as oxyhaemoglobin.",
  },
  {
    chapter: "Human Physiology",
    text: "Which part of the human heart is called the natural pacemaker?",
    options: ["AV node", "Sino-atrial (SA) node", "Bundle of His", "Purkinje fibres"],
    answer: "B",
    explanation: "The SA node in the right upper atrium generates ~70–75 action potentials/min autonomously.",
  },
  {
    chapter: "Human Physiology",
    text: "Which blood group is known as the 'universal donor' for red blood cell transfusion?",
    options: ["AB+", "O−", "A+", "B−"],
    answer: "B",
    explanation: "O− RBCs lack A, B, and Rh antigens on their membrane, avoiding agglutination.",
  },
  {
    chapter: "Human Physiology",
    text: "The functional filtration unit of the human kidney is the:",
    options: ["Neuron", "Nephron", "Alveolus", "Sarcomere"],
    answer: "B",
    explanation: "Each human kidney has ~1 million nephrons consisting of renal corpuscle and tubules.",
  },
  {
    chapter: "Human Physiology",
    text: "What is the primary nitrogenous excretory waste in adult humans?",
    options: ["Ammonia", "Urea", "Uric acid", "Creatine only"],
    answer: "B",
    explanation: "Humans are ureotelic: liver converts toxic ammonia into urea via the ornithine cycle.",
  },
  {
    chapter: "Human Physiology",
    text: "The functional contractile unit of a skeletal myofibril between two successive Z-lines is:",
    options: ["Sarcolemma", "Sarcomere", "Fascicle", "A-band"],
    answer: "B",
    explanation: "A sarcomere spans from one Z-line to the next, containing overlapping actin and myosin.",
  },
  {
    chapter: "Human Physiology",
    text: "Myelin sheath around peripheral axons is formed by:",
    options: ["Astrocytes", "Schwann cells", "Microglia", "Ependymal cells"],
    answer: "B",
    explanation: "Schwann cells wrap PNS axons; oligodendrocytes myelinate CNS axons.",
  },
  {
    chapter: "Human Physiology",
    text: "Which part of the human brain maintains body posture, balance, and muscular coordination?",
    options: ["Medulla oblongata", "Cerebellum", "Hypothalamus", "Corpus callosum"],
    answer: "B",
    explanation: "The cerebellum integrates proprioceptive input to coordinate smooth motor movement.",
  },
  {
    chapter: "Human Physiology",
    text: "Insulin, which lowers blood glucose level, is secreted by which cells of Islets of Langerhans?",
    options: ["Alpha cells", "Beta cells", "Delta cells", "Acinar cells"],
    answer: "B",
    explanation: "Pancreatic β-cells secrete insulin; α-cells secrete glucagon.",
  },
  {
    chapter: "Human Physiology",
    text: "Deficiency of iodine in the diet leads to enlargement of the thyroid gland, known as:",
    options: ["Diabetes mellitus", "Simple goitre", "Acromegaly", "Cushing's syndrome"],
    answer: "B",
    explanation: "Low iodine limits thyroxine synthesis, causing compensatory thyroid hypertrophy (goitre).",
  },
  {
    chapter: "Human Physiology",
    text: "Which hormone is secreted in emergency ('fight-or-flight') situations by the adrenal medulla?",
    options: ["Cortisol", "Adrenaline (epinephrine)", "Aldosterone", "Melatonin"],
    answer: "B",
    explanation: "Adrenaline raises heart rate, alertness, and blood glucose rapidly under stress.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which enzyme type lowers activation energy of biochemical reactions without being consumed?",
    options: ["Biocatalyst protein (enzyme)", "Vitamin cofactor only", "Hormone", "Lipid bilayer"],
    answer: "A",
    explanation: "Enzymes accelerate reactions by stabilizing the transition state and lowering E_a.",
  },
  {
    chapter: "Plant Physiology",
    text: "Which plant hormone is nicknamed the 'stress hormone' because it closes stomata during drought?",
    options: ["Auxin", "Cytokinin", "Abscisic acid (ABA)", "Gibberellin"],
    answer: "C",
    explanation: "ABA triggers K⁺ efflux from guard cells during water stress, closing stomata.",
  },
];

const c11BasicComputed: McqDraft[] = Array.from({ length: 10 }, (_, i) => {
  const kind = i % 2;
  const k = Math.floor(i / 2); // 0..4
  if (kind === 0) {
    // Tidal volume / Minute ventilation or Cardiac output = SV * HR
    const hr = 70 + 5 * k;
    const sv = 70; // mL
    const co = (hr * sv) / 1000; // L/min
    return computedMcq(
      "Human Physiology",
      `If heart rate is ${hr} beats/min and stroke volume is 70 mL, find cardiac output (in L/min).`,
      co,
      [hr * sv, co * 2, co / 2],
      fmt("L/min", 2),
      i,
      `Cardiac output = Heart rate × Stroke volume = ${hr} × 0.070 L = ${co.toFixed(2)} L/min.`,
    );
  }
  // Mitotic divisions to produce 2^n cells from 1 cell -> n divisions? No: 1 cell -> 2^n cells takes (2^n - 1) mitoses! Or 1 cell dividing n generations -> 2^n cells!
  const gens = 3 + k; // 3..7
  const cells = 2 ** gens;
  return computedMcq(
    "Cell Structure and Function",
    `Starting from 1 diploid cell, how many daughter cells form after ${gens} mitotic generations?`,
    cells,
    [2 * gens, cells / 2, cells * 2],
    fmt("cells", 0),
    i,
    `Each generation doubles cell number: 2^${gens} = ${cells} cells.`,
  );
});

// ============================================================================
// NEET UG CLASS 11 BIOLOGY — MODERATE (50 Qs)
// ============================================================================
const c11ModerateList: McqDraft[] = [
  {
    chapter: "Diversity in the Living World",
    text: "Viroids discovered by T.O. Diener differ from viruses because viroids consist solely of:",
    options: ["Protein coat only", "Free low-molecular-weight infectious RNA without protein coat", "Double-stranded DNA", "Lipid membrane"],
    answer: "B",
    explanation: "Viroids are naked infectious RNA molecules lacking a protein capsid.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Heterocysts specialized for atmospheric nitrogen fixation are present in filamentous cyanobacterium:",
    options: ["Spirogyra", "Nostoc", "Chlamydomonas", "Rhizopus"],
    answer: "B",
    explanation: "Nostoc and Anabaena possess thick-walled heterocysts housing oxygen-sensitive nitrogenase.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Which phylum exhibits water vascular system with tube feet for locomotion and food capture?",
    options: ["Mollusca", "Arthropoda", "Echinodermata", "Hemichordata"],
    answer: "C",
    explanation: "Echinoderms (e.g. Asterias/starfish) possess a unique coelomic water vascular system.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Closed circulatory system, metameric segmentation, and parapodia/setae characterize:",
    options: ["Aschelminthes", "Annelida", "Arthropoda", "Coelenterata"],
    answer: "B",
    explanation: "Annelids like earthworm and Nereis show true metameric segmentation and closed circulation.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Casparian strips made of waxy suberin are found in which root layer?",
    options: ["Epidermis", "Endodermis", "Pericycle", "Pith"],
    answer: "B",
    explanation: "Suberized Casparian strips on endodermal walls block apoplastic bypass into the stele.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Which type of vascular bundle (xylem and phloem on same radius with cambium in between) occurs in dicot stems?",
    options: ["Radial", "Conjoint, collateral, open", "Conjoint, collateral, closed", "Concentric"],
    answer: "B",
    explanation: "Dicot stems have conjoint vascular bundles with intrafascicular cambium (open).",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "In frog, the renal portal system carries venous blood from:",
    options: ["Liver to heart", "Lower body parts (hindlimbs) to kidneys", "Lungs to left atrium", "Brain to liver"],
    answer: "B",
    explanation: "Frogs have both hepatic and renal portal systems; renal portal drains lower parts to kidneys.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Crossing over (exchange of genetic material between non-sister chromatids) occurs in:",
    options: ["Leptotene", "Zygotene", "Pachytene", "Diakinesis"],
    answer: "C",
    explanation: "Recombination nodules mediate crossing over during pachytene of prophase I.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Synapsis of homologous chromosomes forming bivalents takes place during:",
    options: ["Leptotene", "Zygotene", "Diplotene", "Metaphase I"],
    answer: "B",
    explanation: "Homologues pair lengthwise via the synaptonemal complex in zygotene.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Non-protein organic cofactor tightly bound (covalently or permanently) to an apoenzyme is:",
    options: ["Coenzyme", "Prosthetic group", "Metal activator", "Inhibitor"],
    answer: "B",
    explanation: "Prosthetic groups (e.g. haem in catalase) remain tightly bound to the apoenzyme.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which organelle possesses its own circular DNA and 70S ribosomes (semi-autonomous)?",
    options: ["Golgi body", "Endoplasmic reticulum", "Mitochondria and chloroplasts", "Peroxisome"],
    answer: "C",
    explanation: "Both mitochondria and plastids contain circular DNA and 70S ribosomes (endosymbiotic origin).",
  },
  {
    chapter: "Plant Physiology",
    text: "Kranz anatomy (bundle-sheath cells packed around vascular bundles) is characteristic of:",
    options: ["C₃ plants (wheat, rice)", "C₄ plants (maize, sugarcane)", "Bryophytes", "Algae"],
    answer: "B",
    explanation: "C₄ plants separate initial PEPcase fixation (mesophyll) from RuBisCO (bundle sheath) to curb photorespiration.",
  },
  {
    chapter: "Plant Physiology",
    text: "Splitting of water (photolysis) during photosynthesis requires which mineral ions?",
    options: ["Fe²⁺ and Zn²⁺", "Mn²⁺ and Cl⁻", "Mg²⁺ and K⁺", "Mo and B"],
    answer: "B",
    explanation: "Oxygen-evolving complex associated with PS II requires Mn²⁺ and Cl⁻ ions.",
  },
  {
    chapter: "Plant Physiology",
    text: "Which step in aerobic respiration links glycolysis to the Krebs (TCA) cycle?",
    options: ["Conversion of glucose to G6P", "Oxidative decarboxylation of pyruvate to acetyl-CoA", "Substrate phosphorylation in cytosol", "Reduction of O₂ to H₂O"],
    answer: "B",
    explanation: "Pyruvate dehydrogenase converts 3C pyruvate into 2C acetyl-CoA + CO₂ + NADH in mitochondrial matrix.",
  },
  {
    chapter: "Plant Physiology",
    text: "Respiratory Quotient (RQ = CO₂ evolved / O₂ consumed) for complete oxidation of carbohydrates is:",
    options: ["0.7", "0.9", "1.0", "1.33"],
    answer: "C",
    explanation: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O gives RQ = 6/6 = 1.0 (fats ~0.7, proteins ~0.9).",
  },
  {
    chapter: "Human Physiology",
    text: "Which cells of gastric mucosa secrete HCl and Castle's intrinsic factor (for Vitamin B₁₂ absorption)?",
    options: ["Chief (peptic) cells", "Parietal (oxyntic) cells", "Mucous neck cells", "Goblet cells"],
    answer: "B",
    explanation: "Oxyntic/parietal cells secrete HCl (activating pepsinogen) and intrinsic factor.",
  },
  {
    chapter: "Human Physiology",
    text: "Majority (~70%) of CO₂ in human blood is transported from tissues to lungs as:",
    options: ["Dissolved gas in plasma", "Bicarbonate ions (HCO₃⁻)", "Carbaminohaemoglobin", "Carbonic acid crystals"],
    answer: "B",
    explanation: "Carbonic anhydrase inside RBCs converts CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻ (~70%).",
  },
  {
    chapter: "Human Physiology",
    text: "The 'lub' (first) and 'dub' (second) heart sounds correspond respectively to closure of:",
    options: ["Semilunar valves, then AV valves", "AV (bicuspid/tricuspid) valves, then semilunar valves", "SA node, then AV node", "Aorta, then pulmonary vein"],
    answer: "B",
    explanation: "Lub marks AV valve closure at ventricular systole onset; dub marks semilunar closure at diastole.",
  },
  {
    chapter: "Human Physiology",
    text: "Counter-current mechanism between Henle's loop and vasa recta produces:",
    options: ["Dilute urine only", "Hyperosmotic medullary interstitium enabling urine concentration", "Glomerular ultrafiltration", "Renin degradation"],
    answer: "B",
    explanation: "Counter-current exchange builds an osmotic gradient (300 → 1200 mOsm/L) in renal medulla.",
  },
  {
    chapter: "Human Physiology",
    text: "Which ion binds to troponin-C to expose myosin-binding sites on actin during muscle contraction?",
    options: ["Na⁺", "K⁺", "Ca²⁺", "Mg²⁺"],
    answer: "C",
    explanation: "Sarcoplasmic reticulum releases Ca²⁺, shifting tropomyosin off active sites on F-actin.",
  },
  {
    chapter: "Human Physiology",
    text: "During depolarization of a neuronal axon membrane, which voltage-gated channels open rapidly?",
    options: ["Potassium (K⁺) channels", "Sodium (Na⁺) channels", "Chloride (Cl⁻) channels", "Calcium pumps"],
    answer: "B",
    explanation: "Rapid Na⁺ influx flips membrane potential from −70 mV toward +30 mV.",
  },
  {
    chapter: "Human Physiology",
    text: "Which anterior pituitary hormone triggers ovulation and corpus luteum formation?",
    options: ["FSH", "Luteinizing hormone (LH)", "Prolactin", "Oxytocin"],
    answer: "B",
    explanation: "The mid-cycle LH surge ruptures the Graafian follicle (ovulation) and forms corpus luteum.",
  },
  {
    chapter: "Human Physiology",
    text: "Erythroblastosis foetalis can occur when:",
    options: ["Rh+ mother carries Rh− foetus", "Rh− mother carries a second Rh+ foetus after sensitization", "Both parents are Rh−", "Mother has AB+ blood"],
    answer: "B",
    explanation: "Anti-Rh IgG antibodies built by an Rh− mother cross the placenta to attack subsequent Rh+ foetal RBCs.",
  },
  {
    chapter: "Plant Physiology",
    text: "Root pressure causes liquid water droplets to ooze from hydathodes at leaf margins, known as:",
    options: ["Transpiration", "Guttation", "Plasmolysis", "Imbibition"],
    answer: "B",
    explanation: "Guttation occurs at night/early morning when root pressure is high and transpiration is low.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Agar-agar used in microbial culture media and ice-creams is obtained from red algae:",
    options: ["Chlorella and Spirulina", "Gelidium and Gracilaria", "Sargassum and Laminaria", "Volvox and Ulothrix"],
    answer: "B",
    explanation: "Rhodophyceae members Gelidium and Gracilaria are commercial sources of agar.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Intercalated discs allowing rapid electrical coupling between adjacent cells are found in:",
    options: ["Skeletal muscle", "Smooth muscle", "Cardiac muscle", "Cartilage"],
    answer: "C",
    explanation: "Cardiac muscle fibres contain gap junctions at intercalated discs for synchronized contraction.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which biomolecule acts as the most abundant protein in the entire biosphere?",
    options: ["Collagen", "RuBisCO", "Haemoglobin", "Keratin"],
    answer: "B",
    explanation: "RuBisCO is the most abundant protein in the biosphere (collagen is most abundant in animals).",
  },
  {
    chapter: "Human Physiology",
    text: "Oxygen dissociation curve of haemoglobin has which characteristic shape?",
    options: ["Linear", "Rectangular hyperbola", "Sigmoid (S-shaped)", "Bell-shaped"],
    answer: "C",
    explanation: "Cooperative O₂ binding among the 4 haem subunits produces a sigmoid curve.",
  },
  {
    chapter: "Human Physiology",
    text: "Which hormone released from posterior pituitary stimulates uterine contractions during childbirth?",
    options: ["Progesterone", "Oxytocin", "Vasopressin (ADH)", "Relaxin"],
    answer: "B",
    explanation: "Oxytocin (synthesized in hypothalamus, released by neurohypophysis) induces labour contractions.",
  },
  {
    chapter: "Plant Physiology",
    text: "In leguminous root nodules, the oxygen scavenger protecting nitrogenase enzyme is:",
    options: ["Chlorophyll", "Leghaemoglobin", "Cytochrome c", "Ferredoxin"],
    answer: "B",
    explanation: "Pink leghaemoglobin binds free O₂, maintaining anaerobic conditions for nitrogenase.",
  },
];

const c11ModerateComputed: McqDraft[] = Array.from({ length: 20 }, (_, i) => {
  const kind = i % 4;
  const k = Math.floor(i / 4); // 0..4
  if (kind === 0) {
    // Meiosis: n pollen grains / microspores require n/4 meiotic divisions; 100*(k+1) pollen grains -> 25*(k+1) meioses
    const grains = 100 * (k + 1);
    const meioses = grains / 4;
    return computedMcq(
      "Cell Structure and Function",
      `How many meiotic divisions are required to produce ${grains} functional microspores (pollen)?`,
      meioses,
      [grains, grains / 2, meioses / 2],
      fmt("", 0),
      i,
      `1 meiosis forms 4 microspores ⇒ ${grains}/4 = ${meioses} meiotic divisions.`,
    );
  }
  if (kind === 1) {
    // Chromosomes in G2/prophase/metaphase vs Anaphase: diploid 2n = 14 + 2k -> chromatids at metaphase = 2 * 2n
    const twoN = 14 + 2 * k;
    const chromatids = 2 * twoN;
    return computedMcq(
      "Cell Structure and Function",
      `A diploid cell has 2n = ${twoN} chromosomes at G₁. How many chromatids are present at Metaphase?`,
      chromatids,
      [twoN, twoN / 2, 4 * twoN],
      fmt("", 0),
      i,
      `After S-phase replication, each of the ${twoN} chromosomes has 2 sister chromatids: ${chromatids}.`,
    );
  }
  if (kind === 2) {
    // Spirometry: Vital Capacity VC = TV + IRV + ERV; TV = 500 mL, ERV = 1000 mL, IRV = 2500 + 100*k
    const irv = 2500 + 100 * k;
    const vc = 500 + 1000 + irv;
    return computedMcq(
      "Human Physiology",
      `If TV = 500 mL, ERV = 1000 mL, and IRV = ${irv} mL, calculate Vital Capacity (VC).`,
      vc,
      [irv + 500, vc + 1200, vc - 500],
      fmt("mL", 0),
      i,
      `VC = TV + IRV + ERV = 500 + ${irv} + 1000 = ${vc} mL.`,
    );
  }
  // Net ATP from k+1 glucose molecules in glycolysis alone (2 ATP per glucose)
  const gluc = k + 1;
  const netAtp = 2 * gluc;
  return computedMcq(
    "Plant Physiology",
    `What is the net gain of ATP molecules directly from glycolysis of ${gluc} glucose molecule(s)?`,
    netAtp,
    [4 * gluc, 38 * gluc, gluc],
    fmt("ATP", 0),
    i,
    `Glycolysis consumes 2 ATP and makes 4 ATP per glucose: net = 2 × ${gluc} = ${netAtp} ATP.`,
  );
});

// ============================================================================
// NEET UG CLASS 11 BIOLOGY — HARD (50 Qs)
// ============================================================================
const c11HardList: McqDraft[] = [
  {
    chapter: "Diversity in the Living World",
    text: "Which taxonomic feature is shared by Cyclostomata (lamprey), Chondrichthyes, and Osteichthyes?",
    options: ["Placoid scales", "Operculum over gills", "Vertebral column (all are vertebrates)", "Air bladder"],
    answer: "C",
    explanation: "All three are vertebrate classes; cyclostomes lack jaws/scales, chondrichthyes lack operculum/swim bladder.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Which algae store food as floridean starch (structurally close to amylopectin/glycogen) and lack flagella?",
    options: ["Chlorophyceae", "Phaeophyceae", "Rhodophyceae", "Bacillariophyceae"],
    answer: "C",
    explanation: "Red algae (Rhodophyceae) store floridean starch and lack flagellated motile stages.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "In an epigynous flower (e.g. guava, cucumber, ray florets of sunflower), the ovary is:",
    options: ["Superior", "Half-inferior", "Inferior", "Free central"],
    answer: "C",
    explanation: "Thalamus encloses and fuses with the ovary wall, placing floral parts above an inferior ovary.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "Why is autumn (late) wood darker and denser than spring (early) wood in dicot stems?",
    options: ["Vascular cambium is dead", "Cambium forms fewer, narrower xylary elements with thicker walls", "Cork replaces xylem", "Bark turns black"],
    answer: "B",
    explanation: "In winter, lower cambial activity produces narrow-lumened, dense late wood.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Terminalization of chiasmata, marking completion of prophase I, occurs during:",
    options: ["Pachytene", "Diplotene", "Diakinesis", "Zygotene"],
    answer: "C",
    explanation: "Chiasmata become visible in diplotene and move toward chromosome ends (terminalize) in diakinesis.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which enzyme inhibitor increases apparent K_m without changing V_max, and is overcome by high [S]?",
    options: ["Non-competitive inhibitor", "Competitive inhibitor", "Allosteric irreversible poison", "Feedback repressor"],
    answer: "B",
    explanation: "Competitive inhibitors resemble substrate and bind the active site reversibly, raising apparent K_m.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "In DNA/RNA nucleotides, phosphodiester bonds link:",
    options: ["1'-carbon to nitrogenous base", "3'-OH of one sugar to 5'-phosphate of the next", "2'-OH to 4'-C", "Base to base via H-bonds"],
    answer: "B",
    explanation: "Sugar-phosphate backbones are joined by 3'–5' phosphodiester linkages.",
  },
  {
    chapter: "Plant Physiology",
    text: "During cyclic photophosphorylation (involving only PS I), which products are formed?",
    options: ["ATP, NADPH, and O₂", "ATP only (no NADPH or O₂)", "NADPH only", "O₂ and glucose directly"],
    answer: "B",
    explanation: "Electrons cycle back from ferredoxin to cytochrome b₆f → plastocyanin → PS I, generating only ATP.",
  },
  {
    chapter: "Plant Physiology",
    text: "In C₄ plants (Hatch–Slack pathway), primary CO₂ acceptor in mesophyll cells is:",
    options: ["5-carbon RuBP", "3-carbon Phosphoenolpyruvate (PEP)", "4-carbon Oxaloacetic acid", "6-carbon Glucose"],
    answer: "B",
    explanation: "PEP carboxylase fixes HCO₃⁻ onto 3C PEP to yield 4C oxaloacetic acid (OAA).",
  },
  {
    chapter: "Plant Physiology",
    text: "Which intermediate of the Krebs cycle is converted to succinyl-CoA by oxidative decarboxylation?",
    options: ["Citrate", "α-Ketoglutarate", "Fumarate", "Malate"],
    answer: "B",
    explanation: "5C α-ketoglutarate loses CO₂ and reduces NAD⁺ to form 4C succinyl-CoA.",
  },
  {
    chapter: "Plant Physiology",
    text: "Water potential Ψ_w of pure water at standard temperature and atmospheric pressure is:",
    options: ["Positive", "Zero", "Negative", "−10 bar"],
    answer: "B",
    explanation: "Pure free water at 1 atm has Ψ_w = 0; adding solutes lowers Ψ_s and Ψ_w below zero.",
  },
  {
    chapter: "Human Physiology",
    text: "A shift of the oxyhaemoglobin dissociation curve to the RIGHT (Bohr effect) is favoured by:",
    options: ["Low pCO₂, high pH, low temperature", "High pCO₂, high [H⁺] (low pH), high temperature", "High pO₂ and low 2,3-BPG", "Fetal haemoglobin presence"],
    answer: "B",
    explanation: "Metabolically active tissues (high CO₂, acidity, heat) shift the curve right to unload O₂.",
  },
  {
    chapter: "Human Physiology",
    text: "Which nephron segment is impermeable to water but actively/passively reabsorbs NaCl?",
    options: ["Descending limb of Loop of Henle", "Ascending limb of Loop of Henle", "Collecting duct under ADH", "Proximal convoluted tubule"],
    answer: "B",
    explanation: "The ascending limb actively pumps Na⁺/Cl⁻ out while remaining impermeable to water, diluting filtrate.",
  },
  {
    chapter: "Human Physiology",
    text: "Angiotensin II raises glomerular blood pressure and GFR by:",
    options: ["Dilating afferent arterioles and inhibiting aldosterone", "Vasoconstriction and stimulating adrenal cortex to release aldosterone", "Inhibiting Na⁺ reabsorption", "Decreasing ADH"],
    answer: "B",
    explanation: "RAAS activates vasoconstrictor Angiotensin II and aldosterone-driven Na⁺/water retention.",
  },
  {
    chapter: "Human Physiology",
    text: "During ventricular systole, the QRS complex on a standard ECG represents:",
    options: ["Atrial depolarization", "Ventricular depolarization", "Ventricular repolarization", "Atrial repolarization"],
    answer: "B",
    explanation: "P wave = atrial depolarization, QRS = ventricular depolarization, T wave = ventricular repolarization.",
  },
  {
    chapter: "Human Physiology",
    text: "Which glial/neural event maintains resting membrane potential (~−70 mV) across an unstimulated axon?",
    options: ["Voltage-gated Ca²⁺ influx", "Na⁺/K⁺ ATPase pumping 3 Na⁺ out for 2 K⁺ in + K⁺ leak", "Equal Na⁺ and K⁺ permeability", "Opening of ligand-gated Cl⁻ channels only"],
    answer: "B",
    explanation: "The Na⁺/K⁺ pump exports 3 Na⁺ per 2 K⁺ imported, and membrane is much more permeable to K⁺.",
  },
  {
    chapter: "Human Physiology",
    text: "Steroid hormones (e.g. cortisol, estrogen) differ from peptide hormones because steroid hormones:",
    options: ["Cannot cross plasma membrane and need cAMP", "Bind intracellular receptors and regulate gene transcription directly", "Act only within milliseconds via ion channels", "Are stored in synaptic vesicles"],
    answer: "B",
    explanation: "Lipid-soluble steroid hormones enter target cells and form hormone–receptor complexes on DNA.",
  },
  {
    chapter: "Plant Physiology",
    text: "Photorespiration (C₂ cycle) wastes energy without making ATP or sugar and involves which three organelles?",
    options: ["Nucleus, ER, Golgi", "Chloroplast, peroxisome, and mitochondrion", "Vacuole, lysosome, ribosome", "Amyloplast, tonoplast, cytosol"],
    answer: "B",
    explanation: "RuBisCO oxygenase produces phosphoglycolate processed sequentially across chloroplast, peroxisome, mitochondrion.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "Which stage of meiosis involves separation of homologous chromosomes while sister chromatids remain attached at centromeres?",
    options: ["Anaphase I", "Anaphase II", "Metaphase II", "Telophase II"],
    answer: "A",
    explanation: "Anaphase I halves chromosome number by pulling intact homologues (dyads) to opposite poles.",
  },
  {
    chapter: "Structural Organisation in Animals and Plants",
    text: "In an angiosperm, secondary growth (increase in girth) does NOT normally occur in:",
    options: ["Dicot stems", "Dicot roots", "Monocot stems", "Gymnosperm stems"],
    answer: "C",
    explanation: "Monocot vascular bundles are closed (lack cambium), so they do not undergo typical secondary growth.",
  },
  {
    chapter: "Diversity in the Living World",
    text: "Coelom lined on all sides by mesoderm (true eucoelomate) is present in:",
    options: ["Platyhelminthes (acoelomate)", "Aschelminthes (pseudocoelomate)", "Annelids, molluscs, arthropods, chordates", "Cnidarians"],
    answer: "C",
    explanation: "True coelomates develop a body cavity completely enclosed by mesodermal peritoneum.",
  },
  {
    chapter: "Human Physiology",
    text: "Which enzyme activates inactive trypsinogen into active trypsin inside the small intestine lumen?",
    options: ["Pepsin", "Enterokinase (enteropeptidase)", "Chymotrypsin", "Carboxypeptidase"],
    answer: "B",
    explanation: "Intestinal mucosal brush-border enterokinase cleaves trypsinogen to active trypsin.",
  },
  {
    chapter: "Human Physiology",
    text: "In the human ear, organ of Corti containing sensory hair cells rests on the:",
    options: ["Tympanic membrane", "Basilar membrane of cochlea", "Reissner's membrane", "Semicircular canal ampulla"],
    answer: "B",
    explanation: "Auditory hair cells sit on the basilar membrane inside the scala media of the cochlea.",
  },
  {
    chapter: "Plant Physiology",
    text: "Synthetic auxin 2,4-D is widely used in agriculture as a selective:",
    options: ["Fungicide", "Broad-leaved dicot weedicide in cereal fields", "Rooting inhibitor", "Dwarfing agent"],
    answer: "B",
    explanation: "2,4-D selectively kills broad-leaved dicot weeds without harming monocot cereal crops.",
  },
  {
    chapter: "Cell Structure and Function",
    text: "At which checkpoint/stage do quiescent heart muscle or mature nerve cells remain arrested?",
    options: ["S phase", "G₀ (quiescent) phase", "G₂ phase", "Metaphase"],
    answer: "B",
    explanation: "Cells that stop dividing exit G₁ into metabolically active quiescent G₀ stage.",
  },
];

const c11HardComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5); // 0..4
  if (kind === 0) {
    // Water potential Psi_w = Psi_s + Psi_p
    const psiS = -(6 + 2 * k); // bar
    const psiP = 2 + k; // bar
    const psiW = psiS + psiP;
    return computedMcq(
      "Plant Physiology",
      `A plant cell has solute potential Ψ_s = ${psiS} bar and pressure potential Ψ_p = +${psiP} bar. Find Ψ_w.`,
      psiW,
      [psiS - psiP, -psiW, psiP],
      fmt("bar", 0),
      i,
      `Ψ_w = Ψ_s + Ψ_p = ${psiS} + ${psiP} = ${psiW} bar.`,
    );
  }
  if (kind === 1) {
    // ATP / NADPH required in Calvin cycle for n glucose molecules (18 ATP and 12 NADPH per glucose -> ask ATP!)
    const gluc = k + 1;
    const atp = 18 * gluc;
    return computedMcq(
      "Plant Physiology",
      `How many ATP molecules are consumed in the Calvin cycle to synthesize ${gluc} glucose molecule(s)?`,
      atp,
      [12 * gluc, 6 * gluc, 30 * gluc],
      fmt("ATP", 0),
      i,
      `Fixing 6 CO₂ for 1 hexose requires 3 ATP per CO₂ × 6 = 18 ATP ⇒ 18 × ${gluc} = ${atp} ATP.`,
    );
  }
  if (kind === 2) {
    // DNA content (C) in G2 after G1 = 2C = 20+10k pg -> G2 = 4C!
    const g1 = 10 * (k + 2); // 20..60 pg
    const g2 = 2 * g1;
    return computedMcq(
      "Cell Structure and Function",
      `If a diploid cell has ${g1} pg of DNA in G₁ phase, what is its DNA content at G₂ phase?`,
      g2,
      [g1, g1 / 2, 4 * g1],
      fmt("pg", 0),
      i,
      `S phase duplicates DNA without changing chromosome number: 2 × ${g1} = ${g2} pg.`,
    );
  }
  if (kind === 3) {
    // Alveolar / Respiratory dead space or Inspiratory Capacity IC = TV + IRV
    const tv = 500;
    const irv = 2400 + 200 * k;
    const ic = tv + irv;
    return computedMcq(
      "Human Physiology",
      `Given Tidal Volume = 500 mL and Inspiratory Reserve Volume = ${irv} mL, find Inspiratory Capacity.`,
      ic,
      [irv - tv, ic + 1000, irv / 2],
      fmt("mL", 0),
      i,
      `IC = TV + IRV = 500 + ${irv} = ${ic} mL.`,
    );
  }
  // Oxygen carried by 100 mL blood (~20 mL O2) or Hb * 1.34 mL/g: 15 g/dL -> ~20.1; vary Hb = 10, 12, 14, 15, 16 g/100 mL * 1.34!
  const hb = [10, 12, 14, 15, 16][k];
  const o2 = hb * 1.34;
  return computedMcq(
    "Human Physiology",
    `At 100% saturation (1.34 mL O₂/g Hb), how much O₂ is carried by 100 mL blood with ${hb} g Hb?`,
    o2,
    [o2 / 2, o2 * 2, hb * 2],
    fmt("mL", 2),
    i,
    `O₂ bound = ${hb} g × 1.34 mL/g = ${o2.toFixed(2)} mL per 100 mL blood.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 BIOLOGY — BASIC (50 Qs)
// Official NMC/NTA NCERT units: Reproduction, Genetics & Evolution,
// Biology & Human Welfare, Biotechnology, Ecology & Environment
// ============================================================================
const c12BasicList: McqDraft[] = [
  {
    chapter: "Reproduction",
    text: "Which layer of the anther wall nourishes developing pollen grains?",
    options: ["Epidermis", "Endothecium", "Middle layers", "Tapetum"],
    answer: "D",
    explanation: "The innermost tapetum cells have dense cytoplasm and supply nutrients to microspores.",
  },
  {
    chapter: "Reproduction",
    text: "In humans, where does fertilization of the ovum by a sperm normally occur?",
    options: ["Uterine fundus", "Ampullary region of fallopian tube", "Cervical canal", "Vagina"],
    answer: "B",
    explanation: "Fertilization occurs at the ampullary-isthmic / ampullary region of the oviduct.",
  },
  {
    chapter: "Reproduction",
    text: "Which cells in human testes synthesize and secrete testosterone (androgens)?",
    options: ["Sertoli cells", "Leydig (interstitial) cells", "Spermatogonia", "Primary spermatocytes"],
    answer: "B",
    explanation: "Leydig cells in interstitial spaces secrete androgens; Sertoli cells nourish germ cells.",
  },
  {
    chapter: "Reproduction",
    text: "What is the ploidy of primary endosperm nucleus (PEN) in a typical angiosperm?",
    options: ["Haploid (n)", "Diploid (2n)", "Triploid (3n)", "Tetraploid (4n)"],
    answer: "C",
    explanation: "Triple fusion of one haploid male gamete (n) with two polar nuclei (n + n) yields 3n PEN.",
  },
  {
    chapter: "Reproduction",
    text: "Copper-T (an intrauterine device) primarily prevents pregnancy by:",
    options: ["Blocking fallopian tubes permanently", "Suppressing sperm motility and fertilizing capacity via Cu²⁺ ions", "Inhibiting ovulation completely", "Destroying ovarian follicles"],
    answer: "B",
    explanation: "Cu ions released by IUDs increase sperm phagocytosis and suppress motility.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In Mendel's monohybrid cross between tall (TT) and dwarf (tt) pea plants, the F₂ phenotypic ratio is:",
    options: ["1 : 1", "1 : 2 : 1", "3 : 1", "9 : 3 : 3 : 1"],
    answer: "C",
    explanation: "F₂ yields 3 tall (TT, 2 Tt) : 1 dwarf (tt), while genotypic ratio is 1 : 2 : 1.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In humans, biological sex of the offspring is determined by:",
    options: ["Mother's egg chromosome", "Father's sperm (X or Y chromosome)", "Cytoplasmic mitochondria", "Temperature during gestation"],
    answer: "B",
    explanation: "Females are homogametic (XX) and males heterogametic (XY); Y-bearing sperm yields XY male.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Which codon serves as the universal initiation (start) codon coding for methionine in eukaryotes?",
    options: ["UAA", "UGA", "AUG", "UAG"],
    answer: "C",
    explanation: "AUG is the start codon specifying methionine; UAA, UAG, UGA are stop codons.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Down's syndrome in humans is caused by trisomy of chromosome:",
    options: ["13", "18", "21", "X"],
    answer: "C",
    explanation: "Trisomy 21 (47 chromosomes) causes Down's syndrome.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Forelimbs of whale, bat, cheetah, and human share the same basic bone pattern and are:",
    options: ["Analogous organs", "Homologous organs (divergent evolution)", "Vestigial organs", "Atavistic traits"],
    answer: "B",
    explanation: "Common anatomical origin adapted for different functions indicates homology and divergent evolution.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Enzyme responsible for catalyzing DNA replication using a DNA template is:",
    options: ["RNA polymerase", "DNA-dependent DNA polymerase", "Reverse transcriptase", "DNA ligase"],
    answer: "B",
    explanation: "DNA polymerase polymerizes dNTPs in 5'→3' direction along a DNA template.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Malaria in humans is caused by which protozoan parasite transmitted by female Anopheles mosquitoes?",
    options: ["Entamoeba histolytica", "Plasmodium species", "Wuchereria bancrofti", "Salmonella typhi"],
    answer: "B",
    explanation: "Plasmodium (vivax, malariae, falciparum) is transmitted as sporozoites by female Anopheles.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Typhoid fever is diagnosed clinically using which serological test?",
    options: ["ELISA test", "Widal test", "Mantoux test", "Western blot"],
    answer: "B",
    explanation: "Widal test detects agglutinating antibodies against Salmonella typhi O and H antigens.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Which class of antibodies (immunoglobulins) crosses the placenta to give passive immunity to the foetus?",
    options: ["IgA", "IgG", "IgM", "IgE"],
    answer: "B",
    explanation: "IgG crosses the placenta; IgA is abundant in colostrum (breast milk).",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Which fungus is the source of the immunosuppressant drug cyclosporin A used in organ transplants?",
    options: ["Penicillium notatum", "Trichoderma polysporum", "Saccharomyces cerevisiae", "Aspergillus niger"],
    answer: "B",
    explanation: "Trichoderma polysporum produces cyclosporin A; Monascus purpureus produces statins.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "Enzymes known as 'molecular scissors' that cut DNA at specific recognition palindromes are:",
    options: ["DNA ligases", "Restriction endonucleases", "Exonucleases", "Polymerases"],
    answer: "B",
    explanation: "Type II restriction endonucleases (like EcoRI) cleave DNA at specific palindromic sites.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "Polymerase Chain Reaction (PCR) uses which thermostable DNA polymerase?",
    options: ["E. coli DNA Pol I", "Taq polymerase (from Thermus aquaticus)", "RNA polymerase II", "Reverse transcriptase"],
    answer: "B",
    explanation: "Taq polymerase withstands ~94 °C denaturation cycles without losing activity.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "Bt cotton resists bollworm insect pests because it expresses crystal toxin genes (cry) from:",
    options: ["Agrobacterium tumefaciens", "Bacillus thuringiensis", "Rhizobium", "Pseudomonas"],
    answer: "B",
    explanation: "Bacillus thuringiensis cryIAc / cryIIAb genes encode protoxins activated in alkaline insect gut.",
  },
  {
    chapter: "Ecology and Environment",
    text: "In a terrestrial ecosystem, which pyramid is ALWAYS upright and can never be inverted?",
    options: ["Pyramid of numbers", "Pyramid of biomass", "Pyramid of energy", "Pyramid of species richness"],
    answer: "C",
    explanation: "Energy is lost as heat at every trophic transfer, so energy always decreases up trophic levels.",
  },
  {
    chapter: "Ecology and Environment",
    text: "The term 'biodiversity' was popularized by sociobiologist:",
    options: ["Charles Darwin", "Edward Wilson", "Alexander von Humboldt", "Paul Ehrlich"],
    answer: "B",
    explanation: "Edward O. Wilson popularized biodiversity across genetic, species, and ecological levels.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Protecting endangered species inside their natural habitat (e.g. National Parks, Biosphere Reserves) is:",
    options: ["Ex-situ conservation", "In-situ conservation", "Cryopreservation", "Botanical gardening"],
    answer: "B",
    explanation: "In-situ conservation protects organisms within their native ecosystems.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Turner's syndrome in human females is characterized by which sex chromosome karyotype?",
    options: ["47, XXY", "45, XO", "47, XXX", "46, XY"],
    answer: "B",
    explanation: "Monosomy of X chromosome (45, XO) results in sterile females with rudimentary ovaries.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "AIDS is caused by Human Immunodeficiency Virus (HIV), which is a retrovirus containing:",
    options: ["Double-stranded DNA", "Single-stranded RNA + reverse transcriptase", "Single-stranded DNA", "Only proteins"],
    answer: "B",
    explanation: "HIV is an enveloped retrovirus carrying ssRNA and reverse transcriptase targeting helper T-cells.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "In gel electrophoresis, negatively charged DNA fragments migrate toward the:",
    options: ["Cathode (−)", "Anode (+)", "Centre well only", "Stay stationary"],
    answer: "B",
    explanation: "Sugar-phosphate backbone makes DNA negatively charged, migrating toward the positive anode.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Interaction where one species benefits while the other is neither harmed nor benefited (+, 0) is:",
    options: ["Mutualism", "Commensalism", "Parasitism", "Amensalism"],
    answer: "B",
    explanation: "Examples of commensalism (+, 0) include barnacles on a whale or orchid on a mango branch.",
  },
];

const c12BasicComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5); // 0..4
  if (kind === 0) {
    // Ecology 10% energy transfer law: Producer has 10000*(k+1) J -> Secondary consumer (3rd trophic level) gets 100*(k+1) J
    const prod = 10000 * (k + 1);
    const secCons = prod * 0.01;
    return computedMcq(
      "Ecology and Environment",
      `If producers capture ${prod} J, how much energy reaches secondary consumers (10% law)?`,
      secCons,
      [prod * 0.1, prod * 0.001, secCons * 5],
      fmt("J", 0),
      i,
      `Producers (${prod} J) → Primary (${prod * 0.1} J) → Secondary consumers (${secCons} J).`,
    );
  }
  if (kind === 1) {
    // PCR amplification after n cycles = 2^n copies (start with 1 dsDNA) -> n = 4..8
    const cycles = 4 + k;
    const copies = 2 ** cycles;
    return computedMcq(
      "Biotechnology and Its Applications",
      `Starting from 1 dsDNA molecule, how many copies exist after ${cycles} PCR amplification cycles?`,
      copies,
      [2 * cycles, copies / 2, copies * 2],
      fmt("copies", 0),
      i,
      `PCR doubles DNA each cycle: 2^${cycles} = ${copies} copies.`,
    );
  }
  if (kind === 2) {
    // Mendelian gametes 2^n where n = heterozygous loci
    const n = k + 1;
    const gametes = 2 ** n;
    return computedMcq(
      "Genetics and Evolution",
      `How many genetically distinct types of gametes can an individual heterozygous at ${n} independent loci form?`,
      gametes,
      [2 * n, n * n, gametes * 2],
      fmt("", 0),
      i,
      `Number of distinct gamete genotypes = 2ⁿ = 2^${n} = ${gametes}.`,
    );
  }
  if (kind === 3) {
    // Chargaff's rule: %A = %T, %G = %C, A+T+G+C = 100%. Given %A = 15 + 3k, find %G = 50 - %A
    const pctA = 15 + 3 * k;
    const pctG = 50 - pctA;
    return computedMcq(
      "Genetics and Evolution",
      `A dsDNA sample contains ${pctA}% adenine. By Chargaff's rule, percentage of guanine is:`,
      pctG,
      [pctA, 100 - pctA, 100 - 2 * pctA],
      fmt("%", 0),
      i,
      `A = T = ${pctA}%, so G + C = 100 − ${2 * pctA} = ${2 * pctG}% ⇒ G = ${pctG}%.`,
    );
  }
  // Spermatogenesis: 1 primary spermatocyte -> 4 sperms; n primary spermatocytes -> 4n sperms
  const prim = 10 * (k + 1);
  const sperms = 4 * prim;
  return computedMcq(
    "Reproduction",
    `How many haploid spermatozoa are formed from ${prim} primary spermatocytes?`,
    sperms,
    [prim, 2 * prim, prim / 2],
    fmt("", 0),
    i,
    `Each primary spermatocyte undergoes meiosis I and II to yield 4 sperms: 4 × ${prim} = ${sperms}.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 BIOLOGY — MODERATE (50 Qs)
// ============================================================================
const c12ModerateList: McqDraft[] = [
  {
    chapter: "Reproduction",
    text: "Cleistogamous flowers (e.g. Viola, Oxalis, Commelina) ensure:",
    options: ["Cross-pollination only", "Assured seed-set even in absence of pollinators (autogamy)", "Wind pollination", "Male sterility"],
    answer: "B",
    explanation: "Cleistogamous flowers never open, guaranteeing self-pollination inside closed buds.",
  },
  {
    chapter: "Reproduction",
    text: "Which hormone peaks just before menstruation ends? No—which hormone is secreted by corpus luteum to maintain endometrium?",
    options: ["FSH", "Progesterone", "Oxytocin", "Prolactin"],
    answer: "B",
    explanation: "Progesterone from the corpus luteum maintains the secretory uterine endometrium.",
  },
  {
    chapter: "Reproduction",
    text: "In an angiosperm embryo sac (7-celled, 8-nucleate), the filiform apparatus at the micropylar end belongs to:",
    options: ["Antipodal cells", "Synergids", "Central cell", "Egg cell"],
    answer: "B",
    explanation: "Cellular thickenings in synergids (filiform apparatus) guide the pollen tube entry.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "A cross between an F₁ hybrid and its homozygous recessive parent is called a:",
    options: ["Reciprocal cross", "Test cross", "Monohybrid F₂ cross", "Outcross"],
    answer: "B",
    explanation: "A test cross determines the unknown genotype of a dominant phenotype using recessive parent.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Co-dominance is classically demonstrated in humans by:",
    options: ["Skin colour", "ABO blood group I^A and I^B alleles", "Haemophilia", "Phenylketonuria"],
    answer: "B",
    explanation: "I^A I^B heterozygotes express both A and B surface oligosaccharides equally (AB blood).",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Haemophilia and red-green colour blindness are inherited in humans as:",
    options: ["Autosomal dominant traits", "X-linked recessive traits", "Y-linked traits", "Autosomal recessive traits"],
    answer: "B",
    explanation: "Criss-cross inheritance from carrier mother to son indicates X-linked recessive transmission.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Meselson and Stahl proved semiconservative DNA replication in E. coli using:",
    options: ["³²P and ³⁵S", "Heavy nitrogen isotope ¹⁵N and CsCl density gradient", "¹⁴C glucose", "X-ray diffraction"],
    answer: "B",
    explanation: "¹⁵N-labelled DNA shifted to intermediate hybrid density after one replication in ¹⁴N medium.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In the lac operon of E. coli, what serves as the true inducer that binds and inactivates the repressor?",
    options: ["Glucose", "Allolactose (lactose isomer)", "Galactose", "cAMP alone"],
    answer: "B",
    explanation: "Lactose/allolactose binds the lac repressor protein, freeing the operator for transcription.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Darwin's finches on the Galápagos Islands illustrate:",
    options: ["Convergent evolution", "Adaptive radiation", "Genetic drift only", "Saltation"],
    answer: "B",
    explanation: "Evolution of diverse beak shapes from a single ancestral seed-eating finch is adaptive radiation.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "During primary and secondary immune responses, B-lymphocytes differentiate into plasma cells producing:",
    options: ["Histamine", "Antibodies (humoral immunity)", "Interferons", "Perforins"],
    answer: "B",
    explanation: "B-cells mediate humoral immunity by secreting antigen-specific immunoglobulins.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Methanogens (e.g. Methanobacterium) in anaerobic sludge digesters and cattle rumen produce mainly:",
    options: ["Oxygen", "Methane (biogas) along with CO₂ and H₂", "Nitrogen oxide", "Ammonia only"],
    answer: "B",
    explanation: "Methanogenic archaebacteria digest cellulosic waste anaerobically to produce CH₄-rich biogas.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Virus-infected host cells secrete which protective proteins to shield neighbouring cells from viral infection?",
    options: ["Antibiotics", "Interferons", "Histamines", "Complement proteins"],
    answer: "B",
    explanation: "Interferons are cytokine barriers inducing an antiviral state in adjacent healthy cells.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "In plasmid vector pBR322, insertion of foreign DNA into the BamHI site within tet^R gene results in:",
    options: ["Loss of ampicillin resistance", "Loss of tetracycline resistance (insertional inactivation)", "Death of bacteria", "Loss of origin of replication"],
    answer: "B",
    explanation: "Recombinants remain ampicillin-resistant but become sensitive to tetracycline.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "First clinical gene therapy (1990) was given to a 4-year-old girl with deficiency of:",
    options: ["Insulin", "Adenosine deaminase (ADA)", "Alpha-1-antitrypsin", "Factor VIII"],
    answer: "B",
    explanation: "ADA deficiency causes severe combined immunodeficiency (SCID) and was treated with retroviral cDNA.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "RNA interference (RNAi) used to protect tobacco plants against nematode Meloidogyne incognita involves:",
    options: ["Cutting DNA with EcoRI", "Silencing specific mRNA using complementary dsRNA", "Adding chemical pesticides", "Mutating ribosomal RNA"],
    answer: "B",
    explanation: "dsRNA processed into siRNA forms RISC that cleaves/blocks target nematode mRNA.",
  },
  {
    chapter: "Ecology and Environment",
    text: "In a logistic population growth curve (Verhulst–Pearl), growth rate dN/dt equals rN(1 − N/K). When N = K:",
    options: ["Growth rate is maximum", "Population reaches carrying capacity (dN/dt = 0)", "Exponential phase begins", "Population crashes to zero"],
    answer: "B",
    explanation: "At carrying capacity N = K, (1 − N/K) = 0, stabilizing population at zero net growth.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Gause's 'Competitive Exclusion Principle' states that two closely related species competing for same limiting resource:",
    options: ["Coexist indefinitely at equal densities", "Cannot coexist indefinitely; inferior competitor is eliminated", "Always merge into one species", "Turn mutualistic"],
    answer: "B",
    explanation: "Without niche partitioning, the competitively superior species excludes the inferior one.",
  },
  {
    chapter: "Ecology and Environment",
    text: "In Alexander von Humboldt's species-area relation log S = log C + Z log A, typical Z value on normal regional scales is:",
    options: ["0.01 to 0.05", "0.1 to 0.2", "0.6 to 1.2", "2.0 to 3.0"],
    answer: "B",
    explanation: "Regression slope Z generally falls between 0.1 and 0.2 (0.6–1.2 only across entire continents).",
  },
  {
    chapter: "Ecology and Environment",
    text: "Eutrophication of lakes caused by nutrient enrichment (nitrates/phosphates) leads to:",
    options: ["Clear oligotrophic water", "Algal blooms, oxygen depletion, and fish mortality", "Lower BOD", "Zero plankton growth"],
    answer: "B",
    explanation: "Excessive algal growth and subsequent microbial decay deplete dissolved O₂.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Okazaki fragments formed during replication of the lagging DNA strand are joined together by:",
    options: ["DNA helicase", "DNA ligase", "Primase", "Topoisomerase"],
    answer: "B",
    explanation: "DNA ligase seals nicks between adjacent Okazaki fragments with phosphodiester bonds.",
  },
  {
    chapter: "Reproduction",
    text: "Which structure of the human blastocyst implants into the uterine endometrium?",
    options: ["Zona pellucida", "Trophoblast outer layer", "Corona radiata", "Polar body"],
    answer: "B",
    explanation: "After hatching from zona pellucida, trophoblast cells attach to and invade the endometrium.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Statins produced by yeast Monascus purpureus act commercially as:",
    options: ["Clot busters", "Blood-cholesterol lowering agents (HMG-CoA reductase inhibitors)", "Antibiotics", "Biofertilizers"],
    answer: "B",
    explanation: "Statins competitively inhibit HMG-CoA reductase, the rate-limiting cholesterol synthesis enzyme.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "Mature human insulin (Humulin) engineered in E. coli lacks which peptide segment present in proinsulin?",
    options: ["A-peptide", "B-peptide", "C-peptide", "Disulphide bridges"],
    answer: "C",
    explanation: "Proinsulin contains A, B, and connecting C-peptide; mature active insulin has only A and B chains.",
  },
  {
    chapter: "Ecology and Environment",
    text: "According to David Tilman's long-term ecosystem plots, plots with higher species diversity showed:",
    options: ["Higher year-to-year biomass fluctuation", "Less year-to-year variation and higher total productivity", "Complete extinction of grasses", "Zero resistance to invasion"],
    answer: "B",
    explanation: "Tilman demonstrated that greater biodiversity stabilizes biomass and enhances productivity.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Which RNA polymerase in eukaryotes transcribes mRNA precursor (hnRNA)?",
    options: ["RNA polymerase I", "RNA polymerase II", "RNA polymerase III", "RNA primase"],
    answer: "B",
    explanation: "Pol I transcribes rRNAs (28S, 18S, 5.8S), Pol II transcribes hnRNA, Pol III transcribes tRNA/5S rRNA.",
  },
];

// Clean up typo in question 2 ("Which hormone is secreted by corpus luteum..." without the "No—")!
c12ModerateList[1] = {
  chapter: "Reproduction",
  text: "Which hormone is secreted in large amounts by the corpus luteum to maintain the uterine endometrium?",
  options: ["FSH", "Progesterone", "Oxytocin", "Prolactin"],
  answer: "B",
  explanation: "Progesterone from the corpus luteum maintains the secretory uterine endometrium.",
};

const c12ModerateComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5); // 0..4
  if (kind === 0) {
    // Hardy-Weinberg: q^2 = 0.04, 0.09, 0.16, 0.25, 0.36 -> find dominant allele frequency p = 1 - q
    const q = [0.2, 0.3, 0.4, 0.5, 0.6][k];
    const q2 = q * q;
    const p = 1 - q;
    return computedMcq(
      "Genetics and Evolution",
      `In a Hardy–Weinberg population, ${(q2 * 100).toFixed(0)}% show the homozygous recessive trait. Find frequency p:`,
      p,
      [q, 1 - q2, 2 * p * q],
      fmt("", 2),
      i,
      `q² = ${q2.toFixed(2)} ⇒ q = ${q.toFixed(1)} ⇒ p = 1 − q = ${p.toFixed(2)}.`,
    );
  }
  if (kind === 1) {
    // Polypeptide length from mRNA codons before stop codon: N nucleotides -> N/3 - 1 amino acids
    const totalNuc = 30 * (k + 2); // 60, 90, 120, 150, 180
    const aa = totalNuc / 3 - 1; // 19, 29, 39, 49, 59
    return computedMcq(
      "Genetics and Evolution",
      `An mRNA coding region has ${totalNuc} nucleotides ending in one stop codon. Amino acids in polypeptide:`,
      aa,
      [totalNuc / 3, totalNuc / 3 + 1, totalNuc],
      fmt("", 0),
      i,
      `Total codons = ${totalNuc}/3 = ${totalNuc / 3}; excluding 1 stop codon leaves ${aa} amino acids.`,
    );
  }
  if (kind === 2) {
    // DNA helix length: 10 bp per turn = 3.4 nm (34 Å) -> n*10 bp -> length in nm = n * 3.4
    const turns = 2 + k;
    const bp = 10 * turns;
    const lenNm = 3.4 * turns;
    return computedMcq(
      "Genetics and Evolution",
      `What is the length (in nm) of a B-DNA segment containing ${bp} base pairs (0.34 nm/bp)?`,
      lenNm,
      [lenNm * 2, lenNm / 2, bp * 3.4],
      fmt("nm", 1),
      i,
      `Length = ${bp} × 0.34 nm = ${lenNm.toFixed(1)} nm.`,
    );
  }
  if (kind === 3) {
    // Population growth N_t = N_0 + (B + I) - (D + E)
    const n0 = 100 + 20 * k;
    const b = 30, iIn = 10, d = 15, eOut = 5;
    const nt = n0 + (b + iIn) - (d + eOut); // n0 + 20
    return computedMcq(
      "Ecology and Environment",
      `A population of ${n0} has births=30, immigration=10, deaths=15, emigration=5. Final size:`,
      nt,
      [n0 - 20, n0 + 40, n0 + 10],
      fmt("", 0),
      i,
      `N_t = ${n0} + (30 + 10) − (15 + 5) = ${n0} + 20 = ${nt}.`,
    );
  }
  // Net Primary Productivity NPP = GPP - R
  const gpp = 800 + 200 * k;
  const resp = 300 + 50 * k;
  const npp = gpp - resp;
  return computedMcq(
    "Ecology and Environment",
    `An ecosystem has Gross Primary Productivity = ${gpp} kcal/m²/yr and respiration R = ${resp}. Find NPP.`,
    npp,
    [gpp + resp, npp / 2, resp],
    fmt("kcal/m²/yr", 0),
    i,
    `NPP = GPP − R = ${gpp} − ${resp} = ${npp} kcal/m²/yr.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 BIOLOGY — HARD (50 Qs)
// ============================================================================
const c12HardList: McqDraft[] = [
  {
    chapter: "Reproduction",
    text: "In polyembryony (e.g. Citrus, Mango), extra embryos besides the zygotic embryo commonly develop from:",
    options: ["Antipodal cells only", "Diploid nucellus or integument cells (apomixis)", "Pollen tube nuclei", "Tapetum cells"],
    answer: "B",
    explanation: "Adventive polyembryony arises when sporophytic nucellar cells protrude into the embryo sac.",
  },
  {
    chapter: "Reproduction",
    text: "Which statement correctly traces oogenesis in human females?",
    options: ["Primary oocytes form only after puberty", "Primary oocytes arrest at diplotene before birth; meiosis II completes only upon sperm entry", "Second polar body forms before ovulation", "Oogonia divide throughout old age"],
    answer: "B",
    explanation: "Meiosis I arrests at prophase I in foetus; secondary oocyte arrests at metaphase II until fertilization.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In Morgan's Drosophila crosses, tight linkage between white-eye and yellow-body genes gave ~98.7% parental and only:",
    options: ["50% recombinants", "1.3% recombinants", "37.2% recombinants", "25% recombinants"],
    answer: "B",
    explanation: "Close physical proximity on the X chromosome yielded only 1.3% recombination (37.2% was white-miniature wing).",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Post-transcriptional modification in eukaryotic hnRNA that removes non-coding introns and joins exons is:",
    options: ["Capping", "Tailing", "Splicing (via spliceosome)", "Translation"],
    answer: "C",
    explanation: "Spliceosomes excise introns and ligate exons; 5' m⁷G capping and 3' poly-A tailing also occur.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Which phenomenon explains why the genetic code is 'degenerate'?",
    options: ["One codon specifies multiple amino acids", "Most amino acids are coded by more than one codon (wobble)", "Code differs completely across all species", "Stop codons code for leucine"],
    answer: "B",
    explanation: "61 sense codons code for 20 amino acids, so most amino acids have multiple synonymous codons.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Sickle-cell anaemia arises from a single point mutation in β-globin gene changing codon GAG to:",
    options: ["UAA (stop)", "GUG (Val replacing Glu at 6th position)", "AAG (Lys)", "GCG (Ala)"],
    answer: "B",
    explanation: "A→U substitution in mRNA converts Glu (GAG) to Val (GUG) at position 6 of β-globin.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Industrial melanism in peppered moths (Biston betularia) in England is a classic example of:",
    options: ["Artificial selection", "Directional natural selection", "Genetic drift in small islands", "Stabilizing selection"],
    answer: "B",
    explanation: "Soot-darkened bark favoured dark melanic moths over light forms (directional selection).",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In a DNA strand, if the coding (sense) strand sequence is 5'-ATGCAT-3', the transcribed mRNA sequence is:",
    options: ["5'-UACGUA-3'", "5'-AUGCAU-3'", "3'-AUGCAU-5'", "5'-TACGTA-3'"],
    answer: "B",
    explanation: "mRNA matches the coding (non-template) strand in 5'→3' polarity with U replacing T.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "In MOET (Multiple Ovulation Embryo Transfer) in cattle, superovulation is induced by administering:",
    options: ["Testosterone", "FSH-like hormone", "Adrenaline", "Thyroxine"],
    answer: "B",
    explanation: "FSH-like hormone causes maturation of 6–8 eggs per cycle instead of 1.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Active immunity differs from passive immunity because active immunity:",
    options: ["Injects preformed antibodies directly", "Is slow-onset, stimulates host memory cells, and is long-lasting", "Provides instant temporary relief in snakebite", "Never uses antigens"],
    answer: "B",
    explanation: "Active immunity exposes the host to antigen, generating memory B/T cells for durable protection.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Which oncogenic transformation property is LOST by cancer cells compared to normal cells?",
    options: ["Rapid mitosis", "Contact inhibition", "Angiogenesis", "Metastasis"],
    answer: "B",
    explanation: "Normal cells stop dividing upon touching neighbours (contact inhibition); cancer cells lose it.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "In blue-white colony screening using lacZ (β-galactosidase) on X-gal medium, recombinant colonies appear:",
    options: ["Blue because lacZ is active", "White due to insertional inactivation of α-galactosidase (lacZ)", "Green under UV only", "Red"],
    answer: "B",
    explanation: "Foreign DNA inserted into lacZ disrupts β-galactosidase, preventing cleavage of X-gal into blue dye.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "Why is chilled ethanol added in the final step of DNA isolation from cells?",
    options: ["To digest histones", "To precipitate purified DNA out of aqueous solution", "To amplify DNA fragments", "To stain DNA red"],
    answer: "B",
    explanation: "DNA is insoluble in cold ethanol, precipitating out as fine white threads that can be spooled.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "Which plasmid of Agrobacterium tumefaciens is disarmed and used as a cloning vector for dicot plants?",
    options: ["pBR322", "Ti (Tumour-inducing) plasmid", "F-plasmid", "pUC19"],
    answer: "B",
    explanation: "T-DNA of Ti plasmid naturally integrates into plant genomes once oncogenes are removed.",
  },
  {
    chapter: "Ecology and Environment",
    text: "In a marine aquatic ecosystem, the pyramid of biomass is typically:",
    options: ["Always upright", "Inverted (fish biomass exceeds standing phytoplankton biomass)", "Spindle-shaped", "Zero"],
    answer: "B",
    explanation: "Rapidly reproducing phytoplankton support a larger standing crop of longer-lived zooplankton/fishes.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Paul Ehrlich's 'Rivet Popper Hypothesis' illustrates the ecological importance of:",
    options: ["Ozone depletion", "Keystone species and species richness for ecosystem stability", "Eutrophication", "Biomagnification of DDT"],
    answer: "B",
    explanation: "Losing critical 'wing rivets' (keystone species) compromises ecosystem integrity far faster than random loss.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Why does DDT concentration increase steeply at top trophic levels (fish-eating birds)?",
    options: ["DDT is rapidly excreted in urine", "DDT is fat-soluble and neither metabolized nor excreted (biomagnification)", "Birds synthesize DDT", "Phytoplankton destroy DDT"],
    answer: "B",
    explanation: "Persistent lipophilic toxins accumulate in tissues and magnify across each trophic step.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Which ex-situ conservation technique preserves viable gametes and embryos for long periods at −196 °C?",
    options: ["Sacred groves", "Cryopreservation in liquid nitrogen", "Biosphere reserve", "National sanctuary"],
    answer: "B",
    explanation: "Liquid nitrogen (−196 °C) halts metabolic decay in stored pollen, seeds, and gametes.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In Griffith's transformation experiment with Streptococcus pneumoniae, heat-killed S + live R strain:",
    options: ["Left mice healthy", "Killed mice because live R transformed into virulent encapsulated S", "Killed R bacteria", "Proved proteins are genetic material"],
    answer: "B",
    explanation: "A 'transforming principle' (later shown by Avery-MacLeod-McCarty to be DNA) transformed R into S.",
  },
  {
    chapter: "Reproduction",
    text: "Which hormone is assayed in commercial home pregnancy test kits using urine?",
    options: ["Progesterone", "Human Chorionic Gonadotropin (hCG)", "LH", "FSH"],
    answer: "B",
    explanation: "Syncytiotrophoblast secretes hCG soon after implantation to maintain the corpus luteum.",
  },
  {
    chapter: "Biology and Human Welfare",
    text: "Which bacterium is used commercially as a 'clot buster' source of streptokinase in myocardial infarction?",
    options: ["Lactobacillus", "Streptococcus", "Acetobacter aceti", "Clostridium butylicum"],
    answer: "B",
    explanation: "Genetically modified Streptococcus produces streptokinase to dissolve fibrin blood clots.",
  },
  {
    chapter: "Biotechnology and Its Applications",
    text: "In a stirred-tank bioreactor, the sparger and agitator primarily serve to:",
    options: ["Filter out DNA", "Ensure uniform mixing and continuous oxygen availability", "Lower temperature to −20 °C", "Destroy host cells"],
    answer: "B",
    explanation: "Agitation and sterile air sparging maintain homogeneous nutrients, pH, and dissolved O₂.",
  },
  {
    chapter: "Genetics and Evolution",
    text: "Which type of natural selection favours intermediate phenotypes and narrows population variance (e.g. human birth weight)?",
    options: ["Directional selection", "Stabilizing selection", "Disruptive selection", "Founder effect"],
    answer: "B",
    explanation: "Stabilizing selection eliminates both extremes, sharpening the mean peak.",
  },
  {
    chapter: "Ecology and Environment",
    text: "Which region on Earth holds the highest biodiversity (e.g. Amazon rainforest) due to stable solar energy and evolutionary time?",
    options: ["Tundra biome", "Tropical latitudes (near equator)", "Temperate deserts", "Boreal taiga"],
    answer: "B",
    explanation: "Latitudinal diversity gradient peaks in the tropics (23.5° N to 23.5° S).",
  },
  {
    chapter: "Genetics and Evolution",
    text: "In a human DNA fingerprinting (VNTR) profile, polymorphism arises mainly due to:",
    options: ["Mutations in rRNA genes only", "Variations in tandemly repeated satellite DNA copy numbers", "Different histone proteins", "Mitochondrial ATP levels"],
    answer: "B",
    explanation: "Variable Number Tandem Repeats (minisatellites) vary cleanly in repeat count across individuals.",
  },
];

const c12HardComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5); // 0..4
  if (kind === 0) {
    // Hardy-Weinberg heterozygote frequency 2pq: given q = 0.1*(k+1) => p = 1 - q => 2pq
    const q = [0.1, 0.2, 0.3, 0.4, 0.5][k];
    const p = 1 - q;
    const het = 2 * p * q;
    return computedMcq(
      "Genetics and Evolution",
      `In a Hardy–Weinberg population with recessive allele frequency q = ${q.toFixed(1)}, find carrier frequency 2pq.`,
      het,
      [p * p, q * q, p * q],
      fmt("", 2),
      i,
      `p = 1 − ${q.toFixed(1)} = ${p.toFixed(1)} ⇒ heterozygote frequency 2pq = 2(${p.toFixed(1)})(${q.toFixed(1)}) = ${het.toFixed(2)}.`,
    );
  }
  if (kind === 1) {
    // Recombination frequency % = (recombinants / total) * 100 -> map distance in cM
    const recomb = 15 + 5 * k;
    const total = 500;
    const cm = (recomb / total) * 100;
    return computedMcq(
      "Genetics and Evolution",
      `In a test cross of 500 progeny, ${recomb} are recombinants. Map distance between the two genes is:`,
      cm,
      [recomb, cm * 2, 100 - cm],
      fmt("cM", 1),
      i,
      `1% recombination = 1 cM ⇒ (${recomb}/500) × 100 = ${cm.toFixed(1)} cM.`,
    );
  }
  if (kind === 2) {
    // Semiconservative DNA replication (Meselson-Stahl): start with 1 N15-N15 molecule, after g generations in N14: always 2 hybrid (N15-N14), remaining (2^g - 2) light (N14-N14)!
    // Ask number of LIGHT (14N-14N) dsDNA molecules after g = 2..6 generations!
    const g = 2 + k; // 2..6
    const light = 2 ** g - 2;
    return computedMcq(
      "Genetics and Evolution",
      `One ¹⁵N–¹⁵N DNA molecule replicates ${g} times in ¹⁴N medium. How many purely light (¹⁴N–¹⁴N) dsDNA molecules form?`,
      light,
      [2 ** g, 2, light / 2],
      fmt("", 0),
      i,
      `Total = 2^${g} = ${2 ** g} molecules; 2 remain hybrid (¹⁵N–¹⁴N), leaving ${light} purely ¹⁴N–¹⁴N.`,
    );
  }
  if (kind === 3) {
    // Exponential population growth dN/dt = rN -> with N = 100*(k+1), r = 0.05 -> dN/dt
    const n = 100 * (k + 1);
    const rate = 0.05 * n;
    return computedMcq(
      "Ecology and Environment",
      `A population of ${n} individuals grows exponentially with intrinsic rate r = 0.05/yr. Find dN/dt.`,
      rate,
      [n / 0.05, rate * 2, n - 5],
      fmt("/yr", 1),
      i,
      `dN/dt = rN = 0.05 × ${n} = ${rate.toFixed(1)} individuals/year.`,
    );
  }
  // Angiosperm seeds: 100*(k+1) seeds require 100*(k+1) pollen + 100*(k+1) megaspores = n/4 + n = 1.25 n meiotic divisions!
  const seeds = 40 * (k + 1); // 40, 80, 120, 160, 200 -> 40/4 + 40 = 50, 100, 150, 200, 250 meioses!
  const meioses = seeds / 4 + seeds;
  return computedMcq(
    "Reproduction",
    `How many total meiotic divisions (male + female) are needed to produce ${seeds} angiosperm seeds?`,
    meioses,
    [seeds, 2 * seeds, seeds / 4],
    fmt("", 0),
    i,
    `${seeds} pollen need ${seeds}/4 = ${seeds / 4} meioses; ${seeds} eggs need ${seeds} meioses ⇒ total = ${meioses}.`,
  );
});

export const neetBiologyBank: QuestionBankItem[] = [
  ...buildMcqGroup("neet-bio-11-basic", "NEET_UG", "CLASS_11", "Biology", "BASIC", [
    ...c11BasicList,
    ...c11BasicComputed,
  ]),
  ...buildMcqGroup("neet-bio-11-mod", "NEET_UG", "CLASS_11", "Biology", "MODERATE", [
    ...c11ModerateList,
    ...c11ModerateComputed,
  ]),
  ...buildMcqGroup("neet-bio-11-hard", "NEET_UG", "CLASS_11", "Biology", "HARD", [
    ...c11HardList,
    ...c11HardComputed,
  ]),
  ...buildMcqGroup("neet-bio-12-basic", "NEET_UG", "CLASS_12", "Biology", "BASIC", [
    ...c12BasicList,
    ...c12BasicComputed,
  ]),
  ...buildMcqGroup("neet-bio-12-mod", "NEET_UG", "CLASS_12", "Biology", "MODERATE", [
    ...c12ModerateList,
    ...c12ModerateComputed,
  ]),
  ...buildMcqGroup("neet-bio-12-hard", "NEET_UG", "CLASS_12", "Biology", "HARD", [
    ...c12HardList,
    ...c12HardComputed,
  ]),
];
