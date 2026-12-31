'use strict';
// The worker build bundles every dependency, so they are imported up front.
const CSSselect = require('css-select');
const cssomnom = require('cssomnom/parse');
const htmlparser2 = require('htmlparser2');

const modules = {'css-select': CSSselect, 'cssomnom/parse': cssomnom, htmlparser2};

const lazy = name => modules[name];
exports.lazy = lazy;
