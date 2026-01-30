import React from 'react';

const ResultsCard = ({ lye = 0, water = 0 }) => {
  const safeLye = isNaN(lye) ? 0 : lye;
  const safeWater = isNaN(water) ? 0 : water;
  return (
    <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Calculation Results</h3>
      <div className="space-y-2">
        <p className="text-gray-700">
          <span className="font-medium">Lye (NaOH):</span> {safeLye.toFixed(2)}g
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Water:</span> {safeWater.toFixed(2)}g
        </p>
      </div>
      <div className="mt-4 p-3 bg-yellow-50 rounded-md">
        <p className="text-sm text-yellow-800">
          ⚠️ Always add lye to water, never the reverse!
        </p>
      </div>
    </div>
  );
};

export default ResultsCard;