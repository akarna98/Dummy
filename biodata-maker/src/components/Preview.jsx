import { useRef, useState } from 'react';
import Template1 from './Templates/Template1';
import Template2 from './Templates/Template2';
import Template3 from './Templates/Template3';
import TemplatePrestige from './Templates/TemplatePrestige';
import TemplateRoyal from './Templates/TemplateRoyal';
import { generatePDF } from '../utils/pdfGenerator';

const Preview = ({ formData, selectedTemplate, onPrev }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef(null);

  const templates = {
    royal: TemplateRoyal,
    prestige: TemplatePrestige,
    template1: Template1,
    template2: Template2,
    template3: Template3
  };

  const SelectedTemplate = templates[selectedTemplate];

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      await generatePDF(previewRef.current, formData.personal.name || 'biodata');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="no-print">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Preview Your Biodata</h2>
        <p className="text-gray-600">Review your information and download as PDF</p>
      </div>

      {/* Preview Area */}
      <div ref={previewRef} className="bg-gray-100 p-6 rounded-lg">
        <SelectedTemplate formData={formData} />
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 no-print">
        <button
          onClick={onPrev}
          className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          ← Back to Edit
        </button>
        
        <div className="flex gap-4">
          <button
            onClick={handlePrint}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print
          </button>
          
          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 no-print">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Tips:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Click "Download PDF" to save your biodata as a PDF file</li>
          <li>• Use "Print" to print directly or save as PDF through your browser</li>
          <li>• You can go back to edit any information before downloading</li>
          <li>• Share the PDF via WhatsApp, email, or matrimonial websites</li>
        </ul>
      </div>
    </div>
  );
};

export default Preview;
