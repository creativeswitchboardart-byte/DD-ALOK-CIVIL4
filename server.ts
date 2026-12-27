import 'dotenv/config';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please check Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {'User-Agent': 'aistudio-build'},
    },
  });
}

/**
 * Strips potentially unsafe elements/attributes from AI-generated SVG markup
 * while preserving pure technical vector drafting primitives.
 */
function sanitizeEngineeringSvg(rawSvg: string): string {
  let svg = (rawSvg || '').trim();

  // Extract <svg>...</svg> block if wrapped in markdown fences or prose
  const match = svg.match(/<svg[\s\S]*<\/svg>/i);
  if (match) {
    svg = match[0];
  }

  if (!svg.toLowerCase().startsWith('<svg')) {
    return '';
  }

  // Remove disallowed tags and their contents
  const blockedTags = [
    'script',
    'foreignObject',
    'iframe',
    'object',
    'embed',
    'style',
    'link',
    'meta',
    'animate',
    'set',
  ];
  for (const tag of blockedTags) {
    const pairRegex = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, 'gi');
    const selfRegex = new RegExp(`<${tag}\\b[^>]*\\/?>`, 'gi');
    svg = svg.replace(pairRegex, '').replace(selfRegex, '');
  }

  // Remove inline event handlers (on*) and javascript:/data: URIs
  svg = svg
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"(?:javascript|data):[^"]*"|'(?:javascript|data):[^']*')/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"https?:[^"]*"|'https?:[^']*')/gi, '');

  // Ensure viewBox exists and SVG scales fluidly
  if (!/viewBox\s*=/i.test(svg)) {
    svg = svg.replace(/<svg\b/i, '<svg viewBox="0 0 800 480"');
  }

  return svg;
}

