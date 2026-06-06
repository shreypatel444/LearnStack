// This file centralizes all content imports to avoid dynamic import issues in Webpack/Next.js
import { overviewData as javascriptOverview } from './javascript/overview';
import { dataTypesData as javascriptDataTypes } from './javascript/dataTypes';
import { operatorsData as javascriptOperators } from './javascript/operators';
import { mathObjectData as javascriptMathObject } from './javascript/mathObject';
import { stringsData as javascriptStrings } from './javascript/strings';

export const contentRegistry = {
  javascript: {
    overview: javascriptOverview,
    'data-types': javascriptDataTypes,
    operators: javascriptOperators,
    math: javascriptMathObject,
    strings: javascriptStrings,
    }
};

export function getTechnologyContent(techId, section) {
  if (contentRegistry[techId] && contentRegistry[techId][section]) {
    return contentRegistry[techId][section];
  }
  return null;
}
