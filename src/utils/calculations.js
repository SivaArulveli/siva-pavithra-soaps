import SAP_VALUES from '../constants/sapValues';

export const calculateLye = (oilWeight, sapValue) => {
  return oilWeight * sapValue;
};

export const calculateWater = (totalOilWeight) => {
  return (6 / 16) * totalOilWeight;
};

export const calculateTotalLye = (oils) => {
  return Object.entries(oils).reduce((total, [oil, weight]) => {
    return total + calculateLye(weight, SAP_VALUES[oil]);
  }, 0);
};