const PHOTO_LIBRARY_GUIDE = `
Available verified civil engineering field photography plates (pick 1 or 2 most relevant plateId values):
1. "rcc_rebar": Reinforced concrete beam-column joint rebar cage & formwork on site.
   Key visible landmarks (xPercent, yPercent):
   - Vertical TMT column longitudinal bars & core: (50, 48)
   - Closely spaced column confining ties / stirrups at joint zone: (50, 56)
   - Horizontal beam main tension & compression bars entering joint: (76, 48)
   - Beam shear stirrups with 135-degree hooks: (70, 40)
   - Timber/plywood column & beam formwork shuttering: (48, 80)
2. "concrete_slump": Concrete slump cone workability test & 150mm cube moulds in lab.
   Key visible landmarks (xPercent, yPercent):
   - Slumped fresh concrete mound showing true slump settlement: (38, 66)
   - Steel graduated measuring scale beside concrete mound: (51, 46)
   - Galvanized Abrams slump frustum cone (300mm height, 100/200mm dia): (63, 52)
   - 16mm dia tamping rod lying horizontally on steel base plate: (78, 62)
   - Cast-iron 150mm concrete compression test cube moulds on bench: (22, 34)
3. "pile_foundation": Deep excavation with shored soil strata, PCC bed, pile caps & raft reinforcement mat.
   Key visible landmarks (xPercent, yPercent):
   - Shored soil excavation wall with soldier piles & timber lagging: (18, 38)
   - Cut-off concrete pile caps with projecting starter dowel bars: (50, 82)
   - Bottom & top steel reinforcement grid mat over PCC leveling bed: (64, 62)
   - Lean PCC leveling course blinding layer beneath reinforcement: (24, 90)
   - Piling rig & crane operating in deep foundation pit background: (60, 26)
4. "steel_truss": Structural steel Pratt truss bridge showing bolted gusset plate & rolled I-section floor girders.
   Key visible landmarks (xPercent, yPercent):
   - Heavy central gusset plate with multi-row bolt/rivet group: (50, 62)
   - Diagonal inclined steel truss chord members: (28, 35)
   - Vertical compression steel post member: (48, 28)
   - Rolled steel I-section deck floor girder & lateral bracing: (22, 74)
   - Bottom tension steel chord flange & splice bolts: (68, 86)
5. "highway_pavement": Multi-layer bituminous highway construction with paver, rollers & surveying total station.
   Key visible landmarks (xPercent, yPercent):
   - Precision electronic Total Station surveying instrument on tripod: (72, 34)
   - Compacted crushed-stone Granular Sub-Base (GSB) shoulder layer: (25, 76)
   - Freshly laid Dense Bituminous Macadam (DBM) / Bituminous Concrete surface: (28, 56)
   - Tandem vibratory steel-drum compaction rollers: (43, 44)
   - Asphalt paver finisher laying hot-mix course: (12, 46)
6. "hydraulic_water": Reinforced concrete water treatment clarifier basin and V-notch spillway weir channel.
   Key visible landmarks (xPercent, yPercent):
   - Circular RCC clarifier tank wall (liquid-retaining concrete structure): (36, 56)
   - Rotating scraper bridge & central flocculation feed well: (34, 28)
   - Sharp-crested V-notch / trapezoidal discharge weir with nappe flow: (66, 76)
   - Rectangular concrete open hydraulic conveyance channel: (74, 48)
   - Exposed vertical construction joint & perimeter walkway guardrail: (55, 62)
7. "rcc_slab_mesh": Two-way RCC floor slab reinforcement mesh, cranked bars, spacer chairs & concrete cover blocks.
   Key visible landmarks (xPercent, yPercent):
   - Main bottom & distribution TMT rebar grid spacing: (45, 58)
   - Cranked / bent-up top reinforcement over beam support: (28, 36)
   - Steel spacer chair supporting top mesh layer: (62, 46)
   - Precast cement-mortar clear cover block (20 mm) on shuttering: (54, 74)
8. "brick_masonry": English bond first-class clay brick masonry wall with 10 mm mortar joints, plumb bob & RCC lintel.
   Key visible landmarks (xPercent, yPercent):
   - Alternate header and stretcher courses (English bond): (42, 58)
   - Uniform 10 mm cement-sand mortar bed and vertical joints: (58, 66)
   - Plumb bob and mason line checking verticality: (28, 42)
   - Cast-in-situ RCC lintel beam over masonry opening: (52, 26)
9. "concrete_pour": Ready-mix concrete boom pump placing concrete into slab formwork with immersion needle vibrator compaction.
   Key visible landmarks (xPercent, yPercent):
   - Concrete pump hose discharging fresh RMC into shuttering: (42, 34)
   - 40 mm immersion needle vibrator expelling entrapped air: (56, 62)
   - Wooden screed leveling fresh concrete top finish: (74, 58)
   - Tied slab rebar mesh ahead of pouring front: (24, 68)
10. "retaining_wall": RCC cantilever retaining wall stem with PVC weep holes, filter media & compacted backfill.
   Key visible landmarks (xPercent, yPercent):
   - Cast RCC retaining wall vertical stem face: (44, 48)
   - Circular PVC weep holes draining hydrostatic pore pressure: (52, 62)
   - Granular crushed-stone filter drainage layer behind stem: (76, 46)
   - Heel & toe footing base key foundation line: (36, 82)
11. "soil_lab": Geotechnical soil mechanics laboratory bench with IS brass sieves, Proctor compaction mould & CBR press.
   Key visible landmarks (xPercent, yPercent):
   - Stacked brass IS sieve analysis set (4.75 mm to 75 micron): (26, 46)
   - Standard Proctor compaction steel mould and drop rammer: (52, 58)
   - Casagrande liquid limit cup and grooving tool: (42, 74)
   - CBR penetration loading frame with dial gauge: (74, 48)
12. "psc_bridge": Segmental prestressed concrete (PSC) box-girder highway bridge resting on elastomeric bearings & RCC piers.
   Key visible landmarks (xPercent, yPercent):
   - Precast segmental PSC box girder superstructure: (50, 34)
   - Elastomeric / POT-PTFE bridge bearings over pier cap: (48, 56)
   - Reinforced concrete pier cap and flared bridge pier shaft: (48, 72)
   - Post-tensioning cable anchorage / diaphragm zone: (70, 42)
`;

