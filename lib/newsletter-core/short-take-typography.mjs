// Short Take sizes are source values, never arbitrary CSS. The schema generator
// and the registry hydrator both use these constraints, including JSON builds.
export const shortTakeDimensions = {
  headlineFontSize: ['Headline font size', '26px'],
  headlineLineHeight: ['Headline line height', '32px'],
  bodyFontSize: ['Body font size', '16px'],
  bodyLineHeight: ['Body line height', '20px'],
};
export const pixelLength = /^[1-9][0-9]*px$/;

// Leave omitted properties absent so each template keeps its responsive defaults.
export function shortTakeTypography(item, location) {
  const overrides = {};
  for (const key of Object.keys(shortTakeDimensions)) {
    if (!Object.hasOwn(item, key)) continue;
    const value = item[key];
    if (typeof value !== 'string' || !pixelLength.test(value)) {
      throw new Error(`${location}.${key} must be a positive whole-pixel length such as 16px`);
    }
    overrides[key] = value;
  }
  return overrides;
}
