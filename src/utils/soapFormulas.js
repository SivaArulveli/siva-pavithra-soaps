// SAP Values (Standard sources)
// NaOH is roughly KOH * 0.713, but precise values are preferred.
// Values are mg KOH / g oil. Standard lye calc uses NaOH factor (SAP / 1402.50) or fixed tables.
// Here we use the standard NaOH factor:
// NaOH SAP = KOH SAP / 1.403 (approx)
// We will store just the common NaOH multipliers for simplicity as requested,
// but for a truly pro tool, we store KOH values and convert.
// However, to stick to the prompt's provided logic and simplicity:
// Prompt provided: "Olive oil: 0.134" (This is NaOH SAP).

export const OILS_DATA = {
  olive: { name: "Olive Oil", sap: 0.134, sapKoh: 0.190, iodine: 85, ins: 147 },
  coconut: { name: "Coconut Oil", sap: 0.183, sapKoh: 0.257, iodine: 10, ins: 258 },
  palm: { name: "Palm Oil", sap: 0.141, sapKoh: 0.199, iodine: 53, ins: 145 },
  sunflower: { name: "Sunflower Oil", sap: 0.135, sapKoh: 0.189, iodine: 133, ins: 63 },
  almond: { name: "Sweet Almond Oil", sap: 0.136, sapKoh: 0.195, iodine: 99, ins: 97 },
  castor: { name: "Castor Oil", sap: 0.128, sapKoh: 0.180, iodine: 86, ins: 95 },
  shea: { name: "Shea Butter", sap: 0.128, sapKoh: 0.179, iodine: 59, ins: 116 },
  cocoa: { name: "Cocoa Butter", sap: 0.137, sapKoh: 0.193, iodine: 37, ins: 157 },
  avocado: { name: "Avocado Oil", sap: 0.133, sapKoh: 0.187, iodine: 86, ins: 99 },
  lard: { name: "Lard (Pig Tallow)", sap: 0.138, sapKoh: 0.198, iodine: 65, ins: 139 },
};

// Quality estimates (Heuristic scores 0-100 based on fatty acid profiles - simplified for this iteration)
export const OIL_QUALITIES = {
  coconut: { hard: 90, cleanse: 90, cond: 10, bubbly: 90, creamy: 20 },
  olive: { hard: 10, cleanse: 0, cond: 90, bubbly: 0, creamy: 80 },
  palm: { hard: 70, cleanse: 5, cond: 50, bubbly: 30, creamy: 80 },
  castor: { hard: 0, cleanse: 0, cond: 95, bubbly: 95, creamy: 90 }, // Unique booster
  almond: { hard: 20, cleanse: 0, cond: 80, bubbly: 10, creamy: 50 },
  sunflower: { hard: 10, cleanse: 0, cond: 85, bubbly: 10, creamy: 40 },
  shea: { hard: 60, cleanse: 0, cond: 80, bubbly: 10, creamy: 80 },
  cocoa: { hard: 80, cleanse: 0, cond: 80, bubbly: 10, creamy: 80 },
};

/**
 * Calculates the complete soap recipe.
 * 
 * @param {Object} params
 * @param {number} params.batchSize - Total batch weight in GRAMS (internally) or KG conversion handled outside.
 * @param {string} params.batchMode - 'oil_weight' (fixed oil amount) or 'total_batch' (fits inside mold).
 *                                    For this app, prompt implies "Target soap batch size".
 *                                    We'll assume user input KG is the TOTAL yield desired, or TOTAL OILS.
 *                                    Standard practice: Users usually specify Total Oil Weight.
 *                                    Let's interpret "Batch size" as Total Oil Weight for simplicity unless specified.
 *                                    Prompt says: "Batch size (KG)" -> "Oil weights, Lye, Water, ... Total batch weight".
 *                                    Construction: Let's assume Input is Total Oil Weight for easier calculation, 
 *                                    OR we solve backwards. Let's start with Input = Total Oil Weight (KG).
 * @param {Array} params.oils - Array of { id: 'olive', percent: 50 }
 * @param {number} params.superfat - Percentage (e.g. 5)
 * @param {string} params.lyeType - 'NaOH' or 'KOH'
 * @param {number} params.waterRatio - Water : Lye ratio (default 2.2)
 */
export function calculateRecipe({
  batchSizeKg = 1,
  oils = [], // [{ id: 'olive', percentage: 50 }]
  superfat = 5,
  lyeType = 'NaOH',
  waterRatio = 2.2
}) {
  const totalOilWeightGrams = batchSizeKg * 1000;
  
  let totalLye = 0;
  let totalWater = 0;
  let formulation = [];
  let properties = { hard: 0, cleanse: 0, cond: 0, bubbly: 0, creamy: 0 };
  let totalPercent = 0;

  // 1. Calculate Oil Weights
  oils.forEach(oilEntry => {
    const oilData = OILS_DATA[oilEntry.id];
    if (!oilData) return;

    const weight = (totalOilWeightGrams * oilEntry.percentage) / 100;
    totalPercent += oilEntry.percentage;
    
    // 2. Calculate Lye for this oil
    // Lye = oil_weight * SAP
    // NaOH SAP is used for NaOH.
    // If KOH, we use sapKoh.
    const sap = lyeType === 'NaOH' ? oilData.sap : oilData.sapKoh;
    const lyeRequired = weight * sap;

    formulation.push({
      ...oilData,
      id: oilEntry.id,
      percentage: oilEntry.percentage,
      weight: weight,
      lyeRaw: lyeRequired
    });

    totalLye += lyeRequired;

    // Accumulate qualities
    if (OIL_QUALITIES[oilEntry.id]) {
      const q = OIL_QUALITIES[oilEntry.id];
      Object.keys(q).forEach(key => {
        properties[key] += (q[key] * (oilEntry.percentage / 100)); // Weighted average
      });
    }
  });

  // 3. Apply Superfat (Discount)
  // Real Lye = Total Theoretical Lye * (1 - superfat/100)
  const lyeDiscounted = totalLye * (1 - (superfat / 100));

  // 4. Calculate Water
  // Water = Lye * Ratio
  totalWater = lyeDiscounted * waterRatio;

  // 5. Additives (Standard suggestions)
  const additives = [
    { name: "Sodium Lactate (Hardener)", amount: totalOilWeightGrams * 0.01, unit: 'g', note: "1% of oils" },
    { name: "Sugar (Bubbles)", amount: totalOilWeightGrams * 0.01, unit: 'g', note: "1% of oils" },
  ];

  // 6. Totals
  const totalBatchWeight = totalOilWeightGrams + lyeDiscounted + totalWater;
  const curedWeight = totalBatchWeight * 0.88; // Approx 12% water loss during cure

  return {
    inputs: { batchSizeKg, superfat, lyeType, waterRatio },
    oils: formulation,
    totals: {
      oilWeight: totalOilWeightGrams,
      lye: lyeDiscounted,
      water: totalWater,
      batchWeight: totalBatchWeight,
      curedWeight: curedWeight
    },
    properties, // Quality scores
    additives,
    warnings: totalPercent !== 100 ? ["Total oil percentage must be 100%"] : []
  };
}