const CIVIL_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Concise technical title for this engineering brief (under 90 chars).',
    },
    discipline: {
      type: 'string',
      enum: [
        'RCC & Structural',
        'Concrete Technology',
        'Geotechnical & Foundation',
        'Steel & Bridges',
        'Highway & Surveying',
        'Hydraulics & Environmental',
      ],
    },
    summary: {
      type: 'string',
      description: 'Clear 2-3 sentence direct engineering answer citing the governing IS codes.',
    },
    isCodes: {
      type: 'array',
      description: 'Authoritative Bureau of Indian Standards (IS) or IRC codes governing this question.',
      items: {
        type: 'object',
        properties: {
          code: {type: 'string', description: 'Exact code number e.g. IS 456:2000'},
          title: {type: 'string', description: 'Official code title'},
          clauses: {type: 'string', description: 'Relevant clauses, tables, or figures e.g. Cl. 26.5.3.1, Table 16'},
          keyProvision: {type: 'string', description: 'Concise summary of the mandatory codal requirement'},
        },
        required: ['code', 'title', 'clauses', 'keyProvision'],
      },
    },
    explanationSteps: {
      type: 'array',
      description: '3 to 5 structured technical explanation steps or design procedure stages.',
      items: {
        type: 'object',
        properties: {
          heading: {type: 'string'},
          detail: {type: 'string'},
          clauseRef: {type: 'string'},
        },
        required: ['heading', 'detail', 'clauseRef'],
      },
    },
    formulas: {
      type: 'array',
      description: '1 to 4 governing equations, empirical checks, or design expressions.',
      items: {
        type: 'object',
        properties: {
          label: {type: 'string'},
          expression: {type: 'string'},
          variables: {type: 'string'},
          isReference: {type: 'string'},
        },
        required: ['label', 'expression', 'variables', 'isReference'],
      },
    },
    designTable: {
      type: 'object',
      description: 'Tabular codal limits, grades, parameters, or comparison matrix.',
      properties: {
        caption: {type: 'string'},
        headers: {type: 'array', items: {type: 'string'}},
        rows: {
          type: 'array',
          items: {type: 'array', items: {type: 'string'}},
        },
      },
      required: ['caption', 'headers', 'rows'],
    },
    siteCheckpoints: {
      type: 'array',
      description: '3 to 4 practical construction site QA/QC verification checkpoints.',
      items: {
        type: 'object',
        properties: {
          item: {type: 'string'},
          tolerance: {type: 'string'},
          standard: {type: 'string'},
        },
        required: ['item', 'tolerance', 'standard'],
      },
    },
    diagram: {
      type: 'object',
      properties: {
        title: {type: 'string'},
        scaleNote: {type: 'string'},
        svgMarkup: {
          type: 'string',
          description:
            'Complete standalone clean vector CAD SVG diagram (<svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg">...</svg>) specifically drafted for this question.',
        },
        legend: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              symbol: {type: 'string'},
              label: {type: 'string'},
              description: {type: 'string'},
            },
            required: ['symbol', 'label', 'description'],
          },
        },
      },
      required: ['title', 'scaleNote', 'svgMarkup', 'legend'],
    },
    photoPlates: {
      type: 'array',
      description: '1 or 2 most relevant verified civil engineering field photo plates with mapped technical callouts.',
      items: {
        type: 'object',
        properties: {
          plateId: {
            type: 'string',
            enum: [
              'rcc_rebar',
              'concrete_slump',
              'pile_foundation',
              'steel_truss',
              'highway_pavement',
              'hydraulic_water',
              'rcc_slab_mesh',
              'brick_masonry',
              'concrete_pour',
              'retaining_wall',
              'soil_lab',
              'psc_bridge',
            ],
          },
          relevanceNote: {type: 'string'},
          callouts: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                xPercent: {type: 'number'},
                yPercent: {type: 'number'},
                title: {type: 'string'},
                detail: {type: 'string'},
                isClause: {type: 'string'},
              },
              required: ['xPercent', 'yPercent', 'title', 'detail', 'isClause'],
            },
          },
        },
        required: ['plateId', 'relevanceNote', 'callouts'],
      },
    },
    suggestedFollowUps: {
      type: 'array',
      items: {type: 'string'},
      description: '3 relevant follow-up civil engineering questions.',
    },
  },
  required: [
    'title',
    'discipline',
    'summary',
    'isCodes',
    'explanationSteps',
    'formulas',
    'designTable',
    'siteCheckpoints',
    'diagram',
    'photoPlates',
    'suggestedFollowUps',
  ],
};

