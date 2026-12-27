import {jsPDF} from 'jspdf';
import {PHOTO_PLATE_ASSETS} from '../data/civilCatalog';
import {resolveDiagramSvg} from '../data/offlineCivilEngine';
import type {InterviewQAItem, PhotoPlateId} from '../types/civil';

export interface ExportPdfOptions {
  startIndex?: number;
  endIndex?: number;
  onProgress?: (current: number, total: number, phase: string) => void;
}

function cleanPdfText(input: string): string {
  return (input || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u00D7/g, 'x')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u00B0/g, ' deg')
    .replace(/\u03C6|\u0278/g, 'dia ')
    .replace(/\u00B2/g, '^2')
    .replace(/\u00B3/g, '^3')
    .replace(/\u00B7/g, ' | ')
    .replace(/\u221A/g, 'sqrt')
    .replace(/\u03C4/g, 'tau')
    .replace(/\u03C3/g, 'sigma')
    .replace(/\u03B3/g, 'gamma')
    .replace(/\u03B5/g, 'eps')
    .replace(/\u03A3/g, 'Sum ')
    .replace(/\u03B8/g, 'theta')
    .replace(/\u03B4/g, 'delta')
    .replace(/\u03BC/g, 'mu')
    .replace(/\u2192/g, '->')
    .replace(/\u21D2/g, '=>')
    .replace(/\u2248/g, '~=')
    .replace(/\u00B1/g, '+/-')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function svgMarkupToJpegDataUrl(
  rawSvg: string,
  width = 1040,
  height = 600
): Promise<string | null> {
  if (!rawSvg || !rawSvg.trim().startsWith('<svg')) return null;

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl || doc.querySelector('parsererror')) return null;

    if (!svgEl.getAttribute('xmlns')) {
      svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }
    if (!svgEl.getAttribute('viewBox')) {
      svgEl.setAttribute('viewBox', '0 0 800 480');
    }
    svgEl.setAttribute('width', String(width));
    svgEl.setAttribute('height', String(height));

    const serialized = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([serialized], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const objectUrl = URL.createObjectURL(svgBlob);

    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('SVG image decode failed'));
        el.src = objectUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      return canvas.toDataURL('image/jpeg', 0.88);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return null;
  }
}

async function photoUrlToJpegDataUrl(url: string): Promise<string | null> {
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Photo load failed'));
      el.src = url;
    });

    const targetW = 760;
    const targetH =
      Math.round((img.naturalHeight / img.naturalWidth) * targetW) || 428;
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', 0.82);
  } catch {
    return null;
  }
}

