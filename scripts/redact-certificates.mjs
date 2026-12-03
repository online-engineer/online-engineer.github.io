// One-off privacy pass: blurs the remaining signature strokes on two certificate
// web copies, then rebuilds each PDF from the cleaned JPG.
// Source: _private/certificates-web (untouched originals of the web copies).
// Output: public/docs/certificates/*.jpg|.pdf and src/assets/certificates/*.jpg
//
// Usage: npm run redact
import sharp from 'sharp';
import { PDFDocument } from 'pdf-lib';
import { readFile, writeFile, copyFile } from 'node:fs/promises';

const SRC = '_private/certificates-web';
const OUT = 'public/docs/certificates';
const THUMB = 'src/assets/certificates';

// Regions are in source-image pixels: [left, top, width, height]
const jobs = {
  NUESA_Certificate_of_Service: [
    [760, 778, 290, 222], // Dean's signature strokes over the date and name lines
  ],
  NiMechE_Certificate_of_Appreciation: [
    [1000, 838, 135, 100], // lower end of the HOD's signature stroke
    [1225, 700, 80, 62], // upper tip of the same stroke
  ],
};

async function blurRegions(file, regions) {
  const input = await readFile(`${SRC}/${file}.jpg`);
  const composites = [];
  for (const [left, top, width, height] of regions) {
    const patch = await sharp(input)
      .extract({ left, top, width, height })
      .blur(16)
      .toBuffer();
    composites.push({ input: patch, left, top });
  }
  return sharp(input).composite(composites).jpeg({ quality: 90 }).toBuffer();
}

async function jpgToPdf(jpg) {
  const pdf = await PDFDocument.create();
  const img = await pdf.embedJpg(jpg);
  // A4 landscape width, keep aspect ratio
  const w = 842;
  const h = (img.height / img.width) * w;
  const page = pdf.addPage([w, h]);
  page.drawImage(img, { x: 0, y: 0, width: w, height: h });
  pdf.setTitle('Certificate (portfolio copy, not for official use)');
  return pdf.save();
}

for (const [file, regions] of Object.entries(jobs)) {
  const jpg = await blurRegions(file, regions);
  await writeFile(`${OUT}/${file}.jpg`, jpg);
  await writeFile(`${THUMB}/${file}.jpg`, jpg);
  await writeFile(`${OUT}/${file}.pdf`, await jpgToPdf(jpg));
  console.log(`redacted ${file}`);
}

// Untouched certificates: make sure the published copies match the web copies.
for (const file of ['BEng_Mechanical_Engineering_FUTO', 'Rotaract_Certificate_of_Membership']) {
  for (const ext of ['jpg', 'pdf']) await copyFile(`${SRC}/${file}.${ext}`, `${OUT}/${file}.${ext}`);
  await copyFile(`${SRC}/${file}.jpg`, `${THUMB}/${file}.jpg`);
}
