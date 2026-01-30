import React from 'react';
import SAP_VALUES from '../../constants/sapValues';

const OilInputs = ({ oils, onChange }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.entries(SAP_VALUES).map(([oil, _]) => (
        <div key={oil} className="p-4 bg-white rounded-lg shadow">
          <label className="block text-sm font-medium text-gray-700">
            {oil.charAt(0).toUpperCase() + oil.slice(1)} Oil (g)
          </label>
          <input
            type="number"
            value={oils[oil] || ''}
            onChange={(e) => onChange(oil, e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
          />
        </div>
      ))}
    </div>
  );
};

export default OilInputs;