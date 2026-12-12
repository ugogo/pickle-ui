import { describe, expect, it } from 'vitest';

import {
  fieldControlFrameClassName,
  fieldFrameClassName,
  fieldGroupFrameClassName,
} from './field-styles';

const ALL_STATES = 'has-[:disabled,:focus-visible,[aria-invalid]]';

function classes(className: unknown[]) {
  return className.flat().join(' ').split(' ');
}

/** The wrapping frame's classes, each rewritten the way another frame finds its control. */
function translate(rewrite: (name: string) => string[]) {
  return new Set(classes(fieldFrameClassName).flatMap(rewrite));
}

describe('field frames', () => {
  it('draws the group frame like the wrapping frame, reading only inputs', () => {
    const expected = translate((name) => [
      name
        .replace(ALL_STATES, 'has-[input:disabled,input:focus-visible,input[aria-invalid]]')
        .replace(/has-focus-visible/g, 'has-[input:focus-visible]')
        .replace(/has-aria-invalid/g, 'has-[input[aria-invalid]]')
        .replace(/has-disabled/g, 'has-[input:disabled]'),
    ]);

    expect(new Set(classes(fieldGroupFrameClassName))).toEqual(expected);
  });

  it('draws the control frame like the wrapping frame, reading itself', () => {
    const expected = translate((name) =>
      name === `${ALL_STATES}:shadow-none`
        ? ['data-disabled:shadow-none', 'focus-visible:shadow-none', 'aria-invalid:shadow-none']
        : [
            name
              .replace(/has-focus-visible/g, 'focus-visible')
              .replace(/has-aria-invalid/g, 'aria-invalid')
              .replace(/has-disabled/g, 'data-disabled'),
          ],
    );

    // The control holds the focus itself, so it also drops the browser's outline.
    expected.add('outline-none');

    expect(new Set(classes(fieldControlFrameClassName))).toEqual(expected);
  });
});
