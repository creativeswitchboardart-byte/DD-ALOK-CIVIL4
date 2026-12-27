import type {EngineeringDiagram} from '../types/civil';

export type CadDiagramId =
  | 'highway_camber_pavement'
  | 'rcc_column_detail'
  | 'rcc_beam_stress'
  | 'rcc_slab_detail'
  | 'ductile_joint'
  | 'pile_footing'
  | 'slump_cube_test'
  | 'cover_curing_formwork'
  | 'bbs_lap_length'
  | 'steel_gusset_beam'
  | 'retaining_wall'
  | 'bearing_capacity'
  | 'soil_proctor_cbr'
  | 'brick_masonry'
  | 'water_tank_joint'
  | 'hydraulic_weir'
  | 'psc_box_girder'
  | 'seismic_frame';

const MARKERS = `<defs>
  <marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309"/>
  </marker>
  <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8"/>
  </marker>
  <marker id="arrS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A"/>
  </marker>
</defs>`;

function wrapSvg(body: string, titleCode: string, footerNote: string): string {
  return `<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg">
  ${MARKERS}
  <rect x="0" y="0" width="800" height="480" fill="#FFFFFF"/>
  ${body}
  <rect x="506" y="422" width="276" height="46" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.2"/>
  <line x1="506" y1="444" x2="782" y2="444" stroke="#CBD5E1" stroke-width="1"/>
  <text x="516" y="437" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">${titleCode}</text>
  <text x="516" y="459" font-family="'IBM Plex Mono', monospace" font-size="9.8" fill="#475569">${footerNote}</text>
</svg>`;
}

