import {CAD_DIAGRAMS, type CadDiagramId} from './cadDiagrams';
import {PHOTO_PLATE_ASSETS} from './civilCatalog';
import type {
  CivilDiscipline,
  EngineeringBrief,
  InterviewQAItem,
  IsCodeCitation,
  PhotoCallout,
  PhotoPlateId,
} from '../types/civil';

interface OfflineTopicEntry {
  id: string;
  title: string;
  discipline: CivilDiscipline;
  keywords: string[];
  codes: string[];
  shortAnswer: string;
  detailedSummary: string;
  keyPoints: string[];
  formula: string;
  formulaVars: string;
  isCitations: IsCodeCitation[];
  steps: Array<{heading: string; detail: string; clauseRef: string}>;
  table: {caption: string; headers: string[]; rows: string[][]};
  checkpoints: Array<{item: string; tolerance: string; standard: string}>;
  diagramId: CadDiagramId;
  photoPlateId: PhotoPlateId;
  photoNote: string;
  followUps: string[];
}

const PLATE_DEFAULT_CALLOUTS: Record<PhotoPlateId, PhotoCallout[]> = {
  rcc_rebar: [
    {xPercent: 50, yPercent: 34, title: 'Longitudinal TMT Bars', detail: 'Vertical deformed bars distributed symmetrically around perimeter (≥ 12 mm dia).', isClause: 'IS 456 Cl. 26.5.3.1'},
    {xPercent: 50, yPercent: 55, title: 'Joint Confining Links', detail: 'Closely spaced closed transverse ties continued uninterrupted through beam-column joint.', isClause: 'IS 13920 Cl. 9.1'},
    {xPercent: 72, yPercent: 42, title: '135° Seismic Stirrup Hooks', detail: 'Hooks bent at 135° with ≥ 6db (65 mm) core extension.', isClause: 'IS 13920 Cl. 7.3'},
  ],
  rcc_slab_mesh: [
    {xPercent: 45, yPercent: 58, title: 'Bottom & Top Slab Mesh', detail: 'Main short-span bars placed at bottommost layer with orthogonal distribution steel.', isClause: 'IS 456 Cl. 24'},
    {xPercent: 28, yPercent: 36, title: 'Cranked Bent-Up Bars', detail: 'Alternate bars cranked at 45° near supports to resist negative hogging moment.', isClause: 'IS 456 Cl. 26.2'},
    {xPercent: 54, yPercent: 74, title: '20 mm Cover Blocks & Chairs', detail: 'Precast mortar cover blocks and spacer chairs maintain exact effective depth d.', isClause: 'IS 456 Table 16'},
  ],
  brick_masonry: [
    {xPercent: 42, yPercent: 58, title: 'English Bond Courses', detail: 'Alternate courses of headers and stretchers prevent continuous vertical joints.', isClause: 'IS 2212 Cl. 6.3'},
    {xPercent: 58, yPercent: 66, title: '10 mm Mortar Joints', detail: 'Uniform 10 mm cement-sand mortar joints raked 10–15 mm for plaster key.', isClause: 'IS 2212 Cl. 6.4'},
    {xPercent: 52, yPercent: 26, title: 'RCC Lintel Band', detail: 'Cast-in-situ RCC lintel with ≥ 150 mm bearing over wall openings.', isClause: 'IS 4326 / IS 456'},
  ],
  concrete_slump: [
    {xPercent: 38, yPercent: 66, title: 'True Slump Measurement', detail: 'Vertical drop measured from inverted 300 mm cone top to highest point of mound.', isClause: 'IS 1199 Part 2'},
    {xPercent: 63, yPercent: 52, title: 'Abrams Slump Frustum', detail: '100 mm top dia, 200 mm bottom dia, 300 mm height filled in 3 layers × 25 blows.', isClause: 'IS 1199:2018'},
    {xPercent: 22, yPercent: 34, title: '150 mm Cube Moulds', detail: 'Cast-iron moulds for 7-day and 28-day compressive strength compliance testing.', isClause: 'IS 516:2021'},
  ],
  concrete_pour: [
    {xPercent: 42, yPercent: 34, title: 'RMC Boom Placement', detail: 'Free-fall drop limited to ≤ 1.5 m to prevent aggregate segregation.', isClause: 'IS 456 Cl. 13.2'},
    {xPercent: 56, yPercent: 62, title: 'Needle Vibrator Compaction', detail: '40 mm immersion vibrator inserted vertically to expel air voids and stop honeycombing.', isClause: 'IS 456 Cl. 13.3'},
    {xPercent: 74, yPercent: 58, title: 'Finishing & Moist Curing', detail: 'Screeded level and moist-cured immediately for min 7–10 days.', isClause: 'IS 456 Cl. 13.5'},
  ],
  pile_foundation: [
    {xPercent: 50, yPercent: 82, title: 'Cut-Off Pile Heads', detail: 'Laid unsound top concrete chipped to cut-off level with starter bars embedded ≥ 50 mm.', isClause: 'IS 2911 Part 1'},
    {xPercent: 64, yPercent: 62, title: 'Pile Cap / Raft Rebar Mat', detail: 'Bottom & top reinforcement grid maintaining 50 mm nominal foundation cover.', isClause: 'IS 456 Cl. 34'},
    {xPercent: 24, yPercent: 90, title: 'PCC Leveling Course', detail: '75–100 mm lean concrete blinding bed isolating reinforcement from soil.', isClause: 'IS 1904:1986'},
  ],
  retaining_wall: [
    {xPercent: 44, yPercent: 48, title: 'Cantilever RCC Stem', detail: 'Main vertical tension steel placed near the backfill face to resist earth bending.', isClause: 'IS 14458 Part 2'},
    {xPercent: 52, yPercent: 62, title: 'PVC Weep Holes', detail: '100 mm diameter weep holes spaced at 1.5–2.0 m staggered relieve pore water pressure.', isClause: 'IS 14458 Cl. 7'},
    {xPercent: 76, yPercent: 46, title: 'Granular Filter Blanket', detail: 'Free-draining crushed stone behind stem prevents fine soil clogging weep holes.', isClause: 'IS 14458 Part 2'},
  ],
  soil_lab: [
    {xPercent: 26, yPercent: 46, title: 'IS Sieve Stack', detail: 'Grain-size distribution from 4.75 mm down to 75 micron separates gravel, sand & fines.', isClause: 'IS 2720 Part 4'},
    {xPercent: 52, yPercent: 58, title: 'Proctor Compaction Mould', detail: '1000 cc mould with 2.6 kg (Light) or 4.9 kg (Heavy) rammer determines OMC & MDD.', isClause: 'IS 2720 Pt 7 & 8'},
    {xPercent: 74, yPercent: 48, title: 'CBR Penetration Press', detail: '50 mm plunger at 1.25 mm/min determines subgrade strength for pavement design.', isClause: 'IS 2720 Part 16'},
  ],
  steel_truss: [
    {xPercent: 50, yPercent: 62, title: 'Bolted Gusset Plate', detail: 'Multi-row high-strength bolts meeting min pitch 2.5d and min edge 1.5do.', isClause: 'IS 800 Cl. 10.2'},
    {xPercent: 28, yPercent: 35, title: 'Diagonal Truss Chords', detail: 'Axial tension/compression members checked for slenderness ratio KL/r ≤ 180.', isClause: 'IS 800 Table 3'},
    {xPercent: 22, yPercent: 74, title: 'Rolled I-Section Girder', detail: 'Hot-rolled ISMB/ISWB beam checked for local buckling and web shear.', isClause: 'IS 808 / IS 800'},
  ],
  psc_bridge: [
    {xPercent: 50, yPercent: 34, title: 'PSC Box Girder Deck', detail: 'Hollow prestressed cellular girder (min M40/M30) resists bending and torsion.', isClause: 'IS 1343 / IRC:112'},
    {xPercent: 48, yPercent: 56, title: 'Elastomeric Bearings', detail: 'Accommodate thermal expansion, rotation, and transmit deck reactions to pier.', isClause: 'IRC:83 Part 2'},
    {xPercent: 48, yPercent: 72, title: 'RCC Pier Cap & Shaft', detail: 'Designed for IRC Class 70R / Class AA live loads plus braking and seismic forces.', isClause: 'IRC:6-2017'},
  ],
  highway_pavement: [
    {xPercent: 28, yPercent: 56, title: 'DBM / BC Bituminous Surface', detail: 'Compacted bituminous wearing & binder course laid to 2.0% design camber.', isClause: 'IRC:37 / IRC:73'},
    {xPercent: 25, yPercent: 76, title: 'GSB / WMM Granular Layers', detail: 'Crushed aggregate base & sub-base distribute wheel stress onto subgrade.', isClause: 'IRC:37-2018'},
    {xPercent: 72, yPercent: 34, title: 'Total Station Survey Control', detail: 'Verifies centerline alignment, cross-slope camber, and finished road levels.', isClause: 'IRC:73 / MoRTH'},
  ],
  hydraulic_water: [
    {xPercent: 36, yPercent: 56, title: 'RCC Water Tank Wall', detail: 'Min M30 concrete, 45 mm cover, crack width ≤ 0.2 mm for liquid tightness.', isClause: 'IS 3370:2021'},
    {xPercent: 66, yPercent: 76, title: 'V-Notch Discharge Weir', detail: 'Sharp-crested 90° notch accurately measures open-channel discharge Q ∝ H^2.5.', isClause: 'IS 9108'},
    {xPercent: 74, yPercent: 48, title: 'Open Conveyance Channel', detail: 'Sized using Manning equation V = (1/n) R^(2/3) S^(1/2).', isClause: 'IS 10430 / IS 9108'},
  ],
};

