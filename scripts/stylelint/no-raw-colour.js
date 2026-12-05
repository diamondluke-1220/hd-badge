// Stylelint rule hdbadge/no-raw-colour: reports every colour written as a
// literal (hex, rgb(), hsl() and the other colour functions, or a CSS named
// colour) instead of a custom property from the token block.
//
// Two places are allowed to hold literals:
//   - custom properties declared directly in a `:root` rule: that is the
//     token block, where each colour gets its name;
//   - rules whose selector matches one of the `ignoreSelectors` options
//     (strings, or "/regex/" strings): badge artwork such as the access
//     sticker colours repeated in the editor's access picker.
// Whole files are exempted in .stylelintrc.json, not here.
//
// Each literal is one warning, so a declaration with three raw colours counts
// three times; the ratchet in scripts/style-ratchet.ts counts warnings.

import stylelint from 'stylelint';

const ruleName = 'hdbadge/no-raw-colour';
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (value) => `Raw colour "${value}": use a colour token (var(--...)) from the :root block`,
});
const meta = { url: 'docs/DESIGN.md#colour-ratchet' };

// CSS named colours (CSS Color 4). `transparent` and `currentcolor` are
// keywords with no hue of their own, so they are allowed.
const NAMED_COLOURS = new Set(`aliceblue antiquewhite aqua aquamarine azure beige bisque black
blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral
cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen
darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon
darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink
deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro
ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo
ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan
lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen
lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen
magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen
mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream
mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid
palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum
powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown
seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen
steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow
yellowgreen`.split(/\s+/));

// Properties whose values hold names that are not colours (font families,
// animation and grid-area names, generated content).
const NON_COLOUR_PROPS = /^(font|font-family|animation|animation-name|transition|transition-property|grid-area|grid-template-areas|content|will-change|counter-reset|counter-increment|view-transition-name)$/i;

const HEX = /#[0-9a-fA-F]{3,8}\b/g;
const COLOUR_FUNCTION = /(?<![\w-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi;
const WORD = /(?<![\w#.-])([a-zA-Z]+)(?![\w(-])/g;

/** Lists the raw colour literals in one declaration value. */
export function findRawColours(prop, value) {
  // Strings and url() contents never hold colours.
  const cleaned = value.replace(/url\([^)]*\)/gi, 'url()').replace(/(["'])(?:\\.|(?!\1).)*\1/g, '""');
  const found = [];
  for (const match of cleaned.matchAll(HEX)) found.push(match[0]);
  for (const match of cleaned.matchAll(COLOUR_FUNCTION)) found.push(`${match[1]}()`);
  if (!NON_COLOUR_PROPS.test(prop)) {
    for (const match of cleaned.matchAll(WORD)) {
      if (NAMED_COLOURS.has(match[1].toLowerCase())) found.push(match[1]);
    }
  }
  return found;
}

function toMatcher(pattern) {
  const regex = /^\/(.*)\/([a-z]*)$/.exec(pattern);
  if (regex) {
    const compiled = new RegExp(regex[1], regex[2]);
    return (selector) => compiled.test(selector);
  }
  return (selector) => selector === pattern;
}

/** The nearest enclosing style rule (skipping @media and other at-rules). */
function closestRule(node) {
  let current = node.parent;
  while (current && current.type !== 'rule') current = current.parent;
  return current;
}

const ruleFunction = (enabled, options = {}) => (root, result) => {
  if (!enabled) return;
  const ignoreSelectors = (options.ignoreSelectors ?? []).map(toMatcher);

  root.walkDecls((decl) => {
    const rule = closestRule(decl);
    const selector = rule?.selector?.trim() ?? '';
    if (decl.prop.startsWith('--') && decl.parent === rule && selector === ':root') return;
    if (rule && rule.selectors.some((part) => ignoreSelectors.some((matches) => matches(part.trim())))) return;

    for (const literal of findRawColours(decl.prop, decl.value)) {
      stylelint.utils.report({
        result,
        ruleName,
        node: decl,
        word: literal,
        message: messages.rejected(literal),
      });
    }
  });
};

ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
ruleFunction.meta = meta;

export default stylelint.createPlugin(ruleName, ruleFunction);
