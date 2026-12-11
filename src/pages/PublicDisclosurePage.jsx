import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  ExternalLink,
  Download,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Info,
  BookOpen
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { schoolInfo } from '../data/navigation';
import { getAcademicSession } from '../utils/academicSession';

// PDF Document Imports from assets/documents
import ptaMembersPdf from '../assets/documents/PTA Members.pdf';
import shcMembersPdf from '../assets/documents/SHC Members.pdf';
import smcMembersPdf from '../assets/documents/SMC Members.pdf';
import safeWaterSanitaryPdf from '../assets/documents/Safe water and sanitory.pdf';
import waterQualityPdf from '../assets/documents/Water quality .pdf';
import buildingSafetyPdf from '../assets/documents/building safety.pdf';
import builtUpAreaPdf from '../assets/documents/built up area.pdf';
import classroomClassesPdf from '../assets/documents/classroom and classes.pdf';
import feeStructurePdf from '../assets/documents/fee-structure.pdf';
import fireSafetyPdf from '../assets/documents/fire safety.pdf';
import landCertificatePdf from '../assets/documents/society.pdf';
import schoolDevelopmentPdf from '../assets/documents/school development.pdf';
import rtePdf from '../assets/documents/rte.pdf';
import feesPdf from '../assets/documents/fee_structure.pdf';
import calenderPdf from '../assets/documents/Academic_calender.pdf';

