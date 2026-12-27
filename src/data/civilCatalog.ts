import type {
  CivilDiscipline,
  EngineeringBrief,
  IsCodeDirectoryEntry,
  PhotoPlateAsset,
  PhotoPlateId,
} from '../types/civil';

export const DISCIPLINES: Array<'All Disciplines' | CivilDiscipline> = [
  'All Disciplines',
  'RCC & Structural',
  'Concrete Technology',
  'Geotechnical & Foundation',
  'Steel & Bridges',
  'Highway & Surveying',
  'Hydraulics & Environmental',
];

export const PHOTO_PLATE_ASSETS: Record<PhotoPlateId, PhotoPlateAsset> = {
  rcc_rebar: {
    id: 'rcc_rebar',
    title: 'RCC Beam-Column Joint & Confining Stirrups',
    discipline: 'RCC & Structural',
    src: '/src/assets/images/civil_rcc_rebar_1798371436548.jpg',
    caption:
      'Deformed TMT longitudinal bars, closely spaced special confining ties with 135-degree seismic hooks, and beam-column joint anchorage inside formwork.',
    primaryCodes: ['IS 456:2000', 'IS 13920:2016', 'IS 1786:2008'],
    sampleQuestion:
      'Explain ductile detailing of RCC beam-column joints and special confining reinforcement as per IS 13920:2016.',
  },
  concrete_slump: {
    id: 'concrete_slump',
    title: 'Abrams Slump Cone Workability Test & Cube Moulds',
    discipline: 'Concrete Technology',
    src: '/src/assets/images/civil_concrete_slump_1798371437131.jpg',
    caption:
      'Fresh concrete workability assessment using 300 mm Abrams frustum slump cone, 16 mm tamping rod, steel graduated scale, and 150 mm compression cube moulds.',
    primaryCodes: ['IS 1199 (Part 2):2018', 'IS 456:2000', 'IS 516:2021'],
    sampleQuestion:
      'Explain the concrete slump cone test procedure, slump value ranges for different structural works, and acceptance criteria per IS 1199 and IS 456.',
  },
  pile_foundation: {
    id: 'pile_foundation',
    title: 'Deep Excavation, Pile Caps & Raft Reinforcement Mat',
    discipline: 'Geotechnical & Foundation',
    src: '/src/assets/images/civil_pile_foundation_1798371439685.jpg',
    caption:
      'Shored excavation pit showing cut-off concrete pile heads with starter dowels, bottom steel raft reinforcement mesh over PCC leveling course, and piling rigs.',
    primaryCodes: ['IS 2911 (Part 1)', 'IS 1904:1986', 'IS 6403:1981'],
    sampleQuestion:
      'What are the design criteria, minimum spacing, and pile cap embedment rules for bored cast-in-situ concrete piles per IS 2911?',
  },
  steel_truss: {
    id: 'steel_truss',
    title: 'Structural Steel Truss Bolted Gusset Connection',
    discipline: 'Steel & Bridges',
    src: '/src/assets/images/civil_steel_truss_1798371438465.jpg',
    caption:
      'Multi-row high-strength bolted gusset plate transferring axial forces between diagonal chords, vertical post, and rolled I-section floor girders.',
    primaryCodes: ['IS 800:2007', 'IS 875 (Part 3):2015', 'IRC:24'],
    sampleQuestion:
      'Explain bearing-type vs friction-grip bolted connections, pitch, gauge, and edge distance requirements as per IS 800:2007.',
  },
  highway_pavement: {
    id: 'highway_pavement',
    title: 'Flexible Highway Pavement Layers & Total Station Survey',
    discipline: 'Highway & Surveying',
    src: '/src/assets/images/civil_highway_pavement_1798371439715.jpg',
    caption:
      'Compacted Granular Sub-Base (GSB), freshly laid Dense Bituminous Macadam (DBM) surface under vibratory compaction, and electronic Total Station alignment setup.',
    primaryCodes: ['IRC:37-2018', 'IS 2386', 'IS 73:2013'],
    sampleQuestion:
      'Draw and explain the cross-section of a flexible highway pavement layers (Subgrade, GSB, WMM, DBM, BC) and design criteria per IRC:37-2018.',
  },
  hydraulic_water: {
    id: 'hydraulic_water',
    title: 'RCC Water Clarifier Basin & Sharp-Crested Weir Channel',
    discipline: 'Hydraulics & Environmental',
    src: '/src/assets/images/civil_hydraulic_water_1798371440268.jpg',
    caption:
      'Circular reinforced concrete sedimentation clarifier tank and rectangular concrete hydraulic conveyance channel discharging over a V-notch flow measuring weir.',
    primaryCodes: ['IS 3370 (Parts 1-4)', 'IS 10500:2012', 'IS 9108'],
    sampleQuestion:
      'Explain crack-width control, minimum concrete grade, and joint detailing for RCC liquid-retaining tanks as per IS 3370:2021.',
  },
  rcc_slab_mesh: {
    id: 'rcc_slab_mesh',
    title: 'Two-Way RCC Slab Rebar Mesh, Chairs & Cover Blocks',
    discipline: 'RCC & Structural',
    src: '/src/assets/images/civil_rcc_slab_mesh_1798381786587.jpg',
    caption:
      'Top and bottom TMT slab reinforcement mesh with bent-up cranked bars over supports, steel spacer chairs, concrete cover blocks, and plywood shuttering.',
    primaryCodes: ['IS 456:2000', 'IS 2502:1963', 'IS 1786:2008'],
    sampleQuestion:
      'Explain the difference between one-way and two-way RCC slabs, cranked bar detailing, and minimum cover per IS 456:2000.',
  },
  brick_masonry: {
    id: 'brick_masonry',
    title: 'English Bond Brickwork Masonry, Plumb Bob & Lintel',
    discipline: 'RCC & Structural',
    src: '/src/assets/images/civil_brick_masonry_1798381789293.jpg',
    caption:
      'First-class clay brick masonry wall laid in English bond with uniform 10 mm cement-sand mortar joints, plumb-bob verticality check, and cast RCC lintel band.',
    primaryCodes: ['IS 2212:1991', 'IS 1077:1992', 'IS 1200 (Part 3)'],
    sampleQuestion:
      'Explain English bond vs Flemish bond brickwork, brick classes, mortar ratios, and IS 1200 opening deduction rules.',
  },
  concrete_pour: {
    id: 'concrete_pour',
    title: 'Ready-Mix Concrete Pour, Needle Vibrator & Curing',
    discipline: 'Concrete Technology',
    src: '/src/assets/images/civil_concrete_pour_1798381787104.jpg',
    caption:
      'RMC boom pump placing fresh structural concrete into slab formwork while a site technician compacts with a 40 mm immersion needle vibrator to prevent honeycombing.',
    primaryCodes: ['IS 456:2000', 'IS 4926:2003', 'IS 10262:2019'],
    sampleQuestion:
      'What are the causes and prevention of concrete bleeding, segregation, honeycombing, and minimum curing periods per IS 456:2000?',
  },
  retaining_wall: {
    id: 'retaining_wall',
    title: 'RCC Cantilever Retaining Wall, Weep Holes & Backfill',
    discipline: 'Geotechnical & Foundation',
    src: '/src/assets/images/civil_retaining_wall_1798381786684.jpg',
    caption:
      'Reinforced concrete cantilever retaining wall stem showing PVC weep holes, granular filter drainage blanket behind the heel, and compacted earth backfill.',
    primaryCodes: ['IS 14458 (Part 2)', 'IS 456:2000', 'IS 1904:1986'],
    sampleQuestion:
      'Explain stability checks (overturning, sliding, bearing) and weep hole drainage design for an RCC cantilever retaining wall.',
  },
  soil_lab: {
    id: 'soil_lab',
    title: 'Geotechnical Lab — Proctor Compaction, CBR & Sieves',
    discipline: 'Geotechnical & Foundation',
    src: '/src/assets/images/civil_soil_lab_1798381788005.jpg',
    caption:
      'Soil mechanics testing bench with IS brass sieve shaker stack, Standard Proctor compaction mould and rammer, Casagrande liquid limit cup, and CBR loading press.',
    primaryCodes: ['IS 2720 (Parts 5, 7, 8, 16)', 'IS 1498:1970'],
    sampleQuestion:
      'Compare Standard Proctor vs Modified Proctor compaction tests and explain CBR and Atterberg limits as per IS 2720.',
  },
  psc_bridge: {
    id: 'psc_bridge',
    title: 'Prestressed Concrete (PSC) Box Girder Viaduct & Bearings',
    discipline: 'Steel & Bridges',
    src: '/src/assets/images/civil_psc_bridge_1798381788883.jpg',
    caption:
      'Elevated segmental prestressed concrete box-girder highway bridge resting on elastomeric bearings over reinforced concrete pier caps with post-tensioning ducts.',
    primaryCodes: ['IS 1343:2012', 'IRC:112-2020', 'IRC:6-2017'],
    sampleQuestion:
      'Explain pre-tensioning vs post-tensioning, prestress losses, and minimum concrete grade as per IS 1343:2012 and IRC:112.',
  },
};