export const CAD_DIAGRAMS: Record<CadDiagramId, EngineeringDiagram> = {
  highway_camber_pavement: {
    title: 'Highway Camber, Superelevation & Flexible Pavement Cross-Section',
    scaleNote: 'Not to Scale · All dimensions in mm · Ref: IRC:73, IRC:38 & IRC:37-2018',
    svgMarkup: wrapSvg(
      `
      <text x="30" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. PARABOLIC / STRAIGHT CAMBER &amp; FLEXIBLE PAVEMENT LAYERS</text>
      <!-- Centerline -->
      <line x1="250" y1="54" x2="250" y2="395" stroke="#64748B" stroke-width="1" stroke-dasharray="6 4"/>
      <text x="256" y="68" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#64748B">CL (CROWN)</text>

      <!-- Bituminous Wearing Course (BC + DBM) with Camber Crown -->
      <polygon points="50,156 250,126 450,156 450,182 250,152 50,182" fill="#334155" fill-opacity="0.22" stroke="#0F172A" stroke-width="2"/>
      <!-- WMM Base Course -->
      <polygon points="50,182 250,152 450,182 450,224 250,194 50,224" fill="#CBD5E1" fill-opacity="0.55" stroke="#0F172A" stroke-width="1.6"/>
      <!-- GSB Granular Sub-base -->
      <polygon points="40,224 460,224 460,264 40,264" fill="#E2E8F0" fill-opacity="0.7" stroke="#0F172A" stroke-width="1.6"/>
      <!-- Compacted Subgrade -->
      <rect x="30" y="264" width="440" height="44" fill="#FEF3C7" fill-opacity="0.45" stroke="#0F172A" stroke-width="1.6"/>

      <!-- Surface Drainage Arrows -->
      <line x1="236" y1="118" x2="105" y2="138" stroke="#1D4ED8" stroke-width="1.8" marker-end="url(#arrB)"/>
      <line x1="264" y1="118" x2="395" y2="138" stroke="#1D4ED8" stroke-width="1.8" marker-end="url(#arrB)"/>
      <text x="166" y="114" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">Cross-Slope 2.0% (1 in 50)</text>

      <!-- Crown Height Dimension -->
      <line x1="468" y1="126" x2="468" y2="156" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <line x1="250" y1="126" x2="478" y2="126" stroke="#B45309" stroke-width="0.9" stroke-dasharray="3 3"/>
      <text x="480" y="144" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">h = W/2n</text>

      <!-- Layer Callouts -->
      <text x="250" y="172" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#0F172A">BC (40 mm) + DBM (80–110 mm)</text>
      <text x="250" y="213" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#0F172A">WMM Base Course (250 mm)</text>
      <text x="250" y="248" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#0F172A">GSB Granular Sub-Base (200 mm)</text>
      <text x="250" y="290" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#0F172A">Compacted Subgrade (500 mm, CBR ≥ 8%)</text>

      <!-- Carriageway Width Dimension -->
      <line x1="50" y1="328" x2="450" y2="328" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="250" y="346" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#B45309">Carriageway Width W = 7.0 m (2-Lane)</text>

      <!-- RIGHT PANEL: Superelevation on Horizontal Curve -->
      <text x="530" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. SUPERELEVATION (e)</text>
      <line x1="530" y1="260" x2="765" y2="260" stroke="#64748B" stroke-width="1.2" stroke-dasharray="5 3"/>
      <!-- Tilted Roadway -->
      <polygon points="545,258 755,204 755,222 545,274" fill="#DBEAFE" stroke="#0F172A" stroke-width="2"/>
      <!-- Vehicle Block -->
      <rect x="620" y="180" width="66" height="36" rx="4" transform="rotate(-14.5 653 198)" fill="#E2E8F0" stroke="#1D4ED8" stroke-width="1.8"/>
      <!-- Centrifugal Force P & Weight W -->
      <line x1="653" y1="196" x2="730" y2="196" stroke="#B45309" stroke-width="1.8" marker-end="url(#arrA)"/>
      <text x="734" y="199" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">P=Wv²/gR</text>
      <line x1="653" y1="196" x2="653" y2="250" stroke="#0F172A" stroke-width="1.6" marker-end="url(#arrS)"/>
      <text x="660" y="246" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">W</text>
      <!-- Outer edge elevation -->
      <line x1="762" y1="204" x2="762" y2="260" stroke="#1D4ED8" stroke-width="1.4" marker-start="url(#arrB)" marker-end="url(#arrB)"/>
      <text x="768" y="236" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#1D4ED8">eB</text>
      <text x="536" y="302" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">e + f = V² / (127 R)</text>
      <text x="536" y="320" font-family="'DM Sans', sans-serif" font-size="11" fill="#475569">emax = 7% (Plain) · 10% (Hill)</text>
      <text x="536" y="338" font-family="'DM Sans', sans-serif" font-size="11" fill="#475569">f = 0.15 lateral friction</text>

      <!-- Bottom Camber Table Summary -->
      <rect x="30" y="376" width="440" height="92" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="42" y="396" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">IRC:73 RECOMMENDED CAMBER VALUES</text>
      <text x="42" y="415" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">CC / High-Type Bituminous: 1.7% (Light) · 2.0% (Heavy Rain)</text>
      <text x="42" y="434" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Thin Bituminous Surface: 2.0% (Light) · 2.5% (Heavy Rain)</text>
      <text x="42" y="453" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">WBM / Gravel: 2.5–3.0%  |  Earthen Road: 3.0–4.0%</text>
      `,
      'STD DETAIL: CAMBER & PAVEMENT (IRC:73/37)',
      'UNIT: mm/m | emax: 7% | CAMBER: 2.0%'
    ),
    legend: [
      {symbol: 'h=W/2n', label: 'Crown Height', description: 'Central rise of carriageway above edge for rapid rainwater runoff.'},
      {symbol: 'e+f', label: 'Superelevation', description: 'Outer edge banking on horizontal curves to counteract centrifugal force.'},
      {symbol: 'BC/DBM', label: 'Bituminous Layers', description: 'Surface & binder courses resisting fatigue cracking under axle loads.'},
      {symbol: 'WMM/GSB', label: 'Granular Base', description: 'Load-spreading crushed stone layers protecting compacted soil subgrade.'},
    ],
  },

  rcc_column_detail: {
    title: 'RCC Column Cross-Section (450 × 450 mm) & Seismic Elevation Detailing',
    scaleNote: 'Not to Scale · All dimensions in mm · Ref: IS 456:2000 & IS 13920:2016',
    svgMarkup: wrapSvg(
      `
      <text x="40" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. COLUMN CROSS-SECTION (450 × 450)</text>
      <text x="430" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. ELEVATION — CONFINING ZONES</text>
      <rect x="88" y="84" width="220" height="220" fill="#E2E8F0" fill-opacity="0.55" stroke="#0F172A" stroke-width="2.2"/>
      <rect x="112" y="108" width="172" height="172" fill="none" stroke="#1D4ED8" stroke-width="2.4" rx="10"/>
      <polygon points="198,114 278,194 198,274 118,194" fill="none" stroke="#1D4ED8" stroke-width="1.6" stroke-dasharray="5 3"/>
      <path d="M 278 110 L 261 127 M 282 115 L 266 131" stroke="#B45309" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="122" cy="118" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="198" cy="118" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="274" cy="118" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="274" cy="194" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="274" cy="270" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="198" cy="270" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="122" cy="270" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <circle cx="122" cy="194" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="88" y1="336" x2="308" y2="336" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="198" y="356" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="12" fill="#B45309" font-weight="600">b = 450 mm</text>
      <line x1="56" y1="84" x2="56" y2="304" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="42" y="194" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="12" fill="#B45309" font-weight="600" transform="rotate(-90 42 194)">D = 450 mm</text>
      <line x1="274" y1="114" x2="328" y2="74" stroke="#0F172A" stroke-width="1"/>
      <text x="332" y="72" font-family="'DM Sans', sans-serif" font-size="11.5" font-weight="600" fill="#B45309">135° Hook</text>
      <text x="332" y="88" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">ext ≥ 6db (65 mm)</text>
      <text x="88" y="392" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Clear Cover: 40 mm (IS 456 Table 16)</text>
      <text x="88" y="412" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#1D4ED8">Steel: 0.8% ≤ Asc ≤ 4% (lapped) / 6%</text>
      <text x="88" y="432" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#475569">Min Bar: 12 mm φ · Min 4 Bars (Rect.)</text>

      <rect x="440" y="64" width="210" height="42" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="1.8"/>
      <text x="545" y="89" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" fill="#0F172A">BEAM-COLUMN JOINT</text>
      <rect x="500" y="106" width="90" height="256" fill="#E2E8F0" fill-opacity="0.45" stroke="#0F172A" stroke-width="2"/>
      <rect x="440" y="362" width="210" height="32" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="1.8"/>
      <text x="545" y="382" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" fill="#0F172A">FLOOR SLAB / FOOTING</text>
      <line x1="514" y1="68" x2="514" y2="390" stroke="#1D4ED8" stroke-width="2.6"/>
      <line x1="545" y1="68" x2="545" y2="390" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="576" y1="68" x2="576" y2="390" stroke="#1D4ED8" stroke-width="2.6"/>
      <g stroke="#1D4ED8" stroke-width="1.6">
        <line x1="510" y1="116" x2="580" y2="116"/><line x1="510" y1="128" x2="580" y2="128"/>
        <line x1="510" y1="140" x2="580" y2="140"/><line x1="510" y1="152" x2="580" y2="152"/>
        <line x1="510" y1="164" x2="580" y2="164"/><line x1="510" y1="176" x2="580" y2="176"/>
        <line x1="510" y1="292" x2="580" y2="292"/><line x1="510" y1="304" x2="580" y2="304"/>
        <line x1="510" y1="316" x2="580" y2="316"/><line x1="510" y1="328" x2="580" y2="328"/>
        <line x1="510" y1="340" x2="580" y2="340"/><line x1="510" y1="352" x2="580" y2="352"/>
      </g>
      <rect x="504" y="188" width="82" height="90" fill="#DBEAFE" fill-opacity="0.45" stroke="#1D4ED8" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="510" y1="210" x2="580" y2="210" stroke="#1D4ED8" stroke-width="1.4"/>
      <line x1="510" y1="240" x2="580" y2="240" stroke="#1D4ED8" stroke-width="1.4"/>
      <line x1="510" y1="268" x2="580" y2="268" stroke="#1D4ED8" stroke-width="1.4"/>
      <line x1="612" y1="106" x2="612" y2="178" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="622" y="138" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Zone lo</text>
      <text x="622" y="154" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">sc ≤ 100 mm</text>
      <line x1="612" y1="188" x2="612" y2="278" stroke="#1D4ED8" stroke-width="1.3" marker-start="url(#arrB)" marker-end="url(#arrB)"/>
      <text x="622" y="228" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">Mid-Half</text>
      <text x="622" y="244" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Lap Splice Zone</text>
      <line x1="612" y1="290" x2="612" y2="362" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="622" y="326" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Zone lo</text>
      <text x="622" y="342" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">≥ max(D, H/6, 450)</text>
      `,
      'STD DETAIL: RCC COLUMN (IS 456 / 13920)',
      'UNIT: mm | COVER: 40 mm | HOOK: 135°'
    ),
    legend: [
      {symbol: 'Asc', label: 'Longitudinal Steel', description: '0.8% to 6% gross area (4% max at laps), min 12 mm φ TMT bars.'},
      {symbol: 'lo', label: 'Confining Zone', description: 'End hinge length with closely spaced links ≤ 100 mm c/c.'},
      {symbol: '135°', label: 'Seismic Hook', description: 'Anchored into confined concrete core with 6db (≥ 65 mm) tail.'},
      {symbol: '40 mm', label: 'Nominal Cover', description: 'Minimum clear cover to outermost link per IS 456 Table 16.'},
    ],
  },

  rcc_beam_stress: {
    title: 'RCC Rectangular Beam Cross-Section & Limit State Stress-Strain Block',
    scaleNote: 'Not to Scale · Ref: IS 456:2000 Cl. 38.1 & Fig. 22',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. BEAM CROSS-SECTION</text>
      <text x="276" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. STRAIN PROFILE</text>
      <text x="510" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">C. STRESS BLOCK (IS 456)</text>

      <!-- Beam Section -->
      <rect x="64" y="72" width="144" height="256" fill="#E2E8F0" fill-opacity="0.55" stroke="#0F172A" stroke-width="2.2"/>
      <rect x="82" y="90" width="108" height="220" fill="none" stroke="#1D4ED8" stroke-width="2" rx="6"/>
      <!-- Compression hanger bars -->
      <circle cx="94" cy="102" r="5.5" fill="#1D4ED8"/>
      <circle cx="178" cy="102" r="5.5" fill="#1D4ED8"/>
      <!-- Tension main bars -->
      <circle cx="94" cy="296" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1"/>
      <circle cx="136" cy="296" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1"/>
      <circle cx="178" cy="296" r="7.5" fill="#1D4ED8" stroke="#0F172A" stroke-width="1"/>
      <!-- Neutral Axis line -->
      <line x1="48" y1="184" x2="758" y2="184" stroke="#64748B" stroke-width="1.2" stroke-dasharray="6 4"/>
      <text x="220" y="179" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">N.A.</text>

      <!-- Beam Dimensions -->
      <line x1="64" y1="350" x2="208" y2="350" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="136" y="368" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#B45309">b = 300 mm</text>
      <line x1="38" y1="72" x2="38" y2="296" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="26" y="190" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#B45309" transform="rotate(-90 26 190)">Eff. Depth d</text>
      <text x="64" y="396" font-family="'DM Sans', sans-serif" font-size="11" fill="#0F172A">Cover: 25 mm (Beam) · Ast Tension Steel</text>
      <text x="64" y="414" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">xu,max/d: 0.48 (Fe415) · 0.46 (Fe500)</text>

      <!-- Strain Diagram -->
      <line x1="352" y1="72" x2="352" y2="328" stroke="#0F172A" stroke-width="1.6"/>
      <line x1="352" y1="72" x2="432" y2="72" stroke="#1D4ED8" stroke-width="2"/>
      <line x1="432" y1="72" x2="274" y2="296" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="274" y1="296" x2="352" y2="296" stroke="#1D4ED8" stroke-width="2"/>
      <text x="394" y="64" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">εcu = 0.0035</text>
      <text x="286" y="314" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" font-weight="600" fill="#1D4ED8">0.002 + 0.87fy/Es</text>
      <!-- xu dimension -->
      <line x1="454" y1="72" x2="454" y2="184" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="462" y="132" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">xu</text>

      <!-- Stress Block -->
      <line x1="546" y1="72" x2="546" y2="328" stroke="#0F172A" stroke-width="1.6"/>
      <!-- Rectangular + Parabolic Stress Block -->
      <path d="M 546 72 L 664 72 L 664 120 Q 664 166 546 184 Z" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
      <text x="606" y="64" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">0.446 fck</text>
      <!-- Resultant Compression C -->
      <line x1="686" y1="118" x2="626" y2="118" stroke="#B45309" stroke-width="2" marker-end="url(#arrA)"/>
      <text x="692" y="114" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">C = 0.36 fck·b·xu</text>
      <text x="692" y="130" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">at 0.42 xu from top</text>
      <!-- Resultant Tension T -->
      <line x1="546" y1="296" x2="646" y2="296" stroke="#1D4ED8" stroke-width="2.2" marker-end="url(#arrB)"/>
      <text x="652" y="300" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">T = 0.87 fy·Ast</text>
      <!-- Lever Arm z -->
      <line x1="528" y1="118" x2="528" y2="296" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="518" y="220" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309" transform="rotate(-90 518 220)">z = d - 0.42xu</text>
      <text x="546" y="366" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">Mu,lim = 0.133 fck·b·d² (Fe500)</text>
      <text x="546" y="384" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">Mu,lim = 0.138 fck·b·d² (Fe415)</text>
      `,
      'STD DETAIL: RCC BEAM FLEXURE (IS 456)',
      'CL. 38.1 | MAX STRAIN: 0.0035 | γc=1.5'
    ),
    legend: [
      {symbol: '0.0035', label: 'Ultimate Concrete Strain', description: 'Maximum compressive strain in extreme concrete fiber at bending failure.'},
      {symbol: '0.36fck', label: 'Compressive Force C', description: 'Area of rectangular-parabolic stress block = 0.36 fck·b·xu.'},
      {symbol: '0.42xu', label: 'Centroid Depth', description: 'Line of action of compressive force measured from compression edge.'},
      {symbol: 'Ast', label: 'Tension Steel', description: 'Min 0.85bd/fy to max 0.04bD per IS 456 Cl. 26.5.1.'},
    ],
  },

  rcc_slab_detail: {
    title: 'One-Way vs Two-Way RCC Slab Reinforcement & Cranked Bar Detail',
    scaleNote: 'Not to Scale · Ref: IS 456:2000 Cl. 24 & Annex D',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. LONGITUDINAL SECTION — CRANKED / BENT-UP BAR DETAIL</text>
      <!-- Support Beams -->
      <rect x="46" y="136" width="66" height="120" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
      <rect x="688" y="136" width="66" height="120" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
      <!-- Slab Body -->
      <rect x="46" y="84" width="708" height="54" fill="#E2E8F0" fill-opacity="0.55" stroke="#0F172A" stroke-width="2"/>
      <!-- Bottom Straight Main Bar -->
      <line x1="62" y1="124" x2="738" y2="124" stroke="#1D4ED8" stroke-width="2.4"/>
      <!-- Cranked / Bent-up Bar (45 deg at 0.15L - 0.25L) -->
      <polyline points="62,98 205,98 232,124 568,124 595,98 738,98" fill="none" stroke="#B45309" stroke-width="2.4"/>
      <!-- Distribution Bars (dots) -->
      <g fill="#1D4ED8">
        <circle cx="150" cy="106" r="3"/><circle cx="185" cy="106" r="3"/>
        <circle cx="290" cy="116" r="3"/><circle cx="350" cy="116" r="3"/><circle cx="410" cy="116" r="3"/><circle cx="470" cy="116" r="3"/><circle cx="530" cy="116" r="3"/>
        <circle cx="620" cy="106" r="3"/><circle cx="655" cy="106" r="3"/>
      </g>
      <!-- Dimensions -->
      <line x1="112" y1="62" x2="232" y2="62" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="172" y="54" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">0.25 Lx (Hogging)</text>
      <line x1="112" y1="168" x2="688" y2="168" stroke="#0F172A" stroke-width="1.3" marker-start="url(#arrS)" marker-end="url(#arrS)"/>
      <text x="400" y="162" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">Clear Span Lx (Main Bars Along Shorter Span)</text>
      <text x="242" y="100" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#B45309">45° Crank (0.42 D)</text>
      <text x="400" y="110" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#1D4ED8">Sagging Tension Zone (20 mm Clear Cover)</text>

      <!-- Bottom Comparison: One-Way vs Two-Way Plan -->
      <text x="34" y="290" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. ONE-WAY SLAB (Ly/Lx ≥ 2)</text>
      <rect x="46" y="306" width="210" height="96" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.8"/>
      <!-- Main short-span lines -->
      <g stroke="#1D4ED8" stroke-width="2">
        <line x1="80" y1="306" x2="80" y2="402"/><line x1="120" y1="306" x2="120" y2="402"/>
        <line x1="160" y1="306" x2="160" y2="402"/><line x1="200" y1="306" x2="200" y2="402"/>
      </g>
      <!-- Distribution long-span dashed lines -->
      <line x1="46" y1="338" x2="256" y2="338" stroke="#64748B" stroke-width="1.2" stroke-dasharray="5 3"/>
      <line x1="46" y1="370" x2="256" y2="370" stroke="#64748B" stroke-width="1.2" stroke-dasharray="5 3"/>
      <text x="151" y="422" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Bends in 1 direction (Lx) · Dist. steel along Ly</text>

      <text x="300" y="290" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">C. TWO-WAY SLAB (Ly/Lx &lt; 2)</text>
      <rect x="310" y="306" width="166" height="96" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.8"/>
      <g stroke="#1D4ED8" stroke-width="1.8">
        <line x1="342" y1="306" x2="342" y2="402"/><line x1="376" y1="306" x2="376" y2="402"/>
        <line x1="410" y1="306" x2="410" y2="402"/><line x1="444" y1="306" x2="444" y2="402"/>
        <line x1="310" y1="330" x2="476" y2="330"/><line x1="310" y1="354" x2="476" y2="354"/>
        <line x1="310" y1="378" x2="476" y2="378"/>
      </g>
      <!-- Corner Torsion Mesh -->
      <rect x="310" y="306" width="34" height="24" fill="#FEF3C7" fill-opacity="0.7" stroke="#B45309" stroke-width="1.4"/>
      <text x="393" y="422" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Main bars both ways + Corner torsion mesh</text>
      <text x="514" y="328" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">Min Steel: 0.12% (HYSD)</text>
      <text x="514" y="348" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">Max Dia: D / 8 (Slab Thk)</text>
      <text x="514" y="368" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">Max Pitch: min(3d, 300mm)</text>
      <text x="514" y="388" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Clear Cover: 20 mm (Mild)</text>
      `,
      'STD DETAIL: RCC SLAB (IS 456 CL. 24)',
      'COVER: 20 mm | MIN STEEL: 0.12% HYSD'
    ),
    legend: [
      {symbol: 'Ly/Lx', label: 'Aspect Ratio', description: '≥ 2 behaves as one-way slab; < 2 spans in both orthogonal directions.'},
      {symbol: '0.25Lx', label: 'Crank Zone', description: 'Alternate bars bent up near supports to resist negative hogging moment.'},
      {symbol: '0.12%', label: 'Min HYSD Steel', description: 'Minimum shrinkage/temperature steel for Fe415/Fe500 per Cl. 26.5.2.1.'},
      {symbol: 'Torsion', label: 'Corner Mesh', description: 'Top & bottom mesh over Lx/5 × Lx/5 at discontinuous two-way corners.'},
    ],
  },

  ductile_joint: {
    title: 'Seismic Ductile Beam-Column Joint & Anchorage Detailing (IS 13920)',
    scaleNote: 'Not to Scale · Ref: IS 13920:2016 Cl. 6, 7 & 9',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">EXTERIOR SEISMIC BEAM-COLUMN JOINT — IS 13920:2016</text>
      <!-- Column Shaft -->
      <rect x="130" y="54" width="150" height="370" fill="#E2E8F0" fill-opacity="0.55" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Beam Framing In -->
      <rect x="280" y="166" width="460" height="140" fill="#E2E8F0" fill-opacity="0.55" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Column Main Vertical Bars -->
      <line x1="154" y1="60" x2="154" y2="418" stroke="#1D4ED8" stroke-width="3"/>
      <line x1="205" y1="60" x2="205" y2="418" stroke="#1D4ED8" stroke-width="2.4"/>
      <line x1="256" y1="60" x2="256" y2="418" stroke="#1D4ED8" stroke-width="3"/>
      <!-- Beam Top & Bottom Longitudinal Bars Anchored with 90-deg + Ld into Core -->
      <polyline points="725,186 168,186 168,368" fill="none" stroke="#B45309" stroke-width="2.8"/>
      <polyline points="725,286 184,286 184,110" fill="none" stroke="#1D4ED8" stroke-width="2.8"/>
      <!-- Confining Ties Continuous Through Joint Core -->
      <g stroke="#1D4ED8" stroke-width="1.8">
        <line x1="148" y1="100" x2="262" y2="100"/><line x1="148" y1="120" x2="262" y2="120"/><line x1="148" y1="140" x2="262" y2="140"/>
        <line x1="148" y1="176" x2="262" y2="176"/><line x1="148" y1="202" x2="262" y2="202"/><line x1="148" y1="228" x2="262" y2="228"/>
        <line x1="148" y1="254" x2="262" y2="254"/><line x1="148" y1="280" x2="262" y2="280"/><line x1="148" y1="300" x2="262" y2="300"/>
        <line x1="148" y1="330" x2="262" y2="330"/><line x1="148" y1="350" x2="262" y2="350"/><line x1="148" y1="370" x2="262" y2="370"/>
      </g>
      <!-- Closely Spaced Beam Plastic Hinge Stirrups over 2d -->
      <g stroke="#B45309" stroke-width="1.7">
        <line x1="300" y1="180" x2="300" y2="292"/><line x1="322" y1="180" x2="322" y2="292"/>
        <line x1="344" y1="180" x2="344" y2="292"/><line x1="366" y1="180" x2="366" y2="292"/>
        <line x1="388" y1="180" x2="388" y2="292"/><line x1="410" y1="180" x2="410" y2="292"/>
        <line x1="432" y1="180" x2="432" y2="292"/><line x1="454" y1="180" x2="454" y2="292"/>
      </g>
      <!-- Mid-span Beam Stirrups -->
      <g stroke="#1D4ED8" stroke-width="1.5">
        <line x1="510" y1="180" x2="510" y2="292"/><line x1="570" y1="180" x2="570" y2="292"/>
        <line x1="630" y1="180" x2="630" y2="292"/><line x1="690" y1="180" x2="690" y2="292"/>
      </g>
      <!-- Dimensions & Labels -->
      <line x1="280" y1="142" x2="454" y2="142" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="367" y="134" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">2d Hinge Zone (s ≤ d/4 or 8db)</text>
      <line x1="464" y1="142" x2="720" y2="142" stroke="#1D4ED8" stroke-width="1.3" marker-start="url(#arrB)" marker-end="url(#arrB)"/>
      <text x="592" y="134" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Mid-Span (s ≤ d/2)</text>
      <text x="302" y="340" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">ΣMc ≥ 1.4 × ΣMb  (Strong Column – Weak Beam)</text>
      <text x="302" y="362" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Beam bars anchored by Ld + 10db beyond inner column face</text>
      <text x="302" y="382" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• First beam stirrup placed at 50 mm from column face</text>
      <text x="302" y="402" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Continuous column confining ties maintained inside joint core</text>
      `,
      'STD DETAIL: DUCTILE JOINT (IS 13920)',
      'ΣMc ≥ 1.4ΣMb | 135° HOOK | 1ST LINK 50mm'
    ),
    legend: [
      {symbol: '1.4×', label: 'Strong-Column Ratio', description: 'Sum of column moment capacities must exceed 1.4× beam capacities.'},
      {symbol: 'Ld+10db', label: 'Joint Anchorage', description: 'Exterior beam longitudinal bars bent into core for full anchorage.'},
      {symbol: '2d', label: 'Beam Hinge Zone', description: 'Close stirrup spacing ≤ min(d/4, 8db, 100 mm) near column face.'},
      {symbol: 'Core', label: 'Joint Confinement', description: 'Column confining hoops continued uninterrupted through joint.'},
    ],
  },

  pile_footing: {
    title: 'Isolated Pad Footing & Bored Cast-In-Situ Pile Cap Foundation',
    scaleNote: 'Not to Scale · Ref: IS 456:2000 Cl. 34 & IS 2911 (Part 1)',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. ISOLATED SLOPED FOOTING (IS 456)</text>
      <text x="424" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. BORED PILE CAP FOUNDATION (IS 2911)</text>
      <!-- Ground Line -->
      <line x1="26" y1="112" x2="774" y2="112" stroke="#64748B" stroke-width="1.4" stroke-dasharray="6 4"/>
      <text x="34" y="106" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#64748B">NGL / EGL</text>

      <!-- Left: Isolated Footing -->
      <rect x="166" y="72" width="68" height="162" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <polygon points="74,284 74,254 166,234 234,234 326,254 326,284" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="2"/>
      <rect x="58" y="284" width="284" height="24" fill="#FEF3C7" fill-opacity="0.65" stroke="#0F172A" stroke-width="1.5"/>
      <!-- Rebar -->
      <polyline points="86,260 86,274 314,274 314,260" fill="none" stroke="#1D4ED8" stroke-width="2.4"/>
      <polyline points="178,76 178,266 138,266" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
      <polyline points="222,76 222,266 262,266" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
      <text x="200" y="300" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#0F172A">PCC 1:4:8 Bed (100 mm thk)</text>
      <line x1="74" y1="328" x2="326" y2="328" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="200" y="346" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Footing Width B · Cover = 50 mm</text>
      <text x="60" y="374" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Min edge thickness ≥ 150 mm (on soil)</text>
      <text x="60" y="392" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• One-way shear at d · Punching at d/2</text>

      <!-- Right: Pile Cap + 2 Bored Piles -->
      <rect x="562" y="72" width="76" height="96" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <rect x="442" y="168" width="316" height="82" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="2"/>
      <!-- 2 Piles -->
      <rect x="480" y="232" width="56" height="162" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <rect x="664" y="232" width="56" height="162" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <!-- Pile Cage & Cap Rebar -->
      <line x1="494" y1="184" x2="494" y2="388" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="522" y1="184" x2="522" y2="388" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="678" y1="184" x2="678" y2="388" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="706" y1="184" x2="706" y2="388" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="456" y1="234" x2="744" y2="234" stroke="#B45309" stroke-width="2.6"/>
      <line x1="456" y1="182" x2="744" y2="182" stroke="#1D4ED8" stroke-width="2"/>
      <!-- Pile Spacing Dimension -->
      <line x1="508" y1="306" x2="692" y2="306" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="600" y="298" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">S ≥ 2.5D to 3.0D</text>
      <text x="600" y="324" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Pile Embedment: 50 mm into cap</text>
      <text x="600" y="342" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Min Edge Overhang: 150 mm</text>
      <text x="600" y="360" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Pile Cover: 50 mm (≥ 75 mm soil)</text>
      `,
      'STD DETAIL: FOOTING & PILES (IS 456/2911)',
      'COVER: 50mm | PILE SPACING: 2.5D–3.0D'
    ),
    legend: [
      {symbol: '50 mm', label: 'Footing Cover', description: 'Minimum nominal cover to footing reinforcement per IS 456 Cl. 26.4.2.2.'},
      {symbol: '2.5D–3D', label: 'Pile Spacing', description: 'Center-to-center spacing (2.5D end-bearing, 3.0D friction piles).'},
      {symbol: 'd/2', label: 'Punching Shear', description: 'Critical two-way shear perimeter taken at d/2 from column face.'},
      {symbol: 'PCC', label: 'Leveling Bed', description: '75–100 mm lean concrete blinding layer beneath foundation mat.'},
    ],
  },

  slump_cube_test: {
    title: 'Abrams Slump Cone Workability Test & 150 mm Cube Compression Setup',
    scaleNote: 'Not to Scale · All dimensions in mm · Ref: IS 1199 (Part 2):2018 & IS 516:2021',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. ABRAMS SLUMP CONE APPARATUS (IS 1199)</text>
      <text x="456" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. 150 mm CUBE TEST (IS 516)</text>

      <!-- Base Plate -->
      <rect x="44" y="302" width="380" height="12" fill="#475569" stroke="#0F172A" stroke-width="1.4"/>
      <!-- Galvanized Slump Cone Frustum -->
      <polygon points="104,102 174,102 209,302 69,302" fill="#E2E8F0" stroke="#0F172A" stroke-width="2.2"/>
      <!-- 3 Layer Lines -->
      <line x1="93" y1="168" x2="185" y2="168" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="81" y1="235" x2="197" y2="235" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="139" y="142" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#334155">Layer 3 (25 blows)</text>
      <text x="139" y="208" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#334155">Layer 2 (25 blows)</text>
      <text x="139" y="274" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#334155">Layer 1 (25 blows)</text>
      <!-- Top & Bottom Dia Dimensions -->
      <line x1="104" y1="84" x2="174" y2="84" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="139" y="76" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Ø 100 mm</text>
      <line x1="69" y1="332" x2="209" y2="332" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="139" y="348" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Ø 200 mm</text>
      <line x1="48" y1="102" x2="48" y2="302" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="36" y="202" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309" transform="rotate(-90 36 202)">H = 300 mm</text>

      <!-- Slumped Fresh Concrete Mound -->
      <path d="M 262 302 Q 280 182 325 182 Q 370 182 388 302 Z" fill="#CBD5E1" stroke="#0F172A" stroke-width="2"/>
      <!-- Tamping Rod Across Top -->
      <line x1="104" y1="102" x2="365" y2="102" stroke="#1D4ED8" stroke-width="2.4"/>
      <text x="310" y="94" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" font-weight="600" fill="#1D4ED8">16 mm φ × 600 mm Rod</text>
      <!-- Measured Slump Value -->
      <line x1="325" y1="102" x2="325" y2="182" stroke="#B45309" stroke-width="1.8" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="334" y="146" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">True Slump</text>
      <text x="334" y="162" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">(mm)</text>

      <text x="44" y="382" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Lightly reinforced / Pavements: 25–75 mm (Low)</text>
      <text x="44" y="400" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Normal RCC Beams, Columns, Slabs: 75–100 mm (Medium)</text>
      <text x="44" y="418" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Pumped Concrete / Congested Rebar: 100–150 mm (High)</text>

      <!-- Right: 150 mm Cube in CTM -->
      <rect x="528" y="88" width="164" height="24" fill="#94A3B8" stroke="#0F172A" stroke-width="1.6"/>
      <line x1="610" y1="54" x2="610" y2="86" stroke="#B45309" stroke-width="2.4" marker-end="url(#arrA)"/>
      <text x="620" y="72" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">14 N/mm²/min</text>
      <rect x="546" y="112" width="128" height="128" fill="#E2E8F0" stroke="#0F172A" stroke-width="2.2"/>
      <text x="610" y="172" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">150 × 150 × 150</text>
      <text x="610" y="190" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#1D4ED8">Concrete Cube</text>
      <rect x="528" y="240" width="164" height="24" fill="#94A3B8" stroke="#0F172A" stroke-width="1.6"/>
      <text x="466" y="302" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">fck = Pmax / (150 × 150) MPa</text>
      <text x="466" y="324" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• 3 layers × 35 strokes (16 mm rod)</text>
      <text x="466" y="344" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Cured in water at 27°C ± 2°C</text>
      <text x="466" y="364" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• 7-day ≈ 65% · 28-day = 100% fck</text>
      `,
      'STD DETAIL: SLUMP & CUBE TEST (IS 1199/516)',
      'CONE: 100/200/300mm | CUBE: 150mm'
    ),
    legend: [
      {symbol: '300mm', label: 'Abrams Cone', description: 'Top 100 mm, bottom 200 mm, height 300 mm; filled in 3 layers (IS 1199:2018).'},
      {symbol: '25×', label: 'Tamping Blows', description: '25 uniform strokes per layer using bullet-nosed 16 mm × 600 mm steel rod.'},
      {symbol: '150mm', label: 'Standard Cube', description: '3 cubes form 1 sample; tested at 14 N/mm²/min loading rate.'},
      {symbol: '27±2°C', label: 'Curing Tank', description: 'Clean water immersion until 7-day or 28-day CTM compression testing.'},
    ],
  },

  cover_curing_formwork: {
    title: 'Nominal Clear Cover, Curing & Formwork Stripping Schedule (IS 456)',
    scaleNote: 'Not to Scale · Ref: IS 456:2000 Cl. 11.3, Cl. 13.5 & Table 16',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. NOMINAL CLEAR COVER BY STRUCTURAL ELEMENT (IS 456)</text>
      <!-- 4 Mini Structural Cross-Sections -->
      <!-- Slab 20mm -->
      <rect x="44" y="64" width="155" height="90" fill="#E2E8F0" fill-opacity="0.6" stroke="#0F172A" stroke-width="2"/>
      <line x1="56" y1="136" x2="187" y2="136" stroke="#1D4ED8" stroke-width="2.6"/>
      <line x1="121" y1="136" x2="121" y2="154" stroke="#B45309" stroke-width="1.6"/>
      <text x="121" y="92" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="600" fill="#0F172A">SLAB</text>
      <text x="121" y="114" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="13" font-weight="600" fill="#B45309">20 mm</text>
      <text x="121" y="172" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Mild Exposure (15 if ≤12φ)</text>

      <!-- Beam 25mm -->
      <rect x="224" y="64" width="155" height="90" fill="#E2E8F0" fill-opacity="0.6" stroke="#0F172A" stroke-width="2"/>
      <rect x="242" y="82" width="119" height="54" fill="none" stroke="#1D4ED8" stroke-width="2"/>
      <text x="301" y="106" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="600" fill="#0F172A">BEAM</text>
      <text x="301" y="124" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="13" font-weight="600" fill="#B45309">25 mm</text>
      <text x="301" y="172" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">30 mm (Moderate)</text>

      <!-- Column 40mm -->
      <rect x="404" y="64" width="155" height="90" fill="#E2E8F0" fill-opacity="0.6" stroke="#0F172A" stroke-width="2"/>
      <rect x="428" y="84" width="107" height="50" fill="none" stroke="#1D4ED8" stroke-width="2"/>
      <text x="481" y="106" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="600" fill="#0F172A">COLUMN</text>
      <text x="481" y="124" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="13" font-weight="600" fill="#B45309">40 mm</text>
      <text x="481" y="172" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Min 40 mm (≥12φ bars)</text>

      <!-- Footing 50mm -->
      <rect x="584" y="64" width="170" height="90" fill="#E2E8F0" fill-opacity="0.6" stroke="#0F172A" stroke-width="2"/>
      <line x1="604" y1="126" x2="734" y2="126" stroke="#1D4ED8" stroke-width="2.8"/>
      <text x="669" y="92" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="600" fill="#0F172A">FOOTING / PILE</text>
      <text x="669" y="114" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="13" font-weight="600" fill="#B45309">50 mm</text>
      <text x="669" y="172" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">75 mm if cast against soil</text>

      <!-- Bottom Bar Chart: Formwork Stripping Time & Curing -->
      <text x="34" y="218" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. FORMWORK STRIPPING TIME (OPC, IS 456 CL. 11.3.1)</text>
      <text x="44" y="250" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Vertical Sides (Walls/Columns/Beams)</text>
      <rect x="300" y="236" width="44" height="18" fill="#1D4ED8"/><text x="352" y="250" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">16–24 hrs</text>

      <text x="44" y="280" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Slab Soffits (Props Re-fixed)</text>
      <rect x="300" y="266" width="84" height="18" fill="#1D4ED8"/><text x="392" y="280" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">3 Days</text>

      <text x="44" y="310" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Beam Soffits (Props Re-fixed)</text>
      <rect x="300" y="296" width="168" height="18" fill="#1D4ED8"/><text x="476" y="310" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">7 Days</text>

      <text x="44" y="340" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Slab Props (Span ≤ 4.5 m / &gt; 4.5 m)</text>
      <rect x="300" y="326" width="248" height="18" fill="#B45309"/><text x="556" y="340" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">7 / 14 Days</text>

      <text x="44" y="370" font-family="'DM Sans', sans-serif" font-size="11.5" fill="#0F172A">Beam / Arch Props (Span ≤ 6 m / &gt; 6 m)</text>
      <rect x="300" y="356" width="330" height="18" fill="#B45309"/><text x="638" y="370" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">14 / 21 Days</text>

      <rect x="44" y="402" width="440" height="62" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="422" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">MIN. MOIST CURING PERIOD (IS 456 CL. 13.5.1)</text>
      <text x="56" y="440" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">OPC Concrete: Min 7 Days (10 Days in Dry/Hot Weather)</text>
      <text x="56" y="456" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">PPC / PSC / Mineral Admixtures: Min 10 Days (14 Days Dry)</text>
      `,
      'STD DETAIL: COVER & FORMWORK (IS 456)',
      'CL. 11.3 | CL. 13.5 | TABLE 16'
    ),
    legend: [
      {symbol: '20–50', label: 'Clear Cover', description: 'Slab 20, Beam 25, Column 40, Footing 50 mm under mild/standard exposure.'},
      {symbol: '16–24h', label: 'Vertical Forms', description: 'Minimum stripping time for non-load-bearing side shutters.'},
      {symbol: '7–21d', label: 'Soffit Props', description: 'Removal period depends on clear span (4.5 m slab / 6.0 m beam).'},
      {symbol: '7–14d', label: 'Moist Curing', description: 'Prevents premature moisture loss and plastic shrinkage cracking.'},
    ],
  },

  bbs_lap_length: {
    title: 'Bar Bending Schedule (BBS), Bend Deductions & Lap Splice Detail',
    scaleNote: 'Not to Scale · Ref: IS 2502:1963 & IS 456:2000 Cl. 26.2',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. CLOSED STIRRUP &amp; BEND DEDUCTIONS (IS 2502)</text>
      <text x="424" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. LAP SPLICE &amp; DEVELOPMENT LENGTH (Ld)</text>

      <!-- Closed Stirrup Shape -->
      <rect x="84" y="72" width="184" height="184" rx="14" fill="none" stroke="#1D4ED8" stroke-width="3.2"/>
      <!-- 135-deg Hook Extensions -->
      <line x1="258" y1="80" x2="232" y2="106" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
      <line x1="264" y1="88" x2="238" y2="114" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
      <line x1="84" y1="274" x2="268" y2="274" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="176" y="292" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">A = b - 2(cover)</text>
      <line x1="56" y1="72" x2="56" y2="256" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="42" y="164" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309" transform="rotate(-90 42 164)">B = D - 2(cover)</text>
      <text x="278" y="96" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">2 × 135° Hooks</text>
      <text x="278" y="112" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">Hook = 10d (135°)</text>

      <!-- Bend Deduction Table -->
      <rect x="44" y="314" width="340" height="142" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="334" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">STANDARD BBS DEDUCTIONS &amp; WEIGHT</text>
      <text x="56" y="356" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Unit Weight = D² / 162.2  (kg/m)</text>
      <text x="56" y="376" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">45° Bend = 1d  |  90° Bend = 2d</text>
      <text x="56" y="396" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">135° Bend = 3d |  180° Bend = 4d</text>
      <text x="56" y="416" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Crank Extra Length (45°) = 0.42 × D</text>
      <text x="56" y="438" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">Stirrup L = 2(A+B) + 2(10d) - 3(2d) - 2(3d)</text>

      <!-- Right: Lap Splice with Joggle -->
      <line x1="436" y1="120" x2="660" y2="120" stroke="#1D4ED8" stroke-width="4"/>
      <polyline points="530,132 672,132 692,120 762,120" fill="none" stroke="#B45309" stroke-width="4"/>
      <line x1="530" y1="90" x2="660" y2="90" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="595" y="82" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Lap Length (Llap)</text>
      <text x="692" y="152" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">Joggle 1:6 max</text>

      <!-- Lap Rules Summary -->
      <rect x="430" y="182" width="346" height="214" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="444" y="204" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">IS 456:2000 CL. 26.2.1 &amp; 26.2.5</text>
      <text x="444" y="228" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">Ld = (φ · σs) / (4 · τbd)</text>
      <text x="444" y="252" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Flexural Tension Lap: max(Ld, 30φ)</text>
      <text x="444" y="274" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Direct Tension Lap: max(2Ld, 30φ)</text>
      <text x="444" y="296" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Compression Lap (Column): max(Ld, 24φ)</text>
      <text x="444" y="318" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• HYSD Bond Stress τbd increased by +60%</text>
      <text x="444" y="340" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Compression τbd increased by further +25%</text>
      <text x="444" y="362" font-family="'DM Sans', sans-serif" font-size="11" fill="#B45309">• Do NOT lap bars &gt; 36 mm dia (use couplers/weld)</text>
      <text x="444" y="382" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Stagger laps: ≤ 50% bars at one cross-section</text>
      `,
      'STD DETAIL: BBS & LAP LENGTH (IS 2502/456)',
      'WT: D²/162.2 | NO LAP > 36mm φ'
    ),
    legend: [
      {symbol: 'D²/162', label: 'Unit Steel Weight', description: 'Weight in kg/m for steel bar of diameter D in mm (density 7850 kg/m³).'},
      {symbol: 'Ld', label: 'Development Length', description: 'Embedment required to transfer full design yield stress into concrete.'},
      {symbol: '1d–4d', label: 'Bend Deductions', description: 'Elongation allowance subtracted for 45°(1d), 90°(2d), 135°(3d), 180°(4d).'},
      {symbol: '≤36φ', label: 'Max Lap Bar Dia', description: 'Bars > 36 mm must be mechanically coupled or welded per Cl. 26.2.5.1.'},
    ],
  },

  steel_gusset_beam: {
    title: 'Structural Steel Bolted Gusset Connection & Rolled I-Beam Section',
    scaleNote: 'Not to Scale · Ref: IS 800:2007 Cl. 10.2 & IS 808:2021',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. BOLTED GUSSET PLATE CONNECTION (IS 800)</text>
      <text x="480" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. ROLLED ISMB SECTION (IS 808)</text>

      <!-- Gusset Plate -->
      <polygon points="80,290 80,150 230,78 390,150 390,290" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Diagonal Truss Member -->
      <polygon points="36,158 196,86 226,150 66,222" fill="#E2E8F0" fill-opacity="0.85" stroke="#1D4ED8" stroke-width="2"/>
      <!-- Bottom Chord Member -->
      <rect x="44" y="236" width="380" height="62" fill="#E2E8F0" fill-opacity="0.85" stroke="#1D4ED8" stroke-width="2"/>
      <!-- Bolt Holes (Multi-row) -->
      <g fill="#1D4ED8" stroke="#0F172A" stroke-width="1.2">
        <circle cx="114" cy="154" r="6"/><circle cx="152" cy="136" r="6"/><circle cx="190" cy="118" r="6"/>
        <circle cx="128" cy="256" r="6"/><circle cx="176" cy="256" r="6"/><circle cx="224" cy="256" r="6"/><circle cx="272" cy="256" r="6"/><circle cx="320" cy="256" r="6"/>
        <circle cx="128" cy="280" r="6"/><circle cx="176" cy="280" r="6"/><circle cx="224" cy="280" r="6"/><circle cx="272" cy="280" r="6"/><circle cx="320" cy="280" r="6"/>
      </g>
      <!-- Pitch & Edge Dimensions -->
      <line x1="128" y1="322" x2="176" y2="322" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="152" y="340" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">p ≥ 2.5d</text>
      <line x1="320" y1="322" x2="390" y2="322" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="355" y="340" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">e ≥ 1.5do</text>

      <text x="44" y="376" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Min Pitch p = 2.5 × d (nominal bolt dia)</text>
      <text x="44" y="394" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Min Edge e = 1.5 do (rolled) / 1.7 do (sheared)</text>
      <text x="44" y="412" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Max Pitch: min(16t, 200 mm) tension · min(12t, 200 mm) comp.</text>
      <text x="44" y="430" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Partial Safety: γm0 = 1.10 · γm1 = 1.25 · γmb = 1.25</text>

      <!-- Right: Rolled Steel I-Beam Section -->
      <path d="M 526 84 L 706 84 L 706 108 L 628 108 L 628 302 L 706 302 L 706 326 L 526 326 L 526 302 L 604 302 L 604 108 L 526 108 Z" fill="#CBD5E1" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Section Dimensions -->
      <line x1="526" y1="64" x2="706" y2="64" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="616" y="56" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">bf (Flange Width)</text>
      <line x1="734" y1="84" x2="734" y2="326" stroke="#B45309" stroke-width="1.3" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="748" y="206" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309" transform="rotate(-90 748 206)">Overall Depth h</text>
      <text x="536" y="210" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Web tw</text>
      <text x="526" y="356" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Class 1 Plastic: b/tf ≤ 9.4ε</text>
      <text x="526" y="374" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Web Shear Check: d/tw ≤ 67ε</text>
      <text x="526" y="392" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">KL/r ≤ 180 (DL+LL Compression)</text>
      `,
      'STD DETAIL: STEEL DESIGN (IS 800 / 808)',
      'γm0=1.10 | γmb=1.25 | p≥2.5d'
    ),
    legend: [
      {symbol: 'p≥2.5d', label: 'Min Bolt Pitch', description: 'Center-to-center distance along force direction per IS 800 Cl. 10.2.2.'},
      {symbol: '1.5do', label: 'Min Edge Distance', description: 'Distance from hole center to rolled/planed plate edge (1.7do sheared).'},
      {symbol: 'γm0', label: 'Yield Safety Factor', description: '1.10 for yielding, 1.25 for ultimate fracture and bolt resistance.'},
      {symbol: 'KL/r', label: 'Slenderness Limit', description: 'Max 180 for compression under DL+LL; max 400 for pure tension.'},
    ],
  },

  retaining_wall: {
    title: 'RCC Cantilever Retaining Wall, Earth Pressure & Weep Hole Drainage',
    scaleNote: 'Not to Scale · Ref: IS 14458 (Part 2) & IS 456:2000',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">CANTILEVER RETAINING WALL — EARTH PRESSURE &amp; STABILITY</text>
      <!-- Backfill Soil Zone -->
      <rect x="272" y="88" width="290" height="236" fill="#FEF3C7" fill-opacity="0.45" stroke="none"/>
      <line x1="272" y1="88" x2="562" y2="88" stroke="#0F172A" stroke-width="1.6"/>
      <text x="430" y="78" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#0F172A">Compacted Granular Backfill (γ, φ)</text>

      <!-- Granular Filter Media Blanket -->
      <rect x="272" y="106" width="34" height="218" fill="#CBD5E1" fill-opacity="0.7" stroke="#64748B" stroke-width="1" stroke-dasharray="3 2"/>
      <!-- Retaining Wall Concrete Section (Stem + Toe + Heel + Shear Key) -->
      <polygon points="232,88 272,88 272,324 440,324 440,368 272,368 272,404 236,404 236,368 124,368 124,324 218,324" fill="#E2E8F0" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Main Tension Steel on Back Face of Stem & Top of Heel / Bottom of Toe -->
      <polyline points="258,98 258,354 138,354" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>
      <polyline points="266,336 428,336 428,356" fill="none" stroke="#1D4ED8" stroke-width="2.4"/>
      <!-- PVC Weep Holes -->
      <rect x="218" y="210" width="56" height="9" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.4"/>
      <rect x="218" y="270" width="56" height="9" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.4"/>
      <line x1="216" y1="214" x2="164" y2="214" stroke="#1D4ED8" stroke-width="1.5" marker-end="url(#arrB)"/>
      <text x="72" y="210" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">Weep Holes</text>
      <text x="72" y="226" font-family="'DM Sans', sans-serif" font-size="10" fill="#475569">100 mm Ø @ 1.5–2 m</text>

      <!-- Active Earth Pressure Triangle (Rankine) -->
      <polygon points="576,88 576,368 746,368" fill="#DBEAFE" fill-opacity="0.55" stroke="#B45309" stroke-width="2"/>
      <line x1="704" y1="274" x2="578" y2="274" stroke="#B45309" stroke-width="2.2" marker-end="url(#arrA)"/>
      <text x="664" y="266" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Pa = ½ Ka·γ·H²</text>
      <text x="664" y="294" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">acts at H/3 from base</text>
      <text x="664" y="386" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">pa = Ka · γ · H</text>

      <!-- Labels -->
      <text x="172" y="314" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">TOE</text>
      <text x="366" y="314" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">HEEL</text>
      <text x="254" y="424" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#B45309">Shear Key (resists sliding)</text>

      <!-- Stability Box -->
      <rect x="34" y="420" width="444" height="48" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="46" y="440" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">STABILITY CHECKS: FOS Overturning ≥ 2.0 | FOS Sliding ≥ 1.5</text>
      <text x="46" y="458" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">Base Width B ≈ 0.5H–0.7H · Resultant within Middle-Third (e ≤ B/6)</text>
      `,
      'STD DETAIL: RETAINING WALL (IS 14458)',
      'FOS OT≥2.0 | SLIDE≥1.5 | e≤B/6'
    ),
    legend: [
      {symbol: 'Ka', label: 'Active Pressure Coeff.', description: 'Ka = (1 - sin φ)/(1 + sin φ); acts at H/3 above base of wall.'},
      {symbol: 'Backface', label: 'Main Stem Steel', description: 'Vertical tension bars placed on backfill (earth) side of cantilever stem.'},
      {symbol: 'Weep', label: 'Weep Holes', description: '100 mm PVC pipes with granular filter relieve hydrostatic water pressure.'},
      {symbol: 'e≤B/6', label: 'No-Tension Rule', description: 'Resultant force stays inside middle third so base pressure remains positive.'},
    ],
  },

  bearing_capacity: {
    title: 'Shallow Footing Shear Failure Zones & Water Table Correction (IS 6403)',
    scaleNote: 'Not to Scale · Ref: IS 6403:1981 & Terzaghi Theory',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">TERZAGHI / IS 6403 BEARING CAPACITY FAILURE MECHANISM</text>
      <!-- Ground Surface -->
      <line x1="40" y1="112" x2="760" y2="112" stroke="#0F172A" stroke-width="1.8"/>
      <text x="52" y="104" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">GROUND LEVEL</text>
      <!-- Column & Footing -->
      <rect x="358" y="64" width="84" height="106" fill="#CBD5E1" stroke="#0F172A" stroke-width="2"/>
      <rect x="292" y="170" width="216" height="32" fill="#94A3B8" fill-opacity="0.55" stroke="#0F172A" stroke-width="2.2"/>
      <line x1="400" y1="42" x2="400" y2="86" stroke="#B45309" stroke-width="2.4" marker-end="url(#arrA)"/>
      <text x="412" y="60" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Q (Load)</text>

      <!-- Zone I: Elastic Wedge -->
      <polygon points="292,202 508,202 400,290" fill="#DBEAFE" fill-opacity="0.7" stroke="#1D4ED8" stroke-width="1.8"/>
      <text x="400" y="242" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">Zone I (Elastic)</text>

      <!-- Zone II: Radial Shear (Log Spiral) -->
      <path d="M 292 202 C 250 280 310 338 400 290" fill="#FEF3C7" fill-opacity="0.6" stroke="#B45309" stroke-width="1.8"/>
      <path d="M 508 202 C 550 280 490 338 400 290" fill="#FEF3C7" fill-opacity="0.6" stroke="#B45309" stroke-width="1.8"/>
      <text x="302" y="286" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#B45309">Zone II (Radial)</text>
      <text x="498" y="286" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#B45309">Zone II (Radial)</text>

      <!-- Zone III: Rankine Passive Wedge -->
      <path d="M 274 294 L 154 112 L 292 202" fill="#E2E8F0" fill-opacity="0.5" stroke="#0F172A" stroke-width="1.4" stroke-dasharray="5 3"/>
      <path d="M 526 294 L 646 112 L 508 202" fill="#E2E8F0" fill-opacity="0.5" stroke="#0F172A" stroke-width="1.4" stroke-dasharray="5 3"/>
      <text x="210" y="182" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">Zone III</text>
      <text x="210" y="196" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#475569">(Passive)</text>
      <text x="590" y="182" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">Zone III</text>
      <text x="590" y="196" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#475569">(Passive)</text>

      <!-- Water Table Line -->
      <line x1="40" y1="262" x2="760" y2="262" stroke="#1D4ED8" stroke-width="1.4" stroke-dasharray="8 4"/>
      <text x="690" y="254" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">GWT (W' = 0.5–1.0)</text>

      <!-- Depth Df & Width B -->
      <line x1="112" y1="112" x2="112" y2="202" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="96" y="162" text-anchor="end" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">Df</text>
      <line x1="292" y1="340" x2="508" y2="340" stroke="#0F172A" stroke-width="1.4" marker-start="url(#arrS)" marker-end="url(#arrS)"/>
      <text x="400" y="356" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">Footing Width B</text>

      <!-- Master Equation Box -->
      <rect x="34" y="378" width="454" height="88" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="46" y="398" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">qnu = cNc·scdcic + q(Nq-1)·sqdqiq + 0.5BγNγ·sγdγiγ·W'</text>
      <text x="46" y="420" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Safe Bearing Capacity: qs = (qnu / FOS) + γ·Df   (FOS = 2.5 to 3.0)</text>
      <text x="46" y="440" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">Local Shear (φ &lt; 29°): use cm = 2/3 c  &amp;  tan φm = 2/3 tan φ</text>
      <text x="46" y="458" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Water Table at Base: W' = 0.5  |  Depth ≥ B below base: W' = 1.0</text>
      `,
      'STD DETAIL: BEARING CAPACITY (IS 6403)',
      'FOS: 2.5–3.0 | W\': 0.5 TO 1.0'
    ),
    legend: [
      {symbol: 'qnu', label: 'Net Ultimate Capacity', description: 'Combined cohesion, surcharge, and soil self-weight resistance.'},
      {symbol: 'W\'', label: 'Water Table Factor', description: 'Reduces third term up to 50% (W\'=0.5) when groundwater reaches base.'},
      {symbol: '2/3', label: 'Local Shear Reduction', description: 'Mobilized cohesion and friction reduced by 2/3 in loose/soft soils.'},
      {symbol: 'FOS', label: 'Factor of Safety', description: 'Typically 2.5 to 3.0 for net safe bearing capacity of shallow footings.'},
    ],
  },

  soil_proctor_cbr: {
    title: 'Standard vs Modified Proctor Compaction Curve & CBR Test (IS 2720)',
    scaleNote: 'Not to Scale · Ref: IS 2720 (Parts 7, 8 & 16)',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. COMPACTION CURVES — OMC &amp; MDD (IS 2720 PT 7 &amp; 8)</text>
      <text x="486" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. CBR TEST SETUP (PT 16)</text>

      <!-- Axes -->
      <line x1="76" y1="68" x2="76" y2="334" stroke="#0F172A" stroke-width="1.8" marker-start="url(#arrS)"/>
      <line x1="76" y1="334" x2="444" y2="334" stroke="#0F172A" stroke-width="1.8" marker-end="url(#arrS)"/>
      <text x="260" y="358" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">Moisture Content w (%)</text>
      <text x="46" y="200" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A" transform="rotate(-90 46 200)">Dry Density γd (kN/m³)</text>

      <!-- Zero Air Voids Line (100% Saturation) -->
      <path d="M 232 82 Q 305 162 418 286" fill="none" stroke="#64748B" stroke-width="1.4" stroke-dasharray="6 4"/>
      <text x="336" y="138" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">ZAV Line (S=100%)</text>

      <!-- Modified Proctor Curve (Heavy - Higher Peak, Lower OMC) -->
      <path d="M 106 238 Q 204 80 342 246" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>
      <circle cx="212" cy="156" r="4.5" fill="#1D4ED8"/>
      <line x1="76" y1="156" x2="212" y2="156" stroke="#1D4ED8" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="212" y1="156" x2="212" y2="334" stroke="#1D4ED8" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="220" y="148" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">Modified (Heavy) MDD</text>

      <!-- Standard Proctor Curve (Light) -->
      <path d="M 122 294 Q 248 148 386 296" fill="none" stroke="#B45309" stroke-width="2.6"/>
      <circle cx="252" cy="218" r="4.5" fill="#B45309"/>
      <line x1="76" y1="218" x2="252" y2="218" stroke="#B45309" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="252" y1="218" x2="252" y2="334" stroke="#B45309" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="260" y="216" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">Standard (Light) MDD</text>

      <text x="198" y="346" font-family="'IBM Plex Mono', monospace" font-size="9.5" fill="#1D4ED8">OMC₂</text>
      <text x="244" y="346" font-family="'IBM Plex Mono', monospace" font-size="9.5" fill="#B45309">OMC₁</text>

      <!-- Proctor Comparison Strip -->
      <rect x="44" y="376" width="430" height="90" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="396" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">IS 2720 PROCTOR PARAMETERS (1000 cc MOULD)</text>
      <text x="56" y="416" font-family="'DM Sans', sans-serif" font-size="11" fill="#B45309">Light (Pt 7): 2.6 kg rammer · 310 mm drop · 3 layers × 25 blows</text>
      <text x="56" y="436" font-family="'DM Sans', sans-serif" font-size="11" fill="#1D4ED8">Heavy (Pt 8): 4.9 kg rammer · 450 mm drop · 5 layers × 25 blows</text>
      <text x="56" y="456" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">Higher compactive effort ⇒ Higher MDD &amp; Lower OMC</text>

      <!-- Right: CBR Penetration Plunger & Mould -->
      <rect x="598" y="74" width="28" height="84" fill="#94A3B8" stroke="#0F172A" stroke-width="1.8"/>
      <text x="634" y="102" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">50 mm Ø Plunger</text>
      <text x="634" y="118" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">1.25 mm/min</text>
      <!-- Surcharge Weights -->
      <rect x="546" y="148" width="48" height="14" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.2"/>
      <rect x="630" y="148" width="48" height="14" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.2"/>
      <!-- Soil Mould (150 mm dia x 175 mm H) -->
      <rect x="536" y="162" width="152" height="132" fill="#FEF3C7" fill-opacity="0.65" stroke="#0F172A" stroke-width="2.2"/>
      <text x="612" y="230" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11.5" font-weight="600" fill="#0F172A">Compacted Soil</text>
      <text x="612" y="248" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#475569">150 Ø × 175 mm Mould</text>
      <text x="498" y="330" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">CBR = (Pt / Ps) × 100 %</text>
      <text x="498" y="350" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">Std Load Ps @ 2.5 mm = 1370 kg</text>
      <text x="498" y="368" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">Std Load Ps @ 5.0 mm = 2055 kg</text>
      <text x="498" y="386" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#475569">4-day soaked CBR used in IRC:37</text>
      `,
      'STD DETAIL: PROCTOR & CBR (IS 2720)',
      'OMC/MDD | PLUNGER: 50mm | 1.25mm/min'
    ),
    legend: [
      {symbol: 'MDD', label: 'Max Dry Density', description: 'Peak dry unit weight achieved at Optimum Moisture Content (OMC).'},
      {symbol: '2.6/4.9', label: 'Rammer Mass', description: '2.6 kg (3 layers) for Light vs 4.9 kg (5 layers) for Heavy compaction.'},
      {symbol: '50mm', label: 'CBR Plunger', description: 'Penetrates at 1.25 mm/min; standard loads 1370 kg (2.5 mm) & 2055 kg (5 mm).'},
      {symbol: 'ZAV', label: 'Zero Air Voids', description: 'Theoretical 100% saturation boundary never crossed by compaction.'},
    ],
  },

  brick_masonry: {
    title: 'English Bond Brick Masonry, Modular Size & IS 1200 Measurement Rules',
    scaleNote: 'Not to Scale · Ref: IS 2212:1991, IS 1077:1992 & IS 1200 (Part 3)',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. ENGLISH BOND ELEVATION (ALTERNATE STRETCHER &amp; HEADER)</text>
      <text x="518" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. MODULAR BRICK (IS 1077)</text>

      <!-- Course 4: Header Course with Queen Closer -->
      <g fill="#FEF3C7" stroke="#0F172A" stroke-width="1.6">
        <rect x="48" y="76" width="54" height="36"/>
        <rect x="106" y="76" width="26" height="36" fill="#DBEAFE" stroke="#1D4ED8"/>
        <rect x="136" y="76" width="54" height="36"/><rect x="194" y="76" width="54" height="36"/>
        <rect x="252" y="76" width="54" height="36"/><rect x="310" y="76" width="54" height="36"/>
        <rect x="368" y="76" width="54" height="36"/>
      </g>
      <!-- Course 3: Stretcher Course -->
      <g fill="#E2E8F0" stroke="#0F172A" stroke-width="1.6">
        <rect x="48" y="118" width="112" height="36"/><rect x="164" y="118" width="112" height="36"/>
        <rect x="280" y="118" width="112" height="36"/><rect x="396" y="118" width="26" height="36"/>
      </g>
      <!-- Course 2: Header Course -->
      <g fill="#FEF3C7" stroke="#0F172A" stroke-width="1.6">
        <rect x="48" y="160" width="54" height="36"/>
        <rect x="106" y="160" width="26" height="36" fill="#DBEAFE" stroke="#1D4ED8"/>
        <rect x="136" y="160" width="54" height="36"/><rect x="194" y="160" width="54" height="36"/>
        <rect x="252" y="160" width="54" height="36"/><rect x="310" y="160" width="54" height="36"/>
        <rect x="368" y="160" width="54" height="36"/>
      </g>
      <!-- Course 1: Stretcher Course -->
      <g fill="#E2E8F0" stroke="#0F172A" stroke-width="1.6">
        <rect x="48" y="202" width="112" height="36"/><rect x="164" y="202" width="112" height="36"/>
        <rect x="280" y="202" width="112" height="36"/><rect x="396" y="202" width="26" height="36"/>
      </g>
      <!-- Queen Closer Callout -->
      <line x1="119" y1="76" x2="148" y2="54" stroke="#1D4ED8" stroke-width="1.2"/>
      <text x="154" y="58" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">Queen Closer (breaks vertical joints)</text>
      <text x="434" y="98" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#B45309">Header</text>
      <text x="434" y="140" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#0F172A">Stretcher</text>
      <text x="434" y="182" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#B45309">Header</text>
      <text x="434" y="224" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#0F172A">Stretcher</text>

      <!-- Isometric Brick Sketch on Right -->
      <polygon points="536,120 676,120 716,90 576,90" fill="#FEF3C7" stroke="#0F172A" stroke-width="1.8"/>
      <rect x="536" y="120" width="140" height="68" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.8"/>
      <polygon points="676,120 716,90 716,158 676,188" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
      <!-- Frog on Top Face -->
      <polygon points="582,110 660,110 676,98 598,98" fill="#94A3B8" fill-opacity="0.6" stroke="#1D4ED8" stroke-width="1.2"/>
      <text x="630" y="82" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" font-weight="600" fill="#1D4ED8">Frog (10–20 mm, kept UP)</text>
      <text x="606" y="208" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">190 × 90 × 90 mm (Actual)</text>
      <text x="606" y="226" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#475569">200 × 100 × 100 mm (Nominal)</text>
      <text x="606" y="246" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">500 Bricks / m³ Brickwork</text>

      <!-- Site & IS 1200 Rules Box -->
      <rect x="44" y="274" width="440" height="190" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="296" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">KEY SITE &amp; IS 1200 MEASUREMENT RULES</text>
      <text x="56" y="318" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Mortar Joint Thickness: 10 mm (max 12 mm) · Ratio 1:6 (230 mm) / 1:4 (115 mm)</text>
      <text x="56" y="340" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Max Brickwork Height per Day: 1.0 m (recommended) to 1.5 m max</text>
      <text x="56" y="362" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Water Absorption: ≤ 20% (up to Class 12.5) · ≤ 15% (higher class)</text>
      <text x="56" y="384" font-family="'DM Sans', sans-serif" font-size="11" fill="#1D4ED8">• IS 1200 Pt 3 (Brickwork): NO deduction for openings ≤ 0.1 m²</text>
      <text x="56" y="406" font-family="'DM Sans', sans-serif" font-size="11" fill="#1D4ED8">• IS 1200 Pt 12 (Plastering): ≤ 0.5 m² no deduction · 0.5–3 m² deduct 1 face</text>
      <text x="56" y="428" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• &gt; 3.0 m² opening in plaster: deduct both faces &amp; add jambs/soffits</text>
      <text x="56" y="450" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Min Curing for Brickwork: 7 days moist curing (IS 2212)</text>
      `,
      'STD DETAIL: MASONRY (IS 2212 / IS 1200)',
      'BRICK: 190×90×90 | JOINT: 10mm | 500/m³'
    ),
    legend: [
      {symbol: 'English', label: 'Strongest Bond', description: 'Alternate full courses of headers and stretchers; no continuous vertical joints.'},
      {symbol: 'Queen', label: 'Queen Closer', description: 'Half-width brick placed next to quoin header to achieve quarter-brick lap.'},
      {symbol: '500/m³', label: 'Brick Quantity', description: 'Standard modular brick (200×100×100 nominal) equals 500 bricks per m³.'},
      {symbol: '0.1 m²', label: 'IS 1200 Rule', description: 'No deduction in brickwork for openings up to 0.1 m² (0.5 m² for plaster).'},
    ],
  },

  water_tank_joint: {
    title: 'RCC Liquid-Retaining Water Tank Wall & Contraction Joint (IS 3370)',
    scaleNote: 'Not to Scale · Ref: IS 3370 (Parts 1 & 2):2021',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. RCC WATER TANK WALL-SLAB JUNCTION</text>
      <text x="434" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. MOVEMENT JOINT WITH PVC WATERSTOP</text>

      <!-- Water Level -->
      <rect x="172" y="106" width="188" height="220" fill="#DBEAFE" fill-opacity="0.5"/>
      <line x1="172" y1="106" x2="360" y2="106" stroke="#1D4ED8" stroke-width="1.8"/>
      <text x="266" y="96" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">FSL (Freeboard ≥ 300 mm)</text>
      <!-- Tank Wall & Base Slab with Haunch -->
      <polygon points="118,64 172,64 172,294 204,326 364,326 364,376 80,376 80,326 118,326" fill="#E2E8F0" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Double-face Rebar (Water face & Outer face) -->
      <line x1="132" y1="74" x2="132" y2="362" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="158" y1="74" x2="158" y2="342" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="158" y1="342" x2="352" y2="342" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="92" y1="362" x2="352" y2="362" stroke="#1D4ED8" stroke-width="2.2"/>
      <line x1="158" y1="296" x2="206" y2="342" stroke="#B45309" stroke-width="2.2"/>
      <!-- Hydrostatic Pressure Triangle -->
      <polygon points="172,106 172,326 248,326" fill="none" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="264" y="280" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">p = γw · H</text>
      <text x="206" y="314" font-family="'DM Sans', sans-serif" font-size="10" fill="#B45309">Haunch</text>

      <!-- Right: Expansion / Contraction Joint with Dumbbell PVC Waterstop -->
      <rect x="444" y="114" width="144" height="128" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <rect x="614" y="114" width="144" height="128" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <!-- Joint Filler & Polysulphide Sealant -->
      <rect x="588" y="114" width="26" height="22" fill="#B45309" fill-opacity="0.75" stroke="#0F172A" stroke-width="1"/>
      <rect x="588" y="136" width="26" height="106" fill="#FEF3C7" stroke="#64748B" stroke-width="1"/>
      <!-- PVC Center-Bulb Waterstop -->
      <path d="M 520 178 L 592 178 A 9 9 0 1 1 610 178 L 682 178" fill="none" stroke="#1D4ED8" stroke-width="4.5"/>
      <circle cx="601" cy="178" r="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/>
      <text x="601" y="96" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">Polysulphide Sealant</text>
      <text x="601" y="264" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">230 mm PVC Waterstop (Center Bulb)</text>

      <!-- Key IS 3370 Limits -->
      <rect x="44" y="396" width="444" height="72" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="416" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">IS 3370:2021 MANDATORY LIMITS</text>
      <text x="56" y="434" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Min Concrete Grade: M30 | Max w/c: 0.45 | Cover: 45 mm</text>
      <text x="56" y="452" font-family="'DM Sans', sans-serif" font-size="11" fill="#1D4ED8">• Max Crack Width: 0.2 mm (0.1 mm critical) | Min Steel: 0.35% (HYSD)</text>
      `,
      'STD DETAIL: WATER TANK (IS 3370:2021)',
      'MIN M30 | COVER: 45mm | CRACK ≤ 0.2mm'
    ),
    legend: [
      {symbol: 'M30', label: 'Min Concrete Grade', description: 'Impermeable dense concrete with max w/c ratio 0.45 per IS 3370 Pt 1.'},
      {symbol: '0.2mm', label: 'Crack Width Limit', description: 'Serviceability crack width controlled to prevent leakage and corrosion.'},
      {symbol: '45 mm', label: 'Nominal Cover', description: 'Minimum cover on liquid-retaining face for durability.'},
      {symbol: 'PVC', label: 'Waterstop Bar', description: 'Embedded center-bulb PVC bar bridges movement/construction joints.'},
    ],
  },

  hydraulic_weir: {
    title: 'Sharp-Crested V-Notch Weir & Open-Channel Flow Profile (IS 9108)',
    scaleNote: 'Not to Scale · Ref: IS 9108 & Manning Open-Channel Equation',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. 90° V-NOTCH WEIR (CROSS-SECTION)</text>
      <text x="424" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. LONGITUDINAL NAPPE FLOW PROFILE</text>

      <!-- Left: V-Notch Plate -->
      <rect x="64" y="88" width="286" height="218" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
      <!-- Water Behind Notch -->
      <polygon points="118,118 296,118 207,232" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
      <!-- V-Notch Cutout -->
      <polyline points="104,88 207,232 310,88" fill="none" stroke="#0F172A" stroke-width="2.4"/>
      <!-- Head H dimension -->
      <line x1="207" y1="118" x2="207" y2="232" stroke="#B45309" stroke-width="1.6" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="218" y="176" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#B45309">Head H</text>
      <text x="207" y="264" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">θ = 90° Notch</text>
      <text x="207" y="334" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#0F172A">Q = (8/15) · Cd · √(2g) · tan(θ/2) · H^(5/2)</text>

      <!-- Right: Longitudinal Weir Profile -->
      <rect x="434" y="294" width="330" height="22" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
      <!-- Weir Crest Wall -->
      <rect x="574" y="172" width="16" height="122" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
      <!-- Upstream Water & Overflowing Nappe -->
      <path d="M 434 128 L 552 128 Q 618 128 656 294 L 620 294 Q 604 190 590 172 L 574 172 L 574 294 L 434 294 Z" fill="#DBEAFE" fill-opacity="0.7" stroke="#1D4ED8" stroke-width="1.8"/>
      <line x1="468" y1="184" x2="538" y2="184" stroke="#1D4ED8" stroke-width="1.8" marker-end="url(#arrB)"/>
      <text x="486" y="176" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#1D4ED8">Approach V</text>
      <line x1="510" y1="128" x2="510" y2="172" stroke="#B45309" stroke-width="1.4" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="518" y="154" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">H</text>
      <text x="668" y="218" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1D4ED8">Free Nappe</text>
      <text x="668" y="234" font-family="'DM Sans', sans-serif" font-size="10" fill="#475569">(Ventilated)</text>

      <!-- Manning & Open Channel Box -->
      <rect x="44" y="368" width="444" height="98" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="388" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">OPEN-CHANNEL HYDRAULICS &amp; DRINKING WATER</text>
      <text x="56" y="408" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">Manning: V = (1/n) · R^(2/3) · S^(1/2)  |  Q = A · V</text>
      <text x="56" y="428" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">Froude No. Fr = V/√(gD): Fr &lt; 1 Subcritical · Fr = 1 Critical · Fr &gt; 1 Supercritical</text>
      <text x="56" y="448" font-family="'DM Sans', sans-serif" font-size="10.5" fill="#334155">IS 10500: pH 6.5–8.5 · TDS 500 mg/L · Turbidity 1 NTU · Cl₂ 0.2 mg/L</text>
      `,
      'STD DETAIL: HYDRAULIC WEIR (IS 9108)',
      'Q∝H^2.5 (V-NOTCH) | MANNING: (1/n)R^⅔S^½'
    ),
    legend: [
      {symbol: 'H^5/2', label: 'V-Notch Discharge', description: 'Highly accurate for low discharges; Q = 1.417 H^2.5 for 90° notch (Cd≈0.6).'},
      {symbol: 'R=A/P', label: 'Hydraulic Radius', description: 'Flow area divided by wetted perimeter; governs Manning velocity.'},
      {symbol: 'Fr', label: 'Froude Number', description: 'Distinguishes tranquil subcritical (Fr<1) from rapid supercritical flow.'},
      {symbol: 'IS10500', label: 'Potable Water', description: 'Acceptable pH 6.5–8.5, TDS ≤ 500 mg/L, Hardness ≤ 200 mg/L.'},
    ],
  },

  psc_box_girder: {
    title: 'Prestressed Concrete (PSC) Box Girder & Parabolic Tendon Profile',
    scaleNote: 'Not to Scale · Ref: IS 1343:2012 & IRC:112-2020',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. PSC BOX GIRDER CROSS-SECTION</text>
      <text x="414" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. CONCORDANT PARABOLIC TENDON PROFILE</text>

      <!-- Left: Box Girder Cross-Section -->
      <polygon points="44,94 366,94 366,120 296,138 278,292 132,292 114,138 44,120" fill="#CBD5E1" fill-opacity="0.7" stroke="#0F172A" stroke-width="2.2"/>
      <!-- Hollow Core -->
      <polygon points="136,126 274,126 258,262 152,262" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.8"/>
      <!-- Post-Tensioning Ducts in Webs & Soffit -->
      <g fill="#1D4ED8">
        <circle cx="128" cy="176" r="5"/><circle cx="132" cy="212" r="5"/><circle cx="136" cy="248" r="5"/>
        <circle cx="282" cy="176" r="5"/><circle cx="278" cy="212" r="5"/><circle cx="274" cy="248" r="5"/>
        <circle cx="182" cy="277" r="5"/><circle cx="228" cy="277" r="5"/>
      </g>
      <!-- Elastomeric Bearings + Pier Cap -->
      <rect x="148" y="292" width="32" height="16" fill="#0F172A"/>
      <rect x="230" y="292" width="32" height="16" fill="#0F172A"/>
      <rect x="114" y="308" width="182" height="36" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.8"/>
      <text x="205" y="330" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">PIER CAP &amp; BEARINGS</text>
      <text x="205" y="196" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#475569">Hollow Cell</text>
      <text x="205" y="212" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#1D4ED8">(High Torsional Stiffness)</text>

      <!-- Right: Simply Supported PSC Elevation + Parabolic Tendon -->
      <rect x="424" y="122" width="342" height="96" fill="#E2E8F0" fill-opacity="0.6" stroke="#0F172A" stroke-width="2"/>
      <!-- Centroidal Axis -->
      <line x1="416" y1="170" x2="774" y2="170" stroke="#64748B" stroke-width="1.1" stroke-dasharray="6 4"/>
      <text x="746" y="164" font-family="'IBM Plex Mono', monospace" font-size="9.5" fill="#475569">C.G.</text>
      <!-- Parabolic Tendon Profile -->
      <path d="M 424 170 Q 595 236 766 170" fill="none" stroke="#1D4ED8" stroke-width="3"/>
      <!-- Eccentricity e -->
      <line x1="595" y1="170" x2="595" y2="203" stroke="#B45309" stroke-width="1.6" marker-start="url(#arrA)" marker-end="url(#arrA)"/>
      <text x="605" y="192" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">e (mid-span)</text>
      <!-- Prestress Force P Arrows -->
      <line x1="398" y1="170" x2="422" y2="170" stroke="#B45309" stroke-width="2.2" marker-end="url(#arrA)"/>
      <line x1="792" y1="170" x2="768" y2="170" stroke="#B45309" stroke-width="2.2" marker-end="url(#arrA)"/>
      <text x="410" y="156" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#B45309">P</text>

      <!-- Losses & IS 1343 Summary -->
      <rect x="44" y="366" width="444" height="100" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="56" y="386" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#0F172A">IS 1343:2012 &amp; IRC:112 KEY PROVISIONS</text>
      <text x="56" y="406" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Min Concrete Grade: M40 (Pre-tensioned) · M30 (Post-tensioned)</text>
      <text x="56" y="424" font-family="'DM Sans', sans-serif" font-size="11" fill="#1D4ED8">• Immediate Losses: Elastic Shortening, Friction (μ,k), Anchorage Slip</text>
      <text x="56" y="442" font-family="'DM Sans', sans-serif" font-size="11" fill="#B45309">• Time-Dependent Losses: Creep, Shrinkage, Steel Relaxation (~15–20%)</text>
      <text x="56" y="460" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">Stress: f = P/A ± (P·e)/Z ∓ M/Z</text>
      `,
      'STD DETAIL: PSC BRIDGE (IS 1343 / IRC:112)',
      'MIN M40/M30 | LOSSES: ~15–20%'
    ),
    legend: [
      {symbol: 'P/A±Pe/Z', label: 'Prestress Stress', description: 'Axial compression plus eccentric counter-moment eliminates concrete tension.'},
      {symbol: 'M40/M30', label: 'Min Concrete Grade', description: 'High-strength concrete limits creep/shrinkage losses and anchorage bursting.'},
      {symbol: 'Friction', label: 'Post-Tension Loss', description: 'Wobble and curvature friction occurs only in post-tensioned curved ducts.'},
      {symbol: 'IRC:6', label: 'Bridge Live Loads', description: 'Designed for Class 70R, Class AA Tracked/Wheeled, and Class A trains.'},
    ],
  },

  seismic_frame: {
    title: 'Seismic Base Shear Distribution & Soft-Storey Frame (IS 1893 Part 1)',
    scaleNote: 'Not to Scale · Ref: IS 1893 (Part 1):2016 Cl. 6 & 7',
    svgMarkup: wrapSvg(
      `
      <text x="34" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">A. LATERAL SEISMIC FORCE DISTRIBUTION (Qi ∝ Wi·hi²)</text>
      <text x="454" y="34" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600" fill="#0F172A">B. SEISMIC ZONES &amp; SPECTRUM</text>

      <!-- 4-Storey Moment Frame -->
      <line x1="94" y1="364" x2="386" y2="364" stroke="#0F172A" stroke-width="2.4"/>
      <g stroke="#0F172A" stroke-width="2.2" fill="none">
        <!-- Columns -->
        <line x1="150" y1="84" x2="150" y2="364"/><line x1="240" y1="84" x2="240" y2="364"/><line x1="330" y1="84" x2="330" y2="364"/>
        <!-- Beams -->
        <line x1="150" y1="84" x2="330" y2="84"/><line x1="150" y1="154" x2="330" y2="154"/>
        <line x1="150" y1="224" x2="330" y2="224"/><line x1="150" y1="294" x2="330" y2="294"/>
      </g>
      <!-- Shear Wall Core highlight -->
      <rect x="234" y="84" width="12" height="280" fill="#1D4ED8" fill-opacity="0.35" stroke="#1D4ED8" stroke-width="1.4"/>

      <!-- Inverted Triangle Lateral Force Vectors -->
      <line x1="48" y1="84" x2="144" y2="84" stroke="#B45309" stroke-width="2.6" marker-end="url(#arrA)"/>
      <text x="44" y="76" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#B45309">Q4 (Max)</text>
      <line x1="72" y1="154" x2="144" y2="154" stroke="#B45309" stroke-width="2.2" marker-end="url(#arrA)"/>
      <text x="68" y="146" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#B45309">Q3</text>
      <line x1="96" y1="224" x2="144" y2="224" stroke="#B45309" stroke-width="1.8" marker-end="url(#arrA)"/>
      <text x="92" y="216" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#B45309">Q2</text>
      <line x1="116" y1="294" x2="144" y2="294" stroke="#B45309" stroke-width="1.5" marker-end="url(#arrA)"/>
      <text x="110" y="286" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#B45309">Q1</text>

      <!-- Base Shear Arrow -->
      <line x1="340" y1="382" x2="150" y2="382" stroke="#1D4ED8" stroke-width="2.4" marker-end="url(#arrB)"/>
      <text x="245" y="402" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="11.5" font-weight="600" fill="#1D4ED8">Base Shear VB = Ah × W</text>

      <!-- Right: Response Spectrum Sa/g vs Period T -->
      <line x1="470" y1="74" x2="470" y2="246" stroke="#0F172A" stroke-width="1.6"/>
      <line x1="470" y1="246" x2="758" y2="246" stroke="#0F172A" stroke-width="1.6"/>
      <polyline points="470,192 496,104 600,104 646,162 746,216" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>
      <text x="548" y="94" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" font-weight="600" fill="#1D4ED8">Sa/g = 2.5 (Plateau)</text>
      <text x="614" y="266" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">Fundamental Period T (sec)</text>
      <text x="454" y="160" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A" transform="rotate(-90 454 160)">Sa / g</text>

      <!-- Formula & Zone Factors Box -->
      <rect x="446" y="284" width="332" height="122" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="458" y="306" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600" fill="#1D4ED8">Ah = (Z / 2) × (I / R) × (Sa / g)</text>
      <text x="458" y="328" font-family="'IBM Plex Mono', monospace" font-size="10.5" fill="#0F172A">Zone Z: II=0.10 · III=0.16 · IV=0.24 · V=0.36</text>
      <text x="458" y="348" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• SMRF R = 5.0 | OMRF R = 3.0 | Importance I = 1.0–1.5</text>
      <text x="458" y="368" font-family="'DM Sans', sans-serif" font-size="11" fill="#334155">• Max Storey Drift ≤ 0.004 × h (Cl. 7.11.1)</text>
      <text x="458" y="388" font-family="'DM Sans', sans-serif" font-size="11" fill="#B45309">• Soft Storey: Stiffness &lt; 70% of storey above</text>
      `,
      'STD DETAIL: SEISMIC DESIGN (IS 1893 PT 1)',
      'VB=Ah·W | DRIFT ≤ 0.004h | R=5 SMRF'
    ),
    legend: [
      {symbol: 'Ah', label: 'Horizontal Coeff.', description: '(Z/2)·(I/R)·(Sa/g) governing design lateral seismic acceleration.'},
      {symbol: 'Z', label: 'Seismic Zone Factor', description: '0.10 (II), 0.16 (III), 0.24 (IV), 0.36 (V) across India.'},
      {symbol: '0.004h', label: 'Storey Drift Limit', description: 'Maximum inter-storey horizontal displacement under unfactored seismic load.'},
      {symbol: 'Wi·hi²', label: 'Force Distribution', description: 'Higher floors attract larger parabolic lateral shear forces.'},
    ],
  },
};
