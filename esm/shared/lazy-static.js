// The worker build bundles every dependency, so they are imported up front.
import * as CSSselect from 'css-select';
import * as cssomnom from 'cssomnom/parse';
import * as htmlparser2 from 'htmlparser2';

const modules = {'css-select': CSSselect, 'cssomnom/parse': cssomnom, htmlparser2};

export const lazy = name => modules[name];
