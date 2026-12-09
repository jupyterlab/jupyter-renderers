/* -----------------------------------------------------------------------------
| Copyright (c) Jupyter Development Team.
| Distributed under the terms of the Modified BSD License.
|----------------------------------------------------------------------------*/
/**
 * @packageDocumentation
 * @module mathjax-extension
 */

import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import { PageConfig } from '@jupyterlab/coreutils';
import { ILatexTypesetter } from '@jupyterlab/rendermime';
import { MathJaxTypesetter } from './typesetter';
export { MathJaxTypesetter } from './typesetter';

/**
 * The MathJax 2 script used when the page config has no fullMathjaxUrl.
 *
 * jupyterlab_server used to put this URL and DEFAULT_MATHJAX_CONFIG in the
 * page config, but JupyterLab itself no longer reads them since it moved to
 * MathJax 3, so this extension supplies its own defaults.
 */
const DEFAULT_MATHJAX_URL =
  'https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.7/MathJax.js';

/**
 * The MathJax 2 configuration used when the page config has no mathjaxConfig.
 */
const DEFAULT_MATHJAX_CONFIG = 'TeX-AMS_HTML-full,Safe';

/**
 * The MathJax latexTypesetter plugin.
 */
const plugin: JupyterFrontEndPlugin<ILatexTypesetter> = {
  id: '@jupyterlab/mathjax2-extension:plugin',
  autoStart: true,
  provides: ILatexTypesetter,
  activate: (app: JupyterFrontEnd): ILatexTypesetter => {
    const url = PageConfig.getOption('fullMathjaxUrl') || DEFAULT_MATHJAX_URL;
    const config =
      PageConfig.getOption('mathjaxConfig') || DEFAULT_MATHJAX_CONFIG;

    return new MathJaxTypesetter({ url, config });
  }
};

/**
 * Export the plugin as default.
 */
export default plugin;