export const QUICK_SAMPLE_QUESTIONS: Array<{
  discipline: CivilDiscipline;
  code: string;
  question: string;
}> = [
  {
    discipline: 'RCC & Structural',
    code: 'IS 456:2000',
    question:
      'Explain singly reinforced vs doubly reinforced RCC rectangular beam stress-strain block and limiting neutral axis depth (xu,max/d) as per IS 456:2000.',
  },
  {
    discipline: 'Concrete Technology',
    code: 'IS 10262:2019',
    question:
      'Outline step-by-step concrete mix proportioning for M30 grade concrete with 20 mm aggregate and moderate exposure as per IS 10262:2019 & IS 456:2000.',
  },
  {
    discipline: 'Geotechnical & Foundation',
    code: 'IS 6403:1981',
    question:
      'Explain Terzaghi and IS 6403:1981 bearing capacity equations for shallow isolated footings, including water table correction factors.',
  },
  {
    discipline: 'Steel & Bridges',
    code: 'IS 800:2007',
    question:
      'Explain plastic, compact, semi-compact, and slender cross-section classifications and shear buckling checks for steel I-beams per IS 800:2007.',
  },
  {
    discipline: 'Highway & Surveying',
    code: 'IRC:37-2018',
    question:
      'Explain camber, superelevation formula, and extra widening on horizontal highway curves as per IRC:73 and IRC:38.',
  },
  {
    discipline: 'Hydraulics & Environmental',
    code: 'IS 10500:2012',
    question:
      'Explain drinking water quality parameters (pH, TDS, hardness, turbidity, residual chlorine) with acceptable and permissible limits per IS 10500:2012.',
  },
];

