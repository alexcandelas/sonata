import testUtility from '../../utils/testUtility.js';
import { it } from "vitest";

const config = {
    colors: {
        'primary': '#502a7a',
    },
};

it.each([
    'after',
    'before',
    'backdrop',
    'placeholder',
])('generates pseudo elements (%s)', (pseudoElement) => {
    const source = pseudoElement + ':m-4';
    const expected = `.${pseudoElement}\\:m-4::${pseudoElement} { margin: 1rem; }`;

    return testUtility(source, expected);
});

it.each([
    ['file', 'file-selector-button'],
])('generates pseudo elements with alias (%s)', async (pseudoElement, suffix) => {
    const source = pseudoElement + ':m-4';
    const expected = `.${pseudoElement}\\:m-4::${suffix} { margin: 1rem; }`;

    return testUtility(source, expected);
});

it.each([
    ['primary', 'var(--color-primary)'],
    ['primary/20', 'color-mix(in oklab, var(--color-primary) 20%, transparent)'],
    ['current', 'currentColor'],
])('generates color class for marker pseudo element', (selector, result) => {
    const source = 'marker:' + selector;
    const escapedSelector = selector.replace('/', '\\/');
    const expected = `
        :where(.marker\\:${escapedSelector}) ::marker,
        .marker\\:${escapedSelector}::marker { 
            color: ${result}
        }`;

    return testUtility(source, expected, config);
});
