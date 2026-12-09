# jupyterlab_mathjax2

[![Github Actions Status](https://github.com/jupyterlab/jupyter-renderers.git/workflows/Build/badge.svg)](https://github.com/jupyterlab/jupyter-renderers.git/actions/workflows/build.yml)
A MathJax Typesetting provider for JupyterLab

## Requirements

- JupyterLab >= 4.0.0

## Install

To install the extension, execute:

```bash
pip install jupyterlab_mathjax2
```

## Uninstall

To remove the extension, execute:

```bash
pip uninstall jupyterlab_mathjax2
```

## Configuration

The extension loads MathJax 2.7.7 from cdnjs with the `TeX-AMS_HTML-full,Safe`
configuration. To use another MathJax 2 script or configuration, set
`fullMathjaxUrl` or `mathjaxConfig` in the page config, for example in
`{sys-prefix}/etc/jupyter/labconfig/page_config.json`:

```json
{
  "fullMathjaxUrl": "https://example.com/mathjax/2.7.7/MathJax.js",
  "mathjaxConfig": "TeX-AMS-MML_HTMLorMML"
}
```

## Contributing

### Development install

Note: You will need NodeJS to build the extension package.

The `jlpm` command is JupyterLab's pinned version of
[yarn](https://yarnpkg.com/) that is installed with JupyterLab. You may use
`yarn` or `npm` in lieu of `jlpm` below.

```bash
# Clone the repo to your local environment
# Change directory to the jupyterlab_mathjax2 directory
# Install package in development mode
pip install -e "."
# Link your development version of the extension with JupyterLab
jupyter labextension develop . --overwrite
# Rebuild extension Typescript source after making changes
jlpm build
```

You can watch the source directory and run JupyterLab at the same time in different terminals to watch for changes in the extension's source and automatically rebuild the extension.

```bash
# Watch the source directory in one terminal, automatically rebuilding when needed
jlpm watch
# Run JupyterLab in another terminal
jupyter lab
```

With the watch command running, every saved change will immediately be built locally and available in your running JupyterLab. Refresh JupyterLab to load the change in your browser (you may need to wait several seconds for the extension to be rebuilt).

By default, the `jlpm build` command generates the source maps for this extension to make it easier to debug using the browser dev tools. To also generate source maps for the JupyterLab core extensions, you can run the following command:

```bash
jupyter lab build --minimize=False
```

### Development uninstall

```bash
pip uninstall jupyterlab_mathjax2
```

In development mode, you will also need to remove the symlink created by `jupyter labextension develop`
command. To find its location, you can run `jupyter labextension list` to figure out where the `labextensions`
folder is located. Then you can remove the symlink named `@jupyterlab/mathjax2-extension` within that folder.

### Packaging the extension

See [RELEASE](RELEASE.md)
