import { symbols } from 'unocss';

export const countField = [
    ['count-field', [
        {
            'align-items': 'center',
            'display': 'grid',
            'grid-template-columns': '1fr auto 1fr',
            'isolation': 'isolate',
            'max-width': '9.5em',
        },
        /**
         * Spacing between count field, label and help text.
         */
        {
            [symbols.selector]: selector => `:where(label, .help-text) + ${selector}`,
            'margin-top': '0.375rem',
        },
        {
            [symbols.selector]: selector => `${selector}:where(:has(+ .form-invalid, + .form-valid, + .help-text))`,
            'margin-bottom': '0.375rem',
        },
    ]],
    ['count-field__input', {
        'grid-area': '1 / 1 / 1 / 4',
        'padding-inline': '3em',
        'text-align': 'center',
    }],
    ['count-field__btn', [
        {
            '--border-radius': 'calc(var(--radius-md) - 1px)',
            'align-items': 'center',
            'background-color': 'var(--color-gray-10, colorFallback("gray-10"))',
            'border-color': 'var(--color-gray-25, colorFallback("gray-25"))',
            'color': 'var(--color-gray-70, colorFallback("gray-70"))',
            'display': 'flex',
            'grid-row': 1,
            'height': 'calc(100% - 2px)',
            'justify-content': 'center',
            'line-height': 1,
            'padding': 0,
            'transition': 'background-color 150ms ease-out',
            'width': '2.75em',
            'z-index': 1,
        },
        {
            [symbols.selector]: selector => `${selector}:hover:where(:not(:disabled))`,
            'background-color': 'var(--color-gray-15, colorFallback("gray-15"))',
        },
        {
            [symbols.selector]: selector => `${selector}:first-child`,
            'border-right-width': '1px',
            'border-radius': 'var(--border-radius) 0 0 var(--border-radius)',
            'grid-column-start': 1,
            'justify-self': 'start',
            'margin-inline-start': '1px',
        },
        {
            [symbols.selector]: selector => `${selector}:last-child`,
            'border-left-width': '1px',
            'border-radius': '0 var(--border-radius) var(--border-radius) 0',
            'grid-column-start': 3,
            'justify-self': 'end',
            'margin-inline-end': '1px',
        },
        {
            [symbols.selector]: selector => `${selector}:where(:disabled)`,
            'background-color': 'var(--color-gray-5, colorFallback("gray-5"))',
            'opacity': 1,
        },
        {
            [symbols.selector]: selector => `${selector}:where(:disabled) > *`,
            'opacity': '0.6',
        },
    ]],
];