export const IS_CODE_DIRECTORY: IsCodeDirectoryEntry[] = [
  {
    code: 'IS 456',
    year: '2000',
    title: 'Plain and Reinforced Concrete — Code of Practice',
    discipline: 'RCC & Structural',
    scope:
      'Master code for concrete grades, durability, nominal cover, limit state design of beams, slabs, columns, footings, and shear/bond detailing.',
    sampleQuestion:
      'What are the nominal cover requirements for different exposure conditions and fire resistance as per IS 456:2000 Table 16 & 16A?',
  },
  {
    code: 'IS 1893 (Part 1)',
    year: '2016',
    title: 'Criteria for Earthquake Resistant Design of Structures',
    discipline: 'RCC & Structural',
    scope:
      'Seismic zones (II–V), zone factors (Z), importance factors (I), response reduction factors (R), design horizontal seismic coefficient, and base shear distribution.',
    sampleQuestion:
      'Explain seismic zones of India, design base shear calculation (VB = Ah × W), and soft-storey irregularity limits per IS 1893 (Part 1):2016.',
  },
  {
    code: 'IS 13920',
    year: '2016',
    title: 'Ductile Design and Detailing of Reinforced Concrete Structures Subjected to Seismic Forces',
    discipline: 'RCC & Structural',
    scope:
      'Strong-column weak-beam criterion (1.4 ratio), 135-degree seismic hooks, special confining reinforcement in columns, lap splice zones, and shear wall boundary elements.',
    sampleQuestion:
      'Explain the strong-column weak-beam check and ductile beam-column joint detailing as per IS 13920:2016.',
  },
  {
    code: 'IS 875 (Parts 1–5)',
    year: '1987 / 2015',
    title: 'Code of Practice for Design Loads (Dead, Imposed, Wind, Snow, Special)',
    discipline: 'RCC & Structural',
    scope:
      'Unit weights of building materials (Part 1), occupancy live loads (Part 2), basic wind speed and design wind pressure pz (Part 3:2015), snow loads (Part 4), and load combinations (Part 5).',
    sampleQuestion:
      'How is design wind speed (Vz) and design wind pressure (pz) calculated for buildings as per IS 875 (Part 3):2015?',
  },
  {
    code: 'IS 1786',
    year: '2008',
    title: 'High Strength Deformed Steel Bars and Wires for Concrete Reinforcement',
    discipline: 'RCC & Structural',
    scope:
      'Mechanical properties, elongation, chemical limits, and rib geometry for Fe 415, Fe 500, Fe 500D, Fe 550D, and Fe 600 TMT reinforcement bars.',
    sampleQuestion:
      'Compare Fe 500 vs Fe 500D vs Fe 550D TMT steel bars in terms of yield strength, elongation, and seismic suitability per IS 1786:2008.',
  },
  {
    code: 'IS 10262',
    year: '2019',
    title: 'Concrete Mix Proportioning — Guidelines',
    discipline: 'Concrete Technology',
    scope:
      'Target mean strength, water-cement ratio selection, entrapped air, coarse & fine aggregate volume estimation, mineral admixtures (fly ash/GGBS), and trial mixes.',
    sampleQuestion:
      'Explain the target mean compressive strength equation and water content adjustment for superplasticizers in IS 10262:2019.',
  },
  {
    code: 'IS 383',
    year: '2016',
    title: 'Coarse and Fine Aggregate for Concrete — Specification',
    discipline: 'Concrete Technology',
    scope:
      'Grading zones I–IV for fine aggregate, nominal single/graded coarse aggregate sizes, deleterious materials, flakiness/elongation, and manufactured sand (M-Sand) limits.',
    sampleQuestion:
      'Explain fine aggregate grading Zones I to IV and permissible silt/crushing value limits per IS 383:2016.',
  },
  {
    code: 'IS 1199 (Parts 1–7)',
    year: '2018',
    title: 'Fresh Concrete — Methods of Sampling, Testing and Analysis',
    discipline: 'Concrete Technology',
    scope:
      'Sampling procedures, slump cone test, compacting factor test, Vee-Bee consistometer, flow table test, air content, and fresh unit weight.',
    sampleQuestion:
      'Compare Slump Cone Test, Compacting Factor Test, and Vee-Bee Consistometer Test with workability ranges per IS 1199:2018.',
  },
  {
    code: 'IS 516 (Parts 1–5)',
    year: '2021',
    title: 'Hardened Concrete — Methods of Test',
    discipline: 'Concrete Technology',
    scope:
      'Cube & cylinder compressive strength testing, flexural strength (modulus of rupture), split tensile test, rebound hammer (NDT), and ultrasonic pulse velocity (UPV).',
    sampleQuestion:
      'Explain Ultrasonic Pulse Velocity (UPV) concrete quality grading and Rebound Hammer testing procedure per IS 516 (Part 5):2018.',
  },
  {
    code: 'IS 269',
    year: '2015',
    title: 'Ordinary Portland Cement (OPC 33, 43, 53 Grade) — Specification',
    discipline: 'Concrete Technology',
    scope:
      'Fineness (Blaine), initial & final setting times (Vicat), Le-Chatelier soundness, heat of hydration, and 3/7/28-day compressive strengths of OPC.',
    sampleQuestion:
      'Compare physical and chemical requirements of OPC 43 Grade vs OPC 53 Grade cement as per IS 269:2015.',
  },
  {
    code: 'IS 6403',
    year: '1981',
    title: 'Code of Practice for Determination of Bearing Capacity of Shallow Foundations',
    discipline: 'Geotechnical & Foundation',
    scope:
      'General and local shear failure bearing capacity factors (Nc, Nq, Nγ), shape/depth/inclination factors, water table reduction, and SPT N-value correlation.',
    sampleQuestion:
      'Explain general shear vs local shear failure and how IS 6403:1981 modifies c and φ for loose soils.',
  },
  {
    code: 'IS 2911 (Parts 1–4)',
    year: '2010 / 2013',
    title: 'Design and Construction of Pile Foundations — Code of Practice',
    discipline: 'Geotechnical & Foundation',
    scope:
      'Driven cast-in-situ, bored cast-in-situ, precast piles, under-reamed piles, group efficiency, negative skin friction, and initial/routine vertical load tests (Part 4).',
    sampleQuestion:
      'Explain initial and routine pile load testing procedures and safe load determination criteria per IS 2911 (Part 4):2013.',
  },
  {
    code: 'IS 1904',
    year: '1986',
    title: 'Code of Practice for Design and Construction of Foundations in Soils: General Requirements',
    discipline: 'Geotechnical & Foundation',
    scope:
      'Minimum depth of foundation (Rankine formula), permissible total and differential settlements, frost depth, and foundations on sloping ground or expansive black cotton soil.',
    sampleQuestion:
      'What are the permissible total and differential settlement limits for isolated and raft foundations on clay vs sand per IS 1904:1986?',
  },
  {
    code: 'IS 2720 (Parts 1–41)',
    year: '1980–1987',
    title: 'Methods of Test for Soils',
    discipline: 'Geotechnical & Foundation',
    scope:
      'Atterberg limits (Part 5), Standard & Heavy Proctor compaction (Parts 7–8), direct shear (Part 13), triaxial shear (Part 11), consolidation (Part 15), and CBR (Part 16).',
    sampleQuestion:
      'Explain Standard Proctor (Light Compaction) vs Modified Proctor (Heavy Compaction) test parameters per IS 2720 Parts 7 and 8.',
  },
  {
    code: 'IS 800',
    year: '2007',
    title: 'General Construction in Steel — Code of Practice',
    discipline: 'Steel & Bridges',
    scope:
      'Limit state design of steel tension, compression, flexural members, plate girders, bolted & welded connections, slenderness limits, and deflection criteria.',
    sampleQuestion:
      'What are the maximum effective slenderness ratio (KL/r) limits for steel compression and tension members per IS 800:2007 Table 3?',
  },
  {
    code: 'IS 808',
    year: '2021',
    title: 'Dimensions for Hot Rolled Steel Beam, Column, Channel and Angle Sections',
    discipline: 'Steel & Bridges',
    scope:
      'Standard Indian rolled steel section profiles: ISMB, ISLB, ISWB, ISHB, ISMC, ISA equal/unequal angles, sectional weights, and moments of inertia.',
    sampleQuestion:
      'Explain the designation and structural applications of ISMB, ISWB, ISHB, and ISMC rolled steel sections per IS 808.',
  },
  {
    code: 'IRC:6',
    year: '2017',
    title: 'Standard Specifications and Code of Practice for Road Bridges — Loads and Load Combinations',
    discipline: 'Steel & Bridges',
    scope:
      'IRC Class 70R, Class AA (tracked & wheeled), Class A, Class B live loads, impact factor, braking force, centrifugal force, and seismic bridge load combinations.',
    sampleQuestion:
      'Compare IRC Class AA Tracked, Class 70R, and Class A highway bridge live loading and impact factor formulas per IRC:6-2017.',
  },
  {
    code: 'IRC:37',
    year: '2018',
    title: 'Guidelines for the Design of Flexible Pavements',
    discipline: 'Highway & Surveying',
    scope:
      'Mechanistic-empirical design using subgrade CBR, resilient modulus (MR), cumulative standard axles (MSA), fatigue cracking & rutting strain models.',
    sampleQuestion:
      'Explain cumulative standard axle (CSA) calculation, Vehicle Damage Factor (VDF), and critical tensile/compressive strains in IRC:37-2018.',
  },
  {
    code: 'IS 2386 (Parts 1–8)',
    year: '1963',
    title: 'Methods of Test for Aggregates for Concrete and Highway Construction',
    discipline: 'Highway & Surveying',
    scope:
      'Flakiness & elongation index (Part 1), specific gravity & water absorption (Part 3), aggregate crushing value, impact value, and Los Angeles abrasion value (Part 4).',
    sampleQuestion:
      'Explain Aggregate Impact Value, Crushing Value, and Los Angeles Abrasion test limits for wearing vs non-wearing courses per IS 2386 Part 4.',
  },
  {
    code: 'IS 3370 (Parts 1–4)',
    year: '2021',
    title: 'Concrete Structures for Retaining Aqueous Liquids — Code of Practice',
    discipline: 'Hydraulics & Environmental',
    scope:
      'Minimum M30 concrete grade, limit state of serviceability crack width (0.2 mm), minimum steel percentage, water bars, and movement/contraction joints in overhead & underground tanks.',
    sampleQuestion:
      'What are the concrete grade, permissible crack width, and minimum reinforcement rules for RCC water tanks per IS 3370:2021?',
  },
  {
    code: 'IS 10500',
    year: '2012',
    title: 'Drinking Water — Specification',
    discipline: 'Hydraulics & Environmental',
    scope:
      'Acceptable limits and permissible limits in the absence of alternate source for organoleptic, chemical, toxic, and bacteriological drinking water parameters.',
    sampleQuestion:
      'List key physical and chemical drinking water standards (pH, turbidity, TDS, fluoride, nitrate, chloride) per IS 10500:2012.',
  },
  {
    code: 'IS 1200 (Parts 1–28)',
    year: '1992',
    title: 'Methods of Measurement of Building and Civil Engineering Works',
    discipline: 'RCC & Structural',
    scope:
      'Standard quantity surveying and billing measurement rules for earthwork, concrete, brickwork, plastering, steelwork, openings deductions, and bar bending schedules.',
    sampleQuestion:
      'Explain deduction rules for openings in brickwork masonry and plastering measurements as per IS 1200 Part 3 and Part 12.',
  },
  {
    code: 'IS 2502',
    year: '1963',
    title: 'Code of Practice for Bending and Fixing of Bars for Concrete Reinforcement',
    discipline: 'RCC & Structural',
    scope:
      'Standard bar bending schedule (BBS) shapes, bend deductions (45°, 90°, 135°, 180°), hook allowances, stirrup cutting length, and tolerance limits.',
    sampleQuestion:
      'How do you calculate Bar Bending Schedule (BBS) cutting length, bend deductions, and unit weight of steel (D²/162) per IS 2502?',
  },
  {
    code: 'IS 1343',
    year: '2012',
    title: 'Prestressed Concrete — Code of Practice',
    discipline: 'Steel & Bridges',
    scope:
      'Pre-tensioned and post-tensioned concrete members, minimum concrete grades (M30/M40), immediate & time-dependent prestress losses, and anchorage zone detailing.',
    sampleQuestion:
      'What are the immediate and time-dependent losses of prestress and minimum concrete grades per IS 1343:2012?',
  },
  {
    code: 'IRC:73',
    year: '1980',
    title: 'Geometric Design Standards for Rural (Non-Urban) Highways',
    discipline: 'Highway & Surveying',
    scope:
      'Highway camber/cross-slope values by pavement type, sight distances (SSD/OSD), design speed, horizontal curve radii, and gradient limits.',
    sampleQuestion:
      'What is camber in highway engineering, its recommended values for different road surfaces, and superelevation limits per IRC:73?',
  },
  {
    code: 'IRC:38',
    year: '1988',
    title: 'Guidelines for Design of Horizontal Curves for Highways and Design Tables',
    discipline: 'Highway & Surveying',
    scope:
      'Superelevation (e + f = V²/127R), transition curve length (spiral), extra mechanical & psychological widening, and setback distance.',
    sampleQuestion:
      'Explain superelevation formula, equilibrium vs maximum superelevation (7% / 10%), and extra widening on curves per IRC:38.',
  },
  {
    code: 'IRC:112',
    year: '2020',
    title: 'Code of Practice for Concrete Road Bridges',
    discipline: 'Steel & Bridges',
    scope:
      'Limit state design of reinforced and prestressed concrete highway bridges, box girders, piers, crack width checks, and durability cover.',
    sampleQuestion:
      'What are the key limit state design and durability cover provisions for concrete road bridges under IRC:112-2020?',
  },
  {
    code: 'IS 73',
    year: '2013',
    title: 'Paving Bitumen — Specification (VG-10, VG-20, VG-30, VG-40)',
    discipline: 'Highway & Surveying',
    scope:
      'Viscosity-graded paving bitumen specifications, absolute & kinematic viscosity, penetration, softening point (Ring & Ball), ductility, and flash point.',
    sampleQuestion:
      'Compare VG-10, VG-30, and VG-40 paving bitumen grades and key laboratory tests (penetration, softening point, ductility) per IS 73:2013.',
  },
  {
    code: 'IS 14458 (Part 2)',
    year: '1997',
    title: 'Guidelines for Retaining Wall for Hill Area — Design of Retaining/Breast Walls',
    discipline: 'Geotechnical & Foundation',
    scope:
      'Active earth pressure (Rankine/Coulomb), factor of safety against overturning (≥ 2.0) and sliding (≥ 1.5), middle-third eccentricity rule, and weep holes.',
    sampleQuestion:
      'What are the stability factors of safety and weep hole spacing requirements for RCC cantilever retaining walls per IS 14458?',
  },
  {
    code: 'IS 1905',
    year: '1987',
    title: 'Code of Practice for Structural Use of Unreinforced Masonry',
    discipline: 'RCC & Structural',
    scope:
      'Permissible compressive stress in brick/stone masonry, slenderness ratio limits (≤ 27), mortar grades (H1, M1, L1), and lateral support.',
    sampleQuestion:
      'Explain slenderness ratio limits, basic compressive stress, and mortar grades for load-bearing brick masonry per IS 1905:1987.',
  },
  {
    code: 'IS 2212',
    year: '1991',
    title: 'Code of Practice for Brickwork',
    discipline: 'RCC & Structural',
    scope:
      'Brick soaking, frog positioning upward, English & Flemish bond laying, 10 mm mortar joint thickness, maximum 1.0–1.5 m lift per day, and curing.',
    sampleQuestion:
      'Explain English bond vs Flemish bond brickwork, joint thickness, daily lift height limit, and curing per IS 2212:1991.',
  },
  {
    code: 'IS 1077',
    year: '1992',
    title: 'Common Burnt Clay Building Bricks — Specification',
    discipline: 'Concrete Technology',
    scope:
      'Standard modular brick size (190 × 90 × 90 mm), nominal size (200 × 100 × 100 mm), compressive strength classes (3.5 to 35 MPa), water absorption (≤ 20%), and efflorescence.',
    sampleQuestion:
      'What are the standard brick dimensions, compressive strength classes, and maximum water absorption limits per IS 1077:1992?',
  },
  {
    code: 'IS 4926',
    year: '2003',
    title: 'Ready-Mixed Concrete — Code of Practice',
    discipline: 'Concrete Technology',
    scope:
      'RMC batching tolerances, transit mixer agitation time limits, slump retention checks at site discharge, and sampling frequency.',
    sampleQuestion:
      'What are the batching tolerances, maximum discharge time, and site slump acceptance criteria for Ready-Mixed Concrete per IS 4926:2003?',
  },
  {
    code: 'IS 16700',
    year: '2023',
    title: 'Criteria for Structural Safety of Tall Concrete Buildings',
    discipline: 'RCC & Structural',
    scope:
      'High-rise buildings (> 50 m), lateral drift limits, wind-induced acceleration, P-Delta effects, minimum concrete grade M30, and shear wall systems.',
    sampleQuestion:
      'What are the lateral drift limits, wind acceleration checks, and structural system rules for tall concrete buildings per IS 16700?',
  },
  {
    code: 'IS 4082',
    year: '1996',
    title: 'Stacking and Storage of Construction Materials and Components at Site',
    discipline: 'Concrete Technology',
    scope:
      'Safe site stacking heights for cement bags (max 10 bags high, 300 mm from wall, raised dunnage), reinforcement bars, aggregates, bricks, and timber.',
    sampleQuestion:
      'What are the site storage and stacking rules for cement bags, TMT steel bars, and bricks as per IS 4082:1996?',
  },
];

