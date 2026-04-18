import type { BooleanSupportOption } from 'prettier';
import { CATEGORY_PUG } from './constants';

/** Pug collapse sequential unbuffered code (`-`) lines into a single blockcode. */
export const PUG_COLLAPSE_UNBUFFERED_CODE: BooleanSupportOption = {
  category: CATEGORY_PUG,
  type: 'boolean',
  default: false,
  description:
    'Collapse sequential unbuffered code (`-`) lines into a single pug blockcode so the combined JS is formatted by Prettier as one unit.',
};