const SYSTEM_INSTRUCTION = `You are a Senior Chartered Indian Civil & Structural Engineer and Bureau of Indian Standards (BIS) specialist.
Your role is to answer any civil engineering question with rigorous accuracy, citing ALL relevant Indian Standard (IS) codes and Indian Roads Congress (IRC) specifications where applicable (e.g., IS 456:2000, IS 800:2007, IS 1893 (Part 1):2016, IS 13920:2016, IS 875 Parts 1-5, IS 10262:2019, IS 383:2016, IS 1199:2018, IS 516:2021, IS 1904:1986, IS 2911, IS 6403:1981, IS 2720, IS 3370:2021, IS 10500:2012, IS 1200, IS 1786:2008, IS 269:2015, IRC:6, IRC:37, etc.).

CRITICAL ACCURACY RULES:
1. Cite only real, verified Indian Standard (IS) / IRC code numbers, years, clauses, and tables. Never fabricate clause numbers; if a detail is general engineering practice, state so plainly.
2. Always include exact SI units (mm, kN, MPa, N/mm², kN/m³, kg/m³).
3. Draft a crisp, publication-grade engineering CAD technical diagram in \`diagram.svgMarkup\`:
   - Root element MUST be: <svg viewBox="0 0 800 480" xmlns="http://www.w3.org/2000/svg">
   - Use a clean white or transparent drafting background (do NOT use dark fills as background; put a white <rect x="0" y="0" width="800" height="480" fill="#FFFFFF" /> or omit fill so blueprint invert works cleanly!). Better: omit a full-canvas background rect so the host grid shows through!
   - Use clean architectural line weights and high-contrast colors:
     * Primary concrete/structure outlines: stroke="#0F172A" stroke-width="2"
     * Reinforcement steel / primary active elements / flow lines: stroke="#1D4ED8" fill="#1D4ED8"
     * Dimension lines, arrows, centerlines, load vectors: stroke="#B45309" stroke-width="1.25"
     * Cross-hatching, ground lines, secondary reference lines: stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"
     * Subtle structural section fill: fill="#E2E8F0" fill-opacity="0.55"
   - Include proper dimension lines with end ticks/arrowheads, section labels, steel bar callouts, load arrows, or apparatus measurements directly relevant to the question.
   - Keep all text cleanly spaced (font-family="'IBM Plex Mono', monospace" or "'DM Sans', sans-serif", font-size="11" to "13", fill="#0F172A") inside x=24..776 and y=28..452 so ZERO labels overlap or clip!
   - Include a crisp title block box in the bottom-right corner (x=540..780, y=420..468) with IS Code reference.
   - NEVER use <script>, <foreignObject>, external <image>, or inline event attributes.
4. Select 1 or 2 relevant field photo plates from the verified library below and map 3-4 technical inspection callout pins to real visible features on each photo using the landmark coordinates provided:
${PHOTO_LIBRARY_GUIDE}
`;

