const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, '..', 'public', 'documents');
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

function generateMinimalPdf(title, code) {
  const streamText = `BT
/F1 22 Tf
50 720 Td
(BRIGHT STAR ACADEMY) Tj
0 -28 Td
/F1 12 Tf
(Aithal Buzurg, Block-Laksar, Haridwar, Uttarakhand - 247663) Tj
0 -20 Td
(Official Statutory & Public Disclosure Document) Tj
0 -45 Td
/F1 16 Tf
(${title}) Tj
0 -25 Td
/F1 11 Tf
(Document Reference: BSA/MANDATORY-DISCLOSURE/${code}) Tj
0 -20 Td
(Academic Session: 2026-2027) Tj
0 -20 Td
(Verification Status: Official & Active) Tj
0 -45 Td
/F1 10 Tf
(This document is published in compliance with educational authority regulations.) Tj
0 -15 Td
(For original verification, contact the administrative office at Bright Star Academy.) Tj
0 -60 Td
/F1 12 Tf
(Authorized Signatory / Principal) Tj
0 -18 Td
(Bright Star Academy, Haridwar) Tj
ET`;

  const streamLen = Buffer.byteLength(streamText);

  let body = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length ${streamLen} >>
stream
${streamText}
endstream
endobj
`;

  const pos1 = body.indexOf('1 0 obj');
  const pos2 = body.indexOf('2 0 obj');
  const pos3 = body.indexOf('3 0 obj');
  const pos4 = body.indexOf('4 0 obj');
  const pos5 = body.indexOf('5 0 obj');
  const xrefOffset = body.length;

  const pad = (n) => String(n).padStart(10, '0');

  body += `xref
0 6
0000000000 65535 f 
${pad(pos1)} 0000 n 
${pad(pos2)} 0000 n 
${pad(pos3)} 0000 n 
${pad(pos4)} 0000 n 
${pad(pos5)} 0000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
${xrefOffset}
%%EOF`;

  return body;
}

const docs = [
  { name: 'BSA_Society_Registration.pdf', title: 'Society / Trust Registration Certificate', code: 'DOC-01' },
  { name: 'BSA_State_NOC.pdf', title: 'No Objection Certificate [NOC]', code: 'DOC-02' },
  { name: 'BSA_Recognition_Certificate.pdf', title: 'Recognition Certificate under RTE Act 2009', code: 'DOC-03' },
  { name: 'BSA_Building_Safety.pdf', title: 'Building Safety Certificate', code: 'DOC-04' },
  { name: 'BSA_Fire_Safety.pdf', title: 'Fire Safety Certificate', code: 'DOC-05' },
  { name: 'BSA_Sanitation_Health.pdf', title: 'Water, Health and Sanitation Certificates', code: 'DOC-06' },
  { name: 'BSA_Fee_Structure.pdf', title: 'Fee Structure of the School', code: 'DOC-07' },
  { name: 'BSA_Academic_Calendar.pdf', title: 'Annual Academic Calendar', code: 'DOC-08' },
  { name: 'BSA_SMC_List.pdf', title: 'List of School Management Committee [SMC]', code: 'DOC-09' },
  { name: 'BSA_PTA_List.pdf', title: 'List of Parents Teachers Association [PTA]', code: 'DOC-10' },
  { name: 'BSA_Sexual_Harassment_Committee.pdf', title: 'List of Sexual Harassment Committee Members', code: 'DOC-11' },
  { name: 'BSA_School_Development_Committee.pdf', title: 'Resolution of School Development Committee', code: 'DOC-12' }
];

docs.forEach(doc => {
  const filePath = path.join(docsDir, doc.name);
  fs.writeFileSync(filePath, generateMinimalPdf(doc.title, doc.code));
  console.log(`Generated: ${doc.name}`);
});