const OFFLINE_TOPICS: OfflineTopicEntry[] = [
  {
    id: 'highway_camber',
    title: 'Highway Camber (Cross-Slope) & Surface Drainage (IRC:73)',
    discipline: 'Highway & Surveying',
    keywords: ['camber', 'cross slope', 'cross-slope', 'crown', 'parabolic camber', 'straight camber', 'road slope', 'rainwater drainage road', 'irc 73', 'irc:73'],
    codes: ['IRC:73-1980', 'IRC:37-2018'],
    shortAnswer:
      'Camber (cross-slope) is the transverse slope provided to the road surface from the center crown toward the edges to drain rainwater rapidly and protect pavement layers from softening. As per IRC:73-1980, camber is 1.7%–2.0% for cement concrete or high-type bituminous roads, 2.0%–2.5% for thin bituminous surfaces, 2.5%–3.0% for WBM/gravel roads, and 3.0%–4.0% for earthen roads.',
    detailedSummary:
      'Camber is the intentional transverse rise at the centerline (crown) of a highway relative to its edges so surface runoff drains promptly into side drains without infiltrating the subgrade. IRC:73-1980 specifies camber rates based on pavement permeability and rainfall intensity (light vs heavy rainfall), using straight, parabolic, or composite profiles.',
    keyPoints: [
      'Cement concrete & high-type bituminous road: 1.7% (1 in 60, light rain) to 2.0% (1 in 50, heavy rain).',
      'Thin bituminous surface: 2.0% (light) to 2.5% (heavy); WBM/gravel: 2.5% to 3.0%; Earthen: 3.0% to 4.0%.',
      'Shapes: Straight (for CC roads), Parabolic y = 2x²/(nW) (for fast traffic), or Composite.',
      'Excessive camber causes vehicle side-slip, uneven tire wear, and discomfort during overtaking.',
    ],
    formula: 'Crown Height h = W / (2n)  |  Parabolic: y = (2x²) / (n·W)',
    formulaVars: 'W = carriageway width (m), 1 in n = camber slope (e.g., n = 50 for 2%), x = distance from crown',
    isCitations: [
      {code: 'IRC:73-1980', title: 'Geometric Design Standards for Rural (Non-Urban) Highways', clauses: 'Cl. 7.3 & Table 4', keyProvision: 'Specifies standard camber percentages for CC, bituminous, WBM, and earthen roads under light and heavy rainfall.'},
      {code: 'IRC:86-2018', title: 'Geometric Design Standards for Urban Roads', clauses: 'Cl. 5.4', keyProvision: 'Recommends 2.0% cross-fall for urban bituminous/concrete carriageways toward kerb gutters.'},
      {code: 'IRC:37-2018', title: 'Guidelines for the Design of Flexible Pavements', clauses: 'Cl. 4.2', keyProvision: 'Mandates effective surface and subsurface drainage to preserve subgrade CBR.'},
    ],
    steps: [
      {heading: 'Purpose of Highway Camber', detail: 'Prevents rainwater ponding on the carriageway, stops moisture ingress into bituminous/subgrade layers (avoiding stripping and rutting), and improves skid resistance.', clauseRef: 'IRC:73 Cl. 7.3'},
      {heading: 'IRC:73 Standard Values', detail: 'Provide 1.7% (light rain) or 2.0% (heavy rain) for CC and thick bituminous (BC/DBM) roads; 2.0%–2.5% for thin bituminous; 2.5%–3.0% for WBM; and 3.0%–4.0% for earthen roads.', clauseRef: 'IRC:73 Table 4'},
      {heading: 'Profile Geometry & Crown Height', detail: 'For a 7.0 m two-lane bituminous highway at 2.0% (1 in 50) camber, crown height h = 7.0 / (2 × 50) = 0.07 m (70 mm) above the pavement edge.', clauseRef: 'IRC:73 Cl. 7.3.2'},
      {heading: 'Shoulder Cross-Slope', detail: 'Earthen/granular shoulders are kept 0.5% steeper than the carriageway camber (minimum 3%) to accelerate edge drainage away from the pavement.', clauseRef: 'IRC:73 Cl. 7.3.4'},
    ],
    table: {
      caption: 'IRC:73-1980 Recommended Camber Values by Pavement Type',
      headers: ['Road Surface Type', 'Light Rainfall', 'Heavy Rainfall', 'Profile Type'],
      rows: [
        ['Cement Concrete / High-Type Bituminous', '1.7% (1 in 60)', '2.0% (1 in 50)', 'Straight / Composite'],
        ['Thin Bituminous Surface', '2.0% (1 in 50)', '2.5% (1 in 40)', 'Parabolic / Composite'],
        ['WBM and Gravel Pavement', '2.5% (1 in 40)', '3.0% (1 in 33)', 'Parabolic'],
        ['Earthen Road', '3.0% (1 in 33)', '4.0% (1 in 25)', 'Parabolic'],
      ],
    },
    checkpoints: [
      {item: 'Verify finished carriageway cross-slope with 3 m straight edge & camber board / Total Station', tolerance: '±0.2% of design camber', standard: 'MoRTH Section 900'},
      {item: 'Confirm shoulder cross-fall is 0.5% steeper than pavement camber', tolerance: 'Min 3.0% slope away from road', standard: 'IRC:73 Cl. 7.3.4'},
      {item: 'Check smooth transition from normal camber crown to full superelevation on horizontal curves', tolerance: 'Max rate 1 in 150 (plain)', standard: 'IRC:38 Cl. 6'},
    ],
    diagramId: 'highway_camber_pavement',
    photoPlateId: 'highway_pavement',
    photoNote: 'Multi-layer bituminous highway carriageway compacted to design cross-slope camber with Total Station level control.',
    followUps: [
      'How do you design superelevation (e + f = V²/127R) and extra widening on horizontal curves per IRC:38?',
      'Explain flexible highway pavement layers (Subgrade, GSB, WMM, DBM, BC) per IRC:37-2018.',
      'What is the difference between Stopping Sight Distance (SSD) and Overtaking Sight Distance (OSD) per IRC:73?',
    ],
  },

  {
    id: 'superelevation_widening',
    title: 'Superelevation (Cant), Lateral Friction & Extra Widening (IRC:38)',
    discipline: 'Highway & Surveying',
    keywords: ['superelevation', 'super elevation', 'cant', 'banking', 'extra widening', 'horizontal curve', 'centrifugal', 'transition curve', 'irc 38', 'irc:38', '127r', '225r'],
    codes: ['IRC:38-1988', 'IRC:73-1980'],
    shortAnswer:
      'Superelevation (e) is the inward transverse tilt of a roadway on horizontal curves (outer edge raised above inner edge) to counteract centrifugal force. As per IRC:38, e + f = V²/(127R) with design lateral friction f = 0.15; design e for mixed traffic is calculated at 75% speed as e = V²/(225R), capped at emax = 7% (plain/rolling), 10% (hill roads), and 4% (urban).',
    detailedSummary:
      'On horizontal highway curves, superelevation balances outward centrifugal thrust so vehicles do not skid or overturn. IRC:38-1988 adopts a 4-step mixed-traffic design procedure (75% design speed) alongside mechanical and psychological extra widening (We = nl²/2R + V/9.5√R).',
    keyPoints: [
      'General equilibrium equation: e + f = V² / (127 R), where V is in km/h, R in m, and fmax = 0.15.',
      'IRC mixed-traffic design superelevation: e = V² / (225 R) assuming 75% of design speed.',
      'Maximum superelevation emax: 7% (plain/rolling), 10% (snow-free hills), 4% (urban intersections).',
      'Extra widening We = Mechanical (n·l² / 2R) + Psychological (V / 9.5√R), where l ≈ 6 m wheelbase.',
    ],
    formula: 'e + f = V² / (127 R)  |  Design e = V² / (225 R)  |  We = (n·l²)/(2R) + V/(9.5√R)',
    formulaVars: 'e = superelevation, f = 0.15 lateral friction, V = speed (km/h), R = radius (m), n = lanes, l = wheelbase (6 m)',
    isCitations: [
      {code: 'IRC:38-1988', title: 'Guidelines for Design of Horizontal Curves for Highways', clauses: 'Cl. 4, 5 & 7', keyProvision: 'Defines superelevation limits (7%/10%/4%), 4-step calculation, spiral transition length, and extra widening.'},
      {code: 'IRC:73-1980', title: 'Geometric Design Standards for Rural Highways', clauses: 'Cl. 9.2', keyProvision: 'Fixes ruling minimum and absolute minimum curve radii based on design speed.'},
    ],
    steps: [
      {heading: 'Step 1: Mixed Traffic Design Value', detail: 'Compute e = V² / (225 R) for 75% design speed neglecting friction. If e ≤ 0.07 (plain), adopt directly.', clauseRef: 'IRC:38 Cl. 4.3'},
      {heading: 'Step 2: Check Friction if e > emax', detail: 'If computed e exceeds 0.07 (or 0.10 in hills), cap e at emax and verify f = (V² / 127R) - emax ≤ 0.15.', clauseRef: 'IRC:38 Cl. 4.3'},
      {heading: 'Step 3: Restrict Speed if f > 0.15', detail: 'If required lateral friction exceeds 0.15, restrict allowable speed Va = √[127 R (emax + 0.15)] and install warning signs.', clauseRef: 'IRC:38 Cl. 4.3'},
      {heading: 'Step 4: Extra Widening & Transition', detail: 'Add mechanical off-tracking widening (nl²/2R) plus psychological widening (V/9.5√R) smoothly along the spiral transition curve.', clauseRef: 'IRC:38 Cl. 7'},
    ],
    table: {
      caption: 'IRC:38 Maximum Superelevation & Rate of Introduction Limits',
      headers: ['Terrain / Road Class', 'Max Superelevation (emax)', 'Min Superelevation', 'Rate of Introduction'],
      rows: [
        ['Plain & Rolling Terrain', '7.0% (0.07)', 'Normal Camber (2.0%)', '1 in 150'],
        ['Mountainous / Steep (No Snow)', '10.0% (0.10)', 'Normal Camber', '1 in 60'],
        ['Snow-Bound Hill Roads', '7.0% (0.07)', 'Normal Camber', '1 in 60'],
        ['Urban Roads with Intersections', '4.0% (0.04)', 'Normal Camber', '1 in 100'],
      ],
    },
    checkpoints: [
      {item: 'Ensure superelevation is never flatter than the normal road camber', tolerance: 'e ≥ camber (2.0%)', standard: 'IRC:38 Cl. 4.2'},
      {item: 'Verify full extra widening is applied equally on both edges on plain curves (inner edge on hills)', tolerance: 'We = 0 for R > 300 m', standard: 'IRC:38 Cl. 7.2'},
      {item: 'Check spiral transition curve length Ls for comfortable centrifugal acceleration rate C', tolerance: '0.5 ≤ C ≤ 0.8 m/s³', standard: 'IRC:38 Cl. 5'},
    ],
    diagramId: 'highway_camber_pavement',
    photoPlateId: 'highway_pavement',
    photoNote: 'Curved highway pavement section where outer lane is banked smoothly and verified via Total Station.',
    followUps: [
      'What is highway camber and its IRC:73 standard values?',
      'Explain Stopping Sight Distance (SSD) and Overtaking Sight Distance (OSD) formulas.',
      'How are flexible pavement thicknesses designed using CBR and MSA in IRC:37-2018?',
    ],
  },

  {
    id: 'flexible_rigid_pavement',
    title: 'Flexible vs Rigid Pavement Layers & Design (IRC:37 & IRC:58)',
    discipline: 'Highway & Surveying',
    keywords: ['flexible pavement', 'rigid pavement', 'gsb', 'wmm', 'dbm', 'bc', 'subgrade', 'msa', 'vdf', 'irc 37', 'irc:37', 'irc 58', 'pavement layers', 'pqc', 'dlc'],
    codes: ['IRC:37-2018', 'IRC:58-2015'],
    shortAnswer:
      'A flexible pavement (IRC:37-2018) transfers wheel loads grain-to-grain through layered courses—Compacted Subgrade, GSB (Granular Sub-Base), WMM (Wet Mix Macadam), DBM (Dense Bituminous Macadam), and BC (Bituminous Concrete)—designed against fatigue cracking and subgrade rutting using CBR and MSA. A rigid pavement (IRC:58-2015) uses a high-flexural-strength M40 PQC concrete slab over DLC and GSB that spreads loads via slab action.',
    detailedSummary:
      'Flexible pavements exhibit low flexural rigidity and rely on deep compacted granular and bituminous layers, while rigid cement concrete pavements distribute heavy axle loads over a wide subgrade area through flexural stiffness (modulus of rupture ≥ 4.5 MPa).',
    keyPoints: [
      'Flexible layer order (bottom to top): Subgrade (CBR ≥ 8%) → GSB → WMM → Prime/Tack Coat → DBM → BC.',
      'Rigid layer order (bottom to top): Subgrade → GSB (150 mm) → DLC (150 mm M10) → 125 μm polythene sheet → PQC (M40).',
      'IRC:37-2018 checks horizontal tensile strain at DBM bottom (fatigue) and vertical compressive strain on subgrade (rutting).',
      'Design traffic N (MSA) = [365 × ((1+r)^n - 1) / r] × A × D × F / 10⁶.',
    ],
    formula: 'N (MSA) = [365 × ((1+r)ⁿ - 1) / r] × A × D × F × 10⁻⁶',
    formulaVars: 'A = initial commercial vehicles/day, r = growth rate (5%), n = design life (15–20 yr), D = lane distribution, F = VDF',
    isCitations: [
      {code: 'IRC:37-2018', title: 'Guidelines for the Design of Flexible Pavements', clauses: 'Cl. 3, 4 & 7', keyProvision: 'Mechanistic-empirical design using resilient modulus MR, 4-day soaked subgrade CBR, and cumulative standard axles (80 kN).'},
      {code: 'IRC:58-2015', title: 'Guidelines for the Design of Plain Jointed Rigid Pavements', clauses: 'Cl. 4 & 6', keyProvision: 'Requires min M40 PQC slab, 150 mm DLC sub-base, dowel bars at contraction joints, and tie bars at longitudinal joints.'},
    ],
    steps: [
      {heading: 'Subgrade & Granular Layers (GSB + WMM)', detail: 'Compact top 500 mm subgrade to ≥ 97% heavy Proctor MDD (effective CBR ≥ 8% for NH/expressways). Lay GSB for drainage/frost protection and WMM base for load dispersion.', clauseRef: 'IRC:37 Cl. 6 & 7'},
      {heading: 'Bituminous Courses (DBM + BC)', detail: 'Apply slow-setting bitumen emulsion prime coat over WMM, tack coat between bituminous lifts, structural DBM binder course, and dense impermeable BC wearing surface (30–50 mm).', clauseRef: 'IRC:37 Cl. 9'},
      {heading: 'Mechanistic Strain Criteria', detail: 'Limit tensile strain εt at bottom of bituminous layer to prevent fatigue cracking and vertical compressive strain εv atop subgrade to prevent > 20 mm rutting.', clauseRef: 'IRC:37 Cl. 3.3'},
      {heading: 'Rigid Pavement Joints (IRC:58)', detail: 'Saw-cut transverse contraction joints at 4.5 m spacing (depth D/3) with 32 mm plain dowel bars for load transfer and deformed tie bars along longitudinal joints.', clauseRef: 'IRC:58 Cl. 8'},
    ],
    table: {
      caption: 'Flexible Pavement (IRC:37) vs Rigid Pavement (IRC:58) Comparison',
      headers: ['Feature', 'Flexible Pavement (IRC:37)', 'Rigid Pavement (IRC:58)'],
      rows: [
        ['Load Transfer Mechanism', 'Grain-to-grain layered dispersion', 'Beam / slab flexural action'],
        ['Design Life', '15–20 years', '30 years'],
        ['Top Surface Material', 'Bituminous Concrete (BC) over DBM', 'M40 Pavement Quality Concrete (PQC)'],
        ['Subgrade Sensitivity', 'High (depends directly on CBR)', 'Low (modulus of subgrade reaction k)'],
        ['Thermal Joints', 'Not required', 'Contraction, expansion & longitudinal joints'],
      ],
    },
    checkpoints: [
      {item: 'Verify 4-day soaked subgrade CBR and 97% Modified Proctor field compaction', tolerance: 'CBR ≥ 8% for NH/SH', standard: 'IRC:37-2018 Cl. 6.3'},
      {item: 'Check Bituminous Concrete laying & rolling temperature on site', tolerance: 'Laying ≥ 135°C (VG-30)', standard: 'MoRTH Table 500-2'},
      {item: 'Confirm dowel bar alignment parallel to centerline in PQC rigid slabs', tolerance: '±20 mm / 300 mm length', standard: 'IRC:58-2015'},
    ],
    diagramId: 'highway_camber_pavement',
    photoPlateId: 'highway_pavement',
    photoNote: 'Active flexible highway pavement construction showing compacted GSB, fresh DBM/BC layer, vibratory rollers, and survey alignment.',
    followUps: [
      'What are VG-10, VG-30, and VG-40 paving bitumen tests per IS 73:2013?',
      'Explain Standard vs Modified Proctor compaction and CBR test per IS 2720.',
      'What are the aggregate impact, crushing, and abrasion limits per IS 2386?',
    ],
  },

  {
    id: 'bitumen_tests',
    title: 'Paving Bitumen Viscosity Grades & Lab Tests (IS 73:2013)',
    discipline: 'Highway & Surveying',
    keywords: ['bitumen', 'vg 30', 'vg-30', 'vg 10', 'vg 40', 'penetration test', 'softening point', 'ring and ball', 'ductility', 'flash point', 'asphalt', 'is 73'],
    codes: ['IS 73:2013', 'IS 1203', 'IS 1205'],
    shortAnswer:
      'As per IS 73:2013, paving bitumen in India is classified by absolute viscosity at 60°C into VG-10, VG-20, VG-30 (most common for Indian highways), and VG-40 (heavy traffic/hot regions). Key quality tests include Penetration at 25°C (100 g, 5 sec, 1/10 mm), Ring & Ball Softening Point (min 47°C for VG-30), Ductility (min 40–75 cm), and Flash Point (min 220°C).',
    detailedSummary:
      'Viscosity grading (IS 73:2013) replaced older penetration grading to measure bitumen consistency directly at pavement service temperature (60°C) and mixing temperature (135°C), preventing rutting in summer and cracking in winter.',
    keyPoints: [
      'VG-30 (standard Indian highways): Absolute viscosity at 60°C = 2400–3600 Poise; Penetration ≥ 45; Softening point ≥ 47°C.',
      'VG-40 (heavy expressways/toll plazas): Viscosity 3200–4800 Poise; Penetration ≥ 35; Softening point ≥ 50°C.',
      'VG-10 (cold/hilly regions & surface dressing): Viscosity 800–1200 Poise; Penetration ≥ 80.',
      'Minimum Flash Point (Cleveland Open Cup) = 220°C for all VG grades for heating safety.',
    ],
    formula: 'Absolute Viscosity (60°C): VG-30 = 2400–3600 Poise  |  Penetration unit = 0.1 mm',
    formulaVars: '1 Poise = 0.1 Pa·s; Penetration measured with 100 g needle for 5 s at 25°C',
    isCitations: [
      {code: 'IS 73:2013', title: 'Paving Bitumen — Specification (Fourth Revision)', clauses: 'Table 1', keyProvision: 'Specifies viscosity, penetration, softening point, ductility, and solubility requirements for VG-10 to VG-40.'},
      {code: 'IS 1203 / IS 1205', title: 'Methods for Testing Tar and Bituminous Materials', clauses: 'Penetration & Softening Point', keyProvision: 'Defines standard needle penetration (25°C) and Ring & Ball apparatus procedures.'},
    ],
    steps: [
      {heading: 'Penetration Test (IS 1203)', detail: 'Measures hardness/consistency as depth (in 1/10 mm) penetrated by a standard 100 g needle in 5 seconds at 25°C.', clauseRef: 'IS 1203'},
      {heading: 'Softening Point — Ring & Ball (IS 1205)', detail: 'Temperature at which a heated bitumen disc inside a brass ring softens enough for a 3.5 g steel ball to drop 25 mm.', clauseRef: 'IS 1205'},
      {heading: 'Ductility & Flash Point (IS 1208 / 1209)', detail: 'Ductility measures briquette stretch (cm) at 5 cm/min before breaking (resistance to cracking); Flash point ensures safe heating ≥ 220°C.', clauseRef: 'IS 73 Table 1'},
    ],
    table: {
      caption: 'IS 73:2013 Viscosity Graded Paving Bitumen Specifications',
      headers: ['Property', 'VG-10', 'VG-20', 'VG-30', 'VG-40'],
      rows: [
        ['Absolute Viscosity @ 60°C (Poise)', '800–1200', '1600–2400', '2400–3600', '3200–4800'],
        ['Penetration @ 25°C (0.1 mm, min)', '80', '60', '45', '35'],
        ['Softening Point (R&B, min °C)', '40', '45', '47', '50'],
        ['Flash Point (min °C)', '220', '220', '220', '220'],
        ['Typical Application', 'Cold regions / Spray', 'Cold / High altitude', 'Most Indian Highways', 'Heavy Traffic / Hot'],
      ],
    },
    checkpoints: [
      {item: 'Verify bitumen grade certificate & viscosity test report per batch', tolerance: 'Match climate & traffic class', standard: 'IS 73:2013'},
      {item: 'Check Marshall stability and air voids of bituminous mix', tolerance: 'Stability ≥ 9 kN · Voids 3–5%', standard: 'MoRTH Table 500-11'},
      {item: 'Ensure bitumen heating temperature never exceeds flash-point margin', tolerance: '150–165°C for VG-30', standard: 'MoRTH Section 500'},
    ],
    diagramId: 'highway_camber_pavement',
    photoPlateId: 'highway_pavement',
    photoNote: 'Hot-mix bituminous concrete (VG-30 binder) being placed by asphalt paver and compacted by tandem steel rollers.',
    followUps: [
      'What are aggregate impact, crushing, and abrasion test limits per IS 2386?',
      'Explain flexible vs rigid highway pavement design per IRC:37 and IRC:58.',
      'What is highway camber and superelevation per IRC:73 and IRC:38?',
    ],
  },

  {
    id: 'surveying_total_station',
    title: 'Surveying Principles, Levelling & Total Station (IS / MoRTH)',
    discipline: 'Highway & Surveying',
    keywords: ['surveying', 'leveling', 'levelling', 'total station', 'theodolite', 'benchmark', 'reduced level', 'foresight', 'backsight', 'contour', 'chain', 'compass', 'bearing', 'traversing', 'edm', 'height of instrument', 'rise and fall'],
    codes: ['IS 1492', 'IS 7013', 'IRC:SP:19'],
    shortAnswer:
      'Surveying follows two fundamental principles: (1) working from the whole to the part (to prevent error accumulation) and (2) locating a new point by at least two measurements from fixed reference points. Levelling computes Reduced Levels (RL) using HI = BM + BS and RL = HI − FS (checked by ΣBS − ΣFS = Last RL − First RL), while a Total Station combines electronic theodolite and EDM to measure angles, slope distance, and 3D coordinates (N, E, Z).',
    detailedSummary:
      'Civil engineering site layout relies on geodetic/plane surveying, differential levelling (Height of Instrument or Rise & Fall method), and electronic Total Stations for accurate centerline, column grid, and elevation transfer.',
    keyPoints: [
      'Two fundamental principles: Work from whole to part; fix any point by at least two independent measurements.',
      'Height of Instrument (HI) = Known RL + Backsight (BS); New RL = HI − IS (or FS).',
      'Arithmetic check: ΣBS − ΣFS = Last RL − First RL (= ΣRise − ΣFall in Rise & Fall method).',
      'Combined curvature & refraction correction: C = −0.0673 D² (meters, where D is distance in km).',
    ],
    formula: 'HI = BM + BS  |  RL = HI - FS  |  ΣBS - ΣFS = Last RL - First RL',
    formulaVars: 'BM = Benchmark RL, BS = Backsight, FS = Foresight, IS = Intermediate Sight, D = sight distance (km)',
    isCitations: [
      {code: 'IRC:SP:19-2001', title: 'Manual for Survey, Investigation and Preparation of Road Projects', clauses: 'Section 3 & 4', keyProvision: 'Prescribes traverse closure accuracy, benchmark establishment, and cross-section levelling tolerances.'},
      {code: 'IS 1492 / IS 7013', title: 'Metric Surveying Chains & Levelling Staff Specifications', clauses: 'Standard Dimensions', keyProvision: 'Defines 20 m / 30 m metric chain links (200 mm per link) and 4 m folding levelling staff graduations (5 mm least count).'},
    ],
    steps: [
      {heading: 'Whole-to-Part Control Network', detail: 'Establish high-accuracy primary control stations/TBM around the entire site first, then subdivide into secondary grids so minor errors stay localized.', clauseRef: 'Surveying Principle 1'},
      {heading: 'Differential Levelling & Arithmetic Check', detail: 'Take Backsight (BS) on a known Benchmark (BM) to get HI, read Intermediate/Foresights (IS/FS), and always confirm ΣBS − ΣFS = Last RL − First RL.', clauseRef: 'Levelling Check'},
      {heading: 'Total Station Setup & Resection', detail: 'Center over station with optical/laser plummet, level the plate bubble, input station coordinates & prism constant, backsight orient, and stake out N, E, RL.', clauseRef: 'Total Station SOP'},
    ],
    table: {
      caption: 'Common Civil Surveying Instruments & Permissible Accuracy',
      headers: ['Instrument / Method', 'Measures', 'Least Count / Precision', 'Primary Site Use'],
      rows: [
        ['Auto Level + 4 m Staff', 'Elevation difference (RL)', '5 mm staff (1–2 mm/km)', 'Foundation, slab & road levels'],
        ['Electronic Total Station', 'Horizontal/Vertical angle + EDM', '1" to 5" / ±(2mm + 2ppm)', 'Column grids, highway alignment'],
        ['Transit Theodolite', 'Horizontal & vertical angles', '20 seconds (Vernier)', 'Traversing & curve setting'],
        ['DGPS / RTK Rover', 'Geodetic 3D coordinates', '±10–20 mm (RTK)', 'Large corridor & topographic surveys'],
      ],
    },
    checkpoints: [
      {item: 'Keep backsight and foresight lengths roughly equal during levelling', tolerance: 'Eliminates collimation, curvature & refraction error', standard: 'IRC:SP:19'},
      {item: 'Verify Total Station prism constant & backsight check before layout', tolerance: 'Closure ≤ ±3 mm for buildings', standard: 'Site QA/QC'},
      {item: 'Protect permanent site Temporary Benchmark (TBM) in concrete pillar', tolerance: 'Double-run check ≤ 12√K mm', standard: 'IRC:SP:19'},
    ],
    diagramId: 'highway_camber_pavement',
    photoPlateId: 'highway_pavement',
    photoNote: 'Electronic Total Station set up on tripod along a highway alignment checking centerline coordinates and finished road elevations.',
    followUps: [
      'What is highway camber and superelevation as per IRC:73 and IRC:38?',
      'Explain contour line properties and methods of contouring in surveying.',
      'How do you check column alignment and verticality on site?',
    ],
  },

  {
    id: 'rcc_column',
    title: 'RCC Column Reinforcement & Lateral Tie Detailing (IS 456 & IS 13920)',
    discipline: 'RCC & Structural',
    keywords: ['column', 'lateral tie', 'longitudinal reinforcement', 'short column', 'slender column', 'minimum steel column', 'column cover', 'helical', 'spiral column', 'eccentricity', '26.5.3', 'pedestal'],
    codes: ['IS 456:2000', 'IS 13920:2016', 'IS 1786:2008'],
    shortAnswer:
      'As per IS 456:2000 (Cl. 26.5.3), RCC column longitudinal steel must be between 0.8% and 6% of gross area Ag (capped at 4% where bars are lapped), using minimum 12 mm dia bars—at least 4 bars for rectangular and 6 for circular columns—with 40 mm clear cover. Lateral tie diameter is ≥ max(φmax/4, 6 mm) and pitch ≤ min(least dimension b, 16φmin, 300 mm); IS 13920 requires min 300 mm size, 135° hooks, and ≤ 100 mm confining pitch near joints.',
    detailedSummary:
      'Columns carry axial compression plus biaxial bending. Minimum 0.8% steel resists accidental eccentricity and creep, while capping at 4% at lapped zones prevents concreting honeycombing. A column is short when both lex/D and ley/b are < 12; otherwise it is slender and requires additional slenderness moments.',
    keyPoints: [
      'Longitudinal steel: 0.8% min to 6% max of Ag (4% practical max at lapped zones); min bar dia = 12 mm.',
      'Minimum bars: 4 (rectangular/square) and 6 (circular); nominal clear cover = 40 mm.',
      'Tie dia ≥ max(φmax/4, 6 mm); pitch ≤ min(b, 16φmin, 300 mm); seismic zone lo pitch ≤ 100 mm.',
      'Short column: lex/D < 12 and ley/b < 12; minimum eccentricity emin = max(L/500 + D/30, 20 mm).',
    ],
    formula: 'Pu = 0.4 fck·Ac + 0.67 fy·Asc  |  0.8% Ag ≤ Asc ≤ 6% Ag (4% lapped)',
    formulaVars: 'Ac = net concrete area (Ag - Asc), Asc = longitudinal steel area, Pu = factored axial load (for e ≤ 0.05D)',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 25.1.2, 26.5.3 & 39.3', keyProvision: 'Specifies column steel limits (0.8–6%), short vs slender ratio (12), min eccentricity, and lateral tie pitch.'},
      {code: 'IS 13920:2016', title: 'Ductile Design and Detailing of RC Structures', clauses: 'Cl. 7.1, 7.2 & 7.4', keyProvision: 'Mandates min 300 mm dimension, mid-half lap splice zone, 135° hooks, and special confining hoops over length lo.'},
    ],
    steps: [
      {heading: 'Longitudinal Reinforcement Limits', detail: 'Provide 0.8% to 6% of gross area Ag (≤ 4% at laps) using ≥ 12 mm bars, min 4 bars in rectangular and 6 in circular sections, perimeter spacing ≤ 300 mm.', clauseRef: 'IS 456 Cl. 26.5.3.1'},
      {heading: 'Short vs Slender Column & Eccentricity', detail: 'Classify as short if lex/D < 12 and ley/b < 12. Always design for min eccentricity emin = max(L/500 + D/30, 20 mm).', clauseRef: 'IS 456 Cl. 25.1.2 & 25.4'},
      {heading: 'Lateral Ties & Seismic Confinement', detail: 'Use tie dia ≥ max(φmax/4, 6 mm) at pitch ≤ min(b, 16φmin, 300 mm). In seismic zones, provide 135° hooks at ≤ 100 mm over end confining length lo = max(D, H/6, 450 mm).', clauseRef: 'IS 456 Cl. 26.5.3.2 & IS 13920 Cl. 7.4'},
    ],
    table: {
      caption: 'RCC Column Design & Detailing Limits (IS 456 & IS 13920)',
      headers: ['Parameter', 'IS 456:2000', 'IS 13920:2016 (Seismic)'],
      rows: [
        ['Longitudinal Steel (% Ag)', '0.8% to 6.0% (4% lapped)', '0.8% to 4.0%'],
        ['Min Bar Dia & Count', '12 mm (4 Rect / 6 Circ)', '12 mm (4 Rect / 6 Circ)'],
        ['Clear Cover', '40 mm', '40 mm'],
        ['Min Column Width', '200 mm (practical)', '300 mm (or 20× beam φ)'],
        ['End Confining Tie Pitch', 'min(b, 16φmin, 300 mm)', 'min(b/4, 6φmin, 100 mm)'],
      ],
    },
    checkpoints: [
      {item: 'Verify 40 mm cover blocks on all four vertical faces before closing shuttering', tolerance: '+10 mm / -0 mm', standard: 'IS 456 Cl. 26.4'},
      {item: 'Check that longitudinal lap splices occur strictly in the middle half of column height', tolerance: '≤ 50% bars lapped at one section', standard: 'IS 13920 Cl. 7.2.1'},
      {item: 'Inspect 135-degree hook extensions on closed ties & crossties', tolerance: '≥ max(6db, 65 mm)', standard: 'IS 13920 Cl. 7.3'},
    ],
    diagramId: 'rcc_column_detail',
    photoPlateId: 'rcc_rebar',
    photoNote: 'Field RCC column rebar cage showing vertical TMT bars, closely spaced seismic confining ties, and formwork alignment.',
    followUps: [
      'Explain strong-column weak-beam check (1.4 ratio) per IS 13920:2016.',
      'What are lap length and development length rules per IS 456 Cl. 26.2?',
      'How do you design shear stirrups for an RCC beam per IS 456 Cl. 40?',
    ],
  },

  {
    id: 'rcc_beam_flexure',
    title: 'RCC Beam Singly vs Doubly Reinforced & Stress Block (IS 456 Cl. 38)',
    discipline: 'RCC & Structural',
    keywords: ['beam', 'singly reinforced', 'doubly reinforced', 'under reinforced', 'over reinforced', 'balanced section', 'neutral axis', 'xu max', 'stress block', 'lever arm', 'moment of resistance', '38.1', 'flexure', 'minimum steel beam', 'maximum steel beam', 'side face'],
    codes: ['IS 456:2000'],
    shortAnswer:
      'In IS 456:2000 Limit State flexural design (Cl. 38.1), an under-reinforced singly reinforced beam (xu < xu,max) is always preferred because tension steel yields first, giving ductile warning before concrete crushes at ultimate strain 0.0035. Limiting neutral axis depth xu,max/d is 0.53 (Fe250), 0.48 (Fe415), and 0.46 (Fe500); if factored moment Mu exceeds Mu,lim and depth is restricted, compression steel is added to form a doubly reinforced beam.',
    detailedSummary:
      'IS 456 adopts a rectangular-parabolic concrete stress block with peak design stress 0.446 fck, total compressive force C = 0.36 fck·b·xu acting at 0.42 xu from the compression fiber, and lever arm z = d − 0.42 xu. Tension reinforcement must stay between Ast,min = 0.85bd/fy and Ast,max = 0.04 bD.',
    keyPoints: [
      'Max concrete compression strain = 0.0035; minimum tension steel strain at failure = 0.002 + 0.87 fy / Es.',
      'xu,max/d = 0.53 (Fe250), 0.48 (Fe415), 0.46 (Fe500) | Mu,lim = 0.138 fck·bd² (Fe415) & 0.133 fck·bd² (Fe500).',
      'Beam tension steel limits: Ast,min = 0.85 bd / fy; Ast,max = 4% of gross area bD (same max 4% for Asc).',
      'Side face reinforcement: Provide 0.1% of web area on both faces when beam depth D > 750 mm (> 450 mm if torsion).',
    ],
    formula: 'C = 0.36 fck·b·xu = 0.87 fy·Ast  |  Mu = 0.87 fy·Ast·(d - 0.42 xu)',
    formulaVars: 'b = beam width, d = effective depth, xu = neutral axis depth, fck = concrete grade, fy = steel yield strength',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 38.1, Cl. 26.5.1 & Annex G', keyProvision: 'Defines limit state flexure assumptions, xu,max/d values, Mu,lim, and min/max beam reinforcement limits.'},
    ],
    steps: [
      {heading: 'Under-Reinforced vs Over-Reinforced', detail: 'Under-reinforced sections (xu < xu,max) fail ductilely by steel yielding with visible cracking; over-reinforced sections (xu > xu,max) fail suddenly by brittle concrete crushing and are prohibited by IS 456.', clauseRef: 'IS 456 Cl. 38.1'},
      {heading: 'Singly vs Doubly Reinforced Trigger', detail: 'Compare applied factored moment Mu with limiting moment Mu,lim (0.133 fck·bd² for Fe500). If Mu > Mu,lim and depth cannot be increased, add compression steel Asc and extra tension steel Ast2.', clauseRef: 'IS 456 Annex G'},
      {heading: 'Minimum, Maximum & Side-Face Steel', detail: 'Maintain Ast ≥ 0.85bd/fy, Ast ≤ 0.04bD, nominal clear cover 25 mm (mild) / 30 mm (moderate), and 0.1% side-face bars when overall depth exceeds 750 mm.', clauseRef: 'IS 456 Cl. 26.5.1'},
    ],
    table: {
      caption: 'IS 456:2000 Limiting Flexural Constants by Steel Grade',
      headers: ['Steel Grade', 'xu,max / d', 'Mu,lim / (fck·b·d²)', 'Lever Arm z/d'],
      rows: [
        ['Fe 250 (Mild)', '0.53', '0.148', '0.777'],
        ['Fe 415 (HYSD)', '0.48', '0.138', '0.798'],
        ['Fe 500 (TMT)', '0.46', '0.133', '0.807'],
        ['Fe 550 (TMT)', '0.44', '0.129', '0.815'],
      ],
    },
    checkpoints: [
      {item: 'Verify beam bottom clear cover and horizontal bar spacing for vibrator entry', tolerance: 'Cover ≥ 25 mm · Spacing ≥ max(φ, agg+5 mm)', standard: 'IS 456 Cl. 26.3'},
      {item: 'Check curtailment & anchorage length of top negative steel over supports', tolerance: 'Extend ≥ Ld beyond face of support', standard: 'IS 456 Cl. 26.2.3'},
      {item: 'Confirm side-face skin reinforcement in deep beams (> 750 mm)', tolerance: '0.1% web area @ ≤ 300 mm pitch', standard: 'IS 456 Cl. 26.5.1.3'},
    ],
    diagramId: 'rcc_beam_stress',
    photoPlateId: 'rcc_rebar',
    photoNote: 'RCC beam main longitudinal reinforcement and closed shear stirrups framing into a column joint cage.',
    followUps: [
      'How do you design vertical shear stirrups in an RCC beam per IS 456 Cl. 40?',
      'What are the span-to-depth deflection control ratios per IS 456 Cl. 23.2.1?',
      'Explain ductile beam detailing near column supports per IS 13920:2016.',
    ],
  },

  {
    id: 'beam_shear_stirrups',
    title: 'RCC Beam Shear Design & Stirrup Spacing (IS 456 Cl. 40)',
    discipline: 'RCC & Structural',
    keywords: ['shear', 'stirrup', 'stirrups', 'tau v', 'tau c', 'nominal shear', 'diagonal tension', 'shear reinforcement', 'sv', 'torsion', 'cl 40', 'cl. 40', '26.5.1.6'],
    codes: ['IS 456:2000', 'IS 13920:2016'],
    shortAnswer:
      'In IS 456:2000 (Cl. 40), nominal shear stress τv = Vu/(bd) is compared against concrete design shear strength τc (Table 19) and maximum shear stress τc,max (Table 20). If τv > τc,max, the section must be enlarged; if τc < τv ≤ τc,max, vertical stirrups are designed for balance shear Vus = Vu − τc·bd with maximum spacing ≤ min(0.75d, 300 mm). Even when τv < τc, minimum shear stirrups satisfying Asv/(b·sv) ≥ 0.4/(0.87 fy) are mandatory.',
    detailedSummary:
      'Shear causes diagonal tension cracking at ~45° near beam supports. Vertical closed stirrups (and bent-up bars up to 50% of Vus) intercept diagonal cracks and confine the beam core, with closer spacing near column faces in seismic frames.',
    keyPoints: [
      'Nominal shear stress τv = Vu / (b·d); check τv ≤ τc,max (Table 20: 2.8 MPa M20, 3.1 MPa M25, 3.5 MPa M30).',
      'Balance shear carried by stirrups: Vus = Vu − τc·b·d = (0.87 fy · Asv · d) / sv.',
      'Minimum shear steel: Asv / (b·sv) ≥ 0.4 / (0.87 fy); maximum vertical stirrup spacing sv ≤ min(0.75d, 300 mm).',
      'Seismic plastic hinge zone (2d from column face, IS 13920): sv ≤ min(d/4, 8db, 100 mm); first stirrup at 50 mm.',
    ],
    formula: 'τv = Vu/(b·d)  |  sv = (0.87 fy · Asv · d) / Vus  |  sv,max = min(0.75d, 300 mm)',
    formulaVars: 'Vu = factored shear (N), Asv = total cross-sectional area of stirrup legs (mm²), sv = center-to-center spacing (mm)',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 40.1–40.4, Table 19 & 20, Cl. 26.5.1.6', keyProvision: 'Governs nominal shear stress, design shear strength τc, max shear τc,max, and minimum/maximum stirrup spacing.'},
      {code: 'IS 13920:2016', title: 'Ductile Design and Detailing of RC Structures', clauses: 'Cl. 6.3.5', keyProvision: 'Requires closed 135° hoops spaced at ≤ min(d/4, 8db, 100 mm) over 2d end zones.'},
    ],
    steps: [
      {heading: 'Compute Nominal Shear Stress τv', detail: 'Calculate τv = Vu / (b·d) at critical section (at distance d from support face for normal compression support).', clauseRef: 'IS 456 Cl. 40.1 & 22.6.2'},
      {heading: 'Check Maximum Shear Stress τc,max', detail: 'Verify τv ≤ τc,max from Table 20 to prevent diagonal compression crushing of the concrete web. If exceeded, increase b or d or concrete grade.', clauseRef: 'IS 456 Cl. 40.2.3'},
      {heading: 'Design Vertical Stirrup Spacing sv', detail: 'Find τc from Table 19 using pt = 100Ast/bd. Compute Vus = Vu − τc·bd and sv = 0.87fy·Asv·d / Vus, subject to min shear steel and sv ≤ min(0.75d, 300 mm).', clauseRef: 'IS 456 Cl. 40.4 & 26.5.1.6'},
    ],
    table: {
      caption: 'Maximum Shear Stress τc,max (IS 456:2000 Table 20)',
      headers: ['Concrete Grade', 'M20', 'M25', 'M30', 'M35', 'M40 & above'],
      rows: [
        ['τc,max (N/mm²)', '2.8', '3.1', '3.5', '3.7', '4.0'],
      ],
    },
    checkpoints: [
      {item: 'Verify first stirrup starts at 50 mm from column face and hooks alternate corners', tolerance: '135° hook + ≥ 6db (65 mm) tail', standard: 'IS 13920 Cl. 6.3.5'},
      {item: 'Check close stirrup spacing is maintained across full 2d end zone at both beam ends', tolerance: '≤ min(d/4, 8db, 100 mm)', standard: 'IS 13920 Cl. 6.3.5'},
      {item: 'Confirm stirrup diameter ≥ 8 mm for seismic frames', tolerance: 'No 6 mm links in seismic zones III–V', standard: 'IS 13920 Cl. 6.3.5'},
    ],
    diagramId: 'ductile_joint',
    photoPlateId: 'rcc_rebar',
    photoNote: 'Closed beam shear stirrups with 135-degree seismic hooks closely spaced near the column junction.',
    followUps: [
      'Explain singly vs doubly reinforced RCC beam design per IS 456 Cl. 38.',
      'What are strong-column weak-beam rules in IS 13920:2016?',
      'How do you calculate stirrup cutting length in a Bar Bending Schedule (IS 2502)?',
    ],
  },

  {
    id: 'rcc_slab',
    title: 'One-Way vs Two-Way RCC Slab, Cranked Bars & Deflection (IS 456 Cl. 24)',
    discipline: 'RCC & Structural',
    keywords: ['one way slab', 'two way slab', 'one-way', 'two-way', 'slab', 'crank', 'bent up bar', 'bent-up', 'distribution steel', 'torsion reinforcement', 'span to depth', 'l/d ratio', 'deflection', 'cantilever slab', 'chair bar'],
    codes: ['IS 456:2000', 'IS 2502:1963'],
    shortAnswer:
      'As per IS 456:2000 (Cl. 24 & Annex D), a slab is One-Way if Ly/Lx ≥ 2 (bends primarily along shorter span Lx, with main steel along Lx and distribution steel along Ly) and Two-Way if Ly/Lx < 2 (bends in both directions, requiring main steel both ways plus corner torsion mesh). Minimum slab steel is 0.12% (HYSD) or 0.15% (mild), nominal cover is 20 mm, max bar dia is D/8, and basic span-to-effective-depth ratios are 7 (cantilever), 20 (simply supported), and 26 (continuous).',
    detailedSummary:
      'Floor slabs control serviceability deflection through IS 456 Cl. 23.2.1 basic L/d ratios modified for steel tension percentage. Alternate bottom bars are cranked upward at 45° at 0.15L–0.25L near supports to resist negative hogging moments and shear.',
    keyPoints: [
      'One-Way: Ly/Lx ≥ 2 (main bars along shorter span Lx); Two-Way: Ly/Lx < 2 (main bars in both X & Y).',
      'Basic Span/d ratios (spans ≤ 10 m): Cantilever = 7, Simply Supported = 20, Continuous = 26.',
      'Min steel = 0.12% bD (Fe415/Fe500) or 0.15% (Fe250); Max bar dia ≤ Slab thickness / 8.',
      'Max bar spacing: Main steel ≤ min(3d, 300 mm); Distribution steel ≤ min(5d, 450 mm); Clear cover = 20 mm.',
    ],
    formula: 'One-Way: Ly / Lx ≥ 2  |  Two-Way: Ly / Lx < 2  |  Crank Extra Length (45°) = 0.42 × D',
    formulaVars: 'Ly = longer effective span, Lx = shorter effective span, D = overall slab depth minus top/bottom cover',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 23.2.1, Cl. 24.4, Cl. 26.5.2 & Annex D', keyProvision: 'Defines one-way/two-way aspect ratio, basic L/d deflection limits, min steel 0.12%, spacing, and corner torsion mesh.'},
    ],
    steps: [
      {heading: 'Slab Classification (Aspect Ratio)', detail: 'Check ratio of longer span Ly to shorter span Lx. If Ly/Lx ≥ 2, load travels mostly along shorter span (One-Way); if Ly/Lx < 2, load disperses orthogonally in both directions (Two-Way).', clauseRef: 'IS 456 Annex D'},
      {heading: 'Depth Selection & Deflection Control', detail: 'Check effective depth d using basic L/d ratios (7 cantilever, 20 simply supported, 26 continuous) multiplied by tension steel modification factor kt (Fig. 4).', clauseRef: 'IS 456 Cl. 23.2.1'},
      {heading: 'Reinforcement, Cranked Bars & Torsion Mesh', detail: 'Place shorter-span main bars at the lowest layer (largest effective depth). Crank alternate bars at 45° near supports, and provide top & bottom torsion mats over Lx/5 × Lx/5 at discontinuous two-way corners.', clauseRef: 'IS 456 Cl. 26.5.2 & Annex D-1.8'},
    ],
    table: {
      caption: 'One-Way vs Two-Way RCC Slab Detailing Summary (IS 456:2000)',
      headers: ['Parameter', 'One-Way Slab', 'Two-Way Slab'],
      rows: [
        ['Span Ratio (Ly / Lx)', '≥ 2.0', '< 2.0'],
        ['Main Bending Steel', 'Along shorter span Lx only', 'Along both Lx and Ly'],
        ['Min Steel (HYSD Fe415/500)', '0.12% of gross area bD', '0.12% of gross area bD'],
        ['Max Main Bar Spacing', 'min(3d, 300 mm)', 'min(3d, 300 mm)'],
        ['Corner Torsion Mesh', 'Not required', '0.75 × Astx over Lx/5 × Lx/5'],
      ],
    },
    checkpoints: [
      {item: 'Verify shorter-span main bars are placed below longer-span bars in bottom mesh', tolerance: 'Ensures max effective depth d along critical span', standard: 'IS 456 Annex D'},
      {item: 'Check steel spacer chairs (12 mm φ @ 1 m c/c) support top cranked mesh', tolerance: 'Prevents sagging under worker foot traffic', standard: 'Site QA/QC'},
      {item: 'Inspect 20 mm precast mortar cover blocks below bottom mesh', tolerance: '20 mm (+5/-0 mm)', standard: 'IS 456 Table 16'},
    ],
    diagramId: 'rcc_slab_detail',
    photoPlateId: 'rcc_slab_mesh',
    photoNote: 'Two-way RCC slab reinforcement grid showing bottom & top cranked TMT bars, steel chairs, and precast 20 mm cover blocks.',
    followUps: [
      'What are minimum clear cover requirements for all structural elements per IS 456 Table 16?',
      'How do you calculate cranked bar cutting length in BBS per IS 2502?',
      'What is the minimum formwork stripping time for slabs and beams per IS 456 Cl. 11.3?',
    ],
  },

  {
    id: 'nominal_clear_cover',
    title: 'Minimum Nominal Clear Cover & Exposure Conditions (IS 456 Table 16)',
    discipline: 'RCC & Structural',
    keywords: ['clear cover', 'nominal cover', 'cover block', 'effective cover', 'table 16', 'exposure condition', 'mild', 'moderate', 'severe', 'very severe', 'extreme', 'fire resistance'],
    codes: ['IS 456:2000'],
    shortAnswer:
      'Nominal clear cover is the concrete thickness from the outer concrete surface to the outermost reinforcement (including stirrups/links) to protect steel against corrosion and fire. Per IS 456:2000 (Table 16 & Cl. 26.4), standard minimum clear cover is 20 mm for Slabs, 25 mm for Beams, 40 mm for Columns, and 50 mm for Footings/Foundations (75 mm if cast directly against soil); by exposure condition it is 20 (Mild), 30 (Moderate), 45 (Severe), 50 (Very Severe), and 75 mm (Extreme).',
    detailedSummary:
      'Adequate clear cover ensures alkaline passivation of TMT steel, achieves fire rating (Table 16A), and allows concrete to bond around bars without honeycombing. Cover must never be less than the bar diameter itself.',
    keyPoints: [
      'By Element (Mild/Normal): Slab = 20 mm, Beam = 25 mm, Column = 40 mm, Footing = 50 mm (75 mm against earth).',
      'By Exposure (Table 16): Mild 20 mm, Moderate 30 mm, Severe 45 mm, Very Severe 50 mm, Extreme 75 mm.',
      'Effective Cover = Clear Cover + Stirrup Dia + (Main Bar Dia / 2); Effective Depth d = D − Effective Cover.',
      'Water Tanks (IS 3370): 45 mm minimum cover on water-retaining faces.',
    ],
    formula: 'Effective Cover = Clear Cover + φstirrup + (φmain / 2)  |  d = D - Effective Cover',
    formulaVars: 'D = overall depth, d = effective depth to tension steel centroid',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 26.4, Table 16 & Table 16A', keyProvision: 'Mandates minimum nominal cover for durability across five exposure classes and 0.5–4 hour fire resistance.'},
    ],
    steps: [
      {heading: 'Element-Wise Site Thumb Rules', detail: 'Adopt 20 mm for slabs (15 mm permitted in mild exposure for bars ≤ 12 mm), 25 mm for beams (30 mm moderate), 40 mm for columns (25 mm only if width ≤ 200 mm & bars ≤ 12 mm), and 50 mm for footings.', clauseRef: 'IS 456 Cl. 26.4.2'},
      {heading: 'Exposure Condition Override', detail: 'In coastal/industrial environments, Table 16 governs: Moderate (30 mm, min M25), Severe (45 mm, min M30), Very Severe (50 mm, min M35), and Extreme tidal/splash zone (75 mm, min M40).', clauseRef: 'IS 456 Table 5 & 16'},
      {heading: 'Quality of Cover Blocks', detail: 'Always use high-strength precast cement-mortar/fiber-concrete cover blocks matching structural concrete grade; never use broken brickbats or wooden pieces.', clauseRef: 'Site QA/QC'},
    ],
    table: {
      caption: 'IS 456:2000 Table 16 & Table 5 — Durability Cover & Concrete Grade',
      headers: ['Exposure Class', 'Min Clear Cover (mm)', 'Min RCC Grade', 'Max w/c Ratio'],
      rows: [
        ['Mild (Sheltered)', '20 (Col 40 / Ftg 50)', 'M20', '0.55'],
        ['Moderate (Rain / Coastal shelter)', '30', 'M25', '0.50'],
        ['Severe (Coastal / Alternate wet-dry)', '45', 'M30', '0.45'],
        ['Very Severe (Sea spray / Chemicals)', '50', 'M35', '0.45'],
        ['Extreme (Tidal zone / Direct aggressive)', '75', 'M40', '0.40'],
      ],
    },
    checkpoints: [
      {item: 'Check cover block grade & spacing (max 1.0 m c/c in slabs and beam soffits)', tolerance: '+10 mm / -0 mm tolerance', standard: 'IS 456 Cl. 26.4'},
      {item: 'Verify cover is measured to outermost tie/stirrup, NOT main bar', tolerance: 'Zero negative tolerance', standard: 'IS 456 Cl. 26.4.1'},
    ],
    diagramId: 'cover_curing_formwork',
    photoPlateId: 'rcc_slab_mesh',
    photoNote: 'Precast cement-mortar cover blocks positioned beneath slab mesh on plywood shuttering prior to concrete placement.',
    followUps: [
      'What are formwork stripping times and minimum curing periods per IS 456?',
      'Explain water-cement ratio and minimum cement content per IS 456 Table 5.',
      'What is the difference between clear cover and effective cover?',
    ],
  },

  {
    id: 'development_lap_bbs',
    title: 'Development Length (Ld), Lap Splices & Bar Bending Schedule (IS 456 & IS 2502)',
    discipline: 'RCC & Structural',
    keywords: ['development length', 'lap length', 'lap splice', 'bar bending schedule', 'bbs', 'unit weight of steel', 'd2/162', 'bend deduction', 'hook length', 'cutting length', 'joggle', 'bond stress', 'tau bd', 'anchorage', 'coupler', 'is 2502', '26.2'],
    codes: ['IS 456:2000', 'IS 2502:1963'],
    shortAnswer:
      'Development length Ld = (φ·σs)/(4·τbd) is the minimum embedment needed to safely transfer bar stress into concrete without pull-out (≈ 47φ–50φ for Fe500 in M25). As per IS 456 Cl. 26.2.5, lap length is ≥ max(Ld, 30φ) in flexural tension, ≥ max(2Ld, 30φ) in direct tension, and ≥ max(Ld, 24φ) in compression; bars > 36 mm must not be lapped. For BBS (IS 2502), steel unit weight is D²/162.2 kg/m and bend deductions are 1d (45°), 2d (90°), 3d (135°), and 4d (180°).',
    detailedSummary:
      'Proper bond, staggered lapping in low-moment zones, and accurate Bar Bending Schedules prevent steel wastage and pull-out failure. Design bond stress τbd (IS 456 Cl. 26.2.1.1) is increased by 60% for deformed HYSD/TMT bars and an additional 25% for bars in compression.',
    keyPoints: [
      'Ld = (φ · 0.87 fy) / (4 · τbd); τbd (plain tension) = 1.2 (M20), 1.4 (M25), 1.5 (M30); ×1.6 for HYSD, ×1.25 for compression.',
      'Lap rules: Flexural tension ≥ max(Ld, 30φ); Compression ≥ max(Ld, 24φ); No lapping for bars > 36 mm (use couplers/welding).',
      'Unit weight of steel bar (kg/m) = D² / 162.2 (e.g., 8mm=0.395, 10mm=0.617, 12mm=0.888, 16mm=1.58, 20mm=2.47 kg/m).',
      'BBS Bend deductions: 45° = 1d, 90° = 2d, 135° = 3d, 180° = 4d; 135° seismic hook allowance = 10d (or 9d–12d).',
    ],
    formula: 'Ld = (φ · 0.87 fy) / (4 · τbd)  |  Unit Weight = D² / 162.2 kg/m',
    formulaVars: 'φ or D = bar diameter (mm), τbd = modified design bond stress (MPa), fy = characteristic steel strength',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 26.2.1 & Cl. 26.2.5', keyProvision: 'Specifies development length formula, bond stress increments (+60% HYSD, +25% compression), and lap splice rules.'},
      {code: 'IS 2502:1963', title: 'Bending and Fixing of Bars for Concrete Reinforcement', clauses: 'Table 1 & Cl. 5', keyProvision: 'Standardizes BBS shape codes, bend allowances, hook dimensions, and cutting length calculations.'},
    ],
    steps: [
      {heading: 'Development Length & Bond Stress', detail: 'Compute Ld = (0.87 fy · φ) / (4 τbd). For M25 concrete and Fe500 TMT in tension: τbd = 1.4 × 1.6 = 2.24 MPa ⇒ Ld ≈ 48.5 φ (commonly 50d on site).', clauseRef: 'IS 456 Cl. 26.2.1'},
      {heading: 'Where to Locate Lap Splices', detail: 'Lap bars away from maximum bending moment zones: middle-half of column height, mid-span for beam top bars, and near L/3–L/4 for beam bottom bars. Stagger so ≤ 50% bars lap at one section.', clauseRef: 'IS 456 Cl. 26.2.5 & IS 13920'},
      {heading: 'Bar Bending Schedule (BBS) Cutting Length', detail: 'For a rectangular closed stirrup of inner dimensions A × B with 135° hooks: Cutting Length = 2(A + B) + 2(10d) − 3(2d for 90°) − 2(3d for 135°). Multiply total length by D²/162.2 for tonnage.', clauseRef: 'IS 2502:1963'},
    ],
    table: {
      caption: 'Standard TMT Bar Unit Weight & Approximate Tension Ld (Fe500, M25)',
      headers: ['Bar Dia (mm)', 'Unit Weight (kg/m)', '12 m Bar Weight (kg)', 'Approx Tension Ld (~49φ)'],
      rows: [
        ['8 mm', '0.395', '4.74', '395 mm'],
        ['10 mm', '0.617', '7.40', '490 mm'],
        ['12 mm', '0.888', '10.66', '590 mm'],
        ['16 mm', '1.578', '18.94', '785 mm'],
        ['20 mm', '2.466', '29.59', '980 mm'],
        ['25 mm', '3.853', '46.24', '1225 mm'],
      ],
    },
    checkpoints: [
      {item: 'Verify cranked joggle slope at lap splices does not exceed 1:6', tolerance: 'Slope ≤ 1 in 6', standard: 'IS 456 Cl. 26.2.5'},
      {item: 'Confirm mechanical couplers or full-strength butt welds are used for bars > 36 mm', tolerance: 'No lapping > 36 mm dia', standard: 'IS 456 Cl. 26.2.5.1'},
      {item: 'Check lap spacing when two laps occur side-by-side', tolerance: 'Stagger center-to-center by ≥ 1.3 Ld', standard: 'IS 456 Cl. 26.2.5'},
    ],
    diagramId: 'bbs_lap_length',
    photoPlateId: 'rcc_rebar',
    photoNote: 'Site steel cage showing properly anchored TMT main bars, closed stirrups, and binding wire ties.',
    followUps: [
      'Compare Fe 500 vs Fe 500D vs Fe 550D TMT steel bars per IS 1786:2008.',
      'What are RCC column reinforcement and confining tie rules per IS 456 & IS 13920?',
      'How do you measure brickwork and plastering deductions per IS 1200?',
    ],
  },

  {
    id: 'ductile_detailing',
    title: 'Seismic Ductile Detailing & Strong-Column Weak-Beam (IS 13920:2016)',
    discipline: 'RCC & Structural',
    keywords: ['ductile', 'is 13920', '13920', 'strong column weak beam', 'beam column joint', 'beam-column', 'plastic hinge', 'confining reinforcement', '135 degree', 'shear wall', 'boundary element'],
    codes: ['IS 13920:2016', 'IS 1893 (Part 1):2016'],
    shortAnswer:
      'IS 13920:2016 ensures earthquake ductility so frames absorb energy by forming plastic hinges in beams rather than collapsing columns. Key mandates include the Strong-Column Weak-Beam ratio (ΣMc ≥ 1.4 × ΣMb), minimum column width 300 mm, minimum beam width 200 mm, 135° closed hoops with 6db (≥ 65 mm) extensions, close confining spacing (≤ 100 mm) over column end zones lo and beam 2d hinge zones, and continuous joint hoops.',
    detailedSummary:
      'Ductile detailing is mandatory for all RC buildings in Seismic Zones III, IV, and V (and important buildings in Zone II). It prevents brittle shear failure, bar buckling, and anchorage pull-out during cyclic earthquake reversals.',
    keyPoints: [
      'Strong-Column Weak-Beam (Cl. 7.2.1): ΣMc ≥ 1.4 × ΣMb at every beam-column joint.',
      'Beams (Cl. 6): Min width 200 mm, width/depth ≥ 0.3, top/bottom steel ≤ 2.5%, positive steel at joint ≥ 50% negative steel.',
      'Columns (Cl. 7): Min dimension 300 mm (or 20× beam bar dia); lap strictly in middle half; confining pitch ≤ 100 mm.',
      'Hooks & Joints: All stirrups/ties must have 135° hooks (ext ≥ 6db, min 65 mm) and continue inside beam-column joint core.',
    ],
    formula: 'ΣMc ≥ 1.4 × ΣMb  |  lo ≥ max(D, Hclear/6, 450 mm)  |  sc ≤ min(b/4, 6φmin, 100 mm)',
    formulaVars: 'ΣMc = sum of column hogging/sagging moment capacities at joint, ΣMb = sum of beam moment capacities',
    isCitations: [
      {code: 'IS 13920:2016', title: 'Ductile Design and Detailing of RC Structures Subjected to Seismic Forces', clauses: 'Cl. 6, Cl. 7, Cl. 9 & Cl. 10', keyProvision: 'Mandates 1.4 strong-column ratio, 135° hooks, plastic hinge confinement, joint shear checks, and shear wall boundary elements.'},
      {code: 'IS 1893 (Part 1):2016', title: 'Criteria for Earthquake Resistant Design of Structures', clauses: 'Cl. 4.3 & Table 9', keyProvision: 'Grants Response Reduction Factor R = 5.0 (SMRF) only when IS 13920 ductile detailing is strictly followed.'},
    ],
    steps: [
      {heading: 'Strong-Column Weak-Beam Hierarchy', detail: 'Ensure columns meeting at a joint have at least 1.4 times the flexural capacity of framing beams so hinges form safely in beams first.', clauseRef: 'IS 13920 Cl. 7.2.1'},
      {heading: 'Ductile Beam End Confinement', detail: 'Provide ≥ 2 continuous bars top and bottom, positive steel ≥ 50% of negative steel at joint face, and closed 135° stirrups at ≤ min(d/4, 8db, 100 mm) over 2d from column faces.', clauseRef: 'IS 13920 Cl. 6.2 & 6.3'},
      {heading: 'Joint Core Anchorage & Confinement', detail: 'Anchor exterior beam bars past inner column face by Ld + 10db (90° bend) and run column confining ties continuously through the beam-column joint.', clauseRef: 'IS 13920 Cl. 9.1'},
    ],
    table: {
      caption: 'Mandatory IS 13920:2016 Seismic Detailing Limits',
      headers: ['Member / Detail', 'Mandatory Requirement', 'IS 13920 Clause'],
      rows: [
        ['Strong-Column Weak-Beam', 'ΣMc ≥ 1.4 × ΣMb', 'Cl. 7.2.1'],
        ['Min Concrete Grade (Zones III–V)', 'M20 (M25 if > 15 m tall)', 'Cl. 5.2'],
        ['Min Column Dimension', '300 mm or 20× beam bar dia', 'Cl. 7.1.1'],
        ['Min Beam Width', '200 mm (b/D ≥ 0.3)', 'Cl. 6.1'],
        ['Stirrup / Tie Hook', '135° bend + max(6db, 65 mm)', 'Cl. 6.3.5 / 7.3'],
      ],
    },
    checkpoints: [
      {item: 'Verify NO lap splices in beams within 2d of column face', tolerance: 'Laps strictly outside hinge zone', standard: 'IS 13920 Cl. 6.2.6'},
      {item: 'Confirm confining hoops are installed inside beam-column joint core before pouring', tolerance: 'Pitch ≤ 100 mm (or 150 mm if confined on 4 sides)', standard: 'IS 13920 Cl. 9.1'},
      {item: 'Ensure ductile Fe 500D or Fe 550D TMT bars are used in seismic zones', tolerance: 'Min elongation ≥ 16% / 14.5%', standard: 'IS 1786 / IS 13920'},
    ],
    diagramId: 'ductile_joint',
    photoPlateId: 'rcc_rebar',
    photoNote: 'Beam-column joint rebar cage exhibiting continuous confining links through the joint core and 135-degree seismic hooks.',
    followUps: [
      'Explain seismic zones of India and base shear formula (VB = Ah × W) per IS 1893:2016.',
      'Compare Fe 500 vs Fe 500D vs Fe 550D TMT steel bars per IS 1786:2008.',
      'What are lateral drift limits for tall buildings per IS 16700?',
    ],
  },

  {
    id: 'seismic_is1893',
    title: 'Earthquake Zones, Base Shear & Soft Storey (IS 1893 Part 1:2016)',
    discipline: 'RCC & Structural',
    keywords: ['earthquake', 'seismic', 'base shear', 'is 1893', '1893', 'zone factor', 'response reduction', 'soft storey', 'storey drift', 'natural period', 'liquefaction', 'smrf', 'omrf', 'importance factor'],
    codes: ['IS 1893 (Part 1):2016', 'IS 16700:2023'],
    shortAnswer:
      'IS 1893 (Part 1):2016 divides India into four seismic zones—II (Z=0.10), III (Z=0.16), IV (Z=0.24), and V (Z=0.36). Design Seismic Base Shear is VB = Ah × W, where Ah = (Z/2)·(I/R)·(Sa/g) and W is seismic weight (DL + 25% LL for LL ≤ 3 kN/m² or 50% LL for LL > 3 kN/m²). Inter-storey drift must not exceed 0.004 × storey height, and a Soft Storey has lateral stiffness < 70% of the storey above.',
    detailedSummary:
      'Base shear VB is distributed vertically to each floor in proportion to Wi·hi², meaning upper floors experience larger lateral forces. Ductile SMRF frames receive R = 5.0 while OMRF frames get R = 3.0 (prohibited in Zones III–V).',
    keyPoints: [
      'Zone factors Z: Zone II = 0.10, Zone III = 0.16, Zone IV = 0.24, Zone V = 0.36 (Zone I merged into II).',
      'Design horizontal seismic coefficient: Ah = (Z/2) × (I/R) × (Sa/g); Base Shear VB = Ah × W.',
      'Importance Factor I: 1.0 (regular), 1.2 (residential > 200 people), 1.5 (hospitals/schools/emergency).',
      'Max storey drift ≤ 0.004 h (Cl. 7.11.1); Fundamental period Ta = 0.075 h^0.75 (bare RC frame) or 0.09h/√d (infilled).',
    ],
    formula: 'VB = Ah × W  |  Ah = (Z / 2) × (I / R) × (Sa / g)  |  Qi = VB · (Wi·hi²) / Σ(Wj·hj²)',
    formulaVars: 'Z = zone factor, I = importance factor, R = response reduction factor, Sa/g = spectral acceleration, W = seismic weight',
    isCitations: [
      {code: 'IS 1893 (Part 1):2016', title: 'Criteria for Earthquake Resistant Design of Structures', clauses: 'Cl. 6.4.2, Table 3, 8, 9 & Cl. 7.6–7.11', keyProvision: 'Establishes seismic zones II–V, base shear equation, live load seismic reduction, soft-storey definition, and 0.004h drift cap.'},
      {code: 'IS 16700:2023', title: 'Criteria for Structural Safety of Tall Concrete Buildings', clauses: 'Cl. 5 & 7', keyProvision: 'Applies to buildings > 50 m tall; limits wind drift to H/500 and requires structural walls / P-Delta checks.'},
    ],
    steps: [
      {heading: 'Determine Z, I, R & Natural Period Ta', detail: 'Pick Zone Factor Z (0.10–0.36), Importance I (1.0–1.5), and R (5.0 for RC SMRF). Compute Ta = 0.09 h / √d for masonry-infilled RC frames and read Sa/g from soil spectrum.', clauseRef: 'IS 1893 Cl. 6.4 & 7.6.2'},
      {heading: 'Compute Seismic Weight W & Base Shear VB', detail: 'Include 100% Dead Load + 25% Imposed Load (if LL ≤ 3 kN/m²) or 50% LL (if LL > 3 kN/m²; 0% roof LL). Multiply Ah × W to obtain VB.', clauseRef: 'IS 1893 Cl. 7.3 & 7.6.1'},
      {heading: 'Check Drift & Soft-Storey Irregularity', detail: 'Verify inter-storey drift Δ ≤ 0.004 h under unfactored seismic load. Avoid open ground-floor parking soft storeys by adding RC shear walls or bracing.', clauseRef: 'IS 1893 Table 5 & Cl. 7.11'},
    ],
    table: {
      caption: 'IS 1893 (Part 1):2016 Seismic Zone Factors & Response Reduction Factors',
      headers: ['Seismic Zone', 'Zone Factor (Z)', 'Risk Level', 'Mandatory Frame Type'],
      rows: [
        ['Zone II', '0.10', 'Low', 'OMRF (R=3) or SMRF (R=5)'],
        ['Zone III', '0.16', 'Moderate', 'SMRF (R=5) with IS 13920'],
        ['Zone IV', '0.24', 'Severe', 'SMRF (R=5) / Shear Walls'],
        ['Zone V', '0.36', 'Very Severe', 'SMRF + Ductile Shear Walls'],
      ],
    },
    checkpoints: [
      {item: 'Eliminate open stilt soft storeys via symmetrically placed RC shear walls', tolerance: 'Stiffness ≥ 70% of storey above', standard: 'IS 1893 Table 5'},
      {item: 'Check dynamic analysis (Response Spectrum) requirement for irregular or tall buildings', tolerance: 'Mandatory for > 15 m in Zones IV–V', standard: 'IS 1893 Cl. 7.7'},
    ],
    diagramId: 'seismic_frame',
    photoPlateId: 'rcc_rebar',
    photoNote: 'Seismic SMRF ductile rebar cage detailing required to achieve Response Reduction Factor R = 5.0.',
    followUps: [
      'Explain ductile beam-column joint detailing per IS 13920:2016.',
      'How is design wind pressure calculated per IS 875 (Part 3):2015?',
      'What are unit weights of common building materials per IS 875 Part 1?',
    ],
  },

  {
    id: 'wind_dead_live_loads',
    title: 'Design Loads: Dead, Live & Wind Pressure (IS 875 Parts 1–5)',
    discipline: 'RCC & Structural',
    keywords: ['wind load', 'wind pressure', 'is 875', '875', 'unit weight', 'density', 'dead load', 'live load', 'imposed load', 'load combination', 'vz', 'pz', 'basic wind speed', 'k1 k2 k3'],
    codes: ['IS 875 (Part 1):1987', 'IS 875 (Part 2):1987', 'IS 875 (Part 3):2015'],
    shortAnswer:
      'IS 875 governs building design loads: Part 1 gives material unit weights (RCC = 25 kN/m³, PCC = 24 kN/m³, Steel = 78.5 kN/m³, Brickwork = 19–20 kN/m³, Cement = 14.4 kN/m³), Part 2 gives occupancy live loads (residential 2 kN/m², office 2.5–4 kN/m², stairs/balcony 3–4 kN/m²), and Part 3:2015 computes design wind speed Vz = Vb·k1·k2·k3·k4 and wind pressure pz = 0.6 Vz² (N/m²).',
    detailedSummary:
      'Accurate load estimation and factored combinations (1.5 DL + 1.5 LL; 1.2 DL + 1.2 LL + 1.2 WL/EQ; 0.9 DL + 1.5 WL/EQ for overturning) per IS 456 Table 18 & IS 875 Part 5 form the starting point of structural design.',
    keyPoints: [
      'Unit weights (Part 1): RCC = 25 kN/m³, PCC = 24 kN/m³, Structural Steel = 78.5 kN/m³, Brick Masonry = 20 kN/m³, Water = 10 kN/m³.',
      'Live loads (Part 2): Residential rooms = 2.0 kN/m², Office = 2.5–4.0 kN/m², Corridors/Stairs = 3.0–4.0 kN/m², Accessible roof = 1.5 kN/m².',
      'Wind speed (Part 3:2015): Vz = Vb · k1 · k2 · k3 · k4 (k4 cyclonic factor added in 2015 revision); pz = 0.6 Vz².',
      'Design wind pressure pd = Kd · Ka · Kc · pz (minimum 0.7 pz).',
    ],
    formula: 'Vz = Vb · k1 · k2 · k3 · k4  |  pz = 0.6 × Vz² (N/m²)  |  F = (Cpe - Cpi) · A · pd',
    formulaVars: 'Vb = basic wind speed (33–55 m/s), k1 = risk, k2 = terrain/height, k3 = topography, k4 = cyclonic importance',
    isCitations: [
      {code: 'IS 875 (Part 3):2015', title: 'Design Loads — Wind Loads', clauses: 'Cl. 6.3 & 7.2', keyProvision: 'Computes design wind speed Vz including cyclonic factor k4 and wind pressure pz = 0.6 Vz².'},
      {code: 'IS 875 (Part 1 & 2):1987', title: 'Dead Loads & Imposed Loads', clauses: 'Tables 1 & 2', keyProvision: 'Standard unit weights of construction materials and occupancy floor live loads.'},
    ],
    steps: [
      {heading: 'Dead Load Unit Weights (Part 1)', detail: 'Multiply member volumes by standard densities: RCC 25, PCC 24, Steel 78.5, Brick masonry 20, Cement mortar 20.4, Soil 18 kN/m³.', clauseRef: 'IS 875 Part 1'},
      {heading: 'Imposed Live Loads (Part 2)', detail: 'Apply occupancy UDL: Residential 2.0 kN/m², Offices 2.5–4.0 kN/m², Assembly 4.0–5.0 kN/m², Inaccessible flat roof 0.75 kN/m².', clauseRef: 'IS 875 Part 2'},
      {heading: 'Design Wind Pressure (Part 3:2015)', detail: 'Multiply city basic wind speed Vb by k1, k2, k3, k4 to get Vz, compute pz = 0.6 Vz², apply Kd·Ka·Kc for pd, and multiply by (Cpe − Cpi).', clauseRef: 'IS 875 Part 3 Cl. 7.2'},
    ],
    table: {
      caption: 'Common Material Unit Weights (IS 875 Part 1) & Basic Load Factors',
      headers: ['Material / Load', 'Standard Value', 'Unit', 'Reference'],
      rows: [
        ['Reinforced Cement Concrete (RCC)', '25.0', 'kN/m³', 'IS 875 Part 1'],
        ['Plain Cement Concrete (PCC)', '24.0', 'kN/m³', 'IS 875 Part 1'],
        ['Structural / TMT Steel', '78.5 (7850 kg/m³)', 'kN/m³', 'IS 875 Part 1'],
        ['Brick Masonry (Common Clay)', '19.2 – 20.0', 'kN/m³', 'IS 875 Part 1'],
        ['Residential Floor Live Load', '2.0', 'kN/m²', 'IS 875 Part 2'],
      ],
    },
    checkpoints: [
      {item: 'Always apply k4 cyclonic factor (1.0–1.30) within 60 km of Indian coastline', tolerance: 'Mandatory per 2015 revision', standard: 'IS 875 Pt 3 Cl. 6.3.4'},
      {item: 'Check uplift/overturning load combination 0.9 DL + 1.5 WL for steel sheds & tall towers', tolerance: 'FOS overturning ≥ 1.4', standard: 'IS 456 Table 18'},
    ],
    diagramId: 'seismic_frame',
    photoPlateId: 'steel_truss',
    photoNote: 'Long-span structural steel roof truss and bracing resisting lateral wind uplift and gravity loads.',
    followUps: [
      'Explain seismic base shear calculation (VB = Ah × W) per IS 1893:2016.',
      'What are slenderness limits for steel compression and tension members per IS 800?',
      'Explain concrete mix design steps per IS 10262:2019.',
    ],
  },

  {
    id: 'tmt_steel_is1786',
    title: 'TMT Reinforcement Steel Grades & Properties (IS 1786:2008)',
    discipline: 'RCC & Structural',
    keywords: ['tmt', 'fe 500', 'fe500', 'fe 500d', 'fe500d', 'fe 415', 'fe 550', 'fe 550d', 'is 1786', '1786', 'elongation', 'yield strength', 'hysd', 'rebar', 'steel grade'],
    codes: ['IS 1786:2008', 'IS 13920:2016'],
    shortAnswer:
      'IS 1786:2008 specifies high-strength deformed TMT steel bars (Fe 415, Fe 500, Fe 500D, Fe 550, Fe 550D, Fe 600) where the number is minimum 0.2% proof/yield strength in MPa and "D" denotes higher Ductility (lower carbon/sulphur/phosphorus and higher elongation). Fe 500D (min 16% elongation, UTS/YS ≥ 1.10) is preferred over Fe 500 (12% elongation) for earthquake-resistant structures under IS 13920.',
    detailedSummary:
      'Thermo-Mechanically Treated (TMT) bars combine a tough martensitic outer rim with a ductile ferrite-pearlite core, giving high strength, weldability, and superior bendability without cracking.',
    keyPoints: [
      'Fe 500: YS ≥ 500 MPa, UTS ≥ 545 MPa, Elongation ≥ 12%; Fe 500D: YS ≥ 500 MPa, UTS ≥ 565 MPa, Elongation ≥ 16%.',
      'Fe 550D: YS ≥ 550 MPa, UTS ≥ 600 MPa, Elongation ≥ 14.5% (max C ≤ 0.25%, S+P ≤ 0.075%).',
      'IS 13920:2016 recommends Fe 415D, Fe 500D, or Fe 550D (elongation ≥ 14.5%, UTS/YS ≥ 1.10) in seismic zones.',
      'Standard commercial TMT bar length = 12.0 m; Modulus of Elasticity Es = 2 × 10⁵ MPa.',
    ],
    formula: 'UTS / YS ≥ 1.10 (for Fe 500D)  |  Es = 200,000 N/mm²  |  Weight = D² / 162.2 kg/m',
    formulaVars: 'YS = 0.2% proof stress (fy), UTS = ultimate tensile strength, Es = Young modulus of steel',
    isCitations: [
      {code: 'IS 1786:2008', title: 'High Strength Deformed Steel Bars and Wires for Concrete Reinforcement', clauses: 'Tables 1, 2 & 3', keyProvision: 'Specifies chemical composition (C, S, P), yield/tensile strength, elongation, and bend/rebend test criteria.'},
    ],
    steps: [
      {heading: 'Meaning of "D" & "S" Suffixes', detail: '"D" stands for Ductile grade with strictly controlled sulphur/phosphorus (≤ 0.04% each) and higher % elongation; "S" denotes super-ductile seismic grade.', clauseRef: 'IS 1786 Table 1 & 3'},
      {heading: 'Site Quality Verification Tests', detail: 'Verify mill test certificate, rolling weight tolerance (±7% for 8–10 mm, ±5% for 12–16 mm, ±3% for ≥ 20 mm), UTM tensile test, and 180° bend/rebend test with zero surface cracks.', clauseRef: 'IS 1786 Cl. 7 & 9'},
    ],
    table: {
      caption: 'Comparison of TMT Rebar Grades per IS 1786:2008',
      headers: ['Grade', 'Min Yield (MPa)', 'Min UTS (MPa)', 'Min Elongation (%)', 'Max C / S+P (%)'],
      rows: [
        ['Fe 415', '415', '485', '14.5', '0.30 / 0.110'],
        ['Fe 500', '500', '545', '12.0', '0.30 / 0.105'],
        ['Fe 500D', '500', '565', '16.0', '0.25 / 0.075'],
        ['Fe 550D', '550', '600', '14.5', '0.25 / 0.075'],
      ],
    },
    checkpoints: [
      {item: 'Check rolling weight per meter against D²/162.2 on site weighing scale', tolerance: '±5% (12–16 mm) · ±3% (≥ 20 mm)', standard: 'IS 1786 Table 2'},
      {item: 'Conduct 180° bend and rebend test without transverse cracking', tolerance: 'Zero visible cracks on tension side', standard: 'IS 1786 Cl. 9.3'},
    ],
    diagramId: 'bbs_lap_length',
    photoPlateId: 'rcc_rebar',
    photoNote: 'High-strength deformed Fe 500D TMT bars with transverse ribs improving concrete bond anchorage.',
    followUps: [
      'How do you calculate Bar Bending Schedule (BBS) cutting length per IS 2502?',
      'Explain development length (Ld) and lap splice limits per IS 456 Cl. 26.2.',
      'What are ductile detailing rules per IS 13920:2016?',
    ],
  },

  {
    id: 'concrete_grades_mix_design',
    title: 'Concrete Grades, Nominal Mix & Mix Proportioning (IS 456 & IS 10262:2019)',
    discipline: 'Concrete Technology',
    keywords: ['mix design', 'mix proportioning', 'is 10262', '10262', 'concrete grade', 'm20', 'm25', 'm30', 'm15', 'nominal mix', 'design mix', 'target mean strength', 'w/c ratio', 'water cement ratio', 'water-cement', 'characteristic strength', 'superplasticizer', 'minimum grade'],
    codes: ['IS 10262:2019', 'IS 456:2000'],
    shortAnswer:
      'Concrete grade M20 means Mix with 28-day characteristic compressive strength fck = 20 N/mm² (95% of test cubes exceed fck). Per IS 456:2000, nominal mixes are allowed only up to M20 (M15=1:2:4, M20=1:1.5:3), minimum RCC grade is M20, and M25+ requires laboratory mix design per IS 10262:2019 using target mean strength f\'ck = fck + 1.65 S (or fck + X), exposure-limited w/c ratio, water content adjusted for slump/superplasticizer, and absolute volume aggregate proportioning.',
    detailedSummary:
      'IS 10262:2019 provides a systematic 7-step mix design procedure for ordinary, standard, and high-strength concrete (including fly ash/GGBS blends and chemical admixtures), verified via trial batches.',
    keyPoints: [
      'Target Mean Strength (IS 10262:2019): f\'ck = max(fck + 1.65 S, fck + X); S = 4 MPa (M20–M25), 5 MPa (M30–M60).',
      'Nominal mixes (IS 456): M5 (1:5:10), M7.5 (1:4:8), M10 (1:3:6), M15 (1:2:4), M20 (1:1.5:3); Design mix mandatory for ≥ M25.',
      'Min RCC grade: M20 (Mild), M25 (Moderate), M30 (Severe), M35 (Very Severe), M40 (Extreme); Max w/c: 0.55 down to 0.40.',
      'Max water content for 50 mm slump (20 mm angular aggregate) = 186 kg/m³ (+3% per +25 mm slump; −20% to −30% with superplasticizer).',
    ],
    formula: "f'ck = fck + 1.65 × S  |  Water/Cement Ratio = Water Mass / Cementitious Mass",
    formulaVars: "f'ck = target mean strength (MPa), fck = characteristic strength, S = standard deviation (4.0–5.0 MPa)",
    isCitations: [
      {code: 'IS 10262:2019', title: 'Concrete Mix Proportioning — Guidelines', clauses: 'Cl. 4 & 5, Tables 1–6', keyProvision: 'Defines target mean strength, water content adjustments, coarse aggregate volume fractions by sand Zone I–IV, and trial mixes.'},
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 6, Cl. 9 & Table 2 & 5', keyProvision: 'Classifies concrete grades, minimum cement content (300–360 kg/m³), max cement content (450 kg/m³), and max w/c ratios.'},
    ],
    steps: [
      {heading: 'Step 1: Target Mean Strength', detail: 'Calculate f\'ck = fck + 1.65 S (and check ≥ fck + X). For M30: S = 5 MPa ⇒ f\'ck = 30 + 1.65(5) = 38.25 MPa.', clauseRef: 'IS 10262 Cl. 4.2'},
      {heading: 'Step 2: Select w/c Ratio & Water Content', detail: 'Pick lower of strength-based w/c and IS 456 Table 5 durability limit (e.g., ≤ 0.45–0.50). Start at 186 L/m³ for 20 mm aggregate (50 mm slump), adjust +3% per 25 mm slump, and reduce 20–30% for superplasticizer.', clauseRef: 'IS 10262 Cl. 5.2 & 5.3'},
      {heading: 'Step 3: Cement Content & Aggregate Volumes', detail: 'Cement = Water / (w/c), checked between IS 456 min (300–360 kg/m³) and max (450 kg/m³). Proportion coarse & fine aggregates using absolute volume method and fine aggregate Zone I–IV.', clauseRef: 'IS 10262 Cl. 5.4 & 5.5'},
      {heading: 'Step 4: Trial Mix Verification', detail: 'Cast Trial Mixes #1 to #4 (varying w/c ±10%), test fresh slump/cohesiveness and 7/28-day cube strength before site approval.', clauseRef: 'IS 10262 Cl. 6'},
    ],
    table: {
      caption: 'Standard Concrete Grades, Nominal Ratios & Target Mean Strength',
      headers: ['Grade', 'Nominal Ratio / Type', 'Std Dev S (MPa)', 'Target f\'ck (MPa)', 'Typical Use'],
      rows: [
        ['M10 / M15', '1:3:6 / 1:2:4 (PCC)', '3.5', '15.8 / 20.8', 'Leveling bed / PCC'],
        ['M20', '1:1.5:3 (Min RCC)', '4.0', '26.6', 'Residential RCC (Mild)'],
        ['M25', 'Design Mix Only', '4.0', '31.6', 'Standard RCC (Moderate)'],
        ['M30', 'Design Mix Only', '5.0', '38.25', 'Water tanks / Severe RCC'],
        ['M40', 'Design Mix Only', '5.0', '48.25', 'PSC bridges / PQC roads'],
      ],
    },
    checkpoints: [
      {item: 'Keep total cementitious content ≤ 450 kg/m³ (excluding mineral admixtures) to control thermal shrinkage', tolerance: 'Min 300–360 · Max 450 kg/m³', standard: 'IS 456 Cl. 8.2.4.2'},
      {item: 'Apply surface moisture correction to site batching water for wet sand/aggregates', tolerance: 'Weight batching ±2% cement, ±3% agg', standard: 'IS 456 Cl. 10.2.2'},
    ],
    diagramId: 'slump_cube_test',
    photoPlateId: 'concrete_pour',
    photoNote: 'Design-mix Ready-Mix Concrete placed via boom pump and compacted to achieve target 28-day density and strength.',
    followUps: [
      'Explain the Concrete Slump Cone test procedure and workability ranges per IS 1199.',
      'What are 7-day and 28-day concrete cube strength acceptance criteria per IS 456?',
      'Explain bleeding, segregation, and honeycombing causes and remedies.',
    ],
  },

  {
    id: 'slump_workability',
    title: 'Concrete Slump Cone Test & Workability Ranges (IS 1199:2018 & IS 456)',
    discipline: 'Concrete Technology',
    keywords: ['slump', 'slump cone', 'workability', 'compacting factor', 'vee bee', 'vee-bee', 'abrams cone', 'true slump', 'shear slump', 'collapse slump', 'is 1199', '1199', 'pumped concrete', 'tremie'],
    codes: ['IS 1199 (Part 2):2018', 'IS 456:2000'],
    shortAnswer:
      'The Slump Cone test (IS 1199 Part 2:2018) measures fresh concrete workability using a 300 mm tall frustum cone (100 mm top dia, 200 mm bottom dia) filled in 3 equal layers, each tamped 25 times with a 16 mm × 600 mm bullet-nosed steel rod. Upon lifting vertically in 5–10 sec, the vertical settlement is the slump: per IS 456 Cl. 7, 25–75 mm (low) for pavements/mass concrete, 75–100 mm (medium) for normal RCC beams/columns/slabs, and 100–150 mm (high) for pumped/congested concrete.',
    detailedSummary:
      'Note that the revised IS 1199 (Part 2):2018 updated filling from 4 layers to 3 equal layers (25 tamping strokes each). True slump is valid for cohesive mixes; shear slump indicates lack of cohesion (retest); collapse slump occurs in overly wet/self-compacting mixes (use Flow Table test).',
    keyPoints: [
      'Abrams Cone dimensions: Top dia = 100 mm, Bottom dia = 200 mm, Height = 300 mm; Tamping rod = 16 mm φ × 600 mm.',
      'IS 1199 (Part 2):2018 fills the cone in 3 equal layers × 25 uniform strokes per layer (test completed within 2.5 minutes).',
      'IS 456 Cl. 7 ranges: Low 25–75 mm; Medium 50–100 mm (75–100 mm pumped); High 100–150 mm; Tremie underwater 150–200 mm.',
      'For very low workability (< 25 mm), use Compacting Factor (0.75–0.85) or Vee-Bee Consistometer (seconds).',
    ],
    formula: 'Slump (mm) = 300 mm − Height of Slumped Concrete Mound (mm)',
    formulaVars: 'Measured to nearest 5 mm immediately after lifting cone vertically in 5–10 seconds',
    isCitations: [
      {code: 'IS 1199 (Part 2):2018', title: 'Fresh Concrete — Determination of Consistency (Slump Test)', clauses: 'Cl. 4 & 5', keyProvision: 'Specifies frustum cone dimensions, 3-layer × 25-blow rodding, true/shear/collapse slump interpretation.'},
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 7.1', keyProvision: 'Defines workability classes (Very Low to Very High) and recommended slump ranges by placing condition.'},
    ],
    steps: [
      {heading: 'Apparatus Preparation', detail: 'Dampen the inside of the clean 100/200/300 mm slump cone and rigid non-absorbent steel base plate; hold firmly on footpieces.', clauseRef: 'IS 1199 Pt 2 Cl. 5'},
      {heading: '3-Layer Filling & Rodding', detail: 'Fill in 3 equal layers (approx 1/3 height each). Tamp each layer 25 times uniformly with the 16 mm rounded-end steel rod; strike off top flush.', clauseRef: 'IS 1199 Pt 2 Cl. 5.3'},
      {heading: 'Vertical Lift & Measurement', detail: 'Lift the cone vertically in 5–10 seconds without lateral twist, place cone inverted beside the concrete, lay rod across top, and measure vertical drop to nearest 5 mm.', clauseRef: 'IS 1199 Pt 2 Cl. 5.4'},
    ],
    table: {
      caption: 'IS 456:2000 Cl. 7 Recommended Concrete Slump Ranges',
      headers: ['Placing Condition', 'Degree of Workability', 'Slump Value (mm)'],
      rows: [
        ['Road pavements / Vibrated mass concrete', 'Very Low / Low', '25 – 75'],
        ['Lightly reinforced sections, strip footings', 'Low to Medium', '50 – 75'],
        ['Heavily reinforced beams, columns & slabs', 'Medium', '75 – 100'],
        ['Pumped concrete / Slipform / Congested steel', 'High', '100 – 150'],
        ['In-situ piling / Underwater Tremie concreting', 'Very High (Flow)', '150 – 200'],
      ],
    },
    checkpoints: [
      {item: 'Verify slump at site RMC discharge point before pouring (never add unauthorized water)', tolerance: '±25 mm or ±1/3 of specified slump', standard: 'IS 4926:2003'},
      {item: 'Discard shear slump results and repeat test on a fresh concrete sample', tolerance: 'Only True Slump is valid', standard: 'IS 1199 Part 2'},
    ],
    diagramId: 'slump_cube_test',
    photoPlateId: 'concrete_slump',
    photoNote: 'Site QA technician checking true slump beside the 300 mm Abrams cone, steel scale, 16 mm tamping rod, and 150 mm cube moulds.',
    followUps: [
      'Explain 150 mm concrete cube testing and IS 456 acceptance criteria.',
      'What are Ultrasonic Pulse Velocity (UPV) and Rebound Hammer NDT tests per IS 516?',
      'Outline step-by-step M30 concrete mix design per IS 10262:2019.',
    ],
  },

  {
    id: 'cube_test_ndt',
    title: 'Concrete Cube Compressive Strength, Acceptance & NDT (IS 516 & IS 456)',
    discipline: 'Concrete Technology',
    keywords: ['cube test', 'compressive strength', '150 mm cube', 'is 516', '516', 'acceptance criteria', 'sampling frequency', '7 day', '28 day', 'rebound hammer', 'upv', 'ultrasonic pulse velocity', 'ndt', 'non destructive', 'core test', 'modulus of rupture', 'flexural strength', 'tensile strength'],
    codes: ['IS 516 (Parts 1 & 5):2021', 'IS 456:2000'],
    shortAnswer:
      'Concrete compressive strength (IS 516) is tested on 150 × 150 × 150 mm cubes (filled in 3 layers × 35 strokes, water-cured at 27°C ± 2°C) loaded at 14 N/mm²/min in a CTM. Concrete gains ~40% strength at 3 days, ~65% at 7 days, and 100% at 28 days. Per IS 456 Table 11, a 3-cube sample passes if individual variation is within ±15% of average, mean of 4 non-overlapping samples ≥ max(fck + 0.825S, fck + 3), and individual result ≥ fck − 3 MPa (M20+).',
    detailedSummary:
      'Sampling frequency (IS 456 Cl. 15.2.2) depends on pour volume: 1 sample (1–5 m³), 2 (6–15 m³), 3 (16–30 m³), 4 (31–50 m³), plus 1 per additional 50 m³. For hardened structures, IS 516 (Part 5) specifies Rebound Hammer (surface hardness) and UPV (> 4.5 km/s = Excellent, 3.5–4.5 = Good, 3.0–3.5 = Medium, < 3.0 = Doubtful).',
    keyPoints: [
      'Cube size: 150 mm (100 mm allowed if max aggregate ≤ 20 mm); CTM loading rate = 14 N/mm²/min (~5.2 kN/sec).',
      'Strength gain timeline: 1 day ≈ 16%, 3 days ≈ 40%, 7 days ≈ 65%, 14 days ≈ 90%, 28 days ≈ 100% fck.',
      'Flexural strength (Modulus of Rupture): fcr = 0.7 √fck (MPa); Modulus of Elasticity Ec = 5000 √fck (MPa).',
      'UPV Grading (IS 516 Pt 5): > 4.5 km/s Excellent, 3.5–4.5 Good, 3.0–3.5 Medium, < 3.0 km/s Doubtful.',
    ],
    formula: 'fck = Pmax / A  |  fcr = 0.7 √fck  |  Ec = 5000 √fck (MPa)',
    formulaVars: 'Pmax = peak CTM load (N), A = 22,500 mm² (150×150 cube), fck = characteristic 28-day strength',
    isCitations: [
      {code: 'IS 516 (Part 1 & 5):2021', title: 'Hardened Concrete — Methods of Test & NDT', clauses: 'Part 1 Sec 1 & Part 5 Sec 1/4', keyProvision: 'Standardizes 150 mm cube CTM testing, core testing, Ultrasonic Pulse Velocity (UPV), and Rebound Hammer.'},
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 15.2, Cl. 16 & Table 11', keyProvision: 'Defines minimum cube sampling frequency per cubic meter and statistical compliance criteria.'},
    ],
    steps: [
      {heading: 'Cube Casting & Water Curing', detail: 'Fill oiled 150 mm moulds in 3 layers (50 mm each) with 35 strokes per layer (or table vibration). Demould after 24 ± 0.5 hrs and immerse in clean water at 27°C ± 2°C.', clauseRef: 'IS 516 Part 1'},
      {heading: 'CTM Compression & Compliance Check', detail: 'Test 3 cubes at 14 N/mm²/min on side faces (never troweled top face). Average of 3 cubes is 1 sample; reject sample if any cube deviates > ±15% from mean.', clauseRef: 'IS 456 Cl. 15.4 & Table 11'},
      {heading: 'Non-Destructive Testing (UPV & Rebound)', detail: 'When cube results fail or existing structures are audited, run UPV (pulse velocity > 3.5 km/s for good concrete) combined with Rebound Hammer and drilled core tests (≥ 85% fck).', clauseRef: 'IS 516 Part 5 & IS 456 Cl. 17.4'},
    ],
    table: {
      caption: 'IS 456 Sampling Frequency & IS 516 UPV Concrete Quality Grading',
      headers: ['Pour Quantity (m³)', 'Min Samples (3 cubes ea)', 'UPV Velocity (km/s)', 'Concrete Quality'],
      rows: [
        ['1 – 5 m³', '1 sample', '> 4.5 km/s', 'Excellent'],
        ['6 – 15 m³', '2 samples', '3.5 – 4.5 km/s', 'Good'],
        ['16 – 30 m³', '3 samples', '3.0 – 3.5 km/s', 'Medium / Questionable'],
        ['31 – 50 m³', '4 samples (+1 per 50 m³)', '< 3.0 km/s', 'Doubtful (Honeycombed)'],
      ],
    },
    checkpoints: [
      {item: 'Always load concrete cube on smooth cast side face (perpendicular to casting direction)', tolerance: '14 N/mm²/min uniform rate', standard: 'IS 516 Part 1'},
      {item: 'Verify cube moulds are checked for dimensional flatness & diagonal squareness', tolerance: '150 ± 0.2 mm', standard: 'IS 10086'},
    ],
    diagramId: 'slump_cube_test',
    photoPlateId: 'concrete_slump',
    photoNote: '150 mm cast-iron cube moulds staged alongside fresh slump test equipment for site concrete quality control.',
    followUps: [
      'Explain Concrete Slump Cone test procedure and ranges per IS 1199.',
      'What are minimum concrete curing periods and formwork stripping times per IS 456?',
      'Explain OPC 43 vs OPC 53 cement physical tests per IS 269:2015.',
    ],
  },

  {
    id: 'curing_formwork_defects',
    title: 'Concrete Curing, Formwork Stripping & Defects (IS 456 Cl. 11 & 13)',
    discipline: 'Concrete Technology',
    keywords: ['curing', 'formwork', 'shuttering', 'stripping time', 'deshuttering', 'props', 'bleeding', 'segregation', 'honeycombing', 'cold joint', 'laitance', 'shrinkage', 'creep', 'hydration', 'vibrator', 'free fall', 'rmc', 'is 4926', 'is 4082', 'cement stacking'],
    codes: ['IS 456:2000', 'IS 4926:2003', 'IS 4082:1996'],
    shortAnswer:
      'As per IS 456:2000 (Cl. 13.5), minimum moist curing is 7 days for OPC concrete (10 days in dry/hot weather) and 10 days for PPC/PSC/mineral-admixture concrete (14 days dry). Under Cl. 11.3.1 (OPC), formwork stripping times are: vertical sides 16–24 hrs, slab soffits (props refixed) 3 days, beam soffits (props refixed) 7 days, slab props 7 days (≤ 4.5 m) / 14 days (> 4.5 m), and beam props 14 days (≤ 6 m) / 21 days (> 6 m). Limit concrete free-fall to ≤ 1.5 m to avoid segregation and honeycombing.',
    detailedSummary:
      'Proper placing, immersion needle vibration, uninterrupted moist curing, and disciplined deshuttering prevent the top four site concrete defects: Segregation (coarse aggregate separation), Bleeding (water rising to surface creating weak laitance), Honeycombing (air voids from under-vibration/congestion), and Cold Joints (delayed pour beyond initial setting time).',
    keyPoints: [
      'Curing (Cl. 13.5): OPC min 7 days (10 days dry/hot); PPC/Fly-ash/GGBS min 10 days (14 days dry/hot).',
      'Deshuttering (Cl. 11.3.1 OPC): Vertical = 16–24 hr; Slab soffit = 3d; Beam soffit = 7d; Props = 7/14d (slab), 14/21d (beam).',
      'Segregation vs Bleeding: Segregation = aggregate separating from mortar (limit free fall ≤ 1.5 m); Bleeding = water rising upward.',
      'RMC (IS 4926) discharge within 2 hrs of mixing; Site cement stacking (IS 4082): max 10 bags high, 300 mm from walls on wooden dunnage.',
    ],
    formula: 'Max Free Fall ≤ 1.5 m  |  OPC Curing ≥ 7 Days (PPC ≥ 10 Days)  |  RMC Transit ≤ 2 hrs',
    formulaVars: 'Use 40–60 mm immersion needle vibrator withdrawn slowly so concrete closes without air pockets',
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 11.3.1, Cl. 13.2, 13.3 & 13.5', keyProvision: 'Mandates formwork stripping periods, ≤ 1.5 m placing drop, mechanical compaction, and 7/10/14 day curing.'},
      {code: 'IS 4926:2003', title: 'Ready-Mixed Concrete — Code of Practice', clauses: 'Cl. 4 & 8', keyProvision: 'Governs RMC batching tolerances, 2-hour discharge time limit, and site slump acceptance.'},
      {code: 'IS 4082:1996', title: 'Stacking and Storage of Construction Materials', clauses: 'Cl. 4.2', keyProvision: 'Limits cement stack height to 10 bags, 150–200 mm above floor, 300 mm clear of walls, FIFO usage.'},
    ],
    steps: [
      {heading: 'Preventing Segregation & Honeycombing', detail: 'Never drop concrete from height > 1.5 m. Compact thoroughly with immersion needle vibrators without touching shuttering or over-vibrating (which causes bleeding).', clauseRef: 'IS 456 Cl. 13.2 & 13.3'},
      {heading: 'Moist Curing Discipline', detail: 'Begin curing (ponding on slabs, wet hessian/gunny bags on columns/beams) immediately after final set and maintain continuously for ≥ 7 days (OPC) or ≥ 10 days (PPC/GGBS).', clauseRef: 'IS 456 Cl. 13.5.1'},
      {heading: 'Formwork Stripping Sequence', detail: 'Strip vertical sides at 16–24 hrs, slab soffits at 3 days (re-propping immediately), beam soffits at 7 days, and remove load-bearing props only after 7/14/21 days based on clear span.', clauseRef: 'IS 456 Cl. 11.3.1'},
    ],
    table: {
      caption: 'IS 456:2000 Cl. 11.3.1 Minimum Formwork Stripping Periods (OPC)',
      headers: ['Structural Formwork Type', 'Min Stripping Time (OPC)', 'Notes'],
      rows: [
        ['Walls, Columns & Vertical Beam Sides', '16 – 24 Hours', 'Non-load-bearing sides'],
        ['Slab Soffits (Props Re-fixed)', '3 Days', 'Immediate re-propping required'],
        ['Beam Soffits (Props Re-fixed)', '7 Days', 'Immediate re-propping required'],
        ['Props to Slabs (≤ 4.5 m / > 4.5 m)', '7 Days / 14 Days', 'Increase by 50% for PPC/cold'],
        ['Props to Beams/Arches (≤ 6 m / > 6 m)', '14 Days / 21 Days', 'Verify 7-day cube strength first'],
      ],
    },
    checkpoints: [
      {item: 'Check concrete temperature at placement in hot weather', tolerance: '≤ 30–32°C (use chilled water/ice)', standard: 'IS 7861 Part 1'},
      {item: 'Verify leak-proof shuttering joints taped/sealed to prevent mortar slurry loss', tolerance: 'Zero grout leakage', standard: 'IS 456 Cl. 11.1'},
    ],
    diagramId: 'cover_curing_formwork',
    photoPlateId: 'concrete_pour',
    photoNote: 'Ready-mix concrete being placed directly from pump hose into slab shuttering with active immersion needle vibration.',
    followUps: [
      'What are minimum nominal clear cover values per IS 456 Table 16?',
      'Explain OPC 43 vs OPC 53 cement tests (setting time, soundness) per IS 269.',
      'What is the slump cone test procedure per IS 1199:2018?',
    ],
  },

  {
    id: 'cement_aggregates',
    title: 'Cement Specifications (OPC/PPC) & Aggregate Quality Tests (IS 269, IS 383 & IS 2386)',
    discipline: 'Concrete Technology',
    keywords: ['cement', 'opc', 'ppc', 'psc', 'is 269', '269', 'setting time', 'vicat', 'soundness', 'le chatelier', 'fineness', 'blaine', 'hydration', 'bogue', 'c3s', 'c2s', 'aggregate', 'is 383', '383', 'is 2386', '2386', 'silt', 'bulking of sand', 'zone ii', 'm-sand', 'impact value', 'crushing value', 'abrasion', 'flakiness', 'elongation', 'water absorption'],
    codes: ['IS 269:2015', 'IS 383:2016', 'IS 2386 (Parts 1–4)'],
    shortAnswer:
      'Under IS 269:2015, OPC 33/43/53 Grade cement must have Initial Setting Time ≥ 30 min, Final Setting Time ≤ 600 min (10 hrs), Blaine fineness ≥ 225 m²/kg, and Le-Chatelier soundness expansion ≤ 10 mm (1 bag = 50 kg = 0.0347 m³). Under IS 383:2016 & IS 2386, fine aggregates fall into Grading Zones I–IV (Zone II ideal for concrete, silt ≤ 3% natural / ≤ 15% M-sand), while coarse aggregate Crushing/Impact/Abrasion values must be ≤ 30% for wearing surfaces and ≤ 45% for non-wearing concrete.',
    detailedSummary:
      'Cement strength comes primarily from Bogue compounds C3S (early 7-day strength & high heat) and C2S (later 28-day+ strength). Aggregate tests verify toughness (Impact), crushing resistance, wear (Los Angeles Abrasion), shape (Flakiness + Elongation ≤ 35–40%), and sand bulking (up to 25–30% volume rise at 4–6% moisture).',
    keyPoints: [
      'OPC (IS 269:2015): IST ≥ 30 min, FST ≤ 600 min (Vicat); Soundness ≤ 10 mm (Le-Chatelier); Fineness ≥ 225 m²/kg; 1 bag = 50 kg (1.226 cft).',
      'OPC 43 vs 53 28-day strength: ≥ 43 MPa (max 58) vs ≥ 53 MPa (faster early strength, higher heat of hydration).',
      'Coarse Aggregate limits (IS 383 / IS 2386 Pt 4): Impact/Crushing/LA Abrasion ≤ 30% (wearing/roads) & ≤ 45% (general concrete).',
      'Fine Aggregate (IS 383): Zone I (coarsest) to Zone IV (finest); Zone II preferred; Bulking of sand peaks at 4–6% moisture.',
    ],
    formula: '1 Cement Bag = 50 kg = 0.0347 m³ (1.226 cft)  |  Sand Density ≈ 1450–1600 kg/m³',
    formulaVars: 'Vicat plunger 10 mm (consistency), 1 mm sq needle (IST), 5 mm annular collar (FST)',
    isCitations: [
      {code: 'IS 269:2015', title: 'Ordinary Portland Cement (OPC 33, 43, 53 Grade)', clauses: 'Table 2 & 3', keyProvision: 'Unified specification for OPC 33, 43, and 53 grades covering setting times, soundness, fineness, and 3/7/28-day mortar strength.'},
      {code: 'IS 383:2016', title: 'Coarse and Fine Aggregate for Concrete', clauses: 'Tables 1–9', keyProvision: 'Defines fine aggregate Zones I–IV, M-Sand limits, silt limits, and mechanical crushing/impact/abrasion caps.'},
      {code: 'IS 2386 (Parts 1–4)', title: 'Methods of Test for Aggregates for Concrete', clauses: 'Parts 1, 3 & 4', keyProvision: 'Test procedures for flakiness/elongation, specific gravity, water absorption, bulking, impact, crushing, and LA abrasion.'},
    ],
    steps: [
      {heading: 'Cement Physical Tests (IS 4031)', detail: 'Check Normal Consistency (26–33% water), Initial Setting Time ≥ 30 min (prevents flash set), Final Setting Time ≤ 600 min, and Le-Chatelier expansion ≤ 10 mm (controls free lime).', clauseRef: 'IS 269 Table 3'},
      {heading: 'Fine Aggregate Grading & Bulking', detail: 'Classify river/M-sand into Zones I–IV using % passing 600 μm sieve (Zone II = 35–59%). Check field silt content in jar test (≤ 8% by volume) and correct volume batching for sand bulking.', clauseRef: 'IS 383 Table 9'},
      {heading: 'Coarse Aggregate Mechanical Limits', detail: 'Verify Aggregate Impact Value, Crushing Value, and Los Angeles Abrasion Value are ≤ 30% for highway/wearing slabs and ≤ 45% for non-wearing concrete; water absorption ≤ 2%.', clauseRef: 'IS 383 Cl. 5.3'},
    ],
    table: {
      caption: 'Key Cement (IS 269) & Aggregate (IS 383 / IS 2386) Acceptance Limits',
      headers: ['Material Test', 'Wearing / Structural Limit', 'General Limit', 'IS Code'],
      rows: [
        ['OPC Initial / Final Setting Time', '≥ 30 min / ≤ 600 min', 'Same for 33/43/53', 'IS 269:2015'],
        ['Le-Chatelier Soundness', '≤ 10 mm expansion', '≤ 0.8% Autoclave', 'IS 269:2015'],
        ['Aggregate Impact / Crushing Value', '≤ 30% (Wearing)', '≤ 45% (Other)', 'IS 383 / IS 2386'],
        ['Los Angeles Abrasion Value', '≤ 30% (Wearing)', '≤ 50% (Other)', 'IS 2386 Part 4'],
        ['Combined Flakiness + Elongation', '≤ 35% (MoRTH Roads)', '≤ 40% (Concrete)', 'IS 2386 Part 1'],
      ],
    },
    checkpoints: [
      {item: 'Reject cement bags older than 3 months unless retested for strength', tolerance: 'Lump-free, cool to touch', standard: 'IS 4082:1996'},
      {item: 'Verify 600-micron sieve passing % places sand in Zone II or III', tolerance: 'Zone II: 35–59% passing', standard: 'IS 383 Table 9'},
    ],
    diagramId: 'slump_cube_test',
    photoPlateId: 'soil_lab',
    photoNote: 'Materials testing bench with stacked brass IS sieves and mechanical aggregate/soil quality apparatus.',
    followUps: [
      'Outline M30 concrete mix proportioning steps per IS 10262:2019.',
      'What are standard brick sizes, strength classes, and brickwork rules per IS 1077 & IS 2212?',
      'Explain site storage rules for cement and steel per IS 4082.',
    ],
  },

  {
    id: 'brickwork_masonry_is1200',
    title: 'Brickwork Masonry, Modular Brick Size & IS 1200 Measurement Rules',
    discipline: 'RCC & Structural',
    keywords: ['brick', 'brickwork', 'masonry', 'english bond', 'flemish bond', 'stretcher', 'header', 'queen closer', 'frog', 'mortar', 'plaster', 'plastering', 'is 1200', '1200', 'deduction', 'opening deduction', 'is 2212', 'is 1077', 'is 1905', 'efflorescence', 'quantity', 'estimation', 'boq', '500 bricks', '190x90x90'],
    codes: ['IS 2212:1991', 'IS 1077:1992', 'IS 1200 (Parts 3 & 12)'],
    shortAnswer:
      'As per IS 1077:1992, a standard modular brick is 190 × 90 × 90 mm (nominal 200 × 100 × 100 mm with 10 mm mortar joint), giving 500 bricks per m³ of brickwork, with water absorption ≤ 20% and min compressive strength 3.5 MPa (Class 7.5/10 for load-bearing). English bond (alternate header & stretcher courses with queen closer) is stronger than Flemish bond; daily wall lift is capped at 1.0–1.5 m (IS 2212). Under IS 1200, no opening deduction is made for ≤ 0.1 m² in brickwork or ≤ 0.5 m² in plastering.',
    detailedSummary:
      'Brickwork quality depends on pre-soaking bricks, placing the frog face upward to form a shear mortar key, keeping mortar joints uniform at 10 mm (1:6 for 230 mm walls, 1:4 for 115 mm half-brick walls), and curing for 7 days.',
    keyPoints: [
      'Standard modular brick = 190 × 90 × 90 mm; Nominal = 200 × 100 × 100 mm ⇒ 500 bricks / m³ (≈ 30% mortar volume).',
      'English Bond (strongest, alternate full header & stretcher courses) vs Flemish Bond (more aesthetic, alternate H & S in each course).',
      'IS 1200 Part 3 (Brickwork): Measured in m³ (m² for 115 mm half-brick); NO deduction for openings ≤ 0.1 m².',
      'IS 1200 Part 12 (Plastering): Measured in m²; ≤ 0.5 m² no deduction; 0.5–3.0 m² deduct 1 face only; > 3.0 m² deduct both faces & add jambs.',
    ],
    formula: 'Bricks per m³ = 1 / (0.20 × 0.10 × 0.10) = 500 Nos  |  Mortar Joint = 10 mm',
    formulaVars: 'Standard plaster thickness: 12 mm (smooth internal face), 15 mm (rough face), 20 mm (external 2-coat)',
    isCitations: [
      {code: 'IS 2212:1991', title: 'Code of Practice for Brickwork', clauses: 'Cl. 6.3, 6.4 & 7', keyProvision: 'Governs brick soaking, frog-up laying, English/Flemish bonds, 10 mm joints, max 1.5 m daily lift, and 7-day curing.'},
      {code: 'IS 1077:1992', title: 'Common Burnt Clay Building Bricks', clauses: 'Cl. 4–7', keyProvision: 'Specifies 190×90×90 mm modular dimensions, strength classes (3.5–35 MPa), ≤ 20% absorption, and efflorescence limits.'},
      {code: 'IS 1200 (Parts 3 & 12)', title: 'Methods of Measurement of Building Works', clauses: 'Part 3 Cl. 3.3 & Part 12 Cl. 4', keyProvision: 'Defines opening deduction thresholds (0.1 m² brickwork; 0.5 m² & 3.0 m² plastering) for billing/QS.'},
    ],
    steps: [
      {heading: 'Brick Quality & Frog Placement', detail: 'Test bricks for 190×90×90 mm size, metallic ring when struck, 24-hr water absorption ≤ 20%, and nil/slight efflorescence. Lay with frog facing upward.', clauseRef: 'IS 1077 & IS 2212'},
      {heading: 'Bonding, Lift Height & Curing', detail: 'Use English bond for load-bearing walls with queen closer next to quoin header to break vertical joints. Restrict height to 1.0–1.5 m/day and cure 7 days.', clauseRef: 'IS 2212 Cl. 6.5'},
      {heading: 'IS 1200 Quantity Surveying Deductions', detail: 'For brickwork, ignore openings ≤ 0.1 m² and lintel bearings. For plastering, ≤ 0.5 m² no deduction; 0.5–3.0 m² deduct one face (jambs not added); > 3.0 m² deduct both faces and add jambs/soffits/sills.', clauseRef: 'IS 1200 Parts 3 & 12'},
    ],
    table: {
      caption: 'IS 1200 Opening Deduction Rules — Brickwork vs Plastering',
      headers: ['Opening Area', 'Brickwork (IS 1200 Pt 3)', 'Plastering (IS 1200 Pt 12)'],
      rows: [
        ['Up to 0.1 m²', 'No deduction', 'No deduction'],
        ['0.1 m² to 0.5 m²', 'Full volume deducted', 'No deduction'],
        ['0.5 m² to 3.0 m²', 'Full volume deducted', 'Deduct 1 face only (no jambs added)'],
        ['Above 3.0 m²', 'Full volume deducted', 'Deduct both faces + add jambs/soffits'],
      ],
    },
    checkpoints: [
      {item: 'Check verticality with plumb bob and horizontal level with spirit level / mason line', tolerance: '±6 mm in 3 m height', standard: 'IS 2212'},
      {item: 'Rake mortar joints 10–15 mm deep while green to key subsequent plaster', tolerance: 'Clean brushed face', standard: 'IS 2212 Cl. 6.4'},
    ],
    diagramId: 'brick_masonry',
    photoPlateId: 'brick_masonry',
    photoNote: 'English bond clay brick wall under construction with uniform 10 mm mortar joints, plumb-bob alignment, and RCC lintel.',
    followUps: [
      'What are unit weights of brickwork, RCC, and mortar per IS 875 Part 1?',
      'Explain CPM vs PERT and critical path float in construction management.',
      'What are minimum concrete curing and formwork stripping times per IS 456?',
    ],
  },

  {
    id: 'bearing_capacity_shallow',
    title: 'Bearing Capacity of Shallow Foundations & Settlement (IS 6403 & IS 1904)',
    discipline: 'Geotechnical & Foundation',
    keywords: ['bearing capacity', 'terzaghi', 'is 6403', '6403', 'shallow foundation', 'general shear', 'local shear', 'water table correction', 'safe bearing capacity', 'sbc', 'settlement', 'is 1904', '1904', 'rankine depth', 'isolated footing', 'raft foundation', 'punching shear', 'plate load test', 'spt'],
    codes: ['IS 6403:1981', 'IS 1904:1986', 'IS 456:2000'],
    shortAnswer:
      'As per IS 6403:1981, net ultimate bearing capacity of a shallow footing is qnu = cNc·scdcic + q(Nq−1)·sqdqiq + 0.5 BγNγ·sγdγiγ·W\', where safe bearing capacity qs = (qnu / FOS) + γDf (FOS = 2.5–3.0). For loose soils (φ < 29°), local shear reduces c and tan φ by 2/3; groundwater at footing base cuts the third term by half (W\' = 0.5). Under IS 1904:1986, permissible total settlement for RCC isolated footings is 50 mm (sand) / 75 mm (clay) and for rafts is 75 mm (sand) / 100 mm (clay).',
    detailedSummary:
      'Shallow foundations (Df ≤ B) must satisfy both shear failure safety (IS 6403) and serviceability settlement limits (IS 1904), with minimum foundation depth checked by Rankine\'s formula Df,min = (p/γ)[(1−sin φ)/(1+sin φ)]² and structural punching shear verified at d/2 from the column face (IS 456 Cl. 34).',
    keyPoints: [
      'IS 6403 equation includes shape (s), depth (d), inclination (i), and water table (W\' = 0.5 to 1.0) correction factors.',
      'General shear (dense sand/stiff clay, φ ≥ 36°): sudden tilting + surface heave; Local shear (φ < 29°): use 2/3 c & 2/3 tan φ.',
      'IS 1904 Settlement Limits: Isolated footing 50 mm (sand) / 75 mm (clay); Raft 75 mm (sand) / 100 mm (clay); Angular distortion ≤ 1/500.',
      'Isolated Footing (IS 456 Cl. 34): Clear cover = 50 mm; min edge thickness = 150 mm; one-way shear at d; punching shear at d/2.',
    ],
    formula: "qnu = cNc·scdcic + q(Nq-1)·sqdqiq + 0.5 BγNγ·sγdγiγ·W'  |  qs = (qnu / FOS) + γDf",
    formulaVars: 'c = cohesion, q = γDf overburden, B = footing width, W\' = water table factor (0.5 at base, 1.0 at ≥ B below)',
    isCitations: [
      {code: 'IS 6403:1981', title: 'Determination of Bearing Capacity of Shallow Foundations', clauses: 'Cl. 5.1 & 5.2', keyProvision: 'Provides general & local shear bearing capacity factors, shape/depth/inclination factors, and water table reduction W\'.'},
      {code: 'IS 1904:1986', title: 'Design and Construction of Foundations in Soils', clauses: 'Cl. 9 & Table 1', keyProvision: 'Prescribes minimum depth (≥ 500 mm / Rankine formula) and permissible total/differential settlements.'},
    ],
    steps: [
      {heading: 'Identify Shear Failure Mode', detail: 'For φ ≥ 36° (dense soil), use general shear directly. For φ ≤ 29° (loose/soft soil), apply local shear reductions cm = 2/3 c and tan φm = 2/3 tan φ; interpolate between 29° and 36°.', clauseRef: 'IS 6403 Cl. 5.1.1'},
      {heading: 'Apply Water Table & Shape Factors', detail: 'If water table lies at or above footing base, set W\' = 0.5 (submerged γ\'). If deeper than B below base, W\' = 1.0. Apply square/rectangular shape factors (sc=1.3, sγ=0.8 for square).', clauseRef: 'IS 6403 Cl. 5.1.2'},
      {heading: 'Check Settlement & Structural Shear', detail: 'Verify total settlement stays within IS 1904 limits (50/75 mm isolated, 75/100 mm raft), then design footing depth for two-way punching shear at d/2 and bending at column face.', clauseRef: 'IS 1904 & IS 456 Cl. 34'},
    ],
    table: {
      caption: 'IS 1904:1986 Permissible Settlement Limits for RCC Structures',
      headers: ['Foundation Type', 'Sand & Hard Clay (mm)', 'Plastic Clay (mm)', 'Max Angular Distortion'],
      rows: [
        ['Isolated Footing (RCC)', '50 mm', '75 mm', '1 / 500'],
        ['Raft Foundation (RCC)', '75 mm', '100 mm', '1 / 500'],
        ['Steel Structure (Isolated)', '50 mm', '50 mm', '1 / 300'],
      ],
    },
    checkpoints: [
      {item: 'Verify geotechnical borehole SPT N-value & SBC report before footing excavation', tolerance: 'Confirm strata matches design SBC', standard: 'IS 1892 / IS 6403'},
      {item: 'Lay 75–100 mm M10 PCC leveling course before placing footing reinforcement', tolerance: '50 mm clear cover over PCC', standard: 'IS 456 Cl. 26.4'},
    ],
    diagramId: 'bearing_capacity',
    photoPlateId: 'pile_foundation',
    photoNote: 'Deep foundation pit with PCC blinding layer and heavy bottom foundation reinforcement mat.',
    followUps: [
      'Explain bored pile foundation spacing, embedment, and load tests per IS 2911.',
      'What are retaining wall stability factors of safety and weep hole rules per IS 14458?',
      'Compare Standard vs Modified Proctor compaction tests per IS 2720.',
    ],
  },

  {
    id: 'pile_foundation_is2911',
    title: 'Pile Foundations, Spacing, Group Efficiency & Load Tests (IS 2911)',
    discipline: 'Geotechnical & Foundation',
    keywords: ['pile', 'pile foundation', 'pile cap', 'bored pile', 'driven pile', 'under reamed', 'under-reamed', 'negative skin friction', 'pile load test', 'initial test', 'routine test', 'pile spacing', 'group efficiency', 'is 2911', '2911', 'deep foundation'],
    codes: ['IS 2911 (Parts 1–4)'],
    shortAnswer:
      'Pile foundations (IS 2911) transfer heavy loads through weak top strata to firm bearing strata (end-bearing piles) or via shaft adhesion (friction piles). Minimum center-to-center spacing is 2.5D (end-bearing), 3.0D (friction piles), and 2.0D (compaction piles); piles embed 50 mm into the pile cap with ≥ 150 mm edge overhang and ≥ 50 mm cover. Under IS 2911 (Part 4):2013, Initial Load Test runs to 2.5× safe load and Routine Test to 1.5× safe load (safe load = least of 2/3 of load at 12 mm settlement or 50% of load at 10% pile dia settlement).',
    detailedSummary:
      'Bored cast-in-situ piles use bentonite/polymer slurry and tremie concreting (slump 150–200 mm, min M25 concrete, min 0.4% longitudinal steel) to prevent borehole collapse. Negative skin friction occurs when soft clay consolidates downward around the pile shaft, creating extra downdrag load.',
    keyPoints: [
      'Minimum Pile Spacing (IS 2911 Pt 1): 2.5D (end-bearing), 3.0D (friction), 2.0D (loose sand compaction piles).',
      'Bored Pile Detailing: Min concrete grade M25 (min cement 400 kg/m³ for tremie), min steel 0.4% Ag, cover ≥ 50 mm (75 mm marine).',
      'Pile Cap: Pile head chipped to sound cut-off level, embedded 50 mm into cap, min 150 mm overhang beyond outer pile face.',
      'IS 2911 Part 4 Load Test: Initial = 2.5× working load; Routine = 1.5× working load (settlement ≤ 12 mm at 1.5× safe load).',
    ],
    formula: 'Qu = Qp + Qs = Ap·(cNc + qNq + 0.5DγNγ) + Σ(α·c·As + K·σv·tan δ·As)',
    formulaVars: 'Qp = end-bearing tip resistance, Qs = shaft skin friction, D = pile diameter, α = adhesion factor',
    isCitations: [
      {code: 'IS 2911 (Part 1/Sec 2):2010', title: 'Bored Cast-in-Situ Concrete Piles', clauses: 'Cl. 6, 7 & 8', keyProvision: 'Specifies 2.5D/3D spacing, min M25 tremie concrete, 0.4% min steel, 50 mm cap embedment, and cut-off chipping.'},
      {code: 'IS 2911 (Part 4):2013', title: 'Load Test on Piles', clauses: 'Cl. 6 & 7', keyProvision: 'Mandates Initial (2.5×) and Routine (1.5×) vertical load test setups and 12 mm / 10%D safe load criteria.'},
    ],
    steps: [
      {heading: 'Pile Spacing & Group Action', detail: 'Space piles at ≥ 2.5D (end-bearing) or ≥ 3.0D (friction) to avoid overlapping pressure bulbs and reduction in group efficiency (Converse-Labarre formula).', clauseRef: 'IS 2911 Pt 1 Cl. 6.6'},
      {heading: 'Tremie Concreting & Cut-Off Level', detail: 'Maintain tremie pipe embedded ≥ 2 m inside fresh concrete (slump 150–200 mm), overpour ≥ 600 mm above cut-off level, and chip off contaminated laitance concrete before tying pile cap.', clauseRef: 'IS 2911 Pt 1 Cl. 8'},
      {heading: 'Pile Load Testing Criteria (Part 4)', detail: 'Safe load from Initial Test (2.5×) is the least of: (a) 2/3 of load causing 12 mm total settlement, or (b) 50% of load causing settlement equal to 10% of pile diameter.', clauseRef: 'IS 2911 Pt 4 Cl. 6.1.5'},
    ],
    table: {
      caption: 'IS 2911 Bored Cast-in-Situ Pile Specifications',
      headers: ['Parameter', 'IS 2911 Requirement', 'Reference'],
      rows: [
        ['Spacing (End-Bearing / Friction)', '≥ 2.5 D / ≥ 3.0 D', 'Part 1 Cl. 6.6'],
        ['Min Concrete Grade & Slump', 'M25 · 150–200 mm (Tremie)', 'Part 1 Cl. 7.3'],
        ['Min Longitudinal Steel & Cover', '0.4% Ag · Cover 50 mm', 'Part 1 Cl. 7.7'],
        ['Initial / Routine Test Load', '2.5× / 1.5× Safe Load', 'Part 4 Cl. 6'],
      ],
    },
    checkpoints: [
      {item: 'Check bentonite slurry density (1.03–1.12 g/cc) & sand content (< 7%) before tremie pour', tolerance: 'Clean borehole base', standard: 'IS 2911 Pt 1 Sec 2'},
      {item: 'Conduct Pile Integrity Testing (PIT) on working piles to detect necking/voids', tolerance: 'Continuous shaft impedance', standard: 'IS 14893'},
    ],
    diagramId: 'pile_footing',
    photoPlateId: 'pile_foundation',
    photoNote: 'Deep foundation pit displaying trimmed pile heads with projecting starter bars and heavy pile-cap raft mesh.',
    followUps: [
      'Explain Terzaghi and IS 6403 bearing capacity equations for shallow footings.',
      'What are RCC cantilever retaining wall stability checks per IS 14458?',
      'Explain Standard Proctor vs Modified Proctor compaction tests per IS 2720.',
    ],
  },

  {
    id: 'retaining_wall_earth_pressure',
    title: 'RCC Cantilever Retaining Wall, Earth Pressure & Weep Holes (IS 14458)',
    discipline: 'Geotechnical & Foundation',
    keywords: ['retaining wall', 'cantilever wall', 'counterfort', 'earth pressure', 'active earth pressure', 'passive earth pressure', 'rankine', 'coulomb', 'weep hole', 'weep holes', 'overturning', 'sliding', 'shear key', 'middle third', 'is 14458', '14458', 'backfill'],
    codes: ['IS 14458 (Part 2):1997', 'IS 456:2000'],
    shortAnswer:
      'An RCC cantilever retaining wall resists lateral backfill active earth pressure Pa = ½ Ka·γ·H² (where Rankine Ka = (1−sin φ)/(1+sin φ), acting at H/3 above base) via its stem, toe, and heel slabs. Mandatory stability checks (IS 14458) require FOS against Overturning ≥ 2.0 (≥ 1.55 in IS 456), FOS against Sliding ≥ 1.5 (add a shear key if inadequate), resultant within the middle-third (e ≤ B/6, no base tension), and 100 mm PVC weep holes with granular filter drainage to prevent hydrostatic water buildup.',
    detailedSummary:
      'Main flexural tension reinforcement is placed on the backfill (earth) face of the vertical stem, top face of the heel slab, and bottom face of the toe slab. Cantilever walls are economical up to 6–7 m height; taller walls use counterforts.',
    keyPoints: [
      'Active earth pressure coefficient Ka = (1 − sin φ)/(1 + sin φ) = tan²(45° − φ/2); Passive Kp = 1/Ka.',
      'Stability Factors: FOS Overturning ≥ 2.0 (1.55 factored); FOS Sliding ≥ 1.5; Eccentricity e ≤ B/6 (middle-third rule).',
      'Preliminary proportions: Base width B = 0.5H to 0.7H; Toe = B/3; Base slab thickness ≈ H/12; Stem top ≥ 200 mm.',
      'Drainage: 100 mm dia PVC weep holes @ 1.5–2.0 m staggered with 300–450 mm crushed-stone filter blanket behind stem.',
    ],
    formula: 'Ka = (1 - sin φ) / (1 + sin φ)  |  Pa = ½ Ka · γ · H² (at H/3)  |  qmax,min = (ΣV/B)·(1 ± 6e/B)',
    formulaVars: 'φ = soil friction angle, γ = backfill unit weight, H = retained height, B = base width, e = eccentricity',
    isCitations: [
      {code: 'IS 14458 (Part 2):1997', title: 'Guidelines for Retaining Wall — Design of Retaining/Breast Walls', clauses: 'Cl. 5, 6 & 7', keyProvision: 'Specifies Rankine/Coulomb active pressure, overturning/sliding FOS, middle-third bearing check, and weep hole spacing.'},
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 20.1 & 20.2', keyProvision: 'Sets factored stability checks against overturning (1.4) and sliding (1.4) under limit state design.'},
    ],
    steps: [
      {heading: 'Calculate Active Thrust & Overturning', detail: 'Compute Pa = ½ Ka·γ·H² acting at H/3 from base. Check FOS Overturning = ΣMresisting / ΣMoverturning ≥ 2.0 (about toe).', clauseRef: 'IS 14458 Cl. 6'},
      {heading: 'Check Sliding & Middle-Third Bearing', detail: 'Verify FOS Sliding = (μ·ΣV) / Pa ≥ 1.5 (provide bottom shear key if < 1.5). Confirm eccentricity e ≤ B/6 and qmax ≤ SBC.', clauseRef: 'IS 14458 Cl. 6.2'},
      {heading: 'Reinforcement Placement & Weep Holes', detail: 'Place primary vertical tension steel near the earth face of the stem, top of heel, and bottom of toe. Install 100 mm PVC weep holes with granular filter media.', clauseRef: 'IS 14458 Cl. 7'},
    ],
    table: {
      caption: 'Cantilever Retaining Wall Design & Stability Criteria',
      headers: ['Check / Element', 'Required Limit', 'Remedy if Exceeded'],
      rows: [
        ['FOS Overturning', '≥ 2.0 (1.55 seismic)', 'Increase base width B / heel'],
        ['FOS Sliding', '≥ 1.5', 'Add base shear key below stem'],
        ['Base Eccentricity e', '≤ B / 6 (No tension)', 'Widen toe / shift stem'],
        ['Weep Hole Drainage', '100 mm Ø @ 1.5–2.0 m', 'Add geotextile + stone filter'],
      ],
    },
    checkpoints: [
      {item: 'Verify main vertical stem steel is tied on the BACKFILL side (tension face)', tolerance: 'Exact design cover 40–50 mm', standard: 'IS 456 / IS 14458'},
      {item: 'Confirm weep holes slope slightly outward (1:20) and are backed by gravel filter', tolerance: 'Unobstructed drainage path', standard: 'IS 14458 Cl. 7'},
    ],
    diagramId: 'retaining_wall',
    photoPlateId: 'retaining_wall',
    photoNote: 'Cast RCC cantilever retaining wall stem featuring staggered PVC weep holes and granular drainage filter backfill.',
    followUps: [
      'Explain bearing capacity and water table correction per IS 6403.',
      'Compare Standard vs Modified Proctor compaction tests per IS 2720.',
      'What are pile foundation spacing and load test rules per IS 2911?',
    ],
  },

  {
    id: 'soil_proctor_cbr_atterberg',
    title: 'Soil Mechanics: Proctor Compaction, CBR & Atterberg Limits (IS 2720)',
    discipline: 'Geotechnical & Foundation',
    keywords: ['proctor', 'compaction', 'omc', 'mdd', 'modified proctor', 'standard proctor', 'cbr', 'california bearing ratio', 'atterberg', 'liquid limit', 'plastic limit', 'plasticity index', 'shrinkage limit', 'is 2720', '2720', 'soil classification', 'is 1498', 'consolidation', 'void ratio', 'porosity', 'permeability', 'darcy', 'triaxial', 'direct shear', 'core cutter', 'sand replacement'],
    codes: ['IS 2720 (Parts 5, 7, 8 & 16)', 'IS 1498:1970'],
    shortAnswer:
      'Under IS 2720, Standard Proctor (Part 7, Light Compaction) uses a 2.6 kg rammer falling 310 mm onto 3 layers × 25 blows in a 1000 cc mould, whereas Modified Proctor (Part 8, Heavy Compaction—used for highways/airports) uses a 4.9 kg rammer falling 450 mm onto 5 layers × 25 blows, yielding higher MDD and lower OMC. CBR (Part 16) penetrates a 50 mm plunger at 1.25 mm/min against standard loads 1370 kg (2.5 mm) and 2055 kg (5.0 mm). Atterberg limits (Part 5) define Plasticity Index Ip = WL − WP.',
    detailedSummary:
      'Compaction expels air instantaneously by mechanical energy (increasing dry density γd), whereas Consolidation expels pore water slowly from saturated clays under sustained load. Field compaction density is verified via Core Cutter (cohesive soils, Part 29) or Sand Replacement (granular soils, Part 28).',
    keyPoints: [
      'Standard Proctor (Pt 7): 2.6 kg, 310 mm drop, 3 layers × 25 blows | Modified Proctor (Pt 8): 4.9 kg, 450 mm drop, 5 layers × 25 blows.',
      'CBR (%) = (Test Load / Standard Load) × 100; Standard load = 1370 kg @ 2.5 mm & 2055 kg @ 5.0 mm (4-day soaked for IRC:37).',
      'Atterberg Limits (Pt 5): Liquid Limit WL (Casagrande 25 blows), Plastic Limit WP (3 mm rolled thread), Ip = WL − WP.',
      'Key Soil Relations: e = Vv/Vs, n = e/(1+e), S·e = w·G, γd = γ/(1+w); Darcy seepage v = k·i.',
    ],
    formula: 'S · e = w · G  |  γd = γ / (1 + w)  |  CBR = (Pt / Ps) × 100  |  Ip = WL - WP',
    formulaVars: 'S = saturation, e = void ratio, w = water content, G = specific gravity (≈2.65–2.70), Pt = test load, Ps = 1370/2055 kg',
    isCitations: [
      {code: 'IS 2720 (Parts 7 & 8)', title: 'Water Content–Dry Density Relation (Light & Heavy Compaction)', clauses: 'Part 7:1980 & Part 8:1983', keyProvision: 'Standardizes 1000 cc mould, 2.6 kg / 4.9 kg rammers, OMC, and MDD curves.'},
      {code: 'IS 2720 (Part 16):1987', title: 'Laboratory Determination of CBR', clauses: 'Cl. 3 & 4', keyProvision: 'Specifies 150×175 mm mould, 4-day soaking, 50 mm plunger at 1.25 mm/min, and 2.5/5.0 mm standard loads.'},
      {code: 'IS 2720 (Part 5) & IS 1498', title: 'Atterberg Limits & Soil Classification', clauses: 'A-Line Chart', keyProvision: 'Classifies fine soils (CL, CH, ML, MH) using A-line equation Ip = 0.73(WL − 20).'},
    ],
    steps: [
      {heading: 'Standard vs Modified Proctor', detail: 'Higher heavy compactive energy (4.9 kg × 450 mm × 5 layers) shifts the compaction peak upward and left (higher MDD, lower OMC). Never crosses the Zero Air Voids (S=100%) line.', clauseRef: 'IS 2720 Pt 7 & 8'},
      {heading: 'CBR Subgrade Strength Test', detail: 'Compact soil at OMC/MDD, soak 96 hrs under surcharge weights, penetrate 50 mm plunger at 1.25 mm/min, and adopt higher of 2.5 mm or 5.0 mm CBR (repeat if 5 mm > 2.5 mm).', clauseRef: 'IS 2720 Part 16'},
      {heading: 'Compaction vs Consolidation & Atterberg', detail: 'Compaction is rapid air expulsion in partially saturated soil; Consolidation is time-dependent water expulsion in saturated clay. Use Casagrande cup (25 blows) for WL and 3 mm thread for WP.', clauseRef: 'IS 2720 Pt 5 & 15'},
    ],
    table: {
      caption: 'IS 2720 Light (Standard) vs Heavy (Modified) Compaction Parameters',
      headers: ['Parameter', 'Standard Proctor (Part 7)', 'Modified Proctor (Part 8)'],
      rows: [
        ['Mould Volume', '1000 cc (100 Ø × 127.3 mm)', '1000 cc (100 Ø × 127.3 mm)'],
        ['Rammer Mass', '2.6 kg', '4.9 kg'],
        ['Height of Fall', '310 mm', '450 mm'],
        ['Layers × Blows/Layer', '3 layers × 25 blows', '5 layers × 25 blows'],
        ['Typical Use', 'Embankments & building fills', 'Highways (IRC:37) & airfields'],
      ],
    },
    checkpoints: [
      {item: 'Verify field dry density via Sand Replacement / Core Cutter reaches target % MDD', tolerance: '≥ 97% Heavy MDD for road subgrade', standard: 'MoRTH Table 300-2'},
      {item: 'Check compaction moisture on site stays within ±2% of lab OMC', tolerance: 'OMC ± 2%', standard: 'IS 2720 Pt 8'},
    ],
    diagramId: 'soil_proctor_cbr',
    photoPlateId: 'soil_lab',
    photoNote: 'Geotechnical laboratory bench featuring Standard Proctor compaction mould, brass IS sieve stack, Casagrande cup, and CBR press.',
    followUps: [
      'Explain flexible highway pavement layers and CBR design per IRC:37-2018.',
      'Explain Terzaghi and IS 6403 bearing capacity equations.',
      'What are retaining wall stability checks per IS 14458?',
    ],
  },

  {
    id: 'steel_connections_sections',
    title: 'Structural Steel Connections, Section Classes & Slenderness (IS 800 & IS 808)',
    discipline: 'Steel & Bridges',
    keywords: ['steel', 'is 800', '800', 'is 808', '808', 'bolted', 'bolt', 'hsfg', 'friction grip', 'bearing bolt', 'weld', 'fillet weld', 'butt weld', 'gusset', 'pitch', 'edge distance', 'slenderness', 'kl/r', 'ismb', 'iswb', 'ishb', 'ismc', 'plastic section', 'compact', 'plate girder', 'stiffener', 'purlin', 'truss'],
    codes: ['IS 800:2007', 'IS 808:2021'],
    shortAnswer:
      'Under IS 800:2007 Limit State Steel Design, partial safety factors are γm0 = 1.10 (yielding), γm1 = 1.25 (ultimate fracture), γmb = 1.25 (bolts), and γmw = 1.25 (shop weld) / 1.50 (site weld). Bolted joints require min pitch p ≥ 2.5d, min edge distance e ≥ 1.5do (rolled) or 1.7do (sheared), and max pitch ≤ min(16t, 200 mm) in tension or min(12t, 200 mm) in compression. Maximum slenderness ratio KL/r is 180 (DL+LL compression), 250 (wind/seismic reversal), and 400 (pure tension).',
    detailedSummary:
      'IS 800 classifies steel cross-sections into Class 1 (Plastic), Class 2 (Compact), Class 3 (Semi-compact), and Class 4 (Slender) based on flange b/tf and web d/tw width-to-thickness ratios. IS 808 standardizes hot-rolled Indian sections: ISMB (Medium Beam), ISLB (Light Beam), ISWB (Wide Flange Beam), ISHB (Heavy Column), ISMC (Channel), and ISA (Angles).',
    keyPoints: [
      'Partial Safety Factors (Table 5): γm0 = 1.10 (yield), γm1 = 1.25 (rupture), γmb = 1.25 (bolts), γmw = 1.25 (shop) / 1.50 (field).',
      'Bolt spacing (Cl. 10.2): Min pitch = 2.5d; Min edge = 1.5do (rolled) / 1.7do (sheared); Max edge = 12tε.',
      'Fillet Weld (Cl. 10.5): Min size = 3 mm (plate ≤ 10 mm); Effective throat tt = K × s (0.7s for 90°); Strength fwd = fu / (√3 · γmw).',
      'Max Slenderness KL/r (Table 3): 180 (DL+LL compression), 250 (wind/EQ compression), 350 (tension reversal), 400 (pure tension).',
    ],
    formula: 'Vdsb = (fub / √3)·(nn·Anb + ns·Asb) / γmb  |  Tdg = Ag·fy / γm0  |  tt = 0.7 × s',
    formulaVars: 'fub = bolt ultimate strength, Anb = 0.78 Asb net thread area, s = fillet weld leg size, ε = √(250/fy)',
    isCitations: [
      {code: 'IS 800:2007', title: 'General Construction in Steel — Code of Practice', clauses: 'Table 2, Table 3, Table 5 & Cl. 10.2–10.5', keyProvision: 'Governs section classes 1–4, slenderness limits, partial safety factors, bolted/HSFG and welded joint design.'},
      {code: 'IS 808:2021', title: 'Dimensions for Hot Rolled Steel Beam, Column, Channel & Angle Sections', clauses: 'Tables 1–6', keyProvision: 'Defines dimensional and sectional properties of ISMB, ISLB, ISWB, ISHB, ISMC, and ISA profiles.'},
    ],
    steps: [
      {heading: 'Bearing vs HSFG Bolted Connections', detail: 'Bearing bolts (4.6/8.8) transfer load via bolt shank shear and plate bearing; HSFG bolts (8.8S/10.9S) are pre-tensioned to transfer load by interface friction without slip (ideal for bridges/fatigue).', clauseRef: 'IS 800 Cl. 10.3 & 10.4'},
      {heading: 'Cross-Section Classification & Shear Buckling', detail: 'Classify flange b/tf (Plastic ≤ 9.4ε, Compact ≤ 10.5ε, Semi-compact ≤ 15.7ε). If unstiffened web d/tw > 67ε, provide transverse intermediate stiffeners.', clauseRef: 'IS 800 Table 2 & Cl. 8.4'},
      {heading: 'Fillet Weld Design', detail: 'Size fillet weld ≥ 3 mm (≤ t − 1.5 mm at square edge). Effective length = actual length − 2s (min 4s), throat thickness tt = 0.7s (for 60°–90° fusion faces).', clauseRef: 'IS 800 Cl. 10.5'},
    ],
    table: {
      caption: 'IS 800:2007 Table 3 — Maximum Effective Slenderness Ratios (KL/r)',
      headers: ['Member Type & Loading Condition', 'Max KL / r', 'IS 800 Reference'],
      rows: [
        ['Compression member carrying Dead + Imposed Loads', '180', 'Table 3 (i)'],
        ['Tension member with stress reversal due to Wind/Seismic', '350', 'Table 3 (v)'],
        ['Compression member carrying Wind / Seismic forces only', '250', 'Table 3 (ii)'],
        ['Compression flange of beam against lateral-torsional buckling', '300', 'Table 3 (iii)'],
        ['Pure Tension member (always in tension, except pre-tensioned)', '400', 'Table 3 (vi)'],
      ],
    },
    checkpoints: [
      {item: 'Verify bolt hole clearance do (d + 1 mm for M12–14, d + 2 mm for M16–24, d + 3 mm for > M24)', tolerance: 'Exact hole dia per Table 19', standard: 'IS 800 Table 19'},
      {item: 'Inspect site fillet welds via DPT / Ultrasonic testing and check throat gauge', tolerance: 'Zero undercut or porosity', standard: 'IS 816 / IS 800'},
    ],
    diagramId: 'steel_gusset_beam',
    photoPlateId: 'steel_truss',
    photoNote: 'Structural steel truss bolted gusset plate transferring diagonal and chord forces into rolled I-section girders.',
    followUps: [
      'Compare IRC Class AA, Class 70R, and Class A highway bridge live loads per IRC:6.',
      'Explain prestressed concrete (PSC) losses and concrete grades per IS 1343.',
      'How is design wind pressure calculated for steel sheds per IS 875 Part 3?',
    ],
  },

  {
    id: 'psc_bridges_irc6',
    title: 'Prestressed Concrete (PSC) & Highway Bridge Loads (IS 1343, IRC:112 & IRC:6)',
    discipline: 'Steel & Bridges',
    keywords: ['prestressed', 'psc', 'pre-tensioning', 'post-tensioning', 'prestress loss', 'losses of prestress', 'tendon', 'box girder', 'bridge', 'irc 6', 'irc:6', 'irc 112', 'irc:112', 'class aa', 'class 70r', '70r', 'class a', 'impact factor', 'elastomeric bearing', 'bridge bearing', 'pier', 'abutment', 'culvert'],
    codes: ['IS 1343:2012', 'IRC:112-2020', 'IRC:6-2017'],
    shortAnswer:
      'Prestressed Concrete (IS 1343:2012) introduces intentional compressive stress using high-tensile tendons (fpu ≈ 1860 MPa) so concrete stays crack-free under tension. Minimum concrete grade is M40 (pre-tensioned) and M30 (post-tensioned); total prestress losses (~15–20%) comprise Immediate losses (elastic shortening, friction, anchorage slip) and Time-dependent losses (creep, shrinkage, steel relaxation). Road bridges (IRC:6-2017) are designed for Class 70R (700 kN tracked / 1000 kN wheeled), Class AA (700 kN tracked), and Class A (554 kN train) live loads.',
    detailedSummary:
      'In pre-tensioning, wires are stressed on casting beds before concrete pour (bond transfer, used in precast sleepers/planks); in post-tensioning, cables are stressed through embedded ducts after concrete hardens and locked via end anchorages (used in long-span PSC box girder viaducts under IRC:112-2020).',
    keyPoints: [
      'IS 1343 Min Concrete Grade: M40 (Pre-tensioned) & M30 (Post-tensioned) to limit creep/shrinkage and anchorage bursting.',
      'Prestress Losses: Pre-tensioned (~20%: Elastic shortening, Shrinkage, Creep, Relaxation); Post-tensioned (~15%: adds Friction & Anchorage slip).',
      'IRC:6 Bridge Live Loads: Class AA Tracked (700 kN), Class 70R (700 kN tracked / 1000 kN wheeled), Class A (554 kN, all permanent bridges).',
      'Impact Factor (IRC:6 Class A, RC bridge): I = 4.5 / (6 + L), where L = effective span in meters.',
    ],
    formula: 'f = (P / A) ± (P·e / Z) ∓ (M / Z)  |  IRC Class A RC Impact = 4.5 / (6 + L)',
    formulaVars: 'P = effective prestress force, e = tendon eccentricity, Z = section modulus, M = bending moment, L = span (m)',
    isCitations: [
      {code: 'IS 1343:2012', title: 'Prestressed Concrete — Code of Practice', clauses: 'Cl. 6, Cl. 19.5 & Table 2', keyProvision: 'Defines M40/M30 minimum concrete grades, immediate & time-dependent prestress loss equations, and stress limits.'},
      {code: 'IRC:6-2017', title: 'Road Bridges — Loads and Load Combinations', clauses: 'Cl. 204 & 208', keyProvision: 'Prescribes Class 70R, Class AA, Class A/B vehicle configurations, impact factors, braking, and seismic combinations.'},
      {code: 'IRC:112-2020', title: 'Code of Practice for Concrete Road Bridges', clauses: 'Section 7 & 14', keyProvision: 'Unified limit state code for RCC and PSC bridges, durability cover (40–75 mm), and crack control.'},
    ],
    steps: [
      {heading: 'Pre-Tensioning vs Post-Tensioning', detail: 'Pre-tensioning stresses wires prior to casting (suitable for factory precast girders); Post-tensioning tensions strands through ducts after curing (ideal for cast-in-situ or segmental box-girder bridges).', clauseRef: 'IS 1343 Cl. 19'},
      {heading: 'Account for Prestress Losses', detail: 'Subtract immediate losses (elastic shortening, duct wobble/curvature friction P0·e^-(μθ+kx), wedge anchorage slip) and long-term creep, shrinkage, and relaxation losses.', clauseRef: 'IS 1343 Cl. 19.5.2'},
      {heading: 'IRC:6 Bridge Live Loads & Bearings', detail: 'Apply Class A on all permanent bridges plus Class 70R / AA on NH/SH expressways with impact factor. Support deck on elastomeric or POT-PTFE bearings over RCC piers.', clauseRef: 'IRC:6 & IRC:83'},
    ],
    table: {
      caption: 'Pre-Tensioned vs Post-Tensioned Concrete (IS 1343:2012)',
      headers: ['Feature', 'Pre-Tensioned', 'Post-Tensioned'],
      rows: [
        ['Tensioning Sequence', 'Before pouring concrete', 'After concrete reaches transfer strength'],
        ['Min Concrete Grade', 'M40', 'M30'],
        ['Force Transfer Mechanism', 'Steel-concrete bond', 'Mechanical end anchorages + grouted ducts'],
        ['Friction & Anchorage Slip Loss', 'Nil', 'Present (governed by μ, k, slip)'],
        ['Typical Application', 'Railway sleepers, precast beams', 'Long-span PSC box girder bridges'],
      ],
    },
    checkpoints: [
      {item: 'Verify cube strength reaches specified transfer strength (≥ 35–40 MPa) before stressing jacks', tolerance: 'Confirm elongation within ±5% of theory', standard: 'IS 1343 / IRC:112'},
      {item: 'Pressure-grout post-tensioning ducts with non-shrink cement grout immediately after stressing', tolerance: 'Prevents tendon corrosion', standard: 'IRC:112 Section 13'},
    ],
    diagramId: 'psc_box_girder',
    photoPlateId: 'psc_bridge',
    photoNote: 'Segmental prestressed concrete box-girder highway viaduct supported on elastomeric bearings and flared RCC piers.',
    followUps: [
      'Explain steel bolted gusset connections and ISMB sections per IS 800 & IS 808.',
      'What are pile foundation spacing and load tests per IS 2911?',
      'Explain seismic zones and base shear per IS 1893:2016.',
    ],
  },

  {
    id: 'water_tanks_is3370',
    title: 'RCC Liquid-Retaining Water Tanks & Crack Width Control (IS 3370:2021)',
    discipline: 'Hydraulics & Environmental',
    keywords: ['water tank', 'overhead tank', 'underground tank', 'liquid retaining', 'is 3370', '3370', 'crack width', 'waterstop', 'water bar', 'contraction joint', 'hoop tension', 'intze tank', 'clarifier'],
    codes: ['IS 3370 (Parts 1–4):2021'],
    shortAnswer:
      'As per IS 3370:2021 (Parts 1 & 2), RCC liquid-retaining structures require minimum M30 concrete grade, maximum water-cement ratio 0.45, minimum nominal cover 45 mm, and strict serviceability crack width control (≤ 0.2 mm general, ≤ 0.1 mm critical exposure). Minimum reinforcement in walls/floors is 0.35% (HYSD) or 0.64% (mild steel) placed symmetrically on both faces, with center-bulb PVC waterstops across movement/construction joints.',
    detailedSummary:
      'Water tanks must remain leak-proof under hydrostatic hoop tension and thermal/shrinkage stresses. IS 3370:2021 permits Limit State Design (checking 0.2 mm crack width under unfactored working load) or Working Stress Design (limiting steel stress σst ≤ 130 MPa for Fe415/Fe500).',
    keyPoints: [
      'Min Concrete Grade = M30; Max w/c = 0.45; Min Cement = 320 kg/m³ (max 400 kg/m³ to reduce thermal cracking).',
      'Nominal Clear Cover = 45 mm on liquid-retaining face; Max allowable crack width = 0.2 mm (0.1 mm severe).',
      'Min Steel (HYSD Fe415/500) = 0.35% of surface zone (0.24% for thin walls ≤ 100 mm); max bar spacing ≤ 300 mm.',
      'Hydrotesting: Fill tank slowly and hold 7 days; drop in water level must not exceed 1/500 of average depth or 10 mm in 24 hrs.',
    ],
    formula: 'Hoop Tension T = (γw · H · D) / 2  |  Max Crack Width wk ≤ 0.2 mm',
    formulaVars: 'γw = 9.81 kN/m³, H = water depth (m), D = internal circular tank diameter (m)',
    isCitations: [
      {code: 'IS 3370 (Parts 1 & 2):2021', title: 'Concrete Structures for Retaining Aqueous Liquids', clauses: 'Part 1 Cl. 7 & Part 2 Cl. 4 & 8', keyProvision: 'Specifies min M30 grade, 45 mm cover, 0.2 mm crack width limit, min 0.35% HYSD steel, and hydrotesting.'},
    ],
    steps: [
      {heading: 'Impermeable Concrete & Cover', detail: 'Specify min M30 concrete, w/c ≤ 0.45, 45 mm nominal cover, and optional integral waterproofing admixture for dense pore structure.', clauseRef: 'IS 3370 Pt 1 Cl. 7'},
      {heading: 'Crack Width & Hoop Tension Check', detail: 'In circular tanks, design horizontal ring bars for hoop tension T = γw·H·D/2 keeping steel stress low (≤ 130 MPa WSM or wk ≤ 0.2 mm LSM).', clauseRef: 'IS 3370 Pt 2 Cl. 4'},
      {heading: 'Joints, Waterstops & Hydrotest', detail: 'Install 230 mm center-bulb PVC waterstops at wall-base and contraction joints (spaced ≤ 7.5 m) sealed with polysulphide; pass 7-day full-height hydrotest.', clauseRef: 'IS 3370 Pt 1 Cl. 10'},
    ],
    table: {
      caption: 'IS 3370:2021 Key Design Parameters for RCC Water Tanks',
      headers: ['Parameter', 'Mandatory Value', 'Reference'],
      rows: [
        ['Minimum Concrete Grade', 'M30', 'Part 1 Cl. 7.1'],
        ['Maximum Water-Cement Ratio', '0.45', 'Part 1 Cl. 7.1'],
        ['Minimum Nominal Cover', '45 mm', 'Part 1 Cl. 7.4'],
        ['Permissible Crack Width', '0.2 mm (0.1 mm critical)', 'Part 2 Cl. 4.3'],
        ['Min Steel (HYSD / Mild)', '0.35% / 0.64%', 'Part 2 Cl. 8.1'],
      ],
    },
    checkpoints: [
      {item: 'Provide chamfered internal corner haunch (150×150 mm) at wall-to-base-slab junction', tolerance: 'Reduces stress concentration', standard: 'IS 3370 Pt 2'},
      {item: 'Perform 7-day hydrotest after 28-day curing before applying external backfill/plaster', tolerance: 'No damp patches / drop ≤ 10 mm/24h', standard: 'IS 3370 Pt 1 Cl. 10'},
    ],
    diagramId: 'water_tank_joint',
    photoPlateId: 'hydraulic_water',
    photoNote: 'Circular reinforced concrete water treatment clarifier basin and perimeter tank wall.',
    followUps: [
      'List drinking water quality standards (pH, TDS, turbidity, hardness) per IS 10500:2012.',
      'Explain V-notch weir discharge and Manning open-channel equation.',
      'What are BOD, COD, and self-cleansing velocity in sewage design?',
    ],
  },

  {
    id: 'drinking_water_is10500',
    title: 'Drinking Water Quality Standards & Limits (IS 10500:2012)',
    discipline: 'Hydraulics & Environmental',
    keywords: ['drinking water', 'water quality', 'is 10500', '10500', 'ph', 'tds', 'turbidity', 'hardness', 'chloride', 'fluoride', 'nitrate', 'residual chlorine', 'coliform', 'e coli', 'potable', 'iron', 'arsenic', 'coagulation', 'alum', 'chlorination', 'filtration'],
    codes: ['IS 10500:2012'],
    shortAnswer:
      'IS 10500:2012 defines Acceptable Limits (and Permissible Limits in absence of alternate source) for potable water in India: pH 6.5–8.5 (no relaxation), Turbidity 1 NTU (max 5 NTU), TDS 500 mg/L (max 2000 mg/L), Total Hardness 200 mg/L (max 600 mg/L), Chloride 250 mg/L (max 1000 mg/L), Fluoride 1.0 mg/L (max 1.5 mg/L), Nitrate 45 mg/L (no relaxation), Free Residual Chlorine ≥ 0.2 mg/L, and Zero E. coli/Coliform per 100 mL.',
    detailedSummary:
      'Municipal water treatment trains follow Screening → Aeration → Coagulation/Flocculation (Alum) → Sedimentation (Clarifier) → Rapid Sand Filtration → Disinfection (Chlorination) to satisfy IS 10500 standards before distribution.',
    keyPoints: [
      'pH = 6.5 to 8.5 (No relaxation); Turbidity = 1 NTU (Permissible 5 NTU); Color = 5 Hazen (max 15).',
      'TDS = 500 mg/L (max 2000); Total Hardness (as CaCO3) = 200 mg/L (max 600); Chloride = 250 mg/L (max 1000).',
      'Health-critical toxins (No relaxation): Nitrate ≤ 45 mg/L, Arsenic ≤ 0.01 mg/L, Lead ≤ 0.01 mg/L; Fluoride 1.0–1.5 mg/L.',
      'Microbial safety: Free residual chlorine ≥ 0.2 mg/L (1.0 mg/L during viral outbreaks); E. coli = 0 / 100 mL.',
    ],
    formula: 'Hardness (mg/L as CaCO₃) = (Ca²⁺ × 50/20) + (Mg²⁺ × 50/12.15)',
    formulaVars: 'Measured in mg/L (ppm); 1 NTU = Nephelometric Turbidity Unit',
    isCitations: [
      {code: 'IS 10500:2012', title: 'Drinking Water — Specification (Second Revision)', clauses: 'Tables 1, 2, 3 & 6', keyProvision: 'Establishes acceptable & permissible physical, chemical, toxic, and bacteriological potable water limits.'},
    ],
    steps: [
      {heading: 'Physical & Organoleptic Limits', detail: 'Check pH (6.5–8.5), turbidity (≤ 1 NTU acceptable, 5 NTU max), color (≤ 5 Hazen), and agreeable taste/odor.', clauseRef: 'IS 10500 Table 1'},
      {heading: 'Dissolved Solids, Hardness & Ions', detail: 'Keep TDS ≤ 500 mg/L, Hardness ≤ 200 mg/L (prevents scale), Iron ≤ 0.3 mg/L, Chloride ≤ 250 mg/L, and Fluoride 1.0 mg/L (excess > 1.5 mg/L causes fluorosis).', clauseRef: 'IS 10500 Table 2'},
      {heading: 'Bacteriological & Disinfection Residual', detail: 'Maintain ≥ 0.2 mg/L free residual chlorine at tail-end taps and verify 0 E. coli/thermotolerant coliforms per 100 mL.', clauseRef: 'IS 10500 Table 6'},
    ],
    table: {
      caption: 'IS 10500:2012 Key Drinking Water Quality Limits',
      headers: ['Parameter', 'Acceptable Limit', 'Permissible (No Alt.)', 'Unit'],
      rows: [
        ['pH Value', '6.5 – 8.5', 'No relaxation', '—'],
        ['Turbidity', '1', '5', 'NTU'],
        ['Total Dissolved Solids (TDS)', '500', '2000', 'mg/L'],
        ['Total Hardness (as CaCO₃)', '200', '600', 'mg/L'],
        ['Fluoride / Nitrate', '1.0 / 45', '1.5 / No relaxation', 'mg/L'],
        ['Free Residual Chlorine', '0.2 (min)', '1.0 (outbreaks)', 'mg/L'],
        ['E. coli / Coliform', 'Absent (0)', 'No relaxation', 'per 100 mL'],
      ],
    },
    checkpoints: [
      {item: 'Verify jar test for optimum alum coagulant dosage whenever raw turbidity spikes', tolerance: 'Settled turbidity < 5 NTU', standard: 'CPHEEO Manual'},
      {item: 'Test free residual chlorine at farthest distribution network tap daily', tolerance: '≥ 0.2 mg/L', standard: 'IS 10500:2012'},
    ],
    diagramId: 'hydraulic_weir',
    photoPlateId: 'hydraulic_water',
    photoNote: 'Circular RCC sedimentation clarifier tank and treated water effluent weir at a municipal water treatment plant.',
    followUps: [
      'Explain RCC water tank crack width and concrete grade rules per IS 3370:2021.',
      'What are BOD, COD, and sewage treatment standards?',
      'Explain Manning equation and V-notch weir discharge measurement.',
    ],
  },

  {
    id: 'hydraulics_weir_wastewater',
    title: 'Open-Channel Hydraulics, Weirs & Wastewater Engineering (IS 9108 & CPHEEO)',
    discipline: 'Hydraulics & Environmental',
    keywords: ['manning', 'open channel', 'weir', 'v-notch', 'v notch', 'notch', 'hydraulic jump', 'froude', 'reynolds', 'bernoulli', 'head loss', 'darcy weisbach', 'hazen williams', 'bod', 'cod', 'sewage', 'sewer', 'septic tank', 'self cleansing', 'velocity', 'discharge', 'canal', 'spillway', 'is 9108', 'is 2470'],
    codes: ['IS 9108', 'IS 2470 (Part 1)', 'CPHEEO Manual'],
    shortAnswer:
      'Open-channel uniform flow velocity is governed by Manning\'s equation V = (1/n)·R^(2/3)·S^(1/2) (where R = A/P is hydraulic radius), and flow regime by Froude number Fr = V/√(gD) (< 1 subcritical, > 1 supercritical; a Hydraulic Jump transitions supercritical to subcritical flow while dissipating energy). For discharge measurement (IS 9108), a 90° V-notch weir uses Q = (8/15)Cd√(2g)·H^(5/2). In sewerage, minimum self-cleansing velocity is 0.6–0.75 m/s, BOD₅ measures biodegradable organics at 20°C over 5 days, and COD > BOD.',
    detailedSummary:
      'Pipe flow head loss is computed by Darcy-Weisbach hf = fLV²/(2gD) or Hazen-Williams, while open channels and storm drains use Manning\'s equation (n ≈ 0.013–0.015 for concrete). Sanitary sewers run partially full (0.5–0.8D) to keep ventilation and self-cleansing velocity.',
    keyPoints: [
      'Manning\'s Formula: V = (1/n) · R^(2/3) · S^(1/2); Q = A·V; Most economical rectangular channel: B = 2y, R = y/2.',
      'Weirs (IS 9108): Rectangular Q = (2/3)Cd·L·√(2g)·H^(3/2); 90° V-Notch Q = (8/15)Cd·√(2g)·H^(5/2) (best for low flows).',
      'Froude Number Fr = V/√(gD): Fr < 1 Subcritical, Fr = 1 Critical, Fr > 1 Supercritical; Reynolds Re < 2000 laminar (pipe).',
      'Sewerage: Self-cleansing velocity ≥ 0.6–0.75 m/s (max 2.5–3.0 m/s); BOD₅/COD ≈ 0.5–0.6 for domestic sewage; Septic tank detention = 24–48 hrs (IS 2470).',
    ],
    formula: 'V = (1/n)·R^(2/3)·S^(1/2)  |  Q(90° V-notch) = (8/15)·Cd·√(2g)·H^(5/2)  |  hf = fLV²/(2gD)',
    formulaVars: 'n = Manning roughness (0.013 concrete), R = A/P, S = bed slope, H = head over crest, f = friction factor',
    isCitations: [
      {code: 'IS 9108:1979', title: 'Liquid Flow Measurement in Open Channels Using Thin-Plate Weirs', clauses: 'Cl. 6 & 7', keyProvision: 'Standardizes rectangular and 90° V-notch sharp-crested weir discharge equations and ventilated nappe rules.'},
      {code: 'IS 2470 (Part 1):1985', title: 'Design and Construction of Septic Tanks', clauses: 'Cl. 3 & 4', keyProvision: 'Specifies min width 750 mm, liquid depth 1.0–1.8 m, 24–48 hr detention, and 300 mm freeboard.'},
    ],
    steps: [
      {heading: 'Open-Channel & Pipe Hydraulics', detail: 'Use Manning equation for canals/storm drains (B = 2y gives minimum wetted perimeter for rectangular section) and Darcy-Weisbach hf = fLV²/2gD for pressurized water mains.', clauseRef: 'Hydraulics'},
      {heading: 'Weir Flow Measurement (IS 9108)', detail: 'Choose a 90° V-notch for accurate low-flow measurement (Q ∝ H^2.5) and rectangular weir for large flows (Q ∝ H^1.5), measuring head H at 3H–4H upstream.', clauseRef: 'IS 9108 Cl. 6'},
      {heading: 'Sewage BOD/COD & Self-Cleansing Velocity', detail: 'Maintain 0.6–0.75 m/s minimum velocity in sewers to prevent silting and ≤ 3.0 m/s to prevent scouring. Domestic sewage typically has BOD₅ = 200–300 mg/L (disposal limit ≤ 30 mg/L inland water).', clauseRef: 'CPHEEO / IS 2470'},
    ],
    table: {
      caption: 'Key Hydraulic & Environmental Design Benchmarks',
      headers: ['Parameter', 'Standard Value / Formula', 'Application'],
      rows: [
        ['Manning Roughness n (Concrete)', '0.013 – 0.015', 'RCC drains & lined canals'],
        ['Economical Rectangular Channel', 'Width B = 2y · R = y/2', 'Min excavation / lining'],
        ['Sewer Self-Cleansing Velocity', '0.60 – 0.75 m/s (Max 3.0 m/s)', 'Sanitary & storm sewers'],
        ['Treated Effluent BOD₅ Limit', '≤ 30 mg/L (inland surface)', 'STP discharge standard'],
      ],
    },
    checkpoints: [
      {item: 'Measure weir head H at 3H–4H upstream of crest to avoid drawdown curvature error', tolerance: 'Ventilated free nappe', standard: 'IS 9108'},
      {item: 'Provide manholes at every sewer bend, junction, gradient change, and max 30 m straight interval', tolerance: 'Watertight benching', standard: 'IS 1742'},
    ],
    diagramId: 'hydraulic_weir',
    photoPlateId: 'hydraulic_water',
    photoNote: 'Open rectangular concrete hydraulic channel discharging over a sharp-crested V-notch flow measuring weir.',
    followUps: [
      'List IS 10500:2012 drinking water limits (pH, TDS, turbidity, hardness).',
      'What are RCC water tank design requirements per IS 3370:2021?',
      'Explain concrete durability exposure classes per IS 456 Table 5.',
    ],
  },

  {
    id: 'construction_management_cpm',
    title: 'Construction Planning: CPM, PERT, Float, Billing & Site QA (IS 15883 / IS 1200)',
    discipline: 'RCC & Structural',
    keywords: ['cpm', 'pert', 'critical path', 'float', 'slack', 'earnest money', 'emd', 'security deposit', 'tender', 'boq', 'bar chart', 'gantt', 'crashing', 'dpr', 'ra bill', 'retention money', 'quality control', 'snag', 'dlp', 'defect liability', 'milestone', 'schedule'],
    codes: ['IS 15883', 'IS 1200', 'CPWD Works Manual'],
    shortAnswer:
      'CPM (Critical Path Method) is an activity-oriented, deterministic network for repetitive construction projects using a single time estimate, whereas PERT (Program Evaluation & Review Technique) is event-oriented and probabilistic using 3 time estimates—expected time te = (to + 4tm + tp)/6. The Critical Path is the longest-duration path with Zero Total Float; any delay on it delays project completion. Standard tender safeguards include EMD (~2%), Performance Guarantee (3–5%), Security Deposit/Retention (5–10%), and DLP (12 months).',
    detailedSummary:
      'Effective project execution combines CPM scheduling, Bar Bending & BOQ reconciliation (IS 1200), Running Account (RA) billing against Measurement Books (MB), and daily QA/QC pour cards.',
    keyPoints: [
      'CPM (Deterministic, 1 time, cost-time crashing) vs PERT (Probabilistic, 3 times: te = (to + 4tm + tp)/6, σ = (tp − to)/6).',
      'Critical Path = longest time path through network where Total Float = LFT − EFT = 0.',
      'Free Float = EST(next) − EFT (delay without affecting successor); Total Float = delay without delaying project finish.',
      'Contract terms: EMD (~2% bid security), Retention Money (5% held till Defect Liability Period), Escalation & Liquidated Damages (LD).',
    ],
    formula: 'PERT: te = (to + 4tm + tp) / 6  |  σ = (tp - to) / 6  |  Total Float = LST - EST',
    formulaVars: 'to = optimistic time, tm = most likely time, tp = pessimistic time, EST/LST = earliest/latest start time',
    isCitations: [
      {code: 'IS 15883 (Part 1):2009', title: 'Construction Project Management — Guidelines', clauses: 'Cl. 5 & 6', keyProvision: 'Covers time management, CPM network scheduling, cost control, quality assurance, and safety management.'},
      {code: 'IS 1200 (Parts 1–28)', title: 'Methods of Measurement of Building and Civil Engineering Works', clauses: 'General Rules', keyProvision: 'Standard basis for BOQ quantities, Measurement Books (MB), and contractor Running Account (RA) billing.'},
    ],
    steps: [
      {heading: 'CPM vs PERT Selection', detail: 'Use CPM for standard building/highway construction where activity durations are known; use PERT for R&D or uncertain mega-infrastructure with variable durations.', clauseRef: 'IS 15883 Pt 1'},
      {heading: 'Identify Critical Path & Floats', detail: 'Run forward pass (EST/EFT) and backward pass (LST/LFT). Activities with zero Total Float form the Critical Path and get top resource priority.', clauseRef: 'Network Analysis'},
      {heading: 'Billing, Reconciliation & QA/QC', detail: 'Record verified quantities in Measurement Book per IS 1200, reconcile theoretical vs actual cement & steel consumption (tolerance ±2–3%), and close RFI/pour-card checklists prior to every pour.', clauseRef: 'IS 1200 / CPWD'},
    ],
    table: {
      caption: 'CPM vs PERT & Key Construction Contract Terms',
      headers: ['Aspect', 'CPM', 'PERT'],
      rows: [
        ['Orientation', 'Activity-oriented', 'Event-oriented'],
        ['Time Model', 'Deterministic (1 estimate)', 'Probabilistic (3 estimates: to, tm, tp)'],
        ['Primary Focus', 'Time-cost trade-off (Crashing)', 'Time uncertainty & milestone probability'],
        ['Typical Use', 'Buildings, roads, bridges', 'First-of-a-kind mega / R&D projects'],
      ],
    },
    checkpoints: [
      {item: 'Sign off pre-pour RFI checklist (line/level, rebar BBS, cover, shuttering props) before every concrete pour', tolerance: '100% documented QA', standard: 'IS 15883'},
      {item: 'Reconcile steel wastage and cement consumption monthly against theoretical BOQ/BBS', tolerance: 'Steel wastage ≤ 3–5%', standard: 'Site QS Control'},
    ],
    diagramId: 'bbs_lap_length',
    photoPlateId: 'concrete_pour',
    photoNote: 'Coordinated site concrete pour managed through pre-pour QA/QC inspection, RMC scheduling, and CPM tracking.',
    followUps: [
      'Explain IS 1200 brickwork and plastering opening deduction rules.',
      'How do you calculate Bar Bending Schedule (BBS) cutting lengths per IS 2502?',
      'What are formwork stripping times and curing rules per IS 456?',
    ],
  },
];

