// Runs before every build (npm "prebuild"): bundles the CV and the approved certificate
// PDFs into public/docs/Victor_Chukwu_Documents.zip for the "Download all" button.
// Only the files listed here are packed: a new PDF dropped into public/docs is never
// shipped by accident. To add a document, check its redactions first, then list it here.
import { zipSync } from 'fflate';
import { readFile, writeFile, readdir } from 'node:fs/promises';

const APPROVED = [
  'Victor_Chukwu_CV.pdf',
  'certificates/BEng_Mechanical_Engineering_FUTO.pdf',
  'certificates/NUESA_Certificate_of_Service.pdf',
  'certificates/NiMechE_Certificate_of_Appreciation.pdf',
  'certificates/Rotaract_Certificate_of_Membership.pdf',
];

// warn about PDFs in the folder that are not on the list (they stay out of the ZIP)
const extra = (await readdir('public/docs/certificates')).filter((f) => f.endsWith('.pdf') && !APPROVED.includes(`certificates/${f}`));
if (extra.length) console.warn(`[zip] not packed (not on the approved list): ${extra.join(', ')}`);

const files = {};
for (const f of APPROVED) files[f] = new Uint8Array(await readFile(`public/docs/${f}`)); // fails loudly if one is missing
const zip = zipSync(files, { level: 6 });
await writeFile('public/docs/Victor_Chukwu_Documents.zip', zip);
console.log(`[zip] ${APPROVED.length} approved files → public/docs/Victor_Chukwu_Documents.zip (${(zip.length / 1024).toFixed(0)} KB)`);
