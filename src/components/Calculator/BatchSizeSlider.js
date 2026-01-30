import React from 'react';

const BatchSizeSlider = ({ value, onChange }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700">Batch Size</label>
      <input
        type="range"
        min="100"
        max="5000"
        value={value}
        onChange={onChange}
        className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
      />
      <div className="text-sm text-gray-600">{value}g</div>
    </div>
  );
};

export default BatchSizeSlider;