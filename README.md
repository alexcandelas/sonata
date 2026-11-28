# Sonata

Sonata is a CSS framework and UI toolkit that provides on-demand styles to help you quickly start any web project.

Features:
- All the included classes are generated on-demand based on your project's content.
- Native CSS layers structure.
- Easy-to-use grid system for flexible layouts.
- Default color palette with a wide range of shades.
- Customizable design tokens for colors, fonts, spacing and more.
- A large set of utility classes.
- Optional essential components, like buttons, form elements and alerts.
- No need to learn a framework. If you know CSS, you can use Sonata.

Sonata is a CSS framework. No JavaScript is included for components.


## Requirements

[Vite](https://vite.dev) is required to compile Sonata's CSS.


## Getting started

#### 1. Install Sonata
```bash
npm install sonatacss@0.4.0-beta.7

# or
pnpm add sonatacss@0.4.0-beta.7
```

#### 2. Register Sonata plugin
Add `sonatacss` to Vite plugins.
```js
import { defineConfig } from 'vite';
import sonatacss from 'sonatacss';

export default defineConfig({
    plugins: [
        sonatacss(),
    ],
});
```

#### 3. Create a CSS entry file
The file can be placed in any path in your project and will be the entry point for Vite. Common paths include `src/css/app.css` or `resources/css/app.css`.
```css
@layer base, abstractions, components, utilities;

@import "sonatacss";

/* Your project imports here */
/* @import "my-component.css" layer(components); */
```
This file should be imported from JavaScript or registered directly as an input in your Vite configuration. Either way will work.

#### 4. Add a configuration file
Create a `sonata.config.js` file in the root of your project with the specifications and design tokens.

Usually, you'll want to specify the content (files that are scanned for utility classes) and design tokens, like colors and fonts.
```js
// Example:
export default {
    content: [
        'templates/**/*.html',
        'src/js/**/*.js',
    ],
    tokens: {
        colors: {
            primary: '#502a7a',
        },
        fontFamily: {
            base: "Inter",
            headings: "Libre Baskerville",
        },
        // ....
    } 
}
```

#### 5. Build
Compile your styles with Vite as usual.
```bash
# for development
npm run dev
# for production
npm run build
```


## Browser support
Sonata supports the latest stable versions of all major browsers (Chrome, Edge, Firefox, Opera, Safari) and the latest Firefox <abbr title="Extended Support Release">ESR</abbr> version.


## Acknowledgments

Sonata is built with [Lightning CSS](https://lightningcss.dev) and powered by [UnoCSS](https://unocss.dev) for dynamic class generation.

It takes inspiration from:
- [UnoCSS](https://unocss.dev)
- [TailwindCSS](https://tailwindcss.com/)
- [Bootstrap](https://getbootstrap.com/)


## License

Released under the [MIT License](https://github.com/alexcandelas/sonata/blob/master/LICENSE).