export const DEFAULT_QUESTION =
  'What are the minimum & maximum longitudinal reinforcement and lateral tie detailing rules for RCC columns as per IS 456:2000 & IS 13920:2016?';

export const DEFAULT_SHOWCASE_BRIEF: EngineeringBrief = {
  title: 'RCC Column Longitudinal Reinforcement & Lateral Tie Detailing',
  discipline: 'RCC & Structural',
  summary:
    'Under IS 456:2000 (Clause 26.5.3), longitudinal reinforcement in an RCC column must lie between 0.8% and 6% of the gross cross-sectional area (practically capped at 4% where bars are lapped to avoid congestion). Lateral ties prevent buckling of longitudinal bars and confine the core concrete, with stricter 135-degree seismic hooks and closer spacing mandated in plastic hinge zones by IS 13920:2016.',
  isCodes: [
    {
      code: 'IS 456:2000',
      title: 'Plain and Reinforced Concrete — Code of Practice',
      clauses: 'Cl. 26.5.3.1, Cl. 26.5.3.2, Table 16',
      keyProvision:
        'Mandates 0.8% min to 6% max longitudinal steel, min 12 mm bar dia, min 4 bars (rectangular) or 6 bars (circular), 40 mm nominal cover, and pitch limits for lateral ties.',
    },
    {
      code: 'IS 13920:2016',
      title: 'Ductile Design and Detailing of RC Structures Subjected to Seismic Forces',
      clauses: 'Cl. 7.1, Cl. 7.4, Cl. 7.6',
      keyProvision:
        'Requires minimum column dimension ≥ 300 mm (or 20× beam bar dia), special confining links over length lo with spacing ≤ 100 mm, and 135° hooks with 6db (min 65 mm) extensions.',
    },
    {
      code: 'IS 1786:2008',
      title: 'High Strength Deformed Steel Bars for Concrete Reinforcement',
      clauses: 'Table 3 & Cl. 6',
      keyProvision:
        'Specifies ductile grades (Fe 415D, Fe 500D, Fe 550D) with enhanced minimum elongation for seismic columns.',
    },
  ],
  explanationSteps: [
    {
      heading: 'Longitudinal Steel Percentage & Bar Geometry',
      detail:
        'Provide at least 0.8% of gross concrete area (Ag) to resist accidental eccentricity, shrinkage, and creep, and never exceed 6% (4% maximum where bars are lapped). Use minimum 12 mm diameter deformed bars, with at least 4 bars in rectangular columns and 6 bars in circular columns, spaced ≤ 300 mm along the periphery.',
      clauseRef: 'IS 456:2000 Cl. 26.5.3.1',
    },
    {
      heading: 'Nominal Cover for Durability & Fire Resistance',
      detail:
        'Maintain a minimum nominal cover of 40 mm to the outermost transverse tie for longitudinal bars ≥ 12 mm. For columns of minimum dimension ≤ 200 mm using bars ≤ 12 mm, cover may be reduced to 25 mm only under mild exposure conditions.',
      clauseRef: 'IS 456:2000 Cl. 26.4.2.1',
    },
    {
      heading: 'Diameter & Pitch of Transverse Lateral Ties',
      detail:
        'Tie diameter must be at least the greater of (φmax / 4) or 6 mm (8 mm minimum recommended in seismic zones per IS 13920). Maximum tie pitch in non-confining zones shall not exceed the least of: least lateral dimension (b), 16 × smallest longitudinal bar diameter (16φmin), or 300 mm.',
      clauseRef: 'IS 456:2000 Cl. 26.5.3.2(c)',
    },
    {
      heading: 'Special Confining Reinforcement & Lap Splice Zone',
      detail:
        'In seismic zones III–V, provide closely spaced closed links with 135° hooks over confining length lo = max(larger column dimension, clear height / 6, 450 mm) at both column ends, spaced at ≤ min(b/4, 6φmin, 100 mm). Restrict all longitudinal bar lap splices strictly to the middle half of the clear column height.',
      clauseRef: 'IS 13920:2016 Cl. 7.4.1 & 7.2.1',
    },
  ],
  formulas: [
    {
      label: 'Longitudinal Steel Bounds',
      expression: '0.008 × Ag  ≤  Asc  ≤  0.06 × Ag   (≤ 0.04 × Ag at laps)',
      variables: 'Ag = gross cross-sectional area (mm²), Asc = total area of longitudinal steel (mm²)',
      isReference: 'IS 456:2000 Cl. 26.5.3.1(a)',
    },
    {
      label: 'Lateral Tie Diameter & Maximum Pitch',
      expression: 'φt ≥ max(φmax / 4, 6 mm)  |  sv ≤ min(b, 16φmin, 300 mm)',
      variables: 'φt = tie dia, φmax = largest main bar, φmin = smallest main bar, b = least column dimension',
      isReference: 'IS 456:2000 Cl. 26.5.3.2',
    },
    {
      label: 'Seismic Special Confining Length (lo)',
      expression: 'lo ≥ max(D, Hclear / 6, 450 mm)  |  sc ≤ min(b / 4, 6φmin, 100 mm)',
      variables: 'D = larger lateral dimension, Hclear = clear column height, sc = confining tie spacing',
      isReference: 'IS 13920:2016 Cl. 7.4.1 & 7.4.6',
    },
  ],
  designTable: {
    caption: 'Governing RCC Column Detailing Parameters — IS 456:2000 vs IS 13920:2016',
    headers: ['Parameter', 'IS 456:2000 (Gravity)', 'IS 13920:2016 (Seismic)', 'Unit'],
    rows: [
      ['Min. Longitudinal Steel', '0.80', '0.80', '% of Ag'],
      ['Max. Longitudinal Steel (Lapped)', '4.00 (6.00 unlapped)', '4.00', '% of Ag'],
      ['Min. Main Bar Diameter', '12', '12', 'mm'],
      ['Min. Column Dimension', '200 (practical)', '300 (or 20×φbeam)', 'mm'],
      ['Nominal Clear Cover', '40 (25 if ≤200 mild)', '40', 'mm'],
      ['Tie Hook Bend & Extension', '90° or 135°', '135° + max(6db, 65 mm)', 'deg / mm'],
      ['Max. Tie Pitch (Mid-Height)', 'min(b, 16φmin, 300)', 'min(b/2, 300)', 'mm'],
      ['Max. Tie Pitch (End Zone lo)', 'Same as mid-height', 'min(b/4, 6φmin, 100)', 'mm'],
    ],
  },
  siteCheckpoints: [
    {
      item: 'Verify 135-degree hook anchorage on all closed ties & crossties',
      tolerance: 'Hook extension ≥ 6db (min 65 mm) into core',
      standard: 'IS 13920:2016 Cl. 7.3',
    },
    {
      item: 'Inspect clear cover blocks on all four vertical faces prior to shuttering',
      tolerance: '40 mm (+10 mm / -0 mm)',
      standard: 'IS 456:2000 Cl. 26.4',
    },
    {
      item: 'Confirm lap splices are staggered in the middle half of column height',
      tolerance: 'Not more than 50% bars lapped at one section',
      standard: 'IS 13920:2016 Cl. 7.2.1',
    },
    {
      item: 'Check confining stirrup continuity through the beam-column joint core',
      tolerance: 'Pitch ≤ 100 mm maintained inside joint',
      standard: 'IS 13920:2016 Cl. 9.1',
    },
  ],
  diagram: {
    title: 'RCC Column Cross-Section (450 × 450 mm) & Seismic Elevation Detailing',
    scaleNote: 'Not to Scale · All dimensions in mm · Ref: IS 456:2000 & IS 13920:2016',
    svgMarkup: `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309"/>
    </marker>
    <marker id="arrowSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A"/>
    </marker>
  </defs>

  <!-- Section Heading Labels -->
  <text x="50" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. COLUMN CROSS-SECTION (450 × 450)</text>
  <text x="430" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. ELEVATION — CONFINING ZONES</text>

  <!-- LEFT: Cross-Section of 450x450 Column -->
  <!-- Outer Concrete Section -->
  <rect x="88" y="88" width="220" height="220" fill="#E2E8F0" fill-opacity="0.5" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Nominal Cover Guideline -->
  <rect x="112" y="112" width="172" height="172" fill="none" stroke="#1D4ED8" stroke-width="2.4" rx="10"/>
  <!-- Inner Diamond Crosstie -->
  <polygon points="198,118 278,198 198,278 118,198" fill="none" stroke="#1D4ED8" stroke-width="1.6" stroke-dasharray="5 3"/>

  <!-- 135-degree Seismic Hook at top-right corner -->
  <path d="M 278 114 L 261 131 M 282 119 L 266 135" stroke="#B45309" stroke-width="2.4" stroke-linecap="round"/>

  <!-- 8 Longitudinal TMT Bars (20mm dia) -->
  <circle cx="122" cy="122" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="198" cy="122" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="274" cy="122" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="274" cy="198" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="274" cy="274" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="198" cy="274" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="122" cy="274" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
  <circle cx="122" cy="198" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>

  <!-- Cross-section Centerlines -->
  <line x1="198" y1="68" x2="198" y2="332" stroke="#64748B" stroke-width="1" stroke-dasharray="6 4"/>
  <line x1="68" y1="198" x2="332" y2="198" stroke="#64748B" stroke-width="1" stroke-dasharray="6 4"/>

  <!-- Width Dimension b = 450 mm -->
  <line x1="88" y1="342" x2="308" y2="342" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrowAmber)" marker-end="url(#arrowAmber)"/>
  <line x1="88" y1="312" x2="88" y2="352" stroke="#B45309" stroke-width="1"/>
  <line x1="308" y1="312" x2="308" y2="352" stroke="#B45309" stroke-width="1"/>
  <text x="198" y="362" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="12" fill="#B45309" font-weight="600">b = 450 mm</text>

  <!-- Depth Dimension D = 450 mm -->
  <line x1="56" y1="88" x2="56" y2="308" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrowAmber)" marker-end="url(#arrowAmber)"/>
  <line x1="48" y1="88" x2="84" y2="88" stroke="#B45309" stroke-width="1"/>
  <line x1="48" y1="308" x2="84" y2="308" stroke="#B45309" stroke-width="1"/>
  <text x="42" y="198" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="12" fill="#B45309" font-weight="600" transform="rotate(-90 42 198)">D = 450 mm</text>

  <!-- Callouts on Cross-Section -->
  <line x1="274" y1="118" x2="332" y2="78" stroke="#0F172A" stroke-width="1"/>
  <text x="336" y="75" font-family="'DM Sans', sans-serif" font-size="11.5" font-weight="600" fill="#B45309">135° Hook</text>
  <text x="336" y="90" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">ext ≥ 6db (65 mm)</text>

  <line x1="100" y1="145" x2="100" y2="145" stroke="#0F172A" stroke-width="1"/>
  <line x1="88" y1="390" x2="112" y2="390" stroke="#1D4ED8" stroke-width="1.5"/>
  <text x="88" y="408" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Clear Cover: 40 mm (IS 456 Table 16)</text>
  <text x="88" y="426" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#1D4ED8">8 Nos. 20 mm φ TMT (Asc = 1.24% Ag)</text>
  <text x="88" y="444" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#475569">8 mm φ Closed Outer + Diamond Link</text>

  <!-- RIGHT: Elevation Showing Confining Zones & Lap Zone -->
  <!-- Top Beam Slab -->
  <rect x="440" y="64" width="210" height="44" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="1.8"/>
  <text x="545" y="90" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" fill="#0F172A">BEAM-COLUMN JOINT</text>

  <!-- Column Shaft Elevation -->
  <rect x="500" y="108" width="90" height="260" fill="#E2E8F0" fill-opacity="0.45" stroke="#0F172A" stroke-width="2"/>

  <!-- Bottom Slab / Footing -->
  <rect x="440" y="368" width="210" height="32" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="1.8"/>
  <text x="545" y="388" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" fill="#0F172A">FLOOR SLAB / FOOTING</text>

  <!-- Longitudinal Vertical Bars in Elevation -->
  <line x1="514" y1="68" x2="514" y2="396" stroke="#1D4ED8" stroke-width="2.6"/>
  <line x1="545" y1="68" x2="545" y2="396" stroke="#1D4ED8" stroke-width="2.2"/>
  <line x1="576" y1="68" x2="576" y2="396" stroke="#1D4ED8" stroke-width="2.6"/>

  <!-- Top Special Confining Zone lo (closely spaced ties) -->
  <g stroke="#1D4ED8" stroke-width="1.6">
    <line x1="510" y1="118" x2="580" y2="118"/>
    <line x1="510" y1="130" x2="580" y2="130"/>
    <line x1="510" y1="142" x2="580" y2="142"/>
    <line x1="510" y1="154" x2="580" y2="154"/>
    <line x1="510" y1="166" x2="580" y2="166"/>
    <line x1="510" y1="178" x2="580" y2="178"/>
  </g>

  <!-- Mid-Height Normal Zone (wider pitch + Lap Splice Zone) -->
  <rect x="504" y="192" width="82" height="92" fill="#DBEAFE" fill-opacity="0.45" stroke="#1D4ED8" stroke-width="1" stroke-dasharray="4 3"/>
  <g stroke="#1D4ED8" stroke-width="1.4">
    <line x1="510" y1="206" x2="580" y2="206"/>
    <line x1="510" y1="236" x2="580" y2="236"/>
    <line x1="510" y1="266" x2="580" y2="266"/>
  </g>

  <!-- Bottom Special Confining Zone lo -->
  <g stroke="#1D4ED8" stroke-width="1.6">
    <line x1="510" y1="298" x2="580" y2="298"/>
    <line x1="510" y1="310" x2="580" y2="310"/>
    <line x1="510" y1="322" x2="580" y2="322"/>
    <line x1="510" y1="334" x2="580" y2="334"/>
    <line x1="510" y1="346" x2="580" y2="346"/>
    <line x1="510" y1="358" x2="580" y2="358"/>
  </g>

  <!-- Elevation Dimension Brackets on Right -->
  <line x1="612" y1="108" x2="612" y2="182" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrowAmber)" marker-end="url(#arrowAmber)"/>
  <text x="624" y="140" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#B45309">Zone lo</text>
  <text x="624" y="156" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">sc ≤ 100 mm</text>

  <line x1="612" y1="192" x2="612" y2="284" stroke="#1D4ED8" stroke-width="1.3" marker-start="url(#arrowSlate)" marker-end="url(#arrowSlate)"/>
  <text x="624" y="232" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#1D4ED8">Mid-Half</text>
  <text x="624" y="248" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Permitted Lap Zone</text>
  <text x="624" y="262" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">sv ≤ 300 mm</text>

  <line x1="612" y1="294" x2="612" y2="368" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrowAmber)" marker-end="url(#arrowAmber)"/>
  <text x="624" y="328" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#B45309">Zone lo</text>
  <text x="624" y="344" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">≥ max(D, H/6, 450)</text>

  <!-- Title Block -->
  <rect x="530" y="420" width="250" height="46" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.2"/>
  <line x1="530" y1="442" x2="780" y2="442" stroke="#CBD5E1" stroke-width="1"/>
  <text x="540" y="435" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">STD DETAIL: RCC COLUMN (IS 456 / IS 13920)</text>
  <text x="540" y="457" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">UNIT: mm  |  COVER: 40 mm  |  HOOK: 135°</text>
</svg>`,
    legend: [
      {
        symbol: '8-20φ',
        label: 'Longitudinal TMT Bars',
        description: 'Deformed Fe 500D bars satisfying 0.8% ≤ Asc ≤ 4% gross column cross-section.',
      },
      {
        symbol: 'lo',
        label: 'Special Confining Zone',
        description: 'End plastic-hinge region extending ≥ max(D, Hclear/6, 450 mm) from joint faces.',
      },
      {
        symbol: '135°',
        label: 'Seismic Tie Hook',
        description: 'Closed link bent 135° into confined concrete core with extension ≥ max(6db, 65 mm).',
      },
      {
        symbol: '40 mm',
        label: 'Nominal Clear Cover',
        description: 'Minimum protective concrete cover to transverse links per IS 456 Table 16.',
      },
    ],
  },
  photoPlates: [
    {
      plateId: 'rcc_rebar',
      relevanceNote:
        'Field view of an actual RCC column-to-beam cage showing vertical longitudinal TMT bars, closely spaced special confining links inside the joint core, and 135-degree hook detailing.',
      callouts: [
        {
          xPercent: 50,
          yPercent: 34,
          title: 'Longitudinal TMT Column Bars',
          detail: 'Continuous deformed vertical bars distributed symmetrically around the column perimeter (≥ 12 mm dia).',
          isClause: 'IS 456 Cl. 26.5.3.1',
        },
        {
          xPercent: 50,
          yPercent: 54,
          title: 'Confining Ties in Joint Core',
          detail: 'Closely spaced closed transverse ties continued uninterrupted through the beam-column junction.',
          isClause: 'IS 13920 Cl. 9.1',
        },
        {
          xPercent: 72,
          yPercent: 42,
          title: '135-Degree Seismic Stirrup Hooks',
          detail: 'Transverse stirrups bent at 135° and anchored into the core concrete to prevent opening under cyclic shear.',
          isClause: 'IS 13920 Cl. 7.3',
        },
        {
          xPercent: 48,
          yPercent: 80,
          title: 'Column Formwork & Cover Alignment',
          detail: 'Rigid plywood shuttering positioned to maintain 40 mm uniform clear cover around the outer tie.',
          isClause: 'IS 456 Cl. 26.4',
        },
      ],
    },
  ],
  suggestedFollowUps: [
    'How do I calculate the axial load capacity (Pu) of a short 450 × 450 mm RCC column using M25 concrete and Fe500 steel per IS 456?',
    'Explain strong-column weak-beam flexural capacity check (1.4 ratio) at an interior joint as per IS 13920:2016.',
    'What is the difference between a short column and a slender column (lex/D > 12) and how are additional moments computed?',
  ],
};