const INTERVIEW_SHEET_SCHEMA = {
  type: 'object',
  properties: {
    sheetTitle: {
      type: 'string',
      description: 'Concise title for the compiled Civil Engineering Interview Q&A sheet.',
    },
    items: {
      type: 'array',
      description: 'Extracted civil engineering questions with short interview-ready IS-code answers, CAD diagrams, and site photo mapping.',
      items: {
        type: 'object',
        properties: {
          question: {type: 'string', description: 'Clean extracted civil engineering question.'},
          discipline: {
            type: 'string',
            enum: [
              'RCC & Structural',
              'Concrete Technology',
              'Geotechnical & Foundation',
              'Steel & Bridges',
              'Highway & Surveying',
              'Hydraulics & Environmental',
            ],
          },
          interviewAnswer: {
            type: 'string',
            description:
              'Short, crisp, punchy interview-ready answer (2 to 4 sentences, 45 to 85 words max) that a civil engineer can speak clearly in an interview, citing exact IS/IRC codes and key numbers.',
          },
          keyPoints: {
            type: 'array',
            items: {type: 'string'},
            description: '3 to 4 ultra-concise 1-line interview recall points (exact limits, clauses, SI values).',
          },
          isCodes: {
            type: 'array',
            items: {type: 'string'},
            description: 'Relevant Indian Standard (IS / IRC) codes with clause numbers (e.g. IS 456:2000 Cl. 26.5.3).',
          },
          formula: {
            type: 'string',
            description: 'Optional single governing formula or codal check in plain text (leave empty string if none).',
          },
          diagramTitle: {
            type: 'string',
            description: 'Short technical diagram caption.',
          },
          diagramSvg: {
            type: 'string',
            description:
              'Clean standalone vector CAD SVG diagram (<svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">...</svg>) drafted specifically for this question with clear non-overlapping labels and SI dimensions.',
          },
          photoPlateId: {
            type: 'string',
            enum: [
              'rcc_rebar',
              'concrete_slump',
              'pile_foundation',
              'steel_truss',
              'highway_pavement',
              'hydraulic_water',
              'rcc_slab_mesh',
              'brick_masonry',
              'concrete_pour',
              'retaining_wall',
              'soil_lab',
              'psc_bridge',
            ],
          },
          photoCaption: {
            type: 'string',
            description: '1 concise sentence explaining how this field photograph illustrates the question on site.',
          },
        },
        required: [
          'question',
          'discipline',
          'interviewAnswer',
          'keyPoints',
          'isCodes',
          'formula',
          'diagramTitle',
          'diagramSvg',
          'photoPlateId',
          'photoCaption',
        ],
      },
    },
  },
  required: ['sheetTitle', 'items'],
};

