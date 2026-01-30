import React from 'react';

const SafetyGuidelines = () => {
  return (
    <div className="bg-red-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold text-red-800 mb-4">Safety Guidelines</h3>
      <ul className="space-y-2 text-red-700">
        <li>• Always wear protective gear (gloves and eyewear)</li>
        <li>• Add lye to water, never water to lye</li>
        <li>• Keep vinegar nearby for neutralizing lye spills</li>
        <li>• Work in a well-ventilated area</li>
        <li>• Allow soap to cure for 48 hours before handling</li>
      </ul>
    </div>
  );
};

export default SafetyGuidelines;