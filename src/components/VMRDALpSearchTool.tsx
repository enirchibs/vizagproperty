import { ShieldCheck, ExternalLink, MessageCircle, FileText } from 'lucide-react';
import { openWhatsApp } from '../lib/whatsapp';

// Earlier versions searched a hardcoded list of layouts that had not been checked
// against VMRDA's records. Approval status must come from VMRDA itself, so this
// panel now explains how to verify an LP number and links to the official site.
export function VMRDALpSearchTool() {
  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
      <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-wider mb-2">
        <ShieldCheck className="w-4 h-4" /> Verify before you pay an advance
      </div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-3">How to check a VMRDA layout approval (LP number)</h2>
      <p className="text-gray-600 mb-5 leading-relaxed">
        Every approved layout has a Layout Permit (LP) number issued by VMRDA. Ask the seller for the LP number and the
        approved layout plan, then check them against VMRDA's own records. Don't rely on a brochure, a WhatsApp forward,
        or a third-party website, including this one.
      </p>
      <ol className="space-y-3 mb-6 text-gray-700">
        <li className="flex gap-3"><span className="font-extrabold text-primary-600">1.</span><span>Get the LP number, the survey numbers and a copy of the approved layout plan from the seller.</span></li>
        <li className="flex gap-3"><span className="font-extrabold text-primary-600">2.</span><span>Look up the LP number on the VMRDA website, or visit the VMRDA office in Siripuram and ask for the approval to be confirmed.</span></li>
        <li className="flex gap-3"><span className="font-extrabold text-primary-600">3.</span><span>Check that your plot number is not one of the plots mortgaged to VMRDA. Mortgaged plots can't be registered until VMRDA releases them.</span></li>
        <li className="flex gap-3"><span className="font-extrabold text-primary-600">4.</span><span>Match the survey numbers with the sale deed, the encumbrance certificate and the land records (Meebhoomi) before you register.</span></li>
      </ol>
      <div className="flex flex-wrap gap-3">
        <a
          href="https://vmrda.ap.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
        >
          <ExternalLink className="w-4 h-4" /> Official VMRDA website
        </a>
        <a
          href="/legal-verification"
          className="bg-white border border-gray-300 hover:border-primary-400 text-gray-800 font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
        >
          <FileText className="w-4 h-4" /> Full legal verification checklist
        </a>
        <button
          onClick={() => openWhatsApp('Hi, I need help checking the VMRDA approval of a plot in Vizag.')}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" /> Ask us on WhatsApp
        </button>
      </div>
    </div>
  );
}
