import * as ReactDOMServer from 'react-dom/server';
import { NodeHtmlMarkdown } from 'node-html-markdown';

/** The reason for this util is because the story's parameters's markdown files is read from vitejs get something like this:
* ```
* result() {
*     // eslint-disable-next-line no-eval
*     var f = eval("(".concat(sourceSanitized, ")"));
*     return f.apply(void 0, arguments);
* }
* ```
* It is not known to be a bug of storybook or mdx, details can be found in:
* - https://github.com/mdx-js/mdx/discussions/2043
* - https://github.com/storybookjs/storybook/discussions/18211
* - https://stackoverflow.com/questions/72218093/react-not-rendering-an-mdxjs-file
*/
export const ensureToMd = (MDXContent: React.ReactElement): string => NodeHtmlMarkdown.translate(ReactDOMServer.renderToStaticMarkup(MDXContent));