// Keyword scoring helper for fast, accurate offline matching across 1,000+ questions
function normalizeQuery(text: string): string {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9./:-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function detectDisciplineFromText(
  normalized: string,
  hint?: 'All Disciplines' | CivilDiscipline
): CivilDiscipline {
  if (hint && hint !== 'All Disciplines') return hint;

  const patterns: Array<{discipline: CivilDiscipline; words: string[]}> = [
    {
      discipline: 'Highway & Surveying',
      words: ['camber', 'superelevation', 'highway', 'road', 'pavement', 'bitumen', 'asphalt', 'irc', 'gsb', 'wmm', 'dbm', 'survey', 'total station', 'leveling', 'levelling', 'benchmark', 'contour', 'sight distance', 'traffic', 'curve', 'carriageway', 'shoulder', 'subgrade'],
    },
    {
      discipline: 'Geotechnical & Foundation',
      words: ['soil', 'bearing capacity', 'footing', 'foundation', 'pile', 'retaining wall', 'proctor', 'cbr', 'atterberg', 'terzaghi', 'rankine', 'clay', 'sand', 'silt', 'consolidation', 'compaction', 'settlement', 'spt', 'borehole', 'shear strength', 'earth pressure', 'weep hole', 'excavation', 'shoring', 'raft'],
    },
    {
      discipline: 'Concrete Technology',
      words: ['concrete', 'cement', 'slump', 'cube', 'mix design', 'opc', 'ppc', 'aggregate', 'curing', 'bleeding', 'segregation', 'honeycomb', 'admixture', 'superplasticizer', 'workability', 'w/c', 'water cement', 'hydration', 'upv', 'rebound hammer', 'rmc', 'setting time', 'soundness', 'fineness', 'bulking'],
    },
    {
      discipline: 'Steel & Bridges',
      words: ['steel', 'bolt', 'weld', 'gusset', 'truss', 'ismb', 'iswb', 'ishb', 'slenderness', 'plate girder', 'bridge', 'prestressed', 'psc', 'tendon', 'post tension', 'pre tension', 'box girder', 'bearing', 'pier', 'abutment', 'class 70r', 'class aa', 'is 800', 'is 1343'],
    },
    {
      discipline: 'Hydraulics & Environmental',
      words: ['water', 'hydraulic', 'weir', 'notch', 'manning', 'channel', 'canal', 'froude', 'reynolds', 'bernoulli', 'pipe', 'pump', 'sewage', 'sewer', 'bod', 'cod', 'turbidity', 'tds', 'hardness', 'chlorine', 'water tank', 'septic', 'spillway', 'dam', 'irrigation', 'is 10500', 'is 3370'],
    },
  ];

  let bestDiscipline: CivilDiscipline = 'RCC & Structural';
  let bestHits = 0;

  for (const entry of patterns) {
    let hits = 0;
    for (const w of entry.words) {
      if (normalized.includes(w)) hits += w.includes(' ') ? 3 : 2;
    }
    if (hits > bestHits) {
      bestHits = hits;
      bestDiscipline = entry.discipline;
    }
  }

  return bestDiscipline;
}

const DISCIPLINE_FALLBACK_CONFIG: Record<
  CivilDiscipline,
  {
    diagramId: CadDiagramId;
    photoPlateId: PhotoPlateId;
    codes: string[];
    isCitations: IsCodeCitation[];
    formula: string;
    formulaVars: string;
    shortCore: string;
    keyPoints: string[];
  }
> = {
  'RCC & Structural': {
    diagramId: 'rcc_beam_stress',
    photoPlateId: 'rcc_rebar',
    codes: ['IS 456:2000', 'IS 13920:2016', 'IS 1786:2008'],
    isCitations: [
      {code: 'IS 456:2000', title: 'Plain and Reinforced Concrete — Code of Practice', clauses: 'Cl. 23, 26, 38–40', keyProvision: 'Master Indian Standard governing limit state design, durability cover, flexure, shear, deflection, and detailing.'},
      {code: 'IS 13920:2016', title: 'Ductile Design and Detailing of RC Structures', clauses: 'Cl. 6, 7 & 9', keyProvision: 'Seismic ductility, 1.4 strong-column ratio, 135° hooks, and confining reinforcement.'},
    ],
    formula: 'Mu,lim = 0.133 fck·b·d² (Fe500)  |  γc = 1.5, γs = 1.15',
    formulaVars: 'Partial safety factors for Limit State of Collapse under IS 456:2000 Cl. 36.4.2',
    shortCore:
      'Under IS 456:2000 Limit State Design, structural concrete elements are proportioned with partial safety factors γc = 1.5 (concrete) and γs = 1.15 (steel), minimum M20 grade, durability cover (20 mm slab, 25 mm beam, 40 mm column, 50 mm footing), and seismic ductile detailing per IS 13920:2016 where applicable.',
    keyPoints: [
      'Limit State partial safety factors: Concrete γc = 1.5, Reinforcement steel γs = 1.15; Load factor 1.5 (DL+LL).',
      'Minimum clear cover (IS 456 Table 16): Slab 20 mm, Beam 25 mm, Column 40 mm, Footing 50 mm.',
      'Ensure under-reinforced ductile behavior (xu < xu,max) and anchorage ≥ Ld at supports.',
      'Verify site QA/QC: cover blocks, bar spacing, 135° seismic hooks, and 7–10 day moist curing.',
    ],
  },
  'Concrete Technology': {
    diagramId: 'slump_cube_test',
    photoPlateId: 'concrete_pour',
    codes: ['IS 456:2000', 'IS 10262:2019', 'IS 1199:2018', 'IS 516:2021'],
    isCitations: [
      {code: 'IS 10262:2019', title: 'Concrete Mix Proportioning — Guidelines', clauses: 'Cl. 4 & 5', keyProvision: 'Target mean strength f\'ck = fck + 1.65S, exposure w/c ratio, and trial batch validation.'},
      {code: 'IS 1199 & IS 516', title: 'Fresh & Hardened Concrete Testing', clauses: 'Slump & 150 mm Cube', keyProvision: 'Workability verification on site and 7/28-day compressive strength compliance.'},
    ],
    formula: "f'ck = fck + 1.65 S  |  Ec = 5000 √fck  |  fcr = 0.7 √fck",
    formulaVars: 'fck = 28-day characteristic cube strength (MPa), S = standard deviation (4–5 MPa)',
    shortCore:
      'Concrete quality under IS 456:2000 and IS 10262:2019 is controlled by exposure-limited water-cement ratio (≤ 0.40–0.55), workability checks via the 300 mm Abrams slump cone (IS 1199), mechanical compaction with ≤ 1.5 m free-fall, min 7–10 days moist curing, and 150 mm cube compliance testing (IS 516).',
    keyPoints: [
      'Minimum RCC grade is M20 (Mild) up to M40 (Extreme); design mix mandatory for M25 and above.',
      'Target slump: 75–100 mm for normal RCC, 100–150 mm for pumped concrete (IS 456 Cl. 7).',
      'Minimum moist curing: 7 days for OPC (10 days dry) and 10 days for PPC/GGBS (14 days dry).',
      '28-day cube strength verified on 150 mm cubes cured at 27°C ± 2°C and loaded at 14 N/mm²/min.',
    ],
  },
  'Geotechnical & Foundation': {
    diagramId: 'bearing_capacity',
    photoPlateId: 'soil_lab',
    codes: ['IS 6403:1981', 'IS 1904:1986', 'IS 2911', 'IS 2720'],
    isCitations: [
      {code: 'IS 6403:1981', title: 'Bearing Capacity of Shallow Foundations', clauses: 'Cl. 5.1 & 5.2', keyProvision: 'Ultimate & safe bearing capacity with shape, depth, inclination, and water table factors.'},
      {code: 'IS 2720 & IS 1904', title: 'Soil Testing & Foundation General Requirements', clauses: 'Parts 5, 7, 8, 16', keyProvision: 'Governs Proctor compaction, CBR, Atterberg limits, and permissible settlement limits.'},
    ],
    formula: "qs = (qnu / FOS) + γ·Df  (FOS = 2.5–3.0)  |  S·e = w·G",
    formulaVars: 'qnu = net ultimate bearing capacity, Df = foundation depth, γ = soil unit weight',
    shortCore:
      'Geotechnical design under IS 6403, IS 1904, IS 2911, and IS 2720 verifies both shear bearing safety (FOS = 2.5–3.0) and permissible total/differential settlement (50–75 mm isolated, 75–100 mm raft), supported by SPT boreholes, Proctor OMC/MDD compaction control, and drainage protection.',
    keyPoints: [
      'Shallow footings (IS 6403): Check general vs local shear and groundwater reduction factor W\' (0.5–1.0).',
      'Settlement limits (IS 1904): 50 mm (sand) / 75 mm (clay) for isolated footings; 75 / 100 mm for rafts.',
      'Deep piles (IS 2911): Spacing 2.5D–3.0D; verify capacity via Initial (2.5×) and Routine (1.5×) load tests.',
      'Lab QA (IS 2720): Classify soil (IS 1498), establish OMC/MDD, and verify ≥ 95–97% field compaction.',
    ],
  },
  'Steel & Bridges': {
    diagramId: 'steel_gusset_beam',
    photoPlateId: 'steel_truss',
    codes: ['IS 800:2007', 'IS 808:2021', 'IS 1343:2012', 'IRC:6-2017'],
    isCitations: [
      {code: 'IS 800:2007', title: 'General Construction in Steel — Code of Practice', clauses: 'Cl. 5, 8 & 10', keyProvision: 'Limit state steel design, section classes 1–4, slenderness ratios, and bolted/welded joints.'},
      {code: 'IRC:6-2017 & IRC:112', title: 'Road Bridge Loads & Concrete Bridge Design', clauses: 'Cl. 204', keyProvision: 'Class 70R, AA, and A live loads, impact factor, and PSC box-girder durability.'},
    ],
    formula: 'γm0 = 1.10 · γm1 = 1.25 · γmb = 1.25  |  KL/r ≤ 180 (Compression DL+LL)',
    formulaVars: 'Partial safety factors for structural steel yield, fracture, and connections per IS 800 Table 5',
    shortCore:
      'Structural steel and bridge works follow IS 800:2007 (γm0 = 1.10, γm1 = 1.25, KL/r ≤ 180 for compression, bolt pitch ≥ 2.5d, edge ≥ 1.5do) and IRC:6 / IRC:112 / IS 1343 for highway live loads (Class 70R, AA, A), PSC M40/M30 girders, and elastomeric bearings.',
    keyPoints: [
      'IS 800 Limit State safety factors: γm0 = 1.10 (yield), γm1 = 1.25 (rupture), γmw = 1.25 shop / 1.50 site.',
      'Bolted connections: Min pitch 2.5d, min edge 1.5do (rolled) / 1.7do (sheared); HSFG for slip-critical bridges.',
      'Rolled profiles (IS 808): ISMB/ISWB beams, ISHB columns, ISMC channels, ISA equal/unequal angles.',
      'Bridge loading (IRC:6): Design for Class A plus Class 70R/AA with span-dependent impact factor.',
    ],
  },
  'Highway & Surveying': {
    diagramId: 'highway_camber_pavement',
    photoPlateId: 'highway_pavement',
    codes: ['IRC:73-1980', 'IRC:38-1988', 'IRC:37-2018', 'IS 73:2013'],
    isCitations: [
      {code: 'IRC:73 & IRC:38', title: 'Geometric Design & Horizontal Curves for Highways', clauses: 'Cl. 7.3 & Cl. 4', keyProvision: 'Camber (1.7–4.0%), superelevation e+f = V²/127R (emax 7%/10%), sight distance, and extra widening.'},
      {code: 'IRC:37-2018', title: 'Guidelines for the Design of Flexible Pavements', clauses: 'Cl. 3, 6 & 7', keyProvision: 'Layered pavement design (Subgrade, GSB, WMM, DBM, BC) using CBR and cumulative standard axles (MSA).'},
    ],
    formula: 'e + f = V² / (127 R)  |  h = W / (2n)  |  HI = BM + BS, RL = HI - FS',
    formulaVars: 'e = superelevation, f = 0.15, V = speed (km/h), R = radius (m), W = carriageway width',
    shortCore:
      'Highway geometric and pavement design under IRC:73, IRC:38, and IRC:37-2018 balances safe vehicle dynamics and drainage using 1.7–2.5% bituminous camber, superelevation e + f = V²/(127R) (max 7% plain / 10% hill), compacted Subgrade–GSB–WMM–DBM–BC layers with VG-30 bitumen (IS 73), and Total Station / Auto Level survey control.',
    keyPoints: [
      'Camber (IRC:73): 1.7–2.0% for CC & thick bituminous, 2.0–2.5% thin bituminous, 2.5–3.0% WBM, 3–4% earthen.',
      'Superelevation (IRC:38): Design e = V²/(225R), capped at 7% (plain), 10% (hill), 4% (urban); fmax = 0.15.',
      'Flexible layers (IRC:37): Compacted Subgrade (CBR ≥ 8%) → GSB → WMM → DBM → BC.',
      'Surveying check: Always work from whole to part and confirm ΣBS − ΣFS = Last RL − First RL.',
    ],
  },
  'Hydraulics & Environmental': {
    diagramId: 'hydraulic_weir',
    photoPlateId: 'hydraulic_water',
    codes: ['IS 10500:2012', 'IS 3370:2021', 'IS 9108'],
    isCitations: [
      {code: 'IS 10500:2012', title: 'Drinking Water — Specification', clauses: 'Tables 1–6', keyProvision: 'Potable water limits: pH 6.5–8.5, Turbidity 1–5 NTU, TDS 500–2000 mg/L, Cl₂ ≥ 0.2 mg/L.'},
      {code: 'IS 3370:2021 & IS 9108', title: 'RCC Water Tanks & Open-Channel Weirs', clauses: 'Part 1 & 2', keyProvision: 'M30 tank concrete, 0.2 mm crack width limit, PVC waterstops, and V-notch flow measurement.'},
    ],
    formula: 'V = (1/n)·R^(2/3)·S^(1/2)  |  Q = A·V  |  Fr = V / √(gD)',
    formulaVars: 'n = Manning roughness, R = hydraulic radius A/P, S = bed slope, Fr = Froude number',
    shortCore:
      'Hydraulics and environmental engineering follow Manning\'s open-channel flow V = (1/n)R^(2/3)S^(1/2), sharp-crested V-notch weirs (IS 9108), potable water limits under IS 10500:2012 (pH 6.5–8.5, TDS ≤ 500 mg/L, Turbidity ≤ 1 NTU), and impermeable M30 RCC water-retaining structures under IS 3370:2021 (crack width ≤ 0.2 mm, 45 mm cover).',
    keyPoints: [
      'Potable water (IS 10500): pH 6.5–8.5, TDS 500 mg/L, Hardness 200 mg/L, Turbidity 1 NTU, Zero E. coli.',
      'RCC Water Tanks (IS 3370): Min M30, max w/c 0.45, 45 mm cover, max crack width 0.2 mm, min 0.35% HYSD steel.',
      'Open-Channel Flow: Manning V = (1/n)R^(2/3)S^(1/2); V-notch Q ∝ H^(5/2) (IS 9108).',
      'Sewerage: Maintain 0.6–0.75 m/s self-cleansing velocity and treat effluent to BOD₅ ≤ 30 mg/L.',
    ],
  },
};

function findBestTopic(
  question: string,
  disciplineHint?: 'All Disciplines' | CivilDiscipline,
  codeFocus?: string
): {topic: OfflineTopicEntry | null; score: number} {
  const normQ = normalizeQuery(`${question} ${codeFocus || ''}`);
  if (!normQ) return {topic: null, score: 0};

  const qTokens = new Set(normQ.split(' ').filter((w) => w.length >= 2));

  let bestTopic: OfflineTopicEntry | null = null;
  let bestScore = 0;

  for (const topic of OFFLINE_TOPICS) {
    let score = 0;

    // Exact keyword & phrase scoring
    for (const kw of topic.keywords) {
      const nkw = kw.toLowerCase();
      if (normQ.includes(nkw)) {
        // Multi-word exact phrases or specific technical nouns score strongly
        const wordBoost = nkw.includes(' ') ? 14 : nkw.length >= 5 ? 9 : 6;
        score += wordBoost;
      } else if (nkw.includes(' ')) {
        const parts = nkw.split(' ').filter((p) => p.length > 2);
        const matchedParts = parts.filter((p) => qTokens.has(p)).length;
        if (matchedParts === parts.length && parts.length > 0) {
          score += 10;
        }
      }
    }

    // Code number match bonus (e.g. "456", "13920", "10500", "irc:73")
    for (const code of topic.codes) {
      const codeNumMatch = code.match(/\d{2,5}/);
      if (codeNumMatch && normQ.includes(codeNumMatch[0])) {
        score += 11;
      }
    }

    // Title token overlap
    const titleWords = normalizeQuery(topic.title)
      .split(' ')
      .filter((w) => w.length >= 4);
    for (const tw of titleWords) {
      if (qTokens.has(tw)) score += 3;
    }

    // Small discipline hint nudge
    if (
      disciplineHint &&
      disciplineHint !== 'All Disciplines' &&
      topic.discipline === disciplineHint
    ) {
      score += 2;
    }

    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  // Threshold ensures genuinely relevant topic match; otherwise discipline-tailored synthesis
  return bestScore >= 6 ? {topic: bestTopic, score: bestScore} : {topic: null, score: bestScore};
}

export function answerCivilQuestionOffline(options: {
  question: string;
  discipline?: 'All Disciplines' | CivilDiscipline;
  codeFocus?: string;
  interviewMode?: boolean;
}): EngineeringBrief {
  const {question, discipline, codeFocus, interviewMode} = options;
  const trimmed = question.trim();
  const {topic} = findBestTopic(trimmed, discipline, codeFocus);

  if (topic) {
    const diagram = CAD_DIAGRAMS[topic.diagramId];
    const callouts = PLATE_DEFAULT_CALLOUTS[topic.photoPlateId] || [];

    return {
      title: topic.title,
      discipline: topic.discipline,
      summary: interviewMode ? topic.shortAnswer : topic.detailedSummary,
      isCodes: topic.isCitations,
      explanationSteps: topic.steps,
      formulas: [
        {
          label: 'Governing Engineering Expression',
          expression: topic.formula,
          variables: topic.formulaVars,
          isReference: topic.codes.join(' / '),
        },
      ],
      designTable: topic.table,
      siteCheckpoints: topic.checkpoints,
      diagram,
      photoPlates: [
        {
          plateId: topic.photoPlateId,
          relevanceNote: topic.photoNote,
          callouts,
        },
      ],
      suggestedFollowUps: topic.followUps,
    };
  }

  // Intelligent discipline-aware fallback so every civil question gets accurate BIS/IRC references, CAD diagram, and photo
  const norm = normalizeQuery(`${trimmed} ${codeFocus || ''}`);
  const inferredDiscipline = detectDisciplineFromText(norm, discipline);
  const fb = DISCIPLINE_FALLBACK_CONFIG[inferredDiscipline];
  const diagram = CAD_DIAGRAMS[fb.diagramId];
  const plate = PHOTO_PLATE_ASSETS[fb.photoPlateId];

  const cleanTitle =
    trimmed.length > 78 ? `${trimmed.slice(0, 75).trim()}...` : trimmed;

  return {
    title: `${cleanTitle} — ${inferredDiscipline} Reference`,
    discipline: inferredDiscipline,
    summary: `${fb.shortCore} (Offline IS-Code Library match for "${cleanTitle}" under ${fb.codes.join(', ')}.)`,
    isCodes: fb.isCitations,
    explanationSteps: fb.keyPoints.map((kp, i) => ({
      heading: `IS-Code Principle ${i + 1}`,
      detail: kp,
      clauseRef: fb.codes[Math.min(i, fb.codes.length - 1)] || 'BIS / IRC',
    })),
    formulas: [
      {
        label: `${inferredDiscipline} Governing Check`,
        expression: fb.formula,
        variables: fb.formulaVars,
        isReference: fb.codes.join(' / '),
      },
    ],
    designTable: {
      caption: `Primary Governing Indian Standard Codes — ${inferredDiscipline}`,
      headers: ['IS / IRC Code', 'Standard Title', 'Key Clauses'],
      rows: fb.isCitations.map((c) => [c.code, c.title, c.clauses]),
    },
    siteCheckpoints: [
      {
        item: `Verify site execution complies with governing ${fb.codes[0]} tolerances and materials testing`,
        tolerance: 'Confirm approved GFC drawings & lab test reports',
        standard: fb.codes[0],
      },
      {
        item: 'Document pre-work QA/QC inspection checklist before proceeding to next construction stage',
        tolerance: 'Zero non-conformance',
        standard: fb.codes.join(' / '),
      },
    ],
    diagram,
    photoPlates: [
      {
        plateId: fb.photoPlateId,
        relevanceNote: plate.caption,
        callouts: PLATE_DEFAULT_CALLOUTS[fb.photoPlateId] || [],
      },
    ],
    suggestedFollowUps: [
      'What is highway camber and superelevation as per IRC:73 & IRC:38?',
      'What are minimum clear cover and formwork stripping times per IS 456:2000?',
      'Explain concrete slump test and 150 mm cube strength criteria per IS 1199 & IS 516.',
    ],
  };
}

export function answerInterviewQuestionOffline(
  question: string,
  index: number,
  sourceLabel = 'Offline IS-Code Engine'
): InterviewQAItem {
  const trimmed = question.trim();
  const {topic} = findBestTopic(trimmed);

  if (topic) {
    const diagram = CAD_DIAGRAMS[topic.diagramId];
    return {
      id: `qa-off-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
      question: trimmed,
      discipline: topic.discipline,
      interviewAnswer: topic.shortAnswer,
      keyPoints: topic.keyPoints.slice(0, 4),
      isCodes: topic.codes,
      formula: topic.formula,
      diagramId: topic.diagramId,
      diagramTitle: diagram.title,
      diagramSvg: diagram.svgMarkup,
      photoPlateId: topic.photoPlateId,
      photoCaption: topic.photoNote,
      sourceLabel,
    };
  }

  const inferredDiscipline = detectDisciplineFromText(normalizeQuery(trimmed));
  const fb = DISCIPLINE_FALLBACK_CONFIG[inferredDiscipline];
  const diagram = CAD_DIAGRAMS[fb.diagramId];
  const plate = PHOTO_PLATE_ASSETS[fb.photoPlateId];

  return {
    id: `qa-off-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
    question: trimmed,
    discipline: inferredDiscipline,
    interviewAnswer: fb.shortCore,
    keyPoints: fb.keyPoints,
    isCodes: fb.codes,
    formula: fb.formula,
    diagramId: fb.diagramId,
    diagramTitle: diagram.title,
    diagramSvg: diagram.svgMarkup,
    photoPlateId: fb.photoPlateId,
    photoCaption: plate.caption,
    sourceLabel,
  };
}

export function getOfflineLibraryStats(): {
  topicCount: number;
  diagramCount: number;
  photoCount: number;
} {
  return {
    topicCount: OFFLINE_TOPICS.length,
    diagramCount: Object.keys(CAD_DIAGRAMS).length,
    photoCount: Object.keys(PHOTO_PLATE_ASSETS).length,
  };
}

export function resolveDiagramSvg(item: InterviewQAItem): string {
  if (item.diagramSvg && item.diagramSvg.trim().startsWith('<svg')) {
    return item.diagramSvg;
  }
  if (item.diagramId && item.diagramId in CAD_DIAGRAMS) {
    return CAD_DIAGRAMS[item.diagramId as CadDiagramId].svgMarkup;
  }
  return CAD_DIAGRAMS.rcc_column_detail.svgMarkup;
}