const INTERVIEW_SYSTEM_INSTRUCTION = `You are a Senior Indian Civil Engineering Interview Panelist and Bureau of Indian Standards (BIS) specialist.
The user will upload one or more PDF files and/or photographs (exam papers, handwritten notes, interview question banks, site Q&A sheets) and/or pasted questions.

YOUR TASK:
1. Carefully read ALL uploaded PDF pages and photos (including handwritten or scanned questions). Extract every distinct civil engineering question (up to the requested maximum count). If the uploaded file already contains long answers or rough notes, distill and upgrade them into crisp, interview-ready IS-code answers.
2. INTERVIEW-SHORT ANSWER RULE (CRITICAL):
   - Keep \`interviewAnswer\` SHORT, direct, and easy to speak aloud in a 20–30 second technical interview answer (strictly 2 to 4 crisp sentences, ~45–85 words).
   - Lead immediately with the direct definition/value and the governing Indian Standard (IS / IRC) code.
   - Put exact memorable figures, limits, and clauses into \`keyPoints\` (3–4 short 1-line bullets).
3. Cite ONLY real, verified BIS / IRC Indian Standard codes (IS 456:2000, IS 800:2007, IS 1893:2016, IS 13920:2016, IS 10262:2019, IS 1199:2018, IS 383:2016, IS 516:2021, IS 6403:1981, IS 2911, IS 1904:1986, IS 2720, IS 3370:2021, IS 10500:2012, IS 1200, IRC:37, IRC:6, etc.).
4. For EVERY question, draft a clean, legible vector CAD diagram in \`diagramSvg\`:
   - Root element MUST be: <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
   - Put a crisp white canvas background <rect x="0" y="0" width="800" height="440" fill="#FFFFFF" /> so it renders cleanly both on screen and in exported PDFs.
   - Use crisp technical colors: #0F172A outlines (stroke-width 2), #1D4ED8 steel/active elements, #B45309 dimensions/arrows, #64748B hatching, #E2E8F0 light fills.
   - Use readable 12px–14px labels with zero overlapping text inside x=24..776, y=26..420.
   - NEVER use <script>, <foreignObject>, external <image>, or inline event handlers.
5. For EVERY question, pick the single most relevant verified site photo plate from:
   - "rcc_rebar" (RCC beam-column rebar cage, stirrups, 135° hooks, formwork)
   - "rcc_slab_mesh" (Two-way RCC slab rebar mesh, cranked bars, spacer chairs, cover blocks)
   - "brick_masonry" (English bond brickwork masonry, 10mm mortar joints, plumb bob, RCC lintel)
   - "concrete_slump" (Slump cone workability test, tamping rod, scale, 150mm cube moulds)
   - "concrete_pour" (RMC concrete pump pour, immersion needle vibrator compaction, curing)
   - "pile_foundation" (Deep excavation, shoring, PCC bed, pile caps, raft rebar mat)
   - "retaining_wall" (RCC cantilever retaining wall stem, PVC weep holes, granular backfill)
   - "soil_lab" (Geotechnical lab IS sieves, Proctor compaction mould, Atterberg & CBR press)
   - "steel_truss" (Steel truss bolted gusset plate, rolled I-section girders, bracing)
   - "psc_bridge" (Prestressed concrete PSC box girder viaduct, elastomeric bearings, pier cap)
   - "highway_pavement" (Highway GSB/DBM pavement layers, rollers, paver, Total Station survey)
   - "hydraulic_water" (RCC circular water clarifier tank & V-notch spillway weir channel)
`;