function hashKey(str: string): string {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

/**
 * High-performance multi-page A4 PDF exporter supporting 1 to 1,000+ civil engineering Q&As.
 * Deduplicates and caches rasterized CAD diagrams and site photos via jsPDF XObject aliases,
 * keeping even a 1,000-question illustrated PDF compact and fast on mobile devices.
 */
export async function exportInterviewSheetToPdf(
  sheetTitle: string,
  allItems: InterviewQAItem[],
  options: ExportPdfOptions = {}
): Promise<void> {
  const startIdx = Math.max(0, options.startIndex ?? 0);
  const endIdx = Math.min(allItems.length, options.endIndex ?? allItems.length);
  const items = allItems.slice(startIdx, endIdx);
  if (items.length === 0) return;

  const onProgress = options.onProgress;

  // Step 1: Collect unique diagrams & unique site photo plates across this export range
  const uniqueDiagrams = new Map<string, string>(); // alias -> svgMarkup
  const uniquePlates = new Set<PhotoPlateId>();

  const itemKeys = items.map((item) => {
    const svg = resolveDiagramSvg(item);
    const diagAlias = item.diagramId
      ? `diag_${item.diagramId}`
      : `diag_${hashKey(svg)}`;
    if (!uniqueDiagrams.has(diagAlias)) {
      uniqueDiagrams.set(diagAlias, svg);
    }
    const plateId: PhotoPlateId = PHOTO_PLATE_ASSETS[item.photoPlateId]
      ? item.photoPlateId
      : 'rcc_rebar';
    uniquePlates.add(plateId);
    return {diagAlias, plateId};
  });

  onProgress?.(0, items.length, 'Rasterizing CAD diagrams & site photos...');

  // Rasterize each unique diagram & photo ONCE
  const diagramCache = new Map<string, string | null>();
  const photoCache = new Map<PhotoPlateId, string | null>();

  await Promise.all([
    ...Array.from(uniqueDiagrams.entries()).map(async ([alias, svg]) => {
      const jpg = await svgMarkupToJpegDataUrl(svg, 1040, 600);
      diagramCache.set(alias, jpg);
    }),
    ...Array.from(uniquePlates).map(async (plateId) => {
      const plate = PHOTO_PLATE_ASSETS[plateId];
      const jpg = await photoUrlToJpegDataUrl(plate.src);
      photoCache.set(plateId, jpg);
    }),
  ]);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = doc.internal.pageSize.getWidth(); // 210 mm
  const pageH = doc.internal.pageSize.getHeight(); // 297 mm
  const marginX = 14;
  const contentW = pageW - marginX * 2; // 182 mm
  const bottomLimit = pageH - 16;

  // Page 1 Document Header
  let cursorY = 16;
  doc.setFillColor(15, 23, 42);
  doc.rect(marginX, cursorY, contentW, 22, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  const rangeTag =
    startIdx > 0 || endIdx < allItems.length
      ? ` (Q${startIdx + 1}-Q${endIdx})`
      : '';
  doc.text(
    cleanPdfText(`${sheetTitle || 'Civil Engineering Interview Q&A Pack'}${rangeTag}`),
    marginX + 5,
    cursorY + 9
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.text(
    `IS-Draft Studio  |  BIS & IRC Indian Standard Interview Reference  |  ${items.length} Questions  |  ${dateStr}`,
    marginX + 5,
    cursorY + 16.5
  );

  cursorY += 28;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const globalNumber = startIdx + i + 1;
    const {diagAlias, plateId} = itemKeys[i];
    const plate = PHOTO_PLATE_ASSETS[plateId];
    const diagramJpg = diagramCache.get(diagAlias);
    const photoJpg = photoCache.get(plateId);

    const qLines = doc.splitTextToSize(
      `Q${globalNumber}. ${cleanPdfText(item.question)}`,
      contentW - 4
    ) as string[];
    const ansLines = doc.splitTextToSize(
      cleanPdfText(item.interviewAnswer),
      contentW - 8
    ) as string[];
    const keyPointsCount = Math.min(4, item.keyPoints?.length || 0);
    const hasFormula = Boolean(item.formula && item.formula.trim());
    const mediaHeight = 56;

    const estimatedCardHeight =
      qLines.length * 5.0 +
      7 +
      ansLines.length * 4.4 +
      8 +
      keyPointsCount * 4.5 +
      (hasFormula ? 8 : 0) +
      mediaHeight +
      14;

    if (cursorY + estimatedCardHeight > bottomLimit && cursorY > 46) {
      doc.addPage();
      cursorY = 16;
    }

    // Divider rule
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, cursorY, marginX + contentW, cursorY);
    cursorY += 5;

    // Question Heading
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(15, 23, 42);
    doc.text(qLines, marginX, cursorY);
    cursorY += qLines.length * 4.6 + 1.5;

    // Discipline + IS Code line
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(29, 78, 216);
    const codesLine = cleanPdfText(
      `${item.discipline}  |  ${(item.isCodes || []).join('  |  ')}`
    );
    const wrappedCodes = doc.splitTextToSize(codesLine, contentW) as string[];
    doc.text(wrappedCodes, marginX, cursorY);
    cursorY += wrappedCodes.length * 3.8 + 2;

    // Short Interview Answer Box
    const ansBoxH = ansLines.length * 4.3 + 7;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(marginX, cursorY, contentW, ansBoxH, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(71, 85, 105);
    doc.text('SHORT INTERVIEW ANSWER', marginX + 3.5, cursorY + 4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.0);
    doc.setTextColor(15, 23, 42);
    doc.text(ansLines, marginX + 3.5, cursorY + 8.3);
    cursorY += ansBoxH + 3.2;

    // Quick Recall Key Points
    if (item.keyPoints && item.keyPoints.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      doc.setTextColor(51, 65, 85);
      for (const kp of item.keyPoints.slice(0, 4)) {
        const kpLines = doc.splitTextToSize(
          `- ${cleanPdfText(kp)}`,
          contentW - 4
        ) as string[];
        if (cursorY + kpLines.length * 3.8 > bottomLimit) {
          doc.addPage();
          cursorY = 16;
        }
        doc.text(kpLines, marginX + 2, cursorY);
        cursorY += kpLines.length * 3.8 + 0.7;
      }
      cursorY += 1.4;
    }

    // Optional Formula Bar
    if (hasFormula && item.formula) {
      const fLines = doc.splitTextToSize(
        `Formula: ${cleanPdfText(item.formula)}`,
        contentW - 6
      ) as string[];
      if (cursorY + fLines.length * 3.8 + 4 > bottomLimit) {
        doc.addPage();
        cursorY = 16;
      }
      doc.setFont('courier', 'bold');
      doc.setFontSize(8.0);
      doc.setTextColor(180, 83, 9);
      doc.text(fLines, marginX + 2, cursorY + 1);
      cursorY += fLines.length * 3.8 + 2.8;
    }

    // Side-by-Side Technical CAD Diagram & Site Photo (reusing jsPDF XObject alias!)
    if (cursorY + 56 > bottomLimit) {
      doc.addPage();
      cursorY = 16;
    }

    const colGap = 4;
    const boxW = (contentW - colGap) / 2;
    const imgH = 47;

    // Left: CAD Diagram Box
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(255, 255, 255);
    doc.rect(marginX, cursorY, boxW, imgH, 'FD');
    if (diagramJpg) {
      doc.addImage(
        diagramJpg,
        'JPEG',
        marginX + 0.8,
        cursorY + 0.8,
        boxW - 1.6,
        imgH - 1.6,
        diagAlias,
        'FAST'
      );
    }

    // Right: Site Photo Box
    const rightX = marginX + boxW + colGap;
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(15, 23, 42);
    doc.rect(rightX, cursorY, boxW, imgH, 'FD');
    if (photoJpg) {
      doc.addImage(
        photoJpg,
        'JPEG',
        rightX + 0.5,
        cursorY + 0.5,
        boxW - 1,
        imgH - 1,
        `photo_${plateId}`,
        'FAST'
      );
    }

    // Captions
    cursorY += imgH + 3.4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(71, 85, 105);

    const diagCapLines = doc.splitTextToSize(
      `CAD Detail: ${cleanPdfText(item.diagramTitle || 'Technical CAD Detail')}`,
      boxW
    ) as string[];
    const photoCapLines = doc.splitTextToSize(
      `Site Photo (${cleanPdfText(plate.title)}): ${cleanPdfText(item.photoCaption)}`,
      boxW
    ) as string[];

    doc.text(diagCapLines.slice(0, 2), marginX, cursorY);
    doc.text(photoCapLines.slice(0, 2), rightX, cursorY);

    cursorY +=
      Math.max(
        diagCapLines.slice(0, 2).length,
        photoCapLines.slice(0, 2).length
      ) *
        3.2 +
      5.5;

    // Report progress and yield so mobile Android UI never freezes
    if ((i + 1) % 15 === 0 || i === items.length - 1) {
      onProgress?.(
        i + 1,
        items.length,
        `Building PDF (${i + 1} / ${items.length} questions)...`
      );
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  // Page Numbers & Footer
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageH - 12, pageW - marginX, pageH - 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'IS-Draft Studio  |  Civil Engineering IS-Code Interview Brief (BIS / IRC)',
      marginX,
      pageH - 7.5
    );
    doc.text(`Page ${p} of ${totalPages}`, pageW - marginX, pageH - 7.5, {
      align: 'right',
    });
  }

  const slug = cleanPdfText(
    `${sheetTitle || 'civil-interview-is-code-brief'}${rangeTag}`
  )
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  doc.save(`${slug || 'civil-interview-brief'}.pdf`);
}