const PublicDisclosurePage = () => {
  const { sessionString } = getAcademicSession();

  // Helper to open PDF document in browser
  const handleViewDocument = (pdfUrl, fileName) => {
    const targetUrl = pdfUrl || (fileName ? `/documents/${fileName}` : null);
    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert("Document is currently Not Applicable (N.A.) or being updated by administration.");
    }
  };

  // Section A: General Information & Basic School Details
  const sectionA = [
    { sl: 1, label: 'NAME OF THE SCHOOL', value: 'MPC International Public School' },
    { sl: 2, label: 'APPLICATION / AFFILIATION NO.', value: 'SS-00465-2728 (Fresh Affiliation Class VI to XII)' },
    { sl: 3, label: 'SCHOOL TYPE & ADMINISTRATION', value: 'INDEPENDENT NEW SCHOOL' },
    { sl: 4, label: 'COMPLETE ADDRESS WITH PIN CODE', value: 'KARMAHA DHANI, DISTRICT MAHARAJGANJ, UTTAR PRADESH' },
    { sl: 5, label: 'PRINCIPAL NAME & QUALIFICATION', value: 'MRS. SABRI PRAVEEN (M.A., B.ED. | 5 Yrs Admin / 7 Yrs Teaching Exp)' },
    { sl: 6, label: 'PRINCIPAL CONTACT', value: '+91 992707XXXX' },
    { sl: 7, label: 'SCHOOL MANAGER & CONTACT', value: 'MR. ZAKIR HASAN (+91 827981XXXX)' },
    { sl: 8, label: 'SCHOOL EMAIL ID', value: 'mpcpublicschool@gmail.com' },
    { sl: 9, label: 'SCHOOL WEBSITE', value: 'mpcpublicschool@gmail.com' },
    { sl: 10, label: 'CONTACT DETAILS (LANDLINE/MOBILE)', value: '+91 992707XXXX / +91 827981XXXX' }
  ];

  // Section B: Documents & Information
  const sectionB = [
    {
      sl: 1,
      title: 'COPIES OF AFFILIATION/UPGRADATION LETTER AND RECENT EXTENSION OF AFFILIATION, IF ANY',
      status: 'N.A.',
      pdf: null,
      fileName: null
    },
    {
      sl: 2,
      title: 'COPIES OF SOCIETIES/TRUST/COMPANY REGISTRATION/RENEWAL/LAND CERTIFICATE, AS APPLICABLE',
      status: 'VIEW DOCUMENTS',
      pdf: landCertificatePdf,
      fileName: 'land certificate .pdf'
    },
    {
      sl: 3,
      title: 'COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, IF APPLICABLE, BY THE STATE GOVT./UT',
      status: 'N.A.',
      pdf: null,
      fileName: null
    },
    {
      sl: 4,
      title: 'COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009, AND IT\'S RENEWAL IF APPLICABLE',
      status: 'VIEW DOCUMENTS',
      pdf: rtePdf,
      fileName: 'rte.pdf'
    },
    {
      sl: 5,
      title: 'COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL BUILDING CODE',
      status: 'VIEW DOCUMENTS',
      pdf: buildingSafetyPdf,
      fileName: 'building safety.pdf'
    },
    {
      sl: 6,
      title: 'COPIES OF AFFILIATION/UPGRADATION LETTER AND RECENT EXTENSION OF AFFILIATION, IF ANY',
      status: 'N.A.',
      pdf: null,
      fileName: null
    },
    {
      sl: 7,
      title: 'COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY THE COMPETENT AUTHORITY',
      status: 'VIEW DOCUMENTS',
      pdf: fireSafetyPdf,
      fileName: 'fire safety.pdf'
    },
    {
      sl: 8,
      title: 'COPIES OF VALID WATER, HEALTH AND SANITATION CERTIFICATES',
      status: 'VIEW DOCUMENTS',
      pdf: safeWaterSanitaryPdf,
      extraPdf: waterQualityPdf,
      fileName: 'Safe water and sanitory.pdf'
    }
  ];

  // Section C: Result and Academics
  const sectionC = [
    {
      sl: 1,
      title: 'FEE STRUCTURE OF THE SCHOOL',
      status: 'VIEW DOCUMENTS',
      pdf: feesPdf,
      fileName: 'fee-structure.pdf'
    },
    {
      sl: 2,
      title: 'ANNUAL ACADEMIC CALENDAR & CLASSROOM ROSTER',
      status: 'VIEW DOCUMENTS',
      pdf: calenderPdf,
      fileName: 'classroom and classes.pdf'
    },
    {
      sl: 3,
      title: 'LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)',
      status: 'VIEW DOCUMENTS',
      pdf: smcMembersPdf,
      fileName: 'SMC Members.pdf'
    },
    {
      sl: 4,
      title: 'LIST OF PARENTS TEACHERS ASSOCIATION (PTA) MEMBERS',
      status: 'VIEW DOCUMENTS',
      pdf: ptaMembersPdf,
      fileName: 'PTA Members.pdf'
    },
    {
      sl: 5,
      title: 'LIST OF SEXUAL HARASSMENT COMMITTEE MEMBERS',
      status: 'VIEW DOCUMENTS',
      pdf: shcMembersPdf,
      fileName: 'SHC Members.pdf'
    },
    {
      sl: 6,
      title: 'LIST OF RESOLUTION OF SCHOOL DEVELOPMENT COMMITTEE',
      status: 'VIEW DOCUMENTS',
      pdf: schoolDevelopmentPdf,
      fileName: 'school development.pdf'
    },
    {
      sl: 7,
      title: 'LAST THREE-YEAR RESULT OF THE BOARD EXAMINATION AS PER APPLICABILITY',
      status: 'N.A.',
      pdf: null,
      fileName: null
    }
  ];

  // Section D: Staff (Teaching)
  const sectionD = [
    { sl: 1, label: 'PRINCIPAL', detail: '01 (MRS. SABRI PRAVEEN)' },
    {
      sl: 2,
      label: 'TOTAL NO. OF TEACHERS',
      detail: '15+',
      subRows: [
        { sl: '(i)', label: 'PGT', detail: '01' },
        { sl: '(ii)', label: 'TGT', detail: '06' },
        { sl: '(iii)', label: 'PRT', detail: '09' }
      ]
    },
    { sl: 3, label: 'TEACHERS SECTION RATIO', detail: '1:20' },
    { sl: 4, label: 'DETAILS OF SPECIAL EDUCATOR', detail: '01' },
    { sl: 5, label: 'DETAILS OF COUNSELLOR AND WELLNESS TEACHER', detail: '01' }
  ];

  // Section E: School Infrastructure
  const sectionE = [
    {
      sl: 1,
      label: 'TOTAL CAMPUS LAND / BUILT UP AREA OF THE SCHOOL (IN SQUARE MTR)',
      detail: '2640 SQ. MTR.',
      pdf: builtUpAreaPdf,
      pdfLabel: 'VIEW BUILT UP AREA CERTIFICATE'
    },
    {
      sl: 2,
      label: 'NO. AND SIZE OF THE CLASS ROOMS (IN SQ MTR)',
      detail: '17 ROOMS ',
      pdf: classroomClassesPdf,
      pdfLabel: 'VIEW CLASSROOM DETAILS'
    },
    { sl: 3, label: 'NO. AND SIZE OF LABORATORIES INCLUDING COMPUTER LABS (IN SQ MTR)', detail: '02 LABS (600 SQ. FT EACH)' },
    { sl: 4, label: 'INTERNET FACILITY (Y/N)', detail: 'YES' },
    { sl: 5, label: 'NO. OF GIRLS TOILETS', detail: '06' },
    { sl: 6, label: 'NO. OF BOYS TOILETS', detail: '06' },
   
  ];

  return (
    <PageTransition>
      <SEO
        title="Mandatory Public Disclosure | MPC International Public School Karmaha Dhani"
        description="Official Statutory Mandatory Public Disclosure tables, recognition documents, safety certificates, fee structure, academic calendar, staff roster, and infrastructure details of MPC International Public School."
        keywords="MPC International Public School mandatory disclosure, public disclosure table, cbse public disclosure, school recognition certificate maharajganj"
      />

      <PageHeader
        eyebrow={`MANDATORY PUBLIC DISCLOSURE SESSION ${sessionString}`}
        title="Public Disclosure & Compliance"
        subtitle="Official statutory information, state recognition documents, academic details, and infrastructure disclosures as required under educational guidelines."
      />

      <section className="py-10 md:py-16 bg-white text-gray-900 font-sans">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 space-y-10">

          {/* PAGE MAIN TITLE MATCHING PHOTO */}
          <div className="text-center space-y-2 pb-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-red-600 tracking-tight uppercase font-heading">
              Mandatory Public Disclosure
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium max-w-2xl mx-auto">
              Statutory Disclosure Format as per State Education & Central Guidelines. Click "VIEW DOCUMENTS" to inspect official statutory PDF files in browser.
            </p>
          </div>

          {/* SECTION A: GENERAL INFORMATION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            <h2 className="text-base sm:text-lg font-extrabold text-bsa-primary uppercase tracking-wide text-center sm:text-left">
              A: GENERAL INFORMATION:
            </h2>

            <div className="overflow-x-auto border border-gray-800 rounded-sm shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-800 text-gray-900 uppercase font-extrabold text-[11px] sm:text-xs">
                    <th className="py-2.5 px-3 border-r border-gray-800 text-center w-16">SL NO.</th>
                    <th className="py-2.5 px-4 border-r border-gray-800 w-2/5">INFORMATION</th>
                    <th className="py-2.5 px-4">DETAILS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {sectionA.map((row) => (
                    <tr key={row.sl} className="hover:bg-gray-50 transition-colors">
                      <td className="py-2.5 px-3 border-r border-gray-800 text-center font-bold text-gray-700">
                        {row.sl}
                      </td>
                      <td className="py-2.5 px-4 border-r border-gray-800 font-bold text-gray-800 uppercase">
                        {row.label}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-gray-900 uppercase">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* SECTION B: DOCUMENTS AND INFORMATION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="space-y-3"
          >
            <h2 className="text-base sm:text-lg font-extrabold text-bsa-primary uppercase tracking-wide text-center sm:text-left">
              B: DOCUMENTS AND INFORMATION:
            </h2>

            <div className="overflow-x-auto border border-gray-800 rounded-sm shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-800 text-gray-900 uppercase font-extrabold text-[11px] sm:text-xs">
                    <th className="py-2.5 px-3 border-r border-gray-800 text-center w-16">SL NO.</th>
                    <th className="py-2.5 px-4 border-r border-gray-800">DOCUMENTS/INFORMATION</th>
                    <th className="py-2.5 px-4 text-center w-48 sm:w-64">UPLOAD DOCUMENTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {sectionB.map((row) => (
                    <tr key={row.sl} className="hover:bg-gray-50 transition-colors">
                      <td className="py-2.5 px-3 border-r border-gray-800 text-center font-bold text-gray-700">
                        {row.sl}
                      </td>
                      <td className="py-2.5 px-4 border-r border-gray-800 font-bold text-gray-800 uppercase leading-snug">
                        {row.title}
                      </td>
                      <td className="py-2.5 px-4 text-center font-bold">
                        {row.pdf || row.fileName ? (
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleViewDocument(row.pdf, row.fileName)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-bsa-primary text-white hover:bg-bsa-navy-dark text-[11px] sm:text-xs font-bold tracking-wide transition-all shadow-xs uppercase cursor-pointer"
                              title="Click to open PDF document in browser"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>VIEW DOCUMENTS</span>
                            </button>
                            {row.extraPdf && (
                              <button
                                onClick={() => handleViewDocument(row.extraPdf, 'Water quality .pdf')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-bsa-secondary text-white hover:bg-bsa-secondary/90 text-[10px] sm:text-[11px] font-bold transition-all shadow-xs uppercase cursor-pointer"
                                title="Click to open Water Quality Test PDF"
                              >
                                <FileText className="w-3 h-3" />
                                <span>WATER TEST</span>
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-500 uppercase">{row.status}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* SECTION C: RESULT AND ACADEMICS */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="space-y-3"
          >
            <h2 className="text-base sm:text-lg font-extrabold text-bsa-primary uppercase tracking-wide text-center sm:text-left">
              C: RESULT AND ACADEMICS:
            </h2>

            <div className="overflow-x-auto border border-gray-800 rounded-sm shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-800 text-gray-900 uppercase font-extrabold text-[11px] sm:text-xs">
                    <th className="py-2.5 px-3 border-r border-gray-800 text-center w-16">SL NO.</th>
                    <th className="py-2.5 px-4 border-r border-gray-800">DOCUMENTS/INFORMATION</th>
                    <th className="py-2.5 px-4 text-center w-48 sm:w-56">UPLOAD DOCUMENTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {sectionC.map((row) => (
                    <tr key={row.sl} className="hover:bg-gray-50 transition-colors">
                      <td className="py-2.5 px-3 border-r border-gray-800 text-center font-bold text-gray-700">
                        {row.sl}
                      </td>
                      <td className="py-2.5 px-4 border-r border-gray-800 font-bold text-gray-800 uppercase leading-snug">
                        {row.title}
                      </td>
                      <td className="py-2.5 px-4 text-center font-bold">
                        {row.pdf || row.fileName ? (
                          <button
                            onClick={() => handleViewDocument(row.pdf, row.fileName)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-bsa-primary text-white hover:bg-bsa-navy-dark text-[11px] sm:text-xs font-bold tracking-wide transition-all shadow-xs uppercase cursor-pointer"
                            title="Click to open PDF document in browser"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>VIEW DOCUMENTS</span>
                          </button>
                        ) : (
                          <span className="text-gray-500 uppercase">{row.status}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* SECTION D: STAFF (TEACHING) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="space-y-3"
          >
            <h2 className="text-base sm:text-lg font-extrabold text-bsa-primary uppercase tracking-wide text-center sm:text-left">
              D: STAFF (TEACHING):
            </h2>

            <div className="overflow-x-auto border border-gray-800 rounded-sm shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-800 text-gray-900 uppercase font-extrabold text-[11px] sm:text-xs">
                    <th className="py-2.5 px-3 border-r border-gray-800 text-center w-16">SL NO.</th>
                    <th className="py-2.5 px-4 border-r border-gray-800 w-2/5">INFORMATION</th>
                    <th className="py-2.5 px-4">DETAIL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {sectionD.map((row) => (
                    <React.Fragment key={row.sl}>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-2.5 px-3 border-r border-gray-800 text-center font-bold text-gray-700">
                          {row.sl}
                        </td>
                        <td className="py-2.5 px-4 border-r border-gray-800 font-bold text-gray-800 uppercase">
                          {row.label}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-gray-900 uppercase">
                          {row.detail}
                        </td>
                      </tr>
                      {row.subRows && row.subRows.map((sub) => (
                        <tr key={sub.sl} className="bg-gray-50/60 hover:bg-gray-100/80 transition-colors">
                          <td className="py-2 px-3 border-r border-gray-800 text-center font-bold text-gray-500 text-[11px]">
                            {sub.sl}
                          </td>
                          <td className="py-2 px-4 border-r border-gray-800 font-semibold text-gray-700 uppercase pl-8 text-xs">
                            {sub.label}
                          </td>
                          <td className="py-2 px-4 font-bold text-gray-800 uppercase text-xs">
                            {sub.detail}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* SECTION E: SCHOOL INFRASTRUCTURE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="space-y-3"
          >
            <h2 className="text-base sm:text-lg font-extrabold text-bsa-primary uppercase tracking-wide text-center sm:text-left">
              E: SCHOOL INFRASTRUCTURE:
            </h2>

            <div className="overflow-x-auto border border-gray-800 rounded-sm shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-800 text-gray-900 uppercase font-extrabold text-[11px] sm:text-xs">
                    <th className="py-2.5 px-3 border-r border-gray-800 text-center w-16">SL NO.</th>
                    <th className="py-2.5 px-4 border-r border-gray-800 w-3/5">INFORMATION</th>
                    <th className="py-2.5 px-4">DETAIL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {sectionE.map((row) => (
                    <tr key={row.sl} className="hover:bg-gray-50 transition-colors">
                      <td className="py-2.5 px-3 border-r border-gray-800 text-center font-bold text-gray-700">
                        {row.sl}
                      </td>
                      <td className="py-2.5 px-4 border-r border-gray-800 font-bold text-gray-800 uppercase leading-snug">
                        {row.label}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-gray-900 uppercase">
                        {row.pdf ? (
                          <div className="flex items-center gap-2">
                            <span>{row.detail}</span>
                            <button
                              onClick={() => handleViewDocument(row.pdf)}
                              className="inline-flex items-center gap-1 text-bsa-primary hover:underline font-bold uppercase cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span className="text-[11px]">[{row.pdfLabel || 'VIEW PDF'}]</span>
                            </button>
                          </div>
                        ) : row.url ? (
                          <a
                            href={row.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-bsa-primary hover:underline font-bold uppercase"
                          >
                            <span>{row.detail}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          row.detail
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

        </div>
      </section>
    </PageTransition>
  );
};

export default PublicDisclosurePage;
