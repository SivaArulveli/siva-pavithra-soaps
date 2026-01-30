import React from 'react';
import { Settings, Beaker } from 'lucide-react';

const InputSection = ({ config, setConfig }) => {
  const handleChange = (field, value) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-4 text-slate-800">
        <Settings size={20} className="text-teal-600" />
        <h3 className="text-lg font-semibold">Batch Settings</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Batch Size */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Target Batch Size (KG)</label>
          <div className="relative">
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={config.batchSizeKg}
              onChange={(e) => handleChange('batchSizeKg', parseFloat(e.target.value))}
              className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all font-mono"
            />
            <span className="absolute right-3 top-2 text-slate-400 text-sm">KG</span>
          </div>
        </div>

        {/* Lye Type */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Lye Type</label>
          <div className="relative">
            <select
              value={config.lyeType}
              onChange={(e) => handleChange('lyeType', e.target.value)}
              className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none appearance-none bg-white"
            >
              <option value="NaOH">NaOH (Solid Soap)</option>
              <option value="KOH">KOH (Liquid Soap)</option>
            </select>
            <div className="absolute right-3 top-2.5 pointer-events-none">
              <Beaker size={16} className="text-slate-400" />
            </div>
          </div>
        </div>

        {/* Superfat */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Superfat / Safety (%)</label>
          <div className="relative">
            <input
              type="number"
              min="0"
              max="20"
              value={config.superfat}
              onChange={(e) => handleChange('superfat', parseFloat(e.target.value))}
              className="w-full pl-3 pr-8 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all font-mono"
            />
            <span className="absolute right-3 top-2 text-slate-400 text-sm">%</span>
          </div>
        </div>

        {/* Water Ratio */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Water : Lye Ratio</label>
          <div className="relative">
            <input
              type="number"
              min="1.0"
              step="0.1"
              value={config.waterRatio}
              onChange={(e) => handleChange('waterRatio', parseFloat(e.target.value))}
              className="w-full pl-3 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all font-mono"
            />
          </div>
          <p className="text-xs text-slate-400 mt-1">Standard: 2.0 - 3.0</p>
        </div>

      </div>
    </div>
  );
};

export default InputSection;