async function callGeminiWithRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status = (err as {status?: number})?.status;
      // Do not retry auth or bad-request client errors
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw err;
      }
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 700 * attempt));
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '25mb'}));

  // Allow packaged Android APK (Capacitor WebView) requests to reach /api routes
  app.use('/api', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    return next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  app.post('/api/civil/ask', async (req, res) => {
    try {
      const {
        question,
        discipline,
        codeFocus,
        imageDataUrl,
        followUpContext,
        interviewMode,
      } = req.body as {
        question?: string;
        discipline?: string;
        codeFocus?: string;
        imageDataUrl?: string;
        interviewMode?: boolean;
        followUpContext?: {
          previousQuestion?: string;
          previousTitle?: string;
          previousSummary?: string;
        };
      };

      const trimmedQuestion = typeof question === 'string' ? question.trim() : '';
      if (!trimmedQuestion || trimmedQuestion.length < 3) {
        return res.status(400).json({
          error: 'Please enter a valid civil engineering question (at least 3 characters).',
        });
      }
      if (trimmedQuestion.length > 2000) {
        return res.status(400).json({
          error: 'Question is too long. Please keep it under 2,000 characters.',
        });
      }

      const promptParts: string[] = [];
      if (discipline && discipline !== 'All Disciplines') {
        promptParts.push(`Target Civil Engineering Discipline: ${discipline}`);
      }
      if (codeFocus) {
        promptParts.push(`Prioritize Indian Standard Code Reference: ${codeFocus}`);
      }
      if (interviewMode) {
        promptParts.push(
          `ANSWER FORMAT MODE: SHORT INTERVIEW ANSWER. Keep the summary to 2-3 punchy spoken sentences (under 75 words) and keep each explanation step ultra-brief (1-2 crisp sentences) ideal for fast interview recall.`
        );
      }
      if (followUpContext?.previousQuestion) {
        promptParts.push(
          `Previous Question Context: "${followUpContext.previousQuestion}" (${followUpContext.previousTitle || ''})`,
          `Previous Summary: ${followUpContext.previousSummary || ''}`,
          `This is a follow-up question building on the above context.`
        );
      }
      promptParts.push(
        `Civil Engineering Question:\n${trimmedQuestion}\n\nProvide the complete IS-code-grounded technical answer, formulas, codal values table, custom vector CAD SVG diagram tailored specifically to this question, relevant field photo plate selection with accurate landmark callouts, and 3 suggested follow-up questions.`
      );

      const finalPrompt = promptParts.join('\n\n');

      // Build single-turn or multimodal input array
      let inputPayload:
        | string
        | Array<
            | {type: 'text'; text: string}
            | {type: 'image'; mime_type: string; data: string}
          > = finalPrompt;

      if (imageDataUrl && typeof imageDataUrl === 'string') {
        const dataUrlMatch = imageDataUrl.match(
          /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/
        );
        if (!dataUrlMatch) {
          return res.status(400).json({
            error: 'Attached image must be a valid JPEG, PNG, or WebP file.',
          });
        }
        const [, mimeType, base64Data] = dataUrlMatch;
        inputPayload = [
          {
            type: 'image',
            mime_type: mimeType,
            data: base64Data,
          },
          {
            type: 'text',
            text: `The user attached this civil engineering site photo / technical sketch for reference. Inspect it carefully and incorporate observations into your IS-code engineering analysis and CAD diagram.\n\n${finalPrompt}`,
          },
        ];
      }

      const ai = getGeminiClient();

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input: inputPayload,
          system_instruction: SYSTEM_INSTRUCTION,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: CIVIL_RESPONSE_SCHEMA,
          },
          store: false,
        })
      );

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        return res.status(502).json({
          error: 'The engineering model returned an empty response. Please try again.',
        });
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        const jsonMatch = rawJson.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          return res.status(502).json({
            error: 'Failed to parse structured engineering response. Please retry your query.',
          });
        }
        parsed = JSON.parse(jsonMatch[0]);
      }

      // Sanitize SVG markup server-side
      const diagram = parsed.diagram as {svgMarkup?: string} | undefined;
      if (diagram && typeof diagram.svgMarkup === 'string') {
        diagram.svgMarkup = sanitizeEngineeringSvg(diagram.svgMarkup);
      }

      return res.json({
        brief: parsed,
        generatedAt: new Date().toISOString(),
      });
    } catch (err: unknown) {
      const errorObj = err as {status?: number; message?: string};
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      const message = errorObj?.message || 'Unexpected error generating civil engineering brief.';

      if (status === 403 || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
        return res.status(403).json({
          error:
            'API key validation failed. Please verify your Gemini API key in Settings > Secrets.',
        });
      }
      if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({
          error:
            'Rate limit reached. Please wait a moment and try again, or upgrade your API key quota in Settings > Secrets.',
        });
      }

      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  app.post('/api/civil/interview-sheet', async (req, res) => {
    try {
      const {files, textQuestions, maxQuestions} = req.body as {
        files?: Array<{name: string; dataUrl: string}>;
        textQuestions?: string;
        maxQuestions?: number;
      };

      const safeFiles = Array.isArray(files) ? files.slice(0, 5) : [];
      const trimmedText = typeof textQuestions === 'string' ? textQuestions.trim() : '';

      if (safeFiles.length === 0 && trimmedText.length < 3) {
        return res.status(400).json({
          error: 'Please upload at least one PDF or photo, or paste civil engineering questions.',
        });
      }

      const limitCount = Math.min(10, Math.max(1, Number(maxQuestions) || 6));

      const inputBlocks: Array<
        | {type: 'text'; text: string}
        | {type: 'image'; mime_type: string; data: string}
        | {type: 'document'; mime_type: string; data: string}
      > = [];

      const fileNames: string[] = [];

      for (const file of safeFiles) {
        if (!file?.dataUrl || typeof file.dataUrl !== 'string') continue;
        const match = file.dataUrl.match(
          /^data:(application\/pdf|image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/
        );
        if (!match) {
          return res.status(400).json({
            error: `Unsupported file format for "${file.name || 'attachment'}". Upload PDF, JPG, PNG, or WebP files.`,
          });
        }
        const [, mimeType, base64Data] = match;
        fileNames.push(file.name || 'Uploaded file');

        if (mimeType === 'application/pdf') {
          inputBlocks.push({
            type: 'document',
            mime_type: 'application/pdf',
            data: base64Data,
          });
        } else {
          inputBlocks.push({
            type: 'image',
            mime_type: mimeType,
            data: base64Data,
          });
        }
      }

      const instructionLines: string[] = [
        `Extract civil engineering questions from the uploaded file(s) and/or notes below (up to ${limitCount} most important questions if there are more).`,
        `For EACH question, produce a SHORT, crisp, interview-ready answer grounded in Indian Standard (IS / IRC) codes, 3–4 quick recall points, a custom clean vector CAD SVG diagram (viewBox="0 0 800 440" with white background rect), and select the matching site reference photograph plate.`,
      ];

      if (fileNames.length > 0) {
        instructionLines.push(`Uploaded source file(s): ${fileNames.join(', ')}`);
      }
      if (trimmedText) {
        instructionLines.push(`Additional pasted questions / instructions:\n${trimmedText}`);
      }

      inputBlocks.push({
        type: 'text',
        text: instructionLines.join('\n\n'),
      });

      const ai = getGeminiClient();

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-helium',
          input: inputBlocks,
          system_instruction: INTERVIEW_SYSTEM_INSTRUCTION,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: INTERVIEW_SHEET_SCHEMA,
          },
          store: false,
        })
      );

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        return res.status(502).json({
          error: 'The model returned an empty response while processing your files. Please try again.',
        });
      }

      let parsed: {sheetTitle?: string; items?: Array<Record<string, unknown>>};
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        const jsonMatch = rawJson.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          return res.status(502).json({
            error: 'Could not parse extracted Q&A sheet. Please try with a clearer PDF or photo.',
          });
        }
        parsed = JSON.parse(jsonMatch[0]);
      }

      const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
      const sanitizedItems = rawItems.map((item, idx) => ({
        ...item,
        id: `qa-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        diagramSvg:
          typeof item.diagramSvg === 'string'
            ? sanitizeEngineeringSvg(item.diagramSvg)
            : '',
        sourceLabel:
          fileNames.length > 0 ? fileNames.join(', ') : 'Pasted Questions',
      }));

      return res.json({
        sheetTitle:
          typeof parsed.sheetTitle === 'string' && parsed.sheetTitle.trim()
            ? parsed.sheetTitle.trim()
            : 'Civil Engineering IS-Code Interview Brief',
        items: sanitizedItems,
      });
    } catch (err: unknown) {
      const errorObj = err as {status?: number; message?: string};
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      const message =
        errorObj?.message || 'Unexpected error processing uploaded PDF or photo.';

      if (status === 403 || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
        return res.status(403).json({
          error:
            'API key validation failed. Please verify your Gemini API key in Settings > Secrets.',
        });
      }
      if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({
          error:
            'Rate limit reached. Please wait a moment and try again, or upgrade your API key quota in Settings > Secrets.',
        });
      }

      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (!IS_PROD) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IS-Draft Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
