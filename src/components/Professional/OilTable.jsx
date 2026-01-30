import React from 'react';
import { Trash2, PlusCircle, Droplet } from 'lucide-react';
import { OILS_DATA } from '../../utils/soapFormulas';

const OilTable = ({ oils, setOils }) => {
  const totalPercentage = oils.reduce((sum, oil) => sum + (oil.percentage || 0), 0);
  const remainingPercentage = 100 - totalPercentage;
  const isInvalid = Math.abs(totalPercentage - 100) > 0.1;

  const addOil = () => {
    setOils([...oils, { id: 'olive', percentage: remainingPercentage > 0 ? remainingPercentage : 0 }]);
  };

  const removeOil = (index) => {
    const newOils = oils.filter((_, i) => i !== index);
    setOils(newOils);
  };

  const updateOil = (index, field, value) => {
    const newOils = [...oils];
    newOils[index] = { ...newOils[index], [field]: value };
    setOils(newOils);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-slate-800">
          <Droplet size={20} className="text-teal-600" />
          <h3 className="text-lg font-semibold">Oils Formulation</h3>
        </div>
        <div className={`text-sm font-medium px-3 py-1 rounded-full ${isInvalid ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
          Total: {totalPercentage.toFixed(1)}%
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
              <th className="pb-3 pl-2">Oil Type</th>
              <th className="pb-3 w-32">Percentage %</th>
              <th className="pb-3 w-32 text-right">Estimate (g)</th>
              <th className="pb-3 w-16"></th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-700">
            {oils.map((oil, index) => (
              <tr key={index} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                <td className="py-2 pl-2">
                  <select
                    value={oil.id}
                    onChange={(e) => updateOil(index, 'id', e.target.value)}
                    className="w-full bg-transparent border-none focus:ring-0 cursor-pointer font-medium text-slate-800 outline-none"
                  >
                    {Object.entries(OILS_DATA).map(([key, data]) => (
                      <option key={key} value={key}>{data.name}</option>
                    ))}
                  </select>
                </td>
                <td className="py-2">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={oil.percentage}
                    onChange={(e) => updateOil(index, 'percentage', parseFloat(e.target.value))}
                    className="w-full bg-slate-100 border-none rounded py-1 px-2 text-center font-mono focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </td>
                <td className="py-2 text-right text-slate-400 font-mono">
                   {/* Estimation shown after full calc, or we could pass partial prop. Placeholder for now. */}
                   -
                </td>
                <td className="py-2 text-right pr-2">
                  <button 
                    onClick={() => removeOil(index)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={addOil}
        className="mt-4 flex items-center justify-center w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-teal-500 hover:text-teal-600 transition-all font-medium"
      >
        <PlusCircle size={18} className="mr-2" />
        Add Oil
      </button>

      {remainingPercentage > 0 && (
         <p className="text-xs text-amber-600 mt-2 text-center">
            You need {remainingPercentage.toFixed(1)}% more to complete the formula.
         </p>
      )}
    </div>
  );
};

export default OilTable;
