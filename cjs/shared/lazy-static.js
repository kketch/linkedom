'use strict';
// The worker build bundles every dependency, so they are imported up front.
const CSSselect = require('css-select');
const cssomnom = require('cssomnom/parse');

const modules = {'css-select': CSSselect, 'cssomnom/parse': cssomnom};

const lazy = name => modules[name];
exports.lazy = lazy;
