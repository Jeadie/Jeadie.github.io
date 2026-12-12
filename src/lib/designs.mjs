export const designNames = ['receipt', 'blueprint', 'swiss', 'brutal', 'latex', 'kinetic', 'sketchbook'];
export const designPrefix = '/_design';

/** Return the public route for either copy of a page.
 * @param {string} path
 */
export function pagePath(path) {
  const publicPath = path.replace(/^\/_design\/[^/]+(?=\/|$)/, '');
  return publicPath.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/$/, '') || '/';
}
