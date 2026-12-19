const supportedPseudoElements = Object.fromEntries([
    'after',
    'before',
    'backdrop',
    'placeholder',
    ['file', 'file-selector-button'],
].map(s => Array.isArray(s) ? s : [s, s]));

const regexPattern = Object.keys(supportedPseudoElements).join('|');
const pseudoElementsRegex = new RegExp(`^(${regexPattern}):.+$`);

export function pseudoElements() {
    return {
        name: 'pseudoElements',
        match(input) {
            const match = input.match(pseudoElementsRegex);

            if (! match) return input;

            return {
                matcher: input.slice(match[1].length + 1),
                handle: (input, next) => {
                    return next({
                        ...input,
                        pseudo: `${input.pseudo}::${supportedPseudoElements[match[1]]}`,
                    })
                },
            };
        }
    };
}

export function marker() {
    return {
        name: 'marker',
        match(matcher) {
            const regex = new RegExp(`^(marker:).+$`);
            const match = matcher.match(regex);

            if (! match) return matcher;

            return {
                matcher: 'c-' + matcher.slice(match[1].length),
                selector: s => [`:where(${s}) ::marker`, `${s}::marker`],
            };
        }
    };
}
