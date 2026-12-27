import {jsPDF} from 'jspdf';
import {PHOTO_PLATE_ASSETS} from '../data/civilCatalog';
import type {InterviewQAItem} from '../types/civil';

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
    .replace(/\s+/g, ' ')
    .trim();
}

async function svgMarkupToPngDataUrl(
  rawSvg: string,
  width = 1200,
  height = 660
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
      svgEl.setAttribute('viewBox', '0 0 800 440');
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
      return canvas.toDataURL('image/png');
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

    const targetW = 960;
    const targetH = Math.round((img.naturalHeight / img.naturalWidth) * targetW) || 540;
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', 0.88);
  } catch {
    return null;
  }
}

export async function exportInterviewSheetToPdf(
  sheetTitle: string,
  items: InterviewQAItem[]
): Promise<void> {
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

  // Pre-render all diagrams & site photos concurrently for fast export
  const renderedAssets = await Promise.all(
    items.map(async (item) => {
      const plate = PHOTO_PLATE_ASSETS[item.photoPlateId] ?? PHOTO_PLATE_ASSETS.rcc_rebar;
      const [diagramPng, photoJpg] = await Promise.all([
        svgMarkupToPngDataUrl(item.diagramSvg, 1200, 660),
        photoUrlToJpegDataUrl(plate.src),
      ]);
      return {diagramPng, photoJpg, plate};
    })
  );

  // Page 1 Document Header
  let cursorY = 16;
  doc.setFillColor(15, 23, 42); // slate-900 bar
  doc.rect(marginX, cursorY, contentW, 22, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(cleanPdfText(sheetTitle || 'Civil Engineering Interview Q&A Pack'), marginX + 5, cursorY + 9);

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
    const assets = renderedAssets[i];

    // Measure approximate height needed for this Q&A card so it doesn't break awkwardly
    const qLines = doc.splitTextToSize(
      `Q${i + 1}. ${cleanPdfText(item.question)}`,
      contentW - 4
    ) as string[];
    const ansLines = doc.splitTextToSize(
      cleanPdfText(item.interviewAnswer),
      contentW - 8
    ) as string[];
    const keyPointsCount = Math.min(4, item.keyPoints?.length || 0);
    const hasFormula = Boolean(item.formula && item.formula.trim());
    const mediaHeight = 56; // diagram + photo side by side + captions

    const estimatedCardHeight =
      qLines.length * 5.2 +
      7 + // IS codes line
      ansLines.length * 4.5 +
      8 + // answer box padding
      keyPointsCount * 4.8 +
      (hasFormula ? 8 : 0) +
      mediaHeight +
      14;

    if (cursorY + estimatedCardHeight > bottomLimit && cursorY > 46) {
      doc.addPage();
      cursorY = 16;
    }

    // Top rule for each question block
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, cursorY, marginX + contentW, cursorY);
    cursorY += 5;

    // Question Heading
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(qLines, marginX, cursorY);
    cursorY += qLines.length * 4.8 + 1.5;

    // Discipline + IS Code Reference line
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(29, 78, 216); // blue-700
    const codesLine = cleanPdfText(
      `${item.discipline}  |  ${(item.isCodes || []).join('  |  ')}`
    );
    const wrappedCodes = doc.splitTextToSize(codesLine, contentW) as string[];
    doc.text(wrappedCodes, marginX, cursorY);
    cursorY += wrappedCodes.length * 4 + 2;

    // Short Interview Answer Box
    const ansBoxH = ansLines.length * 4.5 + 7;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(marginX, cursorY, contentW, ansBoxH, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text('SHORT INTERVIEW ANSWER', marginX + 3.5, cursorY + 4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    doc.text(ansLines, marginX + 3.5, cursorY + 8.5);
    cursorY += ansBoxH + 3.5;

    // Quick Recall Key Points
    if (item.keyPoints && item.keyPoints.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);
      for (const kp of item.keyPoints.slice(0, 4)) {
        const kpLines = doc.splitTextToSize(
          `- ${cleanPdfText(kp)}`,
          contentW - 4
        ) as string[];
        if (cursorY + kpLines.length * 4 > bottomLimit) {
          doc.addPage();
          cursorY = 16;
        }
        doc.text(kpLines, marginX + 2, cursorY);
        cursorY += kpLines.length * 4 + 0.8;
      }
      cursorY += 1.5;
    }

    // Optional Formula Bar
    if (hasFormula && item.formula) {
      const fLines = doc.splitTextToSize(
        `Formula: ${cleanPdfText(item.formula)}`,
        contentW - 6
      ) as string[];
      if (cursorY + fLines.length * 4 + 4 > bottomLimit) {
        doc.addPage();
        cursorY = 16;
      }
      doc.setFont('courier', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(180, 83, 9); // amber-700
      doc.text(fLines, marginX + 2, cursorY + 1);
      cursorY += fLines.length * 4 + 3;
    }

    // Side-by-Side Technical CAD Diagram & Site Photo
    if (cursorY + 56 > bottomLimit) {
      doc.addPage();
      cursorY = 16;
    }

    const colGap = 4;
    const boxW = (contentW - colGap) / 2; // 89 mm each
    const imgH = 48;

    // Left: CAD Diagram Box
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(255, 255, 255);
    doc.rect(marginX, cursorY, boxW, imgH, 'FD');
    if (assets.diagramPng) {
      doc.addImage(
        assets.diagramPng,
        'PNG',
        marginX + 1,
        cursorY + 1,
        boxW - 2,
        imgH - 2,
        undefined,
        'FAST'
      );
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('Technical CAD Diagram', marginX + 4, cursorY + 24);
    }

    // Right: Site Photo Box
    const rightX = marginX + boxW + colGap;
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(15, 23, 42);
    doc.rect(rightX, cursorY, boxW, imgH, 'FD');
    if (assets.photoJpg) {
      doc.addImage(
        assets.photoJpg,
        'JPEG',
        rightX + 0.5,
        cursorY + 0.5,
        boxW - 1,
        imgH - 1,
        undefined,
        'FAST'
      );
    }

    // Captions below Diagram & Photo
    cursorY += imgH + 3.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(71, 85, 105);

    const diagCapLines = doc.splitTextToSize(
      `Diagram: ${cleanPdfText(item.diagramTitle || 'Technical CAD Detail')}`,
      boxW
    ) as string[];
    const photoCapLines = doc.splitTextToSize(
      `Site Photo (${cleanPdfText(assets.plate.title)}): ${cleanPdfText(item.photoCaption)}`,
      boxW
    ) as string[];

    doc.text(diagCapLines.slice(0, 2), marginX, cursorY);
    doc.text(photoCapLines.slice(0, 2), rightX, cursorY);

    cursorY += Math.max(diagCapLines.slice(0, 2).length, photoCapLines.slice(0, 2).length) * 3.4 + 6;
  }

  // Page Numbers & Footer on all pages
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
    doc.text(
      `Page ${p} of ${totalPages}`,
      pageW - marginX,
      pageH - 7.5,
      {align: 'right'}
    );
  }

  const slug = cleanPdfText(sheetTitle || 'civil-interview-is-code-brief')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  doc.save(`${slug || 'civil-interview-brief'}.pdf`);
}
