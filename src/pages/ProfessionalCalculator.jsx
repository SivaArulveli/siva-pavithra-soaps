import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator } from 'lucide-react';
import InputSection from '../components/Professional/InputSection';
import OilTable from '../components/Professional/OilTable';
import FormulationResults from '../components/Professional/FormulationResults';
import { calculateRecipe } from '../utils/soapFormulas';

const ProfessionalCalculator = () => {
  // Config State
  const [config, setConfig] = useState({
    batchSizeKg: 1.0,
    lyeType: 'NaOH',
    superfat: 5,
    waterRatio: 2.2
  });

  // Oils State
  const [oils, setOils] = useState([
    { id: 'olive', percentage: 40 },
    { id: 'coconut', percentage: 30 },
    { id: 'palm', percentage: 30 }
  ]);

  // Results State
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleCalculate = () => {
    // 1. Validate Totals
    const totalPercent = oils.reduce((sum, o) => sum + (o.percentage || 0), 0);
    if (Math.abs(totalPercent - 100) > 0.1) {
      setError(`Total oil percentage is ${totalPercent}%. It must be exactly 100%.`);
      return;
    }
    setError(null);

    // 2. Run Calculation
    const result = calculateRecipe({
      batchSizeKg: config.batchSizeKg,
      lyeType: config.lyeType,
      superfat: config.superfat,
      waterRatio: config.waterRatio,
      oils: oils
    });

    setResults(result);
  };

  // Auto-calculate on mount for demo, but optional
  useEffect(() => {
     handleCalculate();
     // eslint-disable-next-line
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-slate-500 hover:text-slate-800 transition-colors p-2 hover:bg-slate-100 rounded-lg">
              <ArrowLeft size={20} />
            </Link>
            <div className="flex items-center gap-2">
                <div className="bg-teal-600 text-white p-1.5 rounded-lg shadow-sm">
                    <Calculator size={18} />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-slate-800">
                SivaSoap <span className="text-teal-600">Professional Lab</span>
                </h1>
            </div>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            Professional V2.0
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Inputs */}
            <div className="lg:col-span-5">
                <InputSection config={config} setConfig={setConfig} />
                <OilTable oils={oils} setOils={setOils} />
                
                {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 mb-6 text-sm font-medium">
                        {error}
                    </div>
                )}

                <button
                    onClick={handleCalculate}
                    className="w-full py-4 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold rounded-xl shadow-md transition-all transform active:scale-95 text-lg"
                >
                    Calculate Formulation
                </button>
            </div>

            {/* Right Column: Results */}
            <div className="lg:col-span-7">
                {results ? (
                    <FormulationResults result={results} />
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 p-12 min-h-[400px]">
                        <Calculator size={48} className="mb-4 opacity-20" />
                        <p>Enter your oils and settings to generate a recipe.</p>
                    </div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};

export default ProfessionalCalculator;
