import React, { useRef, useState } from 'react';
import { AlertTriangle, Download, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const FormulationResults = ({ result }) => {
  const componentRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);
  const [extraNotes, setExtraNotes] = useState({
    essentialOils: '',
    observations: '',
    feedback: ''
  });

  if (!result || !result.totals) return null;

  const { oils, totals, inputs, additives, properties } = result;

  const handleExportPDF = async () => {
    if (!componentRef.current) return;
    setIsExporting(true);

    try {
      const element = componentRef.current;
      const canvas = await html2canvas(element, {
        scale: 2, // Higher resolution
        backgroundColor: '#ffffff',
        useCORS: true,
      });

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`SoapFormula_${inputs.batchSizeKg}kg_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (err) {
      console.error("PDF Export failed", err);
      alert("Failed to export PDF. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden animate-fade-in-up">
      
      {/* Safety Header */}
      <div className="bg-amber-50 border-b border-amber-100 p-4 flex items-start gap-3">
        <AlertTriangle className="text-amber-600 shrink-0" size={24} />
        <div>
          <h3 className="text-amber-800 font-bold">Safety First</h3>
          <p className="text-sm text-amber-700">
            ALWAYS add Lye to Water. Never add Water to Lye (Volcano effect!). 
            Wear goggles and gloves.
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8" ref={componentRef}>
        <div className="flex justify-between items-end mb-6 border-b border-slate-100 pb-4">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Formulation Sheet</h2>
                <p className="text-slate-500 text-sm mt-1">
                    Batch: {inputs.batchSizeKg}kg | Superfat: {inputs.superfat}% | Ratio: {inputs.waterRatio}:1
                </p>
            </div>
            {/* Button hidden in capture if desired, but here we might want it outside ref or hidden via CSS class during capture if needed. 
                Html2canvas captures what is visible. We'll keep it outside the ref if possible, or hide it.
                Actually, simpler to move the button *outside* the capture area (ref).
            */}
        </div>

        {/* Liquid Phase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Total Water</p>
                <p className="text-3xl font-mono font-bold text-blue-900">{totals.water.toFixed(1)}g</p>
            </div>
            <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
                <p className="text-xs font-bold text-pink-600 uppercase tracking-wider mb-1">
                    {inputs.lyeType} Required
                </p>
                <p className="text-3xl font-mono font-bold text-pink-900">{totals.lye.toFixed(1)}g</p>
            </div>
             <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Total Batch Weight</p>
                <p className="text-2xl font-mono font-bold text-slate-800">{totals.batchWeight.toFixed(1)}g</p>
                <p className="text-xs text-slate-400 mt-1">Est. Cured: {totals.curedWeight.toFixed(0)}g</p>
            </div>
        </div>

        {/* Oils Table */}
        <h3 className="text-lg font-bold text-slate-800 mb-3">Oils & Fats</h3>
        <table className="w-full text-left mb-8">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                    <th className="py-2 px-3 rounded-l-lg">Ingredient</th>
                    <th className="py-2 px-3 text-right">Percent</th>
                    <th className="py-2 px-3 text-right rounded-r-lg">Weight</th>
                </tr>
            </thead>
            <tbody className="text-slate-700 text-sm divide-y divide-slate-50">
                {oils.map((oil, i) => (
                    <tr key={i}>
                        <td className="py-2 px-3 font-medium">{oil.name}</td>
                        <td className="py-2 px-3 text-right text-slate-500">{oil.percentage}%</td>
                        <td className="py-2 px-3 text-right font-mono font-semibold">{oil.weight.toFixed(1)}g</td>
                    </tr>
                ))}
                {/* Total Row */}
                <tr className="bg-slate-50 font-bold text-slate-900">
                     <td className="py-2 px-3 rounded-l-lg">Total Oils</td>
                     <td className="py-2 px-3 text-right">100%</td>
                     <td className="py-2 px-3 text-right font-mono rounded-r-lg">{totals.oilWeight.toFixed(1)}g</td>
                </tr>
            </tbody>
        </table>

        {/* Additives */}
        <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-3">Recommended Additives</h3>
             <ul className="space-y-2">
                {additives.map((add, i) => (
                    <li key={i} className="flex justify-between items-center text-sm p-2 bg-slate-50 rounded border border-slate-100">
                        <span className="font-medium text-slate-700">{add.name} <span className="text-xs text-slate-400 font-normal">({add.note})</span></span>
                        <span className="font-mono font-bold text-slate-600">{add.amount.toFixed(1)}{add.unit}</span>
                    </li>
                ))}
             </ul>
        </div>

        {/* Essential Oils & Notes Section (New) */}
        <div className="mb-8 grid grid-cols-1 gap-6 print:grid-cols-1">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Essential Oils / Fragrance</h3>
                <textarea 
                    className="w-full bg-white border border-slate-300 rounded p-2 text-sm text-slate-800 min-h-[80px] focus:ring-2 focus:ring-teal-500 focus:border-transparent" 
                    placeholder="Enter essential oil blend details here..."
                    value={extraNotes.essentialOils}
                    onChange={(e) => setExtraNotes(prev => ({ ...prev, essentialOils: e.target.value }))}
                />
            </div>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Observations (Trace, Temp, etc.)</h3>
                <textarea 
                    className="w-full bg-white border border-slate-300 rounded p-2 text-sm text-slate-800 min-h-[80px] focus:ring-2 focus:ring-teal-500 focus:border-transparent" 
                    placeholder="Notes on batter consistency, temperature, or acceleration..."
                    value={extraNotes.observations}
                    onChange={(e) => setExtraNotes(prev => ({ ...prev, observations: e.target.value }))}
                />
            </div>
             
             <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Feedback / Curing Notes</h3>
                 <textarea 
                    className="w-full bg-white border border-slate-300 rounded p-2 text-sm text-slate-800 min-h-[80px] focus:ring-2 focus:ring-teal-500 focus:border-transparent" 
                    placeholder="Post-cure outcome, hardness, lather quality..."
                    value={extraNotes.feedback}
                    onChange={(e) => setExtraNotes(prev => ({ ...prev, feedback: e.target.value }))}
                />
            </div>
        </div>

        {/* Quality Bar */}
        <div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Quality Prediction</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-center">
                 {Object.entries(properties).map(([key, val]) => (
                     <div key={key} className="p-2 bg-slate-50 rounded border border-slate-100">
                         <div className="text-xs uppercase text-slate-400 font-semibold mb-1">{key}</div>
                         <div className={clsx(
                             "text-lg font-bold font-mono",
                             val > 40 && val < 60 ? "text-green-600" : "text-slate-700"
                         )}>
                             {val.toFixed(0)}
                         </div>
                     </div>
                 ))}
            </div>
        </div>
      </div>
      
      {/* Footer / Export Action (Outside REF) */}
      <div className="bg-slate-50 px-8 py-4 border-t border-slate-200 flex justify-end">
        <button 
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex items-center bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isExporting ? (
                <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Generating PDF...
                </>
            ) : (
                <>
                    <Download size={16} className="mr-2" />
                    Download PDF Formulation
                </>
            )}
        </button>
      </div>
    </div>
  );
};

export default FormulationResults;
