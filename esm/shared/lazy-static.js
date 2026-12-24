// The worker build bundles every dependency, so they are imported up front.
import * as CSSselect from 'css-select';
import * as cssomnom from 'cssomnom/parse';

const modules = {'css-select': CSSselect, 'cssomnom/parse': cssomnom};

export const lazy = name => modules[name];
