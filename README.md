<p align="center">
  <a href="https://getbootstrap.com/">
    <img src="https://getbootstrap.com/docs/6.0/assets/brand/bootstrap-logo-shadow.png" alt="Bootstrap logo" width="200" height="165">
  </a>
</p>

<h3 align="center">Bootstrap Examples</h3>

<p align="center">
  Functional examples for building with Bootstrap using popular tools and frameworks.
  <br>
  <a href="https://getbootstrap.com/docs/6.0/"><strong>Explore Bootstrap docs »</strong></a>
</p>

> [!IMPORTANT]
> These examples use the [Bootstrap v6 alpha](https://getbootstrap.com/docs/6.0/). For Bootstrap 5 examples, see the [`v5-dev` branch](https://github.com/twbs/examples/tree/v5-dev).
>
> The React example is temporarily unavailable because [React Bootstrap](https://react-bootstrap.github.io/) does not support Bootstrap v6 yet. Find its Bootstrap 5 version on [`v5-dev`](https://github.com/twbs/examples/tree/v5-dev/react-nextjs).

## Directory

- [Starter](starter/) – CDN links for our CSS and JS
- [Sass & JS](sass-js/) — Import Sass, Autoprefixer, Stylelint, and our JS bundle via npm
- [Sass & ESM JS](sass-js-esm/) — Import Sass, Autoprefixer, and Stylelint via npm, and then load our ESM JS with a shim
- [Color modes](color-modes/) – Color mode support and color mode picker built on our Sass & ESM JS example
- [Bootstrap Icons font](icons-font/) - Import and compile Sass, Stylelint, PurgeCSS, and our icon font
- [Parcel](parcel/) - Sass, JS via Parcel
- [Vite](vite/) - Sass, JS via Vite
- [Vue](vue/) - Sass, JS via Vue/Vite
- [Webpack](webpack/) - Import and bundle Sass and JS with Webpack
- PurgeCSS - import sass w/ purgecss and js via npm

## Maintenance

The following root scripts operate on every example with its own `package.json`:

- `npm run clean` removes each example's `node_modules` directory.
- `npm run clean:locks` also removes every example's `package-lock.json` file. Reinstall dependencies before building an example again.
- `npm run update:deps` runs `npm update` in each example.

Add `-- --dry-run` to `clean` or `update:deps` to print the planned work without changing files.

## License

Licensed under the [MIT License](LICENSE).
