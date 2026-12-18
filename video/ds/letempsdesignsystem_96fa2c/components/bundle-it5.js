/* @ds-bundle: {"format":4,"namespace":"LeTempsDesignSystem_96fa2c","components":[{"name":"Icon","sourcePath":"components/actions/Icon.jsx"},{"name":"Image"},{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"BlocLink","sourcePath":"components/kit/BlocLink.jsx"},{"name":"CardActions","sourcePath":"components/data-display-kit/CardActions.jsx"},{"name":"TextInput","sourcePath":"components/kit/TextInput.jsx"},{"name":"Textarea","sourcePath":"components/kit/Textarea.jsx"},{"name":"SearchInput","sourcePath":"components/kit/SearchInput.jsx"},{"name":"SelectInput","sourcePath":"components/kit/SelectInput.jsx"},{"name":"DatePicker","sourcePath":"components/kit/DatePicker.jsx"},{"name":"FileInput","sourcePath":"components/kit/FileInput.jsx"},{"name":"Checkbox","sourcePath":"components/kit/Checkbox.jsx"},{"name":"Radio","sourcePath":"components/kit/Radio.jsx"},{"name":"Switch","sourcePath":"components/kit/Switch.jsx"},{"name":"SegmentedControl","sourcePath":"components/kit/SegmentedControl.jsx"},{"name":"RangeSlider","sourcePath":"components/kit/RangeSlider.jsx"},{"name":"SortableCheckList","sourcePath":"components/navigation-kit/nav-customizer.js"},{"name":"Form","sourcePath":"components/kit/Form.jsx"},{"name":"Badge","sourcePath":"components/data-display-kit/Badge.jsx"},{"name":"Tag","sourcePath":"components/kit/Tag.jsx"},{"name":"TagGroup","sourcePath":"components/kit/TagGroup.jsx"},{"name":"TagSquare","sourcePath":"components/kit/TagSquare.jsx"},{"name":"Rating"},{"name":"Title","sourcePath":"components/layout-kit/Title.jsx"},{"name":"ArticleTeaser"},{"name":"Authors","sourcePath":"components/data-display-kit/Authors.jsx"},{"name":"AuthorName","sourcePath":"components/data-display-kit/Authors.jsx"},{"name":"Avatar","sourcePath":"components/data-display-kit/Authors.jsx"},{"name":"VideoCard","sourcePath":"components/data-display-kit/VideoCard.jsx"},{"name":"PodcastCard","sourcePath":"components/data-display-kit/PodcastCard.jsx"},{"name":"Alert","sourcePath":"components/kit/Alert.jsx"},{"name":"InfoBox","sourcePath":"components/navigation-kit/nav-customizer.js"},{"name":"Snackbar","sourcePath":"components/kit/Snackbar.jsx"},{"name":"Popover","sourcePath":"components/kit/Popover.jsx"},{"name":"Sheet","sourcePath":"components/navigation-kit/nav-customizer.js"},{"name":"Tabs","sourcePath":"components/navigation-tabs/Tabs.jsx"},{"name":"TabsBar","sourcePath":"components/navigation-kit/nav-customizer.js"},{"name":"NavCustomizer","sourcePath":"components/navigation-kit/nav-customizer.js"},{"name":"Breadcrumb","sourcePath":"components/layout-kit/Breadcrumb.jsx"},{"name":"BottomNavPreview","sourcePath":"components/navigation-kit/nav-customizer.js"},{"name":"Section","sourcePath":"components/layout-kit/Section.jsx"},{"name":"Carousel","sourcePath":"components/layout-kit/Carousel.jsx"},{"name":"PaywallApp","sourcePath":"components/app-kit/PaywallApp.jsx"},{"name":"AccountMenu","sourcePath":"components/app-kit/AccountMenu.jsx"},{"name":"SliderOnboarding","sourcePath":"components/layout-kit/SliderOnboarding.jsx"},{"name":"MiniApp"}],"sourceHashes":{"components/actions/Button.jsx":"314fb43af9df","components/actions/Icon.jsx":"658c7daadfb9","components/actions/IconButton.jsx":"1b1a9861372c","components/app-kit/BottomNavArticleIOS.jsx":"fedf6710d655","components/app-kit/PaywallApp.jsx":"5793fa6629d5","components/data-display-kit/Authors.jsx":"6cff68990f50","components/data-display-kit/Badge.jsx":"628bfa5c9642","components/data-display-kit/BadgeOffer.jsx":"a95c9b6723fc","components/data-display-kit/BadgePayment.jsx":"1ee52df68d3e","components/data-display-kit/BadgeStatus.jsx":"f398742c1dec","components/data-display-kit/CardActions.jsx":"ffcd066ed732","components/data-display-kit/PodcastCard.jsx":"52d6a3279755","components/data-display-kit/VideoCard.jsx":"762a429d53db","components/icons-kit/Glyph.jsx":"619c3c4a61dd","components/icons-kit/icon-data.js":"7011d71678f8","components/icons-kit/raster-icons.js":"eb6b79c5dece","components/kit/Alert.jsx":"0cf0f0e9ef19","components/kit/ArrowRight2.jsx":"2fce2d33e089","components/kit/BlocLink.jsx":"7b9710568439","components/kit/Checkbox.jsx":"19b3a4ad1a0d","components/kit/Close.jsx":"813057d87692","components/kit/DatePicker.jsx":"54e47e031b62","components/kit/FileInput.jsx":"a43f55c8b738","components/kit/Form.jsx":"17ac26f868fa","components/kit/PictoAudio.jsx":"98b79cfdf5da","components/kit/Popover.jsx":"4831f2971a0b","components/kit/Radio.jsx":"e7275b227dd5","components/kit/RangeSlider.jsx":"15291e57020c","components/kit/SearchInput.jsx":"6ebd8e3ab306","components/kit/SelectInput.jsx":"5bdb331dc16f","components/kit/Snackbar.jsx":"12390efb7971","components/kit/Switch.jsx":"7c1c9178b085","components/kit/Tag.jsx":"c56f5aef01b3","components/kit/TagGroup.jsx":"b30b97f08123","components/kit/TagSquare.jsx":"a403c08968ff","components/kit/TextInput.jsx":"8390ee303c3a","components/kit/Textarea.jsx":"6d9ed285db71","components/kit/User.jsx":"e5cf18f3f7fb","components/layout-kit/Breadcrumb.jsx":"2294d7d2526e","components/layout-kit/Carousel.jsx":"5f4e47466cdf","components/layout-kit/CarouselRecirculation.jsx":"9f32e7950d6e","components/layout-kit/Section.jsx":"26066b2e0618","components/layout-kit/SliderOnboarding.jsx":"f564f05bf140","components/layout-kit/Title.jsx":"b77de1115f0e","components/navigation-tabs/Tabs.jsx":"600f8919523a","components/web-kit/PaywallWeb.jsx":"93d9f592792c","components/web-kit/Registerwall.jsx":"2b0fa055e050","foundations/image-slot.js":"fff26d081c8d","foundations/prim-map.js":"f2b64180cf22"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LeTempsDesignSystem_96fa2c = window.LeTempsDesignSystem_96fa2c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  cloneElement,
  isValidElement
} = React;
/**
 * Le Temps Button — pill action button, reproduced from the Figma
 * "Button" component set (80 variants) and wired to the theme tokens.
 *
 * Figma axes → props:
 *   Variant  → variant: primary | secondary | premium | offer | ghost
 *   Size     → size: md (44px) | sm (34px)
 *   Icon only→ iconOnly (circular, single icon)
 *   State    → native :hover / :active / :focus-visible / :disabled
 *              No hover in a touch context: inside an ancestor with
 *              data-lt-input="touch" (app frame), :hover styles do not apply.
 *
 * Colors come entirely from tokens/theme.css (light + dark), which
 * mirror the same Figma variables (background/*, content/*, border/*).
 * Back-compat aliases: filled→primary, plain→secondary.
 */
const STYLE_ID = 'lt-btn-styles';
const CSS = `
.lt-btn{--_ico:20px;display:inline-flex;flex-direction:row;align-items:center;justify-content:center;
  box-sizing:border-box;border:0;border-radius:9999px;cursor:pointer;white-space:nowrap;text-decoration:none;
  font-family:var(--font-sans,"General Sans");font-weight:600;font-size:14px;line-height:18px;
  transition:background 120ms ease,box-shadow 120ms ease,color 120ms ease;-webkit-tap-highlight-color:transparent;}
.lt-btn[data-size="md"]{min-height:44px;padding:0 20px;gap:8px;--_ico:20px;}
.lt-btn[data-size="sm"]{min-height:34px;padding:0 12px;gap:4px;--_ico:16px;}
.lt-btn[data-icononly="true"][data-size="md"]{width:44px;height:44px;padding:0;gap:0;}
.lt-btn[data-icononly="true"][data-size="sm"]{width:34px;height:34px;padding:0;gap:0;}
.lt-btn[data-full="true"]{width:100%;}
/* primary — filled Bordeaux */
.lt-btn[data-variant="primary"]{background:var(--background-primary-enable);color:var(--content-invert-enable);}
.lt-btn[data-variant="primary"]:hover:not(:disabled):not([data-lt-input="touch"] *){background:var(--background-primary-hover);}
/* secondary — filled beige */
.lt-btn[data-variant="secondary"]{background:var(--background-secondary-enable);color:var(--content-base-enable);}
.lt-btn[data-variant="secondary"]:hover:not(:disabled):not([data-lt-input="touch"] *){background:var(--background-secondary-hover);}
/* premium — filled gold */
.lt-btn[data-variant="premium"]{background:var(--background-premium-enable);color:var(--content-base-enable);}
.lt-btn[data-variant="premium"]:hover:not(:disabled):not([data-lt-input="touch"] *){background:var(--background-premium-hover,var(--background-premium-enable-100));}
/* premium fill is gold in both themes, so its label keeps the dark ink in dark mode */
[data-theme="dark"] .lt-btn[data-variant="premium"]:not([data-appearance="text"]){color:var(--content-invert-enable);}
/* offer — outlined */
.lt-btn[data-variant="offer"]{background:transparent;color:var(--content-offer-enable);box-shadow:inset 0 0 0 1px var(--border-offer-enable);}
.lt-btn[data-variant="offer"]:hover:not(:disabled):not([data-lt-input="touch"] *){color:var(--content-offer-hover);box-shadow:inset 0 0 0 1px var(--border-offer-hover);}
/* ghost — text link */
.lt-btn[data-variant="ghost"]{background:transparent;color:var(--content-primary-enable);text-decoration:underline;text-underline-offset:2px;padding-left:0;padding-right:0;min-height:0;}
.lt-btn[data-variant="ghost"]:hover:not(:disabled):not([data-lt-input="touch"] *){color:var(--content-primary-hover);}
/* brand sign-in (Figma "Brand=Apple|Google") — brand guidelines colours, not themed */
.lt-btn[data-variant="apple"],.lt-btn[data-variant="google"]{min-height:40px;height:40px;border-radius:4px;background:#FFFFFF;gap:0;padding:0 12px 0 0;font-weight:500;}
.lt-btn[data-variant="apple"]{color:#000000;box-shadow:inset 0 0 0 1px #000000;font-family:"SF Pro Text",-apple-system,BlinkMacSystemFont,var(--font-sans,"General Sans"),sans-serif;font-size:15px;line-height:100%;letter-spacing:-0.32px;}
.lt-btn[data-variant="google"]{color:#1F1F1F;box-shadow:inset 0 0 0 1px #747775;font-family:Roboto,var(--font-sans,"General Sans"),sans-serif;font-size:14px;line-height:100%;gap:10px;padding-right:8px;}
.lt-btn[data-variant="apple"]:hover:not(:disabled):not([data-lt-input="touch"] *),.lt-btn[data-variant="google"]:hover:not(:disabled):not([data-lt-input="touch"] *){background:#F7F7F7;}
.lt-btn[data-variant="apple"][data-icononly="true"],.lt-btn[data-variant="google"][data-icononly="true"]{width:40px;height:40px;min-height:40px;padding:0;gap:0;border-radius:9999px;}
.lt-btn__brand{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex:none;}
.lt-btn[data-variant="google"]:not([data-icononly="true"]) .lt-btn__brand{width:38px;}
/* pressed */
.lt-btn:active:not(:disabled){filter:brightness(.94);}
/* focus ring (Figma focus state) */
.lt-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--background-page-base),0 0 0 4px var(--border-base-enable);}
.lt-btn[data-variant="offer"]:focus-visible{box-shadow:inset 0 0 0 1px var(--border-offer-enable),0 0 0 2px var(--background-page-base),0 0 0 4px var(--border-base-enable);}
/* disabled */
.lt-btn:disabled{cursor:default;filter:none;}
.lt-btn[data-fill="true"]:disabled{background:var(--background-disable);color:var(--content-disable);}
.lt-btn[data-fill="false"]:disabled{background:transparent;color:var(--content-disable);box-shadow:inset 0 0 0 1px var(--border-disable);}
.lt-btn[data-variant="ghost"]:disabled{box-shadow:none;color:var(--content-disable);}
/* text appearance — icon + label, no background (Figma Button/Link) */
.lt-btn[data-appearance="text"]{background:transparent;box-shadow:none;}
.lt-btn[data-appearance="text"]:not([data-icononly="true"])[data-size="md"]{padding:0 8px;}
.lt-btn[data-appearance="text"]:not([data-icononly="true"])[data-size="sm"]{padding:0 6px;}
.lt-btn[data-appearance="text"]:not([data-icononly="true"]){text-decoration:none;}
.lt-btn[data-appearance="text"]:not([data-icononly="true"]) .lt-btn__lab{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;}
.lt-btn[data-appearance="text"] .lt-btn__ico{text-decoration:none;}
.lt-btn[data-appearance="text"]:hover:not(:disabled):not([data-lt-input="touch"] *){background:transparent;}
.lt-btn[data-appearance="text"]:focus-visible{box-shadow:0 0 0 2px var(--background-page-base),0 0 0 4px var(--border-base-enable);border-radius:6px;}
.lt-btn[data-appearance="text"][data-variant="primary"]{color:var(--content-primary-enable);}
.lt-btn[data-appearance="text"][data-variant="primary"]:hover:not(:disabled):not([data-lt-input="touch"] *){color:var(--content-primary-hover);}
.lt-btn[data-appearance="text"][data-variant="secondary"]{color:var(--content-base-enable);}
.lt-btn[data-appearance="text"][data-variant="secondary"]:hover:not(:disabled):not([data-lt-input="touch"] *){color:var(--content-base-hover,var(--content-base-enable));}
.lt-btn[data-appearance="text"][data-variant="premium"]{color:var(--content-premium-enable);}
.lt-btn[data-appearance="text"][data-variant="premium"]:hover:not(:disabled):not([data-lt-input="touch"] *){color:var(--content-premium-hover);}
.lt-btn[data-appearance="text"]:disabled{background:transparent;box-shadow:none;color:var(--content-disable);}
.lt-btn[data-appearance="text"][data-icononly="true"]{text-decoration:none;}
.lt-btn__ico{display:inline-flex;align-items:center;justify-content:center;width:var(--_ico);height:var(--_ico);flex:none;}
`;
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = CSS;
  document.head.appendChild(el);
}
const ALIAS = {
  filled: 'primary',
  plain: 'secondary'
};
const BRAND_LABEL = {
  apple: 'Continuer avec Apple',
  google: 'Continuer avec Google'
};
const AppleMark = () => /*#__PURE__*/React.createElement("svg", {
  width: "14.055",
  height: "17.273",
  viewBox: "0 0 14.055 17.273",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  fill: "currentColor",
  d: "M 7.236 3.986 C 8.016 3.986 8.993 3.459 9.575 2.756 C 10.102 2.119 10.487 1.23 10.487 0.34 C 10.487 0.22 10.476 0.099 10.454 0 C 9.586 0.033 8.543 0.582 7.917 1.318 C 7.423 1.878 6.973 2.756 6.973 3.657 C 6.973 3.788 6.995 3.92 7.006 3.964 C 7.061 3.975 7.148 3.986 7.236 3.986 Z M 4.491 17.273 C 5.556 17.273 6.028 16.559 7.357 16.559 C 8.708 16.559 9.004 17.251 10.19 17.251 C 11.354 17.251 12.134 16.175 12.869 15.12 C 13.693 13.913 14.033 12.727 14.055 12.672 C 13.979 12.65 11.749 11.738 11.749 9.18 C 11.749 6.962 13.506 5.963 13.605 5.886 C 12.441 4.217 10.673 4.173 10.19 4.173 C 8.883 4.173 7.818 4.963 7.148 4.963 C 6.424 4.963 5.468 4.217 4.337 4.217 C 2.185 4.217 0 5.995 0 9.356 C 0 11.442 0.813 13.649 1.812 15.077 C 2.668 16.284 3.415 17.273 4.491 17.273 Z"
}));
const GoogleMark = () => /*#__PURE__*/React.createElement("svg", {
  width: "20",
  height: "20",
  viewBox: "0 0 48 48",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  fill: "#EA4335",
  d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
}), /*#__PURE__*/React.createElement("path", {
  fill: "#4285F4",
  d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
}), /*#__PURE__*/React.createElement("path", {
  fill: "#FBBC05",
  d: "M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
}), /*#__PURE__*/React.createElement("path", {
  fill: "#34A853",
  d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
}));
function Button({
  children,
  variant = 'primary',
  appearance = 'solid',
  size = 'md',
  leftIcon,
  rightIcon,
  iconOnly = false,
  fullWidth = false,
  disabled = false,
  onClick,
  className = '',
  style,
  ...rest
}) {
  ensureStyles();
  const v = ALIAS[variant] || variant;
  const isText = appearance === 'text';
  const filled = !isText && (v === 'primary' || v === 'secondary' || v === 'premium');
  const iconPx = size === 'md' ? 20 : 16;
  const renderIcon = node => isValidElement(node) ? /*#__PURE__*/React.createElement("span", {
    className: "lt-btn__ico"
  }, cloneElement(node, {
    size: iconPx
  })) : null;
  const brand = v === 'apple' || v === 'google';
  if (brand) {
    const label = children ?? BRAND_LABEL[v];
    return /*#__PURE__*/React.createElement("button", _extends({
      type: "button",
      disabled: disabled,
      onClick: onClick,
      className: `lt-btn ${className}`.trim(),
      "data-variant": v,
      "data-size": "md",
      "data-icononly": iconOnly ? 'true' : 'false',
      "data-fill": "false",
      "data-full": fullWidth ? 'true' : 'false',
      "aria-label": iconOnly ? label : undefined,
      style: style
    }, rest), /*#__PURE__*/React.createElement("span", {
      className: "lt-btn__brand"
    }, v === 'apple' ? /*#__PURE__*/React.createElement(AppleMark, null) : /*#__PURE__*/React.createElement(GoogleMark, null)), !iconOnly && /*#__PURE__*/React.createElement("span", {
      className: "lt-btn__lab"
    }, label));
  }
  const single = iconOnly ? leftIcon || rightIcon || children : null;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: onClick,
    className: `lt-btn ${className}`.trim(),
    "data-variant": v,
    "data-appearance": appearance,
    "data-size": size,
    "data-icononly": iconOnly ? 'true' : 'false',
    "data-fill": filled ? 'true' : 'false',
    "data-full": fullWidth ? 'true' : 'false',
    style: style
  }, rest), iconOnly ? renderIcon(isValidElement(single) ? single : null) : /*#__PURE__*/React.createElement(React.Fragment, null, renderIcon(leftIcon), children != null && /*#__PURE__*/React.createElement("span", {
    className: "lt-btn__lab"
  }, children), renderIcon(rightIcon)));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Le Temps Icon — thin wrapper over Font Awesome 6 (free).
 * In the real app icons come from @fortawesome/react-native-fontawesome
 * with the `far` (regular) and `fas` (solid) styles. On the web we render
 * a Font Awesome <i> element, so the consuming page must load the Font
 * Awesome 6 stylesheet (see any component card for the CDN link).
 *
 * `icon` accepts the same shape the app uses: ['far','bookmark'] | ['fas','pause']
 * or a bare name string (defaults to the regular style).
 */
function Icon({
  icon,
  size = 18,
  color,
  className = '',
  style,
  ...rest
}) {
  let prefix = 'far';
  let name = 'circle';
  if (Array.isArray(icon)) {
    ;
    [prefix, name] = icon;
  } else if (typeof icon === 'string') {
    name = icon;
  }
  const faStyle = prefix === 'fas' ? 'fa-solid' : prefix === 'fab' ? 'fa-brands' : 'fa-regular';
  return /*#__PURE__*/React.createElement("i", _extends({
    className: `${faStyle} fa-${name} ${className}`,
    style: {
      fontSize: size,
      lineHeight: 1,
      color: color || 'currentColor',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    },
    "aria-hidden": "true"
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  cloneElement,
  isValidElement
} = React;
/**
 * Le Temps IconButton — circular icon-only button with optional badge.
 * Variants filled / plain / ghost, sizes sm / md / lg.
 * Source: apps/app/src/components/IconButton.tsx
 */
const BG = {
  filled: {
    default: 'var(--lt-primary-container)',
    pressed: 'var(--lt-primary-action-container)',
    disabled: 'var(--lt-secondary-container)'
  },
  plain: {
    default: 'var(--lt-secondary-container)',
    pressed: 'var(--lt-secondary-action-pressed-container)',
    disabled: 'var(--lt-secondary-container)'
  },
  ghost: {
    default: 'transparent',
    pressed: 'var(--lt-secondary-action-pressed-container)',
    disabled: 'transparent'
  }
};
const FG = {
  filled: 'var(--lt-txt-on-primary-container)',
  plain: 'var(--lt-txt-on-secondary-container)',
  ghost: 'var(--lt-txt-on-secondary-container)'
};
const SIZE = {
  sm: 16,
  md: 44,
  lg: 50
};
const ICON = {
  sm: 8,
  md: 18,
  lg: 29
};
function IconButton({
  children,
  variant = 'filled',
  size = 'md',
  badgeCount,
  iconColor,
  backgroundColor,
  disabled = false,
  onClick,
  className = '',
  style,
  ...rest
}) {
  const [pressed, setPressed] = useState(false);
  const state = disabled ? 'disabled' : pressed ? 'pressed' : 'default';
  const resolvedIcon = disabled ? 'var(--lt-secondary-disabled-txt)' : iconColor || FG[variant];
  const showBadge = typeof badgeCount === 'number' && badgeCount > 0 && size !== 'sm';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: onClick,
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
    onMouseLeave: () => setPressed(false),
    className: className,
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: SIZE[size],
      height: SIZE[size],
      border: 'none',
      borderRadius: 'var(--lt-radius-full)',
      cursor: disabled ? 'default' : 'pointer',
      background: backgroundColor || BG[variant][state],
      transition: 'background 120ms ease',
      ...style
    }
  }, rest), isValidElement(children) ? cloneElement(children, {
    size: ICON[size],
    color: resolvedIcon
  }) : children, showBadge && /*#__PURE__*/React.createElement("span", {
    className: "lt-label-xs-semibold",
    style: {
      position: 'absolute',
      top: -2,
      right: -2,
      minWidth: badgeCount > 1 ? 18 : 6,
      height: badgeCount > 1 ? 18 : 6,
      padding: badgeCount > 1 ? '0 4px' : 0,
      borderRadius: 'var(--lt-radius-full)',
      background: 'var(--lt-primary-action-container)',
      color: 'var(--lt-txt-on-primary-container)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, badgeCount > 1 ? badgeCount : ''));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/Authors.jsx
try { (() => {
const SANS = 'var(--font-sans)';

/** Round author avatar — photo (Variant=Image) or initials (Variant=Placeholder). */
function Avatar({
  src,
  initials = 'AD',
  size = 40,
  ring = 'rgb(250,250,250)',
  style
}) {
  const base = {
    width: size,
    height: size,
    borderRadius: 9999,
    flexShrink: 0,
    boxShadow: `inset 0 0 0 ${size >= 80 ? 1 : size > 32 ? 0.5 : 0.8}px ${ring}`,
    ...style
  };
  if (src) return /*#__PURE__*/React.createElement("div", {
    style: {
      ...base,
      background: `url(${src}) center / cover no-repeat`
    },
    role: "img",
    "aria-label": ""
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...base,
      background: 'var(--background-disable)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: Math.round(size * 0.325),
      lineHeight: 1,
      color: 'var(--content-secondary-enable)'
    }
  }, initials));
}

/** Author name, optional partner suffix "(NZZ)". */
function AuthorName({
  name,
  partner,
  href = '#'
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 4,
      fontFamily: 'var(--text-label-1-font-family)',
      fontWeight: 'var(--font-weight-medium)',
      fontSize: 'var(--text-label-1-font-size)',
      lineHeight: 'var(--text-label-1-line-height)',
      letterSpacing: 'var(--text-label-1-letter-spacing)',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      color: 'var(--content-base-enable)',
      textDecoration: 'none'
    }
  }, name), partner && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--content-secondary-enable)'
    }
  }, "(", partner, ")"));
}

/** Article byline: overlapping avatars, names joined by "et", roles line. */
function Authors({
  authors = [],
  roles,
  className,
  style
}) {
  const list = authors.slice(0, 3);
  const extra = authors.length - list.length;
  const joinWord = {
    fontFamily: 'var(--text-label-1-font-family)',
    fontWeight: 'var(--font-weight-medium)',
    fontSize: 'var(--text-label-1-font-size)',
    lineHeight: 'var(--text-label-1-line-height)',
    letterSpacing: 'var(--text-label-1-letter-spacing)',
    color: 'var(--content-base-enable)'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexShrink: 0
    }
  }, list.map((a, i) => /*#__PURE__*/React.createElement(Avatar, {
    key: i,
    src: a.avatar,
    initials: a.initials,
    size: 40,
    style: {
      marginLeft: i ? -8 : 0
    }
  })), extra > 0 && /*#__PURE__*/React.createElement(Avatar, {
    initials: '+' + extra,
    size: 40,
    style: {
      marginLeft: -8
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      minWidth: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4
    }
  }, authors.map((a, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    style: joinWord
  }, i === authors.length - 1 ? 'et' : ','), /*#__PURE__*/React.createElement(AuthorName, {
    name: a.name,
    partner: a.partner,
    href: a.href
  })))), roles && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--text-label-2-font-family)',
      fontWeight: 'var(--font-weight-regular)',
      fontSize: 'var(--text-label-2-font-size)',
      lineHeight: 'var(--text-label-2-line-height)',
      letterSpacing: 'var(--text-label-2-letter-spacing)',
      color: 'var(--content-secondary-enable)'
    }
  }, roles)));
}
Object.assign(__ds_scope, { Avatar, AuthorName, Authors });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/Authors.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/BadgeOffer.jsx
try { (() => {
const STATE = {
  primary: 'var(--background-offer-enable)',
  secondary: 'var(--background-secondary-enable)'
};
const SIZE = {
  md: {
    fontSize: 12,
    lineHeight: '16px'
  },
  lg: {
    fontSize: 14,
    lineHeight: '18px'
  }
};

/** Offer badge — highlights a plan ("Le plus populaire"). Plain fill or 2px stroke. */
function BadgeOffer(_p = {}) {
  const tone = STATE[_p.state] || STATE.primary;
  const size = SIZE[_p.size] || SIZE.md;
  const stroke = _p.style_ === 'stroke';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10,
      padding: '4px 8px',
      borderRadius: 4,
      boxSizing: 'border-box',
      whiteSpace: 'nowrap',
      fontFamily: '"General Sans", -apple-system, sans-serif',
      fontWeight: 600,
      fontSize: size.fontSize,
      lineHeight: size.lineHeight,
      color: 'var(--content-base-enable)',
      background: stroke ? 'transparent' : tone,
      boxShadow: stroke ? `inset 0 0 0 2px ${tone}` : undefined,
      ..._p.style
    }
  }, _p.label ?? _p.children ?? 'Le plus populaire');
}
Object.assign(__ds_scope, { BadgeOffer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/BadgeOffer.jsx", error: String((e && e.message) || e) }); }

// components/icons-kit/icon-data.js
try { (() => {
// Generated by fig_materialize (moduleFormat: 'icon-data') — 189 icon(s)
// as { viewBox, body } SVG-markup entries. Render via the sibling Icon.jsx
// (<Icon name="Add" />), or consume the path data directly.
let __ds_default_components_icons_kit_icon_data_1atifze;
try {
  __ds_default_components_icons_kit_icon_data_1atifze = {
    "BadgePremium": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M16.5972 6.56214H16.4083C16.1535 5.63025 14.8685 3.24203 13.9585 3.11585C13.472 3.05324 12.8591 3.02963 12.3327 3.02963H11.4025V15.7399C11.4025 16.2046 11.5712 16.5856 12.0577 16.7979C12.3096 16.9039 13.3889 17.0527 13.7667 17.0729V17.2222H6.23088V17.0729C6.61162 17.0527 7.66776 16.9467 7.93937 16.8408C8.44605 16.6491 8.59508 16.2475 8.59508 15.7827V3.02963H7.68748C7.20098 3.02963 6.52556 3.04987 6.06166 3.11585C5.15453 3.24203 3.8436 5.63025 3.5917 6.56214H3.40277V2.77777H16.5962V6.56214\" fill=\"currentColor\"/>"
    },
    "Menu": {
      viewBox: "0 0 20 20",
      body: "<rect x=\"2\" y=\"4\" width=\"16\" height=\"1.8\" rx=\"0.9\" fill=\"currentColor\"/><rect x=\"2\" y=\"9.1\" width=\"16\" height=\"1.8\" rx=\"0.9\" fill=\"currentColor\"/><rect x=\"2\" y=\"14.2\" width=\"16\" height=\"1.8\" rx=\"0.9\" fill=\"currentColor\"/>"
    },
    "Attention": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M12.7017 6.19835L4.95599 18.9123C4.87775 19.0296 4.87775 19.1079 4.87775 19.2252C4.87775 19.5382 5.11247 19.7729 5.42543 19.7729H20.5648C20.8778 19.7729 21.1516 19.5382 21.1516 19.2252C21.1516 19.1079 21.1125 19.0296 21.0342 18.9123L13.2885 6.19835C13.2494 6.08099 13.132 6.00275 13.0147 6.00275C12.8582 6.00275 12.78 6.08099 12.7017 6.19835ZM11.0978 5.22035C11.489 4.55532 12.2323 4.125 13.0147 4.125C13.7579 4.125 14.5012 4.55532 14.8924 5.22035L22.6381 17.9343C22.8729 18.3255 23.0293 18.7558 23.0293 19.2252C23.0293 20.5553 21.934 21.6507 20.5648 21.6507H5.42543C4.09535 21.6507 3 20.5553 3 19.2252C3 18.7558 3.11736 18.3255 3.35208 17.9343L11.0978 5.22035ZM14.2665 17.2693C14.2665 17.9734 13.6797 18.5211 13.0147 18.5211C12.3105 18.5211 11.7628 17.9734 11.7628 17.2693C11.7628 16.6042 12.3105 16.0174 13.0147 16.0174C13.6797 16.0174 14.2665 16.6042 14.2665 17.2693ZM13.9535 10.0712V13.8267C13.9535 14.3744 13.5232 14.7656 13.0147 14.7656C12.467 14.7656 12.0758 14.3744 12.0758 13.8267V10.0712C12.0758 9.56265 12.467 9.13234 13.0147 9.13234C13.5232 9.13234 13.9535 9.56265 13.9535 10.0712Z\" fill=\"currentColor\"/>"
    },
    "Check": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M21.392 6.77529C21.7441 7.16649 21.7441 7.75328 21.392 8.10536L11.0644 18.433C10.6732 18.8242 10.0864 18.8242 9.7343 18.433L4.414 13.1127C4.02281 12.7606 4.02281 12.1738 4.414 11.8217C4.76608 11.4305 5.35288 11.4305 5.70496 11.8217L10.3602 16.477L20.0619 6.77529C20.414 6.42321 21.0008 6.42321 21.3529 6.77529H21.392Z\" fill=\"currentColor\"/>"
    },
    "Erreur": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M12.0196 3.86307C9.0856 3.86307 6.42545 5.42786 4.9389 7.93153C3.49146 10.4743 3.49146 13.5648 4.9389 16.0685C6.42545 18.6112 9.0856 20.1369 12.0196 20.1369C14.9144 20.1369 17.5746 18.6112 19.0611 16.0685C20.5086 13.5648 20.5086 10.4743 19.0611 7.93153C17.5746 5.42786 14.9144 3.86307 12.0196 3.86307ZM12.0196 22.0147C8.42056 22.0147 5.1345 20.1369 3.33498 17.0073C1.53547 13.9169 1.53547 10.1222 3.33498 6.99266C5.1345 3.90219 8.42056 1.98532 12.0196 1.98532C15.5795 1.98532 18.8655 3.90219 20.6651 6.99266C22.4646 10.1222 22.4646 13.9169 20.6651 17.0073C18.8655 20.1369 15.5795 22.0147 12.0196 22.0147ZM12.0196 6.99266C12.5281 6.99266 12.9585 7.42297 12.9585 7.93153V12.3129C12.9585 12.8606 12.5281 13.2518 12.0196 13.2518C11.4719 13.2518 11.0807 12.8606 11.0807 12.3129V7.93153C11.0807 7.42297 11.4719 6.99266 12.0196 6.99266ZM13.2714 15.7555C13.2714 16.4596 12.6846 17.0073 12.0196 17.0073C11.3154 17.0073 10.7677 16.4596 10.7677 15.7555C10.7677 15.0905 11.3154 14.5037 12.0196 14.5037C12.6846 14.5037 13.2714 15.0905 13.2714 15.7555Z\" fill=\"currentColor\"/>"
    },
    "Information": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M13.0342 4.87775C10.1002 4.87775 7.4401 6.44254 5.95355 8.94621C4.50611 11.489 4.50611 14.5795 5.95355 17.0831C7.4401 19.6259 10.1002 21.1516 13.0342 21.1516C15.9291 21.1516 18.5892 19.6259 20.0758 17.0831C21.5232 14.5795 21.5232 11.489 20.0758 8.94621C18.5892 6.44254 15.9291 4.87775 13.0342 4.87775ZM13.0342 23.0293C9.43521 23.0293 6.14914 21.1516 4.34963 18.022C2.55012 14.9315 2.55012 11.1369 4.34963 8.00734C6.14914 4.91687 9.43521 3 13.0342 3C16.5941 3 19.8802 4.91687 21.6797 8.00734C23.4792 11.1369 23.4792 14.9315 21.6797 18.022C19.8802 21.1516 16.5941 23.0293 13.0342 23.0293ZM11.4694 16.1443H12.4083V13.6406H11.4694C10.9218 13.6406 10.5306 13.2494 10.5306 12.7017C10.5306 12.1932 10.9218 11.7628 11.4694 11.7628H13.3472C13.8557 11.7628 14.2861 12.1932 14.2861 12.7017V16.1443H14.599C15.1076 16.1443 15.5379 16.5746 15.5379 17.0831C15.5379 17.6308 15.1076 18.022 14.599 18.022H11.4694C10.9218 18.022 10.5306 17.6308 10.5306 17.0831C10.5306 16.5746 10.9218 16.1443 11.4694 16.1443ZM13.0342 10.511C12.3301 10.511 11.7824 9.96333 11.7824 9.25917C11.7824 8.59413 12.3301 8.00734 13.0342 8.00734C13.6993 8.00734 14.2861 8.59413 14.2861 9.25917C14.2861 9.96333 13.6993 10.511 13.0342 10.511Z\" fill=\"currentColor\"/>"
    },
    "EPaper": {
      viewBox: "0 0 21 18",
      body: "<path d=\"M7.03267 3.0625C6.54048 3.0625 6.18892 3.44922 6.18892 3.90625V14.5938C6.18892 14.9102 6.11861 15.1914 6.01314 15.4375H16.5952C17.0522 15.4375 17.4389 15.0859 17.4389 14.5938V3.90625C17.4389 3.44922 17.0522 3.0625 16.5952 3.0625H7.03267ZM3.65767 17.125C2.25142 17.125 1.12642 16 1.12642 14.5938V4.1875C1.12642 3.73047 1.47798 3.34375 1.97017 3.34375C2.4272 3.34375 2.81392 3.73047 2.81392 4.1875V14.5938C2.81392 15.0859 3.16548 15.4375 3.65767 15.4375C4.1147 15.4375 4.50142 15.0859 4.50142 14.5938V3.90625C4.50142 2.53516 5.62642 1.375 7.03267 1.375H16.5952C17.9663 1.375 19.1264 2.53516 19.1264 3.90625V14.5938C19.1264 16 17.9663 17.125 16.5952 17.125H3.65767ZM7.31392 5.03125C7.31392 4.57422 7.66548 4.1875 8.15767 4.1875H11.5327C11.9897 4.1875 12.3764 4.57422 12.3764 5.03125V7.84375C12.3764 8.33594 11.9897 8.6875 11.5327 8.6875H8.15767C7.66548 8.6875 7.31392 8.33594 7.31392 7.84375V5.03125ZM14.3452 4.1875H15.4702C15.9272 4.1875 16.3139 4.57422 16.3139 5.03125C16.3139 5.52344 15.9272 5.875 15.4702 5.875H14.3452C13.853 5.875 13.5014 5.52344 13.5014 5.03125C13.5014 4.57422 13.853 4.1875 14.3452 4.1875ZM14.3452 7H15.4702C15.9272 7 16.3139 7.38672 16.3139 7.84375C16.3139 8.33594 15.9272 8.6875 15.4702 8.6875H14.3452C13.853 8.6875 13.5014 8.33594 13.5014 7.84375C13.5014 7.38672 13.853 7 14.3452 7ZM8.15767 9.8125H15.4702C15.9272 9.8125 16.3139 10.1992 16.3139 10.6562C16.3139 11.1484 15.9272 11.5 15.4702 11.5H8.15767C7.66548 11.5 7.31392 11.1484 7.31392 10.6562C7.31392 10.1992 7.66548 9.8125 8.15767 9.8125ZM8.15767 12.625H15.4702C15.9272 12.625 16.3139 13.0117 16.3139 13.4688C16.3139 13.9609 15.9272 14.3125 15.4702 14.3125H8.15767C7.66548 14.3125 7.31392 13.9609 7.31392 13.4688C7.31392 13.0117 7.66548 12.625 8.15767 12.625Z\" fill=\"currentColor\"/>"
    },
    "Add": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 8.156 0.844 L 8.156 6.469 L 13.781 6.469 C 14.238 6.469 14.625 6.855 14.625 7.313 C 14.625 7.805 14.238 8.156 13.781 8.156 L 8.156 8.156 L 8.156 13.781 C 8.156 14.273 7.77 14.625 7.313 14.625 C 6.82 14.625 6.469 14.273 6.469 13.781 L 6.469 8.156 L 0.844 8.156 C 0.352 8.156 0 7.805 0 7.313 C 0 6.855 0.352 6.469 0.844 6.469 L 6.469 6.469 L 6.469 0.844 C 6.469 0.387 6.82 0 7.313 0 C 7.77 0 8.156 0.387 8.156 0.844 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.688 2.688)\"/>"
    },
    "AddPlaylist": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.625 4.07812C10.625 3.62109 10.9766 3.23438 11.4688 3.23438L17.0312 3.23438C17.4883 3.23438 17.875 3.62109 17.875 4.07812C17.875 4.57031 17.4883 4.92188 17.0312 4.92188H11.4688C10.9766 4.92188 10.625 4.57031 10.625 4.07812ZM10.875 8.57812C10.875 8.12109 11.2266 7.73438 11.7188 7.73438H17.0312C17.4883 7.73438 17.875 8.12109 17.875 8.57812C17.875 9.07031 17.4883 9.42188 17.0312 9.42188H11.7188C11.2266 9.42188 10.875 9.07031 10.875 8.57812ZM2.96875 12.2344H17.0312C17.4883 12.2344 17.875 12.6211 17.875 13.0781C17.875 13.5703 17.4883 13.9219 17.0312 13.9219H2.96875C2.47656 13.9219 2.125 13.5703 2.125 13.0781C2.125 12.6211 2.47656 12.2344 2.96875 12.2344ZM2.125 17.5781C2.125 17.1211 2.47656 16.7344 2.96875 16.7344H17.0312C17.4883 16.7344 17.875 17.1211 17.875 17.5781C17.875 18.0703 17.4883 18.4219 17.0312 18.4219H2.96875C2.47656 18.4219 2.125 18.0703 2.125 17.5781Z\" fill=\"currentColor\"/><path d=\"M6.75 3.39062V6.20312H9.5625C9.89453 6.20312 10.1875 6.49609 10.1875 6.82812C10.1875 7.17969 9.89453 7.45312 9.5625 7.45312H6.75V10.2656C6.75 10.6172 6.45703 10.8906 6.125 10.8906C5.77344 10.8906 5.5 10.6172 5.5 10.2656V7.45312H2.6875C2.33594 7.45312 2.0625 7.17969 2.0625 6.82812C2.0625 6.49609 2.33594 6.20312 2.6875 6.20312H5.5V3.39062C5.5 3.05859 5.77344 2.76562 6.125 2.76562C6.45703 2.76562 6.75 3.05859 6.75 3.39062Z\" fill=\"currentColor\"/>"
    },
    "ArrowDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 6.139 15.504 L 0.233 9.316 C -0.083 8.965 -0.083 8.438 0.268 8.121 C 0.62 7.805 1.147 7.805 1.464 8.156 L 5.928 12.832 L 5.928 0.844 C 5.928 0.387 6.28 0 6.772 0 C 7.229 0 7.616 0.387 7.616 0.844 L 7.616 12.832 L 12.046 8.156 C 12.362 7.805 12.924 7.805 13.241 8.121 C 13.592 8.438 13.592 8.965 13.276 9.316 L 7.37 15.504 C 7.194 15.68 6.983 15.75 6.772 15.75 C 6.526 15.75 6.315 15.68 6.139 15.504 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.245 2.125)\"/>"
    },
    "ArrowLeft": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0.246 7.37 C 0.07 7.194 0 6.983 0 6.737 C 0 6.526 0.07 6.315 0.246 6.139 L 6.434 0.233 C 6.785 -0.083 7.313 -0.083 7.629 0.268 C 7.945 0.585 7.945 1.147 7.594 1.464 L 2.918 5.893 L 14.906 5.893 C 15.363 5.893 15.75 6.28 15.75 6.737 C 15.75 7.229 15.363 7.581 14.906 7.581 L 2.918 7.581 L 7.594 12.046 C 7.945 12.362 7.945 12.889 7.629 13.241 C 7.313 13.592 6.785 13.592 6.434 13.276 L 0.246 7.37 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.125 3.245)\"/>"
    },
    "ArrowRight": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 6 C -0.552 6 -1 6.448 -1 7 C -1 7.552 -0.552 8 0 8 L 0 7 L 0 6 Z M 14 7 L 14.707 7.707 C 15.098 7.317 15.098 6.683 14.707 6.293 L 14 7 Z M 7.707 -0.707 C 7.317 -1.098 6.683 -1.098 6.293 -0.707 C 5.902 -0.317 5.902 0.317 6.293 0.707 L 7 0 L 7.707 -0.707 Z M 6.293 13.293 C 5.902 13.683 5.902 14.317 6.293 14.707 C 6.683 15.098 7.317 15.098 7.707 14.707 L 7 14 L 6.293 13.293 Z M 0 7 L 0 8 L 14 8 L 14 7 L 14 6 L 0 6 L 0 7 Z M 7 0 L 6.293 0.707 L 13.293 7.707 L 14 7 L 14.707 6.293 L 7.707 -0.707 L 7 0 Z M 14 7 L 13.293 6.293 L 6.293 13.293 L 7 14 L 7.707 14.707 L 14.707 7.707 L 14 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 5)\"/>"
    },
    "ArrowUp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.37 0.281 L 13.276 6.469 C 13.592 6.82 13.592 7.348 13.241 7.664 C 12.889 7.98 12.362 7.98 12.046 7.629 L 7.616 2.953 L 7.616 14.906 C 7.616 15.398 7.229 15.75 6.772 15.75 C 6.28 15.75 5.928 15.398 5.928 14.906 L 5.928 2.953 L 1.464 7.629 C 1.147 7.98 0.62 7.98 0.268 7.664 C -0.083 7.348 -0.083 6.785 0.233 6.469 L 6.139 0.281 C 6.315 0.105 6.526 0 6.772 0 C 6.983 0 7.194 0.105 7.37 0.281 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.245 2.125)\"/>"
    },
    "Audio": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.723 8.086 C 2.074 7.98 2.426 7.875 2.813 7.875 C 3.727 7.875 4.5 8.648 4.5 9.563 L 4.5 14.063 C 4.5 15.012 3.727 15.75 2.813 15.75 C 1.23 15.75 0 14.52 0 12.938 L 0 9 C 0 4.043 4.008 0 9 0 C 13.957 0 18 4.043 18 9 L 18 12.938 C 18 14.52 16.734 15.75 15.188 15.75 C 14.238 15.75 13.5 15.012 13.5 14.063 L 13.5 9.563 C 13.5 8.648 14.238 7.875 15.188 7.875 C 15.539 7.875 15.926 7.98 16.242 8.086 C 15.785 4.5 12.727 1.688 9 1.688 C 5.238 1.688 2.18 4.5 1.723 8.086 Z M 1.688 10.688 L 1.688 12.938 C 1.688 13.57 2.18 14.063 2.813 14.063 L 2.813 9.563 C 2.18 9.563 1.688 10.09 1.688 10.688 Z M 16.313 10.688 C 16.313 10.09 15.785 9.563 15.188 9.563 L 15.188 14.063 C 15.785 14.063 16.313 13.57 16.313 12.938 L 16.313 10.688 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.125)\"/>"
    },
    "AvatarSizeLarge": {
      viewBox: "0 0 180 180",
      body: "<path d=\"M 180 90 C 180 139.706 139.706 180 90 180 C 40.294 180 0 139.706 0 90 C 0 40.294 40.294 0 90 0 C 139.706 0 180 40.294 180 90 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 180 90 L 179 90 C 179 139.153 139.153 179 90 179 L 90 180 L 90 181 C 140.258 181 181 140.258 181 90 L 180 90 Z M 90 180 L 90 179 C 40.847 179 1 139.153 1 90 L 0 90 L -1 90 C -1 140.258 39.742 181 90 181 L 90 180 Z M 0 90 L 1 90 C 1 40.847 40.847 1 90 1 L 90 0 L 90 -1 C 39.742 -1 -1 39.742 -1 90 L 0 90 Z M 90 0 L 90 1 C 139.153 1 179 40.847 179 90 L 180 90 L 181 90 C 181 39.742 140.258 -1 90 -1 L 90 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "AvatarSizeMedium": {
      viewBox: "0 0 64 64",
      body: "<path d=\"M 64 32 C 64 49.673 49.673 64 32 64 C 14.327 64 0 49.673 0 32 C 0 14.327 14.327 0 32 0 C 49.673 0 64 14.327 64 32 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 64 32 L 63 32 C 63 49.121 49.121 63 32 63 L 32 64 L 32 65 C 50.225 65 65 50.225 65 32 L 64 32 Z M 32 64 L 32 63 C 14.879 63 1 49.121 1 32 L 0 32 L -1 32 C -1 50.225 13.775 65 32 65 L 32 64 Z M 0 32 L 1 32 C 1 14.879 14.879 1 32 1 L 32 0 L 32 -1 C 13.775 -1 -1 13.775 -1 32 L 0 32 Z M 32 0 L 32 1 C 49.121 1 63 14.879 63 32 L 64 32 L 65 32 C 65 13.775 50.225 -1 32 -1 L 32 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "AvatarSizeSmall": {
      viewBox: "0 0 40 40",
      body: "<path d=\"M 40 20 C 40 31.046 31.046 40 20 40 C 8.954 40 0 31.046 0 20 C 0 8.954 8.954 0 20 0 C 31.046 0 40 8.954 40 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 40 20 L 39 20 C 39 30.493 30.493 39 20 39 L 20 40 L 20 41 C 31.598 41 41 31.598 41 20 L 40 20 Z M 20 40 L 20 39 C 9.507 39 1 30.493 1 20 L 0 20 L -1 20 C -1 31.598 8.402 41 20 41 L 20 40 Z M 0 20 L 1 20 C 1 9.507 9.507 1 20 1 L 20 0 L 20 -1 C 8.402 -1 -1 8.402 -1 20 L 0 20 Z M 20 0 L 20 1 C 30.493 1 39 9.507 39 20 L 40 20 L 41 20 C 41 8.402 31.598 -1 20 -1 L 20 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "BackwardStep": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 9.387 13.254 L 2.637 7.629 L 2.25 7.277 L 2.25 12.375 C 2.25 13.008 1.723 13.5 1.125 13.5 C 0.492 13.5 0 13.008 0 12.375 L 0 1.125 C 0 0.527 0.492 0 1.125 0 C 1.723 0 2.25 0.527 2.25 1.125 L 2.25 6.223 L 2.637 5.906 L 9.387 0.281 C 9.738 0 10.195 -0.07 10.582 0.105 C 10.969 0.316 11.25 0.703 11.25 1.125 L 11.25 12.375 C 11.25 12.832 10.969 13.219 10.582 13.395 C 10.195 13.605 9.738 13.535 9.387 13.254 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.375 3.241)\"/>"
    },
    "Bell": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.889 0 C 8.487 0 9.014 0.527 9.014 1.125 L 9.014 1.828 C 11.58 2.32 13.514 4.605 13.514 7.313 L 13.514 8.227 C 13.514 9.809 14.041 11.355 15.026 12.621 L 15.553 13.254 C 15.764 13.535 15.799 13.887 15.659 14.168 C 15.518 14.449 15.237 14.625 14.92 14.625 L 0.858 14.625 C 0.506 14.625 0.225 14.449 0.084 14.168 C -0.056 13.887 -0.021 13.535 0.19 13.254 L 0.717 12.621 C 1.702 11.355 2.264 9.809 2.264 8.227 L 2.264 7.313 C 2.264 4.605 4.198 2.32 6.764 1.828 L 6.764 1.125 C 6.764 0.527 7.256 0 7.889 0 Z M 7.889 3.375 C 5.709 3.375 3.952 5.168 3.952 7.313 L 3.952 8.227 C 3.952 9.914 3.459 11.531 2.545 12.938 L 13.198 12.938 C 12.284 11.531 11.827 9.914 11.827 8.227 L 11.827 7.313 C 11.827 5.168 10.034 3.375 7.889 3.375 Z M 10.139 15.75 C 10.139 16.348 9.893 16.945 9.471 17.367 C 9.049 17.789 8.487 18 7.889 18 C 7.291 18 6.694 17.789 6.272 17.367 C 5.85 16.945 5.639 16.348 5.639 15.75 L 10.139 15.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.129 1)\"/>"
    },
    "BellSlash": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.359 0.211 L 6.563 4.254 C 7.371 3.023 8.637 2.109 10.148 1.828 L 10.148 1.125 C 10.148 0.527 10.641 0 11.273 0 C 11.871 0 12.398 0.527 12.398 1.125 L 12.398 1.828 C 14.965 2.32 16.898 4.605 16.898 7.313 L 16.898 8.227 C 16.898 9.809 17.426 11.355 18.41 12.621 L 18.938 13.254 C 19.113 13.5 19.184 13.816 19.078 14.063 L 22.172 16.523 C 22.559 16.805 22.629 17.332 22.313 17.684 C 22.031 18.07 21.504 18.141 21.152 17.824 L 0.34 1.512 C -0.047 1.23 -0.117 0.703 0.199 0.352 C 0.481 -0.035 1.008 -0.105 1.359 0.211 Z M 7.898 5.309 L 15.844 11.531 C 15.422 10.512 15.211 9.387 15.211 8.227 L 15.211 7.313 C 15.211 5.168 13.418 3.375 11.273 3.375 C 9.832 3.375 8.566 4.148 7.898 5.309 Z M 14.297 14.625 L 4.242 14.625 C 3.891 14.625 3.609 14.449 3.469 14.168 C 3.328 13.887 3.363 13.535 3.574 13.254 L 4.102 12.621 C 5.086 11.355 5.648 9.809 5.648 8.227 L 5.648 7.84 L 7.266 9.105 C 7.125 10.477 6.668 11.813 5.93 12.938 L 12.152 12.938 L 14.297 14.625 Z M 13.523 15.75 C 13.523 16.348 13.277 16.945 12.856 17.367 C 12.434 17.789 11.871 18 11.273 18 C 10.676 18 10.078 17.789 9.656 17.367 C 9.234 16.945 9.023 16.348 9.023 15.75 L 13.523 15.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.256 0.988)\"/>"
    },
    "Button13VariantOfferStateDisableSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantOfferStateEnableSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantOfferStateFocusSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 71 0 C 83.15 0 93 9.85 93 22 L 93 22 C 93 34.15 83.15 44 71 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(93,78,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"rgb(93,78,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(93,78,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantOfferStateHoverSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantOfferStatePressSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateDisableSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateDisableSize2": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateDisableSize3": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateDisableSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateDisableSize5": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPremiumStateEnableSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateEnableSize2": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateEnableSize3": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(176,158,81)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateEnableSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(176,158,81)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateEnableSize5": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(176,158,81)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPremiumStateFocusSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 0 22 M 44 22 M 44 22 M 0 22 M 22 0 M 44 22 M 22 44 M 0 22 M 22 44 L 22 42 C 10.954 42 2 33.046 2 22 L 0 22 L -2 22 C -2 35.255 8.745 46 22 46 L 22 44 Z M 44 22 L 42 22 C 42 33.046 33.046 42 22 42 L 22 44 L 22 46 C 35.255 46 46 35.255 46 22 L 44 22 Z M 22 0 L 22 2 C 33.046 2 42 10.954 42 22 L 44 22 L 46 22 C 46 8.745 35.255 -2 22 -2 L 22 0 Z M 22 0 L 22 -2 C 8.745 -2 -2 8.745 -2 22 L 0 22 L 2 22 C 2 10.954 10.954 2 22 2 L 22 0 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(66,58,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateFocusSize2": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 71 0 C 83.15 0 93 9.85 93 22 L 93 22 C 93 34.15 83.15 44 71 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(66,58,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"rgb(66,58,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(66,58,26)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateFocusSize3": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateFocusSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateFocusSize5": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPremiumStateHoverSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateHoverSize2": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateHoverSize3": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 0 L 44 0 L 44 44 L 0 44 L 0 0 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateHoverSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStateHoverSize5": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPremiumStatePressSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStatePressSize2": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStatePressSize3": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStatePressSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPremiumStatePressSize5": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPrimaryStateDisableSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateDisableSize2": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateDisableSize3": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPrimaryStateDisableSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateDisableSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateEnableSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateEnableSize2": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateEnableSize3": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(147,0,37)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPrimaryStateEnableSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(147,0,37)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateEnableSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(147,0,37)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateEnableSize6": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(147,0,37)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateFocusSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 0 22 M 44 22 M 44 22 M 0 22 M 22 0 M 44 22 M 22 44 M 0 22 M 22 44 L 22 42 C 10.954 42 2 33.046 2 22 L 0 22 L -2 22 C -2 35.255 8.745 46 22 46 L 22 44 Z M 44 22 L 42 22 C 42 33.046 33.046 42 22 42 L 22 44 L 22 46 C 35.255 46 46 35.255 46 22 L 44 22 Z M 22 0 L 22 2 C 33.046 2 42 10.954 42 22 L 44 22 L 46 22 C 46 8.745 35.255 -2 22 -2 L 22 0 Z M 22 0 L 22 -2 C 8.745 -2 -2 8.745 -2 22 L 0 22 L 2 22 C 2 10.954 10.954 2 22 2 L 22 0 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateFocusSize2": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 71 0 C 83.15 0 93 9.85 93 22 L 93 22 C 93 34.15 83.15 44 71 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateFocusSize3": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPrimaryStateFocusSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateFocusSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateHoverSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateHoverSize2": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateHoverSize3": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPrimaryStateHoverSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStateHoverSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStatePressSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStatePressSize2": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStatePressSize3": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantPrimaryStatePressSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantPrimaryStatePressSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateDisableSize": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateDisableSize2": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateDisableSize3": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantSecondaryStateDisableSize4": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateDisableSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(206,206,205)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(115,115,112)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateEnableSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateEnableSize2": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(227,224,206)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantSecondaryStateEnableSize3": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(227,224,206)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateEnableSize4": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateEnableSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(227,224,206)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateFocusSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 0 22 M 44 22 M 44 22 M 0 22 M 22 0 M 44 22 M 22 44 M 0 22 M 22 44 L 22 42 C 10.954 42 2 33.046 2 22 L 0 22 L -2 22 C -2 35.255 8.745 46 22 46 L 22 44 Z M 44 22 L 42 22 C 42 33.046 33.046 42 22 42 L 22 44 L 22 46 C 35.255 46 46 35.255 46 22 L 44 22 Z M 22 0 L 22 2 C 33.046 2 42 10.954 42 22 L 44 22 L 46 22 C 46 8.745 35.255 -2 22 -2 L 22 0 Z M 22 0 L 22 -2 C 8.745 -2 -2 8.745 -2 22 L 0 22 L 2 22 C 2 10.954 10.954 2 22 2 L 22 0 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateFocusSize2": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantSecondaryStateFocusSize3": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateFocusSize4": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 71 0 C 83.15 0 93 9.85 93 22 L 93 22 C 93 34.15 83.15 44 71 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(250,250,250)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(114,0,27)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateFocusSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateHoverSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateHoverSize2": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantSecondaryStateHoverSize3": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateHoverSize4": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStateHoverSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 0 L 44 0 L 44 44 L 0 44 L 0 0 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStatePressSize": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStatePressSize2": {
      viewBox: "0 0 93 34",
      body: "<path d=\"M 0 17 C 0 7.611 7.611 0 17 0 L 76 0 C 85.389 0 93 7.611 93 17 L 93 17 C 93 26.389 85.389 34 76 34 L 17 34 C 7.611 34 0 26.389 0 17 L 0 17 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 11) matrix(1 0 0 1 0.742 0)\"/><path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 69 11) matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Button13VariantSecondaryStatePressSize3": {
      viewBox: "0 0 125 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 103 0 C 115.15 0 125 9.85 125 22 L 125 22 C 125 34.15 115.15 44 103 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 16 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 89 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStatePressSize4": {
      viewBox: "0 0 93 44",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 37 18 L 37 17 L 0 17 L 0 18 L 0 19 L 37 19 L 37 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 28 13)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 73 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Button13VariantSecondaryStatePressSize5": {
      viewBox: "0 0 44 44",
      body: "<path d=\"M 0 22 C 0 9.85 9.85 0 22 0 L 22 0 C 34.15 0 44 9.85 44 22 L 44 22 C 44 34.15 34.15 44 22 44 L 22 44 C 9.85 44 0 34.15 0 22 L 0 22 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 12) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "CheckCircle": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.02 1.875 C 7.09 1.875 4.434 3.438 2.949 5.938 C 1.504 8.477 1.504 11.563 2.949 14.063 C 4.434 16.602 7.09 18.125 10.02 18.125 C 12.91 18.125 15.566 16.602 17.051 14.063 C 18.496 11.563 18.496 8.477 17.051 5.938 C 15.566 3.438 12.91 1.875 10.02 1.875 Z M 10.02 20 C 6.426 20 3.145 18.125 1.348 15 C -0.449 11.914 -0.449 8.125 1.348 5 C 3.145 1.914 6.426 0 10.02 0 C 13.574 0 16.855 1.914 18.652 5 C 20.449 8.125 20.449 11.914 18.652 15 C 16.855 18.125 13.574 20 10.02 20 Z M 14.434 8.164 L 9.434 13.164 C 9.043 13.555 8.457 13.555 8.105 13.164 L 5.605 10.664 C 5.215 10.313 5.215 9.727 5.605 9.375 C 5.957 8.984 6.543 8.984 6.934 9.375 L 8.77 11.211 L 13.105 6.875 C 13.457 6.484 14.043 6.484 14.434 6.875 C 14.785 7.227 14.785 7.813 14.434 8.164 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "ChevronDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.014 8.183 L 0.264 1.433 C -0.088 1.116 -0.088 0.589 0.264 0.237 C 0.58 -0.079 1.107 -0.079 1.459 0.237 L 7.611 6.425 L 13.764 0.272 C 14.08 -0.079 14.607 -0.079 14.959 0.272 C 15.275 0.589 15.275 1.116 14.959 1.433 L 8.174 8.183 C 7.857 8.534 7.33 8.534 7.014 8.183 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.402 5.777)\"/>"
    },
    "ChevronLeft": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0.234 6.203 L 6.234 0.234 C 6.516 -0.078 6.984 -0.078 7.297 0.234 C 7.578 0.516 7.578 0.984 7.297 1.266 L 1.797 6.734 L 7.266 12.234 C 7.578 12.516 7.578 12.984 7.266 13.266 C 6.984 13.578 6.516 13.578 6.234 13.266 L 0.234 7.266 C -0.078 6.984 -0.078 6.516 0.234 6.203 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6.246 3.250)\"/>"
    },
    "ChevronRight": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 8.209 6.979 C 8.525 7.33 8.525 7.857 8.209 8.174 L 1.459 14.924 C 1.107 15.275 0.58 15.275 0.264 14.924 C -0.088 14.607 -0.088 14.08 0.264 13.764 L 6.416 7.611 L 0.264 1.424 C -0.088 1.107 -0.088 0.58 0.264 0.264 C 0.58 -0.088 1.107 -0.088 1.424 0.264 L 8.209 6.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.777 2.406)\"/>"
    },
    "ChevronUp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.014 0.237 C 7.33 -0.079 7.857 -0.079 8.174 0.237 L 14.959 6.987 C 15.275 7.339 15.275 7.866 14.959 8.183 C 14.607 8.534 14.08 8.534 13.764 8.183 L 7.611 2.03 L 1.459 8.183 C 1.107 8.534 0.58 8.534 0.264 8.183 C -0.088 7.866 -0.088 7.339 0.264 7.022 L 7.014 0.237 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.402 5.777)\"/>"
    },
    "ChevronUpDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.005 17.235 C 6.688 17.481 6.231 17.481 5.95 17.235 L 0.325 12.735 C -0.062 12.454 -0.097 11.927 0.185 11.54 C 0.466 11.188 0.993 11.118 1.38 11.435 L 6.477 15.513 L 11.575 11.435 C 11.927 11.118 12.454 11.188 12.735 11.54 C 13.017 11.927 12.981 12.454 12.595 12.735 L 6.97 17.235 L 7.005 17.235 Z M 12.63 4.685 C 12.981 4.966 13.052 5.493 12.735 5.845 C 12.454 6.231 11.927 6.267 11.575 5.985 L 6.477 1.907 L 1.38 5.985 C 0.993 6.267 0.466 6.231 0.185 5.845 C -0.097 5.493 -0.062 4.966 0.325 4.685 L 5.95 0.185 C 6.231 -0.062 6.688 -0.062 7.005 0.185 L 12.63 4.685 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.531 1.290)\"/>"
    },
    "Close": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 11.021 1.433 L 6.803 5.651 L 10.986 9.835 C 11.338 10.151 11.338 10.679 10.986 10.995 C 10.67 11.347 10.143 11.347 9.826 10.995 L 5.607 6.812 L 1.424 10.995 C 1.107 11.347 0.58 11.347 0.264 10.995 C -0.088 10.679 -0.088 10.151 0.264 9.8 L 4.447 5.616 L 0.264 1.433 C -0.088 1.116 -0.088 0.589 0.264 0.237 C 0.58 -0.079 1.107 -0.079 1.459 0.237 L 5.643 4.456 L 9.826 0.272 C 10.143 -0.079 10.67 -0.079 11.021 0.272 C 11.338 0.589 11.338 1.116 11.021 1.433 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.371 4.371)\"/>"
    },
    "Collection": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.688 1.688 L 1.688 16.313 L 3.938 16.313 L 3.938 1.723 L 1.688 1.688 Z M 4.781 17.789 C 4.5 17.93 4.219 18 3.938 18 L 1.688 18 C 0.738 18 0 17.262 0 16.313 L 0 1.688 C 0 0.773 0.738 0 1.688 0 L 3.938 0 C 4.219 0 4.5 0.105 4.781 0.246 C 5.027 0.105 5.309 0 5.625 0 L 7.875 0 C 8.578 0 9.211 0.457 9.457 1.125 C 9.633 0.879 9.879 0.738 10.195 0.668 L 12.27 0.07 C 13.148 -0.176 14.063 0.352 14.273 1.266 L 15.117 4.5 L 17.297 12.902 L 17.93 15.328 C 18.141 16.207 17.648 17.121 16.77 17.367 L 14.695 17.965 C 13.816 18.211 12.902 17.648 12.691 16.77 L 11.848 13.535 L 9.668 5.133 L 9.563 4.676 L 9.563 16.313 C 9.563 17.262 8.789 18 7.875 18 L 5.625 18 C 5.309 18 5.027 17.93 4.781 17.789 Z M 5.625 16.313 L 7.875 16.313 L 7.875 1.688 L 5.625 1.688 L 5.625 16.313 Z M 10.688 2.285 L 14.309 16.313 L 16.313 15.75 L 12.656 1.723 L 10.688 2.285 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 0.989)\"/>"
    },
    "Delete": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 6.223 1.688 C 6.117 1.688 6.047 1.758 5.977 1.828 L 5.309 2.813 L 10.406 2.813 L 9.738 1.828 C 9.703 1.758 9.598 1.688 9.492 1.688 L 6.223 1.688 Z M 12.445 2.813 L 14.906 2.813 C 15.363 2.813 15.75 3.199 15.75 3.656 C 15.75 4.148 15.363 4.5 14.906 4.5 L 14.484 4.5 L 13.641 15.926 C 13.535 17.121 12.586 18 11.391 18 L 4.324 18 C 3.129 18 2.18 17.121 2.074 15.926 L 1.23 4.5 L 0.844 4.5 C 0.352 4.5 0 4.148 0 3.656 C 0 3.199 0.352 2.813 0.844 2.813 L 3.27 2.813 L 4.57 0.879 C 4.922 0.352 5.555 0 6.223 0 L 9.492 0 C 10.16 0 10.793 0.352 11.145 0.879 L 12.445 2.813 Z M 12.797 4.5 L 2.918 4.5 L 3.762 15.82 C 3.797 16.102 4.043 16.313 4.324 16.313 L 11.391 16.313 C 11.672 16.313 11.918 16.102 11.953 15.82 L 12.797 4.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.125 1)\"/>"
    },
    "Dowload": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 9.018 1.688 C 6.381 1.688 3.99 3.094 2.654 5.344 C 1.354 7.629 1.354 10.406 2.654 12.656 C 3.99 14.941 6.381 16.313 9.018 16.313 C 11.619 16.313 14.01 14.941 15.346 12.656 C 16.646 10.406 16.646 7.629 15.346 5.344 C 14.01 3.094 11.619 1.688 9.018 1.688 Z M 9.018 18 C 5.783 18 2.83 16.313 1.213 13.5 C -0.404 10.723 -0.404 7.313 1.213 4.5 C 2.83 1.723 5.783 0 9.018 0 C 12.217 0 15.17 1.723 16.787 4.5 C 18.404 7.313 18.404 10.723 16.787 13.5 C 15.17 16.313 12.217 18 9.018 18 Z M 12.709 10.16 L 9.615 13.254 C 9.264 13.605 8.736 13.605 8.42 13.254 L 5.326 10.16 C 4.975 9.844 4.975 9.316 5.326 9 C 5.643 8.648 6.17 8.648 6.521 9 L 8.174 10.652 L 8.174 5.344 C 8.174 4.887 8.525 4.5 9.018 4.5 C 9.475 4.5 9.861 4.887 9.861 5.344 L 9.861 10.652 L 11.514 9 C 11.83 8.648 12.357 8.648 12.674 9 C 13.025 9.316 13.025 9.844 12.674 10.16 L 12.709 10.16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "DropdownItemStateDisableVariantDefault": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateDisableVariantInvert": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateEnableVariantDefault": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateEnableVariantInvert": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateFocusVariantDefault": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 0 0 L 250.5 0 L 250.5 48 L 0 48 L 0 0 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateFocusVariantInvert": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 0 0 L 250.5 0 L 250.5 48 L 0 48 L 0 0 Z\" fill=\"rgb(64,64,62)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateHoverVariantDefault": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 0 0 L 250.5 0 L 250.5 48 L 0 48 L 0 0 Z\" fill=\"rgb(189,185,158)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "DropdownItemStateHoverVariantInvert": {
      viewBox: "0 0 250.500 48",
      body: "<path d=\"M 0 0 L 250.5 0 L 250.5 48 L 0 48 L 0 0 Z\" fill=\"rgb(64,64,62)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Edit": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.278 12.647 C 1.383 12.296 1.559 11.944 1.77 11.663 L 1.77 11.628 L 1.805 11.628 C 1.876 11.522 1.981 11.417 2.051 11.347 L 12.739 0.659 C 13.618 -0.22 15.059 -0.22 15.938 0.659 L 17.309 2.03 C 17.415 2.136 17.52 2.276 17.59 2.382 C 18.188 3.261 18.083 4.456 17.309 5.229 L 6.622 15.917 C 6.587 15.952 6.516 15.987 6.481 16.058 C 6.446 16.093 6.376 16.128 6.34 16.163 L 6.34 16.198 L 6.305 16.198 C 6.024 16.409 5.672 16.585 5.321 16.69 L 2.579 17.499 L 1.067 17.956 C 0.786 18.026 0.469 17.956 0.258 17.71 C 0.012 17.499 -0.058 17.183 0.047 16.901 L 0.469 15.39 L 1.278 12.647 Z M 13.477 6.671 L 11.297 4.491 L 4.758 11.03 L 5.18 12.788 L 6.938 13.21 L 13.477 6.671 Z M 3.422 12.577 L 3.001 12.858 C 2.965 12.929 2.93 13.034 2.895 13.14 L 2.649 13.948 L 2.087 15.882 L 4.02 15.319 L 4.829 15.073 C 4.934 15.038 5.04 15.003 5.11 14.968 L 5.391 14.581 L 4.301 14.3 C 3.985 14.229 3.739 13.983 3.669 13.667 L 3.422 12.577 Z M 11.087 7.655 L 7.712 11.03 C 7.501 11.241 7.114 11.241 6.903 11.03 C 6.692 10.819 6.692 10.468 6.903 10.257 L 10.278 6.882 C 10.489 6.636 10.876 6.636 11.087 6.882 C 11.297 7.093 11.297 7.444 11.087 7.655 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.013 1.009)\"/>"
    },
    "Envelope": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 2.25 1.688 C 1.934 1.688 1.688 1.969 1.688 2.25 L 1.688 3.059 L 7.734 8.016 C 8.473 8.613 9.492 8.613 10.23 8.016 L 16.313 3.059 L 16.313 2.25 C 16.313 1.969 16.031 1.688 15.75 1.688 L 2.25 1.688 Z M 1.688 5.238 L 1.688 11.25 C 1.688 11.566 1.934 11.813 2.25 11.813 L 15.75 11.813 C 16.031 11.813 16.313 11.566 16.313 11.25 L 16.313 5.238 L 11.32 9.316 C 9.949 10.441 8.016 10.441 6.68 9.316 L 1.688 5.238 Z M 0 2.25 C 0 1.02 0.984 0 2.25 0 L 15.75 0 C 16.98 0 18 1.02 18 2.25 L 18 11.25 C 18 12.516 16.98 13.5 15.75 13.5 L 2.25 13.5 C 0.984 13.5 0 12.516 0 11.25 L 0 2.25 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.250)\"/>"
    },
    "Error": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 15 C 10.283 15 10.521 14.904 10.713 14.713 C 10.904 14.521 11 14.283 11 14 C 11 13.717 10.904 13.479 10.713 13.288 C 10.521 13.096 10.283 13 10 13 C 9.717 13 9.479 13.096 9.288 13.288 C 9.096 13.479 9 13.717 9 14 C 9 14.283 9.096 14.521 9.288 14.713 C 9.479 14.904 9.717 15 10 15 Z M 9 11 L 11 11 L 11 5 L 9 5 L 9 11 Z M 10 20 C 8.617 20 7.317 19.737 6.1 19.212 C 4.883 18.688 3.825 17.975 2.925 17.075 C 2.025 16.175 1.313 15.117 0.788 13.9 C 0.262 12.683 0 11.383 0 10 C 0 8.617 0.262 7.317 0.788 6.1 C 1.313 4.883 2.025 3.825 2.925 2.925 C 3.825 2.025 4.883 1.313 6.1 0.788 C 7.317 0.262 8.617 0 10 0 C 11.383 0 12.683 0.262 13.9 0.788 C 15.117 1.313 16.175 2.025 17.075 2.925 C 17.975 3.825 18.688 4.883 19.212 6.1 C 19.737 7.317 20 8.617 20 10 C 20 11.383 19.737 12.683 19.212 13.9 C 18.688 15.117 17.975 16.175 17.075 17.075 C 16.175 17.975 15.117 18.688 13.9 19.212 C 12.683 19.737 11.383 20 10 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "Expand": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.371 6.434 L 15.117 1.688 L 12.094 1.688 C 11.602 1.688 11.25 1.336 11.25 0.844 C 11.25 0.387 11.602 0 12.094 0 L 17.121 0 C 17.613 0 17.965 0.387 17.965 0.844 L 17.965 5.906 C 17.965 6.398 17.613 6.75 17.121 6.75 C 16.664 6.75 16.277 6.398 16.277 5.906 L 16.277 2.883 L 11.531 7.629 C 11.215 7.98 10.688 7.98 10.371 7.629 C 10.02 7.313 10.02 6.785 10.371 6.434 Z M 7.629 11.566 L 2.848 16.313 L 5.906 16.313 C 6.363 16.313 6.75 16.699 6.75 17.156 C 6.75 17.648 6.363 18 5.906 18 L 0.844 18 C 0.352 18 0 17.648 0 17.156 L 0 12.094 C 0 11.637 0.352 11.25 0.844 11.25 C 1.301 11.25 1.688 11.637 1.688 12.094 L 1.688 15.152 L 6.434 10.406 C 6.75 10.055 7.277 10.055 7.629 10.406 C 7.945 10.723 7.945 11.25 7.629 11.566 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.018 1)\"/>"
    },
    "ExternalLink": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.688 0.844 C 10.688 0.387 11.039 0 11.531 0 L 17.121 0 C 17.613 0 17.965 0.387 17.965 0.844 L 17.965 6.469 C 17.965 6.961 17.613 7.313 17.121 7.313 C 16.664 7.313 16.277 6.961 16.277 6.469 L 16.277 2.883 L 8.438 10.723 C 8.121 11.074 7.594 11.074 7.277 10.723 C 6.926 10.406 6.926 9.879 7.277 9.527 L 15.117 1.688 L 11.531 1.688 C 11.039 1.688 10.688 1.336 10.688 0.844 Z M 2.531 1.125 L 7.031 1.125 C 7.488 1.125 7.875 1.512 7.875 1.969 C 7.875 2.461 7.488 2.813 7.031 2.813 L 2.531 2.813 C 2.039 2.813 1.688 3.199 1.688 3.656 L 1.688 15.469 C 1.688 15.961 2.039 16.313 2.531 16.313 L 14.344 16.313 C 14.801 16.313 15.188 15.961 15.188 15.469 L 15.188 10.969 C 15.188 10.512 15.539 10.125 16.031 10.125 C 16.488 10.125 16.875 10.512 16.875 10.969 L 16.875 15.469 C 16.875 16.875 15.715 18 14.344 18 L 2.531 18 C 1.125 18 0 16.875 0 15.469 L 0 3.656 C 0 2.285 1.125 1.125 2.531 1.125 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.018 1)\"/>"
    },
    "Eye": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.134 1.688 C 7.813 1.688 5.95 2.742 4.509 4.078 C 3.138 5.344 2.224 6.82 1.731 7.875 C 2.224 8.93 3.138 10.441 4.509 11.707 C 5.95 13.043 7.813 14.063 10.134 14.063 C 12.419 14.063 14.282 13.043 15.724 11.707 C 17.095 10.441 18.044 8.93 18.501 7.875 C 18.044 6.82 17.095 5.344 15.759 4.078 C 14.282 2.742 12.419 1.688 10.134 1.688 Z M 3.349 2.848 C 5.001 1.301 7.286 0 10.134 0 C 12.946 0 15.231 1.301 16.884 2.848 C 18.536 4.395 19.626 6.188 20.153 7.453 C 20.259 7.734 20.259 8.051 20.153 8.332 C 19.626 9.563 18.536 11.391 16.884 12.938 C 15.231 14.484 12.946 15.75 10.134 15.75 C 7.286 15.75 5.001 14.484 3.349 12.938 C 1.696 11.391 0.606 9.563 0.079 8.332 C -0.026 8.051 -0.026 7.734 0.079 7.453 C 0.606 6.188 1.696 4.359 3.349 2.848 Z M 10.134 10.688 C 11.681 10.688 12.946 9.457 12.946 7.875 C 12.946 6.328 11.681 5.063 10.134 5.063 C 10.099 5.063 10.063 5.063 10.063 5.063 C 10.099 5.273 10.134 5.449 10.134 5.625 C 10.134 6.891 9.114 7.875 7.884 7.875 C 7.673 7.875 7.497 7.875 7.321 7.805 C 7.321 7.84 7.321 7.875 7.321 7.875 C 7.321 9.457 8.552 10.688 10.134 10.688 Z M 10.134 3.375 C 11.716 3.375 13.192 4.254 14.001 5.625 C 14.81 7.031 14.81 8.754 14.001 10.125 C 13.192 11.531 11.716 12.375 10.134 12.375 C 8.517 12.375 7.04 11.531 6.231 10.125 C 5.423 8.754 5.423 7.031 6.231 5.625 C 7.04 4.254 8.517 3.375 10.134 3.375 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -0.116 2.125)\"/>"
    },
    "EyeSlash": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.359 0.199 L 5.297 3.258 C 6.879 2.063 8.848 1.113 11.273 1.113 C 14.086 1.113 16.371 2.414 18.023 3.961 C 19.676 5.473 20.766 7.301 21.293 8.566 C 21.398 8.848 21.398 9.164 21.293 9.445 C 20.836 10.57 19.887 12.188 18.481 13.594 L 22.172 16.512 C 22.559 16.793 22.629 17.32 22.313 17.672 C 22.031 18.059 21.504 18.129 21.152 17.813 L 0.34 1.5 C -0.047 1.219 -0.117 0.691 0.199 0.34 C 0.481 -0.047 1.008 -0.117 1.359 0.199 Z M 6.668 4.348 L 8.285 5.613 C 9.094 4.91 10.113 4.488 11.273 4.488 C 13.734 4.488 15.773 6.527 15.773 8.988 C 15.773 9.762 15.598 10.465 15.246 11.063 L 17.145 12.539 C 18.375 11.344 19.219 9.973 19.641 8.988 C 19.184 7.934 18.234 6.457 16.863 5.191 C 15.422 3.856 13.559 2.801 11.273 2.801 C 9.481 2.801 7.969 3.434 6.668 4.348 Z M 13.875 10.008 C 14.016 9.691 14.086 9.34 14.086 8.988 C 14.086 7.441 12.82 6.176 11.273 6.176 C 11.238 6.176 11.203 6.176 11.203 6.176 C 11.238 6.387 11.273 6.563 11.273 6.738 C 11.273 7.125 11.168 7.441 11.027 7.758 L 13.875 10.008 Z M 15.703 15.738 C 14.402 16.441 12.926 16.863 11.273 16.863 C 8.426 16.863 6.141 15.598 4.488 14.051 C 2.836 12.504 1.746 10.676 1.219 9.445 C 1.113 9.164 1.113 8.848 1.219 8.566 C 1.57 7.758 2.133 6.738 2.941 5.684 L 4.242 6.738 C 3.609 7.547 3.152 8.356 2.871 8.988 C 3.363 10.043 4.277 11.555 5.648 12.82 C 7.09 14.156 8.953 15.176 11.273 15.176 C 12.328 15.176 13.313 14.965 14.227 14.578 L 15.703 15.738 Z M 12.609 13.313 C 12.188 13.418 11.731 13.488 11.238 13.488 C 8.777 13.488 6.738 11.484 6.738 8.988 C 6.738 8.918 6.773 8.813 6.773 8.707 L 8.742 10.254 C 9.094 10.992 9.797 11.555 10.641 11.731 L 12.609 13.313 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.256 0.994)\"/>"
    },
    "Facebook": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 2.32 10.547 L 0 10.547 L 0 7.102 L 2.32 7.102 L 2.32 5.625 C 2.32 1.793 4.043 0 7.805 0 C 8.508 0 9.738 0.141 10.23 0.281 L 10.23 3.41 C 9.984 3.375 9.527 3.375 8.93 3.375 C 7.102 3.375 6.398 4.078 6.398 5.871 L 6.398 7.102 L 10.055 7.102 L 9.422 10.547 L 6.398 10.547 L 6.398 18 L 2.32 18 L 2.32 10.547 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.885 1)\"/>"
    },
    "Filters": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0 14.063 C 0 13.605 0.352 13.219 0.844 13.219 L 2.918 13.219 C 3.27 12.094 4.359 11.25 5.625 11.25 C 6.855 11.25 7.945 12.094 8.297 13.219 L 17.156 13.219 C 17.613 13.219 18 13.605 18 14.063 C 18 14.555 17.613 14.906 17.156 14.906 L 8.297 14.906 C 7.945 16.066 6.855 16.875 5.625 16.875 C 4.359 16.875 3.27 16.066 2.918 14.906 L 0.844 14.906 C 0.352 14.906 0 14.555 0 14.063 Z M 4.5 14.063 C 4.5 14.695 4.992 15.188 5.625 15.188 C 6.223 15.188 6.75 14.695 6.75 14.063 C 6.75 13.465 6.223 12.938 5.625 12.938 C 4.992 12.938 4.5 13.465 4.5 14.063 Z M 11.25 8.438 C 11.25 9.07 11.742 9.563 12.375 9.563 C 12.973 9.563 13.5 9.07 13.5 8.438 C 13.5 7.84 12.973 7.313 12.375 7.313 C 11.742 7.313 11.25 7.84 11.25 8.438 Z M 12.375 5.625 C 13.605 5.625 14.695 6.469 15.047 7.594 L 17.156 7.594 C 17.613 7.594 18 7.98 18 8.438 C 18 8.93 17.613 9.281 17.156 9.281 L 15.047 9.281 C 14.695 10.441 13.605 11.25 12.375 11.25 C 11.109 11.25 10.02 10.441 9.668 9.281 L 0.844 9.281 C 0.352 9.281 0 8.93 0 8.438 C 0 7.98 0.352 7.594 0.844 7.594 L 9.668 7.594 C 10.02 6.469 11.109 5.625 12.375 5.625 Z M 6.75 3.938 C 7.348 3.938 7.875 3.445 7.875 2.813 C 7.875 2.215 7.348 1.688 6.75 1.688 C 6.117 1.688 5.625 2.215 5.625 2.813 C 5.625 3.445 6.117 3.938 6.75 3.938 Z M 9.422 1.969 L 17.156 1.969 C 17.613 1.969 18 2.355 18 2.813 C 18 3.305 17.613 3.656 17.156 3.656 L 9.422 3.656 C 9.07 4.816 7.98 5.625 6.75 5.625 C 5.484 5.625 4.395 4.816 4.043 3.656 L 0.844 3.656 C 0.352 3.656 0 3.305 0 2.813 C 0 2.355 0.352 1.969 0.844 1.969 L 4.043 1.969 C 4.395 0.844 5.484 0 6.75 0 C 7.98 0 9.07 0.844 9.422 1.969 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.563)\"/>"
    },
    "Folder": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0 2.25 C 0 1.02 0.984 0 2.25 0 L 6.891 0 C 7.559 0 8.191 0.281 8.684 0.773 L 10.16 2.25 L 15.75 2.25 C 16.98 2.25 18 3.27 18 4.5 L 18 13.5 C 18 14.766 16.98 15.75 15.75 15.75 L 2.25 15.75 C 0.984 15.75 0 14.766 0 13.5 L 0 2.25 Z M 2.25 1.688 C 1.934 1.688 1.688 1.969 1.688 2.25 L 1.688 13.5 C 1.688 13.816 1.934 14.063 2.25 14.063 L 15.75 14.063 C 16.031 14.063 16.313 13.816 16.313 13.5 L 16.313 4.5 C 16.313 4.219 16.031 3.938 15.75 3.938 L 10.055 3.938 C 9.703 3.938 9.316 3.797 9.07 3.551 L 7.488 1.934 C 7.313 1.793 7.102 1.688 6.891 1.688 L 2.25 1.688 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.125)\"/>"
    },
    "ForwardStep": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.828 13.254 C 1.512 13.535 1.02 13.605 0.633 13.395 C 0.246 13.219 0 12.832 0 12.375 L 0 1.125 C 0 0.703 0.246 0.316 0.633 0.105 C 1.02 -0.07 1.477 0 1.828 0.281 L 8.578 5.906 L 9 6.223 L 9 1.125 C 9 0.527 9.492 0 10.125 0 C 10.723 0 11.25 0.527 11.25 1.125 L 11.25 12.375 C 11.25 13.008 10.723 13.5 10.125 13.5 C 9.492 13.5 9 13.008 9 12.375 L 9 7.277 L 1.828 13.254 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.375 3.241)\"/>"
    },
    "Google": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0 0 L 20 0 L 20 20 L 0 20 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "Heart": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.91 14.972 L 7.84 14.866 L 1.688 9.171 C 0.598 8.151 0 6.745 0 5.269 L 0 5.163 C 0 2.702 1.758 0.558 4.184 0.101 C 5.555 -0.181 6.961 0.136 8.121 0.944 C 8.438 1.155 8.719 1.437 9 1.718 C 9.141 1.577 9.281 1.401 9.457 1.261 C 9.598 1.155 9.738 1.05 9.879 0.944 C 11.004 0.136 12.41 -0.181 13.781 0.101 C 16.242 0.558 18 2.702 18 5.163 L 18 5.269 C 18 6.745 17.367 8.151 16.277 9.171 L 10.125 14.866 L 10.055 14.972 C 9.773 15.218 9.387 15.394 9 15.394 C 8.578 15.394 8.227 15.218 7.91 14.972 Z M 8.402 3.581 C 8.367 3.581 8.367 3.581 8.367 3.546 L 7.734 2.843 C 6.926 1.929 5.695 1.542 4.5 1.753 C 2.848 2.069 1.688 3.511 1.688 5.163 L 1.688 5.269 C 1.688 6.288 2.074 7.237 2.813 7.905 L 9 13.636 L 15.152 7.905 C 15.891 7.237 16.313 6.288 16.313 5.269 L 16.313 5.163 C 16.313 3.511 15.117 2.069 13.465 1.753 C 12.27 1.542 11.039 1.929 10.23 2.843 L 9.598 3.546 C 9.598 3.581 9.598 3.581 9.563 3.616 C 9.422 3.757 9.211 3.862 9 3.862 C 8.754 3.862 8.543 3.757 8.402 3.616 L 8.402 3.581 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.303)\"/>"
    },
    "Help": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 16.313 8.982 C 16.313 6.381 14.906 3.99 12.656 2.654 C 10.371 1.354 7.594 1.354 5.344 2.654 C 3.059 3.99 1.688 6.381 1.688 8.982 C 1.688 11.619 3.059 14.01 5.344 15.346 C 7.594 16.646 10.371 16.646 12.656 15.346 C 14.906 14.01 16.313 11.619 16.313 8.982 Z M 0 8.982 C 0 5.783 1.688 2.83 4.5 1.213 C 7.277 -0.404 10.688 -0.404 13.5 1.213 C 16.277 2.83 18 5.783 18 8.982 C 18 12.217 16.277 15.17 13.5 16.787 C 10.688 18.404 7.277 18.404 4.5 16.787 C 1.688 15.17 0 12.217 0 8.982 Z M 5.941 5.818 C 6.223 5.01 6.961 4.482 7.805 4.482 L 9.844 4.482 C 11.074 4.482 12.094 5.502 12.094 6.732 C 12.094 7.506 11.637 8.244 10.969 8.631 L 9.844 9.299 C 9.809 9.756 9.457 10.107 9 10.107 C 8.508 10.107 8.156 9.756 8.156 9.264 L 8.156 8.807 C 8.156 8.49 8.297 8.209 8.578 8.068 L 10.125 7.189 C 10.301 7.084 10.406 6.908 10.406 6.732 C 10.406 6.416 10.16 6.205 9.844 6.205 L 7.805 6.205 C 7.699 6.205 7.594 6.275 7.559 6.381 L 7.523 6.416 C 7.383 6.873 6.891 7.084 6.469 6.943 C 6.012 6.768 5.801 6.275 5.941 5.854 L 5.941 5.818 Z M 7.875 12.357 C 7.875 11.76 8.367 11.232 9 11.232 C 9.598 11.232 10.125 11.76 10.125 12.357 C 10.125 12.99 9.598 13.482 9 13.482 C 8.367 13.482 7.875 12.99 7.875 12.357 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "Home": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 9.574 0.185 C 9.891 -0.062 10.348 -0.062 10.664 0.185 L 19.945 8.06 C 20.297 8.376 20.367 8.903 20.051 9.255 C 19.734 9.606 19.207 9.642 18.855 9.36 L 18.012 8.622 L 18.012 15.161 C 18.012 16.743 16.746 17.974 15.199 17.974 L 5.074 17.974 C 3.492 17.974 2.262 16.743 2.262 15.161 L 2.262 8.622 L 1.383 9.36 C 1.031 9.642 0.504 9.606 0.188 9.255 C -0.094 8.903 -0.059 8.376 0.293 8.06 L 9.574 0.185 Z M 10.137 1.942 L 3.949 7.181 L 3.949 15.161 C 3.949 15.794 4.441 16.286 5.074 16.286 L 6.762 16.286 L 6.762 10.942 C 6.762 10.169 7.359 9.536 8.168 9.536 L 12.105 9.536 C 12.879 9.536 13.512 10.169 13.512 10.942 L 13.512 16.286 L 15.199 16.286 C 15.797 16.286 16.324 15.794 16.324 15.161 L 16.324 7.181 L 10.137 1.942 Z M 8.449 16.286 L 11.824 16.286 L 11.824 11.224 L 8.449 11.224 L 8.449 16.286 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -0.126 1.013)\"/>"
    },
    "Icon3SizeExtraSmall": {
      viewBox: "0 0 12 12",
      body: "<path d=\"M 7.135 2.987 C 7.135 2.33 6.76 1.719 6.197 1.367 C 5.61 1.039 4.882 1.039 4.319 1.367 C 3.732 1.719 3.38 2.33 3.38 2.987 C 3.38 3.667 3.732 4.278 4.319 4.63 C 4.882 4.958 5.61 4.958 6.197 4.63 C 6.76 4.278 7.135 3.667 7.135 2.987 Z M 2.253 2.987 C 2.253 1.931 2.817 0.945 3.756 0.405 C 4.671 -0.135 5.821 -0.135 6.76 0.405 C 7.675 0.945 8.262 1.931 8.262 2.987 C 8.262 4.067 7.675 5.052 6.76 5.592 C 5.821 6.132 4.671 6.132 3.756 5.592 C 2.817 5.052 2.253 4.067 2.253 2.987 Z M 1.15 10.873 L 9.342 10.873 C 9.131 9.395 7.863 8.244 6.314 8.244 L 4.178 8.244 C 2.629 8.244 1.361 9.395 1.15 10.873 Z M 0 11.319 C 0 8.996 1.854 7.118 4.178 7.118 L 6.314 7.118 C 8.638 7.118 10.515 8.996 10.515 11.319 C 10.515 11.695 10.187 12 9.811 12 L 0.681 12 C 0.305 12 0 11.695 0 11.319 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.742 0)\"/>"
    },
    "Icon3SizeLarge": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.892 4.978 C 11.892 3.883 11.267 2.866 10.328 2.279 C 9.35 1.731 8.137 1.731 7.198 2.279 C 6.22 2.866 5.633 3.883 5.633 4.978 C 5.633 6.112 6.22 7.13 7.198 7.716 C 8.137 8.264 9.35 8.264 10.328 7.716 C 11.267 7.13 11.892 6.112 11.892 4.978 Z M 3.756 4.978 C 3.756 3.218 4.694 1.575 6.259 0.675 C 7.785 -0.225 9.702 -0.225 11.267 0.675 C 12.792 1.575 13.77 3.218 13.77 4.978 C 13.77 6.778 12.792 8.421 11.267 9.32 C 9.702 10.22 7.785 10.22 6.259 9.32 C 4.694 8.421 3.756 6.778 3.756 4.978 Z M 1.917 18.122 L 15.57 18.122 C 15.218 15.658 13.105 13.741 10.523 13.741 L 6.963 13.741 C 4.381 13.741 2.269 15.658 1.917 18.122 Z M 0 18.866 C 0 14.993 3.09 11.863 6.963 11.863 L 10.523 11.863 C 14.396 11.863 17.526 14.993 17.526 18.866 C 17.526 19.491 16.978 20 16.352 20 L 1.134 20 C 0.509 20 0 19.491 0 18.866 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.237 0) matrix(1 0 0 1 0 2)\"/>"
    },
    "Icon3SizeMedium": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Icon3SizeSmall": {
      viewBox: "0 0 16 16",
      body: "<path d=\"M 9.514 3.982 C 9.514 3.106 9.013 2.292 8.262 1.823 C 7.48 1.385 6.51 1.385 5.758 1.823 C 4.976 2.292 4.507 3.106 4.507 3.982 C 4.507 4.89 4.976 5.704 5.758 6.173 C 6.51 6.611 7.48 6.611 8.262 6.173 C 9.013 5.704 9.514 4.89 9.514 3.982 Z M 3.004 3.982 C 3.004 2.574 3.756 1.26 5.007 0.54 C 6.228 -0.18 7.761 -0.18 9.013 0.54 C 10.234 1.26 11.016 2.574 11.016 3.982 C 11.016 5.422 10.234 6.736 9.013 7.456 C 7.761 8.176 6.228 8.176 5.007 7.456 C 3.756 6.736 3.004 5.422 3.004 3.982 Z M 1.533 14.498 L 12.456 14.498 C 12.174 12.526 10.484 10.993 8.419 10.993 L 5.571 10.993 C 3.505 10.993 1.815 12.526 1.533 14.498 Z M 0 15.092 C 0 11.994 2.472 9.49 5.571 9.49 L 8.419 9.49 C 11.517 9.49 14.021 11.994 14.021 15.092 C 14.021 15.593 13.582 16 13.082 16 L 0.908 16 C 0.407 16 0 15.593 0 15.092 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.990 0)\"/>"
    },
    "ImageAction": {
      viewBox: "0 0 28 28",
      body: "<path d=\"M 0 0 L 28 0 L 28 28 L 0 28 L 0 0 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\"/><path d=\"M 9.232 5.727 L 13.457 1.502 L 10.766 1.502 C 10.328 1.502 10.015 1.189 10.015 0.751 C 10.015 0.344 10.328 0 10.766 0 L 15.241 0 C 15.679 0 15.992 0.344 15.992 0.751 L 15.992 5.258 C 15.992 5.696 15.679 6.009 15.241 6.009 C 14.834 6.009 14.49 5.696 14.49 5.258 L 14.49 2.566 L 10.265 6.791 C 9.983 7.104 9.514 7.104 9.232 6.791 C 8.919 6.51 8.919 6.04 9.232 5.727 Z M 6.791 10.296 L 2.535 14.521 L 5.258 14.521 C 5.665 14.521 6.009 14.866 6.009 15.272 C 6.009 15.711 5.665 16.023 5.258 16.023 L 0.751 16.023 C 0.313 16.023 0 15.711 0 15.272 L 0 10.766 C 0 10.359 0.313 10.015 0.751 10.015 C 1.158 10.015 1.502 10.359 1.502 10.766 L 1.502 13.489 L 5.727 9.264 C 6.009 8.951 6.478 8.951 6.791 9.264 C 7.073 9.545 7.073 10.015 6.791 10.296 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 6) matrix(1 0 0 1 -0.982 -1)\"/>"
    },
    "ImageVariant11SizeLarge": {
      viewBox: "0 0 280 280",
      body: "<path d=\"M 0 0 L 280 0 L 280 280 L 0 280 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 0 0 L 76 0 L 76 19 L 0 19 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 261)\"/>"
    },
    "ImageVariant11SizeMedium": {
      viewBox: "0 0 220 220",
      body: "<path d=\"M 0 0 L 220 0 L 220 220 L 0 220 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 0 0 L 59.889 0 L 59.889 15.175 L 0 15.175 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 205)\"/>"
    },
    "ImageVariant11SizeSmall": {
      viewBox: "0 0 58 58",
      body: "<path d=\"M 0 0 L 58 0 L 58 58 L 0 58 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/><path d=\"M 0 0 L 32 0 L 32 8 L 0 8 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 50)\"/>"
    },
    "ImageVariant169SizeLarge": {
      viewBox: "0 0 420 236",
      body: "<path d=\"M 0 0 L 420 0 L 420 236 L 0 236 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "ImageVariant169SizeMedium": {
      viewBox: "0 0 330 185",
      body: "<path d=\"M 0 0 L 330 0 L 330 185 L 0 185 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "ImageVariant169SizeSmall": {
      viewBox: "0 0 115 65",
      body: "<path d=\"M 0 0 L 115 0 L 115 65 L 0 65 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "ImageVariant32SizeLarge": {
      viewBox: "0 0 420 280",
      body: "<path d=\"M 0 0 L 420 0 L 420 280 L 0 280 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "ImageVariant32SizeMedium": {
      viewBox: "0 0 330 220",
      body: "<path d=\"M 0 0 L 330 0 L 330 220 L 0 220 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "ImageVariant32SizeSmall": {
      viewBox: "0 0 115 90",
      body: "<path d=\"M 0 0 L 115 0 L 115 90 L 0 90 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "Info": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 9.018 1.688 C 6.381 1.688 3.99 3.094 2.654 5.344 C 1.354 7.629 1.354 10.406 2.654 12.656 C 3.99 14.941 6.381 16.313 9.018 16.313 C 11.619 16.313 14.01 14.941 15.346 12.656 C 16.646 10.406 16.646 7.629 15.346 5.344 C 14.01 3.094 11.619 1.688 9.018 1.688 Z M 9.018 18 C 5.783 18 2.83 16.313 1.213 13.5 C -0.404 10.723 -0.404 7.313 1.213 4.5 C 2.83 1.723 5.783 0 9.018 0 C 12.217 0 15.17 1.723 16.787 4.5 C 18.404 7.313 18.404 10.723 16.787 13.5 C 15.17 16.313 12.217 18 9.018 18 Z M 7.611 11.813 L 8.455 11.813 L 8.455 9.563 L 7.611 9.563 C 7.119 9.563 6.768 9.211 6.768 8.719 C 6.768 8.262 7.119 7.875 7.611 7.875 L 9.299 7.875 C 9.756 7.875 10.143 8.262 10.143 8.719 L 10.143 11.813 L 10.424 11.813 C 10.881 11.813 11.268 12.199 11.268 12.656 C 11.268 13.148 10.881 13.5 10.424 13.5 L 7.611 13.5 C 7.119 13.5 6.768 13.148 6.768 12.656 C 6.768 12.199 7.119 11.813 7.611 11.813 Z M 9.018 6.75 C 8.385 6.75 7.893 6.258 7.893 5.625 C 7.893 5.027 8.385 4.5 9.018 4.5 C 9.615 4.5 10.143 5.027 10.143 5.625 C 10.143 6.258 9.615 6.75 9.018 6.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "Instagram": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.016 3.391 C 8.984 3.391 10.609 5.016 10.609 6.984 C 10.609 8.984 8.984 10.578 7.016 10.578 C 5.016 10.578 3.422 8.984 3.422 6.984 C 3.422 5.016 5.016 3.391 7.016 3.391 Z M 7.016 9.328 C 8.297 9.328 9.328 8.297 9.328 6.984 C 9.328 5.703 8.297 4.672 7.016 4.672 C 5.703 4.672 4.672 5.703 4.672 6.984 C 4.672 8.297 5.734 9.328 7.016 9.328 Z M 11.578 3.266 C 11.578 2.797 11.203 2.422 10.734 2.422 C 10.266 2.422 9.891 2.797 9.891 3.266 C 9.891 3.734 10.266 4.109 10.734 4.109 C 11.203 4.109 11.578 3.734 11.578 3.266 Z M 13.953 4.109 C 14.016 5.266 14.016 8.734 13.953 9.891 C 13.891 11.016 13.641 11.984 12.828 12.828 C 12.016 13.641 11.016 13.891 9.891 13.953 C 8.734 14.016 5.266 14.016 4.109 13.953 C 2.984 13.891 2.016 13.641 1.172 12.828 C 0.359 11.984 0.109 11.016 0.047 9.891 C -0.016 8.734 -0.016 5.266 0.047 4.109 C 0.109 2.984 0.359 1.984 1.172 1.172 C 2.016 0.359 2.984 0.109 4.109 0.047 C 5.266 -0.016 8.734 -0.016 9.891 0.047 C 11.016 0.109 12.016 0.359 12.828 1.172 C 13.641 1.984 13.891 2.984 13.953 4.109 Z M 12.453 11.109 C 12.828 10.203 12.734 8.016 12.734 6.984 C 12.734 5.984 12.828 3.797 12.453 2.859 C 12.203 2.266 11.734 1.766 11.141 1.547 C 10.203 1.172 8.016 1.266 7.016 1.266 C 5.984 1.266 3.797 1.172 2.891 1.547 C 2.266 1.797 1.797 2.266 1.547 2.859 C 1.172 3.797 1.266 5.984 1.266 6.984 C 1.266 8.016 1.172 10.203 1.547 11.109 C 1.797 11.734 2.266 12.203 2.891 12.453 C 3.797 12.828 5.984 12.734 7.016 12.734 C 8.016 12.734 10.203 12.828 11.141 12.453 C 11.734 12.203 12.234 11.734 12.453 11.109 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/>"
    },
    "Language": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.652 14.52 C 11.25 13.324 11.672 11.672 11.777 9.844 L 6.223 9.844 C 6.328 11.637 6.75 13.324 7.348 14.52 C 8.086 16.066 8.789 16.313 9 16.313 C 9.211 16.313 9.914 16.066 10.652 14.52 Z M 11.777 8.156 C 11.672 6.363 11.25 4.711 10.652 3.48 C 9.914 1.934 9.211 1.688 9 1.688 C 8.789 1.688 8.086 1.934 7.348 3.48 C 6.75 4.676 6.328 6.363 6.223 8.156 L 11.777 8.156 Z M 13.465 9.844 C 13.359 12.094 12.797 14.203 11.953 15.68 C 14.273 14.66 15.961 12.48 16.277 9.844 L 13.465 9.844 Z M 16.277 8.156 C 15.961 5.52 14.273 3.34 11.953 2.32 C 12.797 3.797 13.359 5.906 13.465 8.156 L 16.277 8.156 Z M 4.535 8.156 C 4.641 5.906 5.203 3.797 6.047 2.32 C 3.727 3.34 2.039 5.52 1.723 8.156 L 4.535 8.156 Z M 1.723 9.844 C 2.039 12.48 3.727 14.66 6.047 15.68 C 5.203 14.203 4.641 12.094 4.535 9.844 L 1.723 9.844 Z M 9 18 C 4.043 18 0 13.957 0 9 C 0 4.043 4.043 0 9 0 C 13.957 0 18 4.043 18 9 C 18 13.957 13.957 18 9 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 1)\"/>"
    },
    "LinkStateFocusVariantDefault": {
      viewBox: "0 0 243 28",
      body: "<path d=\"M 0 0 L 243 0 L 243 28 L 0 28 L 0 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"/>"
    },
    "Linkedin": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 3.125 13.984 L 0.219 13.984 L 0.219 4.641 L 3.125 4.641 L 3.125 13.984 Z M 1.656 3.391 C 0.75 3.391 0 2.609 0 1.672 C 0 1.078 0.313 0.516 0.813 0.234 C 1.344 -0.078 2 -0.078 2.5 0.234 C 3.031 0.516 3.344 1.078 3.344 1.672 C 3.344 2.609 2.594 3.391 1.656 3.391 Z M 11.094 13.984 L 11.094 9.453 C 11.094 8.359 11.063 6.984 9.563 6.984 C 8.063 6.984 7.844 8.141 7.844 9.359 L 7.844 13.984 L 4.938 13.984 L 4.938 4.641 L 7.719 4.641 L 7.719 5.922 L 7.75 5.922 C 8.156 5.203 9.094 4.422 10.5 4.422 C 13.438 4.422 14 6.359 14 8.859 L 14 13.984 L 11.094 13.984 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3.008)\"/>"
    },
    "Lock": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 5.063 4.5 L 5.063 6.75 L 10.688 6.75 L 10.688 4.5 C 10.688 2.953 9.422 1.688 7.875 1.688 C 6.293 1.688 5.063 2.953 5.063 4.5 Z M 3.375 6.75 L 3.375 4.5 C 3.375 2.039 5.379 0 7.875 0 C 10.336 0 12.375 2.039 12.375 4.5 L 12.375 6.75 L 13.5 6.75 C 14.73 6.75 15.75 7.77 15.75 9 L 15.75 15.75 C 15.75 17.016 14.73 18 13.5 18 L 2.25 18 C 0.984 18 0 17.016 0 15.75 L 0 9 C 0 7.77 0.984 6.75 2.25 6.75 L 3.375 6.75 Z M 1.688 9 L 1.688 15.75 C 1.688 16.066 1.934 16.313 2.25 16.313 L 13.5 16.313 C 13.781 16.313 14.063 16.066 14.063 15.75 L 14.063 9 C 14.063 8.719 13.781 8.438 13.5 8.438 L 2.25 8.438 C 1.934 8.438 1.688 8.719 1.688 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.125 1)\"/>"
    },
    "Logout": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 12.375 4.043 L 12.375 5.906 C 12.375 6.398 11.988 6.75 11.531 6.75 L 7.313 6.75 L 7.313 9 L 11.531 9 C 11.988 9 12.375 9.387 12.375 9.844 L 12.375 11.742 L 16.242 7.875 L 12.375 4.043 Z M 18 7.875 C 18 8.297 17.824 8.684 17.543 8.965 L 13.465 13.043 C 13.148 13.359 12.727 13.5 12.305 13.5 C 11.391 13.5 10.688 12.797 10.688 11.883 L 10.688 10.688 L 7.313 10.688 C 6.363 10.688 5.625 9.949 5.625 9 L 5.625 6.75 C 5.625 5.836 6.363 5.063 7.313 5.063 L 10.688 5.063 L 10.688 3.902 C 10.688 2.988 11.391 2.25 12.305 2.25 C 12.727 2.25 13.148 2.426 13.465 2.742 L 17.543 6.82 C 17.824 7.102 18 7.488 18 7.875 Z M 5.906 1.688 L 3.094 1.688 C 2.285 1.688 1.688 2.32 1.688 3.094 L 1.688 12.656 C 1.688 13.465 2.285 14.063 3.094 14.063 L 5.906 14.063 C 6.363 14.063 6.75 14.449 6.75 14.906 C 6.75 15.398 6.363 15.75 5.906 15.75 L 3.094 15.75 C 1.371 15.75 0 14.379 0 12.656 L 0 3.094 C 0 1.406 1.371 0 3.094 0 L 5.906 0 C 6.363 0 6.75 0.387 6.75 0.844 C 6.75 1.336 6.363 1.688 5.906 1.688 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.125)\"/>"
    },
    "Media": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 20.25 1.688 L 9 1.688 C 8.684 1.688 8.438 1.969 8.438 2.25 L 8.438 9 C 8.438 9.316 8.648 9.563 8.965 9.563 L 11.391 6.258 C 11.566 6.047 11.813 5.906 12.094 5.906 C 12.34 5.906 12.586 6.047 12.762 6.258 L 13.359 7.066 L 15.328 4.043 C 15.469 3.797 15.75 3.656 16.031 3.656 C 16.313 3.656 16.559 3.797 16.734 4.043 L 17.789 5.695 L 14.273 6.855 C 13.465 7.137 12.938 7.875 12.938 8.754 L 12.938 11.25 L 9 11.25 C 7.734 11.25 6.75 10.266 6.75 9 L 6.75 2.25 C 6.75 1.02 7.734 0 9 0 L 20.25 0 C 21.48 0 22.5 1.02 22.5 2.25 L 22.5 4.711 C 22.043 4.5 21.516 4.465 21.023 4.641 L 20.813 4.711 L 20.813 2.25 C 20.813 1.969 20.531 1.688 20.25 1.688 Z M 2.25 15.75 C 0.984 15.75 0 14.766 0 13.5 L 0 6.188 C 0 4.957 0.984 3.938 2.25 3.938 L 5.625 3.938 L 5.625 14.063 L 11.461 14.063 C 11.391 14.133 11.285 14.168 11.215 14.238 C 10.723 14.59 10.336 15.117 10.195 15.75 L 2.25 15.75 Z M 10.688 2.813 C 11.285 2.813 11.813 3.34 11.813 3.938 C 11.813 4.57 11.285 5.063 10.688 5.063 C 10.055 5.063 9.563 4.57 9.563 3.938 C 9.563 3.34 10.055 2.813 10.688 2.813 Z M 3.938 7.313 L 3.938 5.625 L 2.25 5.625 C 1.934 5.625 1.688 5.906 1.688 6.188 L 1.688 7.313 L 3.938 7.313 Z M 3.938 12.375 L 1.688 12.375 L 1.688 13.5 C 1.688 13.816 1.934 14.063 2.25 14.063 L 3.938 14.063 L 3.938 12.375 Z M 3.938 10.688 L 3.938 9 L 1.688 9 L 1.688 10.688 L 3.938 10.688 Z M 22.148 5.801 C 22.359 5.941 22.5 6.223 22.5 6.469 L 22.5 13.781 C 22.5 13.852 22.465 13.887 22.465 13.922 C 22.465 13.992 22.5 14.027 22.5 14.063 C 22.5 15.012 21.48 15.75 20.25 15.75 C 18.984 15.75 18 15.012 18 14.063 C 18 13.148 18.984 12.375 20.25 12.375 C 20.426 12.375 20.602 12.41 20.813 12.445 L 20.813 9.352 L 15.75 11.039 L 15.75 16.313 C 15.75 17.262 14.73 18 13.5 18 C 12.234 18 11.25 17.262 11.25 16.313 C 11.25 15.398 12.234 14.625 13.5 14.625 C 13.676 14.625 13.852 14.66 14.063 14.695 L 14.063 8.719 C 14.063 8.367 14.273 8.051 14.625 7.945 L 21.375 5.695 C 21.621 5.59 21.902 5.625 22.148 5.801 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.250 1)\"/>"
    },
    "MenuHasScrimFalse": {
      viewBox: "0 0 228.978 144",
      body: "<path d=\"M 0 4 C 0 1.791 1.791 0 4 0 L 224.978 0 C 227.187 0 228.978 1.791 228.978 4 L 228.978 140 C 228.978 142.209 227.187 144 224.978 144 L 4 144 C 1.791 144 0 142.209 0 140 L 0 4 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 48) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 96) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "MenuHasScrimTrue": {
      viewBox: "0 0 312 300",
      body: "<path d=\"M 0 0 L 312 0 L 312 300 L 0 300 L 0 0 Z\" fill=\"rgba(33,30,22,0.2)\" fill-rule=\"nonzero\"/><path d=\"M 0 4 C 0 1.791 1.791 0 4 0 L 224.978 0 C 227.187 0 228.978 1.791 228.978 4 L 228.978 140 C 228.978 142.209 227.187 144 224.978 144 L 4 144 C 1.791 144 0 142.209 0 140 L 0 4 Z\" fill=\"rgb(255,255,255)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 41.511 78)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 41.511 78) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 41.511 78) matrix(1 0 0 1 0 48) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"rgb(19,19,18)\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 41.511 78) matrix(1 0 0 1 0 96) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Messages": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.688 2.531 L 1.688 8.719 C 1.688 9.211 2.039 9.563 2.531 9.563 L 4.219 9.563 C 4.676 9.563 5.063 9.949 5.063 10.406 L 5.063 11.109 L 7.102 9.703 C 7.242 9.633 7.418 9.563 7.594 9.563 L 12.094 9.563 C 12.551 9.563 12.938 9.211 12.938 8.719 L 12.938 2.531 C 12.938 2.074 12.551 1.688 12.094 1.688 L 2.531 1.688 C 2.039 1.688 1.688 2.074 1.688 2.531 Z M 2.531 0 L 12.094 0 C 13.465 0 14.625 1.16 14.625 2.531 L 14.625 8.719 C 14.625 10.125 13.465 11.25 12.094 11.25 L 7.84 11.25 L 4.676 13.359 C 4.43 13.535 4.078 13.57 3.797 13.43 C 3.516 13.254 3.375 12.973 3.375 12.656 L 3.375 11.25 L 2.531 11.25 C 1.125 11.25 0 10.125 0 8.719 L 0 2.531 C 0 1.16 1.125 0 2.531 0 Z M 9 13.219 L 9 12.375 L 10.688 12.375 L 10.688 13.219 C 10.688 13.711 11.039 14.063 11.531 14.063 L 14.906 14.063 C 15.047 14.063 15.223 14.133 15.363 14.203 L 17.438 15.609 L 17.438 14.906 C 17.438 14.449 17.789 14.063 18.281 14.063 L 19.969 14.063 C 20.426 14.063 20.813 13.711 20.813 13.219 L 20.813 7.031 C 20.813 6.574 20.426 6.188 19.969 6.188 L 15.75 6.188 L 15.75 4.5 L 19.969 4.5 C 21.34 4.5 22.5 5.66 22.5 7.031 L 22.5 13.219 C 22.5 14.625 21.34 15.75 19.969 15.75 L 19.125 15.75 L 19.125 17.156 C 19.125 17.473 18.949 17.754 18.668 17.93 C 18.387 18.07 18.07 18.035 17.789 17.859 L 14.625 15.75 L 11.531 15.75 C 10.125 15.75 9 14.625 9 13.219 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.250 0.992)\"/>"
    },
    "Mic": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.875 3.375 C 7.875 2.461 7.102 1.688 6.188 1.688 C 5.238 1.688 4.5 2.461 4.5 3.375 L 4.5 9 C 4.5 9.949 5.238 10.688 6.188 10.688 C 7.102 10.688 7.875 9.949 7.875 9 L 7.875 3.375 Z M 2.813 3.375 C 2.813 1.512 4.324 0 6.188 0 C 8.051 0 9.563 1.512 9.563 3.375 L 9.563 9 C 9.563 10.863 8.051 12.375 6.188 12.375 C 4.324 12.375 2.813 10.863 2.813 9 L 2.813 3.375 Z M 1.688 7.594 L 1.688 9 C 1.688 11.496 3.691 13.5 6.188 13.5 C 8.648 13.5 10.688 11.496 10.688 9 L 10.688 7.594 C 10.688 7.137 11.039 6.75 11.531 6.75 C 11.988 6.75 12.375 7.137 12.375 7.594 L 12.375 9 C 12.375 12.164 10.02 14.73 7.031 15.152 L 7.031 16.313 L 8.719 16.313 C 9.176 16.313 9.563 16.699 9.563 17.156 C 9.563 17.648 9.176 18 8.719 18 L 3.656 18 C 3.164 18 2.813 17.648 2.813 17.156 C 2.813 16.699 3.164 16.313 3.656 16.313 L 5.344 16.313 L 5.344 15.152 C 2.32 14.73 0 12.164 0 9 L 0 7.594 C 0 7.137 0.352 6.75 0.844 6.75 C 1.301 6.75 1.688 7.137 1.688 7.594 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.813 1)\"/>"
    },
    "Mobile": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 2.25 1.688 C 1.934 1.688 1.688 1.969 1.688 2.25 L 1.688 15.75 C 1.688 16.066 1.934 16.313 2.25 16.313 L 10.125 16.313 C 10.406 16.313 10.688 16.066 10.688 15.75 L 10.688 2.25 C 10.688 1.969 10.406 1.688 10.125 1.688 L 2.25 1.688 Z M 0 2.25 C 0 1.02 0.984 0 2.25 0 L 10.125 0 C 11.355 0 12.375 1.02 12.375 2.25 L 12.375 15.75 C 12.375 17.016 11.355 18 10.125 18 L 2.25 18 C 0.984 18 0 17.016 0 15.75 L 0 2.25 Z M 5.063 14.063 L 7.313 14.063 C 7.594 14.063 7.875 14.344 7.875 14.625 C 7.875 14.941 7.594 15.188 7.313 15.188 L 5.063 15.188 C 4.746 15.188 4.5 14.941 4.5 14.625 C 4.5 14.344 4.746 14.063 5.063 14.063 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.813 1)\"/>"
    },
    "More": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 14.651 1.688 C 14.651 2.32 14.3 2.848 13.808 3.164 C 13.28 3.48 12.612 3.48 12.12 3.164 C 11.593 2.848 11.276 2.32 11.276 1.688 C 11.276 1.09 11.593 0.563 12.12 0.246 C 12.612 -0.07 13.28 -0.07 13.808 0.246 C 14.3 0.563 14.651 1.09 14.651 1.688 Z M 9.026 1.688 C 9.026 2.32 8.675 2.848 8.183 3.164 C 7.655 3.48 6.987 3.48 6.495 3.164 C 5.968 2.848 5.651 2.32 5.651 1.688 C 5.651 1.09 5.968 0.563 6.495 0.246 C 6.987 -0.07 7.655 -0.07 8.183 0.246 C 8.675 0.563 9.026 1.09 9.026 1.688 Z M 1.714 3.375 C 1.081 3.375 0.554 3.059 0.237 2.531 C -0.079 2.039 -0.079 1.371 0.237 0.844 C 0.554 0.352 1.081 0 1.714 0 C 2.312 0 2.839 0.352 3.155 0.844 C 3.472 1.371 3.472 2.039 3.155 2.531 C 2.839 3.059 2.312 3.375 1.714 3.375 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.674 8.299)\"/>"
    },
    "MoreVertical": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.714 11.241 C 2.312 11.241 2.839 11.593 3.155 12.085 C 3.472 12.612 3.472 13.28 3.155 13.772 C 2.839 14.3 2.312 14.616 1.714 14.616 C 1.081 14.616 0.554 14.3 0.237 13.772 C -0.079 13.28 -0.079 12.612 0.237 12.085 C 0.554 11.593 1.081 11.241 1.714 11.241 Z M 1.714 5.616 C 2.312 5.616 2.839 5.968 3.155 6.46 C 3.472 6.987 3.472 7.655 3.155 8.147 C 2.839 8.675 2.312 8.991 1.714 8.991 C 1.081 8.991 0.554 8.675 0.237 8.147 C -0.079 7.655 -0.079 6.987 0.237 6.46 C 0.554 5.968 1.081 5.616 1.714 5.616 Z M 3.401 1.679 C 3.401 2.312 3.05 2.839 2.558 3.155 C 2.03 3.472 1.362 3.472 0.87 3.155 C 0.343 2.839 0.026 2.312 0.026 1.679 C 0.026 1.081 0.343 0.554 0.87 0.237 C 1.362 -0.079 2.03 -0.079 2.558 0.237 C 3.05 0.554 3.401 1.081 3.401 1.679 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 8.299 2.692)\"/>"
    },
    "Mute": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.359 0.199 L 6.949 4.559 L 10.5 1.43 C 10.852 1.113 11.309 1.043 11.731 1.219 C 12.117 1.395 12.398 1.816 12.398 2.238 L 12.398 8.813 L 14.438 10.43 C 14.473 10.395 14.543 10.359 14.578 10.324 C 14.965 10.008 15.211 9.516 15.211 8.988 C 15.211 8.461 14.965 8.004 14.578 7.688 C 14.227 7.406 14.156 6.879 14.438 6.492 C 14.754 6.141 15.281 6.106 15.633 6.387 C 16.406 7.02 16.898 7.934 16.898 8.988 C 16.898 9.973 16.477 10.887 15.809 11.484 L 17.145 12.539 C 18.023 11.625 18.586 10.395 18.586 8.988 C 18.586 7.406 17.848 6 16.688 5.086 C 16.336 4.77 16.266 4.242 16.582 3.891 C 16.863 3.539 17.391 3.469 17.777 3.75 C 19.289 5.016 20.273 6.879 20.273 8.988 C 20.273 10.781 19.57 12.363 18.481 13.594 L 22.172 16.512 C 22.559 16.793 22.629 17.32 22.313 17.672 C 22.031 18.059 21.504 18.129 21.152 17.813 L 0.34 1.5 C -0.047 1.219 -0.117 0.691 0.199 0.34 C 0.481 -0.047 1.008 -0.117 1.359 0.199 Z M 12.398 13.137 L 12.398 15.738 C 12.398 16.195 12.117 16.617 11.731 16.793 C 11.309 16.969 10.852 16.898 10.5 16.582 L 5.754 12.363 L 3.398 12.363 C 2.133 12.363 1.148 11.379 1.148 10.113 L 1.148 7.863 C 1.148 6.809 1.887 5.895 2.906 5.684 L 12.398 13.137 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.256 0.994)\"/>"
    },
    "Newsletter": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 11.925 0 C 13.642 0 15.079 1.293 15.079 2.839 L 15.079 10.352 L 15.65 10.352 C 16.472 10.352 17.15 11.03 17.15 11.852 L 17.15 16.852 C 17.15 17.695 16.47 18.352 15.65 18.352 L 8.15 18.352 C 7.309 18.352 6.65 17.693 6.65 16.852 L 6.65 14.5 L 3.154 14.5 C 1.412 14.5 0 13.229 0 11.661 L 0 2.839 C 0 1.3 1.397 0 3.154 0 L 11.925 0 Z M 13.348 15.971 C 12.495 16.67 11.287 16.673 10.45 15.969 L 8.088 14.038 L 8.088 16.852 C 8.088 16.873 8.096 16.887 8.105 16.896 C 8.115 16.906 8.129 16.914 8.15 16.914 L 15.65 16.914 C 15.657 16.914 15.675 16.91 15.692 16.894 C 15.708 16.878 15.713 16.863 15.713 16.852 L 15.713 14.038 L 13.348 15.971 Z M 8.15 11.789 C 8.139 11.789 8.124 11.794 8.108 11.81 C 8.092 11.827 8.088 11.845 8.088 11.852 L 8.088 12.183 L 11.354 14.86 C 11.673 15.118 12.108 15.118 12.427 14.86 L 15.713 12.182 L 15.713 11.852 C 15.713 11.854 15.714 11.851 15.71 11.843 C 15.706 11.834 15.699 11.824 15.688 11.813 C 15.678 11.803 15.668 11.796 15.659 11.792 C 15.651 11.788 15.648 11.789 15.65 11.789 L 8.15 11.789 Z M 3.154 1.5 C 2.333 1.5 1.666 2.115 1.666 2.839 L 1.666 11.661 C 1.666 12.4 2.333 13 3.154 13 L 6.65 13 L 6.65 11.852 C 6.65 11.705 6.673 11.563 6.712 11.429 L 4.186 11.429 C 3.735 11.428 3.412 11.138 3.412 10.732 C 3.412 10.355 3.735 10.035 4.186 10.035 L 10.893 10.035 L 11.046 10.05 C 11.247 10.088 11.42 10.201 11.532 10.352 L 13.412 10.352 L 13.412 2.839 C 13.412 2.122 12.722 1.5 11.925 1.5 L 3.154 1.5 Z M 11.046 7.729 C 11.394 7.795 11.666 8.08 11.666 8.41 C 11.666 8.816 11.312 9.107 10.893 9.107 L 4.186 9.107 C 3.735 9.107 3.412 8.816 3.412 8.41 C 3.412 8.033 3.735 7.714 4.186 7.714 L 10.893 7.714 L 11.046 7.729 Z M 7.281 3.071 C 7.7 3.071 8.056 3.391 8.056 3.768 L 8.056 6.089 C 8.056 6.495 7.7 6.785 7.281 6.785 L 4.186 6.785 C 3.735 6.785 3.412 6.495 3.412 6.089 L 3.412 3.768 C 3.412 3.391 3.735 3.072 4.186 3.071 L 7.281 3.071 Z M 11.046 5.407 C 11.394 5.473 11.666 5.759 11.666 6.089 C 11.666 6.444 11.395 6.711 11.046 6.772 L 10.893 6.785 L 9.861 6.785 L 9.698 6.772 C 9.334 6.711 9.087 6.444 9.087 6.089 C 9.087 5.712 9.41 5.393 9.861 5.393 L 10.893 5.393 L 11.046 5.407 Z M 11.046 3.068 C 11.395 3.135 11.666 3.42 11.666 3.75 C 11.666 4.105 11.395 4.373 11.046 4.434 L 10.893 4.446 L 9.861 4.446 C 9.41 4.446 9.087 4.156 9.087 3.75 C 9.087 3.373 9.41 3.054 9.861 3.054 L 10.893 3.054 L 11.046 3.068 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.100 0.898)\"/>"
    },
    "Offer": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 8.121 1.582 L 9 3.023 L 9.844 1.582 C 10.406 0.598 11.426 0 12.551 0 L 12.656 0 C 14.344 0 15.75 1.406 15.75 3.094 C 15.75 3.621 15.609 4.078 15.398 4.5 L 16.313 4.5 C 17.227 4.5 18 5.273 18 6.188 L 18 8.438 C 18 9.176 17.508 9.809 16.875 10.055 L 16.875 15.75 C 16.875 17.016 15.855 18 14.625 18 L 3.375 18 C 2.109 18 1.125 17.016 1.125 15.75 L 1.125 10.055 C 0.457 9.809 0 9.176 0 8.438 L 0 6.188 C 0 5.273 0.738 4.5 1.688 4.5 L 2.566 4.5 C 2.355 4.078 2.25 3.621 2.25 3.094 C 2.25 1.406 3.621 0 5.344 0 L 5.414 0 C 6.539 0 7.559 0.598 8.121 1.582 Z M 16.313 6.188 L 10.125 6.188 L 10.125 8.438 L 16.313 8.438 L 16.313 6.188 Z M 7.875 6.188 L 1.688 6.188 L 1.688 8.438 L 7.875 8.438 L 7.875 6.188 Z M 7.875 10.125 L 2.813 10.125 L 2.813 15.75 C 2.813 16.066 3.059 16.313 3.375 16.313 L 7.875 16.313 L 7.875 10.125 Z M 10.125 16.313 L 14.625 16.313 C 14.906 16.313 15.188 16.066 15.188 15.75 L 15.188 10.125 L 10.125 10.125 L 10.125 16.313 Z M 12.656 4.5 C 13.43 4.5 14.063 3.902 14.063 3.094 C 14.063 2.32 13.43 1.688 12.656 1.688 L 12.551 1.688 C 12.023 1.688 11.566 1.969 11.285 2.426 L 10.055 4.5 L 12.656 4.5 Z M 7.91 4.5 L 6.68 2.426 C 6.434 1.969 5.941 1.688 5.414 1.688 L 5.344 1.688 C 4.535 1.688 3.938 2.32 3.938 3.094 C 3.938 3.902 4.535 4.5 5.344 4.5 L 7.91 4.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "Page": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 2.25 16.313 L 11.25 16.313 C 11.531 16.313 11.813 16.066 11.813 15.75 L 11.813 5.625 L 9 5.625 C 8.367 5.625 7.875 5.133 7.875 4.5 L 7.875 1.688 L 2.25 1.688 C 1.934 1.688 1.688 1.969 1.688 2.25 L 1.688 15.75 C 1.688 16.066 1.934 16.313 2.25 16.313 Z M 2.25 0 L 8.051 0 C 8.648 0 9.211 0.246 9.633 0.668 L 12.832 3.867 C 13.254 4.289 13.5 4.852 13.5 5.449 L 13.5 15.75 C 13.5 17.016 12.48 18 11.25 18 L 2.25 18 C 0.984 18 0 17.016 0 15.75 L 0 2.25 C 0 1.02 0.984 0 2.25 0 Z M 4.219 9 L 9.281 9 C 9.738 9 10.125 9.387 10.125 9.844 C 10.125 10.336 9.738 10.688 9.281 10.688 L 4.219 10.688 C 3.727 10.688 3.375 10.336 3.375 9.844 C 3.375 9.387 3.727 9 4.219 9 Z M 4.219 12.375 L 9.281 12.375 C 9.738 12.375 10.125 12.762 10.125 13.219 C 10.125 13.711 9.738 14.063 9.281 14.063 L 4.219 14.063 C 3.727 14.063 3.375 13.711 3.375 13.219 C 3.375 12.762 3.727 12.375 4.219 12.375 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.250 1)\"/>"
    },
    "Pause": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.688 0 L 2.813 0 C 3.727 0 4.5 0.773 4.5 1.688 L 4.5 11.813 C 4.5 12.762 3.727 13.5 2.813 13.5 L 1.688 13.5 C 0.738 13.5 0 12.762 0 11.813 L 0 1.688 C 0 0.773 0.738 0 1.688 0 Z M 8.438 0 L 9.563 0 C 10.477 0 11.25 0.773 11.25 1.688 L 11.25 11.813 C 11.25 12.762 10.477 13.5 9.563 13.5 L 8.438 13.5 C 7.488 13.5 6.75 12.762 6.75 11.813 L 6.75 1.688 C 6.75 0.773 7.488 0 8.438 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.375 3.250)\"/>"
    },
    "Pin": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 1.688 5.063 C 1.688 6.293 2.32 7.383 3.375 8.016 C 4.395 8.613 5.695 8.613 6.75 8.016 C 7.77 7.383 8.438 6.293 8.438 5.063 C 8.438 3.867 7.77 2.777 6.75 2.145 C 5.695 1.547 4.395 1.547 3.375 2.145 C 2.32 2.777 1.688 3.867 1.688 5.063 Z M 5.906 10.055 L 5.906 17.156 C 5.906 17.648 5.52 18 5.063 18 C 4.57 18 4.219 17.648 4.219 17.156 L 4.219 10.055 C 1.793 9.668 0 7.594 0 5.063 C 0 2.285 2.25 0 5.063 0 C 7.84 0 10.125 2.285 10.125 5.063 C 10.125 7.594 8.297 9.668 5.906 10.055 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4.938 1)\"/>"
    },
    "Play": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 2.566 0.237 L 12.691 6.425 C 13.184 6.741 13.5 7.304 13.5 7.866 C 13.5 8.464 13.184 9.026 12.691 9.308 L 2.566 15.495 C 2.039 15.812 1.371 15.847 0.844 15.53 C 0.316 15.249 0 14.687 0 14.054 L 0 1.679 C 0 1.081 0.316 0.519 0.844 0.237 C 1.371 -0.079 2.039 -0.079 2.566 0.237 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.250 2.125)\"/>"
    },
    "Playlist": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0 0.844 C 0 0.387 0.352 0 0.844 0 L 14.906 0 C 15.363 0 15.75 0.387 15.75 0.844 C 15.75 1.336 15.363 1.688 14.906 1.688 L 0.844 1.688 C 0.352 1.688 0 1.336 0 0.844 Z M 6.75 5.344 C 6.75 4.887 7.102 4.5 7.594 4.5 L 14.906 4.5 C 15.363 4.5 15.75 4.887 15.75 5.344 C 15.75 5.836 15.363 6.188 14.906 6.188 L 7.594 6.188 C 7.102 6.188 6.75 5.836 6.75 5.344 Z M 7.594 9 L 14.906 9 C 15.363 9 15.75 9.387 15.75 9.844 C 15.75 10.336 15.363 10.688 14.906 10.688 L 7.594 10.688 C 7.102 10.688 6.75 10.336 6.75 9.844 C 6.75 9.387 7.102 9 7.594 9 Z M 0 14.344 C 0 13.887 0.352 13.5 0.844 13.5 L 14.906 13.5 C 15.363 13.5 15.75 13.887 15.75 14.344 C 15.75 14.836 15.363 15.188 14.906 15.188 L 0.844 15.188 C 0.352 15.188 0 14.836 0 14.344 Z M 4.254 8.051 L 0.914 10.793 C 0.527 11.074 0 10.828 0 10.371 L 0 4.852 C 0 4.395 0.527 4.113 0.914 4.43 L 4.254 7.172 C 4.5 7.418 4.5 7.805 4.254 8.051 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.125 2.406)\"/>"
    },
    "RemovePlaylist": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M10.6875 4.07812C10.6875 3.62109 11.0391 3.23438 11.5312 3.23438L17.0938 3.23438C17.5508 3.23438 17.9375 3.62109 17.9375 4.07812C17.9375 4.57031 17.5508 4.92188 17.0938 4.92188H11.5312C11.0391 4.92188 10.6875 4.57031 10.6875 4.07812ZM10.9375 8.57812C10.9375 8.12109 11.2891 7.73438 11.7812 7.73438H17.0938C17.5508 7.73438 17.9375 8.12109 17.9375 8.57812C17.9375 9.07031 17.5508 9.42188 17.0938 9.42188H11.7812C11.2891 9.42188 10.9375 9.07031 10.9375 8.57812ZM3.03125 12.2344H17.0938C17.5508 12.2344 17.9375 12.6211 17.9375 13.0781C17.9375 13.5703 17.5508 13.9219 17.0938 13.9219H3.03125C2.53906 13.9219 2.1875 13.5703 2.1875 13.0781C2.1875 12.6211 2.53906 12.2344 3.03125 12.2344ZM2.1875 17.5781C2.1875 17.1211 2.53906 16.7344 3.03125 16.7344H17.0938C17.5508 16.7344 17.9375 17.1211 17.9375 17.5781C17.9375 18.0703 17.5508 18.4219 17.0938 18.4219H3.03125C2.53906 18.4219 2.1875 18.0703 2.1875 17.5781Z\" fill=\"currentColor\"/><path d=\"M8.125 6.25C8.125 6.60156 7.83203 6.875 7.5 6.875H0.625C0.273438 6.875 0 6.60156 0 6.25C0 5.91797 0.273438 5.625 0.625 5.625H7.5C7.83203 5.625 8.125 5.91797 8.125 6.25Z\" fill=\"currentColor\"/>"
    },
    "Reduce": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 16.646 1.424 L 11.865 6.17 L 14.924 6.17 C 15.381 6.17 15.768 6.557 15.768 7.014 C 15.768 7.506 15.381 7.857 14.924 7.857 L 9.861 7.857 C 9.369 7.857 9.018 7.506 9.018 7.014 L 9.018 1.951 C 9.018 1.494 9.369 1.107 9.861 1.107 C 10.318 1.107 10.705 1.494 10.705 1.951 L 10.705 5.01 L 15.451 0.264 C 15.768 -0.088 16.295 -0.088 16.646 0.264 C 16.963 0.58 16.963 1.107 16.646 1.424 Z M 0.264 15.416 L 5.01 10.67 L 1.986 10.67 C 1.494 10.67 1.143 10.318 1.143 9.826 C 1.143 9.369 1.494 8.982 1.986 8.982 L 7.014 8.982 C 7.506 8.982 7.857 9.369 7.857 9.826 L 7.857 14.889 C 7.857 15.381 7.506 15.732 7.014 15.732 C 6.557 15.732 6.17 15.381 6.17 14.889 L 6.17 11.865 L 1.424 16.611 C 1.107 16.963 0.58 16.963 0.264 16.611 C -0.088 16.295 -0.088 15.768 0.264 15.416 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.558 1.563)\"/>"
    },
    "Reload": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 15.469 6.75 L 10.406 6.75 C 9.914 6.75 9.563 6.398 9.563 5.906 C 9.563 5.449 9.914 5.063 10.406 5.063 L 13.57 5.063 L 12.621 3.938 C 11.461 2.566 9.773 1.688 7.875 1.688 C 4.43 1.688 1.688 4.465 1.688 7.875 C 1.688 11.32 4.43 14.063 7.875 14.063 C 9.246 14.063 10.547 13.605 11.566 12.832 C 11.953 12.551 12.48 12.621 12.762 13.008 C 13.043 13.395 12.973 13.922 12.586 14.203 C 11.285 15.188 9.633 15.75 7.875 15.75 C 3.516 15.75 0 12.234 0 7.875 C 0 3.551 3.516 0 7.875 0 C 10.301 0 12.48 1.125 13.922 2.848 L 14.625 3.691 L 14.625 0.844 C 14.625 0.387 14.977 0 15.469 0 C 15.926 0 16.313 0.387 16.313 0.844 L 16.313 5.906 C 16.313 6.398 15.926 6.75 15.469 6.75 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.844 2.125)\"/>"
    },
    "Save": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0 1.688 C 0 0.773 0.738 0 1.688 0 L 1.688 1.688 L 1.688 15.539 L 6.258 12.27 C 6.539 12.059 6.926 12.059 7.242 12.27 L 11.813 15.539 L 11.813 1.688 L 1.688 1.688 L 1.688 0 L 11.813 0 C 12.727 0 13.5 0.773 13.5 1.688 L 13.5 17.156 C 13.5 17.473 13.324 17.789 13.043 17.93 C 12.762 18.07 12.41 18.035 12.164 17.859 L 6.75 13.992 L 1.301 17.859 C 1.055 18.035 0.738 18.07 0.457 17.93 C 0.176 17.789 0 17.473 0 17.156 L 0 1.688 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.250 0.992)\"/>"
    },
    "Saved": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 0 1.688 C 0 0.773 0.738 0 1.688 0 L 11.813 0 C 12.727 0 13.5 0.773 13.5 1.688 L 13.5 17.156 C 13.5 17.648 13.113 18 12.621 18 C 12.445 18 12.27 17.965 12.129 17.859 L 6.75 14.063 L 1.336 17.859 C 1.195 17.965 1.02 18 0.844 18 C 0.352 18 0 17.648 0 17.156 L 0 1.688 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3.250 1)\"/>"
    },
    "Search": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 12.938 7.313 C 12.938 5.309 11.848 3.48 10.125 2.461 C 8.367 1.441 6.223 1.441 4.5 2.461 C 2.742 3.48 1.688 5.309 1.688 7.313 C 1.688 9.352 2.742 11.18 4.5 12.199 C 6.223 13.219 8.367 13.219 10.125 12.199 C 11.848 11.18 12.938 9.352 12.938 7.313 Z M 11.848 13.078 C 10.582 14.063 9 14.625 7.313 14.625 C 3.27 14.625 0 11.355 0 7.313 C 0 3.305 3.27 0 7.313 0 C 11.32 0 14.625 3.305 14.625 7.313 C 14.625 9.035 14.027 10.617 13.043 11.883 L 17.754 16.559 C 18.07 16.91 18.07 17.438 17.754 17.754 C 17.402 18.105 16.875 18.105 16.559 17.754 L 11.848 13.078 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.004 0.991)\"/>"
    },
    "Settings": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 8.622 0 C 9.22 0 9.782 0.07 10.345 0.176 C 10.626 0.246 11.118 0.387 11.399 0.879 C 11.47 1.02 11.505 1.16 11.54 1.301 L 11.892 2.672 C 11.927 2.848 12.278 3.059 12.489 2.988 L 13.825 2.602 C 13.966 2.566 14.106 2.531 14.247 2.531 C 14.81 2.531 15.196 2.883 15.372 3.094 C 16.146 3.973 16.743 4.992 17.13 6.117 C 17.235 6.398 17.341 6.891 17.024 7.348 C 16.954 7.488 16.849 7.594 16.743 7.699 L 15.759 8.684 C 15.583 8.824 15.583 9.211 15.759 9.352 L 16.743 10.336 C 16.849 10.441 16.954 10.547 17.024 10.688 C 17.306 11.145 17.2 11.637 17.13 11.918 C 16.743 13.043 16.146 14.063 15.372 14.941 C 15.196 15.152 14.81 15.504 14.247 15.504 C 14.106 15.504 13.966 15.469 13.825 15.434 L 12.489 15.012 C 12.278 14.977 11.927 15.152 11.892 15.363 L 11.54 16.734 C 11.505 16.875 11.47 17.016 11.399 17.156 C 11.118 17.648 10.626 17.789 10.345 17.859 C 9.782 17.965 9.22 18 8.622 18 C 8.024 18 7.427 17.965 6.864 17.859 C 6.583 17.789 6.091 17.648 5.81 17.156 C 5.739 17.016 5.704 16.875 5.669 16.734 L 5.317 15.363 C 5.282 15.152 4.931 14.977 4.755 15.012 L 3.419 15.434 C 3.278 15.469 3.103 15.469 2.962 15.504 C 2.399 15.504 2.013 15.152 1.837 14.941 C 1.063 14.063 0.466 13.043 0.079 11.918 C 0.009 11.637 -0.097 11.145 0.185 10.652 C 0.255 10.547 0.36 10.406 0.466 10.301 L 1.485 9.352 C 1.626 9.211 1.626 8.824 1.485 8.684 L 0.466 7.699 C 0.36 7.594 0.255 7.488 0.185 7.348 C -0.097 6.891 0.009 6.398 0.079 6.117 C 0.466 4.992 1.063 3.973 1.837 3.094 C 2.013 2.883 2.399 2.531 2.962 2.531 C 3.103 2.531 3.278 2.566 3.419 2.602 L 4.755 2.988 C 4.931 3.059 5.282 2.848 5.317 2.672 L 5.669 1.301 C 5.704 1.16 5.739 1.02 5.81 0.879 C 6.091 0.387 6.583 0.246 6.864 0.176 C 7.427 0.07 8.024 0 8.622 0 Z M 7.286 1.828 L 6.97 3.059 C 6.688 4.184 5.388 4.957 4.263 4.641 L 3.032 4.254 C 2.47 4.957 2.013 5.73 1.696 6.574 L 2.646 7.453 C 3.489 8.262 3.489 9.773 2.646 10.582 L 1.696 11.461 C 2.013 12.305 2.47 13.078 3.032 13.781 L 4.263 13.395 C 5.388 13.078 6.688 13.852 6.97 14.977 L 7.286 16.207 C 8.13 16.383 9.079 16.383 9.958 16.207 L 10.239 14.977 C 10.521 13.852 11.821 13.078 12.946 13.395 L 14.177 13.781 C 14.739 13.078 15.196 12.305 15.513 11.461 L 14.599 10.582 C 13.755 9.773 13.755 8.262 14.599 7.453 L 15.513 6.574 C 15.196 5.73 14.739 4.957 14.177 4.254 L 12.946 4.641 C 11.856 4.957 10.521 4.184 10.239 3.059 L 9.958 1.828 C 9.079 1.652 8.13 1.652 7.286 1.828 Z M 6.935 9 C 6.935 9.633 7.251 10.16 7.778 10.477 C 8.271 10.793 8.938 10.793 9.466 10.477 C 9.958 10.16 10.31 9.633 10.31 9 C 10.31 8.402 9.958 7.875 9.466 7.559 C 8.938 7.242 8.271 7.242 7.778 7.559 C 7.251 7.875 6.935 8.402 6.935 9 Z M 8.622 12.375 C 7.392 12.375 6.302 11.742 5.669 10.688 C 5.071 9.668 5.071 8.367 5.669 7.313 C 6.302 6.293 7.392 5.625 8.622 5.625 C 9.817 5.625 10.907 6.293 11.54 7.313 C 12.138 8.367 12.138 9.668 11.54 10.688 C 10.907 11.742 9.817 12.375 8.622 12.375 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.382 1)\"/>"
    },
    "Share": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.969 7.301 C 11.426 7.301 11.813 7.688 11.813 8.145 L 11.813 10.008 L 16.031 6.176 L 11.813 2.379 L 11.813 4.207 C 11.813 4.7 11.426 5.051 10.969 5.051 L 6.188 5.051 C 3.691 5.051 1.688 7.09 1.688 9.551 C 1.688 10.114 1.723 10.606 1.863 11.028 C 2.461 8.883 4.395 7.301 6.75 7.301 L 10.969 7.301 Z M 10.125 8.989 L 10.125 9.024 L 6.75 9.024 C 4.887 9.024 3.375 10.536 3.375 12.399 C 3.375 12.997 3.516 13.454 3.691 13.805 C 3.762 13.911 3.797 13.981 3.867 14.086 C 3.973 14.192 4.043 14.297 4.148 14.368 C 4.148 14.403 4.184 14.403 4.184 14.438 C 4.359 14.614 4.465 14.825 4.465 15.071 C 4.465 15.457 4.184 15.739 3.797 15.739 C 3.691 15.739 3.586 15.739 3.516 15.704 C 3.41 15.633 3.27 15.563 3.129 15.457 C 3.023 15.387 2.918 15.317 2.813 15.247 C 2.672 15.141 2.531 15.036 2.391 14.93 C 1.336 14.016 0 12.293 0 9.551 C 0 6.141 2.742 3.364 6.188 3.364 L 10.125 3.364 L 10.125 1.114 C 10.125 0.692 10.371 0.27 10.793 0.094 C 11.18 -0.082 11.672 -0.011 11.988 0.305 L 17.613 5.368 C 17.859 5.579 18 5.86 18 6.176 C 18 6.528 17.859 6.809 17.613 7.02 L 11.988 12.082 C 11.672 12.399 11.18 12.469 10.793 12.293 C 10.371 12.118 10.125 11.696 10.125 11.239 L 10.125 8.989 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.131)\"/>"
    },
    "SlotMenuVariantMoreAudio": {
      viewBox: "0 0 219 144",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 48) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 96) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "SlotMenuVariantMorePodcast": {
      viewBox: "0 0 219 144",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 48) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 96) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "SlotMenuVariantShare": {
      viewBox: "0 0 219 288",
      body: "<path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 48) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 96) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 144) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 192) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/><path d=\"M 10.703 4.48 C 10.703 3.494 10.14 2.579 9.295 2.051 C 8.415 1.558 7.323 1.558 6.478 2.051 C 5.598 2.579 5.07 3.494 5.07 4.48 C 5.07 5.501 5.598 6.417 6.478 6.945 C 7.323 7.438 8.415 7.438 9.295 6.945 C 10.14 6.417 10.703 5.501 10.703 4.48 Z M 3.38 4.48 C 3.38 2.896 4.225 1.417 5.633 0.607 C 7.006 -0.202 8.732 -0.202 10.14 0.607 C 11.513 1.417 12.393 2.896 12.393 4.48 C 12.393 6.1 11.513 7.578 10.14 8.388 C 8.732 9.198 7.006 9.198 5.633 8.388 C 4.225 7.578 3.38 6.1 3.38 4.48 Z M 1.725 16.31 L 14.013 16.31 C 13.696 14.092 11.795 12.367 9.471 12.367 L 6.267 12.367 C 3.943 12.367 2.042 14.092 1.725 16.31 Z M 0 16.979 C 0 13.493 2.781 10.677 6.267 10.677 L 9.471 10.677 C 12.956 10.677 15.773 13.493 15.773 16.979 C 15.773 17.542 15.28 18 14.717 18 L 1.021 18 C 0.458 18 0 17.542 0 16.979 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0 240) matrix(1 0 0 1 12 0) matrix(1 0 0 1 0 14) matrix(1 0 0 1 2.113 0) matrix(1 0 0 1 0 1)\"/>"
    },
    "Stopwatch": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 5.625 0.888 C 5.625 0.407 6.064 0 6.68 0 L 11.602 0 C 12.173 0 12.656 0.407 12.656 0.888 C 12.656 1.406 12.173 1.776 11.602 1.776 L 10.195 1.776 L 10.195 3.627 C 12.085 3.812 13.799 4.478 15.161 5.514 L 16.479 4.404 C 16.875 4.071 17.534 4.071 17.93 4.404 C 18.369 4.774 18.369 5.329 17.93 5.662 L 16.567 6.809 C 17.622 8.067 18.281 9.622 18.281 11.25 C 18.281 15.506 14.15 18.947 9.141 18.947 C 4.087 18.947 0 15.506 0 11.25 C 0 7.327 3.516 4.071 8.086 3.627 L 8.086 1.776 L 6.68 1.776 C 6.064 1.776 5.625 1.406 5.625 0.888 Z M 9.141 17.171 C 11.646 17.171 13.931 16.061 15.205 14.211 C 16.479 12.397 16.479 10.14 15.205 8.289 C 13.931 6.476 11.646 5.329 9.141 5.329 C 6.592 5.329 4.307 6.476 3.032 8.289 C 1.758 10.14 1.758 12.397 3.032 14.211 C 4.307 16.061 6.592 17.171 9.141 17.171 Z M 10.195 7.993 L 10.195 11.842 C 10.195 12.36 9.712 12.73 9.141 12.73 C 8.525 12.73 8.086 12.36 8.086 11.842 L 8.086 7.993 C 8.086 7.512 8.525 7.105 9.141 7.105 C 9.712 7.105 10.195 7.512 10.195 7.993 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.859 0.682)\"/>"
    },
    "Subscriber": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 9.258 0 C 9.61 0 9.891 0.211 10.032 0.492 L 12.458 5.449 L 17.837 6.258 C 18.153 6.293 18.399 6.504 18.504 6.82 C 18.61 7.137 18.54 7.453 18.294 7.699 L 14.391 11.566 L 15.305 17.016 C 15.376 17.332 15.235 17.684 14.989 17.859 C 14.708 18.035 14.356 18.07 14.075 17.93 L 9.258 15.328 L 4.477 17.93 C 4.161 18.07 3.844 18.035 3.563 17.859 C 3.317 17.648 3.176 17.332 3.247 17.016 L 4.161 11.566 L 0.258 7.699 C 0.012 7.453 -0.058 7.137 0.047 6.82 C 0.153 6.539 0.399 6.293 0.715 6.258 L 6.094 5.449 L 8.52 0.492 C 8.661 0.211 8.942 0 9.258 0 Z M 9.258 2.777 L 7.43 6.609 C 7.29 6.855 7.079 7.031 6.797 7.066 L 2.649 7.664 L 5.637 10.652 C 5.848 10.863 5.954 11.145 5.883 11.391 L 5.18 15.609 L 8.872 13.641 C 9.118 13.5 9.434 13.5 9.68 13.641 L 13.372 15.609 L 12.669 11.426 C 12.598 11.145 12.704 10.863 12.915 10.688 L 15.903 7.664 L 11.754 7.066 C 11.473 7.031 11.262 6.855 11.122 6.609 L 9.258 2.777 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.724 0.992)\"/>"
    },
    "ThumbsDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 11.355 15.68 C 10.02 16.066 8.613 15.258 8.227 13.922 L 8.051 13.219 C 7.91 12.762 7.664 12.34 7.348 11.988 L 5.555 10.02 C 5.238 9.668 5.273 9.141 5.59 8.824 C 5.941 8.508 6.469 8.543 6.785 8.895 L 8.613 10.863 C 9.105 11.391 9.457 12.059 9.668 12.762 L 9.844 13.465 C 9.984 13.922 10.441 14.168 10.898 14.063 C 11.355 13.922 11.602 13.465 11.496 13.008 L 11.285 12.305 C 11.074 11.602 10.758 10.934 10.336 10.336 C 10.16 10.09 10.16 9.738 10.301 9.457 C 10.441 9.176 10.723 9 11.039 9 L 15.75 9 C 16.031 9 16.313 8.754 16.313 8.438 C 16.313 8.227 16.137 8.016 15.926 7.91 C 15.68 7.84 15.469 7.594 15.398 7.348 C 15.328 7.066 15.398 6.785 15.609 6.574 C 15.68 6.469 15.75 6.363 15.75 6.188 C 15.75 5.941 15.539 5.695 15.293 5.66 C 14.977 5.59 14.73 5.379 14.66 5.133 C 14.555 4.852 14.59 4.535 14.766 4.289 C 14.836 4.219 14.906 4.078 14.906 3.938 C 14.906 3.727 14.73 3.516 14.52 3.41 C 14.133 3.27 13.922 2.848 14.027 2.426 C 14.027 2.355 14.063 2.32 14.063 2.25 C 14.063 1.969 13.781 1.688 13.5 1.688 L 10.055 1.688 C 9.598 1.688 9.176 1.828 8.824 2.074 L 6.645 3.516 C 6.258 3.797 5.73 3.691 5.484 3.27 C 5.203 2.883 5.309 2.391 5.695 2.109 L 7.875 0.668 C 8.508 0.246 9.281 0 10.055 0 L 13.5 0 C 14.695 0 15.68 0.984 15.75 2.18 C 16.242 2.602 16.594 3.234 16.594 3.938 C 16.594 4.113 16.559 4.254 16.523 4.395 C 17.086 4.816 17.438 5.449 17.438 6.188 C 17.438 6.434 17.402 6.645 17.332 6.855 C 17.719 7.277 18 7.84 18 8.438 C 18 9.703 16.98 10.688 15.75 10.688 L 12.48 10.688 C 12.656 11.074 12.797 11.461 12.902 11.848 L 13.113 12.551 C 13.5 13.887 12.727 15.293 11.355 15.68 Z M 1.125 12.375 C 0.492 12.375 0 11.883 0 11.25 L 0 3.375 C 0 2.777 0.492 2.25 1.125 2.25 L 3.375 2.25 C 3.973 2.25 4.5 2.777 4.5 3.375 L 4.5 11.25 C 4.5 11.883 3.973 12.375 3.375 12.375 L 1.125 12.375 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.112)\"/>"
    },
    "ThumbsUp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 11.355 0.099 C 12.727 0.486 13.5 1.892 13.113 3.228 L 12.902 3.931 C 12.797 4.318 12.656 4.705 12.48 5.056 L 15.75 5.056 C 16.98 5.056 18 6.076 18 7.306 C 18 7.939 17.719 8.502 17.332 8.924 C 17.402 9.135 17.438 9.346 17.438 9.592 C 17.438 10.295 17.086 10.963 16.523 11.385 C 16.559 11.525 16.594 11.666 16.594 11.842 C 16.594 12.545 16.242 13.178 15.75 13.599 C 15.68 14.795 14.695 15.779 13.5 15.779 L 10.055 15.779 C 9.281 15.779 8.508 15.533 7.875 15.111 L 5.695 13.67 C 5.309 13.389 5.203 12.896 5.484 12.474 C 5.73 12.088 6.258 11.982 6.645 12.264 L 8.824 13.705 C 9.176 13.951 9.598 14.092 10.055 14.092 L 13.5 14.092 C 13.781 14.092 14.063 13.81 14.063 13.529 C 14.063 13.459 14.027 13.424 14.027 13.353 C 13.922 12.931 14.133 12.51 14.52 12.334 C 14.73 12.264 14.906 12.053 14.906 11.842 C 14.906 11.701 14.836 11.56 14.766 11.49 C 14.59 11.244 14.555 10.928 14.66 10.646 C 14.73 10.365 14.977 10.189 15.293 10.119 C 15.539 10.084 15.75 9.838 15.75 9.556 C 15.75 9.416 15.68 9.31 15.609 9.205 C 15.398 8.994 15.328 8.713 15.398 8.431 C 15.469 8.15 15.68 7.939 15.926 7.834 C 16.137 7.764 16.313 7.553 16.313 7.306 C 16.313 7.025 16.031 6.744 15.75 6.744 L 11.039 6.744 C 10.723 6.744 10.441 6.568 10.301 6.287 C 10.16 6.006 10.16 5.689 10.336 5.443 C 10.758 4.846 11.074 4.178 11.285 3.474 L 11.496 2.771 C 11.602 2.314 11.355 1.857 10.898 1.717 C 10.441 1.611 9.984 1.857 9.844 2.314 L 9.668 3.017 C 9.457 3.721 9.105 4.353 8.613 4.916 L 6.785 6.885 C 6.469 7.236 5.941 7.271 5.59 6.955 C 5.273 6.639 5.238 6.111 5.555 5.76 L 7.348 3.791 C 7.664 3.439 7.91 3.017 8.051 2.56 L 8.227 1.857 C 8.613 0.486 10.02 -0.287 11.355 0.099 Z M 1.125 5.619 L 3.375 5.619 C 3.973 5.619 4.5 6.146 4.5 6.744 L 4.5 14.619 C 4.5 15.252 3.973 15.744 3.375 15.744 L 1.125 15.744 C 0.492 15.744 0 15.252 0 14.619 L 0 6.744 C 0 6.146 0.492 5.619 1.125 5.619 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.110)\"/>"
    },
    "TikTok": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 14.012 6.563 C 12.606 6.594 11.294 6.156 10.169 5.344 L 10.169 10.938 C 10.169 13.063 8.856 14.938 6.856 15.688 C 4.887 16.438 2.637 15.875 1.262 14.281 C -0.144 12.656 -0.394 10.375 0.606 8.5 C 1.606 6.656 3.669 5.625 5.794 5.906 L 5.794 8.719 C 4.825 8.406 3.762 8.75 3.169 9.563 C 2.606 10.406 2.606 11.5 3.2 12.313 C 3.794 13.125 4.856 13.469 5.794 13.156 C 6.762 12.844 7.419 11.938 7.419 10.938 L 7.419 0 L 10.169 0 C 10.169 0.25 10.169 0.469 10.231 0.719 C 10.419 1.75 11.012 2.656 11.919 3.219 C 12.512 3.625 13.262 3.844 14.012 3.844 L 14.012 6.563 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.994 1.992)\"/>"
    },
    "Unfollow": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 7.875 1.688 C 6.855 1.688 5.941 2.25 5.414 3.094 C 4.922 3.973 4.922 5.063 5.414 5.906 C 5.941 6.785 6.855 7.313 7.875 7.313 C 8.859 7.313 9.773 6.785 10.301 5.906 C 10.793 5.063 10.793 3.973 10.301 3.094 C 9.773 2.25 8.859 1.688 7.875 1.688 Z M 7.875 9 C 6.258 9 4.781 8.156 3.973 6.75 C 3.164 5.379 3.164 3.656 3.973 2.25 C 4.781 0.879 6.258 0 7.875 0 C 9.457 0 10.934 0.879 11.742 2.25 C 12.551 3.656 12.551 5.379 11.742 6.75 C 10.934 8.156 9.457 9 7.875 9 Z M 6.258 12.375 C 3.938 12.375 2.039 14.098 1.723 16.313 L 13.992 16.313 C 13.676 14.098 11.777 12.375 9.457 12.375 L 6.258 12.375 Z M 6.258 10.688 L 9.457 10.688 C 12.938 10.688 15.75 13.5 15.75 16.98 C 15.75 17.543 15.258 18 14.695 18 L 1.02 18 C 0.457 18 0 17.543 0 16.98 C 0 13.5 2.777 10.688 6.258 10.688 Z M 16.594 7.031 L 21.656 7.031 C 22.113 7.031 22.5 7.418 22.5 7.875 C 22.5 8.367 22.113 8.719 21.656 8.719 L 16.594 8.719 C 16.102 8.719 15.75 8.367 15.75 7.875 C 15.75 7.418 16.102 7.031 16.594 7.031 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.250 1)\"/>"
    },
    "User": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.688 4.474 C 10.688 3.489 10.125 2.575 9.281 2.048 C 8.402 1.556 7.313 1.556 6.469 2.048 C 5.59 2.575 5.063 3.489 5.063 4.474 C 5.063 5.493 5.59 6.407 6.469 6.935 C 7.313 7.427 8.402 7.427 9.281 6.935 C 10.125 6.407 10.688 5.493 10.688 4.474 Z M 3.375 4.474 C 3.375 2.892 4.219 1.415 5.625 0.606 C 6.996 -0.202 8.719 -0.202 10.125 0.606 C 11.496 1.415 12.375 2.892 12.375 4.474 C 12.375 6.091 11.496 7.567 10.125 8.376 C 8.719 9.185 6.996 9.185 5.625 8.376 C 4.219 7.567 3.375 6.091 3.375 4.474 Z M 1.723 16.286 L 13.992 16.286 C 13.676 14.071 11.777 12.349 9.457 12.349 L 6.258 12.349 C 3.938 12.349 2.039 14.071 1.723 16.286 Z M 0 16.954 C 0 13.474 2.777 10.661 6.258 10.661 L 9.457 10.661 C 12.938 10.661 15.75 13.474 15.75 16.954 C 15.75 17.517 15.258 17.974 14.695 17.974 L 1.02 17.974 C 0.457 17.974 0 17.517 0 16.954 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.125 1.013)\"/>"
    },
    "Users": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 5.063 5.625 C 4.043 5.625 3.129 5.098 2.602 4.219 C 2.109 3.375 2.109 2.285 2.602 1.406 C 3.129 0.563 4.043 0 5.063 0 C 6.047 0 6.961 0.563 7.488 1.406 C 7.98 2.285 7.98 3.375 7.488 4.219 C 6.961 5.098 6.047 5.625 5.063 5.625 Z M 18 5.625 C 16.98 5.625 16.066 5.098 15.539 4.219 C 15.047 3.375 15.047 2.285 15.539 1.406 C 16.066 0.563 16.98 0 18 0 C 18.984 0 19.898 0.563 20.426 1.406 C 20.918 2.285 20.918 3.375 20.426 4.219 C 19.898 5.098 18.984 5.625 18 5.625 Z M 0 10.512 C 0 8.438 1.652 6.75 3.727 6.75 L 5.238 6.75 C 5.801 6.75 6.328 6.891 6.82 7.102 C 6.75 7.348 6.75 7.629 6.75 7.875 C 6.75 9.246 7.313 10.441 8.262 11.25 L 0.738 11.25 C 0.316 11.25 0 10.934 0 10.512 Z M 14.203 11.25 C 15.152 10.441 15.75 9.246 15.75 7.875 C 15.75 7.629 15.715 7.348 15.68 7.102 C 16.137 6.891 16.664 6.75 17.227 6.75 L 18.738 6.75 C 20.813 6.75 22.5 8.438 22.5 10.512 C 22.5 10.934 22.148 11.25 21.727 11.25 L 14.203 11.25 Z M 11.25 6.188 C 10.617 6.188 10.09 6.539 9.773 7.031 C 9.457 7.559 9.457 8.227 9.773 8.719 C 10.09 9.246 10.617 9.563 11.25 9.563 C 11.848 9.563 12.375 9.246 12.691 8.719 C 13.008 8.227 13.008 7.559 12.691 7.031 C 12.375 6.539 11.848 6.188 11.25 6.188 Z M 11.25 11.25 C 10.02 11.25 8.93 10.617 8.297 9.563 C 7.699 8.543 7.699 7.242 8.297 6.188 C 8.93 5.168 10.02 4.5 11.25 4.5 C 12.445 4.5 13.535 5.168 14.168 6.188 C 14.766 7.242 14.766 8.543 14.168 9.563 C 13.535 10.617 12.445 11.25 11.25 11.25 Z M 9.176 14.063 C 7.77 14.063 6.609 15.047 6.258 16.313 L 16.207 16.313 C 15.855 15.047 14.695 14.063 13.289 14.063 L 9.176 14.063 Z M 9.176 12.375 L 13.289 12.375 C 15.891 12.375 18 14.484 18 17.086 C 18 17.613 17.578 18 17.051 18 L 5.414 18 C 4.887 18 4.5 17.578 4.5 17.086 C 4.5 14.484 6.574 12.375 9.176 12.375 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -1.250 1)\"/>"
    },
    "Video": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 2.25 1.688 C 1.934 1.688 1.688 1.969 1.688 2.25 L 1.688 11.25 C 1.688 11.566 1.934 11.813 2.25 11.813 L 11.25 11.813 C 11.531 11.813 11.813 11.566 11.813 11.25 L 11.813 2.25 C 11.813 1.969 11.531 1.688 11.25 1.688 L 2.25 1.688 Z M 0 2.25 C 0 1.02 0.984 0 2.25 0 L 11.25 0 C 12.48 0 13.5 1.02 13.5 2.25 L 13.5 11.25 C 13.5 12.516 12.48 13.5 11.25 13.5 L 2.25 13.5 C 0.984 13.5 0 12.516 0 11.25 L 0 2.25 Z M 18.563 10.547 L 18.563 2.988 L 14.625 4.746 L 14.625 2.918 L 18.281 1.266 C 18.457 1.195 18.633 1.125 18.844 1.125 C 19.617 1.125 20.25 1.758 20.25 2.531 L 20.25 11.004 C 20.25 11.777 19.617 12.375 18.844 12.375 C 18.633 12.375 18.457 12.34 18.281 12.27 L 14.625 10.617 L 14.625 8.754 L 18.563 10.547 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 -0.125 3.250)\"/>"
    },
    "Volume": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 10.582 0.094 C 10.969 0.27 11.25 0.692 11.25 1.114 L 11.25 14.614 C 11.25 15.071 10.969 15.457 10.582 15.668 C 10.16 15.844 9.703 15.774 9.352 15.457 L 4.605 11.239 L 2.25 11.239 C 0.984 11.239 0 10.254 0 8.989 L 0 6.739 C 0 5.508 0.984 4.489 2.25 4.489 L 4.605 4.489 L 9.352 0.305 C 9.703 -0.011 10.16 -0.082 10.582 0.094 Z M 16.629 2.625 C 18.141 3.891 19.125 5.754 19.125 7.864 C 19.125 10.008 18.141 11.872 16.629 13.102 C 16.242 13.418 15.715 13.348 15.434 12.997 C 15.117 12.645 15.188 12.118 15.539 11.801 C 16.699 10.887 17.438 9.481 17.438 7.864 C 17.438 6.282 16.699 4.875 15.539 3.961 C 15.188 3.645 15.152 3.118 15.434 2.766 C 15.715 2.414 16.242 2.344 16.629 2.625 Z M 14.484 5.262 C 15.258 5.895 15.75 6.809 15.75 7.864 C 15.75 8.954 15.258 9.868 14.484 10.5 C 14.133 10.782 13.605 10.747 13.289 10.36 C 13.008 10.008 13.078 9.481 13.43 9.2 C 13.816 8.883 14.063 8.391 14.063 7.864 C 14.063 7.336 13.816 6.879 13.43 6.563 C 13.078 6.282 13.008 5.754 13.289 5.368 C 13.605 5.016 14.133 4.981 14.484 5.262 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.438 2.119)\"/>"
    },
    "Warning": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 8.719 1.863 L 1.758 13.289 C 1.688 13.395 1.688 13.465 1.688 13.57 C 1.688 13.852 1.898 14.063 2.18 14.063 L 15.785 14.063 C 16.066 14.063 16.313 13.852 16.313 13.57 C 16.313 13.465 16.277 13.395 16.207 13.289 L 9.246 1.863 C 9.211 1.758 9.105 1.688 9 1.688 C 8.859 1.688 8.789 1.758 8.719 1.863 Z M 7.277 0.984 C 7.629 0.387 8.297 0 9 0 C 9.668 0 10.336 0.387 10.688 0.984 L 17.648 12.41 C 17.859 12.762 18 13.148 18 13.57 C 18 14.766 17.016 15.75 15.785 15.75 L 2.18 15.75 C 0.984 15.75 0 14.766 0 13.57 C 0 13.148 0.105 12.762 0.316 12.41 L 7.277 0.984 Z M 10.125 11.813 C 10.125 12.445 9.598 12.938 9 12.938 C 8.367 12.938 7.875 12.445 7.875 11.813 C 7.875 11.215 8.367 10.688 9 10.688 C 9.598 10.688 10.125 11.215 10.125 11.813 Z M 9.844 5.344 L 9.844 8.719 C 9.844 9.211 9.457 9.563 9 9.563 C 8.508 9.563 8.156 9.211 8.156 8.719 L 8.156 5.344 C 8.156 4.887 8.508 4.5 9 4.5 C 9.457 4.5 9.844 4.887 9.844 5.344 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.125)\"/>"
    },
    "X": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M 11.344 0 L 13.531 0 L 8.719 5.531 L 14.406 13 L 9.969 13 L 6.469 8.469 L 2.5 13 L 0.281 13 L 5.438 7.125 L 0 0 L 4.563 0 L 7.688 4.156 L 11.344 0 Z M 10.563 11.688 L 11.781 11.688 L 3.906 1.25 L 2.594 1.25 L 10.563 11.688 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.797 3.500)\"/>"
    },
    // === Uploaded icons (override + additions) ===
    "Abo": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M18 3.8125H2.25C1.93359 3.8125 1.6875 4.09375 1.6875 4.375V15.625C1.6875 15.9414 1.93359 16.1875 2.25 16.1875H18C18.2812 16.1875 18.5625 15.9414 18.5625 15.625V4.375C18.5625 4.09375 18.2812 3.8125 18 3.8125ZM2.25 2.125H18C19.2305 2.125 20.25 3.14453 20.25 4.375V15.625C20.25 16.8906 19.2305 17.875 18 17.875H2.25C0.984375 17.875 0 16.8906 0 15.625V4.375C0 3.14453 0.984375 2.125 2.25 2.125ZM7.3125 10C6.50391 10 5.76562 9.57812 5.34375 8.875C4.95703 8.20703 4.95703 7.32812 5.34375 6.625C5.76562 5.95703 6.50391 5.5 7.3125 5.5C8.08594 5.5 8.82422 5.95703 9.24609 6.625C9.63281 7.32812 9.63281 8.20703 9.24609 8.875C8.82422 9.57812 8.08594 10 7.3125 10ZM6.1875 11.125H8.4375C9.98438 11.125 11.25 12.3906 11.25 13.9375C11.25 14.2539 10.9688 14.5 10.6875 14.5H3.9375C3.62109 14.5 3.375 14.2539 3.375 13.9375C3.375 12.3906 4.60547 11.125 6.1875 11.125ZM13.2188 6.0625H16.0312C16.4883 6.0625 16.875 6.44922 16.875 6.90625C16.875 7.39844 16.4883 7.75 16.0312 7.75H13.2188C12.7266 7.75 12.375 7.39844 12.375 6.90625C12.375 6.44922 12.7266 6.0625 13.2188 6.0625ZM13.2188 9.4375H16.0312C16.4883 9.4375 16.875 9.82422 16.875 10.2812C16.875 10.7734 16.4883 11.125 16.0312 11.125H13.2188C12.7266 11.125 12.375 10.7734 12.375 10.2812C12.375 9.82422 12.7266 9.4375 13.2188 9.4375Z\" fill=\"currentColor\"></path>"
    },
    "Add": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.8438 3.53125V9.15625H16.4688C16.9258 9.15625 17.3125 9.54297 17.3125 10C17.3125 10.4922 16.9258 10.8438 16.4688 10.8438H10.8438V16.4688C10.8438 16.9609 10.457 17.3125 10 17.3125C9.50781 17.3125 9.15625 16.9609 9.15625 16.4688V10.8438H3.53125C3.03906 10.8438 2.6875 10.4922 2.6875 10C2.6875 9.54297 3.03906 9.15625 3.53125 9.15625H9.15625V3.53125C9.15625 3.07422 9.50781 2.6875 10 2.6875C10.457 2.6875 10.8438 3.07422 10.8438 3.53125Z\" fill=\"currentColor\"></path>"
    },
    "AddCart": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M8.54297 1.09781C8.92969 1.30874 9.10547 1.83609 8.89453 2.25796L6.01172 7.74234H14.2031L11.3203 2.25796C11.1094 1.83609 11.2852 1.30874 11.6719 1.09781C12.0938 0.886869 12.6211 1.06265 12.832 1.44937L16.1016 7.74234H19.4062C19.8633 7.74234 20.25 8.12906 20.25 8.58609C20.25 9.07828 19.8633 9.42984 19.4062 9.42984H18.7031L16.7344 17.3048C16.4883 18.2892 15.5742 18.9923 14.5547 18.9923H5.69531C4.64062 18.9923 3.76172 18.2892 3.48047 17.3048L1.54688 9.42984H0.84375C0.351562 9.42984 0 9.07828 0 8.58609C0 8.12906 0.351562 7.74234 0.84375 7.74234H4.11328L7.38281 1.44937C7.59375 1.06265 8.12109 0.886869 8.54297 1.09781ZM16.9453 9.42984H3.26953L5.13281 16.883C5.20312 17.1291 5.41406 17.3048 5.69531 17.3048H14.5547C14.8008 17.3048 15.0117 17.1291 15.082 16.883L16.9453 9.42984ZM7.03125 13.3673C7.03125 12.9103 7.38281 12.5236 7.875 12.5236H9.28125V11.1173C9.28125 10.6603 9.63281 10.2736 10.125 10.2736C10.582 10.2736 10.9688 10.6603 10.9688 11.1173V12.5236H12.375C12.832 12.5236 13.2188 12.9103 13.2188 13.3673C13.2188 13.8595 12.832 14.2111 12.375 14.2111H10.9688V15.6173C10.9688 16.1095 10.582 16.4611 10.125 16.4611C9.63281 16.4611 9.28125 16.1095 9.28125 15.6173V14.2111H7.875C7.38281 14.2111 7.03125 13.8595 7.03125 13.3673Z\" fill=\"currentColor\"></path>"
    },
    "AddPin": {
      viewBox: "0 0 20 22",
      body: "<path d=\"M3.16968 0.277771H16.8304C17.4833 0.277771 18.0357 0.707459 18.0357 1.21527C18.0357 1.72308 17.4833 2.15277 16.8304 2.15277H15.3237L15.8259 7.5434C16.6797 8.05121 17.5335 8.67621 18.1864 9.4184C18.99 10.3168 19.6429 11.4106 19.6429 12.5434C19.6429 13.3637 18.7891 14.0278 17.7344 14.0278H2.26566C1.21097 14.0278 0.357178 13.3637 0.357178 12.5434C0.357178 11.4106 1.01008 10.3168 1.81365 9.4184C2.46655 8.67621 3.32035 8.05121 4.17414 7.5434L4.67637 2.15277H3.16968C2.51678 2.15277 1.96432 1.72308 1.96432 1.21527C1.96432 0.707459 2.51678 0.277771 3.16968 0.277771ZM12.913 2.15277H7.08709L6.58486 7.69965L6.48441 8.55902L5.58039 9.06683C4.92749 9.45746 4.27459 9.96527 3.77236 10.5121C3.32035 11.02 2.91856 11.5668 2.81812 12.1528H17.182C17.1317 11.645 16.7802 11.1762 16.4788 10.7465C15.8762 10.1215 15.2232 9.53558 14.4197 9.06683L13.5157 8.55902L13.4152 7.69965L12.913 2.15277ZM8.79468 20.5903V15.9028H11.2054V20.5903C11.2054 21.0981 10.6529 21.5278 10 21.5278C9.34713 21.5278 8.79468 21.0981 8.79468 20.5903Z\" fill=\"currentColor\"></path>"
    },
    "AddPlaylist": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.625 4.07812C10.625 3.62109 10.9766 3.23438 11.4688 3.23438L17.0312 3.23438C17.4883 3.23438 17.875 3.62109 17.875 4.07812C17.875 4.57031 17.4883 4.92188 17.0312 4.92188H11.4688C10.9766 4.92188 10.625 4.57031 10.625 4.07812ZM10.875 8.57812C10.875 8.12109 11.2266 7.73438 11.7188 7.73438H17.0312C17.4883 7.73438 17.875 8.12109 17.875 8.57812C17.875 9.07031 17.4883 9.42188 17.0312 9.42188H11.7188C11.2266 9.42188 10.875 9.07031 10.875 8.57812ZM2.96875 12.2344H17.0312C17.4883 12.2344 17.875 12.6211 17.875 13.0781C17.875 13.5703 17.4883 13.9219 17.0312 13.9219H2.96875C2.47656 13.9219 2.125 13.5703 2.125 13.0781C2.125 12.6211 2.47656 12.2344 2.96875 12.2344ZM2.125 17.5781C2.125 17.1211 2.47656 16.7344 2.96875 16.7344H17.0312C17.4883 16.7344 17.875 17.1211 17.875 17.5781C17.875 18.0703 17.4883 18.4219 17.0312 18.4219H2.96875C2.47656 18.4219 2.125 18.0703 2.125 17.5781Z\" fill=\"currentColor\"></path> <path d=\"M6.75 3.39062V6.20312H9.5625C9.89453 6.20312 10.1875 6.49609 10.1875 6.82812C10.1875 7.17969 9.89453 7.45312 9.5625 7.45312H6.75V10.2656C6.75 10.6172 6.45703 10.8906 6.125 10.8906C5.77344 10.8906 5.5 10.6172 5.5 10.2656V7.45312H2.6875C2.33594 7.45312 2.0625 7.17969 2.0625 6.82812C2.0625 6.49609 2.33594 6.20312 2.6875 6.20312H5.5V3.39062C5.5 3.05859 5.77344 2.76562 6.125 2.76562C6.45703 2.76562 6.75 3.05859 6.75 3.39062Z\" fill=\"currentColor\"></path>"
    },
    "AddPlaylist": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.625 4.07812C10.625 3.62109 10.9766 3.23438 11.4688 3.23438L17.0312 3.23438C17.4883 3.23438 17.875 3.62109 17.875 4.07812C17.875 4.57031 17.4883 4.92188 17.0312 4.92188H11.4688C10.9766 4.92188 10.625 4.57031 10.625 4.07812ZM10.875 8.57812C10.875 8.12109 11.2266 7.73438 11.7188 7.73438H17.0312C17.4883 7.73438 17.875 8.12109 17.875 8.57812C17.875 9.07031 17.4883 9.42188 17.0312 9.42188H11.7188C11.2266 9.42188 10.875 9.07031 10.875 8.57812ZM2.96875 12.2344H17.0312C17.4883 12.2344 17.875 12.6211 17.875 13.0781C17.875 13.5703 17.4883 13.9219 17.0312 13.9219H2.96875C2.47656 13.9219 2.125 13.5703 2.125 13.0781C2.125 12.6211 2.47656 12.2344 2.96875 12.2344ZM2.125 17.5781C2.125 17.1211 2.47656 16.7344 2.96875 16.7344H17.0312C17.4883 16.7344 17.875 17.1211 17.875 17.5781C17.875 18.0703 17.4883 18.4219 17.0312 18.4219H2.96875C2.47656 18.4219 2.125 18.0703 2.125 17.5781Z\" fill=\"currentColor\"></path> <path d=\"M6.75 3.39062V6.20312H9.5625C9.89453 6.20312 10.1875 6.49609 10.1875 6.82812C10.1875 7.17969 9.89453 7.45312 9.5625 7.45312H6.75V10.2656C6.75 10.6172 6.45703 10.8906 6.125 10.8906C5.77344 10.8906 5.5 10.6172 5.5 10.2656V7.45312H2.6875C2.33594 7.45312 2.0625 7.17969 2.0625 6.82812C2.0625 6.49609 2.33594 6.20312 2.6875 6.20312H5.5V3.39062C5.5 3.05859 5.77344 2.76562 6.125 2.76562C6.45703 2.76562 6.75 3.05859 6.75 3.39062Z\" fill=\"currentColor\"></path>"
    },
    "Analyse": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M8.32129 2.67871C6.28223 2.67871 4.4541 3.76855 3.43457 5.49121C2.41504 7.24902 2.41504 9.39355 3.43457 11.1162C4.4541 12.874 6.28223 13.9287 8.32129 13.9287C10.3252 13.9287 12.1533 12.874 13.1729 11.1162C14.1924 9.39355 14.1924 7.24902 13.1729 5.49121C12.1533 3.76855 10.3252 2.67871 8.32129 2.67871ZM8.32129 15.6162C4.27832 15.6162 1.00879 12.3467 1.00879 8.30371C1.00879 4.2959 4.27832 0.991211 8.32129 0.991211C12.3291 0.991211 15.6338 4.2959 15.6338 8.30371C15.6338 10.0264 15.0361 11.6084 14.0518 12.874L18.7275 17.585C19.0791 17.9014 19.0791 18.4287 18.7275 18.7451C18.4111 19.0967 17.8838 19.0967 17.5674 18.7451L12.8564 14.0693C11.5908 15.0537 10.0088 15.6162 8.32129 15.6162ZM4.66504 8.58496C4.66504 8.12793 5.0166 7.74121 5.50879 7.74121C5.96582 7.74121 6.35254 8.12793 6.35254 8.58496V10.835C6.35254 11.3271 5.96582 11.6787 5.50879 11.6787C5.0166 11.6787 4.66504 11.3271 4.66504 10.835V8.58496ZM7.47754 5.20996C7.47754 4.75293 7.8291 4.36621 8.32129 4.36621C8.77832 4.36621 9.16504 4.75293 9.16504 5.20996V10.835C9.16504 11.3271 8.77832 11.6787 8.32129 11.6787C7.8291 11.6787 7.47754 11.3271 7.47754 10.835V5.20996ZM10.29 7.45996C10.29 7.00293 10.6416 6.61621 11.1338 6.61621C11.5908 6.61621 11.9775 7.00293 11.9775 7.45996V10.835C11.9775 11.3271 11.5908 11.6787 11.1338 11.6787C10.6416 11.6787 10.29 11.3271 10.29 10.835V7.45996Z\" fill=\"currentColor\"></path>"
    },
    "Api": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0044 1C10.6021 1 11.1646 1.07031 11.7271 1.17578C12.0083 1.24609 12.5005 1.38672 12.7817 1.87891C12.8521 2.01953 12.8872 2.16016 12.9224 2.30078L13.2739 3.67188C13.3091 3.84766 13.6606 4.05859 13.8716 3.98828L15.2075 3.60156C15.3481 3.56641 15.4888 3.53125 15.6294 3.53125C16.1919 3.53125 16.5786 3.88281 16.7544 4.09375C17.5278 4.97266 18.1255 5.99219 18.5122 7.11719C18.6177 7.39844 18.7231 7.89062 18.4067 8.34766C18.3364 8.48828 18.231 8.59375 18.1255 8.69922L17.1411 9.68359C16.9653 9.82422 16.9653 10.2109 17.1411 10.3516L18.1255 11.3359C18.231 11.4414 18.3364 11.5469 18.4067 11.6875C18.688 12.1445 18.5825 12.6367 18.5122 12.918C18.1255 14.043 17.5278 15.0625 16.7544 15.9414C16.5786 16.1523 16.1919 16.5039 15.6294 16.5039C15.4888 16.5039 15.3481 16.4688 15.2075 16.4336L13.8716 16.0117C13.6606 15.9766 13.3091 16.1523 13.2739 16.3633L12.9224 17.7344C12.8872 17.875 12.8521 18.0156 12.7817 18.1562C12.5005 18.6484 12.0083 18.7891 11.7271 18.8594C11.1646 18.9648 10.6021 19 10.0044 19C9.40674 19 8.80908 18.9648 8.24658 18.8594C7.96533 18.7891 7.47314 18.6484 7.19189 18.1562C7.12158 18.0156 7.08643 17.875 7.05127 17.7344L6.69971 16.3633C6.66455 16.1523 6.31299 15.9766 6.13721 16.0117L4.80127 16.4336C4.66064 16.4688 4.48486 16.4688 4.34424 16.5039C3.78174 16.5039 3.39502 16.1523 3.21924 15.9414C2.4458 15.0625 1.84814 14.043 1.46143 12.918C1.39111 12.6367 1.28564 12.1445 1.56689 11.6523C1.63721 11.5469 1.74268 11.4062 1.84814 11.3008L2.86768 10.3516C3.0083 10.2109 3.0083 9.82422 2.86768 9.68359L1.84814 8.69922C1.74268 8.59375 1.63721 8.48828 1.56689 8.34766C1.28564 7.89062 1.39111 7.39844 1.46143 7.11719C1.84814 5.99219 2.4458 4.97266 3.21924 4.09375C3.39502 3.88281 3.78174 3.53125 4.34424 3.53125C4.48486 3.53125 4.66064 3.56641 4.80127 3.60156L6.13721 3.98828C6.31299 4.05859 6.66455 3.84766 6.69971 3.67188L7.05127 2.30078C7.08643 2.16016 7.12158 2.01953 7.19189 1.87891C7.47314 1.38672 7.96533 1.24609 8.24658 1.17578C8.80908 1.07031 9.40674 1 10.0044 1ZM8.66846 2.82812L8.35205 4.05859C8.0708 5.18359 6.77002 5.95703 5.64502 5.64062L4.41455 5.25391C3.85205 5.95703 3.39502 6.73047 3.07861 7.57422L4.02783 8.45312C4.87158 9.26172 4.87158 10.7734 4.02783 11.582L3.07861 12.4609C3.39502 13.3047 3.85205 14.0781 4.41455 14.7812L5.64502 14.3945C6.77002 14.0781 8.0708 14.8516 8.35205 15.9766L8.66846 17.207C9.51221 17.3828 10.4614 17.3828 11.3403 17.207L11.6216 15.9766C11.9028 14.8516 13.2036 14.0781 14.3286 14.3945L15.5591 14.7812C16.1216 14.0781 16.5786 13.3047 16.895 12.4609L15.981 11.582C15.1372 10.7734 15.1372 9.26172 15.981 8.45312L16.895 7.57422C16.5786 6.73047 16.1216 5.95703 15.5591 5.25391L14.3286 5.64062C13.2388 5.95703 11.9028 5.18359 11.6216 4.05859L11.3403 2.82812C10.4614 2.65234 9.51221 2.65234 8.66846 2.82812ZM8.31689 10C8.31689 10.6328 8.6333 11.1602 9.16064 11.4766C9.65283 11.793 10.3208 11.793 10.8481 11.4766C11.3403 11.1602 11.6919 10.6328 11.6919 10C11.6919 9.40234 11.3403 8.875 10.8481 8.55859C10.3208 8.24219 9.65283 8.24219 9.16064 8.55859C8.6333 8.875 8.31689 9.40234 8.31689 10ZM10.0044 13.375C8.77393 13.375 7.68408 12.7422 7.05127 11.6875C6.45361 10.668 6.45361 9.36719 7.05127 8.3125C7.68408 7.29297 8.77393 6.625 10.0044 6.625C11.1997 6.625 12.2896 7.29297 12.9224 8.3125C13.52 9.36719 13.52 10.668 12.9224 11.6875C12.2896 12.7422 11.1997 13.375 10.0044 13.375Z\" fill=\"currentColor\"></path>"
    },
    "ArrowDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M9.3847 17.6289L3.47845 11.4414C3.16204 11.0898 3.16204 10.5625 3.5136 10.2461C3.86516 9.92969 4.39251 9.92969 4.70891 10.2812L9.17376 14.957V2.96875C9.17376 2.51172 9.52532 2.125 10.0175 2.125C10.4745 2.125 10.8613 2.51172 10.8613 2.96875V14.957L15.2909 10.2812C15.6074 9.92969 16.1699 9.92969 16.4863 10.2461C16.8378 10.5625 16.8378 11.0898 16.5214 11.4414L10.6152 17.6289C10.4394 17.8047 10.2284 17.875 10.0175 17.875C9.77141 17.875 9.56048 17.8047 9.3847 17.6289Z\" fill=\"currentColor\"></path>"
    },
    "ArrowLeft": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2.37109 10.6153C2.19531 10.4395 2.125 10.2286 2.125 9.98247C2.125 9.77154 2.19531 9.5606 2.37109 9.38482L8.55859 3.47857C8.91016 3.16216 9.4375 3.16216 9.75391 3.51372C10.0703 3.83013 10.0703 4.39263 9.71875 4.70904L5.04297 9.13872H17.0312C17.4883 9.13872 17.875 9.52544 17.875 9.98247C17.875 10.4747 17.4883 10.8262 17.0312 10.8262H5.04297L9.71875 15.2911C10.0703 15.6075 10.0703 16.1348 9.75391 16.4864C9.4375 16.8379 8.91016 16.8379 8.55859 16.5215L2.37109 10.6153Z\" fill=\"currentColor\"></path>"
    },
    "ArrowRight": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M17.5938 10.6153L11.4062 16.5215C11.0547 16.8379 10.5273 16.8379 10.2109 16.4864C9.89453 16.1348 9.89453 15.6075 10.2461 15.2911L14.9219 10.8262H2.96875C2.47656 10.8262 2.125 10.4747 2.125 9.98247C2.125 9.52544 2.47656 9.13872 2.96875 9.13872H14.9219L10.2461 4.70904C9.89453 4.39263 9.89453 3.83013 10.2109 3.51372C10.5273 3.16216 11.0898 3.16216 11.4062 3.47857L17.5938 9.38482C17.7695 9.5606 17.875 9.77154 17.875 9.98247C17.875 10.2286 17.7695 10.4395 17.5938 10.6153Z\" fill=\"currentColor\"></path>"
    },
    "ArrowUp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.6152 2.40625L16.5214 8.59375C16.8378 8.94531 16.8378 9.47266 16.4863 9.78906C16.1347 10.1055 15.6074 10.1055 15.2909 9.75391L10.8613 5.07812V17.0312C10.8613 17.5234 10.4745 17.875 10.0175 17.875C9.52532 17.875 9.17376 17.5234 9.17376 17.0312V5.07812L4.70891 9.75391C4.39251 10.1055 3.86516 10.1055 3.5136 9.78906C3.16204 9.47266 3.16204 8.91016 3.47845 8.59375L9.3847 2.40625C9.56048 2.23047 9.77141 2.125 10.0175 2.125C10.2284 2.125 10.4394 2.23047 10.6152 2.40625Z\" fill=\"currentColor\"></path>"
    },
    "Attention": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M12.7017 6.19835L4.95599 18.9123C4.87775 19.0296 4.87775 19.1079 4.87775 19.2252C4.87775 19.5382 5.11247 19.7729 5.42543 19.7729H20.5648C20.8778 19.7729 21.1516 19.5382 21.1516 19.2252C21.1516 19.1079 21.1125 19.0296 21.0342 18.9123L13.2885 6.19835C13.2494 6.08099 13.132 6.00275 13.0147 6.00275C12.8582 6.00275 12.78 6.08099 12.7017 6.19835ZM11.0978 5.22035C11.489 4.55532 12.2323 4.125 13.0147 4.125C13.7579 4.125 14.5012 4.55532 14.8924 5.22035L22.6381 17.9343C22.8729 18.3255 23.0293 18.7558 23.0293 19.2252C23.0293 20.5553 21.934 21.6507 20.5648 21.6507H5.42543C4.09535 21.6507 3 20.5553 3 19.2252C3 18.7558 3.11736 18.3255 3.35208 17.9343L11.0978 5.22035ZM14.2665 17.2693C14.2665 17.9734 13.6797 18.5211 13.0147 18.5211C12.3105 18.5211 11.7628 17.9734 11.7628 17.2693C11.7628 16.6042 12.3105 16.0174 13.0147 16.0174C13.6797 16.0174 14.2665 16.6042 14.2665 17.2693ZM13.9535 10.0712V13.8267C13.9535 14.3744 13.5232 14.7656 13.0147 14.7656C12.467 14.7656 12.0758 14.3744 12.0758 13.8267V10.0712C12.0758 9.56265 12.467 9.13234 13.0147 9.13234C13.5232 9.13234 13.9535 9.56265 13.9535 10.0712Z\" fill=\"#855B34\"></path>"
    },
    "Audio": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2.72266 10.2109C3.07422 10.1055 3.42578 10 3.8125 10C4.72656 10 5.5 10.7734 5.5 11.6875V16.1875C5.5 17.1367 4.72656 17.875 3.8125 17.875C2.23047 17.875 1 16.6445 1 15.0625V11.125C1 6.16797 5.00781 2.125 10 2.125C14.957 2.125 19 6.16797 19 11.125V15.0625C19 16.6445 17.7344 17.875 16.1875 17.875C15.2383 17.875 14.5 17.1367 14.5 16.1875V11.6875C14.5 10.7734 15.2383 10 16.1875 10C16.5391 10 16.9258 10.1055 17.2422 10.2109C16.7852 6.625 13.7266 3.8125 10 3.8125C6.23828 3.8125 3.17969 6.625 2.72266 10.2109ZM2.6875 12.8125V15.0625C2.6875 15.6953 3.17969 16.1875 3.8125 16.1875V11.6875C3.17969 11.6875 2.6875 12.2148 2.6875 12.8125ZM17.3125 12.8125C17.3125 12.2148 16.7852 11.6875 16.1875 11.6875V16.1875C16.7852 16.1875 17.3125 15.6953 17.3125 15.0625V12.8125Z\" fill=\"currentColor\"></path>"
    },
    "BackwardStep": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M13.7617 16.4953L7.01172 10.8703L6.625 10.5188V15.6164C6.625 16.2492 6.09766 16.7414 5.5 16.7414C4.86719 16.7414 4.375 16.2492 4.375 15.6164V4.36642C4.375 3.76877 4.86719 3.24142 5.5 3.24142C6.09766 3.24142 6.625 3.76877 6.625 4.36642V9.46408L7.01172 9.14767L13.7617 3.52267C14.1133 3.24142 14.5703 3.17111 14.957 3.34689C15.3438 3.55783 15.625 3.94455 15.625 4.36642V15.6164C15.625 16.0735 15.3438 16.4602 14.957 16.636C14.5703 16.8469 14.1133 16.7766 13.7617 16.4953Z\" fill=\"currentColor\"></path>"
    },
    "Bell": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0176 1C10.6153 1 11.1426 1.52734 11.1426 2.125V2.82812C13.709 3.32031 15.6426 5.60547 15.6426 8.3125V9.22656C15.6426 10.8086 16.1699 12.3555 17.1543 13.6211L17.6817 14.2539C17.8926 14.5352 17.9278 14.8867 17.7871 15.168C17.6465 15.4492 17.3653 15.625 17.0489 15.625H2.98635C2.63479 15.625 2.35354 15.4492 2.21292 15.168C2.07229 14.8867 2.10745 14.5352 2.31838 14.2539L2.84573 13.6211C3.8301 12.3555 4.3926 10.8086 4.3926 9.22656V8.3125C4.3926 5.60547 6.3262 3.32031 8.8926 2.82812V2.125C8.8926 1.52734 9.38479 1 10.0176 1ZM10.0176 4.375C7.83791 4.375 6.0801 6.16797 6.0801 8.3125V9.22656C6.0801 10.9141 5.58791 12.5312 4.67385 13.9375H15.3262C14.4121 12.5312 13.9551 10.9141 13.9551 9.22656V8.3125C13.9551 6.16797 12.1621 4.375 10.0176 4.375ZM12.2676 16.75C12.2676 17.3477 12.0215 17.9453 11.5996 18.3672C11.1778 18.7891 10.6153 19 10.0176 19C9.41995 19 8.82229 18.7891 8.40041 18.3672C7.97854 17.9453 7.7676 17.3477 7.7676 16.75H12.2676Z\" fill=\"currentColor\"></path>"
    },
    "BellIcon": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M10.6875 4.07812C10.6875 3.62109 11.0391 3.23438 11.5312 3.23438L17.0938 3.23438C17.5508 3.23438 17.9375 3.62109 17.9375 4.07812C17.9375 4.57031 17.5508 4.92188 17.0938 4.92188H11.5312C11.0391 4.92188 10.6875 4.57031 10.6875 4.07812ZM10.9375 8.57812C10.9375 8.12109 11.2891 7.73438 11.7812 7.73438H17.0938C17.5508 7.73438 17.9375 8.12109 17.9375 8.57812C17.9375 9.07031 17.5508 9.42188 17.0938 9.42188H11.7812C11.2891 9.42188 10.9375 9.07031 10.9375 8.57812ZM3.03125 12.2344H17.0938C17.5508 12.2344 17.9375 12.6211 17.9375 13.0781C17.9375 13.5703 17.5508 13.9219 17.0938 13.9219H3.03125C2.53906 13.9219 2.1875 13.5703 2.1875 13.0781C2.1875 12.6211 2.53906 12.2344 3.03125 12.2344ZM2.1875 17.5781C2.1875 17.1211 2.53906 16.7344 3.03125 16.7344H17.0938C17.5508 16.7344 17.9375 17.1211 17.9375 17.5781C17.9375 18.0703 17.5508 18.4219 17.0938 18.4219H3.03125C2.53906 18.4219 2.1875 18.0703 2.1875 17.5781Z\" fill=\"currentColor\"></path> <path d=\"M8.125 6.25C8.125 6.60156 7.83203 6.875 7.5 6.875H0.625C0.273438 6.875 0 6.60156 0 6.25C0 5.91797 0.273438 5.625 0.625 5.625H7.5C7.83203 5.625 8.125 5.91797 8.125 6.25Z\" fill=\"currentColor\"></path>"
    },
    "BellIcon": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.625 4.07812C10.625 3.62109 10.9766 3.23438 11.4688 3.23438L17.0312 3.23438C17.4883 3.23438 17.875 3.62109 17.875 4.07812C17.875 4.57031 17.4883 4.92188 17.0312 4.92188H11.4688C10.9766 4.92188 10.625 4.57031 10.625 4.07812ZM10.875 8.57812C10.875 8.12109 11.2266 7.73438 11.7188 7.73438H17.0312C17.4883 7.73438 17.875 8.12109 17.875 8.57812C17.875 9.07031 17.4883 9.42188 17.0312 9.42188H11.7188C11.2266 9.42188 10.875 9.07031 10.875 8.57812ZM2.96875 12.2344H17.0312C17.4883 12.2344 17.875 12.6211 17.875 13.0781C17.875 13.5703 17.4883 13.9219 17.0312 13.9219H2.96875C2.47656 13.9219 2.125 13.5703 2.125 13.0781C2.125 12.6211 2.47656 12.2344 2.96875 12.2344ZM2.125 17.5781C2.125 17.1211 2.47656 16.7344 2.96875 16.7344H17.0312C17.4883 16.7344 17.875 17.1211 17.875 17.5781C17.875 18.0703 17.4883 18.4219 17.0312 18.4219H2.96875C2.47656 18.4219 2.125 18.0703 2.125 17.5781Z\" fill=\"currentColor\"></path> <path d=\"M6.75 3.39062V6.20312H9.5625C9.89453 6.20312 10.1875 6.49609 10.1875 6.82812C10.1875 7.17969 9.89453 7.45312 9.5625 7.45312H6.75V10.2656C6.75 10.6172 6.45703 10.8906 6.125 10.8906C5.77344 10.8906 5.5 10.6172 5.5 10.2656V7.45312H2.6875C2.33594 7.45312 2.0625 7.17969 2.0625 6.82812C2.0625 6.49609 2.33594 6.20312 2.6875 6.20312H5.5V3.39062C5.5 3.05859 5.77344 2.76562 6.125 2.76562C6.45703 2.76562 6.75 3.05859 6.75 3.39062Z\" fill=\"currentColor\"></path>"
    },
    "BellSlash": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M1.35942 1.1992L6.56254 5.24217C7.37114 4.0117 8.63676 3.09763 10.1485 2.81638V2.11326C10.1485 1.5156 10.6407 0.988259 11.2735 0.988259C11.8711 0.988259 12.3985 1.5156 12.3985 2.11326V2.81638C14.9649 3.30857 16.8985 5.59373 16.8985 8.30076V9.21482C16.8985 10.7969 17.4258 12.3437 18.4102 13.6094L18.9375 14.2422C19.1133 14.4883 19.1836 14.8047 19.0782 15.0508L22.1719 17.5117C22.5586 17.7929 22.629 18.3203 22.3125 18.6719C22.0313 19.0586 21.504 19.1289 21.1524 18.8125L0.339888 2.49998C-0.0468311 2.21873 -0.117144 1.69138 0.199263 1.33982C0.480513 0.953103 1.00786 0.882791 1.35942 1.1992ZM7.89848 6.29685L15.8438 12.5195C15.4219 11.5 15.211 10.375 15.211 9.21482V8.30076C15.211 6.15623 13.418 4.36326 11.2735 4.36326C9.83208 4.36326 8.56645 5.1367 7.89848 6.29685ZM14.2969 15.6133H4.24223C3.89067 15.6133 3.60942 15.4375 3.46879 15.1562C3.32817 14.875 3.36333 14.5234 3.57426 14.2422L4.10161 13.6094C5.08598 12.3437 5.64848 10.7969 5.64848 9.21482V8.8281L7.26567 10.0937C7.12504 11.4648 6.66801 12.8008 5.92973 13.9258H12.1524L14.2969 15.6133ZM13.5235 16.7383C13.5235 17.3359 13.2774 17.9336 12.8555 18.3554C12.4336 18.7773 11.8711 18.9883 11.2735 18.9883C10.6758 18.9883 10.0782 18.7773 9.65629 18.3554C9.23442 17.9336 9.02348 17.3359 9.02348 16.7383H13.5235Z\" fill=\"currentColor\"></path>"
    },
    "BigFormat": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M5.48438 2.125C6.75 2.125 7.98047 2.37109 8.89453 2.58203C9.35156 2.6875 9.70312 2.79297 9.98438 2.89844C10.0195 2.89844 10.0547 2.93359 10.125 2.93359C10.1602 2.93359 10.1953 2.89844 10.2305 2.89844C10.5117 2.79297 10.8633 2.6875 11.3203 2.58203C12.2344 2.37109 13.4648 2.125 14.7656 2.125C16.6992 2.125 18.5273 2.65234 19.2656 2.89844C19.8633 3.07422 20.25 3.63672 20.25 4.23438V15.168C20.25 16.1172 19.3359 16.75 18.5273 16.6094C17.8594 16.4688 16.6992 16.3281 15.0469 16.3281C12.9727 16.3281 11.6016 17.207 11.1094 17.5586C10.8633 17.7344 10.5117 17.875 10.0898 17.875C9.73828 17.875 9.42188 17.7695 9.14062 17.5938C8.61328 17.2422 7.10156 16.3281 5.20312 16.3281C3.58594 16.3281 2.35547 16.5039 1.6875 16.6094C0.84375 16.75 0 16.1172 0 15.2031V4.23438C0 3.63672 0.351562 3.07422 0.949219 2.89844C1.6875 2.65234 3.51562 2.125 5.48438 2.125ZM9.28125 4.44531C9.07031 4.375 8.78906 4.30469 8.47266 4.23438C7.66406 4.02344 6.57422 3.8125 5.48438 3.8125C3.9375 3.8125 2.46094 4.19922 1.6875 4.44531V14.9219C2.46094 14.7812 3.69141 14.6406 5.20312 14.6406C6.89062 14.6406 8.36719 15.2383 9.28125 15.6953V4.44531ZM10.9688 15.6602C11.8477 15.168 13.2188 14.6406 15.0469 14.6406C16.6289 14.6406 17.7891 14.7812 18.5625 14.8867V4.44531C17.7539 4.19922 16.2773 3.8125 14.7656 3.8125C13.6406 3.8125 12.5508 4.02344 11.7422 4.23438C11.4258 4.30469 11.1797 4.375 10.9688 4.44531V15.6602Z\" fill=\"currentColor\"></path>"
    },
    "Birth": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M5.14844 1.21094C5.21875 1.10547 5.35938 1 5.5 1C5.64062 1 5.74609 1.10547 5.81641 1.21094L6.69531 2.6875C6.83594 2.93359 6.90625 3.17969 6.90625 3.46094V3.53125C6.90625 4.33984 6.27344 4.9375 5.5 4.9375C4.69141 4.9375 4.09375 4.33984 4.09375 3.53125V3.46094C4.09375 3.17969 4.16406 2.93359 4.26953 2.6875L5.14844 1.21094ZM9.64844 1.21094C9.71875 1.10547 9.85938 1 10 1C10.1406 1 10.2461 1.10547 10.3164 1.21094L11.1953 2.6875C11.3359 2.93359 11.4062 3.17969 11.4062 3.46094V3.53125C11.4062 4.33984 10.7734 4.9375 10 4.9375C9.19141 4.9375 8.59375 4.33984 8.59375 3.53125V3.46094C8.59375 3.17969 8.66406 2.93359 8.76953 2.6875L9.64844 1.21094ZM13.2695 2.6875L14.1484 1.21094C14.2188 1.10547 14.3594 1 14.5 1C14.6406 1 14.7461 1.10547 14.8164 1.21094L15.6953 2.6875C15.8359 2.93359 15.9062 3.17969 15.9062 3.46094V3.53125C15.9062 4.33984 15.2734 4.9375 14.5 4.9375C13.6914 4.9375 13.0938 4.33984 13.0938 3.53125V3.46094C13.0938 3.17969 13.1641 2.93359 13.2695 2.6875ZM6.34375 6.90625V8.875H9.15625V6.90625C9.15625 6.44922 9.50781 6.0625 10 6.0625C10.457 6.0625 10.8438 6.44922 10.8438 6.90625V8.875H13.6562V6.90625C13.6562 6.44922 14.0078 6.0625 14.5 6.0625C14.957 6.0625 15.3438 6.44922 15.3438 6.90625V8.875H15.625C16.8555 8.875 17.875 9.89453 17.875 11.125V17.875C17.875 18.5078 17.3477 19 16.75 19H3.25C2.61719 19 2.125 18.5078 2.125 17.875V11.125C2.125 9.89453 3.10938 8.875 4.375 8.875H4.65625V6.90625C4.65625 6.44922 5.00781 6.0625 5.5 6.0625C5.95703 6.0625 6.34375 6.44922 6.34375 6.90625ZM4.33984 10.5625C4.05859 10.5625 3.77734 10.8438 3.77734 11.125V13.2695C3.98828 13.1992 4.16406 13.0938 4.33984 12.9883C4.44531 12.918 4.55078 12.8125 4.65625 12.707C4.90234 12.4961 5.14844 12.25 5.5 12.25C5.81641 12.25 6.0625 12.4961 6.30859 12.707C6.41406 12.8125 6.51953 12.918 6.625 12.9883C6.94141 13.1992 7.36328 13.375 7.75 13.375C8.13672 13.375 8.52344 13.1992 8.83984 12.9883C8.94531 12.918 9.05078 12.8125 9.15625 12.707C9.40234 12.4961 9.64844 12.25 9.96484 12.25C10.3164 12.25 10.5625 12.4961 10.8086 12.707C10.9141 12.8125 11.0195 12.918 11.125 12.9883C11.4414 13.1992 11.8633 13.375 12.25 13.375C12.6367 13.375 13.0234 13.1992 13.3398 12.9883C13.4453 12.918 13.5508 12.8125 13.6562 12.707C13.9023 12.4961 14.1484 12.25 14.4648 12.25C14.8164 12.25 15.0625 12.4961 15.3086 12.707C15.4141 12.8125 15.5195 12.918 15.625 12.9883C15.8008 13.0938 15.9766 13.1992 16.1875 13.2695V11.125C16.1875 10.8438 15.9062 10.5625 15.625 10.5625H4.33984ZM16.1875 15.0273C15.5547 14.9219 14.9922 14.6055 14.5 14.2539C13.832 14.7461 13.0586 15.0625 12.25 15.0625C11.4062 15.0625 10.6328 14.7461 10 14.2539C9.33203 14.7461 8.55859 15.0625 7.75 15.0625C6.90625 15.0625 6.13281 14.7461 5.5 14.2539C4.97266 14.6055 4.41016 14.9219 3.8125 15.0273V17.3125H16.1875V15.0273Z\" fill=\"currentColor\"></path>"
    },
    "Check": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M21.392 6.77529C21.7441 7.16649 21.7441 7.75328 21.392 8.10536L11.0644 18.433C10.6732 18.8242 10.0864 18.8242 9.7343 18.433L4.414 13.1127C4.02281 12.7606 4.02281 12.1738 4.414 11.8217C4.76608 11.4305 5.35288 11.4305 5.70496 11.8217L10.3602 16.477L20.0619 6.77529C20.414 6.42321 21.0008 6.42321 21.3529 6.77529H21.392Z\" fill=\"#166700\"></path>"
    },
    "CheckCircle": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0195 1.875C7.08984 1.875 4.43359 3.4375 2.94922 5.9375C1.50391 8.47656 1.50391 11.5625 2.94922 14.0625C4.43359 16.6016 7.08984 18.125 10.0195 18.125C12.9102 18.125 15.5664 16.6016 17.0508 14.0625C18.4961 11.5625 18.4961 8.47656 17.0508 5.9375C15.5664 3.4375 12.9102 1.875 10.0195 1.875ZM10.0195 20C6.42578 20 3.14453 18.125 1.34766 15C-0.449219 11.9141 -0.449219 8.125 1.34766 5C3.14453 1.91406 6.42578 0 10.0195 0C13.5742 0 16.8555 1.91406 18.6523 5C20.4492 8.125 20.4492 11.9141 18.6523 15C16.8555 18.125 13.5742 20 10.0195 20ZM14.4336 8.16406L9.43359 13.1641C9.04297 13.5547 8.45703 13.5547 8.10547 13.1641L5.60547 10.6641C5.21484 10.3125 5.21484 9.72656 5.60547 9.375C5.95703 8.98438 6.54297 8.98438 6.93359 9.375L8.76953 11.2109L13.1055 6.875C13.457 6.48438 14.043 6.48438 14.4336 6.875C14.7852 7.22656 14.7852 7.8125 14.4336 8.16406Z\" fill=\"currentColor\"></path>"
    },
    "ChevronDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M9.41553 13.9595L2.66553 7.20947C2.31396 6.89307 2.31396 6.36572 2.66553 6.01416C2.98193 5.69775 3.50928 5.69775 3.86084 6.01416L10.0132 12.2017L16.1655 6.04932C16.4819 5.69775 17.0093 5.69775 17.3608 6.04932C17.6772 6.36572 17.6772 6.89307 17.3608 7.20947L10.5757 13.9595C10.2593 14.311 9.73193 14.311 9.41553 13.9595Z\" fill=\"currentColor\"></path>"
    },
    "ChevronLeft": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.48047 9.45312L12.4805 3.48438C12.7617 3.17188 13.2305 3.17188 13.543 3.48438C13.8242 3.76562 13.8242 4.23438 13.543 4.51562L8.04297 9.98438L13.5117 15.4844C13.8242 15.7656 13.8242 16.2344 13.5117 16.5156C13.2305 16.8281 12.7617 16.8281 12.4805 16.5156L6.48047 10.5156C6.16797 10.2344 6.16797 9.76562 6.48047 9.45312Z\" fill=\"currentColor\"></path>"
    },
    "ChevronRight": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M13.9858 9.38477C14.3022 9.73633 14.3022 10.2637 13.9858 10.5801L7.23584 17.3301C6.88428 17.6816 6.35693 17.6816 6.04053 17.3301C5.68896 17.0137 5.68896 16.4863 6.04053 16.1699L12.1929 10.0176L6.04053 3.83008C5.68896 3.51367 5.68896 2.98633 6.04053 2.66992C6.35693 2.31836 6.88428 2.31836 7.20068 2.66992L13.9858 9.38477Z\" fill=\"currentColor\"></path>"
    },
    "ChevronUp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M9.41553 6.01416C9.73193 5.69775 10.2593 5.69775 10.5757 6.01416L17.3608 12.7642C17.6772 13.1157 17.6772 13.6431 17.3608 13.9595C17.0093 14.311 16.4819 14.311 16.1655 13.9595L10.0132 7.80713L3.86084 13.9595C3.50928 14.311 2.98193 14.311 2.66553 13.9595C2.31396 13.6431 2.31396 13.1157 2.66553 12.7993L9.41553 6.01416Z\" fill=\"currentColor\"></path>"
    },
    "ChevronUpDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.5361 18.5254C10.2197 18.7715 9.76265 18.7715 9.4814 18.5254L3.8564 14.0254C3.46968 13.7441 3.43452 13.2168 3.71577 12.8301C3.99702 12.4785 4.52437 12.4082 4.91109 12.7246L10.0087 16.8027L15.1064 12.7246C15.458 12.4082 15.9853 12.4785 16.2666 12.8301C16.5478 13.2168 16.5126 13.7441 16.1259 14.0254L10.5009 18.5254H10.5361ZM16.1611 5.97461C16.5126 6.25586 16.583 6.7832 16.2666 7.13477C15.9853 7.52148 15.458 7.55664 15.1064 7.27539L10.0087 3.19727L4.91109 7.27539C4.52437 7.55664 3.99702 7.52148 3.71577 7.13477C3.43452 6.7832 3.46968 6.25586 3.8564 5.97461L9.4814 1.47461C9.76265 1.22852 10.2197 1.22852 10.5361 1.47461L16.1611 5.97461Z\" fill=\"currentColor\"></path>"
    },
    "Close": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M15.3921 5.80322L11.1733 10.022L15.3569 14.2056C15.7085 14.522 15.7085 15.0493 15.3569 15.3657C15.0405 15.7173 14.5132 15.7173 14.1968 15.3657L9.97803 11.1821L5.79443 15.3657C5.47803 15.7173 4.95068 15.7173 4.63428 15.3657C4.28271 15.0493 4.28271 14.522 4.63428 14.1704L8.81787 9.98682L4.63428 5.80322C4.28271 5.48682 4.28271 4.95947 4.63428 4.60791C4.95068 4.2915 5.47803 4.2915 5.82959 4.60791L10.0132 8.82666L14.1968 4.64307C14.5132 4.2915 15.0405 4.2915 15.3921 4.64307C15.7085 4.95947 15.7085 5.48682 15.3921 5.80322Z\" fill=\"currentColor\"></path>"
    },
    "Collection": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M1.6875 2.67606V17.3011H3.9375V2.71121L1.6875 2.67606ZM4.78125 18.7776C4.5 18.9182 4.21875 18.9886 3.9375 18.9886H1.6875C0.738281 18.9886 0 18.2503 0 17.3011V2.67606C0 1.76199 0.738281 0.988556 1.6875 0.988556H3.9375C4.21875 0.988556 4.5 1.09402 4.78125 1.23465C5.02734 1.09402 5.30859 0.988556 5.625 0.988556H7.875C8.57812 0.988556 9.21094 1.44559 9.45703 2.11356C9.63281 1.86746 9.87891 1.72684 10.1953 1.65652L12.2695 1.05887C13.1484 0.812775 14.0625 1.34012 14.2734 2.25418L15.1172 5.48856L17.2969 13.8909L17.9297 16.3167C18.1406 17.1956 17.6484 18.1096 16.7695 18.3557L14.6953 18.9534C13.8164 19.1995 12.9023 18.637 12.6914 17.7581L11.8477 14.5237L9.66797 6.12137L9.5625 5.66434V17.3011C9.5625 18.2503 8.78906 18.9886 7.875 18.9886H5.625C5.30859 18.9886 5.02734 18.9182 4.78125 18.7776ZM5.625 17.3011H7.875V2.67606H5.625V17.3011ZM10.6875 3.27371L14.3086 17.3011L16.3125 16.7386L12.6562 2.71121L10.6875 3.27371Z\" fill=\"currentColor\"></path>"
    },
    "DagAndDrop": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M7.75 5.5C7.11719 5.5 6.625 5.00781 6.625 4.375C6.625 3.77734 7.11719 3.25 7.75 3.25C8.34766 3.25 8.875 3.77734 8.875 4.375C8.875 5.00781 8.34766 5.5 7.75 5.5ZM7.75 11.125C7.11719 11.125 6.625 10.6328 6.625 10C6.625 9.40234 7.11719 8.875 7.75 8.875C8.34766 8.875 8.875 9.40234 8.875 10C8.875 10.6328 8.34766 11.125 7.75 11.125ZM8.875 15.625C8.875 16.2578 8.34766 16.75 7.75 16.75C7.11719 16.75 6.625 16.2578 6.625 15.625C6.625 15.0273 7.11719 14.5 7.75 14.5C8.34766 14.5 8.875 15.0273 8.875 15.625ZM12.25 5.5C11.6172 5.5 11.125 5.00781 11.125 4.375C11.125 3.77734 11.6172 3.25 12.25 3.25C12.8477 3.25 13.375 3.77734 13.375 4.375C13.375 5.00781 12.8477 5.5 12.25 5.5ZM13.375 10C13.375 10.6328 12.8477 11.125 12.25 11.125C11.6172 11.125 11.125 10.6328 11.125 10C11.125 9.40234 11.6172 8.875 12.25 8.875C12.8477 8.875 13.375 9.40234 13.375 10ZM12.25 16.75C11.6172 16.75 11.125 16.2578 11.125 15.625C11.125 15.0273 11.6172 14.5 12.25 14.5C12.8477 14.5 13.375 15.0273 13.375 15.625C13.375 16.2578 12.8477 16.75 12.25 16.75Z\" fill=\"currentColor\"></path>"
    },
    "Database": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M16.1875 4.02344H16.1523C15.9766 3.84766 15.5898 3.63672 14.9922 3.42578C13.7969 3.00391 12.0039 2.6875 10 2.6875C7.96094 2.6875 6.16797 3.00391 4.97266 3.42578C4.375 3.63672 3.98828 3.84766 3.8125 4.02344V7.15234C4.26953 7.39844 4.90234 7.64453 5.71094 7.85547C6.90625 8.13672 8.38281 8.3125 10 8.3125C11.582 8.3125 13.0586 8.13672 14.2539 7.85547C15.0625 7.64453 15.6953 7.39844 16.1875 7.15234V4.02344ZM16.1875 9.01562C15.6953 9.19141 15.2031 9.36719 14.6406 9.50781C13.3047 9.82422 11.6875 10 10 10C8.27734 10 6.66016 9.82422 5.32422 9.50781C4.76172 9.36719 4.26953 9.19141 3.8125 9.01562V11.6523C4.26953 11.8984 4.90234 12.1445 5.71094 12.3555C6.90625 12.6367 8.38281 12.8125 10 12.8125C11.582 12.8125 13.0586 12.6367 14.2539 12.3555C15.0625 12.1445 15.6953 11.8984 16.1875 11.6523V9.01562ZM3.8125 16.0117C4.02344 16.1523 4.375 16.3984 4.97266 16.6094C6.16797 17.0312 7.96094 17.3125 10 17.3125C12.0039 17.3125 13.7969 17.0312 14.9922 16.6094C15.5898 16.3984 15.9766 16.1523 16.1523 16.0117L16.1875 15.9766V13.5156C15.6953 13.6914 15.2031 13.8672 14.6406 14.0078C13.3047 14.3242 11.6875 14.5 10 14.5C8.27734 14.5 6.66016 14.3242 5.32422 14.0078C4.76172 13.8672 4.26953 13.6914 3.8125 13.5156V16.0117ZM16.2578 15.9062L16.2227 15.9414C16.2578 15.9062 16.2578 15.9062 16.2578 15.9062ZM3.74219 15.9062V15.9414C3.74219 15.9414 3.74219 15.9414 3.74219 15.9062ZM3.74219 4.12891C3.70703 4.09375 3.74219 4.09375 3.74219 4.09375C3.74219 4.12891 3.74219 4.12891 3.74219 4.12891C3.74219 4.12891 3.74219 4.12891 3.70703 4.12891C3.70703 4.12891 3.70703 4.12891 3.74219 4.12891ZM16.2578 4.09375V4.12891C16.2578 4.12891 16.2578 4.12891 16.2227 4.12891C16.2227 4.09375 16.2227 4.09375 16.2578 4.09375ZM17.875 16.1875C17.875 17.7695 14.3242 19 10 19C5.64062 19 2.125 17.7695 2.125 16.1875V3.8125C2.125 2.26562 5.64062 1 10 1C14.3242 1 17.875 2.26562 17.875 3.8125V16.1875Z\" fill=\"currentColor\"></path>"
    },
    "DataOrganisation": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M4.77051 17.6201L1.39551 14.2451C1.04395 13.9287 1.04395 13.4014 1.39551 13.085C1.71191 12.7334 2.23926 12.7334 2.55566 13.085L4.48926 15.0186L4.52441 2.95996C4.52441 2.50293 4.87598 2.11621 5.36816 2.11621C5.8252 2.11621 6.21191 2.50293 6.21191 2.95996V15.0186L8.14551 13.085C8.46191 12.7334 8.98926 12.7334 9.30566 13.085C9.65723 13.4014 9.65723 13.9287 9.30566 14.2451L5.93066 17.6201C5.61426 17.9717 5.08691 17.9717 4.77051 17.6201ZM12.6807 6.05371H14.9307V3.80371H12.6807V6.05371ZM10.9932 6.05371V3.80371C10.9932 2.88965 11.7314 2.11621 12.6807 2.11621H14.9307C15.8447 2.11621 16.6182 2.88965 16.6182 3.80371V6.05371C16.6182 7.00293 15.8447 7.74121 14.9307 7.74121H12.6807C11.7314 7.74121 10.9932 7.00293 10.9932 6.05371ZM12.6807 11.6787V16.1787H17.1807V11.6787H12.6807ZM10.9932 11.6787C10.9932 10.7646 11.7314 9.99121 12.6807 9.99121H17.1807C18.0947 9.99121 18.8682 10.7646 18.8682 11.6787V16.1787C18.8682 17.1279 18.0947 17.8662 17.1807 17.8662H12.6807C11.7314 17.8662 10.9932 17.1279 10.9932 16.1787V11.6787Z\" fill=\"currentColor\"></path>"
    },
    "Datepicker": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M7.46875 1.84375V3.25H12.5312V1.84375C12.5312 1.38672 12.8828 1 13.375 1C13.832 1 14.2188 1.38672 14.2188 1.84375V3.25H15.625C16.8555 3.25 17.875 4.26953 17.875 5.5V16.75C17.875 18.0156 16.8555 19 15.625 19H4.375C3.10938 19 2.125 18.0156 2.125 16.75V5.5C2.125 4.26953 3.10938 3.25 4.375 3.25H5.78125V1.84375C5.78125 1.38672 6.13281 1 6.625 1C7.08203 1 7.46875 1.38672 7.46875 1.84375ZM3.8125 7.75V16.75C3.8125 17.0664 4.05859 17.3125 4.375 17.3125H15.625C15.9062 17.3125 16.1875 17.0664 16.1875 16.75V7.75H3.8125Z\" fill=\"currentColor\"></path>"
    },
    "Delete": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M8.34766 2.6875C8.24219 2.6875 8.17188 2.75781 8.10156 2.82812L7.43359 3.8125H12.5312L11.8633 2.82812C11.8281 2.75781 11.7227 2.6875 11.6172 2.6875H8.34766ZM14.5703 3.8125H17.0312C17.4883 3.8125 17.875 4.19922 17.875 4.65625C17.875 5.14844 17.4883 5.5 17.0312 5.5H16.6094L15.7656 16.9258C15.6602 18.1211 14.7109 19 13.5156 19H6.44922C5.25391 19 4.30469 18.1211 4.19922 16.9258L3.35547 5.5H2.96875C2.47656 5.5 2.125 5.14844 2.125 4.65625C2.125 4.19922 2.47656 3.8125 2.96875 3.8125H5.39453L6.69531 1.87891C7.04688 1.35156 7.67969 1 8.34766 1H11.6172C12.2852 1 12.918 1.35156 13.2695 1.87891L14.5703 3.8125ZM14.9219 5.5H5.04297L5.88672 16.8203C5.92188 17.1016 6.16797 17.3125 6.44922 17.3125H13.5156C13.7969 17.3125 14.043 17.1016 14.0781 16.8203L14.9219 5.5Z\" fill=\"currentColor\"></path>"
    },
    "DeleteAccount": {
      viewBox: "0 0 22 20",
      body: "<path d=\"M7.875 2.6875C6.85547 2.6875 5.94141 3.25 5.41406 4.09375C4.92188 4.97266 4.92188 6.0625 5.41406 6.90625C5.94141 7.78516 6.85547 8.3125 7.875 8.3125C8.85938 8.3125 9.77344 7.78516 10.3008 6.90625C10.793 6.0625 10.793 4.97266 10.3008 4.09375C9.77344 3.25 8.85938 2.6875 7.875 2.6875ZM7.875 10C6.25781 10 4.78125 9.15625 3.97266 7.75C3.16406 6.37891 3.16406 4.65625 3.97266 3.25C4.78125 1.87891 6.25781 1 7.875 1C9.45703 1 10.9336 1.87891 11.7422 3.25C12.5508 4.65625 12.5508 6.37891 11.7422 7.75C10.9336 9.15625 9.45703 10 7.875 10ZM6.25781 13.375C3.9375 13.375 2.03906 15.0977 1.72266 17.3125H13.9922C13.6758 15.0977 11.7773 13.375 9.45703 13.375H6.25781ZM6.25781 11.6875H9.45703C12.9375 11.6875 15.75 14.5 15.75 17.9805C15.75 18.543 15.2578 19 14.6953 19H1.01953C0.457031 19 0 18.543 0 17.9805C0 14.5 2.77734 11.6875 6.25781 11.6875ZM15.9961 6.02734C16.3125 5.71094 16.8398 5.71094 17.1562 6.02734L18.8086 7.67969L20.4609 6.02734C20.8125 5.71094 21.3398 5.71094 21.6562 6.02734C22.0078 6.37891 22.0078 6.90625 21.6562 7.22266L20.0039 8.875L21.6562 10.5273C22.0078 10.8789 22.0078 11.4062 21.6562 11.7227C21.3398 12.0742 20.8125 12.0742 20.4609 11.7227L18.8086 10.0703L17.1562 11.7227C16.8398 12.0742 16.3125 12.0742 15.9961 11.7227C15.6445 11.4062 15.6445 10.8789 15.9961 10.5273L17.6484 8.875L15.9961 7.22266C15.6445 6.90625 15.6445 6.37891 15.9961 6.02734Z\" fill=\"currentColor\"></path>"
    },
    "DeviceAudio": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M3.25 3.25C3.25 2.01953 4.23438 1 5.5 1H14.5C15.7305 1 16.75 2.01953 16.75 3.25V16.75C16.75 18.0156 15.7305 19 14.5 19H5.5C4.23438 19 3.25 18.0156 3.25 16.75V3.25ZM13.9375 12.8125C13.9375 11.4062 13.1641 10.1406 11.9688 9.4375C10.7383 8.69922 9.22656 8.69922 8.03125 9.4375C6.80078 10.1406 6.0625 11.4062 6.0625 12.8125C6.0625 14.2539 6.80078 15.5195 8.03125 16.2227C9.22656 16.9609 10.7383 16.9609 11.9688 16.2227C13.1641 15.5195 13.9375 14.2539 13.9375 12.8125ZM10 10.5625C10.7734 10.5625 11.5117 11.0195 11.9336 11.6875C12.3203 12.3906 12.3203 13.2695 11.9336 13.9375C11.5117 14.6406 10.7734 15.0625 10 15.0625C9.19141 15.0625 8.45312 14.6406 8.03125 13.9375C7.64453 13.2695 7.64453 12.3906 8.03125 11.6875C8.45312 11.0195 9.19141 10.5625 10 10.5625ZM10 6.625C10.5977 6.625 11.125 6.30859 11.4414 5.78125C11.7578 5.28906 11.7578 4.62109 11.4414 4.09375C11.125 3.60156 10.5977 3.25 10 3.25C9.36719 3.25 8.83984 3.60156 8.52344 4.09375C8.20703 4.62109 8.20703 5.28906 8.52344 5.78125C8.83984 6.30859 9.36719 6.625 10 6.625Z\" fill=\"currentColor\"></path>"
    },
    "Download": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0176 2.6875C7.38086 2.6875 4.99023 4.09375 3.6543 6.34375C2.35352 8.62891 2.35352 11.4062 3.6543 13.6562C4.99023 15.9414 7.38086 17.3125 10.0176 17.3125C12.6191 17.3125 15.0098 15.9414 16.3457 13.6562C17.6465 11.4062 17.6465 8.62891 16.3457 6.34375C15.0098 4.09375 12.6191 2.6875 10.0176 2.6875ZM10.0176 19C6.7832 19 3.83008 17.3125 2.21289 14.5C0.595703 11.7227 0.595703 8.3125 2.21289 5.5C3.83008 2.72266 6.7832 1 10.0176 1C13.2168 1 16.1699 2.72266 17.7871 5.5C19.4043 8.3125 19.4043 11.7227 17.7871 14.5C16.1699 17.3125 13.2168 19 10.0176 19ZM13.709 11.1602L10.6152 14.2539C10.2637 14.6055 9.73633 14.6055 9.41992 14.2539L6.32617 11.1602C5.97461 10.8438 5.97461 10.3164 6.32617 10C6.64258 9.64844 7.16992 9.64844 7.52148 10L9.17383 11.6523V6.34375C9.17383 5.88672 9.52539 5.5 10.0176 5.5C10.4746 5.5 10.8613 5.88672 10.8613 6.34375V11.6523L12.5137 10C12.8301 9.64844 13.3574 9.64844 13.6738 10C14.0254 10.3164 14.0254 10.8438 13.6738 11.1602H13.709Z\" fill=\"currentColor\"></path>"
    },
    "Edit": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2.29087 13.6565C2.39634 13.3049 2.57212 12.9534 2.78306 12.6721V12.637H2.81821C2.88853 12.5315 2.99399 12.426 3.06431 12.3557L13.7518 1.66823C14.6307 0.789322 16.0721 0.789322 16.951 1.66823L18.3221 3.03932C18.4276 3.14479 18.5331 3.28542 18.6034 3.39088C19.201 4.26979 19.0956 5.4651 18.3221 6.23854L7.63462 16.926C7.59946 16.9612 7.52915 16.9964 7.49399 17.0667C7.45884 17.1018 7.38853 17.137 7.35337 17.1721V17.2073H7.31821C7.03696 17.4182 6.6854 17.594 6.33384 17.6995L3.59165 18.5081L2.07993 18.9651C1.79868 19.0354 1.48228 18.9651 1.27134 18.719C1.02524 18.5081 0.954932 18.1917 1.0604 17.9104L1.48228 16.3987L2.29087 13.6565ZM14.4901 7.67995L12.3104 5.50026L5.77134 12.0393L6.19321 13.7971L7.95103 14.219L14.4901 7.67995ZM4.4354 13.5862L4.01353 13.8674C3.97837 13.9378 3.94321 14.0432 3.90806 14.1487L3.66196 14.9573L3.09946 16.8909L5.03306 16.3284L5.84165 16.0823C5.94712 16.0471 6.05259 16.012 6.1229 15.9768L6.40415 15.5901L5.31431 15.3089C4.9979 15.2385 4.75181 14.9924 4.68149 14.676L4.4354 13.5862ZM12.0995 8.66432L8.72446 12.0393C8.51353 12.2503 8.12681 12.2503 7.91587 12.0393C7.70493 11.8284 7.70493 11.4768 7.91587 11.2659L11.2909 7.89088C11.5018 7.64479 11.8885 7.64479 12.0995 7.89088C12.3104 8.10182 12.3104 8.45338 12.0995 8.66432Z\" fill=\"currentColor\"></path>"
    },
    "EnContinu": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M16.3125 4.76172C14.6953 2.51172 12.0234 1 9 1C4.04297 1 0 5.04297 0 10C0 14.9922 4.04297 19 9 19C10.8633 19 12.5508 18.4727 13.9922 17.5234C14.3789 17.2773 14.4844 16.75 14.2031 16.3633C13.957 15.9766 13.4297 15.8711 13.043 16.1172C11.8828 16.8906 10.5117 17.3125 9 17.3125C4.99219 17.3125 1.6875 14.043 1.6875 10C1.6875 5.99219 4.99219 2.6875 9 2.6875C11.6016 2.6875 13.8867 4.05859 15.1875 6.0625H13.2188C12.7617 6.0625 12.375 6.44922 12.375 6.90625C12.375 7.39844 12.7617 7.75 13.2188 7.75H17.1562C17.6484 7.75 18 7.39844 18 6.90625V2.96875C18 2.51172 17.6484 2.125 17.1562 2.125C16.6992 2.125 16.3125 2.51172 16.3125 2.96875V4.76172Z\" fill=\"currentColor\"></path> <path d=\"M8.84375 7H8.80859C9.30078 7 9.65234 7.29004 9.65234 7.63281V10.1377L11.9375 11.8516C12.2891 12.0889 12.2891 12.4844 11.9375 12.7217C11.6211 12.9854 11.0938 12.9854 10.7773 12.7217L8.24609 10.8232C8.07031 10.7178 8 10.5596 8 10.375V7.63281C8 7.29004 8.35156 7 8.84375 7Z\" fill=\"currentColor\"></path>"
    },
    "Envelope": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M3.25 4.9375C2.93359 4.9375 2.6875 5.21875 2.6875 5.5V6.30859L8.73438 11.2656C9.47266 11.8633 10.4922 11.8633 11.2305 11.2656L17.3125 6.30859V5.5C17.3125 5.21875 17.0312 4.9375 16.75 4.9375H3.25ZM2.6875 8.48828V14.5C2.6875 14.8164 2.93359 15.0625 3.25 15.0625H16.75C17.0312 15.0625 17.3125 14.8164 17.3125 14.5V8.48828L12.3203 12.5664C10.9492 13.6914 9.01562 13.6914 7.67969 12.5664L2.6875 8.48828ZM1 5.5C1 4.26953 1.98438 3.25 3.25 3.25H16.75C17.9805 3.25 19 4.26953 19 5.5V14.5C19 15.7656 17.9805 16.75 16.75 16.75H3.25C1.98438 16.75 1 15.7656 1 14.5V5.5Z\" fill=\"currentColor\"></path>"
    },
    "EPaper": {
      viewBox: "0 0 21 18",
      body: "<path d=\"M7.03267 3.0625C6.54048 3.0625 6.18892 3.44922 6.18892 3.90625V14.5938C6.18892 14.9102 6.11861 15.1914 6.01314 15.4375H16.5952C17.0522 15.4375 17.4389 15.0859 17.4389 14.5938V3.90625C17.4389 3.44922 17.0522 3.0625 16.5952 3.0625H7.03267ZM3.65767 17.125C2.25142 17.125 1.12642 16 1.12642 14.5938V4.1875C1.12642 3.73047 1.47798 3.34375 1.97017 3.34375C2.4272 3.34375 2.81392 3.73047 2.81392 4.1875V14.5938C2.81392 15.0859 3.16548 15.4375 3.65767 15.4375C4.1147 15.4375 4.50142 15.0859 4.50142 14.5938V3.90625C4.50142 2.53516 5.62642 1.375 7.03267 1.375H16.5952C17.9663 1.375 19.1264 2.53516 19.1264 3.90625V14.5938C19.1264 16 17.9663 17.125 16.5952 17.125H3.65767ZM7.31392 5.03125C7.31392 4.57422 7.66548 4.1875 8.15767 4.1875H11.5327C11.9897 4.1875 12.3764 4.57422 12.3764 5.03125V7.84375C12.3764 8.33594 11.9897 8.6875 11.5327 8.6875H8.15767C7.66548 8.6875 7.31392 8.33594 7.31392 7.84375V5.03125ZM14.3452 4.1875H15.4702C15.9272 4.1875 16.3139 4.57422 16.3139 5.03125C16.3139 5.52344 15.9272 5.875 15.4702 5.875H14.3452C13.853 5.875 13.5014 5.52344 13.5014 5.03125C13.5014 4.57422 13.853 4.1875 14.3452 4.1875ZM14.3452 7H15.4702C15.9272 7 16.3139 7.38672 16.3139 7.84375C16.3139 8.33594 15.9272 8.6875 15.4702 8.6875H14.3452C13.853 8.6875 13.5014 8.33594 13.5014 7.84375C13.5014 7.38672 13.853 7 14.3452 7ZM8.15767 9.8125H15.4702C15.9272 9.8125 16.3139 10.1992 16.3139 10.6562C16.3139 11.1484 15.9272 11.5 15.4702 11.5H8.15767C7.66548 11.5 7.31392 11.1484 7.31392 10.6562C7.31392 10.1992 7.66548 9.8125 8.15767 9.8125ZM8.15767 12.625H15.4702C15.9272 12.625 16.3139 13.0117 16.3139 13.4688C16.3139 13.9609 15.9272 14.3125 15.4702 14.3125H8.15767C7.66548 14.3125 7.31392 13.9609 7.31392 13.4688C7.31392 13.0117 7.66548 12.625 8.15767 12.625Z\" fill=\"currentColor\"></path>"
    },
    "EPaperSmall": {
      viewBox: "0 0 18 18",
      body: "<path d=\"M5.90625 3.0625C5.41406 3.0625 5.0625 3.44922 5.0625 3.90625V14.5938C5.0625 14.9102 4.99219 15.1914 4.88672 15.4375H15.4688C15.9258 15.4375 16.3125 15.0859 16.3125 14.5938V3.90625C16.3125 3.44922 15.9258 3.0625 15.4688 3.0625H5.90625ZM2.53125 17.125C1.125 17.125 0 16 0 14.5938V4.1875C0 3.73047 0.351562 3.34375 0.84375 3.34375C1.30078 3.34375 1.6875 3.73047 1.6875 4.1875V14.5938C1.6875 15.0859 2.03906 15.4375 2.53125 15.4375C2.98828 15.4375 3.375 15.0859 3.375 14.5938V3.90625C3.375 2.53516 4.5 1.375 5.90625 1.375H15.4688C16.8398 1.375 18 2.53516 18 3.90625V14.5938C18 16 16.8398 17.125 15.4688 17.125H2.53125ZM6.1875 5.03125C6.1875 4.57422 6.53906 4.1875 7.03125 4.1875H10.4062C10.8633 4.1875 11.25 4.57422 11.25 5.03125V7.84375C11.25 8.33594 10.8633 8.6875 10.4062 8.6875H7.03125C6.53906 8.6875 6.1875 8.33594 6.1875 7.84375V5.03125ZM13.2188 4.1875H14.3438C14.8008 4.1875 15.1875 4.57422 15.1875 5.03125C15.1875 5.52344 14.8008 5.875 14.3438 5.875H13.2188C12.7266 5.875 12.375 5.52344 12.375 5.03125C12.375 4.57422 12.7266 4.1875 13.2188 4.1875ZM13.2188 7H14.3438C14.8008 7 15.1875 7.38672 15.1875 7.84375C15.1875 8.33594 14.8008 8.6875 14.3438 8.6875H13.2188C12.7266 8.6875 12.375 8.33594 12.375 7.84375C12.375 7.38672 12.7266 7 13.2188 7ZM7.03125 9.8125H14.3438C14.8008 9.8125 15.1875 10.1992 15.1875 10.6562C15.1875 11.1484 14.8008 11.5 14.3438 11.5H7.03125C6.53906 11.5 6.1875 11.1484 6.1875 10.6562C6.1875 10.1992 6.53906 9.8125 7.03125 9.8125ZM7.03125 12.625H14.3438C14.8008 12.625 15.1875 13.0117 15.1875 13.4688C15.1875 13.9609 14.8008 14.3125 14.3438 14.3125H7.03125C6.53906 14.3125 6.1875 13.9609 6.1875 13.4688C6.1875 13.0117 6.53906 12.625 7.03125 12.625Z\" fill=\"currentColor\"></path>"
    },
    "EPaperDownload": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M15.5078 8.82678C15.8324 8.82695 16.0955 9.06275 16.0957 9.35315V16.2858L17.8311 14.734C18.2905 14.3231 19.0348 14.323 19.4941 14.734C19.9535 15.1451 19.9535 15.8112 19.4941 16.2223L15.751 19.5719C15.2917 19.9825 14.5472 19.9825 14.0879 19.5719L10.3447 16.2223C9.88532 15.8112 9.88532 15.1451 10.3447 14.734C10.8041 14.3231 11.5484 14.3231 12.0078 14.734L13.7432 16.2858V9.35315C13.7434 9.0627 14.0064 8.82686 14.3311 8.82678H15.5078ZM16.5352 0.226196C17.9865 0.226227 19.2148 1.32606 19.2148 2.62463V12.7467C19.2148 12.828 19.2101 12.9088 19.2012 12.9879C18.7255 12.8573 18.2163 12.8522 17.7383 12.9742V9.77991C17.7383 9.41965 17.6239 9.08387 17.4287 8.79846V2.62463C17.4287 2.19179 17.0189 1.82486 16.5352 1.82483H6.41309C5.89208 1.82483 5.51953 2.19177 5.51953 2.62463V12.7467C5.51942 13.046 5.4455 13.3127 5.33398 13.5455H10.0557L10.0264 13.5699C9.54359 14.0064 9.29295 14.5725 9.27148 15.1442H2.84082C1.35248 15.1442 0.161527 14.0783 0.161133 12.7467V2.89026C0.161298 2.45765 0.533071 2.09165 1.05371 2.09143C1.53737 2.09146 1.94708 2.45754 1.94727 2.89026V12.7467C1.94762 13.2125 2.32006 13.5455 2.84082 13.5455C3.32421 13.5453 3.73301 13.2124 3.7334 12.7467V2.62463C3.7334 1.32604 4.9245 0.226196 6.41309 0.226196H16.5352ZM12.5615 12.4801H7.60352C7.08301 12.4799 6.71133 12.1469 6.71094 11.6813C6.71094 11.2485 7.08274 10.8817 7.60352 10.8815H12.5615V12.4801ZM13.4922 8.21838C12.9319 8.55328 12.5615 9.12734 12.5615 9.77991V9.81604H7.60352C7.08292 9.81586 6.7112 9.48299 6.71094 9.01721C6.71095 8.58448 7.08275 8.21859 7.60352 8.21838H13.4922ZM11.1768 2.89026C11.6604 2.8904 12.0693 3.25728 12.0693 3.69006V6.35315C12.0691 6.81897 11.6603 7.15283 11.1768 7.15295H7.60352C7.08292 7.15277 6.7112 6.81893 6.71094 6.35315V3.69006C6.71094 3.25732 7.08274 2.89046 7.60352 2.89026H11.1768ZM15.3447 5.55432C15.8283 5.55443 16.2371 5.92048 16.2373 6.35315C16.237 6.81899 15.8283 7.15286 15.3447 7.15295H14.1533C13.6327 7.15279 13.261 6.81894 13.2607 6.35315C13.2609 5.92053 13.6326 5.5545 14.1533 5.55432H15.3447ZM15.3447 2.89026C15.8284 2.89037 16.2373 3.25726 16.2373 3.69006C16.2368 4.1557 15.8281 4.48879 15.3447 4.48889H14.1533C13.6328 4.48873 13.2612 4.15565 13.2607 3.69006C13.2607 3.25731 13.6325 2.89044 14.1533 2.89026H15.3447Z\"></path>"
    },
    "Erreur": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M12.0196 3.86307C9.0856 3.86307 6.42545 5.42786 4.9389 7.93153C3.49146 10.4743 3.49146 13.5648 4.9389 16.0685C6.42545 18.6112 9.0856 20.1369 12.0196 20.1369C14.9144 20.1369 17.5746 18.6112 19.0611 16.0685C20.5086 13.5648 20.5086 10.4743 19.0611 7.93153C17.5746 5.42786 14.9144 3.86307 12.0196 3.86307ZM12.0196 22.0147C8.42056 22.0147 5.1345 20.1369 3.33498 17.0073C1.53547 13.9169 1.53547 10.1222 3.33498 6.99266C5.1345 3.90219 8.42056 1.98532 12.0196 1.98532C15.5795 1.98532 18.8655 3.90219 20.6651 6.99266C22.4646 10.1222 22.4646 13.9169 20.6651 17.0073C18.8655 20.1369 15.5795 22.0147 12.0196 22.0147ZM12.0196 6.99266C12.5281 6.99266 12.9585 7.42297 12.9585 7.93153V12.3129C12.9585 12.8606 12.5281 13.2518 12.0196 13.2518C11.4719 13.2518 11.0807 12.8606 11.0807 12.3129V7.93153C11.0807 7.42297 11.4719 6.99266 12.0196 6.99266ZM13.2714 15.7555C13.2714 16.4596 12.6846 17.0073 12.0196 17.0073C11.3154 17.0073 10.7677 16.4596 10.7677 15.7555C10.7677 15.0905 11.3154 14.5037 12.0196 14.5037C12.6846 14.5037 13.2714 15.0905 13.2714 15.7555Z\" fill=\"#72001B\"></path>"
    },
    "Error": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0176 2.6875C7.38086 2.6875 4.99023 4.09375 3.6543 6.34375C2.35352 8.62891 2.35352 11.4062 3.6543 13.6562C4.99023 15.9414 7.38086 17.3125 10.0176 17.3125C12.6191 17.3125 15.0098 15.9414 16.3457 13.6562C17.6465 11.4062 17.6465 8.62891 16.3457 6.34375C15.0098 4.09375 12.6191 2.6875 10.0176 2.6875ZM10.0176 19C6.7832 19 3.83008 17.3125 2.21289 14.5C0.595703 11.7227 0.595703 8.3125 2.21289 5.5C3.83008 2.72266 6.7832 1 10.0176 1C13.2168 1 16.1699 2.72266 17.7871 5.5C19.4043 8.3125 19.4043 11.7227 17.7871 14.5C16.1699 17.3125 13.2168 19 10.0176 19ZM10.0176 5.5C10.4746 5.5 10.8613 5.88672 10.8613 6.34375V10.2812C10.8613 10.7734 10.4746 11.125 10.0176 11.125C9.52539 11.125 9.17383 10.7734 9.17383 10.2812V6.34375C9.17383 5.88672 9.52539 5.5 10.0176 5.5ZM11.1426 13.375C11.1426 14.0078 10.6152 14.5 10.0176 14.5C9.38477 14.5 8.89258 14.0078 8.89258 13.375C8.89258 12.7773 9.38477 12.25 10.0176 12.25C10.6152 12.25 11.1426 12.7773 11.1426 13.375Z\" fill=\"currentColor\"></path>"
    },
    "Expand": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M11.3887 7.43359L16.1348 2.6875H13.1113C12.6191 2.6875 12.2676 2.33594 12.2676 1.84375C12.2676 1.38672 12.6191 1 13.1113 1H18.1387C18.6309 1 18.9824 1.38672 18.9824 1.84375V6.90625C18.9824 7.39844 18.6309 7.75 18.1387 7.75C17.6816 7.75 17.2949 7.39844 17.2949 6.90625V3.88281L12.5488 8.62891C12.2324 8.98047 11.7051 8.98047 11.3887 8.62891C11.0371 8.3125 11.0371 7.78516 11.3887 7.43359ZM8.64648 12.5664L3.86523 17.3125H6.92383C7.38086 17.3125 7.76758 17.6992 7.76758 18.1562C7.76758 18.6484 7.38086 19 6.92383 19H1.86133C1.36914 19 1.01758 18.6484 1.01758 18.1562V13.0938C1.01758 12.6367 1.36914 12.25 1.86133 12.25C2.31836 12.25 2.70508 12.6367 2.70508 13.0938V16.1523L7.45117 11.4062C7.76758 11.0547 8.29492 11.0547 8.64648 11.4062C8.96289 11.7227 8.96289 12.25 8.64648 12.5664Z\" fill=\"currentColor\"></path>"
    },
    "ExternalLink": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M11.7051 1.84375C11.7051 1.38672 12.0566 1 12.5488 1H18.1387C18.6309 1 18.9824 1.38672 18.9824 1.84375V7.46875C18.9824 7.96094 18.6309 8.3125 18.1387 8.3125C17.6816 8.3125 17.2949 7.96094 17.2949 7.46875V3.88281L9.45508 11.7227C9.13867 12.0742 8.61133 12.0742 8.29492 11.7227C7.94336 11.4062 7.94336 10.8789 8.29492 10.5273L16.1348 2.6875H12.5488C12.0566 2.6875 11.7051 2.33594 11.7051 1.84375ZM3.54883 2.125H8.04883C8.50586 2.125 8.89258 2.51172 8.89258 2.96875C8.89258 3.46094 8.50586 3.8125 8.04883 3.8125H3.54883C3.05664 3.8125 2.70508 4.19922 2.70508 4.65625V16.4688C2.70508 16.9609 3.05664 17.3125 3.54883 17.3125H15.3613C15.8184 17.3125 16.2051 16.9609 16.2051 16.4688V11.9688C16.2051 11.5117 16.5566 11.125 17.0488 11.125C17.5059 11.125 17.8926 11.5117 17.8926 11.9688V16.4688C17.8926 17.875 16.7324 19 15.3613 19H3.54883C2.14258 19 1.01758 17.875 1.01758 16.4688V4.65625C1.01758 3.28516 2.14258 2.125 3.54883 2.125Z\" fill=\"currentColor\"></path>"
    },
    "Eye": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M10.1338 3.8125C7.81348 3.8125 5.9502 4.86719 4.50879 6.20312C3.1377 7.46875 2.22363 8.94531 1.73145 10C2.22363 11.0547 3.1377 12.5664 4.50879 13.832C5.9502 15.168 7.81348 16.1875 10.1338 16.1875C12.4189 16.1875 14.2822 15.168 15.7236 13.832C17.0947 12.5664 18.0439 11.0547 18.501 10C18.0439 8.94531 17.0947 7.46875 15.7588 6.20312C14.2822 4.86719 12.4189 3.8125 10.1338 3.8125ZM3.34863 4.97266C5.00098 3.42578 7.28613 2.125 10.1338 2.125C12.9463 2.125 15.2314 3.42578 16.8838 4.97266C18.5361 6.51953 19.626 8.3125 20.1533 9.57812C20.2588 9.85938 20.2588 10.1758 20.1533 10.457C19.626 11.6875 18.5361 13.5156 16.8838 15.0625C15.2314 16.6094 12.9463 17.875 10.1338 17.875C7.28613 17.875 5.00098 16.6094 3.34863 15.0625C1.69629 13.5156 0.606445 11.6875 0.0791016 10.457C-0.0263672 10.1758 -0.0263672 9.85938 0.0791016 9.57812C0.606445 8.3125 1.69629 6.48438 3.34863 4.97266ZM10.1338 12.8125C11.6807 12.8125 12.9463 11.582 12.9463 10C12.9463 8.45312 11.6807 7.1875 10.1338 7.1875C10.0986 7.1875 10.0635 7.1875 10.0635 7.1875C10.0986 7.39844 10.1338 7.57422 10.1338 7.75C10.1338 9.01562 9.11426 10 7.88379 10C7.67285 10 7.49707 10 7.32129 9.92969C7.32129 9.96484 7.32129 10 7.32129 10C7.32129 11.582 8.55176 12.8125 10.1338 12.8125ZM10.1338 5.5C11.7158 5.5 13.1924 6.37891 14.001 7.75C14.8096 9.15625 14.8096 10.8789 14.001 12.25C13.1924 13.6562 11.7158 14.5 10.1338 14.5C8.5166 14.5 7.04004 13.6562 6.23145 12.25C5.42285 10.8789 5.42285 9.15625 6.23145 7.75C7.04004 6.37891 8.5166 5.5 10.1338 5.5Z\" fill=\"currentColor\"></path>"
    },
    "EyeSlash": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M1.35942 1.19336L5.29692 4.25195C6.87895 3.05664 8.8477 2.10742 11.2735 2.10742C14.086 2.10742 16.3711 3.4082 18.0235 4.95508C19.6758 6.46679 20.7657 8.29492 21.293 9.56054C21.3985 9.84179 21.3985 10.1582 21.293 10.4395C20.836 11.5645 19.8868 13.1816 18.4805 14.5879L22.1719 17.5059C22.5586 17.7871 22.629 18.3145 22.3125 18.666C22.0313 19.0527 21.504 19.123 21.1524 18.8066L0.339888 2.49414C-0.0468311 2.21289 -0.117144 1.68554 0.199263 1.33398C0.480513 0.947264 1.00786 0.876951 1.35942 1.19336ZM6.66801 5.34179L8.2852 6.60742C9.09379 5.90429 10.1133 5.48242 11.2735 5.48242C13.7344 5.48242 15.7735 7.52148 15.7735 9.98242C15.7735 10.7559 15.5977 11.459 15.2461 12.0566L17.1446 13.5332C18.375 12.3379 19.2188 10.9668 19.6407 9.98242C19.1836 8.92773 18.2344 7.45117 16.8633 6.18554C15.4219 4.84961 13.5586 3.79492 11.2735 3.79492C9.48051 3.79492 7.96879 4.42773 6.66801 5.34179ZM13.875 11.002C14.0157 10.6855 14.086 10.334 14.086 9.98242C14.086 8.43554 12.8204 7.16992 11.2735 7.16992C11.2383 7.16992 11.2032 7.16992 11.2032 7.16992C11.2383 7.38086 11.2735 7.55664 11.2735 7.73242C11.2735 8.11914 11.168 8.43554 11.0274 8.75195L13.875 11.002ZM15.7032 16.7324C14.4024 17.4355 12.9258 17.8574 11.2735 17.8574C8.42583 17.8574 6.14067 16.5918 4.48833 15.0449C2.83598 13.498 1.74614 11.6699 1.21879 10.4395C1.11333 10.1582 1.11333 9.84179 1.21879 9.56054C1.57036 8.75195 2.13286 7.73242 2.94145 6.67773L4.24223 7.73242C3.60942 8.54101 3.15239 9.34961 2.87114 9.98242C3.36333 11.0371 4.27739 12.5488 5.64848 13.8145C7.08989 15.1504 8.95317 16.1699 11.2735 16.1699C12.3282 16.1699 13.3125 15.959 14.2266 15.5723L15.7032 16.7324ZM12.6094 14.3066C12.1875 14.4121 11.7305 14.4824 11.2383 14.4824C8.77739 14.4824 6.73833 12.4785 6.73833 9.98242C6.73833 9.91211 6.77348 9.80664 6.77348 9.70117L8.74223 11.248C9.09379 11.9863 9.79692 12.5488 10.6407 12.7246L12.6094 14.3066Z\" fill=\"currentColor\"></path>"
    },
    "Facebook": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M7.20508 11.5469H4.88477V8.10156H7.20508V6.625C7.20508 2.79297 8.92773 1 12.6895 1C13.3926 1 14.623 1.14062 15.1152 1.28125V4.41016C14.8691 4.375 14.4121 4.375 13.8145 4.375C11.9863 4.375 11.2832 5.07812 11.2832 6.87109V8.10156H14.9395L14.3066 11.5469H11.2832V19H7.20508V11.5469Z\" fill=\"currentColor\"></path>"
    },
    "Faq": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M2.53125 2.67926C2.03906 2.67926 1.6875 3.06598 1.6875 3.52301V9.71051C1.6875 10.2027 2.03906 10.5543 2.53125 10.5543H4.21875C4.67578 10.5543 5.0625 10.941 5.0625 11.398V12.1011L7.10156 10.6949C7.24219 10.6246 7.41797 10.5543 7.59375 10.5543H12.0938C12.5508 10.5543 12.9375 10.2027 12.9375 9.71051V3.52301C12.9375 3.06598 12.5508 2.67926 12.0938 2.67926H2.53125ZM0 3.52301C0 2.15192 1.125 0.99176 2.53125 0.99176H12.0938C13.4648 0.99176 14.625 2.15192 14.625 3.52301V9.71051C14.625 11.1168 13.4648 12.2418 12.0938 12.2418H7.83984L4.67578 14.3511C4.39453 14.5269 4.07812 14.5621 3.79688 14.4214C3.51562 14.2457 3.375 13.9644 3.375 13.648V12.2418H2.53125C1.125 12.2418 0 11.1168 0 9.71051V3.52301ZM9 13.3668H10.6875V14.2105C10.6875 14.7027 11.0391 15.0543 11.5312 15.0543H14.9062C15.0469 15.0543 15.2227 15.1246 15.3633 15.1949L17.4375 16.6011V15.898C17.4375 15.441 17.7891 15.0543 18.2812 15.0543H19.9688C20.4258 15.0543 20.8125 14.7027 20.8125 14.2105V8.02301C20.8125 7.56598 20.4258 7.17926 19.9688 7.17926H15.75V5.49176H19.9688C21.3398 5.49176 22.5 6.65192 22.5 8.02301V14.2105C22.5 15.6168 21.3398 16.7418 19.9688 16.7418H19.125V18.148C19.125 18.4644 18.9492 18.7457 18.668 18.9214C18.3867 19.0621 18.0703 19.0269 17.7891 18.8511L14.625 16.7418H11.5312C10.125 16.7418 9 15.6168 9 14.2105V13.3668ZM5.16797 4.40192C5.37891 3.83942 5.90625 3.48785 6.46875 3.48785H7.91016C8.75391 3.48785 9.45703 4.15582 9.45703 5.03473C9.45703 5.56207 9.14062 6.08942 8.68359 6.33551L7.875 6.8277C7.875 7.1441 7.59375 7.3902 7.3125 7.3902C6.99609 7.3902 6.75 7.1441 6.75 6.8277V6.51129C6.75 6.30035 6.85547 6.12457 7.03125 6.0191L8.12109 5.38629C8.26172 5.31598 8.33203 5.17535 8.33203 5.03473C8.33203 4.78864 8.15625 4.61285 7.91016 4.61285H6.46875C6.36328 4.61285 6.29297 4.68317 6.25781 4.75348L6.22266 4.78864C6.11719 5.06989 5.80078 5.24567 5.51953 5.1402C5.23828 5.03473 5.0625 4.71832 5.16797 4.40192ZM6.50391 9.00739C6.46875 8.72614 6.60938 8.44489 6.89062 8.30426C7.13672 8.12848 7.45312 8.12848 7.69922 8.30426C7.94531 8.44489 8.12109 8.72614 8.08594 9.00739C8.12109 9.32379 7.94531 9.60504 7.69922 9.74567C7.45312 9.92145 7.13672 9.92145 6.89062 9.74567C6.60938 9.60504 6.46875 9.32379 6.50391 9.00739Z\" fill=\"currentColor\"></path>"
    },
    "Filters": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M1 15.625C1 15.168 1.35156 14.7812 1.84375 14.7812H3.91797C4.26953 13.6562 5.35938 12.8125 6.625 12.8125C7.85547 12.8125 8.94531 13.6562 9.29688 14.7812H18.1562C18.6133 14.7812 19 15.168 19 15.625C19 16.1172 18.6133 16.4688 18.1562 16.4688H9.29688C8.94531 17.6289 7.85547 18.4375 6.625 18.4375C5.35938 18.4375 4.26953 17.6289 3.91797 16.4688H1.84375C1.35156 16.4688 1 16.1172 1 15.625ZM5.5 15.625C5.5 16.2578 5.99219 16.75 6.625 16.75C7.22266 16.75 7.75 16.2578 7.75 15.625C7.75 15.0273 7.22266 14.5 6.625 14.5C5.99219 14.5 5.5 15.0273 5.5 15.625ZM12.25 10C12.25 10.6328 12.7422 11.125 13.375 11.125C13.9727 11.125 14.5 10.6328 14.5 10C14.5 9.40234 13.9727 8.875 13.375 8.875C12.7422 8.875 12.25 9.40234 12.25 10ZM13.375 7.1875C14.6055 7.1875 15.6953 8.03125 16.0469 9.15625H18.1562C18.6133 9.15625 19 9.54297 19 10C19 10.4922 18.6133 10.8438 18.1562 10.8438H16.0469C15.6953 12.0039 14.6055 12.8125 13.375 12.8125C12.1094 12.8125 11.0195 12.0039 10.668 10.8438H1.84375C1.35156 10.8438 1 10.4922 1 10C1 9.54297 1.35156 9.15625 1.84375 9.15625H10.668C11.0195 8.03125 12.1094 7.1875 13.375 7.1875ZM7.75 5.5C8.34766 5.5 8.875 5.00781 8.875 4.375C8.875 3.77734 8.34766 3.25 7.75 3.25C7.11719 3.25 6.625 3.77734 6.625 4.375C6.625 5.00781 7.11719 5.5 7.75 5.5ZM10.4219 3.53125H18.1562C18.6133 3.53125 19 3.91797 19 4.375C19 4.86719 18.6133 5.21875 18.1562 5.21875H10.4219C10.0703 6.37891 8.98047 7.1875 7.75 7.1875C6.48438 7.1875 5.39453 6.37891 5.04297 5.21875H1.84375C1.35156 5.21875 1 4.86719 1 4.375C1 3.91797 1.35156 3.53125 1.84375 3.53125H5.04297C5.39453 2.40625 6.48438 1.5625 7.75 1.5625C8.98047 1.5625 10.0703 2.40625 10.4219 3.53125Z\" fill=\"currentColor\"></path>"
    },
    "Folder": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M1 4.375C1 3.14453 1.98438 2.125 3.25 2.125H7.89062C8.55859 2.125 9.19141 2.40625 9.68359 2.89844L11.1602 4.375H16.75C17.9805 4.375 19 5.39453 19 6.625V15.625C19 16.8906 17.9805 17.875 16.75 17.875H3.25C1.98438 17.875 1 16.8906 1 15.625V4.375ZM3.25 3.8125C2.93359 3.8125 2.6875 4.09375 2.6875 4.375V15.625C2.6875 15.9414 2.93359 16.1875 3.25 16.1875H16.75C17.0312 16.1875 17.3125 15.9414 17.3125 15.625V6.625C17.3125 6.34375 17.0312 6.0625 16.75 6.0625H11.0547C10.7031 6.0625 10.3164 5.92188 10.0703 5.67578L8.48828 4.05859C8.3125 3.91797 8.10156 3.8125 7.89062 3.8125H3.25Z\" fill=\"currentColor\"></path>"
    },
    "ForwardStep": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.20312 16.4953C5.88672 16.7766 5.39453 16.8469 5.00781 16.636C4.62109 16.4602 4.375 16.0735 4.375 15.6164V4.36642C4.375 3.94455 4.62109 3.55783 5.00781 3.34689C5.39453 3.17111 5.85156 3.24142 6.20312 3.52267L12.9531 9.14767L13.375 9.46408V4.36642C13.375 3.76877 13.8672 3.24142 14.5 3.24142C15.0977 3.24142 15.625 3.76877 15.625 4.36642V15.6164C15.625 16.2492 15.0977 16.7414 14.5 16.7414C13.8672 16.7414 13.375 16.2492 13.375 15.6164V10.5188L6.20312 16.4953Z\" fill=\"currentColor\"></path>"
    },
    "Frame427322468": {
      viewBox: "0 0 375 112",
      body: "<path d=\"M29.8354 16.228L34.1514 11.808H35.2954L32.7214 16.228L35.2954 20.648H34.1514L29.8354 16.228ZM34.3854 16.228L38.7014 11.808H39.8454L37.2714 16.228L39.8454 20.648H38.7014L34.3854 16.228ZM41.7605 14.434C41.8125 12.198 42.5665 10.326 44.0225 8.87C45.4785 7.414 47.2205 6.66 49.3005 6.608C51.3285 6.66 53.0705 7.414 54.5265 8.87C55.9565 10.326 56.7105 12.198 56.7885 14.434C56.7105 16.696 55.9565 18.542 54.5265 19.998C53.0705 21.454 51.3285 22.208 49.3005 22.26C47.2205 22.208 45.4785 21.454 44.0225 19.998C42.5665 18.542 41.8125 16.696 41.7605 14.434ZM53.3825 14.434C53.3565 12.484 52.9925 10.898 52.2905 9.676C51.5625 8.48 50.5485 7.856 49.3005 7.804C48.0005 7.856 46.9865 8.48 46.2585 9.676C45.5305 10.898 45.1405 12.484 45.1405 14.434C45.1405 16.384 45.5305 17.97 46.2585 19.192C46.9865 20.414 48.0005 21.038 49.3005 21.064C50.5485 21.038 51.5625 20.414 52.2905 19.192C52.9925 17.97 53.3565 16.384 53.3825 14.434ZM63.9565 20.908V22H58.3405V20.908H59.6925V11.938H58.3405V10.846H62.6045V12.484C63.0725 12.042 63.6185 11.626 64.2425 11.21C64.8665 10.82 65.5685 10.612 66.3745 10.586C67.5185 10.638 68.3505 11.002 68.8705 11.73C69.3905 12.458 69.6505 13.394 69.6505 14.512V20.908H71.0025V22H65.3865V20.908H66.7385V14.902C66.7385 14.226 66.6345 13.628 66.3745 13.108C66.0885 12.64 65.5945 12.38 64.8925 12.354C64.4505 12.354 64.0345 12.432 63.6705 12.588C63.2805 12.744 62.9165 12.952 62.6045 13.238V20.908H63.9565ZM83.7358 20.908V22H78.1198V20.908H79.4718V11.938H78.1198V10.846H82.3838V12.484C82.8518 12.042 83.3978 11.626 84.0218 11.21C84.6458 10.82 85.3478 10.612 86.1538 10.586C87.2978 10.638 88.1298 11.002 88.6498 11.73C89.1698 12.458 89.4298 13.394 89.4298 14.512V20.908H90.7818V22H85.1658V20.908H86.5178V14.902C86.5178 14.226 86.4138 13.628 86.1538 13.108C85.8678 12.64 85.3738 12.38 84.6718 12.354C84.2298 12.354 83.8138 12.432 83.4498 12.588C83.0598 12.744 82.6958 12.952 82.3838 13.238V20.908H83.7358ZM102.301 19.946C101.781 20.674 101.131 21.246 100.351 21.636C99.5709 22.052 98.7129 22.26 97.7769 22.26C96.2429 22.26 94.9429 21.74 93.8769 20.752C92.7849 19.764 92.2389 18.412 92.1869 16.696C92.2129 14.98 92.7329 13.524 93.7729 12.38C94.7869 11.236 96.0349 10.638 97.5429 10.586C99.1029 10.638 100.247 11.158 101.027 12.146C101.755 13.134 102.145 14.356 102.145 15.786H94.9169C95.0209 17.268 95.4629 18.412 96.2689 19.218C97.0749 20.05 98.0369 20.466 99.1289 20.466C99.5709 20.466 100.013 20.388 100.455 20.232C100.897 20.076 101.339 19.764 101.755 19.322L102.301 19.946ZM97.3609 11.574C96.7889 11.574 96.2689 11.86 95.8269 12.406C95.3589 12.952 95.0729 13.732 94.9429 14.772H99.3889C99.3369 13.81 99.1549 13.03 98.8169 12.458C98.4529 11.886 97.9849 11.6 97.3609 11.574ZM115.457 21.116C116.185 21.142 116.861 20.778 117.485 20.05C118.083 19.322 118.395 18.152 118.447 16.514C118.447 15.318 118.213 14.304 117.771 13.472C117.303 12.666 116.601 12.25 115.665 12.198C115.249 12.198 114.885 12.25 114.547 12.354C114.183 12.458 113.897 12.666 113.663 12.926V20.596C113.871 20.804 114.131 20.96 114.443 21.012C114.755 21.09 115.093 21.116 115.457 21.116ZM115.769 26.108V27.2H109.399V26.108H110.725V11.938H109.399V10.846H113.663V12.198C114.027 11.782 114.521 11.418 115.093 11.08C115.665 10.768 116.289 10.612 116.991 10.586C118.291 10.612 119.357 11.106 120.215 12.068C121.047 13.056 121.489 14.382 121.541 15.994C121.489 17.97 120.917 19.504 119.851 20.596C118.759 21.688 117.511 22.26 116.081 22.26C115.613 22.26 115.171 22.208 114.755 22.052C114.339 21.922 113.975 21.74 113.663 21.48V26.108H115.769ZM133.277 19.946C132.757 20.674 132.107 21.246 131.327 21.636C130.547 22.052 129.689 22.26 128.753 22.26C127.219 22.26 125.919 21.74 124.853 20.752C123.761 19.764 123.215 18.412 123.163 16.696C123.189 14.98 123.709 13.524 124.749 12.38C125.763 11.236 127.011 10.638 128.519 10.586C130.079 10.638 131.223 11.158 132.003 12.146C132.731 13.134 133.121 14.356 133.121 15.786H125.893C125.997 17.268 126.439 18.412 127.245 19.218C128.051 20.05 129.013 20.466 130.105 20.466C130.547 20.466 130.989 20.388 131.431 20.232C131.873 20.076 132.315 19.764 132.731 19.322L133.277 19.946ZM128.337 11.574C127.765 11.574 127.245 11.86 126.803 12.406C126.335 12.952 126.049 13.732 125.919 14.772H130.365C130.313 13.81 130.131 13.03 129.793 12.458C129.429 11.886 128.961 11.6 128.337 11.574ZM142.827 22V20.388C142.359 20.882 141.813 21.298 141.189 21.662C140.565 22.052 139.863 22.26 139.083 22.26C137.939 22.234 137.107 21.844 136.613 21.116C136.093 20.388 135.859 19.478 135.885 18.334V11.938H134.533V10.846H138.797V17.944C138.771 18.646 138.901 19.244 139.161 19.712C139.421 20.232 139.889 20.492 140.591 20.492C141.007 20.492 141.423 20.44 141.787 20.284C142.151 20.128 142.489 19.92 142.827 19.608V11.938H141.501V10.846H145.765V20.908H147.091V22H142.827ZM148.007 10.846H149.541V8.506L152.453 7.31V10.846H155.703V11.938H152.453V18.906C152.453 19.426 152.583 19.816 152.843 20.128C153.077 20.44 153.467 20.596 154.013 20.596C154.325 20.596 154.637 20.518 154.949 20.31C155.261 20.154 155.599 19.868 155.963 19.504L156.535 20.18C156.015 20.856 155.443 21.35 154.819 21.714C154.143 22.078 153.441 22.26 152.687 22.26C151.803 22.26 151.075 22.026 150.477 21.506C149.853 20.986 149.541 20.232 149.541 19.218V11.938H148.007V10.846ZM168.98 21.116C169.708 21.142 170.384 20.778 171.008 20.05C171.606 19.322 171.918 18.152 171.97 16.514C171.97 15.318 171.736 14.304 171.294 13.472C170.826 12.666 170.124 12.25 169.188 12.198C168.772 12.198 168.408 12.25 168.07 12.354C167.706 12.458 167.42 12.666 167.186 12.926V20.596C167.394 20.804 167.654 20.96 167.966 21.012C168.278 21.09 168.616 21.116 168.98 21.116ZM169.292 26.108V27.2H162.922V26.108H164.248V11.938H162.922V10.846H167.186V12.198C167.55 11.782 168.044 11.418 168.616 11.08C169.188 10.768 169.812 10.612 170.514 10.586C171.814 10.612 172.88 11.106 173.738 12.068C174.57 13.056 175.012 14.382 175.064 15.994C175.012 17.97 174.44 19.504 173.374 20.596C172.282 21.688 171.034 22.26 169.604 22.26C169.136 22.26 168.694 22.208 168.278 22.052C167.862 21.922 167.498 21.74 167.186 21.48V26.108H169.292ZM185.839 14.252V19.738C185.839 20.05 185.891 20.284 186.021 20.44C186.125 20.596 186.307 20.674 186.541 20.674C186.723 20.674 186.905 20.648 187.061 20.57C187.217 20.518 187.373 20.414 187.503 20.258L188.023 20.986C187.737 21.298 187.399 21.584 186.983 21.844C186.567 22.104 186.099 22.26 185.605 22.26C184.981 22.26 184.435 22.13 183.993 21.818C183.525 21.532 183.187 21.064 182.979 20.44C182.615 20.882 182.173 21.272 181.601 21.636C181.003 22.026 180.327 22.234 179.573 22.234C178.767 22.234 178.091 22 177.571 21.506C176.999 21.038 176.713 20.388 176.713 19.504C176.713 18.672 177.025 18.022 177.649 17.528C178.247 17.034 178.975 16.644 179.859 16.332L182.901 15.24V14.356C182.901 13.654 182.771 13.056 182.485 12.562C182.173 12.094 181.653 11.834 180.873 11.808C180.093 11.808 179.521 12.068 179.131 12.588C178.715 13.108 178.533 13.836 178.559 14.772L177.571 14.824L177.285 11.782C177.753 11.496 178.403 11.236 179.235 10.976C180.041 10.742 180.847 10.612 181.679 10.586C183.005 10.612 184.019 10.95 184.747 11.6C185.475 12.276 185.839 13.16 185.839 14.252ZM182.901 16.28L181.185 16.93C180.665 17.112 180.275 17.346 179.989 17.658C179.677 17.97 179.547 18.386 179.547 18.88C179.547 19.452 179.703 19.868 179.963 20.154C180.223 20.466 180.561 20.596 180.977 20.596C181.341 20.596 181.679 20.518 182.017 20.31C182.355 20.154 182.641 19.92 182.901 19.66V16.28ZM192.7 21.194C193.324 21.194 193.792 21.038 194.156 20.726C194.52 20.44 194.702 20.05 194.702 19.582C194.702 19.192 194.598 18.88 194.39 18.646C194.156 18.438 193.818 18.204 193.376 17.996L191.244 16.982C190.594 16.696 190.074 16.306 189.684 15.812C189.268 15.318 189.06 14.668 189.06 13.888C189.06 12.952 189.424 12.146 190.152 11.522C190.854 10.924 191.842 10.612 193.09 10.586C193.662 10.586 194.234 10.664 194.832 10.794C195.404 10.95 195.976 11.158 196.496 11.47L196.288 14.252L195.326 14.2C195.352 13.368 195.17 12.744 194.754 12.276C194.338 11.834 193.766 11.6 193.038 11.6C192.518 11.6 192.102 11.756 191.816 12.016C191.504 12.276 191.374 12.64 191.374 13.056C191.374 13.42 191.504 13.732 191.79 13.94C192.05 14.2 192.388 14.408 192.856 14.616L194.78 15.526C195.482 15.864 196.054 16.28 196.47 16.748C196.886 17.216 197.094 17.84 197.094 18.594C197.042 19.686 196.626 20.57 195.82 21.246C194.988 21.922 193.974 22.26 192.752 22.26C192.128 22.26 191.452 22.182 190.776 22.026C190.1 21.896 189.45 21.636 188.852 21.272V18.1H189.866C189.918 19.114 190.178 19.868 190.672 20.388C191.14 20.934 191.816 21.194 192.7 21.194ZM212.55 14.356C212.55 13.576 212.368 12.926 212.03 12.432C211.666 11.964 211.094 11.704 210.314 11.678C209.482 11.678 208.754 12.016 208.182 12.64C207.61 13.29 207.298 14.252 207.272 15.5C207.298 17.034 207.688 18.23 208.442 19.114C209.17 19.998 210.106 20.466 211.25 20.466C211.666 20.466 212.108 20.388 212.524 20.206C212.914 20.05 213.304 19.738 213.72 19.27L214.292 19.868C213.772 20.596 213.148 21.194 212.42 21.61C211.64 22.026 210.808 22.26 209.924 22.26C208.442 22.26 207.168 21.766 206.128 20.778C205.088 19.79 204.542 18.438 204.49 16.722C204.516 15.006 205.088 13.576 206.18 12.406C207.272 11.262 208.65 10.638 210.34 10.586C211.094 10.586 211.77 10.716 212.368 10.924C212.966 11.132 213.486 11.444 213.928 11.834L213.538 14.824L212.524 14.72C212.524 14.668 212.524 14.59 212.55 14.538V14.356ZM221.1 22.26C219.592 22.26 218.292 21.714 217.2 20.674C216.082 19.66 215.51 18.23 215.458 16.41C215.51 14.616 216.082 13.212 217.2 12.172C218.292 11.132 219.592 10.612 221.1 10.586C222.556 10.612 223.856 11.132 224.974 12.172C226.066 13.212 226.664 14.616 226.716 16.41C226.664 18.23 226.066 19.66 224.974 20.674C223.856 21.714 222.556 22.26 221.1 22.26ZM221.1 11.626C220.32 11.626 219.696 12.042 219.28 12.848C218.812 13.654 218.604 14.85 218.604 16.41C218.604 18.022 218.812 19.218 219.28 19.998C219.696 20.83 220.32 21.22 221.1 21.22C221.854 21.22 222.452 20.83 222.92 19.998C223.336 19.218 223.57 18.022 223.596 16.41C223.57 14.85 223.336 13.654 222.92 12.848C222.452 12.042 221.854 11.626 221.1 11.626ZM233.921 20.908V22H228.305V20.908H229.657V11.938H228.305V10.846H232.569V12.484C233.037 12.042 233.583 11.626 234.207 11.21C234.831 10.82 235.533 10.612 236.339 10.586C237.483 10.638 238.315 11.002 238.835 11.73C239.355 12.458 239.615 13.394 239.615 14.512V20.908H240.967V22H235.351V20.908H236.703V14.902C236.703 14.226 236.599 13.628 236.339 13.108C236.053 12.64 235.559 12.38 234.857 12.354C234.415 12.354 233.999 12.432 233.635 12.588C233.245 12.744 232.881 12.952 232.569 13.238V20.908H233.921ZM250.432 14.356C250.432 13.576 250.25 12.926 249.912 12.432C249.548 11.964 248.976 11.704 248.196 11.678C247.364 11.678 246.636 12.016 246.064 12.64C245.492 13.29 245.18 14.252 245.154 15.5C245.18 17.034 245.57 18.23 246.324 19.114C247.052 19.998 247.988 20.466 249.132 20.466C249.548 20.466 249.99 20.388 250.406 20.206C250.796 20.05 251.186 19.738 251.602 19.27L252.174 19.868C251.654 20.596 251.03 21.194 250.302 21.61C249.522 22.026 248.69 22.26 247.806 22.26C246.324 22.26 245.05 21.766 244.01 20.778C242.97 19.79 242.424 18.438 242.372 16.722C242.398 15.006 242.97 13.576 244.062 12.406C245.154 11.262 246.532 10.638 248.222 10.586C248.976 10.586 249.652 10.716 250.25 10.924C250.848 11.132 251.368 11.444 251.81 11.834L251.42 14.824L250.406 14.72C250.406 14.668 250.406 14.59 250.432 14.538V14.356ZM263.455 19.946C262.935 20.674 262.285 21.246 261.505 21.636C260.725 22.052 259.867 22.26 258.931 22.26C257.397 22.26 256.097 21.74 255.031 20.752C253.939 19.764 253.393 18.412 253.341 16.696C253.367 14.98 253.887 13.524 254.927 12.38C255.941 11.236 257.189 10.638 258.697 10.586C260.257 10.638 261.401 11.158 262.181 12.146C262.909 13.134 263.299 14.356 263.299 15.786H256.071C256.175 17.268 256.617 18.412 257.423 19.218C258.229 20.05 259.191 20.466 260.283 20.466C260.725 20.466 261.167 20.388 261.609 20.232C262.051 20.076 262.493 19.764 262.909 19.322L263.455 19.946ZM258.515 11.574C257.943 11.574 257.423 11.86 256.981 12.406C256.513 12.952 256.227 13.732 256.097 14.772H260.543C260.491 13.81 260.309 13.03 259.971 12.458C259.607 11.886 259.139 11.6 258.515 11.574ZM276.723 11.938H275.501L271.263 22.13H270.041L265.517 11.938H264.269V10.846H270.249V11.938H268.585L271.393 18.88L274.097 11.938H272.615V10.846H276.723V11.938ZM283.307 22.26C281.799 22.26 280.499 21.714 279.407 20.674C278.289 19.66 277.717 18.23 277.665 16.41C277.717 14.616 278.289 13.212 279.407 12.172C280.499 11.132 281.799 10.612 283.307 10.586C284.763 10.612 286.063 11.132 287.181 12.172C288.273 13.212 288.871 14.616 288.923 16.41C288.871 18.23 288.273 19.66 287.181 20.674C286.063 21.714 284.763 22.26 283.307 22.26ZM283.307 11.626C282.527 11.626 281.903 12.042 281.487 12.848C281.019 13.654 280.811 14.85 280.811 16.41C280.811 18.022 281.019 19.218 281.487 19.998C281.903 20.83 282.527 21.22 283.307 21.22C284.061 21.22 284.659 20.83 285.127 19.998C285.543 19.218 285.777 18.022 285.803 16.41C285.777 14.85 285.543 13.654 285.127 12.848C284.659 12.042 284.061 11.626 283.307 11.626ZM291.5 7.076C291.5 6.582 291.682 6.166 291.994 5.828C292.306 5.516 292.696 5.36 293.19 5.334C293.71 5.36 294.152 5.516 294.464 5.828C294.776 6.166 294.958 6.582 294.958 7.076C294.958 7.57 294.776 7.986 294.464 8.298C294.152 8.61 293.71 8.792 293.19 8.792C292.696 8.792 292.306 8.61 291.994 8.298C291.682 7.986 291.5 7.57 291.5 7.076ZM294.776 10.846V20.908H296.128V22H290.512V20.908H291.864V11.938H290.512V10.846H294.776ZM303.707 20.908V22H297.571V20.908H298.923V11.938H297.571V10.846H301.835V13.056C302.355 12.432 302.875 11.86 303.421 11.34C303.941 10.872 304.461 10.612 304.929 10.586C305.397 10.612 305.813 10.742 306.203 10.976C306.567 11.236 306.879 11.496 307.087 11.782L305.683 14.096C305.319 13.758 304.955 13.472 304.617 13.238C304.279 13.03 303.941 12.9 303.577 12.9C303.343 12.9 303.083 12.978 302.823 13.082C302.511 13.212 302.199 13.42 301.835 13.732V20.908H303.707ZM6.76 48.674C7.124 48.674 7.488 48.622 7.8 48.518C8.112 48.414 8.398 48.232 8.684 47.946V40.146C8.45 39.99 8.19 39.886 7.93 39.808C7.644 39.756 7.358 39.73 7.072 39.73C6.24 39.73 5.512 40.094 4.888 40.822C4.264 41.576 3.926 42.746 3.9 44.332C3.9 45.58 4.134 46.594 4.628 47.4C5.096 48.232 5.798 48.648 6.76 48.674ZM8.684 50V48.674C8.294 49.09 7.826 49.454 7.306 49.766C6.734 50.078 6.11 50.26 5.434 50.26C4.134 50.26 3.042 49.766 2.158 48.778C1.274 47.816 0.832 46.516 0.806 44.878C0.858 42.902 1.43 41.368 2.548 40.276C3.666 39.184 4.966 38.612 6.474 38.586C7.306 38.586 8.06 38.768 8.684 39.132V33.932H6.656V32.84H11.622V48.908H12.948V50H8.684ZM17.2995 36.012C16.7275 36.064 16.2335 35.96 15.8175 35.674C15.4015 35.414 15.1935 34.972 15.1935 34.348C15.1935 33.88 15.3755 33.464 15.7135 33.152C16.0255 32.84 16.4155 32.684 16.9095 32.658C17.4815 32.658 17.9495 32.866 18.3655 33.256C18.7555 33.672 18.9635 34.27 18.9895 35.102C18.9375 36.324 18.5215 37.286 17.7155 37.988C16.9095 38.716 15.9995 39.184 14.9595 39.34L14.6475 38.482C15.5055 38.248 16.1555 37.91 16.6235 37.442C17.0655 37 17.2995 36.532 17.2995 36.012ZM30.0928 42.252V47.738C30.0928 48.05 30.1448 48.284 30.2748 48.44C30.3788 48.596 30.5608 48.674 30.7948 48.674C30.9768 48.674 31.1588 48.648 31.3148 48.57C31.4708 48.518 31.6268 48.414 31.7568 48.258L32.2768 48.986C31.9908 49.298 31.6528 49.584 31.2368 49.844C30.8208 50.104 30.3528 50.26 29.8588 50.26C29.2348 50.26 28.6888 50.13 28.2468 49.818C27.7788 49.532 27.4408 49.064 27.2328 48.44C26.8688 48.882 26.4268 49.272 25.8548 49.636C25.2568 50.026 24.5808 50.234 23.8268 50.234C23.0208 50.234 22.3448 50 21.8248 49.506C21.2528 49.038 20.9668 48.388 20.9668 47.504C20.9668 46.672 21.2788 46.022 21.9028 45.528C22.5008 45.034 23.2288 44.644 24.1128 44.332L27.1548 43.24V42.356C27.1548 41.654 27.0248 41.056 26.7388 40.562C26.4268 40.094 25.9068 39.834 25.1268 39.808C24.3468 39.808 23.7748 40.068 23.3848 40.588C22.9688 41.108 22.7868 41.836 22.8128 42.772L21.8248 42.824L21.5388 39.782C22.0068 39.496 22.6568 39.236 23.4888 38.976C24.2948 38.742 25.1008 38.612 25.9328 38.586C27.2588 38.612 28.2728 38.95 29.0008 39.6C29.7288 40.276 30.0928 41.16 30.0928 42.252ZM27.1548 44.28L25.4388 44.93C24.9188 45.112 24.5288 45.346 24.2428 45.658C23.9308 45.97 23.8008 46.386 23.8008 46.88C23.8008 47.452 23.9568 47.868 24.2168 48.154C24.4768 48.466 24.8148 48.596 25.2308 48.596C25.5948 48.596 25.9328 48.518 26.2708 48.31C26.6088 48.154 26.8948 47.92 27.1548 47.66V44.28ZM38.9299 48.674C39.2939 48.674 39.6579 48.622 39.9699 48.518C40.2819 48.414 40.5679 48.232 40.8539 47.946V40.146C40.6199 39.99 40.3599 39.886 40.0999 39.808C39.8139 39.756 39.5279 39.73 39.2419 39.73C38.4099 39.73 37.6819 40.094 37.0579 40.822C36.4339 41.576 36.0959 42.746 36.0699 44.332C36.0699 45.58 36.3039 46.594 36.7979 47.4C37.2659 48.232 37.9679 48.648 38.9299 48.674ZM40.8539 50V48.674C40.4639 49.09 39.9959 49.454 39.4759 49.766C38.9039 50.078 38.2799 50.26 37.6039 50.26C36.3039 50.26 35.2119 49.766 34.3279 48.778C33.4439 47.816 33.0019 46.516 32.9759 44.878C33.0279 42.902 33.5999 41.368 34.7179 40.276C35.8359 39.184 37.1359 38.612 38.6439 38.586C39.4759 38.586 40.2299 38.768 40.8539 39.132V33.932H38.8259V32.84H43.7919V48.908H45.1179V50H40.8539ZM55.8135 42.252V47.738C55.8135 48.05 55.8655 48.284 55.9955 48.44C56.0995 48.596 56.2815 48.674 56.5155 48.674C56.6975 48.674 56.8795 48.648 57.0355 48.57C57.1915 48.518 57.3475 48.414 57.4775 48.258L57.9975 48.986C57.7115 49.298 57.3735 49.584 56.9575 49.844C56.5415 50.104 56.0735 50.26 55.5795 50.26C54.9555 50.26 54.4095 50.13 53.9675 49.818C53.4995 49.532 53.1615 49.064 52.9535 48.44C52.5895 48.882 52.1475 49.272 51.5755 49.636C50.9775 50.026 50.3015 50.234 49.5475 50.234C48.7415 50.234 48.0655 50 47.5455 49.506C46.9735 49.038 46.6875 48.388 46.6875 47.504C46.6875 46.672 46.9995 46.022 47.6235 45.528C48.2215 45.034 48.9495 44.644 49.8335 44.332L52.8755 43.24V42.356C52.8755 41.654 52.7455 41.056 52.4595 40.562C52.1475 40.094 51.6275 39.834 50.8475 39.808C50.0675 39.808 49.4955 40.068 49.1055 40.588C48.6895 41.108 48.5075 41.836 48.5335 42.772L47.5455 42.824L47.2595 39.782C47.7275 39.496 48.3775 39.236 49.2095 38.976C50.0155 38.742 50.8215 38.612 51.6535 38.586C52.9795 38.612 53.9935 38.95 54.7215 39.6C55.4495 40.276 55.8135 41.16 55.8135 42.252ZM52.8755 44.28L51.1595 44.93C50.6395 45.112 50.2495 45.346 49.9635 45.658C49.6515 45.97 49.5215 46.386 49.5215 46.88C49.5215 47.452 49.6775 47.868 49.9375 48.154C50.1975 48.466 50.5355 48.596 50.9515 48.596C51.3155 48.596 51.6535 48.518 51.9915 48.31C52.3295 48.154 52.6155 47.92 52.8755 47.66V44.28ZM64.6246 49.116C65.3526 49.142 66.0286 48.778 66.6526 48.05C67.2506 47.322 67.5626 46.152 67.6146 44.514C67.6146 43.318 67.3806 42.304 66.9386 41.472C66.4706 40.666 65.7686 40.25 64.8326 40.198C64.4166 40.198 64.0526 40.25 63.7146 40.354C63.3506 40.458 63.0646 40.666 62.8306 40.926V48.596C63.0386 48.804 63.2986 48.96 63.6106 49.012C63.9226 49.09 64.2606 49.116 64.6246 49.116ZM64.9366 54.108V55.2H58.5666V54.108H59.8926V39.938H58.5666V38.846H62.8306V40.198C63.1946 39.782 63.6886 39.418 64.2606 39.08C64.8326 38.768 65.4566 38.612 66.1586 38.586C67.4586 38.612 68.5246 39.106 69.3826 40.068C70.2146 41.056 70.6566 42.382 70.7086 43.994C70.6566 45.97 70.0846 47.504 69.0186 48.596C67.9266 49.688 66.6786 50.26 65.2486 50.26C64.7806 50.26 64.3386 50.208 63.9226 50.052C63.5066 49.922 63.1426 49.74 62.8306 49.48V54.108H64.9366ZM71.7594 38.846H73.2934V36.506L76.2054 35.31V38.846H79.4554V39.938H76.2054V46.906C76.2054 47.426 76.3354 47.816 76.5954 48.128C76.8294 48.44 77.2194 48.596 77.7654 48.596C78.0774 48.596 78.3894 48.518 78.7014 48.31C79.0134 48.154 79.3514 47.868 79.7154 47.504L80.2874 48.18C79.7674 48.856 79.1954 49.35 78.5714 49.714C77.8954 50.078 77.1934 50.26 76.4394 50.26C75.5554 50.26 74.8274 50.026 74.2294 49.506C73.6054 48.986 73.2934 48.232 73.2934 47.218V39.938H71.7594V38.846ZM90.2178 42.252V47.738C90.2178 48.05 90.2698 48.284 90.3998 48.44C90.5038 48.596 90.6858 48.674 90.9198 48.674C91.1018 48.674 91.2838 48.648 91.4398 48.57C91.5958 48.518 91.7518 48.414 91.8818 48.258L92.4018 48.986C92.1158 49.298 91.7778 49.584 91.3618 49.844C90.9458 50.104 90.4778 50.26 89.9838 50.26C89.3598 50.26 88.8138 50.13 88.3718 49.818C87.9038 49.532 87.5658 49.064 87.3578 48.44C86.9938 48.882 86.5518 49.272 85.9798 49.636C85.3818 50.026 84.7058 50.234 83.9518 50.234C83.1458 50.234 82.4698 50 81.9498 49.506C81.3778 49.038 81.0918 48.388 81.0918 47.504C81.0918 46.672 81.4038 46.022 82.0278 45.528C82.6258 45.034 83.3538 44.644 84.2378 44.332L87.2798 43.24V42.356C87.2798 41.654 87.1498 41.056 86.8638 40.562C86.5518 40.094 86.0318 39.834 85.2518 39.808C84.4718 39.808 83.8998 40.068 83.5098 40.588C83.0938 41.108 82.9118 41.836 82.9378 42.772L81.9498 42.824L81.6638 39.782C82.1318 39.496 82.7818 39.236 83.6138 38.976C84.4198 38.742 85.2258 38.612 86.0578 38.586C87.3838 38.612 88.3978 38.95 89.1258 39.6C89.8538 40.276 90.2178 41.16 90.2178 42.252ZM87.2798 44.28L85.5638 44.93C85.0438 45.112 84.6538 45.346 84.3678 45.658C84.0558 45.97 83.9258 46.386 83.9258 46.88C83.9258 47.452 84.0818 47.868 84.3418 48.154C84.6018 48.466 84.9398 48.596 85.3558 48.596C85.7198 48.596 86.0578 48.518 86.3958 48.31C86.7338 48.154 87.0198 47.92 87.2798 47.66V44.28ZM92.5289 38.846H94.0629V36.506L96.9749 35.31V38.846H100.225V39.938H96.9749V46.906C96.9749 47.426 97.1049 47.816 97.3649 48.128C97.5989 48.44 97.9889 48.596 98.5349 48.596C98.8469 48.596 99.1589 48.518 99.4709 48.31C99.7829 48.154 100.121 47.868 100.485 47.504L101.057 48.18C100.537 48.856 99.9649 49.35 99.3409 49.714C98.6649 50.078 97.9629 50.26 97.2089 50.26C96.3249 50.26 95.5969 50.026 94.9989 49.506C94.3749 48.986 94.0629 48.232 94.0629 47.218V39.938H92.5289V38.846ZM102.797 35.076C102.797 34.582 102.979 34.166 103.291 33.828C103.603 33.516 103.993 33.36 104.487 33.334C105.007 33.36 105.449 33.516 105.761 33.828C106.073 34.166 106.255 34.582 106.255 35.076C106.255 35.57 106.073 35.986 105.761 36.298C105.449 36.61 105.007 36.792 104.487 36.792C103.993 36.792 103.603 36.61 103.291 36.298C102.979 35.986 102.797 35.57 102.797 35.076ZM106.073 38.846V48.908H107.425V50H101.809V48.908H103.161V39.938H101.809V38.846H106.073ZM114.536 50.26C113.028 50.26 111.728 49.714 110.636 48.674C109.518 47.66 108.946 46.23 108.894 44.41C108.946 42.616 109.518 41.212 110.636 40.172C111.728 39.132 113.028 38.612 114.536 38.586C115.992 38.612 117.292 39.132 118.41 40.172C119.502 41.212 120.1 42.616 120.152 44.41C120.1 46.23 119.502 47.66 118.41 48.674C117.292 49.714 115.992 50.26 114.536 50.26ZM114.536 39.626C113.756 39.626 113.132 40.042 112.716 40.848C112.248 41.654 112.04 42.85 112.04 44.41C112.04 46.022 112.248 47.218 112.716 47.998C113.132 48.83 113.756 49.22 114.536 49.22C115.29 49.22 115.888 48.83 116.356 47.998C116.772 47.218 117.006 46.022 117.032 44.41C117.006 42.85 116.772 41.654 116.356 40.848C115.888 40.042 115.29 39.626 114.536 39.626ZM127.357 48.908V50H121.741V48.908H123.093V39.938H121.741V38.846H126.005V40.484C126.473 40.042 127.019 39.626 127.643 39.21C128.267 38.82 128.969 38.612 129.775 38.586C130.919 38.638 131.751 39.002 132.271 39.73C132.791 40.458 133.051 41.394 133.051 42.512V48.908H134.403V50H128.787V48.908H130.139V42.902C130.139 42.226 130.035 41.628 129.775 41.108C129.489 40.64 128.995 40.38 128.293 40.354C127.851 40.354 127.435 40.432 127.071 40.588C126.681 40.744 126.317 40.952 126.005 41.238V48.908H127.357ZM150.698 42.252V47.738C150.698 48.05 150.75 48.284 150.88 48.44C150.984 48.596 151.166 48.674 151.4 48.674C151.582 48.674 151.764 48.648 151.92 48.57C152.076 48.518 152.232 48.414 152.362 48.258L152.882 48.986C152.596 49.298 152.258 49.584 151.842 49.844C151.426 50.104 150.958 50.26 150.464 50.26C149.84 50.26 149.294 50.13 148.852 49.818C148.384 49.532 148.046 49.064 147.838 48.44C147.474 48.882 147.032 49.272 146.46 49.636C145.862 50.026 145.186 50.234 144.432 50.234C143.626 50.234 142.95 50 142.43 49.506C141.858 49.038 141.572 48.388 141.572 47.504C141.572 46.672 141.884 46.022 142.508 45.528C143.106 45.034 143.834 44.644 144.718 44.332L147.76 43.24V42.356C147.76 41.654 147.63 41.056 147.344 40.562C147.032 40.094 146.512 39.834 145.732 39.808C144.952 39.808 144.38 40.068 143.99 40.588C143.574 41.108 143.392 41.836 143.418 42.772L142.43 42.824L142.144 39.782C142.612 39.496 143.262 39.236 144.094 38.976C144.9 38.742 145.706 38.612 146.538 38.586C147.864 38.612 148.878 38.95 149.606 39.6C150.334 40.276 150.698 41.16 150.698 42.252ZM147.76 44.28L146.044 44.93C145.524 45.112 145.134 45.346 144.848 45.658C144.536 45.97 144.406 46.386 144.406 46.88C144.406 47.452 144.562 47.868 144.822 48.154C145.082 48.466 145.42 48.596 145.836 48.596C146.2 48.596 146.538 48.518 146.876 48.31C147.214 48.154 147.5 47.92 147.76 47.66V44.28ZM161.641 50V48.388C161.173 48.882 160.627 49.298 160.003 49.662C159.379 50.052 158.677 50.26 157.897 50.26C156.753 50.234 155.921 49.844 155.427 49.116C154.907 48.388 154.673 47.478 154.699 46.334V39.938H153.347V38.846H157.611V45.944C157.585 46.646 157.715 47.244 157.975 47.712C158.235 48.232 158.703 48.492 159.405 48.492C159.821 48.492 160.237 48.44 160.601 48.284C160.965 48.128 161.303 47.92 161.641 47.608V39.938H160.315V38.846H164.579V48.908H165.905V50H161.641ZM181.192 42.356C181.192 41.576 181.01 40.926 180.672 40.432C180.308 39.964 179.736 39.704 178.956 39.678C178.124 39.678 177.396 40.016 176.824 40.64C176.252 41.29 175.94 42.252 175.914 43.5C175.94 45.034 176.33 46.23 177.084 47.114C177.812 47.998 178.748 48.466 179.892 48.466C180.308 48.466 180.75 48.388 181.166 48.206C181.556 48.05 181.946 47.738 182.362 47.27L182.934 47.868C182.414 48.596 181.79 49.194 181.062 49.61C180.282 50.026 179.45 50.26 178.566 50.26C177.084 50.26 175.81 49.766 174.77 48.778C173.73 47.79 173.184 46.438 173.132 44.722C173.158 43.006 173.73 41.576 174.822 40.406C175.914 39.262 177.292 38.638 178.982 38.586C179.736 38.586 180.412 38.716 181.01 38.924C181.608 39.132 182.128 39.444 182.57 39.834L182.18 42.824L181.166 42.72C181.166 42.668 181.166 42.59 181.192 42.538V42.356ZM189.639 48.908V50H184.023V48.908H185.349V33.932H183.685V32.84H188.287V40.484C188.755 40.042 189.301 39.626 189.925 39.21C190.549 38.82 191.251 38.612 192.057 38.586C193.201 38.638 194.033 39.002 194.553 39.73C195.073 40.458 195.333 41.394 195.333 42.512V48.908H196.659V50H191.069V48.908H192.395V42.902C192.395 42.226 192.291 41.628 192.031 41.108C191.745 40.64 191.251 40.38 190.575 40.354C190.133 40.354 189.717 40.432 189.353 40.562C188.963 40.718 188.599 40.952 188.287 41.264V48.908H189.639ZM207.218 42.252V47.738C207.218 48.05 207.27 48.284 207.4 48.44C207.504 48.596 207.686 48.674 207.92 48.674C208.102 48.674 208.284 48.648 208.44 48.57C208.596 48.518 208.752 48.414 208.882 48.258L209.402 48.986C209.116 49.298 208.778 49.584 208.362 49.844C207.946 50.104 207.478 50.26 206.984 50.26C206.36 50.26 205.814 50.13 205.372 49.818C204.904 49.532 204.566 49.064 204.358 48.44C203.994 48.882 203.552 49.272 202.98 49.636C202.382 50.026 201.706 50.234 200.952 50.234C200.146 50.234 199.47 50 198.95 49.506C198.378 49.038 198.092 48.388 198.092 47.504C198.092 46.672 198.404 46.022 199.028 45.528C199.626 45.034 200.354 44.644 201.238 44.332L204.28 43.24V42.356C204.28 41.654 204.15 41.056 203.864 40.562C203.552 40.094 203.032 39.834 202.252 39.808C201.472 39.808 200.9 40.068 200.51 40.588C200.094 41.108 199.912 41.836 199.938 42.772L198.95 42.824L198.664 39.782C199.132 39.496 199.782 39.236 200.614 38.976C201.42 38.742 202.226 38.612 203.058 38.586C204.384 38.612 205.398 38.95 206.126 39.6C206.854 40.276 207.218 41.16 207.218 42.252ZM204.28 44.28L202.564 44.93C202.044 45.112 201.654 45.346 201.368 45.658C201.056 45.97 200.926 46.386 200.926 46.88C200.926 47.452 201.082 47.868 201.342 48.154C201.602 48.466 201.94 48.596 202.356 48.596C202.72 48.596 203.058 48.518 203.396 48.31C203.734 48.154 204.02 47.92 204.28 47.66V44.28ZM215.691 48.908V50H210.075V48.908H211.427V39.938H210.075V38.846H214.339V40.484C214.807 40.042 215.353 39.626 215.977 39.21C216.601 38.82 217.303 38.612 218.109 38.586C219.253 38.638 220.085 39.002 220.605 39.73C221.125 40.458 221.385 41.394 221.385 42.512V48.908H222.737V50H217.121V48.908H218.473V42.902C218.473 42.226 218.369 41.628 218.109 41.108C217.823 40.64 217.329 40.38 216.627 40.354C216.185 40.354 215.769 40.432 215.405 40.588C215.015 40.744 214.651 40.952 214.339 41.238V48.908H215.691ZM230.772 42.382C230.772 41.498 230.59 40.796 230.226 40.276C229.862 39.756 229.394 39.496 228.796 39.496C228.172 39.496 227.678 39.756 227.34 40.276C226.976 40.796 226.82 41.498 226.82 42.382C226.82 43.266 226.976 43.968 227.34 44.462C227.678 44.982 228.172 45.242 228.796 45.242C229.394 45.242 229.862 44.982 230.226 44.462C230.59 43.968 230.772 43.266 230.772 42.382ZM234.828 51.378C234.75 52.678 234.126 53.692 232.956 54.394C231.76 55.122 230.408 55.46 228.9 55.46C227.262 55.46 225.91 55.2 224.844 54.654C223.752 54.134 223.18 53.406 223.154 52.47C223.18 51.742 223.518 51.196 224.168 50.78C224.792 50.364 225.52 50.078 226.404 49.87C226.092 49.766 225.832 49.558 225.65 49.272C225.442 49.012 225.338 48.7 225.338 48.284C225.338 47.79 225.546 47.348 225.91 46.932C226.274 46.542 226.716 46.23 227.236 45.97C226.274 45.736 225.52 45.294 224.974 44.644C224.402 44.02 224.09 43.266 224.09 42.382C224.116 41.264 224.558 40.354 225.442 39.652C226.326 38.976 227.444 38.612 228.796 38.586C229.108 38.586 229.42 38.612 229.732 38.638C230.018 38.69 230.304 38.768 230.59 38.846H234.854V40.016H232.54C232.826 40.328 233.06 40.692 233.242 41.082C233.398 41.498 233.502 41.94 233.502 42.382C233.45 43.526 233.008 44.436 232.15 45.112C231.266 45.814 230.148 46.178 228.796 46.178C228.536 46.178 228.328 46.178 228.12 46.152C227.86 46.282 227.678 46.438 227.522 46.594C227.366 46.802 227.314 46.984 227.314 47.14C227.314 47.322 227.366 47.452 227.522 47.53C227.652 47.634 227.834 47.686 228.042 47.712L231.76 48.518C232.748 48.726 233.502 49.064 234.048 49.506C234.568 49.974 234.828 50.598 234.828 51.378ZM230.85 51.092L227.184 50.234C226.664 50.39 226.248 50.624 225.884 50.936C225.52 51.274 225.338 51.69 225.338 52.158C225.338 52.886 225.702 53.458 226.378 53.822C227.054 54.212 227.886 54.394 228.9 54.394C229.836 54.394 230.642 54.238 231.344 53.9C232.02 53.588 232.384 53.12 232.436 52.496C232.436 52.106 232.306 51.794 232.072 51.586C231.812 51.378 231.422 51.222 230.85 51.092ZM245.936 47.946C245.416 48.674 244.766 49.246 243.986 49.636C243.206 50.052 242.348 50.26 241.412 50.26C239.878 50.26 238.578 49.74 237.512 48.752C236.42 47.764 235.874 46.412 235.822 44.696C235.848 42.98 236.368 41.524 237.408 40.38C238.422 39.236 239.67 38.638 241.178 38.586C242.738 38.638 243.882 39.158 244.662 40.146C245.39 41.134 245.78 42.356 245.78 43.786H238.552C238.656 45.268 239.098 46.412 239.904 47.218C240.71 48.05 241.672 48.466 242.764 48.466C243.206 48.466 243.648 48.388 244.09 48.232C244.532 48.076 244.974 47.764 245.39 47.322L245.936 47.946ZM240.996 39.574C240.424 39.574 239.904 39.86 239.462 40.406C238.994 40.952 238.708 41.732 238.578 42.772H243.024C242.972 41.81 242.79 41.03 242.452 40.458C242.088 39.886 241.62 39.6 240.996 39.574ZM253.015 48.908V50H247.399V48.908H248.751V39.938H247.399V38.846H251.663V40.484C252.131 40.042 252.677 39.626 253.327 39.21C253.951 38.82 254.653 38.612 255.459 38.586C256.239 38.612 256.889 38.794 257.383 39.158C257.851 39.548 258.215 40.068 258.423 40.692C258.943 40.172 259.541 39.678 260.243 39.236C260.919 38.82 261.673 38.612 262.505 38.586C263.649 38.638 264.455 39.002 264.975 39.73C265.495 40.458 265.729 41.394 265.729 42.512V48.908H267.081V50H261.465V48.908H262.817V42.85C262.817 42.174 262.713 41.576 262.453 41.082C262.193 40.614 261.699 40.38 260.997 40.354C260.581 40.354 260.165 40.432 259.775 40.588C259.359 40.744 258.969 41.03 258.579 41.394C258.605 41.576 258.631 41.758 258.657 41.94C258.657 42.148 258.683 42.33 258.683 42.512V48.908H260.035V50H254.419V48.908H255.745V42.85C255.745 42.174 255.641 41.576 255.407 41.082C255.147 40.614 254.653 40.38 253.951 40.354C253.509 40.354 253.093 40.432 252.729 40.562C252.339 40.718 251.975 40.952 251.663 41.264V48.908H253.015ZM278.588 47.946C278.068 48.674 277.418 49.246 276.638 49.636C275.858 50.052 275 50.26 274.064 50.26C272.53 50.26 271.23 49.74 270.164 48.752C269.072 47.764 268.526 46.412 268.474 44.696C268.5 42.98 269.02 41.524 270.06 40.38C271.074 39.236 272.322 38.638 273.83 38.586C275.39 38.638 276.534 39.158 277.314 40.146C278.042 41.134 278.432 42.356 278.432 43.786H271.204C271.308 45.268 271.75 46.412 272.556 47.218C273.362 48.05 274.324 48.466 275.416 48.466C275.858 48.466 276.3 48.388 276.742 48.232C277.184 48.076 277.626 47.764 278.042 47.322L278.588 47.946ZM273.648 39.574C273.076 39.574 272.556 39.86 272.114 40.406C271.646 40.952 271.36 41.732 271.23 42.772H275.676C275.624 41.81 275.442 41.03 275.104 40.458C274.74 39.886 274.272 39.6 273.648 39.574ZM285.667 48.908V50H280.051V48.908H281.403V39.938H280.051V38.846H284.315V40.484C284.783 40.042 285.329 39.626 285.953 39.21C286.577 38.82 287.279 38.612 288.085 38.586C289.229 38.638 290.061 39.002 290.581 39.73C291.101 40.458 291.361 41.394 291.361 42.512V48.908H292.713V50H287.097V48.908H288.449V42.902C288.449 42.226 288.345 41.628 288.085 41.108C287.799 40.64 287.305 40.38 286.603 40.354C286.161 40.354 285.745 40.432 285.381 40.588C284.991 40.744 284.627 40.952 284.315 41.238V48.908H285.667ZM293.547 38.846H295.081V36.506L297.993 35.31V38.846H301.243V39.938H297.993V46.906C297.993 47.426 298.123 47.816 298.383 48.128C298.617 48.44 299.007 48.596 299.553 48.596C299.865 48.596 300.176 48.518 300.489 48.31C300.801 48.154 301.139 47.868 301.503 47.504L302.075 48.18C301.555 48.856 300.983 49.35 300.359 49.714C299.683 50.078 298.981 50.26 298.227 50.26C297.343 50.26 296.615 50.026 296.017 49.506C295.393 48.986 295.081 48.232 295.081 47.218V39.938H293.547V38.846ZM8.866 70.356C8.866 69.576 8.684 68.926 8.346 68.432C7.982 67.964 7.41 67.704 6.63 67.678C5.798 67.678 5.07 68.016 4.498 68.64C3.926 69.29 3.614 70.252 3.588 71.5C3.614 73.034 4.004 74.23 4.758 75.114C5.486 75.998 6.422 76.466 7.566 76.466C7.982 76.466 8.424 76.388 8.84 76.206C9.23 76.05 9.62 75.738 10.036 75.27L10.608 75.868C10.088 76.596 9.464 77.194 8.736 77.61C7.956 78.026 7.124 78.26 6.24 78.26C4.758 78.26 3.484 77.766 2.444 76.778C1.404 75.79 0.858 74.438 0.806 72.722C0.832 71.006 1.404 69.576 2.496 68.406C3.588 67.262 4.966 66.638 6.656 66.586C7.41 66.586 8.086 66.716 8.684 66.924C9.282 67.132 9.802 67.444 10.244 67.834L9.854 70.824L8.84 70.72C8.84 70.668 8.84 70.59 8.866 70.538V70.356ZM15.9608 60.84V76.908H17.3128V78H11.6968V76.908H13.0228V61.932H11.3588V60.84H15.9608ZM19.7953 63.076C19.7953 62.582 19.9773 62.166 20.2893 61.828C20.6013 61.516 20.9913 61.36 21.4853 61.334C22.0053 61.36 22.4473 61.516 22.7593 61.828C23.0713 62.166 23.2533 62.582 23.2533 63.076C23.2533 63.57 23.0713 63.986 22.7593 64.298C22.4473 64.61 22.0053 64.792 21.4853 64.792C20.9913 64.792 20.6013 64.61 20.2893 64.298C19.9773 63.986 19.7953 63.57 19.7953 63.076ZM23.0713 66.846V76.908H24.4233V78H18.8073V76.908H20.1593V67.938H18.8073V66.846H23.0713ZM31.4819 76.908V78H25.8659V76.908H27.2179V67.938H25.8659V66.846H30.1299V68.484C30.5979 68.042 31.1439 67.626 31.7939 67.21C32.4179 66.82 33.1199 66.612 33.9259 66.586C34.7059 66.612 35.3559 66.794 35.8499 67.158C36.3179 67.548 36.6819 68.068 36.8899 68.692C37.4099 68.172 38.0079 67.678 38.7099 67.236C39.3859 66.82 40.1399 66.612 40.9719 66.586C42.1159 66.638 42.9219 67.002 43.4419 67.73C43.9619 68.458 44.1959 69.394 44.1959 70.512V76.908H45.5479V78H39.9319V76.908H41.2839V70.85C41.2839 70.174 41.1799 69.576 40.9199 69.082C40.6599 68.614 40.1659 68.38 39.4639 68.354C39.0479 68.354 38.6319 68.432 38.2419 68.588C37.8259 68.744 37.4359 69.03 37.0459 69.394C37.0719 69.576 37.0979 69.758 37.1239 69.94C37.1239 70.148 37.1499 70.33 37.1499 70.512V76.908H38.5019V78H32.8859V76.908H34.2119V70.85C34.2119 70.174 34.1079 69.576 33.8739 69.082C33.6139 68.614 33.1199 68.38 32.4179 68.354C31.9759 68.354 31.5599 68.432 31.1959 68.562C30.8059 68.718 30.4419 68.952 30.1299 69.264V76.908H31.4819ZM56.0928 70.252V75.738C56.0928 76.05 56.1448 76.284 56.2748 76.44C56.3788 76.596 56.5608 76.674 56.7948 76.674C56.9768 76.674 57.1588 76.648 57.3148 76.57C57.4708 76.518 57.6268 76.414 57.7568 76.258L58.2768 76.986C57.9908 77.298 57.6528 77.584 57.2368 77.844C56.8208 78.104 56.3528 78.26 55.8588 78.26C55.2348 78.26 54.6888 78.13 54.2468 77.818C53.7788 77.532 53.4408 77.064 53.2328 76.44C52.8688 76.882 52.4268 77.272 51.8548 77.636C51.2568 78.026 50.5808 78.234 49.8268 78.234C49.0208 78.234 48.3448 78 47.8248 77.506C47.2528 77.038 46.9668 76.388 46.9668 75.504C46.9668 74.672 47.2788 74.022 47.9028 73.528C48.5008 73.034 49.2288 72.644 50.1128 72.332L53.1548 71.24V70.356C53.1548 69.654 53.0248 69.056 52.7388 68.562C52.4268 68.094 51.9068 67.834 51.1268 67.808C50.3468 67.808 49.7748 68.068 49.3848 68.588C48.9688 69.108 48.7868 69.836 48.8128 70.772L47.8248 70.824L47.5388 67.782C48.0068 67.496 48.6568 67.236 49.4888 66.976C50.2948 66.742 51.1008 66.612 51.9328 66.586C53.2588 66.612 54.2728 66.95 55.0008 67.6C55.7288 68.276 56.0928 69.16 56.0928 70.252ZM53.1548 72.28L51.4388 72.93C50.9188 73.112 50.5288 73.346 50.2428 73.658C49.9308 73.97 49.8008 74.386 49.8008 74.88C49.8008 75.452 49.9568 75.868 50.2168 76.154C50.4768 76.466 50.8148 76.596 51.2308 76.596C51.5948 76.596 51.9328 76.518 52.2708 76.31C52.6088 76.154 52.8948 75.92 53.1548 75.66V72.28ZM58.4039 66.846H59.9379V64.506L62.8499 63.31V66.846H66.0999V67.938H62.8499V74.906C62.8499 75.426 62.9799 75.816 63.2399 76.128C63.4739 76.44 63.8639 76.596 64.4099 76.596C64.7219 76.596 65.0339 76.518 65.3459 76.31C65.6579 76.154 65.9959 75.868 66.3599 75.504L66.9319 76.18C66.4119 76.856 65.8399 77.35 65.2159 77.714C64.5399 78.078 63.8379 78.26 63.0839 78.26C62.1999 78.26 61.4719 78.026 60.8739 77.506C60.2499 76.986 59.9379 76.232 59.9379 75.218V67.938H58.4039V66.846ZM68.6723 63.076C68.6723 62.582 68.8543 62.166 69.1663 61.828C69.4783 61.516 69.8683 61.36 70.3623 61.334C70.8823 61.36 71.3243 61.516 71.6363 61.828C71.9483 62.166 72.1303 62.582 72.1303 63.076C72.1303 63.57 71.9483 63.986 71.6363 64.298C71.3243 64.61 70.8823 64.792 70.3623 64.792C69.8683 64.792 69.4783 64.61 69.1663 64.298C68.8543 63.986 68.6723 63.57 68.6723 63.076ZM71.9483 66.846V76.908H73.3003V78H67.6843V76.908H69.0363V67.938H67.6843V66.846H71.9483ZM86.9109 83.2H80.5409V82.108H82.6469V76.674C82.2569 77.09 81.7889 77.454 81.2429 77.766C80.6709 78.078 80.0469 78.26 79.3709 78.26C78.0709 78.26 76.9789 77.766 76.1209 76.804C75.2369 75.868 74.7949 74.568 74.7689 72.93C74.8209 70.954 75.4709 69.42 76.7189 68.302C77.9669 67.184 79.4749 66.612 81.2949 66.586C82.0229 66.586 82.7249 66.638 83.4529 66.742C84.1549 66.846 84.8569 67.002 85.5849 67.21V82.108H86.9109V83.2ZM80.7229 76.674C81.0869 76.674 81.4509 76.622 81.7629 76.518C82.0749 76.414 82.3609 76.232 82.6469 75.946V68.016C82.4129 67.964 82.1789 67.912 81.9189 67.86C81.6589 67.834 81.3989 67.808 81.1389 67.808C80.3329 67.808 79.6049 68.146 78.9289 68.848C78.2529 69.576 77.8889 70.772 77.8629 72.384C77.8629 73.606 78.0969 74.62 78.5909 75.426C79.0589 76.232 79.7869 76.648 80.7229 76.674ZM96.1336 78V76.388C95.6656 76.882 95.1196 77.298 94.4956 77.662C93.8716 78.052 93.1696 78.26 92.3896 78.26C91.2456 78.234 90.4136 77.844 89.9196 77.116C89.3996 76.388 89.1656 75.478 89.1916 74.334V67.938H87.8396V66.846H92.1036V73.944C92.0776 74.646 92.2076 75.244 92.4676 75.712C92.7276 76.232 93.1956 76.492 93.8976 76.492C94.3136 76.492 94.7296 76.44 95.0936 76.284C95.4576 76.128 95.7956 75.92 96.1336 75.608V67.938H94.8076V66.846H99.0716V76.908H100.398V78H96.1336ZM112 75.946C111.48 76.674 110.83 77.246 110.05 77.636C109.27 78.052 108.412 78.26 107.476 78.26C105.942 78.26 104.642 77.74 103.576 76.752C102.484 75.764 101.938 74.412 101.886 72.696C101.912 70.98 102.432 69.524 103.472 68.38C104.486 67.236 105.734 66.638 107.242 66.586C108.802 66.638 109.946 67.158 110.726 68.146C111.454 69.134 111.844 70.356 111.844 71.786H104.616C104.72 73.268 105.162 74.412 105.968 75.218C106.774 76.05 107.736 76.466 108.828 76.466C109.27 76.466 109.712 76.388 110.154 76.232C110.596 76.076 111.038 75.764 111.454 75.322L112 75.946ZM107.06 67.574C106.488 67.574 105.968 67.86 105.526 68.406C105.058 68.952 104.772 69.732 104.642 70.772H109.088C109.036 69.81 108.854 69.03 108.516 68.458C108.152 67.886 107.684 67.6 107.06 67.574ZM123.206 77.194C123.83 77.194 124.298 77.038 124.662 76.726C125.026 76.44 125.208 76.05 125.208 75.582C125.208 75.192 125.104 74.88 124.896 74.646C124.662 74.438 124.324 74.204 123.882 73.996L121.75 72.982C121.1 72.696 120.58 72.306 120.19 71.812C119.774 71.318 119.566 70.668 119.566 69.888C119.566 68.952 119.93 68.146 120.658 67.522C121.36 66.924 122.348 66.612 123.596 66.586C124.168 66.586 124.74 66.664 125.338 66.794C125.91 66.95 126.482 67.158 127.002 67.47L126.794 70.252L125.832 70.2C125.858 69.368 125.676 68.744 125.26 68.276C124.844 67.834 124.272 67.6 123.544 67.6C123.024 67.6 122.608 67.756 122.322 68.016C122.01 68.276 121.88 68.64 121.88 69.056C121.88 69.42 122.01 69.732 122.296 69.94C122.556 70.2 122.894 70.408 123.362 70.616L125.286 71.526C125.988 71.864 126.56 72.28 126.976 72.748C127.392 73.216 127.6 73.84 127.6 74.594C127.548 75.686 127.132 76.57 126.326 77.246C125.494 77.922 124.48 78.26 123.258 78.26C122.634 78.26 121.958 78.182 121.282 78.026C120.606 77.896 119.956 77.636 119.358 77.272V74.1H120.372C120.424 75.114 120.684 75.868 121.178 76.388C121.646 76.934 122.322 77.194 123.206 77.194ZM138.409 70.252V75.738C138.409 76.05 138.461 76.284 138.591 76.44C138.695 76.596 138.877 76.674 139.111 76.674C139.293 76.674 139.475 76.648 139.631 76.57C139.787 76.518 139.943 76.414 140.073 76.258L140.593 76.986C140.307 77.298 139.969 77.584 139.553 77.844C139.137 78.104 138.669 78.26 138.175 78.26C137.551 78.26 137.005 78.13 136.563 77.818C136.095 77.532 135.757 77.064 135.549 76.44C135.185 76.882 134.743 77.272 134.171 77.636C133.573 78.026 132.897 78.234 132.143 78.234C131.337 78.234 130.661 78 130.141 77.506C129.569 77.038 129.283 76.388 129.283 75.504C129.283 74.672 129.595 74.022 130.219 73.528C130.817 73.034 131.545 72.644 132.429 72.332L135.471 71.24V70.356C135.471 69.654 135.341 69.056 135.055 68.562C134.743 68.094 134.223 67.834 133.443 67.808C132.663 67.808 132.091 68.068 131.701 68.588C131.285 69.108 131.103 69.836 131.129 70.772L130.141 70.824L129.855 67.782C130.323 67.496 130.973 67.236 131.805 66.976C132.611 66.742 133.417 66.612 134.249 66.586C135.575 66.612 136.589 66.95 137.317 67.6C138.045 68.276 138.409 69.16 138.409 70.252ZM135.471 72.28L133.755 72.93C133.235 73.112 132.845 73.346 132.559 73.658C132.247 73.97 132.117 74.386 132.117 74.88C132.117 75.452 132.273 75.868 132.533 76.154C132.793 76.466 133.131 76.596 133.547 76.596C133.911 76.596 134.249 76.518 134.587 76.31C134.925 76.154 135.211 75.92 135.471 75.66V72.28ZM146.882 76.908V78H141.266V76.908H142.618V67.938H141.266V66.846H145.53V68.484C145.998 68.042 146.544 67.626 147.168 67.21C147.792 66.82 148.494 66.612 149.3 66.586C150.444 66.638 151.276 67.002 151.796 67.73C152.316 68.458 152.576 69.394 152.576 70.512V76.908H153.928V78H148.312V76.908H149.664V70.902C149.664 70.226 149.56 69.628 149.3 69.108C149.014 68.64 148.52 68.38 147.818 68.354C147.376 68.354 146.96 68.432 146.596 68.588C146.206 68.744 145.842 68.952 145.53 69.238V76.908H146.882ZM159.311 77.194C159.935 77.194 160.403 77.038 160.767 76.726C161.131 76.44 161.313 76.05 161.313 75.582C161.313 75.192 161.209 74.88 161.001 74.646C160.767 74.438 160.429 74.204 159.987 73.996L157.855 72.982C157.205 72.696 156.685 72.306 156.295 71.812C155.879 71.318 155.671 70.668 155.671 69.888C155.671 68.952 156.035 68.146 156.763 67.522C157.465 66.924 158.453 66.612 159.701 66.586C160.273 66.586 160.845 66.664 161.443 66.794C162.015 66.95 162.587 67.158 163.107 67.47L162.899 70.252L161.937 70.2C161.963 69.368 161.781 68.744 161.365 68.276C160.949 67.834 160.377 67.6 159.649 67.6C159.129 67.6 158.713 67.756 158.427 68.016C158.115 68.276 157.985 68.64 157.985 69.056C157.985 69.42 158.115 69.732 158.401 69.94C158.661 70.2 158.999 70.408 159.467 70.616L161.391 71.526C162.093 71.864 162.665 72.28 163.081 72.748C163.497 73.216 163.705 73.84 163.705 74.594C163.653 75.686 163.237 76.57 162.431 77.246C161.599 77.922 160.585 78.26 159.363 78.26C158.739 78.26 158.063 78.182 157.387 78.026C156.711 77.896 156.061 77.636 155.463 77.272V74.1H156.477C156.529 75.114 156.789 75.868 157.283 76.388C157.751 76.934 158.427 77.194 159.311 77.194ZM177.211 76.908V78H171.075V76.908H172.427V67.938H171.075V66.846H175.339V69.056C175.859 68.432 176.379 67.86 176.925 67.34C177.445 66.872 177.965 66.612 178.433 66.586C178.901 66.612 179.317 66.742 179.707 66.976C180.071 67.236 180.383 67.496 180.591 67.782L179.187 70.096C178.823 69.758 178.459 69.472 178.121 69.238C177.783 69.03 177.445 68.9 177.081 68.9C176.847 68.9 176.587 68.978 176.327 69.082C176.015 69.212 175.703 69.42 175.339 69.732V76.908H177.211ZM190.481 60.84L187.023 65.234H185.879L187.465 60.84H190.481ZM191.625 75.946C191.105 76.674 190.455 77.246 189.675 77.636C188.895 78.052 188.037 78.26 187.101 78.26C185.567 78.26 184.267 77.74 183.201 76.752C182.109 75.764 181.563 74.412 181.511 72.696C181.537 70.98 182.057 69.524 183.097 68.38C184.111 67.236 185.359 66.638 186.867 66.586C188.427 66.638 189.571 67.158 190.351 68.146C191.079 69.134 191.469 70.356 191.469 71.786H184.241C184.345 73.268 184.787 74.412 185.593 75.218C186.399 76.05 187.361 76.466 188.453 76.466C188.895 76.466 189.337 76.388 189.779 76.232C190.221 76.076 190.663 75.764 191.079 75.322L191.625 75.946ZM186.685 67.574C186.113 67.574 185.593 67.86 185.151 68.406C184.683 68.952 184.397 69.732 184.267 70.772H188.713C188.661 69.81 188.479 69.03 188.141 68.458C187.777 67.886 187.309 67.6 186.685 67.574ZM199.069 76.674C199.433 76.674 199.797 76.622 200.109 76.518C200.421 76.414 200.707 76.232 200.993 75.946V68.146C200.759 67.99 200.499 67.886 200.239 67.808C199.953 67.756 199.667 67.73 199.381 67.73C198.549 67.73 197.821 68.094 197.197 68.822C196.573 69.576 196.235 70.746 196.209 72.332C196.209 73.58 196.443 74.594 196.937 75.4C197.405 76.232 198.107 76.648 199.069 76.674ZM200.993 78V76.674C200.603 77.09 200.135 77.454 199.615 77.766C199.043 78.078 198.419 78.26 197.743 78.26C196.443 78.26 195.351 77.766 194.467 76.778C193.583 75.816 193.141 74.516 193.115 72.878C193.167 70.902 193.739 69.368 194.857 68.276C195.975 67.184 197.275 66.612 198.783 66.586C199.615 66.586 200.369 66.768 200.993 67.132V61.932H198.965V60.84H203.931V76.908H205.257V78H200.993ZM214.86 78V76.388C214.392 76.882 213.846 77.298 213.222 77.662C212.598 78.052 211.896 78.26 211.116 78.26C209.972 78.234 209.14 77.844 208.646 77.116C208.126 76.388 207.892 75.478 207.918 74.334V67.938H206.566V66.846H210.83V73.944C210.804 74.646 210.934 75.244 211.194 75.712C211.454 76.232 211.922 76.492 212.624 76.492C213.04 76.492 213.456 76.44 213.82 76.284C214.184 76.128 214.522 75.92 214.86 75.608V67.938H213.534V66.846H217.798V76.908H219.124V78H214.86ZM228.673 70.356C228.673 69.576 228.491 68.926 228.153 68.432C227.789 67.964 227.217 67.704 226.437 67.678C225.605 67.678 224.877 68.016 224.305 68.64C223.733 69.29 223.421 70.252 223.395 71.5C223.421 73.034 223.811 74.23 224.565 75.114C225.293 75.998 226.229 76.466 227.373 76.466C227.789 76.466 228.231 76.388 228.647 76.206C229.037 76.05 229.427 75.738 229.843 75.27L230.415 75.868C229.895 76.596 229.271 77.194 228.543 77.61C227.763 78.026 226.931 78.26 226.047 78.26C224.565 78.26 223.291 77.766 222.251 76.778C221.211 75.79 220.665 74.438 220.613 72.722C220.639 71.006 221.211 69.576 222.303 68.406C223.395 67.262 224.773 66.638 226.463 66.586C227.217 66.586 227.893 66.716 228.491 66.924C229.089 67.132 229.609 67.444 230.051 67.834L229.661 70.824L228.647 70.72C228.647 70.668 228.647 70.59 228.673 70.538V70.356ZM231.009 66.846H232.543V64.506L235.455 63.31V66.846H238.705V67.938H235.455V74.906C235.455 75.426 235.585 75.816 235.845 76.128C236.079 76.44 236.469 76.596 237.015 76.596C237.327 76.596 237.639 76.518 237.951 76.31C238.263 76.154 238.601 75.868 238.965 75.504L239.537 76.18C239.017 76.856 238.445 77.35 237.821 77.714C237.145 78.078 236.443 78.26 235.689 78.26C234.805 78.26 234.077 78.026 233.479 77.506C232.855 76.986 232.543 76.232 232.543 75.218V67.938H231.009V66.846ZM241.278 63.076C241.278 62.582 241.46 62.166 241.772 61.828C242.084 61.516 242.474 61.36 242.968 61.334C243.488 61.36 243.93 61.516 244.242 61.828C244.554 62.166 244.736 62.582 244.736 63.076C244.736 63.57 244.554 63.986 244.242 64.298C243.93 64.61 243.488 64.792 242.968 64.792C242.474 64.792 242.084 64.61 241.772 64.298C241.46 63.986 241.278 63.57 241.278 63.076ZM244.554 66.846V76.908H245.906V78H240.29V76.908H241.642V67.938H240.29V66.846H244.554ZM253.016 78.26C251.508 78.26 250.208 77.714 249.116 76.674C247.998 75.66 247.426 74.23 247.374 72.41C247.426 70.616 247.998 69.212 249.116 68.172C250.208 67.132 251.508 66.612 253.016 66.586C254.472 66.612 255.772 67.132 256.89 68.172C257.982 69.212 258.58 70.616 258.632 72.41C258.58 74.23 257.982 75.66 256.89 76.674C255.772 77.714 254.472 78.26 253.016 78.26ZM253.016 67.626C252.236 67.626 251.612 68.042 251.196 68.848C250.728 69.654 250.52 70.85 250.52 72.41C250.52 74.022 250.728 75.218 251.196 75.998C251.612 76.83 252.236 77.22 253.016 77.22C253.77 77.22 254.368 76.83 254.836 75.998C255.252 75.218 255.486 74.022 255.512 72.41C255.486 70.85 255.252 69.654 254.836 68.848C254.368 68.042 253.77 67.626 253.016 67.626ZM265.837 76.908V78H260.221V76.908H261.573V67.938H260.221V66.846H264.485V68.484C264.953 68.042 265.499 67.626 266.123 67.21C266.747 66.82 267.449 66.612 268.255 66.586C269.399 66.638 270.231 67.002 270.751 67.73C271.271 68.458 271.531 69.394 271.531 70.512V76.908H272.883V78H267.267V76.908H268.619V70.902C268.619 70.226 268.515 69.628 268.255 69.108C267.969 68.64 267.475 68.38 266.773 68.354C266.331 68.354 265.915 68.432 265.551 68.588C265.161 68.744 264.797 68.952 264.485 69.238V76.908H265.837ZM285.981 76.674C286.345 76.674 286.709 76.622 287.021 76.518C287.333 76.414 287.619 76.232 287.905 75.946V68.146C287.671 67.99 287.411 67.886 287.151 67.808C286.865 67.756 286.579 67.73 286.293 67.73C285.461 67.73 284.733 68.094 284.109 68.822C283.485 69.576 283.147 70.746 283.121 72.332C283.121 73.58 283.355 74.594 283.849 75.4C284.317 76.232 285.019 76.648 285.981 76.674ZM287.905 78V76.674C287.515 77.09 287.047 77.454 286.527 77.766C285.955 78.078 285.331 78.26 284.655 78.26C283.355 78.26 282.263 77.766 281.379 76.778C280.495 75.816 280.053 74.516 280.027 72.878C280.079 70.902 280.651 69.368 281.769 68.276C282.887 67.184 284.187 66.612 285.695 66.586C286.527 66.586 287.281 66.768 287.905 67.132V61.932H285.877V60.84H290.843V76.908H292.169V78H287.905ZM303.826 75.946C303.306 76.674 302.656 77.246 301.876 77.636C301.096 78.052 300.238 78.26 299.302 78.26C297.768 78.26 296.468 77.74 295.402 76.752C294.31 75.764 293.764 74.412 293.712 72.696C293.738 70.98 294.258 69.524 295.298 68.38C296.312 67.236 297.56 66.638 299.068 66.586C300.628 66.638 301.772 67.158 302.552 68.146C303.28 69.134 303.67 70.356 303.67 71.786H296.442C296.546 73.268 296.988 74.412 297.794 75.218C298.6 76.05 299.562 76.466 300.654 76.466C301.096 76.466 301.538 76.388 301.98 76.232C302.422 76.076 302.864 75.764 303.28 75.322L303.826 75.946ZM298.886 67.574C298.314 67.574 297.794 67.86 297.352 68.406C296.884 68.952 296.598 69.732 296.468 70.772H300.914C300.862 69.81 300.68 69.03 300.342 68.458C299.978 67.886 299.51 67.6 298.886 67.574ZM309.294 77.194C309.918 77.194 310.386 77.038 310.75 76.726C311.114 76.44 311.296 76.05 311.296 75.582C311.296 75.192 311.192 74.88 310.984 74.646C310.75 74.438 310.412 74.204 309.97 73.996L307.838 72.982C307.188 72.696 306.668 72.306 306.278 71.812C305.862 71.318 305.654 70.668 305.654 69.888C305.654 68.952 306.018 68.146 306.746 67.522C307.448 66.924 308.436 66.612 309.684 66.586C310.256 66.586 310.828 66.664 311.426 66.794C311.998 66.95 312.57 67.158 313.09 67.47L312.882 70.252L311.92 70.2C311.946 69.368 311.764 68.744 311.348 68.276C310.932 67.834 310.36 67.6 309.632 67.6C309.112 67.6 308.696 67.756 308.41 68.016C308.098 68.276 307.968 68.64 307.968 69.056C307.968 69.42 308.098 69.732 308.384 69.94C308.644 70.2 308.982 70.408 309.45 70.616L311.374 71.526C312.076 71.864 312.648 72.28 313.064 72.748C313.48 73.216 313.688 73.84 313.688 74.594C313.636 75.686 313.22 76.57 312.414 77.246C311.582 77.922 310.568 78.26 309.346 78.26C308.722 78.26 308.046 78.182 307.37 78.026C306.694 77.896 306.044 77.636 305.446 77.272V74.1H306.46C306.512 75.114 306.772 75.868 307.266 76.388C307.734 76.934 308.41 77.194 309.294 77.194ZM9.776 88.84L6.318 93.234H5.174L6.76 88.84H9.776ZM10.92 103.946C10.4 104.674 9.75 105.246 8.97 105.636C8.19 106.052 7.332 106.26 6.396 106.26C4.862 106.26 3.562 105.74 2.496 104.752C1.404 103.764 0.858 102.412 0.806 100.696C0.832 98.98 1.352 97.524 2.392 96.38C3.406 95.236 4.654 94.638 6.162 94.586C7.722 94.638 8.866 95.158 9.646 96.146C10.374 97.134 10.764 98.356 10.764 99.786H3.536C3.64 101.268 4.082 102.412 4.888 103.218C5.694 104.05 6.656 104.466 7.748 104.466C8.19 104.466 8.632 104.388 9.074 104.232C9.516 104.076 9.958 103.764 10.374 103.322L10.92 103.946ZM5.98 95.574C5.408 95.574 4.888 95.86 4.446 96.406C3.978 96.952 3.692 97.732 3.562 98.772H8.008C7.956 97.81 7.774 97.03 7.436 96.458C7.072 95.886 6.604 95.6 5.98 95.574ZM17.9995 104.908V106H12.3835V104.908H13.7355V95.938H12.3835V94.846H16.6475V96.484C17.1155 96.042 17.6615 95.626 18.3115 95.21C18.9355 94.82 19.6375 94.612 20.4435 94.586C21.2235 94.612 21.8735 94.794 22.3675 95.158C22.8355 95.548 23.1995 96.068 23.4075 96.692C23.9275 96.172 24.5255 95.678 25.2275 95.236C25.9035 94.82 26.6575 94.612 27.4895 94.586C28.6335 94.638 29.4395 95.002 29.9595 95.73C30.4795 96.458 30.7135 97.394 30.7135 98.512V104.908H32.0655V106H26.4495V104.908H27.8015V98.85C27.8015 98.174 27.6975 97.576 27.4375 97.082C27.1775 96.614 26.6835 96.38 25.9815 96.354C25.5655 96.354 25.1495 96.432 24.7595 96.588C24.3435 96.744 23.9535 97.03 23.5635 97.394C23.5895 97.576 23.6155 97.758 23.6415 97.94C23.6415 98.148 23.6675 98.33 23.6675 98.512V104.908H25.0195V106H19.4035V104.908H20.7295V98.85C20.7295 98.174 20.6255 97.576 20.3915 97.082C20.1315 96.614 19.6375 96.38 18.9355 96.354C18.4935 96.354 18.0775 96.432 17.7135 96.562C17.3235 96.718 16.9595 96.952 16.6475 97.264V104.908H17.9995ZM34.4203 91.076C34.4203 90.582 34.6023 90.166 34.9143 89.828C35.2263 89.516 35.6163 89.36 36.1103 89.334C36.6303 89.36 37.0723 89.516 37.3843 89.828C37.6963 90.166 37.8783 90.582 37.8783 91.076C37.8783 91.57 37.6963 91.986 37.3843 92.298C37.0723 92.61 36.6303 92.792 36.1103 92.792C35.6163 92.792 35.2263 92.61 34.9143 92.298C34.6023 91.986 34.4203 91.57 34.4203 91.076ZM37.6963 94.846V104.908H39.0483V106H33.4323V104.908H34.7843V95.938H33.4323V94.846H37.6963ZM44.4949 105.194C45.1189 105.194 45.5869 105.038 45.9509 104.726C46.3149 104.44 46.4969 104.05 46.4969 103.582C46.4969 103.192 46.3929 102.88 46.1849 102.646C45.9509 102.438 45.6129 102.204 45.1709 101.996L43.0389 100.982C42.3889 100.696 41.8689 100.306 41.4789 99.812C41.0629 99.318 40.8549 98.668 40.8549 97.888C40.8549 96.952 41.2189 96.146 41.9469 95.522C42.6489 94.924 43.6369 94.612 44.8849 94.586C45.4569 94.586 46.0289 94.664 46.6269 94.794C47.1989 94.95 47.7709 95.158 48.2909 95.47L48.0829 98.252L47.1209 98.2C47.1469 97.368 46.9649 96.744 46.5489 96.276C46.1329 95.834 45.5609 95.6 44.8329 95.6C44.3129 95.6 43.8969 95.756 43.6109 96.016C43.2989 96.276 43.1689 96.64 43.1689 97.056C43.1689 97.42 43.2989 97.732 43.5849 97.94C43.8449 98.2 44.1829 98.408 44.6509 98.616L46.5749 99.526C47.2769 99.864 47.8489 100.28 48.2649 100.748C48.6809 101.216 48.8889 101.84 48.8889 102.594C48.8369 103.686 48.4209 104.57 47.6149 105.246C46.7829 105.922 45.7689 106.26 44.5469 106.26C43.9229 106.26 43.2469 106.182 42.5709 106.026C41.8949 105.896 41.2449 105.636 40.6469 105.272V102.1H41.6609C41.7129 103.114 41.9729 103.868 42.4669 104.388C42.9349 104.934 43.6109 105.194 44.4949 105.194ZM54.5242 105.194C55.1482 105.194 55.6162 105.038 55.9802 104.726C56.3442 104.44 56.5262 104.05 56.5262 103.582C56.5262 103.192 56.4222 102.88 56.2142 102.646C55.9802 102.438 55.6422 102.204 55.2002 101.996L53.0682 100.982C52.4182 100.696 51.8982 100.306 51.5082 99.812C51.0922 99.318 50.8842 98.668 50.8842 97.888C50.8842 96.952 51.2482 96.146 51.9762 95.522C52.6782 94.924 53.6662 94.612 54.9142 94.586C55.4862 94.586 56.0582 94.664 56.6562 94.794C57.2282 94.95 57.8002 95.158 58.3202 95.47L58.1122 98.252L57.1502 98.2C57.1762 97.368 56.9942 96.744 56.5782 96.276C56.1622 95.834 55.5902 95.6 54.8622 95.6C54.3422 95.6 53.9262 95.756 53.6402 96.016C53.3282 96.276 53.1982 96.64 53.1982 97.056C53.1982 97.42 53.3282 97.732 53.6142 97.94C53.8742 98.2 54.2122 98.408 54.6802 98.616L56.6042 99.526C57.3062 99.864 57.8782 100.28 58.2942 100.748C58.7102 101.216 58.9182 101.84 58.9182 102.594C58.8662 103.686 58.4502 104.57 57.6442 105.246C56.8122 105.922 55.7982 106.26 54.5762 106.26C53.9522 106.26 53.2762 106.182 52.6002 106.026C51.9242 105.896 51.2742 105.636 50.6762 105.272V102.1H51.6902C51.7422 103.114 52.0022 103.868 52.4962 104.388C52.9642 104.934 53.6402 105.194 54.5242 105.194ZM61.5375 91.076C61.5375 90.582 61.7195 90.166 62.0315 89.828C62.3435 89.516 62.7335 89.36 63.2275 89.334C63.7475 89.36 64.1895 89.516 64.5015 89.828C64.8135 90.166 64.9955 90.582 64.9955 91.076C64.9955 91.57 64.8135 91.986 64.5015 92.298C64.1895 92.61 63.7475 92.792 63.2275 92.792C62.7335 92.792 62.3435 92.61 62.0315 92.298C61.7195 91.986 61.5375 91.57 61.5375 91.076ZM64.8135 94.846V104.908H66.1655V106H60.5495V104.908H61.9015V95.938H60.5495V94.846H64.8135ZM73.2761 106.26C71.7681 106.26 70.4681 105.714 69.3761 104.674C68.2581 103.66 67.6861 102.23 67.6341 100.41C67.6861 98.616 68.2581 97.212 69.3761 96.172C70.4681 95.132 71.7681 94.612 73.2761 94.586C74.7321 94.612 76.0321 95.132 77.1501 96.172C78.2421 97.212 78.8401 98.616 78.8921 100.41C78.8401 102.23 78.2421 103.66 77.1501 104.674C76.0321 105.714 74.7321 106.26 73.2761 106.26ZM73.2761 95.626C72.4961 95.626 71.8721 96.042 71.4561 96.848C70.9881 97.654 70.7801 98.85 70.7801 100.41C70.7801 102.022 70.9881 103.218 71.4561 103.998C71.8721 104.83 72.4961 105.22 73.2761 105.22C74.0301 105.22 74.6281 104.83 75.0961 103.998C75.5121 103.218 75.7461 102.022 75.7721 100.41C75.7461 98.85 75.5121 97.654 75.0961 96.848C74.6281 96.042 74.0301 95.626 73.2761 95.626ZM86.0972 104.908V106H80.4812V104.908H81.8332V95.938H80.4812V94.846H84.7452V96.484C85.2132 96.042 85.7592 95.626 86.3832 95.21C87.0072 94.82 87.7092 94.612 88.5152 94.586C89.6592 94.638 90.4912 95.002 91.0112 95.73C91.5312 96.458 91.7912 97.394 91.7912 98.512V104.908H93.1432V106H87.5272V104.908H88.8792V98.902C88.8792 98.226 88.7752 97.628 88.5152 97.108C88.2292 96.64 87.7352 96.38 87.0332 96.354C86.5912 96.354 86.1752 96.432 85.8112 96.588C85.4212 96.744 85.0572 96.952 84.7452 97.238V104.908H86.0972ZM98.5262 105.194C99.1502 105.194 99.6182 105.038 99.9822 104.726C100.346 104.44 100.528 104.05 100.528 103.582C100.528 103.192 100.424 102.88 100.216 102.646C99.9822 102.438 99.6442 102.204 99.2022 101.996L97.0702 100.982C96.4202 100.696 95.9002 100.306 95.5102 99.812C95.0942 99.318 94.8862 98.668 94.8862 97.888C94.8862 96.952 95.2502 96.146 95.9782 95.522C96.6802 94.924 97.6682 94.612 98.9162 94.586C99.4882 94.586 100.06 94.664 100.658 94.794C101.23 94.95 101.802 95.158 102.322 95.47L102.114 98.252L101.152 98.2C101.178 97.368 100.996 96.744 100.58 96.276C100.164 95.834 99.5922 95.6 98.8642 95.6C98.3442 95.6 97.9282 95.756 97.6422 96.016C97.3302 96.276 97.2002 96.64 97.2002 97.056C97.2002 97.42 97.3302 97.732 97.6162 97.94C97.8762 98.2 98.2142 98.408 98.6822 98.616L100.606 99.526C101.308 99.864 101.88 100.28 102.296 100.748C102.712 101.216 102.92 101.84 102.92 102.594C102.868 103.686 102.452 104.57 101.646 105.246C100.814 105.922 99.8002 106.26 98.5782 106.26C97.9542 106.26 97.2782 106.182 96.6022 106.026C95.9262 105.896 95.2762 105.636 94.6782 105.272V102.1H95.6922C95.7442 103.114 96.0042 103.868 96.4982 104.388C96.9662 104.934 97.6422 105.194 98.5262 105.194ZM116.27 104.674C116.634 104.674 116.998 104.622 117.31 104.518C117.622 104.414 117.908 104.232 118.194 103.946V96.146C117.96 95.99 117.7 95.886 117.44 95.808C117.154 95.756 116.868 95.73 116.582 95.73C115.75 95.73 115.022 96.094 114.398 96.822C113.774 97.576 113.436 98.746 113.41 100.332C113.41 101.58 113.644 102.594 114.138 103.4C114.606 104.232 115.308 104.648 116.27 104.674ZM118.194 106V104.674C117.804 105.09 117.336 105.454 116.816 105.766C116.244 106.078 115.62 106.26 114.944 106.26C113.644 106.26 112.552 105.766 111.668 104.778C110.784 103.816 110.342 102.516 110.316 100.878C110.368 98.902 110.94 97.368 112.058 96.276C113.176 95.184 114.476 94.612 115.984 94.586C116.816 94.586 117.57 94.768 118.194 95.132V89.932H116.166V88.84H121.132V104.908H122.458V106H118.194ZM134.115 103.946C133.595 104.674 132.945 105.246 132.165 105.636C131.385 106.052 130.527 106.26 129.591 106.26C128.057 106.26 126.757 105.74 125.691 104.752C124.599 103.764 124.053 102.412 124.001 100.696C124.027 98.98 124.547 97.524 125.587 96.38C126.601 95.236 127.849 94.638 129.357 94.586C130.917 94.638 132.061 95.158 132.841 96.146C133.569 97.134 133.959 98.356 133.959 99.786H126.731C126.835 101.268 127.277 102.412 128.083 103.218C128.889 104.05 129.851 104.466 130.943 104.466C131.385 104.466 131.827 104.388 132.269 104.232C132.711 104.076 133.153 103.764 133.569 103.322L134.115 103.946ZM129.175 95.574C128.603 95.574 128.083 95.86 127.641 96.406C127.173 96.952 126.887 97.732 126.757 98.772H131.203C131.151 97.81 130.969 97.03 130.631 96.458C130.267 95.886 129.799 95.6 129.175 95.574ZM147.973 98.382C147.973 97.498 147.791 96.796 147.427 96.276C147.063 95.756 146.595 95.496 145.997 95.496C145.373 95.496 144.879 95.756 144.541 96.276C144.177 96.796 144.021 97.498 144.021 98.382C144.021 99.266 144.177 99.968 144.541 100.462C144.879 100.982 145.373 101.242 145.997 101.242C146.595 101.242 147.063 100.982 147.427 100.462C147.791 99.968 147.973 99.266 147.973 98.382ZM152.029 107.378C151.951 108.678 151.327 109.692 150.157 110.394C148.961 111.122 147.609 111.46 146.101 111.46C144.463 111.46 143.111 111.2 142.045 110.654C140.953 110.134 140.381 109.406 140.355 108.47C140.381 107.742 140.719 107.196 141.369 106.78C141.993 106.364 142.721 106.078 143.605 105.87C143.293 105.766 143.033 105.558 142.851 105.272C142.643 105.012 142.539 104.7 142.539 104.284C142.539 103.79 142.747 103.348 143.111 102.932C143.475 102.542 143.917 102.23 144.437 101.97C143.475 101.736 142.721 101.294 142.175 100.644C141.603 100.02 141.291 99.266 141.291 98.382C141.317 97.264 141.759 96.354 142.643 95.652C143.527 94.976 144.645 94.612 145.997 94.586C146.309 94.586 146.621 94.612 146.933 94.638C147.219 94.69 147.505 94.768 147.791 94.846H152.055V96.016H149.741C150.027 96.328 150.261 96.692 150.443 97.082C150.599 97.498 150.703 97.94 150.703 98.382C150.651 99.526 150.209 100.436 149.351 101.112C148.467 101.814 147.349 102.178 145.997 102.178C145.737 102.178 145.529 102.178 145.321 102.152C145.061 102.282 144.879 102.438 144.723 102.594C144.567 102.802 144.515 102.984 144.515 103.14C144.515 103.322 144.567 103.452 144.723 103.53C144.853 103.634 145.035 103.686 145.243 103.712L148.961 104.518C149.949 104.726 150.703 105.064 151.249 105.506C151.769 105.974 152.029 106.598 152.029 107.378ZM148.051 107.092L144.385 106.234C143.865 106.39 143.449 106.624 143.085 106.936C142.721 107.274 142.539 107.69 142.539 108.158C142.539 108.886 142.903 109.458 143.579 109.822C144.255 110.212 145.087 110.394 146.101 110.394C147.037 110.394 147.843 110.238 148.545 109.9C149.221 109.588 149.585 109.12 149.637 108.496C149.637 108.106 149.507 107.794 149.273 107.586C149.013 107.378 148.623 107.222 148.051 107.092ZM162.175 98.252V103.738C162.175 104.05 162.227 104.284 162.357 104.44C162.461 104.596 162.643 104.674 162.877 104.674C163.059 104.674 163.241 104.648 163.397 104.57C163.553 104.518 163.709 104.414 163.839 104.258L164.359 104.986C164.073 105.298 163.735 105.584 163.319 105.844C162.903 106.104 162.435 106.26 161.941 106.26C161.317 106.26 160.771 106.13 160.329 105.818C159.861 105.532 159.523 105.064 159.315 104.44C158.951 104.882 158.509 105.272 157.937 105.636C157.339 106.026 156.663 106.234 155.909 106.234C155.103 106.234 154.427 106 153.907 105.506C153.335 105.038 153.049 104.388 153.049 103.504C153.049 102.672 153.361 102.022 153.985 101.528C154.583 101.034 155.311 100.644 156.195 100.332L159.237 99.24V98.356C159.237 97.654 159.107 97.056 158.821 96.562C158.509 96.094 157.989 95.834 157.209 95.808C156.429 95.808 155.857 96.068 155.467 96.588C155.051 97.108 154.869 97.836 154.895 98.772L153.907 98.824L153.621 95.782C154.089 95.496 154.739 95.236 155.571 94.976C156.377 94.742 157.183 94.612 158.015 94.586C159.341 94.612 160.355 94.95 161.083 95.6C161.811 96.276 162.175 97.16 162.175 98.252ZM159.237 100.28L157.521 100.93C157.001 101.112 156.611 101.346 156.325 101.658C156.013 101.97 155.883 102.386 155.883 102.88C155.883 103.452 156.039 103.868 156.299 104.154C156.559 104.466 156.897 104.596 157.313 104.596C157.677 104.596 158.015 104.518 158.353 104.31C158.691 104.154 158.977 103.92 159.237 103.66V100.28ZM168.438 104.778H173.066L173.378 101.606H174.6V106H165.032V105.22L170.908 96.068H166.8L166.566 98.798H165.318L165.266 94.846H174.366V95.626L168.438 104.778ZM183.292 88.84H186.308L187.894 93.234H186.75L183.292 88.84ZM191.196 98.252V103.738C191.196 104.05 191.248 104.284 191.378 104.44C191.482 104.596 191.664 104.674 191.898 104.674C192.08 104.674 192.262 104.648 192.418 104.57C192.574 104.518 192.73 104.414 192.86 104.258L193.38 104.986C193.094 105.298 192.756 105.584 192.34 105.844C191.924 106.104 191.456 106.26 190.962 106.26C190.338 106.26 189.792 106.13 189.35 105.818C188.882 105.532 188.544 105.064 188.336 104.44C187.972 104.882 187.53 105.272 186.958 105.636C186.36 106.026 185.684 106.234 184.93 106.234C184.124 106.234 183.448 106 182.928 105.506C182.356 105.038 182.07 104.388 182.07 103.504C182.07 102.672 182.382 102.022 183.006 101.528C183.604 101.034 184.332 100.644 185.216 100.332L188.258 99.24V98.356C188.258 97.654 188.128 97.056 187.842 96.562C187.53 96.094 187.01 95.834 186.23 95.808C185.45 95.808 184.878 96.068 184.488 96.588C184.072 97.108 183.89 97.836 183.916 98.772L182.928 98.824L182.642 95.782C183.11 95.496 183.76 95.236 184.592 94.976C185.398 94.742 186.204 94.612 187.036 94.586C188.362 94.612 189.376 94.95 190.104 95.6C190.832 96.276 191.196 97.16 191.196 98.252ZM188.258 100.28L186.542 100.93C186.022 101.112 185.632 101.346 185.346 101.658C185.034 101.97 184.904 102.386 184.904 102.88C184.904 103.452 185.06 103.868 185.32 104.154C185.58 104.466 185.918 104.596 186.334 104.596C186.698 104.596 187.036 104.518 187.374 104.31C187.712 104.154 187.998 103.92 188.258 103.66V100.28ZM209.932 103.946C209.412 104.674 208.762 105.246 207.982 105.636C207.202 106.052 206.344 106.26 205.408 106.26C203.874 106.26 202.574 105.74 201.508 104.752C200.416 103.764 199.87 102.412 199.818 100.696C199.844 98.98 200.364 97.524 201.404 96.38C202.418 95.236 203.666 94.638 205.174 94.586C206.734 94.638 207.878 95.158 208.658 96.146C209.386 97.134 209.776 98.356 209.776 99.786H202.548C202.652 101.268 203.094 102.412 203.9 103.218C204.706 104.05 205.668 104.466 206.76 104.466C207.202 104.466 207.644 104.388 208.086 104.232C208.528 104.076 208.97 103.764 209.386 103.322L209.932 103.946ZM204.992 95.574C204.42 95.574 203.9 95.86 203.458 96.406C202.99 96.952 202.704 97.732 202.574 98.772H207.02C206.968 97.81 206.786 97.03 206.448 96.458C206.084 95.886 205.616 95.6 204.992 95.574ZM215.659 92.714V94.846H217.999V95.938H215.659V104.908H217.531V106H211.395V104.908H212.747V95.938H211.369V94.846H212.747V93.494C212.747 91.96 213.189 90.764 214.073 89.906C214.905 89.048 216.049 88.606 217.505 88.58C218.025 88.58 218.467 88.632 218.857 88.736C219.221 88.84 219.507 88.944 219.715 89.048L219.377 90.14C219.169 90.062 218.935 89.984 218.675 89.88C218.389 89.828 218.103 89.776 217.791 89.776C217.063 89.776 216.543 90.036 216.179 90.504C215.815 90.998 215.659 91.726 215.659 92.714ZM223.607 92.714V94.846H225.947V95.938H223.607V104.908H225.479V106H219.343V104.908H220.695V95.938H219.317V94.846H220.695V93.494C220.695 91.96 221.137 90.764 222.021 89.906C222.853 89.048 223.997 88.606 225.453 88.58C225.973 88.58 226.415 88.632 226.805 88.736C227.169 88.84 227.455 88.944 227.663 89.048L227.325 90.14C227.117 90.062 226.883 89.984 226.623 89.88C226.337 89.828 226.051 89.776 225.739 89.776C225.011 89.776 224.491 90.036 224.127 90.504C223.763 90.998 223.607 91.726 223.607 92.714ZM237.43 103.946C236.91 104.674 236.26 105.246 235.48 105.636C234.7 106.052 233.842 106.26 232.906 106.26C231.372 106.26 230.072 105.74 229.006 104.752C227.914 103.764 227.368 102.412 227.316 100.696C227.342 98.98 227.862 97.524 228.902 96.38C229.916 95.236 231.164 94.638 232.672 94.586C234.232 94.638 235.376 95.158 236.156 96.146C236.884 97.134 237.274 98.356 237.274 99.786H230.046C230.15 101.268 230.592 102.412 231.398 103.218C232.204 104.05 233.166 104.466 234.258 104.466C234.7 104.466 235.142 104.388 235.584 104.232C236.026 104.076 236.468 103.764 236.884 103.322L237.43 103.946ZM232.49 95.574C231.918 95.574 231.398 95.86 230.956 96.406C230.488 96.952 230.202 97.732 230.072 98.772H234.518C234.466 97.81 234.284 97.03 233.946 96.458C233.582 95.886 233.114 95.6 232.49 95.574ZM238.347 94.846H239.881V92.506L242.793 91.31V94.846H246.043V95.938H242.793V102.906C242.793 103.426 242.923 103.816 243.183 104.128C243.417 104.44 243.807 104.596 244.353 104.596C244.665 104.596 244.977 104.518 245.289 104.31C245.601 104.154 245.939 103.868 246.303 103.504L246.875 104.18C246.355 104.856 245.783 105.35 245.159 105.714C244.483 106.078 243.781 106.26 243.027 106.26C242.143 106.26 241.415 106.026 240.817 105.506C240.193 104.986 239.881 104.232 239.881 103.218V95.938H238.347V94.846ZM259.346 104.674C259.71 104.674 260.074 104.622 260.386 104.518C260.698 104.414 260.984 104.232 261.27 103.946V96.146C261.036 95.99 260.776 95.886 260.516 95.808C260.23 95.756 259.944 95.73 259.658 95.73C258.826 95.73 258.098 96.094 257.474 96.822C256.85 97.576 256.512 98.746 256.486 100.332C256.486 101.58 256.72 102.594 257.214 103.4C257.682 104.232 258.384 104.648 259.346 104.674ZM261.27 106V104.674C260.88 105.09 260.412 105.454 259.892 105.766C259.32 106.078 258.696 106.26 258.02 106.26C256.72 106.26 255.628 105.766 254.744 104.778C253.86 103.816 253.418 102.516 253.392 100.878C253.444 98.902 254.016 97.368 255.134 96.276C256.252 95.184 257.552 94.612 259.06 94.586C259.892 94.586 260.646 94.768 261.27 95.132V89.932H259.242V88.84H264.208V104.908H265.534V106H261.27ZM277.191 103.946C276.671 104.674 276.021 105.246 275.241 105.636C274.461 106.052 273.603 106.26 272.667 106.26C271.133 106.26 269.833 105.74 268.767 104.752C267.675 103.764 267.129 102.412 267.077 100.696C267.103 98.98 267.623 97.524 268.663 96.38C269.677 95.236 270.925 94.638 272.433 94.586C273.993 94.638 275.137 95.158 275.917 96.146C276.645 97.134 277.035 98.356 277.035 99.786H269.807C269.911 101.268 270.353 102.412 271.159 103.218C271.965 104.05 272.927 104.466 274.019 104.466C274.461 104.466 274.903 104.388 275.345 104.232C275.787 104.076 276.229 103.764 276.645 103.322L277.191 103.946ZM272.251 95.574C271.679 95.574 271.159 95.86 270.717 96.406C270.249 96.952 269.963 97.732 269.833 98.772H274.279C274.227 97.81 274.045 97.03 273.707 96.458C273.343 95.886 272.875 95.6 272.251 95.574ZM288.397 105.194C289.021 105.194 289.489 105.038 289.853 104.726C290.217 104.44 290.399 104.05 290.399 103.582C290.399 103.192 290.295 102.88 290.087 102.646C289.853 102.438 289.515 102.204 289.073 101.996L286.941 100.982C286.291 100.696 285.771 100.306 285.381 99.812C284.965 99.318 284.757 98.668 284.757 97.888C284.757 96.952 285.121 96.146 285.849 95.522C286.551 94.924 287.539 94.612 288.787 94.586C289.359 94.586 289.931 94.664 290.529 94.794C291.101 94.95 291.673 95.158 292.193 95.47L291.985 98.252L291.023 98.2C291.049 97.368 290.867 96.744 290.451 96.276C290.035 95.834 289.463 95.6 288.735 95.6C288.215 95.6 287.799 95.756 287.513 96.016C287.201 96.276 287.071 96.64 287.071 97.056C287.071 97.42 287.201 97.732 287.487 97.94C287.747 98.2 288.085 98.408 288.553 98.616L290.477 99.526C291.179 99.864 291.751 100.28 292.167 100.748C292.583 101.216 292.791 101.84 292.791 102.594C292.739 103.686 292.323 104.57 291.517 105.246C290.685 105.922 289.671 106.26 288.449 106.26C287.825 106.26 287.149 106.182 286.473 106.026C285.797 105.896 285.147 105.636 284.549 105.272V102.1H285.563C285.615 103.114 285.875 103.868 286.369 104.388C286.837 104.934 287.513 105.194 288.397 105.194ZM304.563 103.946C304.043 104.674 303.393 105.246 302.613 105.636C301.833 106.052 300.975 106.26 300.039 106.26C298.505 106.26 297.205 105.74 296.139 104.752C295.047 103.764 294.501 102.412 294.449 100.696C294.475 98.98 294.995 97.524 296.035 96.38C297.049 95.236 298.297 94.638 299.805 94.586C301.365 94.638 302.509 95.158 303.289 96.146C304.017 97.134 304.407 98.356 304.407 99.786H297.179C297.283 101.268 297.725 102.412 298.531 103.218C299.337 104.05 300.299 104.466 301.391 104.466C301.833 104.466 302.275 104.388 302.717 104.232C303.159 104.076 303.601 103.764 304.017 103.322L304.563 103.946ZM299.623 95.574C299.051 95.574 298.531 95.86 298.089 96.406C297.621 96.952 297.335 97.732 297.205 98.772H301.651C301.599 97.81 301.417 97.03 301.079 96.458C300.715 95.886 300.247 95.6 299.623 95.574ZM312.162 104.908V106H306.026V104.908H307.378V95.938H306.026V94.846H310.29V97.056C310.81 96.432 311.33 95.86 311.876 95.34C312.396 94.872 312.916 94.612 313.384 94.586C313.852 94.612 314.268 94.742 314.658 94.976C315.022 95.236 315.334 95.496 315.542 95.782L314.138 98.096C313.774 97.758 313.41 97.472 313.072 97.238C312.734 97.03 312.396 96.9 312.032 96.9C311.798 96.9 311.538 96.978 311.278 97.082C310.966 97.212 310.654 97.42 310.29 97.732V104.908H312.162ZM322.572 104.908V106H316.436V104.908H317.788V95.938H316.436V94.846H320.7V97.056C321.22 96.432 321.74 95.86 322.286 95.34C322.806 94.872 323.326 94.612 323.794 94.586C324.262 94.612 324.678 94.742 325.068 94.976C325.432 95.236 325.744 95.496 325.952 95.782L324.548 98.096C324.184 97.758 323.82 97.472 323.482 97.238C323.144 97.03 322.806 96.9 322.442 96.9C322.208 96.9 321.948 96.978 321.688 97.082C321.376 97.212 321.064 97.42 320.7 97.732V104.908H322.572ZM336.986 103.946C336.466 104.674 335.816 105.246 335.036 105.636C334.256 106.052 333.398 106.26 332.462 106.26C330.928 106.26 329.628 105.74 328.562 104.752C327.47 103.764 326.924 102.412 326.872 100.696C326.898 98.98 327.418 97.524 328.458 96.38C329.472 95.236 330.72 94.638 332.228 94.586C333.788 94.638 334.932 95.158 335.712 96.146C336.44 97.134 336.83 98.356 336.83 99.786H329.602C329.706 101.268 330.148 102.412 330.954 103.218C331.76 104.05 332.722 104.466 333.814 104.466C334.256 104.466 334.698 104.388 335.14 104.232C335.582 104.076 336.024 103.764 336.44 103.322L336.986 103.946ZM332.046 95.574C331.474 95.574 330.954 95.86 330.512 96.406C330.044 96.952 329.758 97.732 329.628 98.772H334.074C334.022 97.81 333.84 97.03 333.502 96.458C333.138 95.886 332.67 95.6 332.046 95.574ZM339.958 95.808L344.274 100.228L339.958 104.648H338.814L341.388 100.228L338.814 95.808H339.958ZM344.508 95.808L348.824 100.228L344.508 104.648H343.364L345.938 100.228L343.364 95.808H344.508Z\" fill=\"currentColor\"></path> <rect width=\"20\" height=\"20\" transform=\"translate(0 4)\" fill=\"#B09E51\"></rect> <path d=\"M16.5968 10.5621H16.4079C16.1531 9.63019 14.8681 7.24196 13.9581 7.11579C13.4716 7.05318 12.8587 7.02957 12.3323 7.02957H11.4021V19.7398C11.4021 20.2045 11.5708 20.5855 12.0573 20.7979C12.3092 20.9038 13.3884 21.0526 13.7663 21.0729V21.2222H6.23046V21.0729C6.61119 21.0526 7.66733 20.9467 7.93894 20.8407C8.44563 20.6491 8.59466 20.2474 8.59466 19.7827V7.02957H7.68705C7.20056 7.02957 6.52513 7.04981 6.06123 7.11579C5.15411 7.24196 3.84317 9.63019 3.59127 10.5621H3.40234V6.77771H16.5958V10.5621\" fill=\"white\"></path>"
    },
    "GenevaSolution": {
      viewBox: "0 0 20 20",
      body: "<g clip-path=\"url(#clip0_10411_967)\"> <path d=\"M8.99269 9.09121C10.0662 9.22945 11.0471 8.47062 11.1853 7.39709C11.1853 7.39121 11.1853 7.3868 11.1868 7.38092C11.2927 6.31915 10.4824 5.36327 9.37651 5.24562C8.30298 5.10739 7.3221 5.86621 7.18387 6.93974C7.18387 6.94562 7.18387 6.95004 7.1824 6.95592C7.07651 8.01768 7.88681 8.97062 8.99269 9.09121Z\" fill=\"currentColor\"></path> <path d=\"M17.0868 7.55882H16.2412L16.8382 8.15588C16.8853 8.21324 16.8765 8.29706 16.8191 8.34412C16.7706 8.38382 16.7 8.38382 16.65 8.34412L16.0529 7.74706V8.59265C16.0529 8.66618 15.9926 8.72647 15.9191 8.72647C15.8456 8.72647 15.7853 8.66618 15.7853 8.59265V7.74706L15.1882 8.34412C15.1309 8.39118 15.0471 8.38235 15 8.325C14.9603 8.27647 14.9603 8.20588 15 8.15588L15.5971 7.55882H14.7515C14.6779 7.55882 14.6176 7.49853 14.6176 7.425C14.6176 7.35147 14.6779 7.29118 14.7515 7.29118H15.5971L15 6.69412C14.9485 6.64412 14.9471 6.56029 14.9971 6.50882C14.9971 6.50882 14.9985 6.50735 15 6.50588C15.0515 6.45441 15.1368 6.45441 15.1882 6.50588L15.7853 7.10294V6.25735C15.7853 6.18382 15.8456 6.12353 15.9191 6.12353C15.9926 6.12353 16.0529 6.18382 16.0529 6.25735V7.10294L16.65 6.50588C16.7015 6.45441 16.7868 6.45441 16.8382 6.50588C16.8897 6.55588 16.8912 6.63971 16.8412 6.69118C16.8412 6.69118 16.8397 6.69265 16.8382 6.69412L16.2412 7.29118H17.0868C17.1603 7.29118 17.2206 7.35147 17.2206 7.425C17.2206 7.49853 17.1603 7.55882 17.0868 7.55882ZM11.6044 16.6662H8.97941L9.85294 14.9853H11.4912C11.8971 14.9853 12.2265 14.6559 12.2265 14.25C12.2265 13.8441 11.8971 13.5147 11.4912 13.5147H7.54265C6.35882 13.5485 5.37059 12.6162 5.33677 11.4309C5.33677 11.3897 5.33677 11.35 5.33677 11.3088C5.33677 10.5735 5.71765 9.96324 6.25294 9.50735C5.69412 8.94265 5.33529 8.15882 5.33677 7.12941C5.33677 5.54706 6.34265 3.57941 9.81912 3.57941H14.0559L13.2353 5.16618H11.9515V5.23529C12.7721 5.97941 13.0265 6.60294 13.0265 7.425C13.0265 9.57647 11.1147 10.6897 9.43824 10.6897C8.76177 10.6941 8.09118 10.5662 7.46471 10.3118C7.19559 10.4456 7.03529 10.7294 7.05882 11.0294C7.04412 11.4059 7.33677 11.7235 7.71324 11.7382C7.73088 11.7382 7.74853 11.7382 7.76765 11.7382H11.6044C12.9647 11.7044 14.0941 12.7809 14.1265 14.1412C14.1603 15.5015 13.0838 16.6309 11.7235 16.6632C11.6838 16.6632 11.6426 16.6632 11.6029 16.6632M10 0C4.47647 0 0 4.47647 0 10C0 15.5235 4.47647 20 10 20C15.5235 20 20 15.5235 20 10C19.9926 4.48088 15.5191 0.00735294 10 0Z\" fill=\"currentColor\"></path> </g> <defs> <clipPath id=\"clip0_10411_967\"> <rect width=\"20\" height=\"20\" fill=\"white\"></rect> </clipPath> </defs>"
    },
    "GoBack10": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M1.6875 4.88672C3.30469 2.63672 5.97656 1.125 9 1.125C13.957 1.125 18 5.16797 18 10.125C18 15.1172 13.957 19.125 9 19.125C7.13672 19.125 5.44922 18.5977 4.00781 17.6484C3.62109 17.4023 3.51562 16.875 3.79688 16.4883C4.04297 16.1016 4.57031 15.9961 4.95703 16.2422C6.11719 17.0156 7.48828 17.4375 9 17.4375C13.0078 17.4375 16.3125 14.168 16.3125 10.125C16.3125 6.11719 13.0078 2.8125 9 2.8125C6.39844 2.8125 4.11328 4.18359 2.8125 6.1875H4.78125C5.23828 6.1875 5.625 6.57422 5.625 7.03125C5.625 7.52344 5.23828 7.875 4.78125 7.875H0.84375C0.351562 7.875 0 7.52344 0 7.03125V3.09375C0 2.63672 0.351562 2.25 0.84375 2.25C1.30078 2.25 1.6875 2.63672 1.6875 3.09375V4.88672Z\" fill=\"currentColor\"></path> <path d=\"M7.42357 12.579H6.60757V7.875H5.55957V7.171H7.42357V12.579Z\" fill=\"currentColor\"></path> <path d=\"M8.4482 9.883C8.4482 8.091 9.1602 7.091 10.4402 7.091C11.7202 7.091 12.4402 8.091 12.4402 9.883C12.4402 11.675 11.7362 12.659 10.4402 12.659C9.1442 12.659 8.4482 11.675 8.4482 9.883ZM9.2802 9.883C9.2802 11.219 9.6802 11.931 10.4402 11.931C11.2002 11.931 11.6082 11.227 11.6082 9.883C11.6082 8.531 11.2002 7.819 10.4402 7.819C9.6962 7.819 9.2802 8.531 9.2802 9.883Z\" fill=\"currentColor\"></path>"
    },
    "GoForward10": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M16.3125 4.76172C14.6953 2.51172 12.0234 1 9 1C4.04297 1 0 5.04297 0 10C0 14.9922 4.04297 19 9 19C10.8633 19 12.5508 18.4727 13.9922 17.5234C14.3789 17.2773 14.4844 16.75 14.2031 16.3633C13.957 15.9766 13.4297 15.8711 13.043 16.1172C11.8828 16.8906 10.5117 17.3125 9 17.3125C4.99219 17.3125 1.6875 14.043 1.6875 10C1.6875 5.99219 4.99219 2.6875 9 2.6875C11.6016 2.6875 13.8867 4.05859 15.1875 6.0625H13.2188C12.7617 6.0625 12.375 6.44922 12.375 6.90625C12.375 7.39844 12.7617 7.75 13.2188 7.75H17.1562C17.6484 7.75 18 7.39844 18 6.90625V2.96875C18 2.51172 17.6484 2.125 17.1562 2.125C16.6992 2.125 16.3125 2.51172 16.3125 2.96875V4.76172Z\" fill=\"currentColor\"></path> <path d=\"M6.80101 12.75H5.98501V8.04602H4.93701V7.34202H6.80101V12.75Z\" fill=\"currentColor\"></path> <path d=\"M7.82564 10.054C7.82564 8.26202 8.53764 7.26202 9.81764 7.26202C11.0976 7.26202 11.8176 8.26202 11.8176 10.054C11.8176 11.846 11.1136 12.83 9.81764 12.83C8.52164 12.83 7.82564 11.846 7.82564 10.054ZM8.65764 10.054C8.65764 11.39 9.05764 12.102 9.81764 12.102C10.5776 12.102 10.9856 11.398 10.9856 10.054C10.9856 8.70202 10.5776 7.99002 9.81764 7.99002C9.07364 7.99002 8.65764 8.70202 8.65764 10.054Z\" fill=\"currentColor\"></path>"
    },
    "Google": {
      viewBox: "0 0 20 20",
      body: "<rect width=\"20\" height=\"20\" fill=\"url(#pattern0_10411_969)\"></rect> <defs> <pattern id=\"pattern0_10411_969\" patternContentUnits=\"objectBoundingBox\" width=\"1\" height=\"1\"> <use xlink:href=\"#image0_10411_969\" transform=\"scale(0.00390625)\"></use> </pattern> <image id=\"image0_10411_969\" width=\"256\" height=\"256\" preserveAspectRatio=\"none\"></image> </defs>"
    },
    "Heart": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M8.91016 17.275L8.83984 17.1695L2.6875 11.4742C1.59766 10.4546 1 9.04839 1 7.57183V7.46636C1 5.00542 2.75781 2.86089 5.18359 2.40386C6.55469 2.12261 7.96094 2.43901 9.12109 3.24761C9.4375 3.45854 9.71875 3.73979 10 4.02104C10.1406 3.88042 10.2812 3.70464 10.457 3.56401C10.5977 3.45854 10.7383 3.35308 10.8789 3.24761C12.0039 2.43901 13.4102 2.12261 14.7812 2.40386C17.2422 2.86089 19 5.00542 19 7.46636V7.57183C19 9.04839 18.3672 10.4546 17.2773 11.4742L11.125 17.1695L11.0547 17.275C10.7734 17.521 10.3867 17.6968 10 17.6968C9.57812 17.6968 9.22656 17.521 8.91016 17.275ZM9.40234 5.88433C9.36719 5.88433 9.36719 5.88433 9.36719 5.84917L8.73438 5.14604C7.92578 4.23198 6.69531 3.84526 5.5 4.0562C3.84766 4.37261 2.6875 5.81401 2.6875 7.46636V7.57183C2.6875 8.59136 3.07422 9.54058 3.8125 10.2085L10 15.939L16.1523 10.2085C16.8906 9.54058 17.3125 8.59136 17.3125 7.57183V7.46636C17.3125 5.81401 16.1172 4.37261 14.4648 4.0562C13.2695 3.84526 12.0391 4.23198 11.2305 5.14604L10.5977 5.84917C10.5977 5.88433 10.5977 5.88433 10.5625 5.91948C10.4219 6.06011 10.2109 6.16558 10 6.16558C9.75391 6.16558 9.54297 6.06011 9.40234 5.91948V5.88433Z\" fill=\"currentColor\"></path>"
    },
    "Heidi": {
      viewBox: "0 0 20 20",
      body: "<g clip-path=\"url(#clip0_10411_964)\"> <path d=\"M9.89655 19.7289C15.3621 19.7289 19.7931 15.3729 19.7931 10.0001C19.7931 4.62717 15.3621 0.27124 9.89655 0.27124C4.43103 0.27124 0 4.62717 0 10.0001C0 15.3729 4.43103 19.7289 9.89655 19.7289Z\" fill=\"currentColor\"></path> <path d=\"M12.8206 7.32885C12.9206 7.05089 13.2551 6.98987 13.5378 6.98987C14.6447 7.03733 15.1895 7.80343 15.1895 8.99665C15.1895 10.8204 14.0344 14.1085 11.1585 14.1085H10.6551L12.8206 7.32885ZM11.1758 14.3085C14.4723 14.3085 16.7413 12 16.7413 9.51191C16.7413 7.76953 15.424 6.80004 13.3413 6.80004H10.3447L10.2792 7.00004H11.4792L9.31023 13.678C9.02403 14.4509 8.16541 15.1255 7.72748 15.0746C7.28954 15.0238 7.38265 14.5458 7.60334 13.8611C7.60334 13.756 8.6792 10.4983 8.71713 10.3458C8.95851 9.2814 8.18265 8.80004 7.30679 8.83733C6.93782 8.85089 6.57575 8.93902 6.24127 9.09496L7.6723 4.63733H4.96541L4.89299 4.83733H6.05506L3.6792 12.1356H4.76885C5.02748 12.1356 5.17575 12.0882 5.28265 11.9051C5.39644 11.6407 5.48954 11.3695 5.55506 11.0916L6.05506 9.52208C6.18954 9.3153 6.42058 9.18648 6.6723 9.18309C6.91368 9.18309 7.49644 9.18309 7.19299 10.2306C7.19299 10.3085 6.15851 13.4102 6.12748 13.539C5.75851 14.6882 6.12748 15.4339 7.22403 15.4577C8.02403 15.4272 8.75161 14.9933 9.14817 14.3085H11.1758Z\" fill=\"white\"></path> </g> <defs> <clipPath id=\"clip0_10411_964\"> <rect width=\"20\" height=\"20\" fill=\"white\"></rect> </clipPath> </defs>"
    },
    "Help": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M17.3125 9.98242C17.3125 7.38086 15.9062 4.99023 13.6562 3.6543C11.3711 2.35352 8.59375 2.35352 6.34375 3.6543C4.05859 4.99023 2.6875 7.38086 2.6875 9.98242C2.6875 12.6191 4.05859 15.0098 6.34375 16.3457C8.59375 17.6465 11.3711 17.6465 13.6562 16.3457C15.9062 15.0098 17.3125 12.6191 17.3125 9.98242ZM1 9.98242C1 6.7832 2.6875 3.83008 5.5 2.21289C8.27734 0.595703 11.6875 0.595703 14.5 2.21289C17.2773 3.83008 19 6.7832 19 9.98242C19 13.2168 17.2773 16.1699 14.5 17.7871C11.6875 19.4043 8.27734 19.4043 5.5 17.7871C2.6875 16.1699 1 13.2168 1 9.98242ZM6.94141 6.81836C7.22266 6.00977 7.96094 5.48242 8.80469 5.48242H10.8438C12.0742 5.48242 13.0938 6.50195 13.0938 7.73242C13.0938 8.50586 12.6367 9.24414 11.9688 9.63086L10.8438 10.2988C10.8086 10.7559 10.457 11.1074 10 11.1074C9.50781 11.1074 9.15625 10.7559 9.15625 10.2637V9.80664C9.15625 9.49023 9.29688 9.20898 9.57812 9.06836L11.125 8.18945C11.3008 8.08398 11.4062 7.9082 11.4062 7.73242C11.4062 7.41602 11.1602 7.20508 10.8438 7.20508H8.80469C8.69922 7.20508 8.59375 7.27539 8.55859 7.38086L8.52344 7.41602C8.38281 7.87305 7.89062 8.08398 7.46875 7.94336C7.01172 7.76758 6.80078 7.27539 6.94141 6.85352V6.81836ZM8.875 13.3574C8.875 12.7598 9.36719 12.2324 10 12.2324C10.5977 12.2324 11.125 12.7598 11.125 13.3574C11.125 13.9902 10.5977 14.4824 10 14.4824C9.36719 14.4824 8.875 13.9902 8.875 13.3574Z\" fill=\"currentColor\"></path>"
    },
    "Home": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M9.57422 1.19775C9.89062 0.95166 10.3477 0.95166 10.6641 1.19775L19.9453 9.07275C20.2969 9.38916 20.3672 9.9165 20.0508 10.2681C19.7344 10.6196 19.207 10.6548 18.8555 10.3735L18.0117 9.63525V16.1743C18.0117 17.7563 16.7461 18.9868 15.1992 18.9868H5.07422C3.49219 18.9868 2.26172 17.7563 2.26172 16.1743V9.63525L1.38281 10.3735C1.03125 10.6548 0.503906 10.6196 0.1875 10.2681C-0.09375 9.9165 -0.0585938 9.38916 0.292969 9.07275L9.57422 1.19775ZM10.1367 2.95557L3.94922 8.19385V16.1743C3.94922 16.8071 4.44141 17.2993 5.07422 17.2993H6.76172V11.9556C6.76172 11.1821 7.35938 10.5493 8.16797 10.5493H12.1055C12.8789 10.5493 13.5117 11.1821 13.5117 11.9556V17.2993H15.1992C15.7969 17.2993 16.3242 16.8071 16.3242 16.1743V8.19385L10.1367 2.95557ZM8.44922 17.2993H11.8242V12.2368H8.44922V17.2993Z\" fill=\"currentColor\"></path>"
    },
    "Home": {
      viewBox: "0 0 21 18",
      body: "<path d=\"M9.57422 0.18457C9.89062 -0.0615234 10.3477 -0.0615234 10.6641 0.18457L19.9453 8.05957C20.2969 8.37598 20.3672 8.90332 20.0508 9.25488C19.7344 9.60645 19.207 9.6416 18.8555 9.36035L18.0117 8.62207V15.1611C18.0117 16.7432 16.7461 17.9736 15.1992 17.9736H5.07422C3.49219 17.9736 2.26172 16.7432 2.26172 15.1611V8.62207L1.38281 9.36035C1.03125 9.6416 0.503906 9.60645 0.1875 9.25488C-0.09375 8.90332 -0.0585938 8.37598 0.292969 8.05957L9.57422 0.18457ZM10.1367 1.94238L3.94922 7.18066V15.1611C3.94922 15.7939 4.44141 16.2861 5.07422 16.2861H6.76172V10.9424C6.76172 10.1689 7.35938 9.53613 8.16797 9.53613H12.1055C12.8789 9.53613 13.5117 10.1689 13.5117 10.9424V16.2861H15.1992C15.7969 16.2861 16.3242 15.7939 16.3242 15.1611V7.18066L10.1367 1.94238ZM8.44922 16.2861H11.8242V11.2236H8.44922V16.2861Z\" fill=\"currentColor\"></path>"
    },
    "Icon": {
      viewBox: "0 0 17 17",
      body: "<path d=\"M8.02738 1.5022C5.6802 1.5022 3.55208 2.75403 2.36284 4.75697C1.20489 6.7912 1.20489 9.26357 2.36284 11.2665C3.55208 13.3007 5.6802 14.5213 8.02738 14.5213C10.3433 14.5213 12.4714 13.3007 13.6606 11.2665C14.8186 9.26357 14.8186 6.7912 13.6606 4.75697C12.4714 2.75403 10.3433 1.5022 8.02738 1.5022ZM8.02738 16.0235C5.14817 16.0235 2.51932 14.5213 1.07971 12.0176C-0.359902 9.54523 -0.359902 6.50954 1.07971 4.00587C2.51932 1.5335 5.14817 0 8.02738 0C10.8753 0 13.5042 1.5335 14.9438 4.00587C16.3834 6.50954 16.3834 9.54523 14.9438 12.0176C13.5042 14.5213 10.8753 16.0235 8.02738 16.0235ZM6.77555 10.5154H7.52665V8.51247H6.77555C6.33741 8.51247 6.02445 8.19951 6.02445 7.76137C6.02445 7.35452 6.33741 7.01027 6.77555 7.01027H8.27775C8.6846 7.01027 9.02885 7.35452 9.02885 7.76137V10.5154H9.27922C9.68606 10.5154 10.0303 10.8597 10.0303 11.2665C10.0303 11.7046 9.68606 12.0176 9.27922 12.0176H6.77555C6.33741 12.0176 6.02445 11.7046 6.02445 11.2665C6.02445 10.8597 6.33741 10.5154 6.77555 10.5154ZM8.02738 6.0088C7.46406 6.0088 7.02592 5.57066 7.02592 5.00733C7.02592 4.47531 7.46406 4.00587 8.02738 4.00587C8.55941 4.00587 9.02885 4.47531 9.02885 5.00733C9.02885 5.57066 8.55941 6.0088 8.02738 6.0088Z\" fill=\"#00415D\"></path>"
    },
    "Icon": {
      viewBox: "0 0 20 20",
      body: "<circle cx=\"10\" cy=\"10\" r=\"10\" fill=\"#950B24\" fill-opacity=\"0.1\"></circle> <circle cx=\"9.99989\" cy=\"10\" r=\"8.13953\" fill=\"#950B24\" fill-opacity=\"0.2\"></circle> <circle cx=\"9.99993\" cy=\"10.0001\" r=\"4.88372\" fill=\"#950B24\"></circle>"
    },
    "Image": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M16.75 3.8125H3.25C2.93359 3.8125 2.6875 4.09375 2.6875 4.375V15.6602L2.82812 15.4492L5.64062 11.5117C5.81641 11.2656 6.0625 11.125 6.34375 11.125C6.58984 11.125 6.87109 11.2656 7.01172 11.4766L8.10156 12.9883L11.0195 9.22656C11.1602 9.01562 11.4062 8.875 11.6875 8.875C11.9336 8.875 12.1797 9.01562 12.3555 9.22656L17.1367 15.4141L17.3125 15.625V4.375C17.3125 4.09375 17.0312 3.8125 16.75 3.8125ZM3.25 2.125H16.75C17.9805 2.125 19 3.14453 19 4.375V15.625C19 16.8906 17.9805 17.875 16.75 17.875H3.25C1.98438 17.875 1 16.8906 1 15.625V4.375C1 3.14453 1.98438 2.125 3.25 2.125ZM6.0625 8.875C5.42969 8.875 4.90234 8.55859 4.58594 8.03125C4.26953 7.53906 4.26953 6.87109 4.58594 6.34375C4.90234 5.85156 5.42969 5.5 6.0625 5.5C6.66016 5.5 7.1875 5.85156 7.50391 6.34375C7.82031 6.87109 7.82031 7.53906 7.50391 8.03125C7.1875 8.55859 6.66016 8.875 6.0625 8.875Z\" fill=\"currentColor\"></path>"
    },
    "Info": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0176 2.6875C7.38086 2.6875 4.99023 4.09375 3.6543 6.34375C2.35352 8.62891 2.35352 11.4062 3.6543 13.6562C4.99023 15.9414 7.38086 17.3125 10.0176 17.3125C12.6191 17.3125 15.0098 15.9414 16.3457 13.6562C17.6465 11.4062 17.6465 8.62891 16.3457 6.34375C15.0098 4.09375 12.6191 2.6875 10.0176 2.6875ZM10.0176 19C6.7832 19 3.83008 17.3125 2.21289 14.5C0.595703 11.7227 0.595703 8.3125 2.21289 5.5C3.83008 2.72266 6.7832 1 10.0176 1C13.2168 1 16.1699 2.72266 17.7871 5.5C19.4043 8.3125 19.4043 11.7227 17.7871 14.5C16.1699 17.3125 13.2168 19 10.0176 19ZM8.61133 12.8125H9.45508V10.5625H8.61133C8.11914 10.5625 7.76758 10.2109 7.76758 9.71875C7.76758 9.26172 8.11914 8.875 8.61133 8.875H10.2988C10.7559 8.875 11.1426 9.26172 11.1426 9.71875V12.8125H11.4238C11.8809 12.8125 12.2676 13.1992 12.2676 13.6562C12.2676 14.1484 11.8809 14.5 11.4238 14.5H8.61133C8.11914 14.5 7.76758 14.1484 7.76758 13.6562C7.76758 13.1992 8.11914 12.8125 8.61133 12.8125ZM10.0176 7.75C9.38477 7.75 8.89258 7.25781 8.89258 6.625C8.89258 6.02734 9.38477 5.5 10.0176 5.5C10.6152 5.5 11.1426 6.02734 11.1426 6.625C11.1426 7.25781 10.6152 7.75 10.0176 7.75Z\" fill=\"currentColor\"></path>"
    },
    "Information": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M13.0342 4.87775C10.1002 4.87775 7.4401 6.44254 5.95355 8.94621C4.50611 11.489 4.50611 14.5795 5.95355 17.0831C7.4401 19.6259 10.1002 21.1516 13.0342 21.1516C15.9291 21.1516 18.5892 19.6259 20.0758 17.0831C21.5232 14.5795 21.5232 11.489 20.0758 8.94621C18.5892 6.44254 15.9291 4.87775 13.0342 4.87775ZM13.0342 23.0293C9.43521 23.0293 6.14914 21.1516 4.34963 18.022C2.55012 14.9315 2.55012 11.1369 4.34963 8.00734C6.14914 4.91687 9.43521 3 13.0342 3C16.5941 3 19.8802 4.91687 21.6797 8.00734C23.4792 11.1369 23.4792 14.9315 21.6797 18.022C19.8802 21.1516 16.5941 23.0293 13.0342 23.0293ZM11.4694 16.1443H12.4083V13.6406H11.4694C10.9218 13.6406 10.5306 13.2494 10.5306 12.7017C10.5306 12.1932 10.9218 11.7628 11.4694 11.7628H13.3472C13.8557 11.7628 14.2861 12.1932 14.2861 12.7017V16.1443H14.599C15.1076 16.1443 15.5379 16.5746 15.5379 17.0831C15.5379 17.6308 15.1076 18.022 14.599 18.022H11.4694C10.9218 18.022 10.5306 17.6308 10.5306 17.0831C10.5306 16.5746 10.9218 16.1443 11.4694 16.1443ZM13.0342 10.511C12.3301 10.511 11.7824 9.96333 11.7824 9.25917C11.7824 8.59413 12.3301 8.00734 13.0342 8.00734C13.6993 8.00734 14.2861 8.59413 14.2861 9.25917C14.2861 9.96333 13.6993 10.511 13.0342 10.511Z\" fill=\"#00415D\"></path>"
    },
    "Instagram": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0156 6.39062C11.9844 6.39062 13.6094 8.01562 13.6094 9.98438C13.6094 11.9844 11.9844 13.5781 10.0156 13.5781C8.01562 13.5781 6.42188 11.9844 6.42188 9.98438C6.42188 8.01562 8.01562 6.39062 10.0156 6.39062ZM10.0156 12.3281C11.2969 12.3281 12.3281 11.2969 12.3281 9.98438C12.3281 8.70312 11.2969 7.67188 10.0156 7.67188C8.70312 7.67188 7.67188 8.70312 7.67188 9.98438C7.67188 11.2969 8.73438 12.3281 10.0156 12.3281ZM14.5781 6.26562C14.5781 5.79688 14.2031 5.42188 13.7344 5.42188C13.2656 5.42188 12.8906 5.79688 12.8906 6.26562C12.8906 6.73438 13.2656 7.10938 13.7344 7.10938C14.2031 7.10938 14.5781 6.73438 14.5781 6.26562ZM16.9531 7.10938C17.0156 8.26562 17.0156 11.7344 16.9531 12.8906C16.8906 14.0156 16.6406 14.9844 15.8281 15.8281C15.0156 16.6406 14.0156 16.8906 12.8906 16.9531C11.7344 17.0156 8.26562 17.0156 7.10938 16.9531C5.98438 16.8906 5.01562 16.6406 4.17188 15.8281C3.35938 14.9844 3.10938 14.0156 3.04688 12.8906C2.98438 11.7344 2.98438 8.26562 3.04688 7.10938C3.10938 5.98438 3.35938 4.98438 4.17188 4.17188C5.01562 3.35938 5.98438 3.10938 7.10938 3.04688C8.26562 2.98438 11.7344 2.98438 12.8906 3.04688C14.0156 3.10938 15.0156 3.35938 15.8281 4.17188C16.6406 4.98438 16.8906 5.98438 16.9531 7.10938ZM15.4531 14.1094C15.8281 13.2031 15.7344 11.0156 15.7344 9.98438C15.7344 8.98438 15.8281 6.79688 15.4531 5.85938C15.2031 5.26562 14.7344 4.76562 14.1406 4.54688C13.2031 4.17188 11.0156 4.26562 10.0156 4.26562C8.98438 4.26562 6.79688 4.17188 5.89062 4.54688C5.26562 4.79688 4.79688 5.26562 4.54688 5.85938C4.17188 6.79688 4.26562 8.98438 4.26562 9.98438C4.26562 11.0156 4.17188 13.2031 4.54688 14.1094C4.79688 14.7344 5.26562 15.2031 5.89062 15.4531C6.79688 15.8281 8.98438 15.7344 10.0156 15.7344C11.0156 15.7344 13.2031 15.8281 14.1406 15.4531C14.7344 15.2031 15.2344 14.7344 15.4531 14.1094Z\" fill=\"currentColor\"></path>"
    },
    "Iteration": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M8.5761 2.21289C8.68157 2.66992 8.43548 3.12695 7.97845 3.26758C7.48626 3.4082 7.02923 3.61914 6.5722 3.86523C6.60735 4.04101 6.64251 4.18164 6.64251 4.35742C6.64251 5.62304 5.62298 6.60742 4.39251 6.60742C4.21673 6.60742 4.04095 6.60742 3.86516 6.57226C3.61907 6.99414 3.40813 7.48633 3.26751 7.97851C3.12688 8.43554 2.66985 8.68164 2.21282 8.54101C1.75579 8.43554 1.5097 7.94336 1.65032 7.52148C1.86126 6.81836 2.14251 6.18554 2.49407 5.58789C2.24798 5.23633 2.14251 4.81445 2.14251 4.35742C2.14251 3.12695 3.12688 2.10742 4.39251 2.10742C4.81438 2.10742 5.23626 2.24805 5.58782 2.49414C6.18548 2.14258 6.81829 1.86133 7.52141 1.65039C7.94329 1.50976 8.43548 1.75586 8.5761 2.21289ZM11.4589 2.21289C11.5644 1.75586 12.0566 1.50976 12.4784 1.65039C13.1816 1.82617 13.8144 2.10742 14.412 2.45898C14.7636 2.24805 15.1855 2.10742 15.6425 2.10742C16.873 2.10742 17.8925 3.12695 17.8925 4.35742C17.8925 4.81445 17.7519 5.23633 17.5058 5.58789C17.8574 6.18554 18.1386 6.81836 18.3495 7.52148C18.4902 7.94336 18.2441 8.43554 17.787 8.54101C17.33 8.68164 16.873 8.43554 16.7324 7.97851C16.5917 7.48633 16.3808 6.99414 16.1347 6.57226C15.9589 6.60742 15.8183 6.60742 15.6425 6.60742C14.3769 6.60742 13.3925 5.62304 13.3925 4.35742C13.3925 4.18164 13.3925 4.04101 13.4277 3.86523C13.0058 3.61914 12.5136 3.4082 12.0214 3.26758C11.5644 3.12695 11.3183 2.66992 11.4589 2.21289ZM2.21282 11.4238C2.66985 11.3184 3.12688 11.5645 3.26751 12.0215C3.40813 12.5137 3.61907 12.9707 3.86516 13.4277C4.04095 13.3926 4.21673 13.3574 4.39251 13.3574C5.62298 13.3574 6.64251 14.377 6.64251 15.6074C6.64251 15.7832 6.60735 15.959 6.5722 16.1348C7.02923 16.3809 7.48626 16.5918 7.97845 16.7324C8.43548 16.873 8.68157 17.3301 8.5761 17.7871C8.43548 18.2441 7.94329 18.4902 7.52141 18.3496C6.81829 18.1387 6.18548 17.8574 5.58782 17.5059C5.23626 17.752 4.81438 17.8574 4.39251 17.8574C3.12688 17.8574 2.14251 16.873 2.14251 15.6074C2.14251 15.1855 2.24798 14.7637 2.49407 14.4121C2.14251 13.8145 1.86126 13.1816 1.65032 12.4785C1.5097 12.0566 1.75579 11.5645 2.21282 11.4238ZM17.787 11.4238C18.2441 11.5645 18.4902 12.0566 18.3495 12.4785C18.1386 13.1816 17.8574 13.8145 17.5058 14.4121C17.7519 14.7637 17.8925 15.1855 17.8925 15.6074C17.8925 16.873 16.873 17.8574 15.6425 17.8574C15.1855 17.8574 14.7636 17.752 14.412 17.5059C13.8144 17.8574 13.1816 18.1387 12.4784 18.3496C12.0566 18.4902 11.5644 18.2441 11.4589 17.7871C11.3183 17.3301 11.5644 16.873 12.0214 16.7324C12.5136 16.5918 13.0058 16.3809 13.4277 16.1348C13.3925 15.959 13.3925 15.7832 13.3925 15.6074C13.3925 14.377 14.3769 13.3574 15.6425 13.3574C15.8183 13.3574 15.9589 13.3926 16.1347 13.4277C16.3808 12.9707 16.5917 12.5137 16.7324 12.0215C16.873 11.5645 17.33 11.3184 17.787 11.4238ZM4.95501 4.35742C4.95501 4.07617 4.67376 3.79492 4.39251 3.79492C4.0761 3.79492 3.83001 4.07617 3.83001 4.35742C3.83001 4.67383 4.0761 4.91992 4.39251 4.91992C4.67376 4.91992 4.95501 4.67383 4.95501 4.35742ZM4.39251 16.1699C4.67376 16.1699 4.95501 15.9238 4.95501 15.6074C4.95501 15.3262 4.67376 15.0449 4.39251 15.0449C4.0761 15.0449 3.83001 15.3262 3.83001 15.6074C3.83001 15.9238 4.0761 16.1699 4.39251 16.1699ZM16.205 4.35742C16.205 4.07617 15.9238 3.79492 15.6425 3.79492C15.3261 3.79492 15.08 4.07617 15.08 4.35742C15.08 4.67383 15.3261 4.91992 15.6425 4.91992C15.9238 4.91992 16.205 4.67383 16.205 4.35742ZM15.6425 16.1699C15.9238 16.1699 16.205 15.9238 16.205 15.6074C16.205 15.3262 15.9238 15.0449 15.6425 15.0449C15.3261 15.0449 15.08 15.3262 15.08 15.6074C15.08 15.9238 15.3261 16.1699 15.6425 16.1699ZM7.76751 10.0176C7.76751 10.8965 8.2597 11.6699 8.99798 12.0215C9.41985 12.2324 9.59563 12.7598 9.3847 13.1816C9.17376 13.5684 8.64641 13.7441 8.22454 13.5332C6.95891 12.8652 6.08001 11.5645 6.08001 10.0176C6.08001 8.99804 6.46673 8.08398 7.09954 7.38086L6.71282 6.99414C6.46673 6.74804 6.64251 6.36133 6.95891 6.36133H9.10345C9.31438 6.36133 9.45501 6.53711 9.45501 6.71289V8.85742C9.45501 9.17383 9.06829 9.34961 8.8222 9.10351L8.29485 8.57617C7.97845 8.96289 7.76751 9.45508 7.76751 10.0176ZM11.037 7.97851C10.6503 7.76758 10.4745 7.24023 10.6855 6.81836C10.8964 6.43164 11.4238 6.25586 11.8105 6.46679C13.1113 7.09961 13.955 8.43554 13.955 9.98242C13.955 11.002 13.5683 11.916 12.9706 12.6191L13.3574 13.0059C13.5683 13.252 13.3925 13.6387 13.0761 13.6387H10.9667C10.7558 13.6387 10.58 13.4629 10.58 13.252V11.1426C10.58 10.8262 10.9667 10.6504 11.2128 10.8613L11.7402 11.4238C12.0917 11.0371 12.2675 10.5098 12.2675 9.98242C12.2675 9.10351 11.7753 8.33008 11.037 7.97851Z\" fill=\"currentColor\"></path>"
    },
    "Language": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.6523 15.5195C11.25 14.3242 11.6719 12.6719 11.7773 10.8438H6.22266C6.32812 12.6367 6.75 14.3242 7.34766 15.5195C8.08594 17.0664 8.78906 17.3125 9 17.3125C9.21094 17.3125 9.91406 17.0664 10.6523 15.5195ZM11.7773 9.15625C11.6719 7.36328 11.25 5.71094 10.6523 4.48047C9.91406 2.93359 9.21094 2.6875 9 2.6875C8.78906 2.6875 8.08594 2.93359 7.34766 4.48047C6.75 5.67578 6.32812 7.36328 6.22266 9.15625H11.7773ZM13.4648 10.8438C13.3594 13.0938 12.7969 15.2031 11.9531 16.6797C14.2734 15.6602 15.9609 13.4805 16.2773 10.8438H13.4648ZM16.2773 9.15625C15.9609 6.51953 14.2734 4.33984 11.9531 3.32031C12.7969 4.79688 13.3594 6.90625 13.4648 9.15625H16.2773ZM4.53516 9.15625C4.64062 6.90625 5.20312 4.79688 6.04688 3.32031C3.72656 4.33984 2.03906 6.51953 1.72266 9.15625H4.53516ZM1.72266 10.8438C2.03906 13.4805 3.72656 15.6602 6.04688 16.6797C5.20312 15.2031 4.64062 13.0938 4.53516 10.8438H1.72266ZM9 19C4.04297 19 0 14.957 0 10C0 5.04297 4.04297 1 9 1C13.957 1 18 5.04297 18 10C18 14.957 13.957 19 9 19Z\" fill=\"currentColor\"></path>"
    },
    "LaptopMobile": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M4.5 2.6875C4.18359 2.6875 3.9375 2.96875 3.9375 3.25V12.25H12.375V14.5H1.6875C0.738281 14.5 0 13.7617 0 12.8125C0 12.5312 0.246094 12.25 0.5625 12.25H2.25V3.25C2.25 2.01953 3.23438 1 4.5 1H15.75C16.9805 1 18 2.01953 18 3.25V4.375H16.3125V3.25C16.3125 2.96875 16.0312 2.6875 15.75 2.6875H4.5ZM13.5 17.3125V7.1875C13.5 6.27344 14.2383 5.5 15.1875 5.5H20.8125C21.7266 5.5 22.5 6.27344 22.5 7.1875V17.3125C22.5 18.2617 21.7266 19 20.8125 19H15.1875C14.2383 19 13.5 18.2617 13.5 17.3125ZM20.8125 17.3125V7.1875H15.1875V17.3125H20.8125Z\" fill=\"currentColor\"></path>"
    },
    "LeTemps": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M3.03052 6.84799H3.64885L3.69385 6.67049C3.98385 5.61799 5.11302 3.47799 5.79635 3.38215C6.39385 3.29882 7.46718 3.29632 7.58802 3.29632H8.44635V15.8755C8.44635 16.3305 8.29552 16.5838 7.94302 16.7147C7.73052 16.7963 6.59635 16.9063 6.10635 16.933L5.88052 16.9447V17.563H13.9513V16.9447L13.723 16.933C13.3222 16.9105 12.1039 16.7613 11.898 16.6772C11.543 16.523 11.3855 16.2613 11.3855 15.8355V3.29632H12.0789C12.7355 3.29632 13.6538 3.32882 14.0522 3.38215C14.7655 3.47965 15.843 5.60549 16.1347 6.67049L16.1855 6.84799H16.7988V2.55966H3.03052V6.84799Z\" fill=\"currentColor\"></path>"
    },
    "Link": {
      viewBox: "0 0 22 20",
      body: "<path d=\"M19.793 10.4043L15.8203 14.377C13.8164 16.3457 10.6172 16.3457 8.64844 14.377C6.78516 12.4785 6.67969 9.49026 8.40234 7.48636L8.57812 7.27542C8.89453 6.92386 9.42188 6.8887 9.77344 7.20511C10.125 7.52151 10.1602 8.04886 9.84375 8.40042L9.70312 8.5762C8.50781 9.91214 8.57812 11.916 9.84375 13.1817C11.1445 14.4824 13.2891 14.4824 14.625 13.1817L18.5977 9.20901C19.8984 7.87307 19.8984 5.7637 18.5977 4.42776C17.332 3.19729 15.3281 3.12698 13.9922 4.28714L13.7812 4.46292C13.4297 4.77932 12.9023 4.74417 12.5859 4.39261C12.2695 4.04104 12.3047 3.5137 12.6562 3.19729L12.8672 3.02151C14.8711 1.2637 17.8945 1.36917 19.793 3.23245C21.7617 5.2012 21.7617 8.40042 19.793 10.4043ZM1.47656 9.59573L5.48438 5.62307C7.45312 3.65432 10.6523 3.65432 12.6211 5.62307C14.5195 7.48636 14.625 10.5098 12.8672 12.5137L12.6562 12.7246C12.375 13.0762 11.8125 13.1465 11.4609 12.8301C11.1094 12.5137 11.0742 11.9864 11.3906 11.6348L11.6016 11.4239C12.7617 10.0879 12.6914 8.08401 11.4258 6.81839C10.125 5.48245 7.98047 5.48245 6.67969 6.81839L2.67188 10.791C1.37109 12.0918 1.37109 14.2364 2.67188 15.5723C3.9375 16.8028 5.94141 16.8731 7.27734 15.7129L7.48828 15.5371C7.83984 15.2207 8.36719 15.2559 8.68359 15.6074C9 15.959 8.96484 16.4864 8.61328 16.8028L8.40234 16.9785C6.39844 18.7364 3.375 18.6309 1.47656 16.7676C-0.492188 14.7989 -0.492188 11.5645 1.47656 9.59573Z\" fill=\"currentColor\"></path>"
    },
    "Linkedin": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.125 16.9922H3.21875V7.64844H6.125V16.9922ZM4.65625 6.39844C3.75 6.39844 3 5.61719 3 4.67969C3 4.08594 3.3125 3.52344 3.8125 3.24219C4.34375 2.92969 5 2.92969 5.5 3.24219C6.03125 3.52344 6.34375 4.08594 6.34375 4.67969C6.34375 5.61719 5.59375 6.39844 4.65625 6.39844ZM14.0938 16.9922V12.4609C14.0938 11.3672 14.0625 9.99219 12.5625 9.99219C11.0625 9.99219 10.8438 11.1484 10.8438 12.3672V16.9922H7.9375V7.64844H10.7188V8.92969H10.75C11.1562 8.21094 12.0938 7.42969 13.5 7.42969C16.4375 7.42969 17 9.36719 17 11.8672V16.9922H14.0938Z\" fill=\"currentColor\"></path>"
    },
    "Live": {
      viewBox: "0 0 20 20",
      body: "<circle cx=\"10\" cy=\"10\" r=\"10\" fill=\"#950B24\" fill-opacity=\"0.1\"></circle> <circle cx=\"9.99989\" cy=\"10\" r=\"8.13953\" fill=\"#950B24\" fill-opacity=\"0.2\"></circle> <circle cx=\"9.99993\" cy=\"10.0001\" r=\"4.88372\" fill=\"#950B24\"></circle>"
    },
    "Lock": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M7.1875 5.5V7.75H12.8125V5.5C12.8125 3.95312 11.5469 2.6875 10 2.6875C8.41797 2.6875 7.1875 3.95312 7.1875 5.5ZM5.5 7.75V5.5C5.5 3.03906 7.50391 1 10 1C12.4609 1 14.5 3.03906 14.5 5.5V7.75H15.625C16.8555 7.75 17.875 8.76953 17.875 10V16.75C17.875 18.0156 16.8555 19 15.625 19H4.375C3.10938 19 2.125 18.0156 2.125 16.75V10C2.125 8.76953 3.10938 7.75 4.375 7.75H5.5ZM3.8125 10V16.75C3.8125 17.0664 4.05859 17.3125 4.375 17.3125H15.625C15.9062 17.3125 16.1875 17.0664 16.1875 16.75V10C16.1875 9.71875 15.9062 9.4375 15.625 9.4375H4.375C4.05859 9.4375 3.8125 9.71875 3.8125 10Z\" fill=\"currentColor\"></path>"
    },
    "LogoLT": {
      viewBox: "0 0 224 33",
      body: "<path d=\"M27.982 22.8951L27.3765 32.3529H0V32.0257C0.795214 31.9814 2.79597 31.7924 3.44593 31.5169C4.56347 31.0968 4.89214 30.2661 4.89214 29.2422V3.93619C4.89214 2.91758 4.61436 2.12591 3.44593 1.61713C2.60724 1.24558 0.839746 1.06401 0 1.01439V0.69455H15.8756V1.01439C15.0359 1.06401 13.3638 1.10835 12.5241 1.38491C11.362 1.75541 11.0789 2.68535 11.0789 3.70397V27.6662C11.0789 31.3744 11.9187 31.7882 16.3369 31.7882C19.1784 31.7882 21.7401 31.6943 22.7633 30.6757C24.2084 29.1926 26.8156 24.7001 27.6045 22.8898L27.982 22.8951Z\" fill=\"#930025\"></path> <path d=\"M28.4824 32.3529V32.0257C29.5544 31.9814 31.3229 31.7492 31.9729 31.5169C33.0904 31.1454 33.418 30.36 33.418 29.3372V3.93619C33.418 2.91758 33.1339 2.0383 31.9729 1.61713C31.1331 1.28991 29.5045 1.06401 28.4824 1.01439V0.69455H54.7913V8.38644H54.3247C53.7183 6.30065 50.7399 1.71214 48.5494 1.43558C47.4318 1.29836 45.6145 1.20439 44.1746 1.20439H39.6112V15.6698H43.5183C46.1319 15.6698 46.9642 14.8338 47.5262 14.2311C48.3659 13.4457 49.2937 10.7562 49.4835 9.54859H49.9447V22.5763H49.4771C49.3319 21.1883 48.1709 18.3594 47.5198 17.6616C46.9144 16.965 46.0312 16.2229 43.512 16.2229H39.6037V27.7159C39.6037 31.3365 40.3926 31.7946 44.8691 31.7946C47.7976 31.7946 50.9159 31.8389 52.0398 30.7263C53.6684 29.0543 56.1368 24.6062 56.8365 23.0788H57.2532L56.6478 32.3477L28.4824 32.3529Z\" fill=\"#930025\"></path> <path d=\"M97.0341 8.98811H96.6174C96.0554 6.9456 93.2213 1.71107 91.2142 1.43451C90.1412 1.29729 88.7893 1.24555 87.6283 1.24555H85.5766V29.1039C85.5766 30.1225 85.9488 30.9575 87.0218 31.423C87.5774 31.6552 89.9577 31.9814 90.7911 32.0257V32.3529H74.1701V32.0257C75.0099 31.9814 77.3393 31.7492 77.9383 31.5169C79.0559 31.0968 79.3846 30.2165 79.3846 29.1979V1.24555H77.3828C76.3098 1.24555 74.82 1.2899 73.7969 1.43451C71.7961 1.71107 68.9047 6.9456 68.3491 8.98811H67.9324V0.693512H97.032V8.98811\" fill=\"#930025\"></path> <path d=\"M97.9936 32.3529V32.0257C99.0667 31.9814 100.834 31.7492 101.49 31.5169C102.608 31.1454 102.929 30.36 102.929 29.3372V3.93619C102.929 2.91758 102.651 2.0383 101.484 1.61713C100.644 1.28991 99.0158 1.06401 97.9873 1.01439V0.69455H124.297V8.38644H123.83C123.225 6.30065 120.245 1.71214 118.054 1.43558C116.938 1.29836 115.119 1.20439 113.681 1.20439H109.116V15.6698H113.024C115.638 15.6698 116.47 14.8338 117.033 14.2311C117.872 13.4457 118.8 10.7562 118.99 9.54859H119.456V22.5763H118.99C118.852 21.1883 117.689 18.3594 117.04 17.6616C116.433 16.965 115.549 16.2229 113.031 16.2229H109.122V27.7159C109.122 31.3365 109.911 31.7946 114.38 31.7946C117.317 31.7946 120.434 31.8389 121.552 30.7263C123.18 29.0543 125.648 24.6062 126.35 23.0788H126.767L126.16 32.3477L97.9936 32.3529Z\" fill=\"#930025\"></path> <path d=\"M169.223 32.3529H152.836V32.0257C153.623 31.9814 156.047 31.7924 156.698 31.4726C157.771 30.9206 158.187 30.1722 158.187 29.1103V3.28912L146.454 31.8442H145.615C145.148 30.4054 143.986 27.0678 143.24 25.4031L133.837 3.98579V24.9819C133.837 28.5508 134.352 30.2165 135.375 31.0968C136.164 31.7439 139.24 31.9761 140.078 32.0204V32.3477H127.322V32.0204C128.111 31.9254 130.484 31.9254 131.6 31.1401C132.676 30.3548 133.091 28.5445 133.091 25.02V6.02199C133.091 4.12409 132.624 2.82258 131.696 2.08158C130.579 1.20229 128.811 1.06399 127.556 1.01332V0.693512H138.868L149.069 23.4989L156.838 4.63286C157.538 2.96718 157.818 1.20229 157.862 0.693512H169.179V1.01332C168.34 1.06294 166.617 1.29621 165.785 1.57277C164.623 1.94327 164.34 2.82364 164.34 3.84754V29.1103C164.34 30.1289 164.713 30.8762 165.785 31.385C166.296 31.6615 168.34 31.9877 169.231 32.0321L169.223 32.3529Z\" fill=\"#930025\"></path> <path d=\"M185.672 18.1198H182.737V29.1979C182.737 30.2165 183.065 31.0968 184.182 31.5169C184.737 31.7502 186.555 31.9814 187.723 32.0257V32.3529H171.658V32.0257C172.499 31.9814 174.5 31.7492 175.106 31.5169C176.223 31.0968 176.545 30.2661 176.545 29.2422V3.93619C176.545 2.91758 176.267 2.0383 175.106 1.61713C174.083 1.24558 172.403 1.06401 171.563 1.01439V0.69455H187.723C194.288 0.69455 198.523 3.33347 198.523 8.38644C198.523 14.971 192.193 18.1198 185.672 18.1198ZM185.161 1.29623H182.738V17.4716H184.366C190.325 17.4716 191.581 12.6013 191.581 9.49689C191.588 5.46254 190.149 1.29623 185.161 1.29623Z\" fill=\"#930025\"></path> <path d=\"M212.733 33C208.03 33 204.912 31.5169 203.373 30.4983L201.833 32.7731H201.365L201.087 21.5556H201.504C203.781 27.4889 207.14 32.4025 212.537 32.4025C216.963 32.4025 218.825 29.2992 218.825 25.9605C218.825 23.1822 216.963 21.0901 213.845 19.9396C211.472 19.0096 209.61 18.4079 207.514 17.5276C203.744 15.9052 201.928 12.9834 201.928 8.94904C201.928 3.99107 206.022 0 212.077 0C215.751 0 218.824 1.15689 220.408 2.31906L221.853 0.232225H222.321L222.509 10.9852H222.093C220.326 5.56176 217.53 0.603771 212.177 0.603771C209.24 0.603771 206.774 2.82784 206.774 6.1138C206.774 8.89837 208.306 10.7023 211.52 12.1411C213.617 13.1154 215.894 13.7181 217.713 14.5045C221.532 16.2197 224 18.3055 224 23.2139C224.001 28.8706 219.299 33 212.733 33Z\" fill=\"#930025\"></path>"
    },
    "Logout": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M13.375 6.16797V8.03125C13.375 8.52344 12.9883 8.875 12.5312 8.875H8.3125V11.125H12.5312C12.9883 11.125 13.375 11.5117 13.375 11.9688V13.8672L17.2422 10L13.375 6.16797ZM19 10C19 10.4219 18.8242 10.8086 18.543 11.0898L14.4648 15.168C14.1484 15.4844 13.7266 15.625 13.3047 15.625C12.3906 15.625 11.6875 14.9219 11.6875 14.0078V12.8125H8.3125C7.36328 12.8125 6.625 12.0742 6.625 11.125V8.875C6.625 7.96094 7.36328 7.1875 8.3125 7.1875H11.6875V6.02734C11.6875 5.11328 12.3906 4.375 13.3047 4.375C13.7266 4.375 14.1484 4.55078 14.4648 4.86719L18.543 8.94531C18.8242 9.22656 19 9.61328 19 10ZM6.90625 3.8125H4.09375C3.28516 3.8125 2.6875 4.44531 2.6875 5.21875V14.7812C2.6875 15.5898 3.28516 16.1875 4.09375 16.1875H6.90625C7.36328 16.1875 7.75 16.5742 7.75 17.0312C7.75 17.5234 7.36328 17.875 6.90625 17.875H4.09375C2.37109 17.875 1 16.5039 1 14.7812V5.21875C1 3.53125 2.37109 2.125 4.09375 2.125H6.90625C7.36328 2.125 7.75 2.51172 7.75 2.96875C7.75 3.46094 7.36328 3.8125 6.90625 3.8125Z\" fill=\"currentColor\"></path>"
    },
    "Media": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M20.25 2.6875H9C8.68359 2.6875 8.4375 2.96875 8.4375 3.25V10C8.4375 10.3164 8.64844 10.5625 8.96484 10.5625L11.3906 7.25781C11.5664 7.04688 11.8125 6.90625 12.0938 6.90625C12.3398 6.90625 12.5859 7.04688 12.7617 7.25781L13.3594 8.06641L15.3281 5.04297C15.4688 4.79688 15.75 4.65625 16.0312 4.65625C16.3125 4.65625 16.5586 4.79688 16.7344 5.04297L17.7891 6.69531L14.2734 7.85547C13.4648 8.13672 12.9375 8.875 12.9375 9.75391V12.25H9C7.73438 12.25 6.75 11.2656 6.75 10V3.25C6.75 2.01953 7.73438 1 9 1H20.25C21.4805 1 22.5 2.01953 22.5 3.25V5.71094C22.043 5.5 21.5156 5.46484 21.0234 5.64062L20.8125 5.71094V3.25C20.8125 2.96875 20.5312 2.6875 20.25 2.6875ZM2.25 16.75C0.984375 16.75 0 15.7656 0 14.5V7.1875C0 5.95703 0.984375 4.9375 2.25 4.9375H5.625V15.0625H11.4609C11.3906 15.1328 11.2852 15.168 11.2148 15.2383C10.7227 15.5898 10.3359 16.1172 10.1953 16.75H2.25ZM10.6875 3.8125C11.2852 3.8125 11.8125 4.33984 11.8125 4.9375C11.8125 5.57031 11.2852 6.0625 10.6875 6.0625C10.0547 6.0625 9.5625 5.57031 9.5625 4.9375C9.5625 4.33984 10.0547 3.8125 10.6875 3.8125ZM3.9375 8.3125V6.625H2.25C1.93359 6.625 1.6875 6.90625 1.6875 7.1875V8.3125H3.9375ZM3.9375 13.375H1.6875V14.5C1.6875 14.8164 1.93359 15.0625 2.25 15.0625H3.9375V13.375ZM3.9375 11.6875V10H1.6875V11.6875H3.9375ZM22.1484 6.80078C22.3594 6.94141 22.5 7.22266 22.5 7.46875V14.7812C22.5 14.8516 22.4648 14.8867 22.4648 14.9219C22.4648 14.9922 22.5 15.0273 22.5 15.0625C22.5 16.0117 21.4805 16.75 20.25 16.75C18.9844 16.75 18 16.0117 18 15.0625C18 14.1484 18.9844 13.375 20.25 13.375C20.4258 13.375 20.6016 13.4102 20.8125 13.4453V10.3516L15.75 12.0391V17.3125C15.75 18.2617 14.7305 19 13.5 19C12.2344 19 11.25 18.2617 11.25 17.3125C11.25 16.3984 12.2344 15.625 13.5 15.625C13.6758 15.625 13.8516 15.6602 14.0625 15.6953V9.71875C14.0625 9.36719 14.2734 9.05078 14.625 8.94531L21.375 6.69531C21.6211 6.58984 21.9023 6.625 22.1484 6.80078Z\" fill=\"currentColor\"></path>"
    },
    "Menu": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2.125 4.375C2.125 3.91797 2.47656 3.53125 2.96875 3.53125H17.0312C17.4883 3.53125 17.875 3.91797 17.875 4.375C17.875 4.86719 17.4883 5.21875 17.0312 5.21875H2.96875C2.47656 5.21875 2.125 4.86719 2.125 4.375ZM2.125 10C2.125 9.54297 2.47656 9.15625 2.96875 9.15625H17.0312C17.4883 9.15625 17.875 9.54297 17.875 10C17.875 10.4922 17.4883 10.8438 17.0312 10.8438H2.96875C2.47656 10.8438 2.125 10.4922 2.125 10ZM17.875 15.625C17.875 16.1172 17.4883 16.4688 17.0312 16.4688H2.96875C2.47656 16.4688 2.125 16.1172 2.125 15.625C2.125 15.168 2.47656 14.7812 2.96875 14.7812H17.0312C17.4883 14.7812 17.875 15.168 17.875 15.625Z\" fill=\"currentColor\"></path>"
    },
    "MenuApp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2 5.39863C2 4.97962 2.32232 4.62507 2.77357 4.62507H6.46949C6.8885 4.62507 7.24305 4.97962 7.24305 5.39863C7.24305 5.84988 6.8885 6.1722 6.46949 6.1722H2.77357C2.32232 6.1722 2 5.84988 2 5.39863ZM2 10.5557C2 10.1367 2.32232 9.78217 2.77357 9.78217H6.46949C6.8885 9.78217 7.24305 10.1367 7.24305 10.5557C7.24305 11.007 6.8885 11.3293 6.46949 11.3293H2.77357C2.32232 11.3293 2 11.007 2 10.5557ZM17.7865 15.7128C17.7865 16.1641 17.4319 16.4864 17.0129 16.4864H2.77357C2.32232 16.4864 2 16.1641 2 15.7128C2 15.2938 2.32232 14.9393 2.77357 14.9393H17.0129C17.4319 14.9393 17.7865 15.2938 17.7865 15.7128Z\" fill=\"currentColor\"></path> <path d=\"M12.0298 4.00163C14.1629 4.00173 15.9213 5.75681 15.9214 7.88737C15.9214 8.75046 15.6348 9.54438 15.1646 10.195L17.4663 12.4753L17.4731 12.4821L17.5435 12.5768C17.6858 12.81 17.6674 13.1169 17.4673 13.3171C17.2294 13.5546 16.856 13.5655 16.6255 13.3171V13.318L14.3228 11.0358C13.6698 11.5048 12.8755 11.7731 12.0298 11.7731C9.87861 11.7731 8.13818 10.036 8.13818 7.88737C8.13831 5.75727 9.87817 4.00163 12.0298 4.00163ZM13.3784 5.56023C12.5336 5.07189 11.5051 5.0737 10.6802 5.5612L10.6792 5.56218C9.83397 6.05175 9.3287 6.92735 9.32861 7.88737C9.32861 8.80494 9.773 9.63246 10.5249 10.1354L10.6792 10.2311L10.6802 10.2321C11.5057 10.72 12.5352 10.7206 13.3804 10.2311C14.209 9.74074 14.731 8.86383 14.731 7.88737C14.7309 6.92887 14.2083 6.05167 13.3784 5.5612V5.56023Z\" fill=\"currentColor\" stroke=\"#131312\" stroke-width=\"0.330054\"></path>"
    },
    "Messages": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M1.6875 3.52301V9.71051C1.6875 10.2027 2.03906 10.5543 2.53125 10.5543H4.21875C4.67578 10.5543 5.0625 10.941 5.0625 11.398V12.1011L7.10156 10.6949C7.24219 10.6246 7.41797 10.5543 7.59375 10.5543H12.0938C12.5508 10.5543 12.9375 10.2027 12.9375 9.71051V3.52301C12.9375 3.06598 12.5508 2.67926 12.0938 2.67926H2.53125C2.03906 2.67926 1.6875 3.06598 1.6875 3.52301ZM2.53125 0.99176H12.0938C13.4648 0.99176 14.625 2.15192 14.625 3.52301V9.71051C14.625 11.1168 13.4648 12.2418 12.0938 12.2418H7.83984L4.67578 14.3511C4.42969 14.5269 4.07812 14.5621 3.79688 14.4214C3.51562 14.2457 3.375 13.9644 3.375 13.648V12.2418H2.53125C1.125 12.2418 0 11.1168 0 9.71051V3.52301C0 2.15192 1.125 0.99176 2.53125 0.99176ZM9 14.2105V13.3668H10.6875V14.2105C10.6875 14.7027 11.0391 15.0543 11.5312 15.0543H14.9062C15.0469 15.0543 15.2227 15.1246 15.3633 15.1949L17.4375 16.6011V15.898C17.4375 15.441 17.7891 15.0543 18.2812 15.0543H19.9688C20.4258 15.0543 20.8125 14.7027 20.8125 14.2105V8.02301C20.8125 7.56598 20.4258 7.17926 19.9688 7.17926H15.75V5.49176H19.9688C21.3398 5.49176 22.5 6.65192 22.5 8.02301V14.2105C22.5 15.6168 21.3398 16.7418 19.9688 16.7418H19.125V18.148C19.125 18.4644 18.9492 18.7457 18.668 18.9214C18.3867 19.0621 18.0703 19.0269 17.7891 18.8511L14.625 16.7418H11.5312C10.125 16.7418 9 15.6168 9 14.2105Z\" fill=\"currentColor\"></path>"
    },
    "Mic": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M11.6875 4.375C11.6875 3.46094 10.9141 2.6875 10 2.6875C9.05078 2.6875 8.3125 3.46094 8.3125 4.375V10C8.3125 10.9492 9.05078 11.6875 10 11.6875C10.9141 11.6875 11.6875 10.9492 11.6875 10V4.375ZM6.625 4.375C6.625 2.51172 8.13672 1 10 1C11.8633 1 13.375 2.51172 13.375 4.375V10C13.375 11.8633 11.8633 13.375 10 13.375C8.13672 13.375 6.625 11.8633 6.625 10V4.375ZM5.5 8.59375V10C5.5 12.4961 7.50391 14.5 10 14.5C12.4609 14.5 14.5 12.4961 14.5 10V8.59375C14.5 8.13672 14.8516 7.75 15.3438 7.75C15.8008 7.75 16.1875 8.13672 16.1875 8.59375V10C16.1875 13.1641 13.832 15.7305 10.8438 16.1523V17.3125H12.5312C12.9883 17.3125 13.375 17.6992 13.375 18.1562C13.375 18.6484 12.9883 19 12.5312 19H7.46875C6.97656 19 6.625 18.6484 6.625 18.1562C6.625 17.6992 6.97656 17.3125 7.46875 17.3125H9.15625V16.1523C6.13281 15.7305 3.8125 13.1641 3.8125 10V8.59375C3.8125 8.13672 4.16406 7.75 4.65625 7.75C5.11328 7.75 5.5 8.13672 5.5 8.59375Z\" fill=\"currentColor\"></path>"
    },
    "Mobile": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.0625 2.6875C5.74609 2.6875 5.5 2.96875 5.5 3.25V16.75C5.5 17.0664 5.74609 17.3125 6.0625 17.3125H13.9375C14.2188 17.3125 14.5 17.0664 14.5 16.75V3.25C14.5 2.96875 14.2188 2.6875 13.9375 2.6875H6.0625ZM3.8125 3.25C3.8125 2.01953 4.79688 1 6.0625 1H13.9375C15.168 1 16.1875 2.01953 16.1875 3.25V16.75C16.1875 18.0156 15.168 19 13.9375 19H6.0625C4.79688 19 3.8125 18.0156 3.8125 16.75V3.25ZM8.875 15.0625H11.125C11.4062 15.0625 11.6875 15.3438 11.6875 15.625C11.6875 15.9414 11.4062 16.1875 11.125 16.1875H8.875C8.55859 16.1875 8.3125 15.9414 8.3125 15.625C8.3125 15.3438 8.55859 15.0625 8.875 15.0625Z\" fill=\"currentColor\"></path>"
    },
    "More": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M17.3257 9.98682C17.3257 10.6196 16.9741 11.147 16.4819 11.4634C15.9546 11.7798 15.2866 11.7798 14.7944 11.4634C14.2671 11.147 13.9507 10.6196 13.9507 9.98682C13.9507 9.38916 14.2671 8.86182 14.7944 8.54541C15.2866 8.229 15.9546 8.229 16.4819 8.54541C16.9741 8.86182 17.3257 9.38916 17.3257 9.98682ZM11.7007 9.98682C11.7007 10.6196 11.3491 11.147 10.8569 11.4634C10.3296 11.7798 9.66162 11.7798 9.16943 11.4634C8.64209 11.147 8.32568 10.6196 8.32568 9.98682C8.32568 9.38916 8.64209 8.86182 9.16943 8.54541C9.66162 8.229 10.3296 8.229 10.8569 8.54541C11.3491 8.86182 11.7007 9.38916 11.7007 9.98682ZM4.38818 11.6743C3.75537 11.6743 3.22803 11.3579 2.91162 10.8306C2.59521 10.3384 2.59521 9.67041 2.91162 9.14307C3.22803 8.65088 3.75537 8.29932 4.38818 8.29932C4.98584 8.29932 5.51318 8.65088 5.82959 9.14307C6.146 9.67041 6.146 10.3384 5.82959 10.8306C5.51318 11.3579 4.98584 11.6743 4.38818 11.6743Z\" fill=\"currentColor\"></path>"
    },
    "MoreVertical": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0132 13.9331C10.6108 13.9331 11.1382 14.2847 11.4546 14.7769C11.771 15.3042 11.771 15.9722 11.4546 16.4644C11.1382 16.9917 10.6108 17.3081 10.0132 17.3081C9.38037 17.3081 8.85303 16.9917 8.53662 16.4644C8.22021 15.9722 8.22021 15.3042 8.53662 14.7769C8.85303 14.2847 9.38037 13.9331 10.0132 13.9331ZM10.0132 8.30811C10.6108 8.30811 11.1382 8.65967 11.4546 9.15186C11.771 9.6792 11.771 10.3472 11.4546 10.8394C11.1382 11.3667 10.6108 11.6831 10.0132 11.6831C9.38037 11.6831 8.85303 11.3667 8.53662 10.8394C8.22021 10.3472 8.22021 9.6792 8.53662 9.15186C8.85303 8.65967 9.38037 8.30811 10.0132 8.30811ZM11.7007 4.37061C11.7007 5.00342 11.3491 5.53076 10.8569 5.84717C10.3296 6.16357 9.66162 6.16357 9.16943 5.84717C8.64209 5.53076 8.32568 5.00342 8.32568 4.37061C8.32568 3.77295 8.64209 3.24561 9.16943 2.9292C9.66162 2.61279 10.3296 2.61279 10.8569 2.9292C11.3491 3.24561 11.7007 3.77295 11.7007 4.37061Z\" fill=\"currentColor\"></path>"
    },
    "Mute": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M1.35942 1.19336L6.94926 5.55273L10.5 2.42383C10.8516 2.10742 11.3086 2.03711 11.7305 2.21289C12.1172 2.38867 12.3985 2.81055 12.3985 3.23242V9.80664L14.4375 11.4238C14.4727 11.3887 14.543 11.3535 14.5782 11.3184C14.9649 11.002 15.211 10.5098 15.211 9.98242C15.211 9.45508 14.9649 8.99805 14.5782 8.68164C14.2266 8.40039 14.1563 7.87305 14.4375 7.48633C14.754 7.13477 15.2813 7.09961 15.6329 7.38086C16.4063 8.01367 16.8985 8.92773 16.8985 9.98242C16.8985 10.9668 16.4766 11.8809 15.8086 12.4785L17.1446 13.5332C18.0235 12.6191 18.586 11.3887 18.586 9.98242C18.586 8.40039 17.8477 6.99414 16.6875 6.08008C16.336 5.76367 16.2657 5.23633 16.5821 4.88477C16.8633 4.5332 17.3907 4.46289 17.7774 4.74414C19.2891 6.00977 20.2735 7.87305 20.2735 9.98242C20.2735 11.7754 19.5704 13.3574 18.4805 14.5879L22.1719 17.5059C22.5586 17.7871 22.629 18.3145 22.3125 18.666C22.0313 19.0527 21.504 19.123 21.1524 18.8066L0.339888 2.49414C-0.0468311 2.21289 -0.117144 1.68555 0.199263 1.33398C0.480513 0.947266 1.00786 0.876953 1.35942 1.19336ZM12.3985 14.1309V16.7324C12.3985 17.1895 12.1172 17.6113 11.7305 17.7871C11.3086 17.9629 10.8516 17.8926 10.5 17.5762L5.75395 13.3574H3.39848C2.13286 13.3574 1.14848 12.373 1.14848 11.1074V8.85742C1.14848 7.80273 1.88676 6.88867 2.90629 6.67773L12.3985 14.1309Z\" fill=\"currentColor\"></path>"
    },
    "Newsletter": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M12.0244 0.898438C13.7417 0.898753 15.1785 2.19177 15.1787 3.7373V11.25H15.75C16.5717 11.25 17.25 11.9283 17.25 12.75V17.75C17.25 18.5937 16.5691 19.25 15.75 19.25H8.25C7.4088 19.25 6.75 18.5912 6.75 17.75V15.3984H3.25391C1.51204 15.3982 0.100007 14.1272 0.0996094 12.5596V3.7373C0.0998628 2.1985 1.49686 0.898667 3.25391 0.898438H12.0244ZM13.4473 16.8691C12.5946 17.5686 11.3861 17.5715 10.5498 16.8672L8.1875 14.9365V17.75C8.1875 17.7715 8.19572 17.7856 8.20508 17.7949C8.21444 17.8043 8.22854 17.8125 8.25 17.8125H15.75C15.7567 17.8125 15.7747 17.8085 15.792 17.792C15.8078 17.7768 15.8125 17.7613 15.8125 17.75V14.9365L13.4473 16.8691ZM8.25 12.6875C8.23868 12.6875 8.22317 12.6922 8.20801 12.708C8.19149 12.7253 8.1875 12.7433 8.1875 12.75V13.0811L11.4541 15.7588C11.7725 16.0166 12.2079 16.0166 12.5264 15.7588L15.8125 13.0801V12.75C15.8125 12.7525 15.8133 12.7494 15.8096 12.7412C15.8056 12.7327 15.7982 12.722 15.7881 12.7119C15.778 12.7018 15.7673 12.6944 15.7588 12.6904C15.7506 12.6867 15.7475 12.6875 15.75 12.6875H8.25ZM3.25391 2.39844C2.43233 2.39867 1.76588 3.01336 1.76562 3.7373V12.5596C1.76602 13.2988 2.43251 13.8982 3.25391 13.8984H6.75V12.75C6.75 12.6035 6.77221 12.4617 6.81152 12.3271H4.28516C3.83432 12.3269 3.51207 12.0366 3.51172 11.6309C3.51179 11.2538 3.83412 10.9339 4.28516 10.9336H10.9922L11.1455 10.9482C11.3465 10.9864 11.5194 11.0994 11.6318 11.25H13.5117V3.7373C13.5115 3.02019 12.8212 2.39876 12.0244 2.39844H3.25391ZM11.1455 8.62695C11.4941 8.69311 11.7653 8.97869 11.7656 9.30859C11.7655 9.71462 11.4111 10.0057 10.9922 10.0059H4.28516C3.83416 10.0056 3.51185 9.71454 3.51172 9.30859C3.51203 8.93176 3.83429 8.61258 4.28516 8.6123H10.9922L11.1455 8.62695ZM7.38086 3.96973C7.79977 3.96988 8.15511 4.28899 8.15527 4.66602V6.9873C8.15513 7.39333 7.79979 7.68345 7.38086 7.68359H4.28516C3.83416 7.68334 3.51185 7.39325 3.51172 6.9873V4.66602C3.51187 4.28906 3.83418 3.97 4.28516 3.96973H7.38086ZM11.1455 6.30566C11.4941 6.37185 11.7654 6.65736 11.7656 6.9873C11.7655 7.34271 11.4942 7.60987 11.1455 7.6709L10.9922 7.68359H9.96094L9.79785 7.6709C9.43371 7.60993 9.18664 7.34274 9.18652 6.9873C9.18675 6.61025 9.50971 6.29102 9.96094 6.29102H10.9922L11.1455 6.30566ZM11.1455 3.9668C11.4941 4.03299 11.7655 4.31844 11.7656 4.64844C11.7655 5.00385 11.4942 5.27101 11.1455 5.33203L10.9922 5.34473H9.96094C9.50964 5.34473 9.18665 5.05456 9.18652 4.64844C9.18668 4.27133 9.50966 3.95215 9.96094 3.95215H10.9922L11.1455 3.9668Z\"></path>"
    },
    "Offer": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M9.12109 2.58203L10 4.02344L10.8438 2.58203C11.4062 1.59766 12.4258 1 13.5508 1H13.6562C15.3438 1 16.75 2.40625 16.75 4.09375C16.75 4.62109 16.6094 5.07812 16.3984 5.5H17.3125C18.2266 5.5 19 6.27344 19 7.1875V9.4375C19 10.1758 18.5078 10.8086 17.875 11.0547V16.75C17.875 18.0156 16.8555 19 15.625 19H4.375C3.10938 19 2.125 18.0156 2.125 16.75V11.0547C1.45703 10.8086 1 10.1758 1 9.4375V7.1875C1 6.27344 1.73828 5.5 2.6875 5.5H3.56641C3.35547 5.07812 3.25 4.62109 3.25 4.09375C3.25 2.40625 4.62109 1 6.34375 1H6.41406C7.53906 1 8.55859 1.59766 9.12109 2.58203ZM17.3125 7.1875H11.125V9.4375H17.3125V7.1875ZM8.875 7.1875H2.6875V9.4375H8.875V7.1875ZM8.875 11.125H3.8125V16.75C3.8125 17.0664 4.05859 17.3125 4.375 17.3125H8.875V11.125ZM11.125 17.3125H15.625C15.9062 17.3125 16.1875 17.0664 16.1875 16.75V11.125H11.125V17.3125ZM13.6562 5.5C14.4297 5.5 15.0625 4.90234 15.0625 4.09375C15.0625 3.32031 14.4297 2.6875 13.6562 2.6875H13.5508C13.0234 2.6875 12.5664 2.96875 12.2852 3.42578L11.0547 5.5H13.6562ZM8.91016 5.5L7.67969 3.42578C7.43359 2.96875 6.94141 2.6875 6.41406 2.6875H6.34375C5.53516 2.6875 4.9375 3.32031 4.9375 4.09375C4.9375 4.90234 5.53516 5.5 6.34375 5.5H8.91016Z\" fill=\"currentColor\"></path>"
    },
    "Page": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M5.5 17.3125H14.5C14.7812 17.3125 15.0625 17.0664 15.0625 16.75V6.625H12.25C11.6172 6.625 11.125 6.13281 11.125 5.5V2.6875H5.5C5.18359 2.6875 4.9375 2.96875 4.9375 3.25V16.75C4.9375 17.0664 5.18359 17.3125 5.5 17.3125ZM5.5 1H11.3008C11.8984 1 12.4609 1.24609 12.8828 1.66797L16.082 4.86719C16.5039 5.28906 16.75 5.85156 16.75 6.44922V16.75C16.75 18.0156 15.7305 19 14.5 19H5.5C4.23438 19 3.25 18.0156 3.25 16.75V3.25C3.25 2.01953 4.23438 1 5.5 1ZM7.46875 10H12.5312C12.9883 10 13.375 10.3867 13.375 10.8438C13.375 11.3359 12.9883 11.6875 12.5312 11.6875H7.46875C6.97656 11.6875 6.625 11.3359 6.625 10.8438C6.625 10.3867 6.97656 10 7.46875 10ZM7.46875 13.375H12.5312C12.9883 13.375 13.375 13.7617 13.375 14.2188C13.375 14.7109 12.9883 15.0625 12.5312 15.0625H7.46875C6.97656 15.0625 6.625 14.7109 6.625 14.2188C6.625 13.7617 6.97656 13.375 7.46875 13.375Z\" fill=\"currentColor\"></path>"
    },
    "Pause": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.0625 3.25H7.1875C8.10156 3.25 8.875 4.02344 8.875 4.9375V15.0625C8.875 16.0117 8.10156 16.75 7.1875 16.75H6.0625C5.11328 16.75 4.375 16.0117 4.375 15.0625V4.9375C4.375 4.02344 5.11328 3.25 6.0625 3.25ZM12.8125 3.25H13.9375C14.8516 3.25 15.625 4.02344 15.625 4.9375V15.0625C15.625 16.0117 14.8516 16.75 13.9375 16.75H12.8125C11.8633 16.75 11.125 16.0117 11.125 15.0625V4.9375C11.125 4.02344 11.8633 3.25 12.8125 3.25Z\" fill=\"currentColor\"></path>"
    },
    "Personalize": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.3877 4.11609V4.08093L3.85645 6.89343C3.71582 7.06921 3.50488 7.17468 3.25879 7.17468C3.04785 7.20984 2.80176 7.10437 2.66113 6.92859L1.25488 5.52234C0.90332 5.20593 0.90332 4.67859 1.25488 4.32702C1.57129 4.01062 2.09863 4.01062 2.4502 4.32702L3.22363 5.13562L5.15723 2.95593C5.47363 2.63952 6.00098 2.60437 6.35254 2.92077C6.66895 3.23718 6.7041 3.76452 6.3877 4.11609ZM6.3877 9.74109V9.70593L3.85645 12.5184C3.71582 12.6942 3.50488 12.7997 3.25879 12.7997C3.04785 12.8348 2.80176 12.7294 2.66113 12.5536L1.25488 11.1473C0.90332 10.8309 0.90332 10.3036 1.25488 9.95202C1.57129 9.63562 2.09863 9.63562 2.4502 9.95202L3.22363 10.7606L5.15723 8.58093C5.47363 8.26452 6.00098 8.22937 6.35254 8.54577C6.66895 8.86218 6.7041 9.38952 6.3877 9.74109ZM8.60254 5.76843C8.11035 5.76843 7.75879 5.41687 7.75879 4.92468C7.75879 4.46765 8.11035 4.08093 8.60254 4.08093H18.165C18.6221 4.08093 19.0088 4.46765 19.0088 4.92468C19.0088 5.41687 18.6221 5.76843 18.165 5.76843H8.60254ZM7.75879 10.5497C7.75879 10.0926 8.11035 9.70593 8.60254 9.70593H18.165C18.6221 9.70593 19.0088 10.0926 19.0088 10.5497C19.0088 11.0419 18.6221 11.3934 18.165 11.3934H8.60254C8.11035 11.3934 7.75879 11.0419 7.75879 10.5497ZM6.63379 16.1747C6.63379 15.7176 6.98535 15.3309 7.47754 15.3309H18.165C18.6221 15.3309 19.0088 15.7176 19.0088 16.1747C19.0088 16.6669 18.6221 17.0184 18.165 17.0184H7.47754C6.98535 17.0184 6.63379 16.6669 6.63379 16.1747ZM4.38379 16.1747C4.38379 16.8075 3.85645 17.2997 3.25879 17.2997C2.62598 17.2997 2.13379 16.8075 2.13379 16.1747C2.13379 15.577 2.62598 15.0497 3.25879 15.0497C3.85645 15.0497 4.38379 15.577 4.38379 16.1747Z\" fill=\"currentColor\"></path>"
    },
    "Pin": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.625 6.0625C6.625 7.29297 7.25781 8.38281 8.3125 9.01562C9.33203 9.61328 10.6328 9.61328 11.6875 9.01562C12.707 8.38281 13.375 7.29297 13.375 6.0625C13.375 4.86719 12.707 3.77734 11.6875 3.14453C10.6328 2.54688 9.33203 2.54688 8.3125 3.14453C7.25781 3.77734 6.625 4.86719 6.625 6.0625ZM10.8438 11.0547V18.1562C10.8438 18.6484 10.457 19 10 19C9.50781 19 9.15625 18.6484 9.15625 18.1562V11.0547C6.73047 10.668 4.9375 8.59375 4.9375 6.0625C4.9375 3.28516 7.1875 1 10 1C12.7773 1 15.0625 3.28516 15.0625 6.0625C15.0625 8.59375 13.2344 10.668 10.8438 11.0547Z\" fill=\"currentColor\"></path>"
    },
    "Play": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M5.81641 2.36194L15.9414 8.54944C16.4336 8.86584 16.75 9.42834 16.75 9.99084C16.75 10.5885 16.4336 11.151 15.9414 11.4323L5.81641 17.6198C5.28906 17.9362 4.62109 17.9713 4.09375 17.6549C3.56641 17.3737 3.25 16.8112 3.25 16.1783V3.80334C3.25 3.20569 3.56641 2.64319 4.09375 2.36194C4.62109 2.04553 5.28906 2.04553 5.81641 2.36194Z\" fill=\"currentColor\"></path>"
    },
    "Playlist": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2.125 3.25C2.125 2.79297 2.47656 2.40625 2.96875 2.40625H17.0312C17.4883 2.40625 17.875 2.79297 17.875 3.25C17.875 3.74219 17.4883 4.09375 17.0312 4.09375H2.96875C2.47656 4.09375 2.125 3.74219 2.125 3.25ZM8.875 7.75C8.875 7.29297 9.22656 6.90625 9.71875 6.90625H17.0312C17.4883 6.90625 17.875 7.29297 17.875 7.75C17.875 8.24219 17.4883 8.59375 17.0312 8.59375H9.71875C9.22656 8.59375 8.875 8.24219 8.875 7.75ZM9.71875 11.4062H17.0312C17.4883 11.4062 17.875 11.793 17.875 12.25C17.875 12.7422 17.4883 13.0938 17.0312 13.0938H9.71875C9.22656 13.0938 8.875 12.7422 8.875 12.25C8.875 11.793 9.22656 11.4062 9.71875 11.4062ZM2.125 16.75C2.125 16.293 2.47656 15.9062 2.96875 15.9062H17.0312C17.4883 15.9062 17.875 16.293 17.875 16.75C17.875 17.2422 17.4883 17.5938 17.0312 17.5938H2.96875C2.47656 17.5938 2.125 17.2422 2.125 16.75ZM6.37891 10.457L3.03906 13.1992C2.65234 13.4805 2.125 13.2344 2.125 12.7773V7.25781C2.125 6.80078 2.65234 6.51953 3.03906 6.83594L6.37891 9.57812C6.625 9.82422 6.625 10.2109 6.37891 10.457Z\" fill=\"currentColor\"></path>"
    },
    "Podcast": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M13.3398 14.0605C15.0273 12.9707 16.1875 11.0723 16.1875 8.85742C16.1875 5.44727 13.4102 2.66992 10 2.66992C6.55469 2.66992 3.8125 5.44727 3.8125 8.85742C3.8125 11.0723 4.9375 12.9707 6.625 14.0605C6.66016 14.6934 6.76562 15.3965 6.87109 16.0996L6.90625 16.1348C4.09375 14.9043 2.125 12.127 2.125 8.85742C2.125 4.5332 5.64062 0.982422 10 0.982422C14.3242 0.982422 17.875 4.5332 17.875 8.85742C17.875 12.127 15.9062 14.9043 13.0938 16.1348V16.0645C13.1992 15.3965 13.3047 14.6934 13.3398 14.0605ZM13.2695 12.7246C13.1992 12.5488 13.1289 12.3379 13.0234 12.1621C12.8125 11.8105 12.5312 11.5645 12.25 11.3887C12.918 10.7559 13.375 9.87695 13.375 8.85742C13.375 6.99414 11.8633 5.48242 10 5.48242C8.13672 5.48242 6.625 6.99414 6.625 8.85742C6.625 9.87695 7.04688 10.7559 7.71484 11.3887C7.43359 11.5645 7.15234 11.8105 6.94141 12.1621C6.83594 12.3379 6.76562 12.5488 6.69531 12.7246C5.60547 11.8105 4.9375 10.4043 4.9375 8.85742C4.9375 6.08008 7.1875 3.79492 10 3.79492C12.7773 3.79492 15.0625 6.08008 15.0625 8.85742C15.0625 10.4043 14.3594 11.8105 13.2695 12.7246ZM10 11.9512C11.125 11.9512 12.25 12.2676 12.25 13.498C12.25 14.6582 11.793 17.1543 11.5117 18.1738C11.3359 18.8418 10.6328 19.0176 10 19.0176C9.33203 19.0176 8.62891 18.8418 8.45312 18.1738C8.17188 17.1895 7.75 14.6582 7.75 13.498C7.75 12.2676 8.83984 11.9863 10 11.9863V11.9512ZM10 6.88867C10.7031 6.88867 11.3359 7.27539 11.6875 7.87305C12.0391 8.50586 12.0391 9.24414 11.6875 9.8418C11.3359 10.4746 10.7031 10.8262 10 10.8262C9.26172 10.8262 8.62891 10.4746 8.27734 9.8418C7.92578 9.24414 7.92578 8.50586 8.27734 7.87305C8.62891 7.27539 9.26172 6.88867 10 6.88867Z\" fill=\"currentColor\"></path>"
    },
    "Reduce": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M18.2046 2.98633L13.4233 7.73242H16.4819C16.939 7.73242 17.3257 8.11914 17.3257 8.57617C17.3257 9.06836 16.939 9.41992 16.4819 9.41992H11.4194C10.9272 9.41992 10.5757 9.06836 10.5757 8.57617V3.51367C10.5757 3.05664 10.9272 2.66992 11.4194 2.66992C11.8765 2.66992 12.2632 3.05664 12.2632 3.51367V6.57227L17.0093 1.82617C17.3257 1.47461 17.853 1.47461 18.2046 1.82617C18.521 2.14258 18.521 2.66992 18.2046 2.98633ZM1.82178 16.9785L6.56787 12.2324H3.54443C3.05225 12.2324 2.70068 11.8809 2.70068 11.3887C2.70068 10.9316 3.05225 10.5449 3.54443 10.5449H8.57178C9.06396 10.5449 9.41553 10.9316 9.41553 11.3887V16.4512C9.41553 16.9434 9.06396 17.2949 8.57178 17.2949C8.11475 17.2949 7.72803 16.9434 7.72803 16.4512V13.4277L2.98193 18.1738C2.66553 18.5254 2.13818 18.5254 1.82178 18.1738C1.47021 17.8574 1.47021 17.3301 1.82178 16.9785Z\" fill=\"currentColor\"></path>"
    },
    "Reload": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M17.3125 8.875H12.25C11.7578 8.875 11.4062 8.52344 11.4062 8.03125C11.4062 7.57422 11.7578 7.1875 12.25 7.1875H15.4141L14.4648 6.0625C13.3047 4.69141 11.6172 3.8125 9.71875 3.8125C6.27344 3.8125 3.53125 6.58984 3.53125 10C3.53125 13.4453 6.27344 16.1875 9.71875 16.1875C11.0898 16.1875 12.3906 15.7305 13.4102 14.957C13.7969 14.6758 14.3242 14.7461 14.6055 15.1328C14.8867 15.5195 14.8164 16.0469 14.4297 16.3281C13.1289 17.3125 11.4766 17.875 9.71875 17.875C5.35938 17.875 1.84375 14.3594 1.84375 10C1.84375 5.67578 5.35938 2.125 9.71875 2.125C12.1445 2.125 14.3242 3.25 15.7656 4.97266L16.4688 5.81641V2.96875C16.4688 2.51172 16.8203 2.125 17.3125 2.125C17.7695 2.125 18.1562 2.51172 18.1562 2.96875V8.03125C18.1562 8.52344 17.7695 8.875 17.3125 8.875Z\" fill=\"currentColor\"></path>"
    },
    "Remove": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M17.3125 10C17.3125 10.4922 16.9258 10.8438 16.4688 10.8438H3.53125C3.03906 10.8438 2.6875 10.4922 2.6875 10C2.6875 9.54297 3.03906 9.15625 3.53125 9.15625H16.4688C16.9258 9.15625 17.3125 9.54297 17.3125 10Z\" fill=\"currentColor\"></path>"
    },
    "RemovePlaylist": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M10.6875 4.07812C10.6875 3.62109 11.0391 3.23438 11.5312 3.23438L17.0938 3.23438C17.5508 3.23438 17.9375 3.62109 17.9375 4.07812C17.9375 4.57031 17.5508 4.92188 17.0938 4.92188H11.5312C11.0391 4.92188 10.6875 4.57031 10.6875 4.07812ZM10.9375 8.57812C10.9375 8.12109 11.2891 7.73438 11.7812 7.73438H17.0938C17.5508 7.73438 17.9375 8.12109 17.9375 8.57812C17.9375 9.07031 17.5508 9.42188 17.0938 9.42188H11.7812C11.2891 9.42188 10.9375 9.07031 10.9375 8.57812ZM3.03125 12.2344H17.0938C17.5508 12.2344 17.9375 12.6211 17.9375 13.0781C17.9375 13.5703 17.5508 13.9219 17.0938 13.9219H3.03125C2.53906 13.9219 2.1875 13.5703 2.1875 13.0781C2.1875 12.6211 2.53906 12.2344 3.03125 12.2344ZM2.1875 17.5781C2.1875 17.1211 2.53906 16.7344 3.03125 16.7344H17.0938C17.5508 16.7344 17.9375 17.1211 17.9375 17.5781C17.9375 18.0703 17.5508 18.4219 17.0938 18.4219H3.03125C2.53906 18.4219 2.1875 18.0703 2.1875 17.5781Z\" fill=\"currentColor\"></path> <path d=\"M8.125 6.25C8.125 6.60156 7.83203 6.875 7.5 6.875H0.625C0.273438 6.875 0 6.60156 0 6.25C0 5.91797 0.273438 5.625 0.625 5.625H7.5C7.83203 5.625 8.125 5.91797 8.125 6.25Z\" fill=\"currentColor\"></path>"
    },
    "Save": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M3.25 2.67926C3.25 1.7652 3.98828 0.99176 4.9375 0.99176V2.67926V16.5308L9.50781 13.2613C9.78906 13.0504 10.1758 13.0504 10.4922 13.2613L15.0625 16.5308V2.67926H4.9375V0.99176H15.0625C15.9766 0.99176 16.75 1.7652 16.75 2.67926V18.148C16.75 18.4644 16.5742 18.7808 16.293 18.9214C16.0117 19.0621 15.6602 19.0269 15.4141 18.8511L10 14.9839L4.55078 18.8511C4.30469 19.0269 3.98828 19.0621 3.70703 18.9214C3.42578 18.7808 3.25 18.4644 3.25 18.148V2.67926Z\" fill=\"currentColor\"></path>"
    },
    "Saved": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M3.25 2.6875C3.25 1.77344 3.98828 1 4.9375 1H15.0625C15.9766 1 16.75 1.77344 16.75 2.6875V18.1562C16.75 18.6484 16.3633 19 15.8711 19C15.6953 19 15.5195 18.9648 15.3789 18.8594L10 15.0625L4.58594 18.8594C4.44531 18.9648 4.26953 19 4.09375 19C3.60156 19 3.25 18.6484 3.25 18.1562V2.6875Z\" fill=\"currentColor\"></path>"
    },
    "Search": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M13.9419 8.30371C13.9419 6.2998 12.8521 4.47168 11.1294 3.45215C9.37158 2.43262 7.22705 2.43262 5.50439 3.45215C3.74658 4.47168 2.69189 6.2998 2.69189 8.30371C2.69189 10.3428 3.74658 12.1709 5.50439 13.1904C7.22705 14.21 9.37158 14.21 11.1294 13.1904C12.8521 12.1709 13.9419 10.3428 13.9419 8.30371ZM12.8521 14.0693C11.5864 15.0537 10.0044 15.6162 8.31689 15.6162C4.27393 15.6162 1.00439 12.3467 1.00439 8.30371C1.00439 4.2959 4.27393 0.991211 8.31689 0.991211C12.3247 0.991211 15.6294 4.2959 15.6294 8.30371C15.6294 10.0264 15.0317 11.6084 14.0474 12.874L18.7583 17.5498C19.0747 17.9014 19.0747 18.4287 18.7583 18.7451C18.4067 19.0967 17.8794 19.0967 17.563 18.7451L12.8521 14.0693Z\" fill=\"currentColor\"></path>"
    },
    "Search": {
      viewBox: "0 0 18 19",
      body: "<path d=\"M12.9375 7.3125C12.9375 5.30859 11.8477 3.48047 10.125 2.46094C8.36719 1.44141 6.22266 1.44141 4.5 2.46094C2.74219 3.48047 1.6875 5.30859 1.6875 7.3125C1.6875 9.35156 2.74219 11.1797 4.5 12.1992C6.22266 13.2188 8.36719 13.2188 10.125 12.1992C11.8477 11.1797 12.9375 9.35156 12.9375 7.3125ZM11.8477 13.0781C10.582 14.0625 9 14.625 7.3125 14.625C3.26953 14.625 0 11.3555 0 7.3125C0 3.30469 3.26953 0 7.3125 0C11.3203 0 14.625 3.30469 14.625 7.3125C14.625 9.03516 14.0273 10.6172 13.043 11.8828L17.7539 16.5586C18.0703 16.9102 18.0703 17.4375 17.7539 17.7539C17.4023 18.1055 16.875 18.1055 16.5586 17.7539L11.8477 13.0781Z\" fill=\"currentColor\"></path>"
    },
    "Settings": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M10.0044 1C10.6021 1 11.1646 1.07031 11.7271 1.17578C12.0083 1.24609 12.5005 1.38672 12.7817 1.87891C12.8521 2.01953 12.8872 2.16016 12.9224 2.30078L13.2739 3.67188C13.3091 3.84766 13.6606 4.05859 13.8716 3.98828L15.2075 3.60156C15.3481 3.56641 15.4888 3.53125 15.6294 3.53125C16.1919 3.53125 16.5786 3.88281 16.7544 4.09375C17.5278 4.97266 18.1255 5.99219 18.5122 7.11719C18.6177 7.39844 18.7231 7.89062 18.4067 8.34766C18.3364 8.48828 18.231 8.59375 18.1255 8.69922L17.1411 9.68359C16.9653 9.82422 16.9653 10.2109 17.1411 10.3516L18.1255 11.3359C18.231 11.4414 18.3364 11.5469 18.4067 11.6875C18.688 12.1445 18.5825 12.6367 18.5122 12.918C18.1255 14.043 17.5278 15.0625 16.7544 15.9414C16.5786 16.1523 16.1919 16.5039 15.6294 16.5039C15.4888 16.5039 15.3481 16.4688 15.2075 16.4336L13.8716 16.0117C13.6606 15.9766 13.3091 16.1523 13.2739 16.3633L12.9224 17.7344C12.8872 17.875 12.8521 18.0156 12.7817 18.1562C12.5005 18.6484 12.0083 18.7891 11.7271 18.8594C11.1646 18.9648 10.6021 19 10.0044 19C9.40674 19 8.80908 18.9648 8.24658 18.8594C7.96533 18.7891 7.47314 18.6484 7.19189 18.1562C7.12158 18.0156 7.08643 17.875 7.05127 17.7344L6.69971 16.3633C6.66455 16.1523 6.31299 15.9766 6.13721 16.0117L4.80127 16.4336C4.66064 16.4688 4.48486 16.4688 4.34424 16.5039C3.78174 16.5039 3.39502 16.1523 3.21924 15.9414C2.4458 15.0625 1.84814 14.043 1.46143 12.918C1.39111 12.6367 1.28564 12.1445 1.56689 11.6523C1.63721 11.5469 1.74268 11.4062 1.84814 11.3008L2.86768 10.3516C3.0083 10.2109 3.0083 9.82422 2.86768 9.68359L1.84814 8.69922C1.74268 8.59375 1.63721 8.48828 1.56689 8.34766C1.28564 7.89062 1.39111 7.39844 1.46143 7.11719C1.84814 5.99219 2.4458 4.97266 3.21924 4.09375C3.39502 3.88281 3.78174 3.53125 4.34424 3.53125C4.48486 3.53125 4.66064 3.56641 4.80127 3.60156L6.13721 3.98828C6.31299 4.05859 6.66455 3.84766 6.69971 3.67188L7.05127 2.30078C7.08643 2.16016 7.12158 2.01953 7.19189 1.87891C7.47314 1.38672 7.96533 1.24609 8.24658 1.17578C8.80908 1.07031 9.40674 1 10.0044 1ZM8.66846 2.82812L8.35205 4.05859C8.0708 5.18359 6.77002 5.95703 5.64502 5.64062L4.41455 5.25391C3.85205 5.95703 3.39502 6.73047 3.07861 7.57422L4.02783 8.45312C4.87158 9.26172 4.87158 10.7734 4.02783 11.582L3.07861 12.4609C3.39502 13.3047 3.85205 14.0781 4.41455 14.7812L5.64502 14.3945C6.77002 14.0781 8.0708 14.8516 8.35205 15.9766L8.66846 17.207C9.51221 17.3828 10.4614 17.3828 11.3403 17.207L11.6216 15.9766C11.9028 14.8516 13.2036 14.0781 14.3286 14.3945L15.5591 14.7812C16.1216 14.0781 16.5786 13.3047 16.895 12.4609L15.981 11.582C15.1372 10.7734 15.1372 9.26172 15.981 8.45312L16.895 7.57422C16.5786 6.73047 16.1216 5.95703 15.5591 5.25391L14.3286 5.64062C13.2388 5.95703 11.9028 5.18359 11.6216 4.05859L11.3403 2.82812C10.4614 2.65234 9.51221 2.65234 8.66846 2.82812ZM8.31689 10C8.31689 10.6328 8.6333 11.1602 9.16064 11.4766C9.65283 11.793 10.3208 11.793 10.8481 11.4766C11.3403 11.1602 11.6919 10.6328 11.6919 10C11.6919 9.40234 11.3403 8.875 10.8481 8.55859C10.3208 8.24219 9.65283 8.24219 9.16064 8.55859C8.6333 8.875 8.31689 9.40234 8.31689 10ZM10.0044 13.375C8.77393 13.375 7.68408 12.7422 7.05127 11.6875C6.45361 10.668 6.45361 9.36719 7.05127 8.3125C7.68408 7.29297 8.77393 6.625 10.0044 6.625C11.1997 6.625 12.2896 7.29297 12.9224 8.3125C13.52 9.36719 13.52 10.668 12.9224 11.6875C12.2896 12.7422 11.1997 13.375 10.0044 13.375Z\" fill=\"currentColor\"></path>"
    },
    "Share": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M11.9688 9.43185C12.4258 9.43185 12.8125 9.81857 12.8125 10.2756V12.1389L17.0312 8.30685L12.8125 4.50998V6.3381C12.8125 6.83029 12.4258 7.18185 11.9688 7.18185H7.1875C4.69141 7.18185 2.6875 9.22092 2.6875 11.6819C2.6875 12.2444 2.72266 12.7365 2.86328 13.1584C3.46094 11.0139 5.39453 9.43185 7.75 9.43185H11.9688ZM11.125 11.1194V11.1545H7.75C5.88672 11.1545 4.375 12.6662 4.375 14.5295C4.375 15.1272 4.51562 15.5842 4.69141 15.9358C4.76172 16.0412 4.79688 16.1115 4.86719 16.217C4.97266 16.3225 5.04297 16.4279 5.14844 16.4983C5.14844 16.5334 5.18359 16.5334 5.18359 16.5686C5.35938 16.7444 5.46484 16.9553 5.46484 17.2014C5.46484 17.5881 5.18359 17.8694 4.79688 17.8694C4.69141 17.8694 4.58594 17.8694 4.51562 17.8342C4.41016 17.7639 4.26953 17.6936 4.12891 17.5881C4.02344 17.5178 3.91797 17.4475 3.8125 17.3772C3.67188 17.2717 3.53125 17.1662 3.39062 17.0608C2.33594 16.1467 1 14.424 1 11.6819C1 8.2717 3.74219 5.49435 7.1875 5.49435H11.125V3.24435C11.125 2.82248 11.3711 2.4006 11.793 2.22482C12.1797 2.04904 12.6719 2.11935 12.9883 2.43576L18.6133 7.49826C18.8594 7.7092 19 7.99045 19 8.30685C19 8.65842 18.8594 8.93967 18.6133 9.1506L12.9883 14.2131C12.6719 14.5295 12.1797 14.5998 11.793 14.424C11.3711 14.2483 11.125 13.8264 11.125 13.3694V11.1194Z\" fill=\"currentColor\"></path>"
    },
    "Share": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M11.9688 9.43185C12.4258 9.43185 12.8125 9.81856 12.8125 10.2756V12.1389L17.0312 8.30685L12.8125 4.50997V6.3381C12.8125 6.83028 12.4258 7.18185 11.9688 7.18185H7.1875C4.69141 7.18185 2.6875 9.22091 2.6875 11.6818C2.6875 12.2443 2.72266 12.7365 2.86328 13.1584C3.46094 11.0139 5.39453 9.43185 7.75 9.43185H11.9688ZM11.125 11.1193V11.1545H7.75C5.88672 11.1545 4.375 12.6662 4.375 14.5295C4.375 15.1272 4.51562 15.5842 4.69141 15.9358C4.76172 16.0412 4.79688 16.1115 4.86719 16.217C4.97266 16.3225 5.04297 16.4279 5.14844 16.4983C5.14844 16.5334 5.18359 16.5334 5.18359 16.5686C5.35938 16.7443 5.46484 16.9553 5.46484 17.2014C5.46484 17.5881 5.18359 17.8693 4.79688 17.8693C4.69141 17.8693 4.58594 17.8693 4.51562 17.8342C4.41016 17.7639 4.26953 17.6936 4.12891 17.5881C4.02344 17.5178 3.91797 17.4475 3.8125 17.3772C3.67188 17.2717 3.53125 17.1662 3.39062 17.0608C2.33594 16.1467 1 14.424 1 11.6818C1 8.27169 3.74219 5.49435 7.1875 5.49435H11.125V3.24435C11.125 2.82247 11.3711 2.4006 11.793 2.22481C12.1797 2.04903 12.6719 2.11935 12.9883 2.43575L18.6133 7.49825C18.8594 7.70919 19 7.99044 19 8.30685C19 8.65841 18.8594 8.93966 18.6133 9.1506L12.9883 14.2131C12.6719 14.5295 12.1797 14.5998 11.793 14.424C11.3711 14.2483 11.125 13.8264 11.125 13.3693V11.1193Z\" fill=\"currentColor\"></path>"
    },
    "Sponsor": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M2.14453 2.125H15.75C16.9805 2.125 18 3.14453 18 4.375V6.69531C17.4727 6.44922 16.9102 6.27344 16.3125 6.16797V4.375C16.3125 4.05859 16.0664 3.8125 15.75 3.8125H2.14453C1.89844 3.8125 1.6875 4.02344 1.6875 4.26953C1.6875 4.44531 1.75781 4.58594 1.86328 4.65625L8.15625 9.4375C8.47266 9.64844 8.82422 9.75391 9.21094 9.68359C8.92969 10.2109 8.71875 10.7734 8.57812 11.3711C8.08594 11.3008 7.55859 11.0898 7.13672 10.7734L1.6875 6.625V13.375C1.6875 13.6914 1.93359 13.9375 2.25 13.9375H8.54297C8.64844 14.5352 8.82422 15.0977 9.03516 15.625H2.25C1.01953 15.625 0 14.6055 0 13.375V4.375C0 4.33984 0 4.30469 0 4.26953C0 3.10938 0.984375 2.125 2.14453 2.125ZM20.25 12.8125C20.25 15.625 18 17.875 15.1875 17.875C12.375 17.875 10.125 15.625 10.125 12.8125C10.125 10 12.375 7.75 15.1875 7.75C18 7.75 20.25 10 20.25 12.8125ZM17.9297 15.6602C17.7188 14.9922 17.0859 14.5 16.3477 14.5H14.0273C13.2891 14.5 12.6914 14.9922 12.4453 15.6602C13.1836 16.3281 14.1328 16.75 15.1875 16.75C16.2422 16.75 17.2266 16.3281 17.9297 15.6602ZM13.5 11.6875C13.5 12.6367 14.2383 13.375 15.1875 13.375C16.1367 13.375 16.875 12.6367 16.875 11.6875C16.875 10.7383 16.1367 10 15.1875 10C14.2383 10 13.5 10.7383 13.5 11.6875Z\" fill=\"currentColor\"></path>"
    },
    "Stopwatch": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M6.48438 1.57041C6.48438 1.08932 6.92383 0.682251 7.53906 0.682251H12.4609C13.0322 0.682251 13.5156 1.08932 13.5156 1.57041C13.5156 2.0885 13.0322 2.45857 12.4609 2.45857H11.0547V4.3089C12.9443 4.49393 14.6582 5.16005 16.0205 6.19623L17.3389 5.08603C17.7344 4.75297 18.3936 4.75297 18.7891 5.08603C19.2285 5.4561 19.2285 6.0112 18.7891 6.34426L17.4268 7.49146C18.4814 8.74969 19.1406 10.304 19.1406 11.9323C19.1406 16.188 15.0098 19.6296 10 19.6296C4.94629 19.6296 0.859375 16.188 0.859375 11.9323C0.859375 8.00955 4.375 4.75297 8.94531 4.3089V2.45857H7.53906C6.92383 2.45857 6.48438 2.0885 6.48438 1.57041ZM10 17.8533C12.5049 17.8533 14.79 16.7431 16.0645 14.8928C17.3389 13.0795 17.3389 10.8221 16.0645 8.97172C14.79 7.1584 12.5049 6.0112 10 6.0112C7.45117 6.0112 5.16602 7.1584 3.8916 8.97172C2.61719 10.8221 2.61719 13.0795 3.8916 14.8928C5.16602 16.7431 7.45117 17.8533 10 17.8533ZM11.0547 8.67567V12.5244C11.0547 13.0424 10.5713 13.4125 10 13.4125C9.38477 13.4125 8.94531 13.0424 8.94531 12.5244V8.67567C8.94531 8.19459 9.38477 7.78751 10 7.78751C10.5713 7.78751 11.0547 8.19459 11.0547 8.67567Z\" fill=\"#171716\"></path>"
    },
    "Subscriber": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M9.98252 0.991821C10.3341 0.991821 10.6153 1.20276 10.756 1.48401L13.1817 6.44104L18.5606 7.24963C18.8771 7.28479 19.1231 7.49573 19.2286 7.81213C19.3341 8.12854 19.2638 8.44495 19.0177 8.69104L15.1153 12.5582L16.0294 18.0074C16.0997 18.3239 15.9591 18.6754 15.713 18.8512C15.4317 19.027 15.0802 19.0621 14.7989 18.9215L9.98252 16.3199L5.20127 18.9215C4.88486 19.0621 4.56846 19.027 4.28721 18.8512C4.04111 18.6403 3.90049 18.3239 3.9708 18.0074L4.88486 12.5582L0.98252 8.69104C0.736426 8.44495 0.666113 8.12854 0.771582 7.81213C0.877051 7.53088 1.12314 7.28479 1.43955 7.24963L6.81846 6.44104L9.24424 1.48401C9.38486 1.20276 9.66611 0.991821 9.98252 0.991821ZM9.98252 3.76917L8.15439 7.6012C8.01377 7.84729 7.80283 8.02307 7.52158 8.05823L3.37314 8.65588L6.36143 11.6442C6.57236 11.8551 6.67783 12.1364 6.60752 12.3824L5.90439 16.6012L9.5958 14.6324C9.84189 14.4918 10.1583 14.4918 10.4044 14.6324L14.0958 16.6012L13.3927 12.4176C13.3224 12.1364 13.4278 11.8551 13.6388 11.6793L16.6271 8.65588L12.4786 8.05823C12.1974 8.02307 11.9864 7.84729 11.8458 7.6012L9.98252 3.76917Z\" fill=\"currentColor\"></path>"
    },
    "Subtitle": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M2.25 3.8125C1.93359 3.8125 1.6875 4.09375 1.6875 4.375V15.625C1.6875 15.9414 1.93359 16.1875 2.25 16.1875H18C18.2812 16.1875 18.5625 15.9414 18.5625 15.625V4.375C18.5625 4.09375 18.2812 3.8125 18 3.8125H2.25ZM0 4.375C0 3.14453 0.984375 2.125 2.25 2.125H18C19.2305 2.125 20.25 3.14453 20.25 4.375V15.625C20.25 16.8906 19.2305 17.875 18 17.875H2.25C0.984375 17.875 0 16.8906 0 15.625V4.375ZM4.21875 9.4375H10.4062C10.8633 9.4375 11.25 9.82422 11.25 10.2812C11.25 10.7734 10.8633 11.125 10.4062 11.125H4.21875C3.72656 11.125 3.375 10.7734 3.375 10.2812C3.375 9.82422 3.72656 9.4375 4.21875 9.4375ZM13.2188 9.4375H16.0312C16.4883 9.4375 16.875 9.82422 16.875 10.2812C16.875 10.7734 16.4883 11.125 16.0312 11.125H13.2188C12.7266 11.125 12.375 10.7734 12.375 10.2812C12.375 9.82422 12.7266 9.4375 13.2188 9.4375ZM4.21875 12.8125H7.03125C7.48828 12.8125 7.875 13.1992 7.875 13.6562C7.875 14.1484 7.48828 14.5 7.03125 14.5H4.21875C3.72656 14.5 3.375 14.1484 3.375 13.6562C3.375 13.1992 3.72656 12.8125 4.21875 12.8125ZM9.84375 12.8125H16.0312C16.4883 12.8125 16.875 13.1992 16.875 13.6562C16.875 14.1484 16.4883 14.5 16.0312 14.5H9.84375C9.35156 14.5 9 14.1484 9 13.6562C9 13.1992 9.35156 12.8125 9.84375 12.8125Z\" fill=\"currentColor\"></path>"
    },
    "Theme": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M14.9102 6.65674C16.1289 7.34964 16.9174 8.59687 16.9174 9.98267C16.9174 11.4031 16.1289 12.6503 14.9102 13.3432C14.2871 13.7047 13.5931 13.8865 12.9031 13.8889V6.1111C13.5931 6.11343 14.2871 6.29531 14.9102 6.65674Z\" fill=\"currentColor\"></path> <path d=\"M13.8709 0.9375V3.4375C13.8709 3.98438 13.4273 4.375 12.9031 4.375C12.3386 4.375 11.9354 3.98438 11.9354 3.4375V0.9375C11.9354 0.429688 12.3386 0 12.9031 0C13.4273 0 13.8709 0.429688 13.8709 0.9375ZM6.93541 2.92969L8.79024 4.72656C9.15315 5.07813 9.15315 5.66406 8.79024 6.05469C8.38702 6.40625 7.78218 6.40625 7.41928 6.05469L5.60476 4.25781C5.20153 3.90625 5.20153 3.32031 5.60476 2.92969C5.96766 2.57813 6.5725 2.57813 6.93541 2.92969ZM3.54831 9.0625H6.12895C6.65315 9.0625 7.0967 9.49219 7.0967 10C7.0967 10.5469 6.65315 10.9375 6.12895 10.9375H3.54831C2.98379 10.9375 2.58057 10.5469 2.58057 10C2.58057 9.49219 2.98379 9.0625 3.54831 9.0625ZM8.79024 15.3125L6.93541 17.0703C6.5725 17.4609 5.96766 17.4609 5.60476 17.0703C5.20153 16.7188 5.20153 16.1328 5.60476 15.7813L7.41928 13.9844C7.78218 13.6328 8.38702 13.6328 8.79024 13.9844C9.15315 14.375 9.15315 14.9609 8.79024 15.3125ZM13.8709 16.5625V19.0625C13.8709 19.6094 13.4273 20 12.9031 20C12.3386 20 11.9354 19.6094 11.9354 19.0625V16.5625C11.9354 16.0547 12.3386 15.625 12.9031 15.625C13.4273 15.625 13.8709 16.0547 13.8709 16.5625ZM15.4838 10C15.4838 9.14063 14.9596 8.32031 14.1935 7.85156C13.387 7.42188 12.379 7.42188 11.6128 7.85156C10.8064 8.32031 10.3225 9.14063 10.3225 10C10.3225 10.8984 10.8064 11.7188 11.6128 12.1875C12.379 12.6172 13.387 12.6172 14.1935 12.1875C14.9596 11.7188 15.4838 10.8984 15.4838 10ZM8.38702 10C8.38702 8.4375 9.23379 7.03125 10.6451 6.25C12.0161 5.42969 13.7499 5.42969 15.1612 6.25C16.5322 7.03125 17.4193 8.4375 17.4193 10C17.4193 11.6016 16.5322 13.0078 15.1612 13.7891C13.7499 14.6094 12.0161 14.6094 10.6451 13.7891C9.23379 13.0078 8.38702 11.6016 8.38702 10Z\" fill=\"currentColor\"></path>"
    },
    "ThumbsDown": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M12.3555 17.7914C11.0195 18.1781 9.61328 17.3695 9.22656 16.0336L9.05078 15.3304C8.91016 14.8734 8.66406 14.4515 8.34766 14.1L6.55469 12.1312C6.23828 11.7797 6.27344 11.2523 6.58984 10.9359C6.94141 10.6195 7.46875 10.6547 7.78516 11.0062L9.61328 12.975C10.1055 13.5023 10.457 14.1703 10.668 14.8734L10.8438 15.5765C10.9844 16.0336 11.4414 16.2797 11.8984 16.1742C12.3555 16.0336 12.6016 15.5765 12.4961 15.1195L12.2852 14.4164C12.0742 13.7133 11.7578 13.0453 11.3359 12.4476C11.1602 12.2015 11.1602 11.85 11.3008 11.5687C11.4414 11.2875 11.7227 11.1117 12.0391 11.1117H16.75C17.0312 11.1117 17.3125 10.8656 17.3125 10.5492C17.3125 10.3383 17.1367 10.1273 16.9258 10.0219C16.6797 9.95154 16.4688 9.70544 16.3984 9.45935C16.3281 9.1781 16.3984 8.89685 16.6094 8.68591C16.6797 8.58044 16.75 8.47498 16.75 8.29919C16.75 8.0531 16.5391 7.80701 16.293 7.77185C15.9766 7.70154 15.7305 7.4906 15.6602 7.24451C15.5547 6.96326 15.5898 6.64685 15.7656 6.40076C15.8359 6.33044 15.9062 6.18982 15.9062 6.04919C15.9062 5.83826 15.7305 5.62732 15.5195 5.52185C15.1328 5.38123 14.9219 4.95935 15.0273 4.53748C15.0273 4.46716 15.0625 4.43201 15.0625 4.36169C15.0625 4.08044 14.7812 3.79919 14.5 3.79919H11.0547C10.5977 3.79919 10.1758 3.93982 9.82422 4.18591L7.64453 5.62732C7.25781 5.90857 6.73047 5.8031 6.48438 5.38123C6.20312 4.99451 6.30859 4.50232 6.69531 4.22107L8.875 2.77966C9.50781 2.35779 10.2812 2.11169 11.0547 2.11169H14.5C15.6953 2.11169 16.6797 3.09607 16.75 4.29138C17.2422 4.71326 17.5938 5.34607 17.5938 6.04919C17.5938 6.22498 17.5586 6.3656 17.5234 6.50623C18.0859 6.9281 18.4375 7.56091 18.4375 8.29919C18.4375 8.54529 18.4023 8.75623 18.332 8.96716C18.7188 9.38904 19 9.95154 19 10.5492C19 11.8148 17.9805 12.7992 16.75 12.7992H13.4805C13.6562 13.1859 13.7969 13.5726 13.9023 13.9594L14.1133 14.6625C14.5 15.9984 13.7266 17.4047 12.3555 17.7914ZM2.125 14.4867C1.49219 14.4867 1 13.9945 1 13.3617V5.48669C1 4.88904 1.49219 4.36169 2.125 4.36169H4.375C4.97266 4.36169 5.5 4.88904 5.5 5.48669V13.3617C5.5 13.9945 4.97266 14.4867 4.375 14.4867H2.125Z\" fill=\"currentColor\"></path>"
    },
    "ThumbsUp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M12.3555 2.20993C13.7266 2.59665 14.5 4.0029 14.1133 5.33884L13.9023 6.04196C13.7969 6.42868 13.6562 6.8154 13.4805 7.16696H16.75C17.9805 7.16696 19 8.18649 19 9.41696C19 10.0498 18.7188 10.6123 18.332 11.0341C18.4023 11.2451 18.4375 11.456 18.4375 11.7021C18.4375 12.4052 18.0859 13.0732 17.5234 13.4951C17.5586 13.6357 17.5938 13.7763 17.5938 13.9521C17.5938 14.6552 17.2422 15.2881 16.75 15.7099C16.6797 16.9052 15.6953 17.8896 14.5 17.8896H11.0547C10.2812 17.8896 9.50781 17.6435 8.875 17.2216L6.69531 15.7802C6.30859 15.499 6.20312 15.0068 6.48438 14.5849C6.73047 14.1982 7.25781 14.0927 7.64453 14.374L9.82422 15.8154C10.1758 16.0615 10.5977 16.2021 11.0547 16.2021H14.5C14.7812 16.2021 15.0625 15.9209 15.0625 15.6396C15.0625 15.5693 15.0273 15.5341 15.0273 15.4638C14.9219 15.042 15.1328 14.6201 15.5195 14.4443C15.7305 14.374 15.9062 14.1631 15.9062 13.9521C15.9062 13.8115 15.8359 13.6709 15.7656 13.6006C15.5898 13.3545 15.5547 13.0381 15.6602 12.7568C15.7305 12.4756 15.9766 12.2998 16.293 12.2295C16.5391 12.1943 16.75 11.9482 16.75 11.667C16.75 11.5263 16.6797 11.4209 16.6094 11.3154C16.3984 11.1045 16.3281 10.8232 16.3984 10.542C16.4688 10.2607 16.6797 10.0498 16.9258 9.9443C17.1367 9.87399 17.3125 9.66305 17.3125 9.41696C17.3125 9.13571 17.0312 8.85446 16.75 8.85446H12.0391C11.7227 8.85446 11.4414 8.67868 11.3008 8.39743C11.1602 8.11618 11.1602 7.79977 11.3359 7.55368C11.7578 6.95602 12.0742 6.28805 12.2852 5.58493L12.4961 4.8818C12.6016 4.42477 12.3555 3.96774 11.8984 3.82712C11.4414 3.72165 10.9844 3.96774 10.8438 4.42477L10.668 5.1279C10.457 5.83102 10.1055 6.46384 9.61328 7.02634L7.78516 8.99509C7.46875 9.34665 6.94141 9.3818 6.58984 9.0654C6.27344 8.74899 6.23828 8.22165 6.55469 7.87009L8.34766 5.90134C8.66406 5.54977 8.91016 5.1279 9.05078 4.67087L9.22656 3.96774C9.61328 2.59665 11.0195 1.82321 12.3555 2.20993ZM2.125 7.72946H4.375C4.97266 7.72946 5.5 8.2568 5.5 8.85446V16.7295C5.5 17.3623 4.97266 17.8545 4.375 17.8545H2.125C1.49219 17.8545 1 17.3623 1 16.7295V8.85446C1 8.2568 1.49219 7.72946 2.125 7.72946Z\" fill=\"currentColor\"></path>"
    },
    "TikTok": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M17.0062 8.55457C15.5999 8.58582 14.2874 8.14832 13.1624 7.33582V12.9296C13.1624 15.0546 11.8499 16.9296 9.84991 17.6796C7.88116 18.4296 5.63116 17.8671 4.25616 16.2733C2.84991 14.6483 2.59991 12.3671 3.59991 10.4921C4.59991 8.64832 6.66241 7.61707 8.78741 7.89832V10.7108C7.81866 10.3983 6.75616 10.7421 6.16241 11.5546C5.59991 12.3983 5.59991 13.4921 6.19366 14.3046C6.78741 15.1171 7.84991 15.4608 8.78741 15.1483C9.75616 14.8358 10.4124 13.9296 10.4124 12.9296V1.99207H13.1624C13.1624 2.24207 13.1624 2.46082 13.2249 2.71082C13.4124 3.74207 14.0062 4.64832 14.9124 5.21082C15.5062 5.61707 16.2562 5.83582 17.0062 5.83582V8.55457Z\" fill=\"currentColor\"></path>"
    },
    "Unfollow": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M7.875 2.6875C6.85547 2.6875 5.94141 3.25 5.41406 4.09375C4.92188 4.97266 4.92188 6.0625 5.41406 6.90625C5.94141 7.78516 6.85547 8.3125 7.875 8.3125C8.85938 8.3125 9.77344 7.78516 10.3008 6.90625C10.793 6.0625 10.793 4.97266 10.3008 4.09375C9.77344 3.25 8.85938 2.6875 7.875 2.6875ZM7.875 10C6.25781 10 4.78125 9.15625 3.97266 7.75C3.16406 6.37891 3.16406 4.65625 3.97266 3.25C4.78125 1.87891 6.25781 1 7.875 1C9.45703 1 10.9336 1.87891 11.7422 3.25C12.5508 4.65625 12.5508 6.37891 11.7422 7.75C10.9336 9.15625 9.45703 10 7.875 10ZM6.25781 13.375C3.9375 13.375 2.03906 15.0977 1.72266 17.3125H13.9922C13.6758 15.0977 11.7773 13.375 9.45703 13.375H6.25781ZM6.25781 11.6875H9.45703C12.9375 11.6875 15.75 14.5 15.75 17.9805C15.75 18.543 15.2578 19 14.6953 19H1.01953C0.457031 19 0 18.543 0 17.9805C0 14.5 2.77734 11.6875 6.25781 11.6875ZM16.5938 8.03125H21.6562C22.1133 8.03125 22.5 8.41797 22.5 8.875C22.5 9.36719 22.1133 9.71875 21.6562 9.71875H16.5938C16.1016 9.71875 15.75 9.36719 15.75 8.875C15.75 8.41797 16.1016 8.03125 16.5938 8.03125Z\" fill=\"currentColor\"></path>"
    },
    "User": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M12.8125 5.48682C12.8125 4.50244 12.25 3.58838 11.4062 3.06104C10.5273 2.56885 9.4375 2.56885 8.59375 3.06104C7.71484 3.58838 7.1875 4.50244 7.1875 5.48682C7.1875 6.50635 7.71484 7.42041 8.59375 7.94775C9.4375 8.43994 10.5273 8.43994 11.4062 7.94775C12.25 7.42041 12.8125 6.50635 12.8125 5.48682ZM5.5 5.48682C5.5 3.90479 6.34375 2.42822 7.75 1.61963C9.12109 0.811035 10.8438 0.811035 12.25 1.61963C13.6211 2.42822 14.5 3.90479 14.5 5.48682C14.5 7.104 13.6211 8.58057 12.25 9.38916C10.8438 10.1978 9.12109 10.1978 7.75 9.38916C6.34375 8.58057 5.5 7.104 5.5 5.48682ZM3.84766 17.2993H16.1172C15.8008 15.0845 13.9023 13.3618 11.582 13.3618H8.38281C6.0625 13.3618 4.16406 15.0845 3.84766 17.2993ZM2.125 17.9673C2.125 14.4868 4.90234 11.6743 8.38281 11.6743H11.582C15.0625 11.6743 17.875 14.4868 17.875 17.9673C17.875 18.5298 17.3828 18.9868 16.8203 18.9868H3.14453C2.58203 18.9868 2.125 18.5298 2.125 17.9673Z\" fill=\"currentColor\"></path>"
    },
    "Users": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M5.0625 6.625C4.04297 6.625 3.12891 6.09766 2.60156 5.21875C2.10938 4.375 2.10938 3.28516 2.60156 2.40625C3.12891 1.5625 4.04297 1 5.0625 1C6.04688 1 6.96094 1.5625 7.48828 2.40625C7.98047 3.28516 7.98047 4.375 7.48828 5.21875C6.96094 6.09766 6.04688 6.625 5.0625 6.625ZM18 6.625C16.9805 6.625 16.0664 6.09766 15.5391 5.21875C15.0469 4.375 15.0469 3.28516 15.5391 2.40625C16.0664 1.5625 16.9805 1 18 1C18.9844 1 19.8984 1.5625 20.4258 2.40625C20.918 3.28516 20.918 4.375 20.4258 5.21875C19.8984 6.09766 18.9844 6.625 18 6.625ZM0 11.5117C0 9.4375 1.65234 7.75 3.72656 7.75H5.23828C5.80078 7.75 6.32812 7.89062 6.82031 8.10156C6.75 8.34766 6.75 8.62891 6.75 8.875C6.75 10.2461 7.3125 11.4414 8.26172 12.25H0.738281C0.316406 12.25 0 11.9336 0 11.5117ZM14.2031 12.25C15.1523 11.4414 15.75 10.2461 15.75 8.875C15.75 8.62891 15.7148 8.34766 15.6797 8.10156C16.1367 7.89062 16.6641 7.75 17.2266 7.75H18.7383C20.8125 7.75 22.5 9.4375 22.5 11.5117C22.5 11.9336 22.1484 12.25 21.7266 12.25H14.2031ZM11.25 7.1875C10.6172 7.1875 10.0898 7.53906 9.77344 8.03125C9.45703 8.55859 9.45703 9.22656 9.77344 9.71875C10.0898 10.2461 10.6172 10.5625 11.25 10.5625C11.8477 10.5625 12.375 10.2461 12.6914 9.71875C13.0078 9.22656 13.0078 8.55859 12.6914 8.03125C12.375 7.53906 11.8477 7.1875 11.25 7.1875ZM11.25 12.25C10.0195 12.25 8.92969 11.6172 8.29688 10.5625C7.69922 9.54297 7.69922 8.24219 8.29688 7.1875C8.92969 6.16797 10.0195 5.5 11.25 5.5C12.4453 5.5 13.5352 6.16797 14.168 7.1875C14.7656 8.24219 14.7656 9.54297 14.168 10.5625C13.5352 11.6172 12.4453 12.25 11.25 12.25ZM9.17578 15.0625C7.76953 15.0625 6.60938 16.0469 6.25781 17.3125H16.207C15.8555 16.0469 14.6953 15.0625 13.2891 15.0625H9.17578ZM9.17578 13.375H13.2891C15.8906 13.375 18 15.4844 18 18.0859C18 18.6133 17.5781 19 17.0508 19H5.41406C4.88672 19 4.5 18.5781 4.5 18.0859C4.5 15.4844 6.57422 13.375 9.17578 13.375Z\" fill=\"currentColor\"></path>"
    },
    "UserTest": {
      viewBox: "0 0 23 20",
      body: "<path d=\"M7.875 2.6875C6.85547 2.6875 5.94141 3.25 5.41406 4.09375C4.92188 4.97266 4.92188 6.0625 5.41406 6.90625C5.94141 7.78516 6.85547 8.3125 7.875 8.3125C8.85938 8.3125 9.77344 7.78516 10.3008 6.90625C10.793 6.0625 10.793 4.97266 10.3008 4.09375C9.77344 3.25 8.85938 2.6875 7.875 2.6875ZM7.875 10C6.25781 10 4.78125 9.15625 3.97266 7.75C3.16406 6.37891 3.16406 4.65625 3.97266 3.25C4.78125 1.87891 6.25781 1 7.875 1C9.45703 1 10.9336 1.87891 11.7422 3.25C12.5508 4.65625 12.5508 6.37891 11.7422 7.75C10.9336 9.15625 9.45703 10 7.875 10ZM6.25781 13.375C3.9375 13.375 2.03906 15.0977 1.72266 17.3125H13.9922C13.6758 15.0977 11.7773 13.375 9.45703 13.375H6.25781ZM6.25781 11.6875H9.45703C12.9375 11.6875 15.75 14.5 15.75 17.9805C15.75 18.543 15.2578 19 14.6953 19H1.01953C0.457031 19 0 18.543 0 17.9805C0 14.5 2.77734 11.6875 6.25781 11.6875ZM21.9727 7.22266L17.4727 11.7227C17.1211 12.0742 16.5938 12.0742 16.2773 11.7227L14.0273 9.47266C13.6758 9.15625 13.6758 8.62891 14.0273 8.3125C14.3438 7.96094 14.8711 7.96094 15.2227 8.3125L16.875 9.96484L20.7773 6.0625C21.0938 5.71094 21.6211 5.71094 21.9727 6.0625C22.2891 6.37891 22.2891 6.90625 21.9727 7.22266Z\" fill=\"currentColor\"></path>"
    },
    "Video": {
      viewBox: "0 0 21 20",
      body: "<path d=\"M2.25 4.9375C1.93359 4.9375 1.6875 5.21875 1.6875 5.5V14.5C1.6875 14.8164 1.93359 15.0625 2.25 15.0625H11.25C11.5312 15.0625 11.8125 14.8164 11.8125 14.5V5.5C11.8125 5.21875 11.5312 4.9375 11.25 4.9375H2.25ZM0 5.5C0 4.26953 0.984375 3.25 2.25 3.25H11.25C12.4805 3.25 13.5 4.26953 13.5 5.5V14.5C13.5 15.7656 12.4805 16.75 11.25 16.75H2.25C0.984375 16.75 0 15.7656 0 14.5V5.5ZM18.5625 13.7969V6.23828L14.625 7.99609V6.16797L18.2812 4.51562C18.457 4.44531 18.6328 4.375 18.8438 4.375C19.6172 4.375 20.25 5.00781 20.25 5.78125V14.2539C20.25 15.0273 19.6172 15.625 18.8438 15.625C18.6328 15.625 18.457 15.5898 18.2812 15.5195L14.625 13.8672V12.0039L18.5625 13.7969Z\" fill=\"currentColor\"></path>"
    },
    "Volume": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M11.0195 2.21288C11.4062 2.38866 11.6875 2.81054 11.6875 3.23241V16.7324C11.6875 17.1894 11.4062 17.5762 11.0195 17.7871C10.5977 17.9629 10.1406 17.8926 9.78906 17.5762L5.04297 13.3574H2.6875C1.42188 13.3574 0.4375 12.373 0.4375 11.1074V8.85741C0.4375 7.62694 1.42188 6.60741 2.6875 6.60741H5.04297L9.78906 2.42382C10.1406 2.10741 10.5977 2.0371 11.0195 2.21288ZM17.0664 4.74413C18.5781 6.00976 19.5625 7.87304 19.5625 9.98241C19.5625 12.1269 18.5781 13.9902 17.0664 15.2207C16.6797 15.5371 16.1523 15.4668 15.8711 15.1152C15.5547 14.7637 15.625 14.2363 15.9766 13.9199C17.1367 13.0059 17.875 11.5996 17.875 9.98241C17.875 8.40038 17.1367 6.99413 15.9766 6.08007C15.625 5.76366 15.5898 5.23632 15.8711 4.88476C16.1523 4.53319 16.6797 4.46288 17.0664 4.74413ZM14.9219 7.38085C15.6953 8.01366 16.1875 8.92773 16.1875 9.98241C16.1875 11.0723 15.6953 11.9863 14.9219 12.6191C14.5703 12.9004 14.043 12.8652 13.7266 12.4785C13.4453 12.1269 13.5156 11.5996 13.8672 11.3184C14.2539 11.0019 14.5 10.5098 14.5 9.98241C14.5 9.45507 14.2539 8.99804 13.8672 8.68163C13.5156 8.40038 13.4453 7.87304 13.7266 7.48632C14.043 7.13476 14.5703 7.0996 14.9219 7.38085Z\" fill=\"currentColor\"></path>"
    },
    "Warning": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M9.71875 3.98828L2.75781 15.4141C2.6875 15.5195 2.6875 15.5898 2.6875 15.6953C2.6875 15.9766 2.89844 16.1875 3.17969 16.1875H16.7852C17.0664 16.1875 17.3125 15.9766 17.3125 15.6953C17.3125 15.5898 17.2773 15.5195 17.207 15.4141L10.2461 3.98828C10.2109 3.88281 10.1055 3.8125 10 3.8125C9.85938 3.8125 9.78906 3.88281 9.71875 3.98828ZM8.27734 3.10938C8.62891 2.51172 9.29688 2.125 10 2.125C10.668 2.125 11.3359 2.51172 11.6875 3.10938L18.6484 14.5352C18.8594 14.8867 19 15.2734 19 15.6953C19 16.8906 18.0156 17.875 16.7852 17.875H3.17969C1.98438 17.875 1 16.8906 1 15.6953C1 15.2734 1.10547 14.8867 1.31641 14.5352L8.27734 3.10938ZM11.125 13.9375C11.125 14.5703 10.5977 15.0625 10 15.0625C9.36719 15.0625 8.875 14.5703 8.875 13.9375C8.875 13.3398 9.36719 12.8125 10 12.8125C10.5977 12.8125 11.125 13.3398 11.125 13.9375ZM10.8438 7.46875V10.8438C10.8438 11.3359 10.457 11.6875 10 11.6875C9.50781 11.6875 9.15625 11.3359 9.15625 10.8438V7.46875C9.15625 7.01172 9.50781 6.625 10 6.625C10.457 6.625 10.8438 7.01172 10.8438 7.46875Z\" fill=\"currentColor\"></path>"
    },
    "Whatsapp": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M14.875 5.0625C16.1875 6.375 17 8.09375 17 9.96875C17 13.7812 13.8125 16.9062 9.96875 16.9062C8.8125 16.9062 7.6875 16.5938 6.65625 16.0625L3 17L3.96875 13.4062C3.375 12.375 3.03125 11.1875 3.03125 9.9375C3.03125 6.125 6.15625 3 9.96875 3C11.8438 3 13.5938 3.75 14.875 5.0625ZM9.96875 15.7188C13.1562 15.7188 15.8125 13.125 15.8125 9.96875C15.8125 8.40625 15.1562 6.96875 14.0625 5.875C12.9688 4.78125 11.5312 4.1875 10 4.1875C6.8125 4.1875 4.21875 6.78125 4.21875 9.9375C4.21875 11.0312 4.53125 12.0938 5.09375 13.0312L5.25 13.25L4.65625 15.375L6.84375 14.7812L7.03125 14.9062C7.9375 15.4375 8.9375 15.7188 9.96875 15.7188ZM13.1562 11.4062C13.3125 11.5 13.4375 11.5312 13.4688 11.625C13.5312 11.6875 13.5312 12.0312 13.375 12.4375C13.2188 12.8438 12.5312 13.2188 12.2188 13.25C11.6562 13.3438 11.2188 13.3125 10.125 12.8125C8.375 12.0625 7.25 10.3125 7.15625 10.2188C7.0625 10.0938 6.46875 9.28125 6.46875 8.40625C6.46875 7.5625 6.90625 7.15625 7.0625 6.96875C7.21875 6.78125 7.40625 6.75 7.53125 6.75C7.625 6.75 7.75 6.75 7.84375 6.75C7.96875 6.75 8.09375 6.71875 8.25 7.0625C8.375 7.40625 8.75 8.25 8.78125 8.34375C8.8125 8.4375 8.84375 8.53125 8.78125 8.65625C8.46875 9.3125 8.09375 9.28125 8.28125 9.59375C8.96875 10.75 9.625 11.1562 10.6562 11.6562C10.8125 11.75 10.9062 11.7188 11.0312 11.625C11.125 11.5 11.4688 11.0938 11.5625 10.9375C11.6875 10.75 11.8125 10.7812 11.9688 10.8438C12.125 10.9062 12.9688 11.3125 13.1562 11.4062Z\" fill=\"currentColor\"></path>"
    },
    "X": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M14.1406 3.5H16.3281L11.5156 9.03125L17.2031 16.5H12.7656L9.26562 11.9688L5.29688 16.5H3.07812L8.23438 10.625L2.79688 3.5H7.35938L10.4844 7.65625L14.1406 3.5ZM13.3594 15.1875H14.5781L6.70312 4.75H5.39062L13.3594 15.1875Z\" fill=\"currentColor\"></path>"
    },
    "Bookmark": {
      viewBox: "0 0 20 20",
      body: "<path d=\"M2.125 4.09375C2.125 2.40625 3.49609 1 5.21875 1H15.9062C16.9609 1 17.875 1.91406 17.875 2.96875V13.0938C17.875 13.9023 17.3828 14.5703 16.75 14.8867V17.3125H17.0312C17.4883 17.3125 17.875 17.6992 17.875 18.1562C17.875 18.6484 17.4883 19 17.0312 19H4.9375C3.35547 19 2.125 17.7695 2.125 16.1875C2.125 16.1172 2.125 16.0117 2.125 15.9062V4.09375ZM4.9375 15.0625C4.30469 15.0625 3.8125 15.5898 3.8125 16.1875C3.8125 16.8203 4.30469 17.3125 4.9375 17.3125H15.0625V15.0625H4.9375ZM3.8125 13.6211C4.12891 13.4805 4.51562 13.375 4.9375 13.375H15.9062C16.0469 13.375 16.1875 13.2695 16.1875 13.0938V2.96875C16.1875 2.82812 16.0469 2.6875 15.9062 2.6875H14.5V8.27734C14.5 8.76953 13.9375 9.01562 13.5859 8.73438L11.6875 7.1875L9.78906 8.73438C9.40234 9.01562 8.875 8.76953 8.875 8.27734V2.6875H5.21875C4.41016 2.6875 3.8125 3.32031 3.8125 4.09375V13.6211Z\" fill=\"currentColor\"></path>"
    },
    "BookOpenCover": {
      viewBox: "0 0 640 640",
      body: "<path d=\"M344 178.4L344 460.5L353.2 457.2C399.8 440.5 449 432 498.5 432L560 432L560 144L498.5 144C460 144 421.8 150.6 385.5 163.6L344 178.4zM296 460.5L296 178.4L254.5 163.6C218.2 150.6 180 144 141.5 144L80 144L80 432L141.5 432C191 432 240.2 440.5 286.8 457.2L296 460.5zM560 96L608 96L608 480L498.5 480C454.5 480 410.8 487.6 369.3 502.4L320 520L270.6 502.4C229.2 487.6 185.5 480 141.5 480L32 480L32 96L141.5 96C185.5 96 229.2 103.6 270.7 118.4L320 136L369.4 118.4C410.8 103.6 454.5 96 498.5 96L560 96zM32 528L123.7 528C160.6 528 197.3 533 232.9 542.9L319.1 566.9L361.3 551.8C405.3 536.1 451.8 528 498.5 528L608 528L608 576L498.5 576C457.2 576 416.3 583.1 377.4 597L328 614.6L320.8 617.2L313.5 615.2L219.9 589.2C188.5 580.5 156.1 576.1 123.5 576.1L32 576L32 528z\"></path>"
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_components_icons_kit_icon_data_1atifze });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons-kit/icon-data.js", error: String((e && e.message) || e) }); }

// components/icons-kit/raster-icons.js
try { (() => {
// Raster glyphs — icons that are bitmaps, not vector paths (e.g. a hand-drawn
// signature). Rendered by <Glyph> as a CSS mask so they still take `currentColor`.
// Inlined as data URIs so the bundle stays self-contained. ratio = width / height.
let __ds_default_components_icons_kit_raster_icons_19jdrjo;
try {
  __ds_default_components_icons_kit_raster_icons_19jdrjo = {
    Chappatte: {
      src: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFgAAAAZCAYAAAC1ken9AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAABm1JREFUeAHtWVFOIksUrWrwJS8ZEwRN/Hs9KxBXIK5gYAXCCpSv9ymuQP17f+IK1BWIKxhcge2fiQg9MtGIdNc7p6paG2hGcGSSGb1Jp5vq6uqqc+8991QjxYe9qbmum7m9vS1LKdeUUmdSfNib2OLiYgGAbksgqpTYv7m5OZ744Ww2u5nLZTs4Lugh8WHaiAWw2SYuOPYI8nCf1EuDYIBdKVXecZx9eKbw8PDw9/39fUO8YyOwwOPfXu/hP8cR50EQVjqdzvHd3Z03zTgil8sd4KhHv+kheku8U1teXnYNJtmLxcVsLQN76Zn0uBsYYDsM1WW73a5FbSBuH1H87swWrs3Hxx6Klzjs98NVHzbJs4kAE1wA6QLcSrwdJP7u+Jf1p9u9rQHYY1DBOnD1pnl+BGBTDcMyBlsdvgcudnGayHO/uy0tLeWVCg6waqxXllqtVkO8wgYAJsf0er3dMNSeSgRSKXkm/mCzdAB6DIoAtjqV3EowJ/7j8fEROk7uj0uDMBRriOKBe6QTEr74A8zSwQUwkMzgnwWX9gQwqmMZ8SkwaH1cZ8o1RLA31FxEW3O478/oZaNWcqeo1grXu2JKY3onadJxZtXBKXh2S0qnBAy2Ji1iL5mmCIIBz22TxH/UGYXvnEpiqC0fBMEAwHRWt9vdwOUPx0syWwOwWNlAUT3G9RaaqxgT46k6AFiP8yGUkjs3l8IzcgX98+jjIr1du64F4JQx93X9sHOW3tzcXOPq6spj1EIdsIjtQx2UfL/9pjVGmkUZ1XBzM6gaXjITJeFuq9V+KojWWV9x2XhpPD4PvsdGRr97gZGExZ5iWh6iaN1Eb1hIp/8qod3qb8lt6BYAPwJUeL9gpvhwSJMSCjQGgNQR1uNJ8yEgw3sGfN0XTpIu+pwB6DX26feDKhzRFDMwTRGYDFXDjpjSMOmN4aL3/fvtJk4uIu2QvynGKcyXlkhBz8aINJEquHAdNf1+j1HvOk5QJdhUM1KmKhb0fdzzcKywL+jqHPPewbw/0zmt1s26oS+1a+7zcCq8R7D5DsOr7Uo6PVdBG991zudmBS4tjYUWMVl/Wn1nTBXjcs6ApmpYWiNKY2wpNWjxFLWRWsclj4LjpEp6NDia5zBMrYRhj+NUQT8bBMtG7T+MWlIQgKmNzEaFlFWIXMXNwB7T3WSnKsQ1rHGYyGDsPTFjS3PCmMClmNLs16MmJ40gzadSqU0Cbm8z2gg4fity6ACvQa3s2jaMIQ6vr6+bti8cIZDqYZGRa3orglZnEcJ1lOYjPGmLtAvQnoC0jtyio6I2FkByNJy287qgms4c8NEKOUpMaaQHnrnwVMoBH4oTLISyxnuWN0xXSeohR3q2f9k6IkNwY1vxL3pCjgPt2Sl9+vSpaSKSFvLjShVjVUyfwEuY0hdmThw0OFI7ZH5+/jg274w5y1+yKwUHq0y0+EmNlRfPlRlRSMezZ83IoqMB1YVTv8AIwQyKj3YI+pOjPTyzMPidQ0enF1ELxT5OrilqnRKj/FmtpPKjs9JOO4y3cExEatPzvFjEhwW2kXKePzcuHIkZmUOZNck3Bk6GacyihQmCuxT35p+hIGokcKYeuwGEhqEPUROaezWwdOKO2X6yqMmTYZ1JFYNTg9ekHGpSXNbjPGmj0x+eb6R5+e7BMbV0uxx6Dwuzz8yj2sG8LulAMSNjfHl4oTuuQ+TlbvfbASOIwDACgkBV4yBBbuWfUzS0ldxZhwTSad3v9z1wX9l2byS8CjRgFAkphwqBFX+YJy2dDQBs3i280b5GokW/yclCZ8VA5tXFDA0AcwJqI2nnRb5Eqp4izb/Ry1yAnaQYLRA6xc/5DMDJkAKGNgTkYS2xxnAot+J+RC1x+hjso06Sdo7jLE5/cLLLM4GNMs/8W5MrihlZmt8ekEZFpgtSTUcbIwLeJ882cF1qt/3YJHtloQvaiDFaOihM21YSxSnAIw9CDxdw7V9fj+pOZgWivYlixu8hYzU5gN8bfVbr3wyDJM63lIZSylg/rVJEOp12sVZKRzoT/0gEh2JGlmaUwYMVzEMLf7T5iFhuGxO/fZLX6JSEsXy7ra0PPedHhc9cq8SvcbHd4KqY0si9cMzOYDEzhqzIR8DbjYiItuJ05Gs/Q87M+OdnUjsLDdL7K78NjHsW6bg1y3RMfl+2E58Tr6f5EPTLjf9JiQ+b2P4HymgNfx0RCsUAAAAASUVORK5CYII=',
      ratio: 88 / 25
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_components_icons_kit_raster_icons_19jdrjo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons-kit/raster-icons.js", error: String((e && e.message) || e) }); }

__ds_scope.__ds_default_components_icons_kit_icon_data_1atifze$151cebd = __ds_scope.__ds_default_components_icons_kit_icon_data_1atifze;

__ds_scope.__ds_default_components_icons_kit_raster_icons_19jdrjo$1o6gmjl = __ds_scope.__ds_default_components_icons_kit_raster_icons_19jdrjo;

// components/icons-kit/Glyph.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Le Temps Glyph — renders a Figma-materialized icon by name from icon-data.js.
// Kept separate from the Font Awesome <Icon> wrapper. Colour via CSS `color`.
function Glyph({
  name,
  size = 20,
  ...rest
}) {
  const r = __ds_scope.__ds_default_components_icons_kit_raster_icons_19jdrjo$1o6gmjl[name];
  if (r) {
    const {
      style,
      ...others
    } = rest;
    return /*#__PURE__*/React.createElement("span", _extends({
      role: "img",
      "aria-label": name
    }, others, {
      style: {
        display: 'inline-block',
        width: size * r.ratio,
        height: size,
        background: 'currentColor',
        WebkitMask: `url(${r.src}) center / contain no-repeat`,
        mask: `url(${r.src}) center / contain no-repeat`,
        ...style
      }
    }));
  }
  const d = __ds_scope.__ds_default_components_icons_kit_icon_data_1atifze$151cebd[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: d.viewBox,
    fill: "currentColor",
    dangerouslySetInnerHTML: {
      __html: d.body
    }
  }, rest));
}
Object.assign(__ds_scope, { Glyph, __ds_default_components_icons_kit_Glyph_1ru08ny: Glyph });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons-kit/Glyph.jsx", error: String((e && e.message) || e) }); }

// components/app-kit/BottomNavArticleIOS.jsx
try { (() => {
const GLASS = {
  background: 'linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5)),rgba(0,0,0,0.04)',
  backdropFilter: 'blur(40px) saturate(180%)',
  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
  boxShadow: 'inset 0 0 0 .5px rgba(255,255,255,.55), 0 8px 24px rgba(0,0,0,.14)'
};
const SPRING = 'transform .42s cubic-bezier(.22,1.5,.36,1), opacity .25s ease';

/** iOS liquid-glass article bar: Fermer · 4 actions groupées · S'abonner (non connecté). */
function BottomNavArticleIOS({
  connected = false,
  onClose,
  onSubscribe,
  className,
  style
}) {
  const [saved, setSaved] = React.useState(false);
  const [hover, setHover] = React.useState(null);
  const [held, setHeld] = React.useState(false);
  const [flash, setFlash] = React.useState(null);
  const [closeHeld, setCloseHeld] = React.useState(false);
  const [closing, setClosing] = React.useState(false);
  const refs = React.useRef({});
  const ACTIONS = [{
    id: 'share',
    icon: 'Share',
    label: 'Partager'
  }, {
    id: 'save',
    icon: saved ? 'Saved' : 'Save',
    label: 'Enregistrer',
    onClick: () => setSaved(v => !v)
  }, {
    id: 'audio',
    icon: 'Audio',
    label: 'Écouter'
  }, {
    id: 'text',
    icon: 'Filters',
    label: 'Affichage du texte'
  }];
  const idAt = x => {
    for (const a of ACTIONS) {
      const el = refs.current[a.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (x >= r.left && x <= r.right) return a.id;
    }
    return null;
  };
  const down = e => {
    setFlash(null);
    setHeld(true);
    setHover(idAt(e.clientX));
  };
  const up = () => {
    if (!held) return;
    const id = hover;
    setHeld(false);
    setHover(null);
    if (id) {
      setFlash(id);
      setTimeout(() => setFlash(f => f === id ? null : f), 260);
    }
  };
  const target = hover || flash,
    visible = held || !!flash;
  const closeClick = () => {
    setCloseHeld(false);
    setClosing(true);
    setTimeout(() => setClosing(false), 620);
    onClose && onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 10px 16px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": "Fermer",
    onPointerDown: () => setCloseHeld(true),
    onPointerUp: () => setCloseHeld(false),
    onPointerLeave: () => setCloseHeld(false),
    onClick: closeClick,
    style: {
      width: 52,
      height: 52,
      borderRadius: 26,
      border: 0,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--content-base-enable)',
      flexShrink: 0,
      transform: closing ? 'scale(.62)' : closeHeld ? 'scale(1.3)' : 'scale(1)',
      opacity: closing ? 0 : 1,
      transition: SPRING,
      ...GLASS
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      opacity: closeHeld || closing ? 0 : 1,
      transition: 'opacity .22s ease'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: "Close",
    size: 22
  }))), /*#__PURE__*/React.createElement("div", {
    onPointerDown: down,
    onPointerUp: up,
    onPointerCancel: up,
    onPointerLeave: up,
    style: {
      position: 'relative',
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      height: 52,
      borderRadius: 26,
      padding: '0 2px',
      touchAction: 'none',
      transform: visible ? 'scale(1.09)' : 'scale(1)',
      transformOrigin: 'center bottom',
      transition: SPRING,
      ...GLASS
    }
  }, ACTIONS.map(a => /*#__PURE__*/React.createElement("button", {
    key: a.id,
    ref: el => refs.current[a.id] = el,
    "aria-label": a.label,
    onClick: a.onClick,
    style: {
      flex: 1,
      height: 52,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--content-base-enable)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      opacity: target === a.id && visible ? 0.35 : 1,
      transition: 'opacity .18s ease'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: a.icon,
    size: 21
  })))), !connected && /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "premium",
    size: "sm",
    onClick: onSubscribe,
    style: {
      height: 52,
      borderRadius: 26,
      padding: '0 20px'
    }
  }, "S'abonner")));
}
Object.assign(__ds_scope, { BottomNavArticleIOS });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app-kit/BottomNavArticleIOS.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/BadgePayment.jsx
try { (() => {
const STATUS = {
  paid: {
    icon: 'CheckCircle',
    color: 'var(--content-success)',
    label: 'Payée'
  },
  pending: {
    icon: 'Info',
    color: 'var(--content-warning)',
    label: 'En attente'
  },
  refused: {
    icon: 'Error',
    color: 'var(--content-error)',
    label: 'Payement refusé'
  }
};

/** Inline payment status badge — icon + label, semantic color, no container. */
function BadgePayment(_p = {}) {
  const s = STATUS[_p.status] || STATUS.paid;
  const color = _p.color || s.color;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      fontFamily: '"General Sans", -apple-system, sans-serif',
      fontWeight: 600,
      fontSize: 14,
      lineHeight: '18px',
      whiteSpace: 'nowrap',
      color,
      ..._p.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: s.icon,
    size: 16
  }), _p.label ?? s.label);
}
Object.assign(__ds_scope, { BadgePayment });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/BadgePayment.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/BadgeStatus.jsx
try { (() => {
const STATUS = {
  info: {
    icon: 'Info',
    color: 'var(--content-info)',
    label: "Actif jusqu'au 30 septembre 2026."
  },
  warning: {
    icon: 'Warning',
    color: 'var(--content-warning)',
    label: 'Suspension du compte jusqu’au 3 septembre 2026'
  },
  error: {
    icon: 'Error',
    color: 'var(--content-error)',
    label: 'Arrêt programmé le 30 septembre 2026.'
  }
};

/** Inline account-status badge — icon + message, semantic color, no container. */
function BadgeStatus(_p = {}) {
  const s = STATUS[_p.status] || STATUS.info;
  const color = _p.color || s.color;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      fontFamily: '"General Sans", -apple-system, sans-serif',
      fontWeight: 600,
      fontSize: 14,
      lineHeight: '18px',
      color,
      textWrap: 'pretty',
      ..._p.style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: s.icon,
    size: 16,
    style: {
      flexShrink: 0
    }
  }), _p.label ?? s.label);
}
Object.assign(__ds_scope, { BadgeStatus });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/BadgeStatus.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/Badge.jsx
try { (() => {
const LIVE_CSS = "@keyframes ltLivePulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.82);opacity:.75}}";
const LiveDot = ({ size = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true", style: { flexShrink: 0, color: "var(--content-primary-enable)" } }, /* @__PURE__ */ React.createElement("style", null, LIVE_CSS), /* @__PURE__ */ React.createElement("circle", { cx: "10", cy: "10", r: "10", fill: "currentColor", fillOpacity: "0.1" }), /* @__PURE__ */ React.createElement("circle", { cx: "10", cy: "10", r: "8.14", fill: "currentColor", fillOpacity: "0.2", style: { transformOrigin: "10px 10px", animation: "ltLivePulse 1.6s ease-in-out infinite" } }), /* @__PURE__ */ React.createElement("circle", { cx: "10", cy: "10", r: "4.88", fill: "currentColor" }));
const Live = ({ children, size }) => /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: "var(--spacing-2)", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: size === "sm" ? "var(--text-xs-font-size)" : "var(--text-sm-font-size)", lineHeight: 1, letterSpacing: ".02em", textTransform: "uppercase", color: "var(--content-primary-enable)", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LiveDot, { size: size === "sm" ? 16 : 20 }), children || "En direct");
const Editorial = ({ color, children }) => /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: "var(--spacing-1)", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "var(--text-sm-font-size)", lineHeight: "20px", color } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Info", size: 16 }), children);
function Badge(_p = {}) {
  const { type = "live", status = "info", state = "primary", size = "md", outline = false, label, style, children } = _p;
  const W = typeof window !== "undefined" ? window : {};
  switch (type) {
    case "live":
      return /* @__PURE__ */ React.createElement(Live, { size }, children);
    case "premium":
      return W.BadgePremium ? /* @__PURE__ */ React.createElement(W.BadgePremium, { property1: "default" }) : /* @__PURE__ */ React.createElement("span", { role: "img", "aria-label": "Premium", style: { display: "inline-flex", color: "var(--background-premium-enable)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "BadgePremium", size: size === "sm" ? 16 : 20 }));
    case "partnership":
      return /* @__PURE__ */ React.createElement(Editorial, { color: "var(--content-info-2)" }, children || "Contenu partenaire");
    case "sponsor":
      return /* @__PURE__ */ React.createElement(Editorial, { color: "var(--content-tertiary-enable)" }, children || "Avec le soutien de");
    case "payment":
      return /* @__PURE__ */ React.createElement(__ds_scope.BadgePayment, { status, label: label != null ? label : children, style });
    case "offer":
      return /* @__PURE__ */ React.createElement(__ds_scope.BadgeOffer, { state, size, style_: outline ? "stroke" : void 0, label: label != null ? label : children, style });
    case "status":
      return /* @__PURE__ */ React.createElement(__ds_scope.BadgeStatus, { status, label: label != null ? label : children, style });
    default:
      return null;
  }
}

Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/CardActions.jsx
try { (() => {
const IcoBtn = ({
  label,
  active,
  onClick,
  light,
  children
}) => /*#__PURE__*/React.createElement("button", {
  "aria-label": label,
  "aria-pressed": active,
  onClick: onClick,
  style: {
    width: 44,
    height: 44,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 0,
    background: 'transparent',
    borderRadius: 100,
    cursor: 'pointer',
    color: light ? 'var(--content-static-light)' : 'var(--content-base-enable)',
    transition: 'color .12s'
  }
}, children);

/** The three article-card actions: save, add to playlist, listen. Shared by Card content and Carousel. */
function CardActions(_p = {}) {
  const show = _p.show ?? {
    save: true,
    playlist: true,
    audio: true
  };
  const [saved, setSaved] = React.useState(false);
  const [listed, setListed] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      marginLeft: _p.flush ? -10 : 0,
      ..._p.style
    },
    onPointerDown: e => e.stopPropagation()
  }, show.save && /*#__PURE__*/React.createElement(IcoBtn, {
    light: !!_p.light,
    label: "Enregistrer",
    active: saved,
    onClick: () => setSaved(v => !v)
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: saved ? 'Saved' : 'Save',
    size: 20
  })), show.playlist && /*#__PURE__*/React.createElement(IcoBtn, {
    light: !!_p.light,
    label: "Ajouter \xE0 la playlist",
    active: listed,
    onClick: () => setListed(v => !v)
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: listed ? 'RemovePlaylist' : 'AddPlaylist',
    size: 20
  })), show.audio && /*#__PURE__*/React.createElement(IcoBtn, {
    light: !!_p.light,
    label: "\xC9couter",
    active: playing,
    onClick: () => setPlaying(v => !v)
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: playing ? 'Pause' : 'Audio',
    size: 20
  })));
}
Object.assign(__ds_scope, { CardActions });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/CardActions.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/PodcastCard.jsx
try { (() => {
const COVER = '../../assets/images/pod-amour.jpeg';

/** Podcast episode card: dark accent panel, partner labels, cover art, duration and play control. */
function PodcastCard(_p = {}) {
  const {
    series = 'Bise-Glace',
    date = '24 mai 2025',
    title = '«Quand je serai grande, je serai footballeuse»',
    duration = "8 min. d'écoute",
    partnerLabel = '',
    sponsorLabel = '',
    cover = COVER,
    accent = 'var(--color-accent-podcast-brise-glace, #0D3F63)',
    layout = 'vertical',
    style
  } = _p;
  const [playing, setPlaying] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [listed, setListed] = React.useState(false);
  const row = layout === 'horizontal';
  const label = {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontFamily: '"General Sans",sans-serif',
    fontWeight: 600,
    fontSize: 12,
    lineHeight: '16px',
    color: 'rgba(255,255,255,.62)'
  };
  const iconBtn = {
    width: 32,
    height: 32,
    padding: 0,
    border: 0,
    background: 'transparent',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      boxSizing: 'border-box',
      width: '100%',
      background: accent,
      borderRadius: 8,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignSelf: 'stretch',
      color: '#fff',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, partnerLabel ? /*#__PURE__*/React.createElement("span", {
    style: label
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: "Info",
    size: 16
  }), partnerLabel) : null, sponsorLabel ? /*#__PURE__*/React.createElement("span", {
    style: {
      ...label,
      color: 'rgba(255,255,255,.88)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: "Info",
    size: 16
  }), sponsorLabel) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--text-heading-3-font-family)',
      fontSize: 'var(--text-heading-3-font-size)',
      lineHeight: 'var(--text-heading-3-line-height)',
      letterSpacing: 'var(--text-heading-3-letter-spacing)',
      fontWeight: 'var(--font-weight-medium)',
      color: '#fff',
      textWrap: 'pretty',
      marginTop: 4
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--text-label-3-font-family)',
      fontSize: 'var(--text-label-3-font-size)',
      lineHeight: 'var(--text-label-3-line-height)',
      letterSpacing: 'var(--text-label-3-letter-spacing)',
      color: 'rgba(255,255,255,.82)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--font-weight-medium)'
    }
  }, series), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--font-weight-regular)'
    }
  }, " \u2022 ", date))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: row ? 'flex-start' : 'center',
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: cover,
    alt: "",
    style: {
      display: 'block',
      width: row ? 120 : '62%',
      aspectRatio: '1',
      objectFit: 'cover',
      borderRadius: 10
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: 'var(--text-label-3-font-family)',
      fontSize: 'var(--text-label-3-font-size)',
      lineHeight: 'var(--text-label-3-line-height)',
      letterSpacing: 'var(--text-label-3-letter-spacing)',
      fontWeight: 'var(--font-weight-regular)',
      color: 'rgba(255,255,255,.9)'
    }
  }, duration), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Enregistrer",
    "aria-pressed": saved,
    onPointerDown: e => e.stopPropagation(),
    onClick: () => setSaved(v => !v),
    style: iconBtn
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: saved ? 'Saved' : 'Save',
    size: 22
  })), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Ajouter \xE0 la playlist",
    "aria-pressed": listed,
    onPointerDown: e => e.stopPropagation(),
    onClick: () => setListed(v => !v),
    style: iconBtn
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: listed ? 'RemovePlaylist' : 'AddPlaylist',
    size: 22
  })), /*#__PURE__*/React.createElement("span", {
    onPointerDown: e => e.stopPropagation(),
    style: {
      display: 'flex',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    iconOnly: true,
    size: "md",
    "aria-label": playing ? 'Pause' : 'Écouter',
    onClick: () => setPlaying(v => !v),
    leftIcon: /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
      name: playing ? 'Pause' : 'Audio',
      size: 20
    })
  }))));
}
Object.assign(__ds_scope, { PodcastCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/PodcastCard.jsx", error: String((e && e.message) || e) }); }

// components/data-display-kit/VideoCard.jsx
try { (() => {
const STILL = '../../assets/images/video-3.jpg';

/** Vertical video tile: full-bleed still, play + duration pill, frosted title panel with bookmark. */
function VideoCard(_p = {}) {
  const {
    title = "«On ne peut pas concevoir d'adaptation au changement climatique sans réduction des émissions de gaz à effet de serre»",
    duration = '3:26',
    still = STILL,
    style
  } = _p;
  const [saved, setSaved] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const stop = e => e.stopPropagation();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '320/440',
      borderRadius: 0,
      overflow: 'hidden',
      background: '#1B1915',
      boxShadow: 'var(--shadow-base)',
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: still,
    alt: "",
    draggable: false,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px 12px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": playing ? 'Pause' : 'Lire la vidéo',
    "aria-pressed": playing,
    onPointerDown: stop,
    onClick: () => setPlaying(v => !v),
    style: {
      height: 40,
      padding: '0 14px 0 10px',
      gap: 6,
      borderRadius: 999,
      border: 0,
      background: 'rgba(60,58,54,.72)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      color: 'var(--content-static-light)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      font: '500 14px/1 "General Sans",sans-serif'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: playing ? 'Pause' : 'Play',
    size: 20
  }), /*#__PURE__*/React.createElement("span", null, duration))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 18px 14px',
      background: 'rgba(20,18,14,.52)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--text-heading-3-font-family)',
      fontWeight: 'var(--font-weight-medium)',
      fontSize: 'var(--text-heading-3-font-size)',
      lineHeight: 'var(--text-heading-3-line-height)',
      letterSpacing: 'var(--text-heading-3-letter-spacing)',
      color: 'var(--content-static-light)',
      textWrap: 'pretty'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Enregistrer",
    "aria-pressed": saved,
    onPointerDown: stop,
    onClick: () => setSaved(v => !v),
    style: {
      alignSelf: 'flex-end',
      width: 44,
      height: 44,
      border: 0,
      background: 'transparent',
      color: 'var(--content-static-light)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: -10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: saved ? 'Saved' : 'Save',
    size: 22
  })))));
}
Object.assign(__ds_scope, { VideoCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/VideoCard.jsx", error: String((e && e.message) || e) }); }

// components/kit/Alert.jsx
try { (() => {
// Le Temps Alert — dismissible inline alert (Figma Feedback/Alert). Severity-coloured, token-wired.
const {
  useState
} = React;
const ICONS = {
  error: "M12.0196 3.86307C9.0856 3.86307 6.42545 5.42786 4.9389 7.93153C3.49146 10.4743 3.49146 13.5648 4.9389 16.0685C6.42545 18.6112 9.0856 20.1369 12.0196 20.1369C14.9144 20.1369 17.5746 18.6112 19.0611 16.0685C20.5086 13.5648 20.5086 10.4743 19.0611 7.93153C17.5746 5.42786 14.9144 3.86307 12.0196 3.86307ZM12.0196 22.0147C8.42056 22.0147 5.1345 20.1369 3.33498 17.0073C1.53547 13.9169 1.53547 10.1222 3.33498 6.99266C5.1345 3.90219 8.42056 1.98532 12.0196 1.98532C15.5795 1.98532 18.8655 3.90219 20.6651 6.99266C22.4646 10.1222 22.4646 13.9169 20.6651 17.0073C18.8655 20.1369 15.5795 22.0147 12.0196 22.0147ZM12.0196 6.99266C12.5281 6.99266 12.9585 7.42297 12.9585 7.93153V12.3129C12.9585 12.8606 12.5281 13.2518 12.0196 13.2518C11.4719 13.2518 11.0807 12.8606 11.0807 12.3129V7.93153C11.0807 7.42297 11.4719 6.99266 12.0196 6.99266ZM13.2714 15.7555C13.2714 16.4596 12.6846 17.0073 12.0196 17.0073C11.3154 17.0073 10.7677 16.4596 10.7677 15.7555C10.7677 15.0905 11.3154 14.5037 12.0196 14.5037C12.6846 14.5037 13.2714 15.0905 13.2714 15.7555Z",
  success: "M21.392 6.77529C21.7441 7.16649 21.7441 7.75328 21.392 8.10536L11.0644 18.433C10.6732 18.8242 10.0864 18.8242 9.7343 18.433L4.414 13.1127C4.02281 12.7606 4.02281 12.1738 4.414 11.8217C4.76608 11.4305 5.35288 11.4305 5.70496 11.8217L10.3602 16.477L20.0619 6.77529C20.414 6.42321 21.0008 6.42321 21.3529 6.77529H21.392Z",
  warning: "M12.7017 6.19835L4.95599 18.9123C4.87775 19.0296 4.87775 19.1079 4.87775 19.2252C4.87775 19.5382 5.11247 19.7729 5.42543 19.7729H20.5648C20.8778 19.7729 21.1516 19.5382 21.1516 19.2252C21.1516 19.1079 21.1125 19.0296 21.0342 18.9123L13.2885 6.19835C13.2494 6.08099 13.132 6.00275 13.0147 6.00275C12.8582 6.00275 12.78 6.08099 12.7017 6.19835ZM11.0978 5.22035C11.489 4.55532 12.2323 4.125 13.0147 4.125C13.7579 4.125 14.5012 4.55532 14.8924 5.22035L22.6381 17.9343C22.8729 18.3255 23.0293 18.7558 23.0293 19.2252C23.0293 20.5553 21.934 21.6507 20.5648 21.6507H5.42543C4.09535 21.6507 3 20.5553 3 19.2252C3 18.7558 3.11736 18.3255 3.35208 17.9343L11.0978 5.22035ZM14.2665 17.2693C14.2665 17.9734 13.6797 18.5211 13.0147 18.5211C12.3105 18.5211 11.7628 17.9734 11.7628 17.2693C11.7628 16.6042 12.3105 16.0174 13.0147 16.0174C13.6797 16.0174 14.2665 16.6042 14.2665 17.2693ZM13.9535 10.0712V13.8267C13.9535 14.3744 13.5232 14.7656 13.0147 14.7656C12.467 14.7656 12.0758 14.3744 12.0758 13.8267V10.0712C12.0758 9.56265 12.467 9.13234 13.0147 9.13234C13.5232 9.13234 13.9535 9.56265 13.9535 10.0712Z",
  info: "M13.0342 4.87775C10.1002 4.87775 7.4401 6.44254 5.95355 8.94621C4.50611 11.489 4.50611 14.5795 5.95355 17.0831C7.4401 19.6259 10.1002 21.1516 13.0342 21.1516C15.9291 21.1516 18.5892 19.6259 20.0758 17.0831C21.5232 14.5795 21.5232 11.489 20.0758 8.94621C18.5892 6.44254 15.9291 4.87775 13.0342 4.87775ZM13.0342 23.0293C9.43521 23.0293 6.14914 21.1516 4.34963 18.022C2.55012 14.9315 2.55012 11.1369 4.34963 8.00734C6.14914 4.91687 9.43521 3 13.0342 3C16.5941 3 19.8802 4.91687 21.6797 8.00734C23.4792 11.1369 23.4792 14.9315 21.6797 18.022C19.8802 21.1516 16.5941 23.0293 13.0342 23.0293ZM11.4694 16.1443H12.4083V13.6406H11.4694C10.9218 13.6406 10.5306 13.2494 10.5306 12.7017C10.5306 12.1932 10.9218 11.7628 11.4694 11.7628H13.3472C13.8557 11.7628 14.2861 12.1932 14.2861 12.7017V16.1443H14.599C15.1076 16.1443 15.5379 16.5746 15.5379 17.0831C15.5379 17.6308 15.1076 18.022 14.599 18.022H11.4694C10.9218 18.022 10.5306 17.6308 10.5306 17.0831C10.5306 16.5746 10.9218 16.1443 11.4694 16.1443ZM13.0342 10.511C12.3301 10.511 11.7824 9.96333 11.7824 9.25917C11.7824 8.59413 12.3301 8.00734 13.0342 8.00734C13.6993 8.00734 14.2861 8.59413 14.2861 9.25917C14.2861 9.96333 13.6993 10.511 13.0342 10.511Z"
};
const CLOSE = "M5 5l10 10M15 5L5 15";
function Alert(_p = {}) {
  const p = {
    variant: "info",
    title: "Information",
    message: "Lorem ipsum dolor sit amet.",
    dismissible: true,
    ..._p
  };
  const [open, setOpen] = useState(true);
  if (!open) return null;
  const v = p.variant;
  const bg = {
    error: 'var(--background-error)',
    success: 'var(--background-success)',
    warning: 'var(--background-warning, #F6ECDF)',
    info: 'var(--background-info, #DDEAF1)'
  }[v];
  const accent = {
    error: 'var(--content-error)',
    success: 'var(--content-success)',
    warning: 'var(--content-warning)',
    info: 'var(--content-info)'
  }[v];
  const border = {
    error: 'var(--border-error, var(--content-error))',
    success: 'var(--border-success, var(--content-success))',
    warning: 'var(--border-warning)',
    info: 'var(--border-info)'
  }[v];
  return /*#__PURE__*/React.createElement("div", {
    role: "alert",
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'flex-start',
      width: 380,
      boxSizing: 'border-box',
      padding: '14px 14px 14px 16px',
      borderRadius: 4,
      background: bg,
      boxShadow: '0px 4px 20px 0px rgba(0,0,0,0.08)',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      color: accent,
      display: 'flex',
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: ICONS[v]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexGrow: 1,
      minWidth: 0
    }
  }, p.title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 14px/18px "General Sans", sans-serif',
      color: 'var(--content-base-enable)'
    }
  }, p.title), p.message && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/18px "General Sans", sans-serif',
      color: 'var(--content-secondary-enable)',
      marginTop: 2
    }
  }, p.message)), p.dismissible && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(false),
    "aria-label": "Fermer",
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      border: 0,
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      color: 'var(--content-secondary-enable)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: CLOSE
  }))));
}
Object.assign(__ds_scope, { Alert, __ds_default_components_kit_Alert_15cqgsp: Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Alert.jsx", error: String((e && e.message) || e) }); }

// components/kit/ArrowRight2.jsx
try { (() => {
// figma node: 4:522 ArrowRight
function ArrowRight2(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 20,
      height: 20,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--content-base-enable)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 15.750,
    height: 13.509,
    viewBox: "0 0 15.750 13.509",
    fill: "none",
    style: {
      position: "relative",
      width: 15.75,
      height: 13.509,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 15.469 7.37 L 9.281 13.276 C 8.93 13.592 8.402 13.592 8.086 13.241 C 7.77 12.889 7.77 12.362 8.121 12.046 L 12.797 7.581 L 0.844 7.581 C 0.352 7.581 0 7.229 0 6.737 C 0 6.28 0.352 5.893 0.844 5.893 L 12.797 5.893 L 8.121 1.464 C 7.77 1.147 7.77 0.585 8.086 0.268 C 8.402 -0.083 8.965 -0.083 9.281 0.233 L 15.469 6.139 C 15.645 6.315 15.75 6.526 15.75 6.737 C 15.75 6.983 15.645 7.194 15.469 7.37 Z",
    fill: "currentColor",
    fillRule: "evenodd"
  })));
}
Object.assign(__ds_scope, { ArrowRight2, __ds_default_components_kit_ArrowRight2_4d8xxo: ArrowRight2 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/ArrowRight2.jsx", error: String((e && e.message) || e) }); }

// components/kit/Checkbox.jsx
try { (() => {
// Le Temps Checkbox — interactive checkbox (Figma Data-inputs/Checkbox).
// 20px square, radius 2, white check when selected. Wired to theme tokens.
const {
  useState
} = React;
const CHECK = "M 10.363 0.158 C 10.574 0.393 10.574 0.745 10.363 0.956 L 4.166 7.153 C 3.932 7.388 3.579 7.388 3.368 7.153 L 0.176 3.961 C -0.059 3.75 -0.059 3.398 0.176 3.186 C 0.387 2.952 0.739 2.952 0.951 3.186 L 3.744 5.979 L 9.565 0.158 C 9.776 -0.053 10.128 -0.053 10.339 0.158 Z";
function Checkbox(_p = {}) {
  const p = {
    defaultSelected: false,
    disabled: false,
    isError: false,
    label: "Se connecter",
    ..._p
  };
  const controlled = p.selected !== undefined;
  const [on, setOn] = useState(p.defaultSelected);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const selected = controlled ? p.selected : on;
  const disabled = p.disabled,
    err = p.isError;
  const toggle = e => {
    if (disabled) return;
    const n = !selected;
    if (!controlled) setOn(n);
    p.onChange && p.onChange(n, e);
  };
  const halo = !disabled && (hover || focus);
  let bg = 'transparent',
    border,
    check;
  if (disabled) {
    border = 'var(--border-disable)';
    bg = selected ? 'var(--background-disable)' : 'transparent';
    check = 'var(--content-disable)';
  } else if (err) {
    border = 'var(--content-error)';
    bg = selected ? 'var(--background-error)' : 'transparent';
    check = 'var(--content-error)';
  } else {
    border = 'var(--content-base-enable)';
    bg = selected ? 'var(--content-base-enable)' : 'transparent';
    check = 'var(--content-invert-enable)';
  }
  const labelColor = disabled ? 'var(--content-disable)' : err ? 'var(--content-error)' : 'var(--content-base-enable)';
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "checkbox",
    "aria-checked": selected,
    disabled: disabled,
    onClick: toggle,
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    className: p.className,
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      background: 'none',
      border: 0,
      padding: '12px 0',
      font: 'inherit',
      outline: 'none',
      cursor: disabled ? 'default' : 'pointer',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, halo && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: -10,
      top: -10,
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--background-base-hover)',
      opacity: focus ? 1 : 0.5
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      borderRadius: 2,
      flexShrink: 0,
      background: bg,
      boxShadow: `inset 0 0 0 1px ${border}`,
      transition: 'box-shadow 120ms ease, background 120ms ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, selected && /*#__PURE__*/React.createElement("svg", {
    width: 12,
    height: 12,
    viewBox: "0 0 11.259 11.259",
    fill: "none",
    style: {
      color: check
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: CHECK,
    fill: "currentColor",
    transform: "translate(0.3 1.4)"
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans", sans-serif',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: '18px',
      color: labelColor
    }
  }, p.label));
}
Object.assign(__ds_scope, { Checkbox, __ds_default_components_kit_Checkbox_1un6kwo: Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/kit/Close.jsx
try { (() => {
// figma node: 4:528 Close
function Close(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 20,
      height: 20,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--content-base-enable)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 11.259,
    height: 11.259,
    viewBox: "0 0 11.259 11.259",
    fill: "none",
    style: {
      position: "relative",
      width: 11.259,
      height: 11.259,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 11.021 1.433 L 6.803 5.651 L 10.986 9.835 C 11.338 10.151 11.338 10.679 10.986 10.995 C 10.67 11.347 10.143 11.347 9.826 10.995 L 5.607 6.812 L 1.424 10.995 C 1.107 11.347 0.58 11.347 0.264 10.995 C -0.088 10.679 -0.088 10.151 0.264 9.8 L 4.447 5.616 L 0.264 1.433 C -0.088 1.116 -0.088 0.589 0.264 0.237 C 0.58 -0.079 1.107 -0.079 1.459 0.237 L 5.643 4.456 L 9.826 0.272 C 10.143 -0.079 10.67 -0.079 11.021 0.272 C 11.338 0.589 11.338 1.116 11.021 1.433 Z",
    fill: "currentColor",
    fillRule: "evenodd"
  })));
}
Object.assign(__ds_scope, { Close, __ds_default_components_kit_Close_15e5jc7: Close });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Close.jsx", error: String((e && e.message) || e) }); }

// components/kit/DatePicker.jsx
try { (() => {
// Le Temps DatePicker — interactive date field with a custom, token-styled
// calendar popover (Figma Data-inputs/Date picker). Click anywhere to open.
const {
  useState,
  useRef,
  useEffect
} = React;
const CAL = "M6 2v2M14 2v2M3 6h14M4 4h12a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z";
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const DOW = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const fmt = d => d ? `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}` : '';
function sameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function DatePicker(_p = {}) {
  const p = {
    label: "Date",
    supportingText: "",
    disabled: false,
    isError: false,
    ..._p
  };
  const [sel, setSel] = useState(p.defaultValue ? new Date(p.defaultValue) : null);
  const [view, setView] = useState(sel || new Date(2026, 0, 1));
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(false);
  const [hover, setHover] = useState(false);
  const ref = useRef(null);
  const disabled = p.disabled,
    err = p.isError;
  useEffect(() => {
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  let ring = 'var(--border-tertiary-enable)';
  if (disabled) ring = 'var(--border-disable)';else if (err) ring = 'var(--content-error)';else if (open || focus) ring = 'var(--border-base-enable)';else if (hover) ring = 'var(--content-base-enable)';
  const y = view.getFullYear(),
    m = view.getMonth();
  const first = new Date(y, m, 1);
  const startDow = (first.getDay() + 6) % 7; // Monday-first
  const days = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startDow; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(y, m, d));
  const pick = d => {
    setSel(d);
    setOpen(false);
    p.onChange && p.onChange(fmt(d), d);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: 260,
      position: 'relative',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 4px',
      font: '500 12px/16px "General Sans", sans-serif',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)'
    }
  }, p.label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      height: 44,
      width: '100%',
      borderRadius: 2,
      padding: '0 12px',
      boxSizing: 'border-box',
      textAlign: 'left',
      border: 0,
      outline: 'none',
      background: disabled ? 'var(--background-disable)' : 'var(--background-base-enable)',
      boxShadow: `0 0 0 ${open || focus ? 2 : 1}px ${ring}`,
      transition: 'box-shadow 120ms ease',
      cursor: disabled ? 'default' : 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      color: 'var(--content-secondary-enable)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: CAL
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      font: '400 15px/20px "General Sans", sans-serif',
      color: sel ? 'var(--content-base-enable)' : 'var(--content-disable)'
    }
  }, sel ? fmt(sel) : 'jj.mm.aaaa')), open && !disabled && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 4px)',
      left: 0,
      zIndex: 30,
      width: 280,
      boxSizing: 'border-box',
      background: 'var(--background-base-enable)',
      borderRadius: 6,
      padding: 12,
      boxShadow: '0 0 0 1px var(--border-tertiary-enable), 0 8px 30px rgba(0,0,0,.18)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setView(new Date(y, m - 1, 1)),
    style: navBtn
  }, "\u2039"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '600 14px "General Sans", sans-serif',
      color: 'var(--content-base-enable)',
      textTransform: 'capitalize'
    }
  }, MONTHS[m], " ", y), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setView(new Date(y, m + 1, 1)),
    style: navBtn
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      gap: 2
    }
  }, DOW.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 28,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: '600 11px "General Sans", sans-serif',
      color: 'var(--content-secondary-enable)'
    }
  }, d)), cells.map((d, i) => d ? /*#__PURE__*/React.createElement(DayCell, {
    key: i,
    d: d,
    selected: sameDay(d, sel),
    onPick: pick
  }) : /*#__PURE__*/React.createElement("div", {
    key: i
  })))), p.supportingText && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 0',
      font: '400 12px/16px "General Sans", sans-serif',
      color: err ? 'var(--content-error)' : 'var(--content-secondary-enable)'
    }
  }, p.supportingText));
}
const navBtn = {
  width: 28,
  height: 28,
  border: 0,
  borderRadius: 6,
  background: 'transparent',
  cursor: 'pointer',
  fontSize: 18,
  lineHeight: 1,
  color: 'var(--content-base-enable)'
};
function DayCell({
  d,
  selected,
  onPick
}) {
  const [h, setH] = useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onPick(d),
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setH(true); },
    onMouseLeave: () => setH(false),
    style: {
      height: 32,
      border: 0,
      borderRadius: 6,
      cursor: 'pointer',
      font: (selected ? '600 ' : '400 ') + '13px "General Sans", sans-serif',
      color: 'var(--content-base-enable)',
      background: selected || h ? 'var(--background-secondary-enable)' : 'transparent',
      transition: 'background 100ms ease'
    }
  }, d.getDate());
}
Object.assign(__ds_scope, { DatePicker, __ds_default_components_kit_DatePicker_1ixcsp9: DatePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/DatePicker.jsx", error: String((e && e.message) || e) }); }

// components/kit/FileInput.jsx
try { (() => {
// Le Temps FileInput — interactive file picker / dropzone (Figma Data-inputs/File Input).
const {
  useState,
  useRef
} = React;
const UPLOAD = "M10 2.5l4 4-1.06 1.06L10.75 5.4V13h-1.5V5.4L7.06 7.56 6 6.5l4-4ZM3.5 13.5V16h13v-2.5H18V16a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 16v-2.5h1.5Z";
function FileInput(_p = {}) {
  const p = {
    label: "Pièce jointe",
    supportingText: "PDF, JPG — max 5 Mo",
    buttonText: "Choisir un fichier",
    disabled: false,
    isError: false,
    ..._p
  };
  const [name, setName] = useState(p.fileName || "");
  const [over, setOver] = useState(false);
  const ref = useRef(null);
  const disabled = p.disabled,
    err = p.isError;
  const ring = disabled ? 'var(--border-disable)' : err ? 'var(--content-error)' : over ? 'var(--border-base-enable)' : 'var(--border-tertiary-enable)';
  const pick = f => {
    if (!f) return;
    setName(f.name);
    p.onChange && p.onChange(f);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: 260,
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 4px',
      font: '500 12px/16px "General Sans", sans-serif',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)'
    }
  }, p.label), /*#__PURE__*/React.createElement("div", {
    onClick: () => !disabled && ref.current && ref.current.click(),
    onDragOver: e => {
      e.preventDefault();
      if (!disabled) setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: e => {
      e.preventDefault();
      setOver(false);
      if (!disabled) pick(e.dataTransfer.files[0]);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      padding: '18px 16px',
      borderRadius: 4,
      boxSizing: 'border-box',
      textAlign: 'center',
      cursor: disabled ? 'default' : 'pointer',
      background: disabled ? 'var(--background-disable)' : over ? 'var(--background-secondary-enable)' : 'var(--background-base-enable)',
      boxShadow: `0 0 0 ${over ? 2 : 1}px ${ring}`,
      transition: 'box-shadow 120ms ease, background 120ms ease'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      color: disabled ? 'var(--content-disable)' : 'var(--content-secondary-enable)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: UPLOAD
  }))), name ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: '600 14px/18px "General Sans", sans-serif',
      color: 'var(--content-base-enable)'
    }
  }, name) : /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 34,
      padding: '0 14px',
      borderRadius: 9999,
      background: disabled ? 'var(--background-disable)' : 'var(--background-secondary-enable)',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)',
      font: '600 14px "General Sans", sans-serif'
    }
  }, p.buttonText), !name && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 12px/16px "General Sans", sans-serif',
      color: 'var(--content-secondary-enable)'
    }
  }, "ou glisser-d\xE9poser"), /*#__PURE__*/React.createElement("input", {
    ref: ref,
    type: "file",
    hidden: true,
    disabled: disabled,
    onChange: e => pick(e.target.files[0])
  })), p.supportingText && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 0',
      font: '400 12px/16px "General Sans", sans-serif',
      color: err ? 'var(--content-error)' : 'var(--content-secondary-enable)'
    }
  }, p.supportingText));
}
Object.assign(__ds_scope, { FileInput, __ds_default_components_kit_FileInput_ptu4jl: FileInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/FileInput.jsx", error: String((e && e.message) || e) }); }

// components/kit/PictoAudio.jsx
try { (() => {
// figma node: 4:531 Picto/Audio
function PictoAudio(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 30,
      height: 30,
      overflow: "hidden",
      position: "relative",
      color: "var(--background-invert-enable)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 28,
    height: 27.750,
    viewBox: "0 0 28 27.750",
    fill: "none",
    style: {
      position: "absolute",
      left: 1,
      top: 1,
      width: 28,
      height: 27.75
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 27.5 17.89 L 27.5 13.5 C 27.5 6.06 21.44 0 14 0 C 6.56 0 0.5 6.06 0.5 13.5 L 0.5 17.89 C 0.2 18.06 0 18.38 0 18.75 L 0 23.75 C 0 24.3 0.45 24.75 1 24.75 L 3.03 24.75 C 3.25 26.44 4.69 27.75 6.44 27.75 L 8 27.75 C 8.55 27.75 9 27.3 9 26.75 L 9 15.75 C 9 15.2 8.55 14.75 8 14.75 L 6.44 14.75 C 4.69 14.75 3.25 16.06 3.03 17.75 L 1.5 17.75 L 1.5 13.5 C 1.5 6.61 7.11 1 14 1 C 20.89 1 26.5 6.61 26.5 13.5 L 26.5 17.75 L 24.97 17.75 C 24.75 16.06 23.31 14.75 21.56 14.75 L 20 14.75 C 19.45 14.75 19 15.2 19 15.75 L 19 26.75 C 19 27.3 19.45 27.75 20 27.75 L 21.56 27.75 C 23.31 27.75 24.75 26.44 24.97 24.75 L 27 24.75 C 27.55 24.75 28 24.3 28 23.75 L 28 18.75 C 28 18.38 27.8 18.06 27.5 17.89 Z M 4 18.2 C 4 16.85 5.1 15.75 6.44 15.75 L 8 15.75 L 8 26.75 L 6.44 26.75 C 5.1 26.75 4 25.66 4 24.31 L 4 18.2 Z M 3 18.75 L 3 23.75 L 1 23.75 L 1 18.75 L 3 18.75 Z M 24 24.31 C 24 25.66 22.9 26.75 21.56 26.75 L 20 26.75 L 20 15.75 L 21.56 15.75 C 22.9 15.75 24 16.85 24 18.2 L 24 24.31 Z M 27 23.75 L 25 23.75 L 25 18.75 L 27 18.75 L 27 23.75 Z",
    fill: "currentColor",
    fillRule: "evenodd"
  })));
}
Object.assign(__ds_scope, { PictoAudio, __ds_default_components_kit_PictoAudio_1dfk00y: PictoAudio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/PictoAudio.jsx", error: String((e && e.message) || e) }); }

// components/kit/Popover.jsx
try { (() => {
// Le Temps Popover — coach-mark / tooltip box (Figma "Popover box").
// Title + supporting text + footer (step counter, skip / next actions), with an
// arrow on the side facing the anchor. Colours from the DS tokens only.
const {
  useState
} = React;
const ARROW = 'polygon(50% 0, 0 100%, 100% 100%)';
function arrowStyle(position, arrowPosition, arrowOffset) {
  const s = {
    position: 'absolute',
    width: 17,
    height: 8.5,
    background: 'var(--background-base-enable)',
    clipPath: ARROW
  };
  const off = typeof arrowOffset === 'number';
  const along = off ? {
    left: arrowOffset - 8.5
  } : arrowPosition === 'start' ? {
    left: 20
  } : arrowPosition === 'end' ? {
    right: 20
  } : {
    left: '50%',
    transform: 'translateX(-50%)'
  };
  const alongV = off ? {
    top: arrowOffset - 8.5
  } : arrowPosition === 'start' ? {
    top: 20
  } : arrowPosition === 'end' ? {
    bottom: 20
  } : {
    top: '50%',
    transform: 'translateY(-50%)'
  };
  if (position === 'bottom') return {
    ...s,
    ...along,
    top: -8,
    transform: `${along.transform || ''}`.trim() || undefined
  };
  if (position === 'top') return {
    ...s,
    ...along,
    bottom: -8,
    rotate: '180deg'
  };
  if (position === 'right') return {
    ...s,
    ...alongV,
    left: -12,
    width: 8.5,
    height: 17,
    clipPath: 'polygon(0 50%, 100% 0, 100% 100%)'
  };
  return {
    ...s,
    ...alongV,
    right: -12,
    width: 8.5,
    height: 17,
    clipPath: 'polygon(100% 50%, 0 0, 0 100%)'
  };
}
function Pill({
  variant,
  children,
  onClick
}) {
  const [h, setH] = useState(false);
  const primary = variant === 'primary';
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setH(true); },
    onMouseLeave: () => setH(false),
    style: {
      border: 0,
      borderRadius: 9999,
      cursor: 'pointer',
      minHeight: 44,
      padding: '0 20px',
      whiteSpace: 'nowrap',
      font: '600 14px/18px var(--lt-font-sans, "General Sans"), sans-serif',
      background: primary ? h ? 'var(--background-primary-hover)' : 'var(--background-primary-enable)' : h ? 'var(--background-secondary-hover)' : 'var(--background-secondary-enable)',
      color: primary ? 'var(--content-invert-enable)' : 'var(--content-base-enable)',
      transition: 'background 120ms ease'
    }
  }, children);
}
function Popover(_p = {}) {
  const p = {
    title: 'Mes contenus',
    text: 'Retrouvez tous vos contenus sauvegardés en un seul endroit.',
    step: 1,
    total: 4,
    showSteps: true,
    skipLabel: 'Passer',
    nextLabel: 'Suivant',
    position: 'bottom',
    arrowPosition: 'center',
    arrowOffset: null,
    width: 343,
    image: null,
    imageAlt: '',
    ..._p
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-label": p.title,
    className: p.className,
    style: {
      position: 'relative',
      boxSizing: 'border-box',
      width: p.width,
      maxWidth: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: 16,
      borderRadius: 8,
      background: 'var(--background-base-enable)',
      boxShadow: '0px 2px 4px -2px rgba(0,0,0,0.1), 0px 4px 6px -1px rgba(0,0,0,0.1)',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: arrowStyle(p.position, p.arrowPosition, p.arrowOffset)
  }), p.title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 16px/20px var(--lt-font-sans, "General Sans"), sans-serif',
      color: 'var(--content-base-enable)'
    }
  }, p.title), (p.children || p.text) && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 16px/22px var(--lt-font-sans, "General Sans"), sans-serif',
      color: 'var(--content-secondary-enable)',
      textWrap: 'pretty'
    }
  }, p.children || p.text), p.image && /*#__PURE__*/React.createElement("img", {
    src: p.image,
    alt: p.imageAlt || '',
    style: {
      display: 'block',
      width: '100%',
      borderRadius: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      minHeight: 44
    }
  }, p.showSteps ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 2,
      font: '600 16px/20px var(--lt-font-sans, "General Sans"), sans-serif',
      color: 'var(--content-base-enable)'
    }
  }, /*#__PURE__*/React.createElement("span", null, p.step), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--content-tertiary-enable)'
    }
  }, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--content-tertiary-enable)'
    }
  }, p.total)) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center'
    }
  }, p.skipLabel && /*#__PURE__*/React.createElement(Pill, {
    variant: "secondary",
    onClick: p.onSkip
  }, p.skipLabel), p.nextLabel && /*#__PURE__*/React.createElement(Pill, {
    variant: "primary",
    onClick: p.onNext
  }, p.nextLabel))));
}
Object.assign(__ds_scope, { Popover, __ds_default_components_kit_Popover_131yjq4: Popover });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Popover.jsx", error: String((e && e.message) || e) }); }

// components/kit/Radio.jsx
try { (() => {
// Le Temps Radio — interactive radio option (Figma Data-inputs/Radio).
// 20px circle, 12px inner dot. Wired to theme tokens. Native hover/focus + click.
const {
  useState,
  useRef
} = React;
function Radio(_p = {}) {
  const p = {
    defaultSelected: false,
    disabled: false,
    isError: false,
    label: "J'accepte",
    name: undefined,
    ..._p
  };
  const controlled = p.selected !== undefined;
  const [on, setOn] = useState(p.defaultSelected);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const ref = useRef(null);
  const selected = controlled ? p.selected : on;
  const disabled = p.disabled;
  const color = disabled ? 'var(--content-disable)' : p.isError ? 'var(--content-error)' : 'var(--content-base-enable)';
  // Focus ring only on keyboard focus (:focus-visible) — a mouse/touch click
  // settles straight back to the enabled resting state, so it works on mobile.
  const onFocus = () => {
    const el = ref.current;
    setFocus(!!(el && el.matches(':focus-visible')));
  };
  const pick = e => {
    if (disabled) return;
    if (!controlled) setOn(true);
    p.onChange && p.onChange(true, e);
  };
  const ringColor = p.isError ? 'var(--content-error)' : 'var(--content-primary-enable, #0a5cff)';
  return /*#__PURE__*/React.createElement("button", {
    ref: ref,
    type: "button",
    role: "radio",
    "aria-checked": selected,
    disabled: disabled,
    name: p.name,
    onClick: pick,
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    onFocus: onFocus,
    onBlur: () => setFocus(false),
    className: p.className,
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      background: 'none',
      border: 0,
      padding: '10px 0',
      font: 'inherit',
      outline: 'none',
      cursor: disabled ? 'default' : 'pointer',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, hover && !disabled && !focus && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: -10,
      top: -10,
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--background-base-hover)',
      opacity: 0.5
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      borderRadius: '50%',
      flexShrink: 0,
      boxShadow: focus ? `inset 0 0 0 1px ${color}, 0 0 0 2px var(--background-page-base), 0 0 0 4px ${ringColor}, 0 2px 6px rgba(0,0,0,.18)` : `inset 0 0 0 1px ${color}`,
      transition: 'box-shadow 120ms ease'
    }
  }, selected && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 4,
      top: 4,
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: color
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans", sans-serif',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: '18px',
      color
    }
  }, p.label));
}
Object.assign(__ds_scope, { Radio, __ds_default_components_kit_Radio_15oi2rk: Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Radio.jsx", error: String((e && e.message) || e) }); }

// components/app-kit/PaywallApp.jsx
try { (() => {
const ROOT = (() => {
  if (typeof document === 'undefined') return '';
  const s = [...document.querySelectorAll('script[src]')].map(n => n.getAttribute('src')).find(v => /_ds_bundle\.js$/.test(v));
  return s ? s.replace(/_ds_bundle\.js$/, '') : '../../';
})();
const VISUAL = ROOT + 'components/data-display-kit/assets/paywall-app-visual.png';
const sans = '"General Sans", -apple-system, sans-serif';
const DEFAULT_FEATURES = ['Accès illimité à tous nos contenus', 'Édition du journal numérisé (ePaper) dès 22h la veille', 'Partage de 5 articles par mois avec vos proches', 'Programme Privilèges : rabais et exclusivités'];
const DEFAULT_OFFERS = [{
  id: 'monthly',
  badge: '14 jours d’essai',
  name: 'Abonnement digital',
  price: 'Puis CHF 30.- / mois',
  note: 'Sans engagement.'
}, {
  id: 'yearly',
  name: 'Abonnement digital annuel',
  price: 'CHF 330.- / an,',
  note: 'Renouvellement automatique.'
}];

/** Paywall (app): subscription modal built from DS parts — static visual, Glyph checklist, Radio offers with BadgeOffer, Buttons. */
function PaywallApp(_p = {}) {
  const {
    title = 'L’actualité Suisse et internationale',
    image = VISUAL,
    features = DEFAULT_FEATURES,
    offers = DEFAULT_OFFERS,
    defaultOffer,
    ctaLabel = 'J’en profite !',
    loginLabel = 'Déjà un compte? Me connecter',
    restoreLabel = 'Restaurer mon abonnement',
    laterLabel = 'Plus tard',
    onSubscribe,
    onLogin,
    onRestore,
    onLater,
    onSelect,
    style
  } = _p;
  const [sel, setSel] = React.useState(defaultOffer ?? offers[0]?.id);
  const pick = id => {
    setSel(id);
    onSelect && onSelect(id);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 390,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--background-base-enable)',
      fontFamily: sans,
      color: 'var(--content-base-enable)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      paddingBottom: 232
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--background-secondary-enable)',
      padding: '16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }
  }, title ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 26,
      lineHeight: '28px',
      textAlign: 'center',
      padding: '0 16px',
      textWrap: 'balance'
    }
  }, title) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 140,
      alignSelf: 'stretch',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    draggable: false,
    style: {
      width: 240,
      height: 160,
      objectFit: 'contain',
      display: 'block'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      padding: '0 16px'
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      display: 'flex',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: "Check",
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      fontSize: 16,
      lineHeight: '20px'
    }
  }, f)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'center',
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, offers.map(o => {
    const on = o.id === sel;
    return /*#__PURE__*/React.createElement("div", {
      key: o.id,
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end'
      }
    }, o.badge ? /*#__PURE__*/React.createElement(__ds_scope.BadgeOffer, {
      state: "primary",
      size: "md",
      label: o.badge,
      style: {
        marginBottom: -3,
        position: 'relative',
        zIndex: 1,
        borderRadius: '4px 4px 0 0'
      }
    }) : null, /*#__PURE__*/React.createElement("div", {
      onClick: () => pick(o.id),
      style: {
        alignSelf: 'stretch',
        cursor: 'pointer',
        borderRadius: 4,
        padding: 8,
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        background: on ? 'var(--background-secondary-hover)' : 'transparent',
        boxShadow: on ? 'inset 0 0 0 3px var(--background-offer-enable)' : 'inset 0 0 0 1px var(--border-secondary-enable)',
        transition: 'background 120ms ease, box-shadow 120ms ease'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Radio, {
      selected: on,
      label: "",
      name: "paywall-offer",
      onChange: () => pick(o.id),
      style: {
        gap: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        flexGrow: 1
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        fontSize: 16,
        lineHeight: '20px'
      }
    }, o.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 500,
        fontSize: 16,
        lineHeight: '20px'
      }
    }, o.price), o.note ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        lineHeight: '16px'
      }
    }, o.note) : null)));
  })), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    onClick: onRestore
  }, restoreLabel))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 0,
      marginTop: -232,
      height: 232,
      boxSizing: 'border-box',
      padding: '16px 16px 8px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      gap: 16,
      background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, var(--background-base-enable) 24%)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    fullWidth: true,
    onClick: onSubscribe
  }, ctaLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    fullWidth: true,
    onClick: onLogin
  }, loginLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    fullWidth: true,
    onClick: onLater
  }, laterLabel)));
}
Object.assign(__ds_scope, { PaywallApp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app-kit/PaywallApp.jsx", error: String((e && e.message) || e) }); }

// components/app-kit/AccountMenu.jsx
try { (() => {
const SANS = "var(--font-sans)";
const NOTIF_TOPICS = [
  { id: "alerts", label: "Alertes info", note: "Les grandes nouvelles, d\xE8s qu\u2019elles tombent", on: true },
  { id: "articles", label: "Articles", note: "Les articles \xE0 ne pas manquer, choisis par la r\xE9daction", on: true },
  { id: "videos", label: "Vid\xE9os", note: "Nouvelles vid\xE9os, shorts et grands formats", on: true },
  { id: "lives", label: "Lives et webinaires", note: "Quand un live ou un webinaire commence", on: false },
  { id: "events", label: "\xC9v\xE9nements", note: "Forums, conf\xE9rences et rencontres du Temps", on: false },
  { id: "podcasts", label: "Podcasts", note: "Les nouveaux \xE9pisodes", on: false }
];
const row = { display: "flex", alignItems: "center", gap: 12, width: "100%", minHeight: 44, border: 0, background: "transparent", padding: "10px 16px", boxSizing: "border-box", cursor: "pointer", fontFamily: SANS, fontSize: "var(--text-md-font-size)", lineHeight: "20px", color: "var(--content-base-enable)", textAlign: "left" };
const sect = { margin: "14px 16px 2px", padding: "0 0 6px", fontFamily: SANS, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 600, color: "var(--content-secondary-enable)", borderBottom: "1px solid var(--border-secondary-enable)" };
function Row({ icon, label, onClick, chevron, danger, after }) {
  return /* @__PURE__ */ React.createElement("button", { type: "button", onClick, style: { ...row, color: danger ? "var(--content-primary-enable)" : row.color } }, icon && /* @__PURE__ */ React.createElement("span", { style: { width: 24, height: 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: icon, size: 20 })), /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0 } }, label), after, chevron && /* @__PURE__ */ React.createElement("span", { style: { display: "flex", color: "var(--content-tertiary-enable)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "ChevronRight", size: 16 })));
}
function NotifPage({ prefs, setPrefs, onBack }) {
  const all = prefs.all;
  const set = (k, v) => setPrefs({ ...prefs, [k]: v });
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", height: "100%" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 4, height: 56, padding: "0 8px", borderBottom: "1px solid var(--border-secondary-enable)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onBack, "aria-label": "Retour", style: { width: 44, height: 44, border: 0, borderRadius: "var(--radius-full, 9999px)", background: "transparent", cursor: "pointer", color: "var(--content-base-enable)", display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "ArrowLeft", size: 20 })), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontSize: "var(--text-lg-font-size)", fontWeight: 600, color: "var(--content-base-enable)" } }, "Notifications")), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "8px 0 24px" } }, /* @__PURE__ */ React.createElement("label", { style: { ...row, cursor: "default", alignItems: "flex-start", paddingTop: 14, paddingBottom: 14 } }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 2 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600 } }, "Autoriser les notifications"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "var(--text-sm-font-size)", lineHeight: "var(--text-sm-line-height)", color: "var(--content-secondary-enable)" } }, "Choisissez ensuite ce que vous voulez recevoir.")), /* @__PURE__ */ React.createElement(__ds_scope.Switch, { isSelected: all, onChange: (v) => set("all", v) })), /* @__PURE__ */ React.createElement("div", { style: sect }, "Je souhaite recevoir"), NOTIF_TOPICS.map((t) => /* @__PURE__ */ React.createElement("label", { key: t.id, style: { ...row, cursor: all ? "pointer" : "default", alignItems: "flex-start", opacity: all ? 1 : 0.45 } }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 2 } }, /* @__PURE__ */ React.createElement("span", null, t.label), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "var(--text-sm-font-size)", lineHeight: "var(--text-sm-line-height)", color: "var(--content-secondary-enable)" } }, t.note)), /* @__PURE__ */ React.createElement(__ds_scope.Switch, { isSelected: all && !!prefs[t.id], disabled: !all, onChange: (v) => set(t.id, v) }))), /* @__PURE__ */ React.createElement("p", { style: { margin: "16px 16px 0", fontFamily: SANS, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", color: "var(--content-tertiary-enable)" } }, "Vous pouvez aussi couper toutes les notifications du Temps dans les r\xE9glages de votre t\xE9l\xE9phone.")));
}
function AccountMenu({ open = true, onClose, variant = "subscriber", name = "Pierre-Adrian Irl\xE9", initials = "PI", contained = true, page: pageProp, notifications, onNotificationsChange, style }) {
  const guest = variant === "default";
  const [page, setPage] = React.useState(pageProp || "main");
  React.useEffect(() => {
    if (pageProp) setPage(pageProp);
  }, [pageProp]);
  React.useEffect(() => {
    if (!open && !pageProp) {
      const t = setTimeout(() => setPage("main"), 300);
      return () => clearTimeout(t);
    }
  }, [open]);
  const [ed, setEd] = React.useState("suisse");
  const init = { all: true };
  NOTIF_TOPICS.forEach((t) => {
    init[t.id] = t.on;
  });
  const [own, setOwn] = React.useState(init);
  const prefs = notifications || own;
  const setPrefs = (p) => {
    if (!notifications) setOwn(p);
    onNotificationsChange && onNotificationsChange(p);
  };
  const onCount = prefs.all ? NOTIF_TOPICS.filter((t) => prefs[t.id]).length : 0;
  const pos = contained ? "absolute" : "fixed";
  const radio = (on) => /* @__PURE__ */ React.createElement("span", { style: { width: 20, height: 20, borderRadius: 9999, boxSizing: "border-box", border: `2px solid ${on ? "var(--content-base-enable)" : "var(--border-tertiary-enable)"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, margin: "0 2px" } }, on && /* @__PURE__ */ React.createElement("span", { style: { width: 10, height: 10, borderRadius: 9999, background: "var(--content-base-enable)" } }));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { onClick: onClose, style: { position: pos, inset: 0, zIndex: 30, background: "rgba(19,19,18,.4)", opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none", transition: "opacity .26s" } }), /* @__PURE__ */ React.createElement("aside", { "aria-hidden": !open, "aria-label": "Menu du compte", style: { position: pos, top: 0, right: 0, bottom: 0, width: 320, maxWidth: "86%", zIndex: 31, background: "var(--background-base-enable)", boxShadow: open ? "-2px 0 24px rgba(0,0,0,.18)" : "none", transform: open ? "translateX(0)" : "translateX(100%)", transition: "transform .26s cubic-bezier(.4,0,.2,1)", overflow: "hidden", fontFamily: SANS, ...style } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", transform: page === "main" ? "translateX(0)" : "translateX(-30%)", opacity: page === "main" ? 1 : 0, transition: "transform .26s ease, opacity .2s ease", pointerEvents: page === "main" ? "auto" : "none" } }, !guest && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "16px 16px 14px", borderBottom: "1px solid var(--border-secondary-enable)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 44, height: 44, borderRadius: 9999, background: "var(--background-invert-enable)", color: "var(--content-invert-enable)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flexShrink: 0 } }, initials), /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600, color: "var(--content-base-enable)" } }, name), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "var(--text-sm-font-size)", color: "var(--content-secondary-enable)", textDecoration: "underline", textUnderlineOffset: 3 } }, "voir mon profil"))), guest && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, padding: 16, borderBottom: "1px solid var(--border-secondary-enable)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(__ds_scope.Button, { variant: "premium", fullWidth: true }, "S'abonner"), /* @__PURE__ */ React.createElement(__ds_scope.Button, { variant: "secondary", fullWidth: true }, "Se connecter")), /* @__PURE__ */ React.createElement("nav", { style: { flex: 1, overflowY: "auto", padding: "2px 0 16px" } }, guest && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: sect }, "D\xE9couvrez"), /* @__PURE__ */ React.createElement(Row, { icon: "Newsletter", label: "Newsletters" }), /* @__PURE__ */ React.createElement(Row, { icon: "Audio", label: "Podcasts" }), /* @__PURE__ */ React.createElement(Row, { icon: "Video", label: "Vid\xE9os" })), /* @__PURE__ */ React.createElement("div", { style: sect }, guest ? "Compte" : "Mon compte"), /* @__PURE__ */ React.createElement(Row, { icon: "Abo", label: "G\xE9rer mon abonnement" }), /* @__PURE__ */ React.createElement(Row, { icon: "Offer", label: "Privil\xE8ges abonn\xE9s" }), /* @__PURE__ */ React.createElement(Row, { icon: "Save", label: "Mes contenus" }), /* @__PURE__ */ React.createElement("div", { style: sect }, "\xC9dition"), /* @__PURE__ */ React.createElement("button", { type: "button", style: row, onClick: () => setEd("suisse") }, radio(ed === "suisse"), /* @__PURE__ */ React.createElement("span", null, "\xC9dition Suisse")), /* @__PURE__ */ React.createElement("button", { type: "button", style: row, onClick: () => setEd("france") }, radio(ed === "france"), /* @__PURE__ */ React.createElement("span", null, "\xC9dition France")), /* @__PURE__ */ React.createElement("div", { style: sect }, "R\xE9glages"), /* @__PURE__ */ React.createElement(
    Row,
    {
      icon: "Bell",
      label: "Notifications",
      chevron: true,
      onClick: () => setPage("notifications"),
      after: /* @__PURE__ */ React.createElement("span", { style: { fontSize: "var(--text-sm-font-size)", color: "var(--content-secondary-enable)" } }, prefs.all ? `${onCount} / ${NOTIF_TOPICS.length}` : "D\xE9sactiv\xE9es")
    }
  ), /* @__PURE__ */ React.createElement(Row, { icon: "Language", label: "Langues (Fran\xE7ais)" }), /* @__PURE__ */ React.createElement(Row, { icon: "Eye", label: "Pr\xE9f\xE9rences d'affichage" }), /* @__PURE__ */ React.createElement(Row, { icon: "Mobile", label: "Param\xE8tres avanc\xE9s" }), /* @__PURE__ */ React.createElement("div", { style: sect }, "Support"), /* @__PURE__ */ React.createElement(Row, { icon: "Faq", label: "FAQ" }), /* @__PURE__ */ React.createElement(Row, { icon: "Help", label: "Besoin d'aide ?" }), /* @__PURE__ */ React.createElement(Row, { icon: "Settings", label: "Gestion des donn\xE9es" }), /* @__PURE__ */ React.createElement(Row, { icon: "Database", label: "Protection des donn\xE9es" }), /* @__PURE__ */ React.createElement(Row, { icon: "Warning", label: "Signaler un probl\xE8me" }), !guest && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { height: 8 } }), /* @__PURE__ */ React.createElement(Row, { icon: "Logout", label: "D\xE9connexion", danger: true }), /* @__PURE__ */ React.createElement(Row, { icon: "Unfollow", label: "Supprimer le compte", danger: true })))), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, background: "var(--background-base-enable)", transform: page === "notifications" ? "translateX(0)" : "translateX(100%)", transition: "transform .26s cubic-bezier(.4,0,.2,1)" } }, /* @__PURE__ */ React.createElement(NotifPage, { prefs, setPrefs, onBack: () => setPage("main") }))));
}
Object.assign(__ds_scope, { AccountMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app-kit/AccountMenu.jsx", error: String((e && e.message) || e) }); }

// components/kit/RangeSlider.jsx
try { (() => {
// Le Temps RangeSlider — interactive slider (Figma Data-inputs/Range Slider).
const {
  useState
} = React;
function RangeSlider(_p = {}) {
  const p = {
    label: "Label",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 40,
    disabled: false,
    showValue: true,
    ..._p
  };
  const controlled = p.value !== undefined;
  const [v, setV] = useState(p.defaultValue);
  const value = controlled ? p.value : v;
  const disabled = p.disabled;
  const pct = (value - p.min) / (p.max - p.min) * 100;
  const onInput = e => {
    const n = Number(e.target.value);
    if (!controlled) setV(n);
    p.onChange && p.onChange(n, e);
  };
  const accent = disabled ? 'var(--content-disable)' : 'var(--content-base-enable)';
  return /*#__PURE__*/React.createElement("div", {
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 260,
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: '500 12px/16px "General Sans", sans-serif',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)'
    }
  }, /*#__PURE__*/React.createElement("span", null, p.label), p.showValue && /*#__PURE__*/React.createElement("span", null, value)), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: p.min,
    max: p.max,
    step: p.step,
    value: value,
    disabled: disabled,
    onChange: onInput,
    style: {
      WebkitAppearance: 'none',
      appearance: 'none',
      width: '100%',
      height: 4,
      borderRadius: 999,
      outline: 'none',
      cursor: disabled ? 'default' : 'pointer',
      background: `linear-gradient(to right, ${accent} 0%, ${accent} ${pct}%, var(--border-secondary-enable) ${pct}%, var(--border-secondary-enable) 100%)`
    }
  }), /*#__PURE__*/React.createElement("style", null, `
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:18px;height:18px;border-radius:50%;background:${accent};cursor:${disabled ? 'default' : 'pointer'};box-shadow:0 0 0 3px var(--background-base-enable);}
        input[type=range]::-moz-range-thumb{width:18px;height:18px;border:0;border-radius:50%;background:${accent};cursor:${disabled ? 'default' : 'pointer'};}
      `));
}
Object.assign(__ds_scope, { RangeSlider, __ds_default_components_kit_RangeSlider_33db41: RangeSlider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/RangeSlider.jsx", error: String((e && e.message) || e) }); }

// components/kit/SearchInput.jsx
try { (() => {
const { useState } = React;
const SEARCH = "M8 2a6 6 0 0 1 4.7 9.74l4.28 4.28a.75.75 0 1 1-1.06 1.06l-4.28-4.28A6 6 0 1 1 8 2Zm0 1.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z";
const X = "M5 5l10 10M15 5L5 15";
const ON_DARK_CSS = ".ds-search-ondark input::placeholder{color:color-mix(in srgb, var(--content-static-light) 60%, transparent);opacity:1}";
function SearchInput(_p = {}) {
  const p = { placeholder: "Rechercher", defaultValue: "", disabled: false, tone: "default", ..._p };
  const controlled = p.value !== void 0;
  const [val, setVal] = useState(p.defaultValue);
  const [focus, setFocus] = useState(false);
  const [hover, setHover] = useState(false);
  const value = controlled ? p.value : val;
  const disabled = p.disabled;
  const dark = p.tone === "onDark";
  const light = (pc) => `color-mix(in srgb, var(--content-static-light) ${pc}%, transparent)`;
  let ring = dark ? light(55) : "var(--border-tertiary-enable)";
  if (disabled) ring = dark ? light(25) : "var(--border-disable)";
  else if (focus) ring = dark ? "var(--content-static-light)" : "var(--border-base-enable)";
  else if (hover) ring = dark ? light(80) : "var(--content-base-enable)";
  const fg = dark ? "var(--content-static-light)" : "var(--content-base-enable)";
  const icon = dark ? light(70) : "var(--content-secondary-enable)";
  const set = (v, e) => {
    if (!controlled) setVal(v);
    p.onChange && p.onChange(v, e);
  };
  return /* @__PURE__ */ React.createElement(
    "label",
    {
      className: [p.className, dark ? "ds-search-ondark" : ""].filter(Boolean).join(" ") || void 0,
      onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
      onMouseLeave: () => setHover(false),
      style: {
        display: "flex",
        flexDirection: "row",
        gap: 8,
        alignItems: "center",
        height: dark ? 40 : 44,
        width: 260,
        borderRadius: dark ? "var(--radius-full, 9999px)" : 2,
        padding: dark ? "0 10px 0 14px" : "0 8px 0 12px",
        boxSizing: "border-box",
        background: dark ? light(disabled ? 4 : focus ? 12 : 8) : disabled ? "var(--background-disable)" : "var(--background-base-enable)",
        boxShadow: dark ? `inset 0 0 0 1px ${ring}` : `0 0 0 ${focus ? 2 : 1}px ${ring}`,
        transition: "box-shadow 120ms ease, background-color 120ms ease",
        cursor: disabled ? "default" : "text",
        ...p.style
      }
    },
    dark && /* @__PURE__ */ React.createElement("style", null, ON_DARK_CSS),
    /* @__PURE__ */ React.createElement("span", { style: { width: 20, height: 20, flexShrink: 0, color: icon, display: "flex" } }, /* @__PURE__ */ React.createElement("svg", { width: 20, height: 20, viewBox: "0 0 20 20", fill: "currentColor" }, /* @__PURE__ */ React.createElement("path", { d: SEARCH }))),
    /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        value,
        placeholder: p.placeholder,
        disabled,
        "aria-label": p.placeholder,
        onChange: (e) => set(e.target.value, e),
        onFocus: () => setFocus(true),
        onBlur: () => setFocus(false),
        style: {
          flexGrow: 1,
          minWidth: 0,
          border: 0,
          outline: "none",
          background: "transparent",
          font: dark ? "400 15px/22px var(--font-sans)" : '400 16px/24px Roboto, "General Sans", sans-serif',
          letterSpacing: dark ? 0 : "0.5px",
          color: fg
        }
      }
    ),
    value && !disabled && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: (e) => set("", e),
        "aria-label": "Effacer",
        style: { width: 20, height: 20, flexShrink: 0, border: 0, background: "transparent", padding: 0, cursor: "pointer", color: icon, display: "flex" }
      },
      /* @__PURE__ */ React.createElement("svg", { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" }, /* @__PURE__ */ React.createElement("path", { d: X }))
    )
  );
}
Object.assign(__ds_scope, { SearchInput, __ds_default_components_kit_SearchInput_vk9e5z: SearchInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/SearchInput.jsx", error: String((e && e.message) || e) }); }

// components/kit/SelectInput.jsx
try { (() => {
// Le Temps SelectInput — interactive select field (Figma Data-inputs/Select input).
// Field + chevron; click opens an options list. Wired to theme tokens.
const {
  useState,
  useRef,
  useEffect
} = React;
const CHEVRON = "M5 7.5 10 12.5 15 7.5";
function SelectInput(_p = {}) {
  const p = {
    label: "Label",
    placeholder: "Placeholder",
    supportingText: "",
    options: ["Option 1", "Option 2", "Option 3"],
    defaultValue: "",
    disabled: false,
    isError: false,
    ..._p
  };
  const controlled = p.value !== undefined;
  const [val, setVal] = useState(p.defaultValue);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const ref = useRef(null);
  const value = controlled ? p.value : val;
  const disabled = p.disabled,
    err = p.isError;
  useEffect(() => {
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  let ring = 'var(--border-tertiary-enable)';
  if (disabled) ring = 'var(--border-disable)';else if (err) ring = 'var(--content-error)';else if (open) ring = 'var(--border-base-enable)';else if (hover) ring = 'var(--content-base-enable)';
  const pick = o => {
    if (!controlled) setVal(o);
    setOpen(false);
    p.onChange && p.onChange(o);
  };
  const supColor = err ? 'var(--content-error)' : disabled ? 'var(--content-disable)' : 'var(--content-secondary-enable)';
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: 260,
      position: 'relative',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 4px',
      font: '500 12px/16px "General Sans", sans-serif',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)'
    }
  }, p.label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      height: 48,
      width: '100%',
      borderRadius: 2,
      padding: '0 8px 0 12px',
      boxSizing: 'border-box',
      textAlign: 'left',
      background: disabled ? 'var(--background-disable)' : 'var(--background-base-enable)',
      boxShadow: `0 0 0 ${open ? 2 : 1}px ${ring}`,
      transition: 'box-shadow 120ms ease',
      outline: 'none',
      cursor: disabled ? 'default' : 'pointer',
      border: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      minWidth: 0,
      font: '400 16px/24px Roboto, "General Sans", sans-serif',
      letterSpacing: '0.5px',
      color: value ? 'var(--content-base-enable)' : 'var(--content-disable)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, value || p.placeholder), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      color: 'var(--content-secondary-enable)',
      display: 'flex',
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform 120ms ease'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: CHEVRON
  })))), open && /*#__PURE__*/React.createElement("div", {
    role: "listbox",
    style: {
      position: 'absolute',
      top: 'calc(100% + 4px)',
      left: 0,
      right: 0,
      zIndex: 20,
      background: 'var(--background-base-enable)',
      borderRadius: 2,
      boxShadow: '0 0 0 1px var(--border-tertiary-enable), 0 4px 16px rgba(0,0,0,.16)',
      overflow: 'hidden'
    }
  }, p.options.map(o => /*#__PURE__*/React.createElement("div", {
    key: o,
    role: "option",
    "aria-selected": o === value,
    onClick: () => pick(o),
    style: {
      padding: '10px 12px',
      font: '400 15px/20px "General Sans", sans-serif',
      cursor: 'pointer',
      color: 'var(--content-base-enable)',
      background: o === value ? 'var(--background-secondary-enable)' : 'transparent'
    },
    onMouseEnter: e => {
      if (o !== value && !e.currentTarget.closest('[data-lt-input="touch"]')) e.currentTarget.style.background = 'var(--background-secondary-enable)';
    },
    onMouseLeave: e => {
      if (o !== value) e.currentTarget.style.background = 'transparent';
    }
  }, o))), p.supportingText && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 0',
      font: '400 12px/16px Roboto, sans-serif',
      letterSpacing: '0.4px',
      color: supColor
    }
  }, p.supportingText));
}
Object.assign(__ds_scope, { SelectInput, __ds_default_components_kit_SelectInput_13vvqjl: SelectInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/SelectInput.jsx", error: String((e && e.message) || e) }); }

// components/kit/Snackbar.jsx
try { (() => {
// Le Temps Snackbar — transient message pill (Figma Feedback/Snackbar). Token-wired.
const {
  useState
} = React;
const CLOSE = "M5 5l10 10M15 5L5 15";
function Snackbar(_p = {}) {
  const p = {
    label: "Article ajouté à la section Mes contenus",
    actionText: "",
    dismissible: true,
    ..._p
  };
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    className: p.className,
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      minWidth: 0,
      maxWidth: 420,
      boxSizing: 'border-box',
      padding: '12px 12px 12px 16px',
      borderRadius: 4,
      background: 'var(--background-base-enable)',
      boxShadow: '0 8px 30px rgba(0,0,0,.24)',
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 14px/20px "General Sans", sans-serif',
      letterSpacing: '0.25px',
      color: 'var(--content-base-enable)'
    }
  }, p.label), p.actionText && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => p.onAction && p.onAction(),
    style: {
      border: 0,
      background: 'transparent',
      padding: '0 4px',
      cursor: 'pointer',
      font: '600 14px "General Sans", sans-serif',
      color: 'var(--content-primary-enable)',
      textDecoration: 'underline',
      textUnderlineOffset: '2px',
      whiteSpace: 'nowrap'
    }
  }, p.actionText), p.dismissible && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setOpen(false);
      p.onClose && p.onClose();
    },
    "aria-label": "Fermer",
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      border: 0,
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      color: 'var(--content-base-enable)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: CLOSE
  }))));
}
Object.assign(__ds_scope, { Snackbar, __ds_default_components_kit_Snackbar_xj0lna: Snackbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Snackbar.jsx", error: String((e && e.message) || e) }); }

// components/kit/Switch.jsx
try { (() => {
// Le Temps Switch — interactive toggle (Figma "Switch"). Manages its own
// on/off + hover/press/focus like a native control. Wired to theme tokens.
const {
  useState
} = React;
const CHECK = "M 10.363 0.158 C 10.574 0.393 10.574 0.745 10.363 0.956 L 4.166 7.153 C 3.932 7.388 3.579 7.388 3.368 7.153 L 0.176 3.961 C -0.059 3.75 -0.059 3.398 0.176 3.186 C 0.387 2.952 0.739 2.952 0.951 3.186 L 3.744 5.979 L 9.565 0.158 C 9.776 -0.053 10.128 -0.053 10.339 0.158 Z";
const CROSS = "M 7.358 0.956 L 4.542 3.773 L 7.335 6.566 C 7.57 6.778 7.57 7.13 7.335 7.341 C 7.124 7.576 6.772 7.576 6.56 7.341 L 3.744 4.548 L 0.951 7.341 C 0.739 7.576 0.387 7.576 0.176 7.341 C -0.059 7.13 -0.059 6.778 0.176 6.543 L 2.969 3.75 L 0.176 0.956 C -0.059 0.745 -0.059 0.393 0.176 0.158 C 0.387 -0.053 0.739 -0.053 0.974 0.158 L 3.767 2.975 L 6.56 0.182 C 6.772 -0.053 7.124 -0.053 7.358 0.182 C 7.57 0.393 7.57 0.745 7.358 0.956 Z";
function Switch(_p = {}) {
  const props = {
    defaultSelected: false,
    hasIcon: true,
    hasLabel: false,
    label: "J'accepte",
    disabled: false,
    ..._p
  };
  const controlled = props.isSelected !== undefined;
  const [onState, setOn] = useState(props.defaultSelected);
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const [focus, setFocus] = useState(false);
  const isSelected = controlled ? props.isSelected : onState;
  const disabled = props.disabled;
  const halo = !disabled && (hover || press || focus);
  const toggle = e => {
    if (disabled) return;
    if (!controlled) setOn(v => !v);
    props.onChange && props.onChange(!isSelected, e);
    props.onClick && props.onClick(e);
  };
  const track = {
    position: 'relative',
    width: 44,
    height: 24,
    borderRadius: 100,
    boxSizing: 'border-box',
    flexShrink: 0,
    padding: 3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    transition: 'background 200ms ease, box-shadow 200ms ease'
  };
  if (disabled) {
    track.background = 'var(--background-disable)';
    track.boxShadow = 'inset 0 0 0 1px var(--border-disable)';
  } else if (isSelected) {
    track.background = 'var(--switch-background-success)';
  } else {
    track.background = 'var(--background-base-enable)';
    track.boxShadow = 'inset 0 0 0 1px var(--border-base-enable)';
  }
  const iconColor = disabled ? 'var(--content-disable)' : isSelected ? 'var(--content-success)' : 'var(--content-base-enable)';
  const knob = {
    position: 'relative',
    width: 18,
    height: 18,
    borderRadius: 100,
    background: 'var(--background-base-enable)',
    boxShadow: !disabled && !isSelected ? 'inset 0 0 0 1px var(--border-base-enable)' : 'none',
    outline: halo ? '6px solid rgba(189,185,158,0.4)' : 'none',
    transform: isSelected ? 'translateX(20px)' : 'translateX(0)',
    transition: 'transform 200ms cubic-bezier(.4,0,.2,1), outline 120ms ease, box-shadow 200ms ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": isSelected,
    disabled: disabled,
    className: props.className,
    onClick: toggle,
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      display: 'inline-flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      background: 'none',
      border: 0,
      padding: 0,
      font: 'inherit',
      cursor: disabled ? 'default' : 'pointer',
      outline: 'none',
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: track
  }, /*#__PURE__*/React.createElement("span", {
    style: knob
  }, props.hasIcon && /*#__PURE__*/React.createElement("svg", {
    width: 11,
    height: 11,
    viewBox: "0 0 11.259 11.259",
    fill: "none",
    style: {
      color: iconColor
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: isSelected ? CHECK : CROSS,
    fill: "currentColor",
    fillRule: "nonzero",
    transform: isSelected ? 'translate(0.3 1.4)' : 'translate(1.87 1.87)'
  })))), props.hasLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans", sans-serif',
      fontWeight: 500,
      fontSize: 14,
      lineHeight: '18px',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)'
    }
  }, props.label));
}
Object.assign(__ds_scope, { Switch, __ds_default_components_kit_Switch_qydltv: Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Switch.jsx", error: String((e && e.message) || e) }); }

// components/kit/SegmentedControl.jsx
try { (() => {
function SegmentedControl(_p = {}) {
  var _a;
  const opts = (_p.options || ["Option 1", "Option 2"]).map((o) => typeof o === "string" ? { value: o, label: o } : o);
  const controlled = _p.value !== void 0;
  const [inner, setInner] = React.useState((_a = _p.defaultValue) != null ? _a : opts[0] && opts[0].value);
  const value = controlled ? _p.value : inner;
  const sm = _p.size === "sm";
  const pick = (o) => {
    if (o.disabled || _p.disabled) return;
    if (!controlled) setInner(o.value);
    _p.onChange && _p.onChange(o.value);
  };
  const onKey = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    for (let k = 1; k <= opts.length; k++) {
      const o = opts[(i + step * k + opts.length * k) % opts.length];
      if (!o.disabled) {
        pick(o);
        const b = e.currentTarget.parentElement.children[opts.indexOf(o)];
        b && b.focus();
        break;
      }
    }
  };
  return /* @__PURE__ */ React.createElement("div", { role: "radiogroup", "aria-label": _p.label, style: { display: "inline-flex", gap: 2, padding: 3, borderRadius: "var(--radius-full)", background: "var(--background-secondary-enable)", opacity: _p.disabled ? 0.5 : 1, ..._p.style } }, opts.map((o, i) => {
    const on = o.value === value;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: String(o.value),
        type: "button",
        role: "radio",
        "aria-checked": on,
        "aria-disabled": o.disabled || void 0,
        tabIndex: on ? 0 : -1,
        onClick: () => pick(o),
        onKeyDown: (e) => onKey(e, i),
        style: {
          border: 0,
          borderRadius: "var(--radius-full)",
          padding: sm ? "4px 12px" : "7px 16px",
          minHeight: sm ? 28 : 36,
          cursor: o.disabled ? "not-allowed" : "pointer",
          fontFamily: "var(--font-sans)",
          fontWeight: 600,
          fontSize: sm ? "var(--text-xs-font-size)" : "var(--text-sm-font-size)",
          lineHeight: 1,
          whiteSpace: "nowrap",
          background: on ? "var(--background-base-enable)" : "transparent",
          boxShadow: on ? "var(--shadow-sm)" : "none",
          color: o.disabled ? "var(--content-disable)" : on ? "var(--content-base-enable)" : "var(--content-secondary-enable)",
          transition: "background .15s, color .15s"
        }
      },
      o.label
    );
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/kit/Tag.jsx
try { (() => {
// figma node: 4:648 Tag (10 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state) + '|' + "variant=" + __venc(p.variant);
function Tag(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Tennis",
    state: _p.state ?? "enabled",
    variant: _p.variant ?? "filled",
    isRemovable: _p.isRemovable ?? true
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-secondary-enable)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-secondary-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-secondary-hover)",
      boxShadow: "0px 0px 2px 2px rgb(19,19,18)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-disable)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-disable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __body4 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-page-base)",
      boxShadow: "inset 0 0 0 1px var(--border-tertiary-enable)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __body5 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-base-hover)",
      boxShadow: "inset 0 0 0 1px var(--background-base-hover)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __body6 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 32,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-base-hover)",
      boxShadow: "0px 0px 2px 2px rgb(19,19,18)",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      padding: "4px 12px 4px 12px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "var(--spacing-3)",
      paddingTop: "var(--spacing-1)",
      paddingRight: "var(--spacing-3)",
      paddingBottom: "var(--spacing-1)",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-2)",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label), props.isRemovable && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, props.icon1 ?? /*#__PURE__*/React.createElement(__ds_scope.Close, null))));
  const __impls = {
    // figma: State=Enabled, Variant=Filled
    "state=enabled|variant=filled": __body0,
    // figma: State=Hover, Variant=Filled
    "state=hover|variant=filled": __body1,
    // figma: State=Focus, Variant=Filled
    "state=focus|variant=filled": __body2,
    // figma: State=Press, Variant=Filled
    "state=press|variant=filled": __body1,
    // figma: State=Disabled, Variant=Filled
    "state=disabled|variant=filled": __body3,
    // figma: State=Enabled, Variant=Outlined
    "state=enabled|variant=outlined": __body4,
    // figma: State=Hover, Variant=Outlined
    "state=hover|variant=outlined": __body5,
    // figma: State=Focus, Variant=Outlined
    "state=focus|variant=outlined": __body6,
    // figma: State=Press, Variant=Outlined
    "state=press|variant=outlined": __body5,
    // figma: State=Disabled, Variant=Outlined
    "state=disabled|variant=outlined": __body3
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { Tag, __ds_default_components_kit_Tag_1oyj571: Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Tag.jsx", error: String((e && e.message) || e) }); }

// components/kit/TagGroup.jsx
try { (() => {
// figma node: 4:705 Tag/Group (1 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "isScrollable=" + __venc(p.isScrollable);
function TagGroup(_p = {}) {
  const props = {
    ..._p,
    isScrollable: _p.isScrollable ?? "true"
  };
  const railRef = React.useRef(null);
  const drag = React.useRef(null);
  // vertical wheel scrolls the row horizontally; pointer drag pans it (desktop parity with touch)
  const onWheel = e => {
    const el = railRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };
  const onPointerDown = e => {
    const el = railRef.current;
    if (!el) return;
    drag.current = {
      x: e.clientX,
      left: el.scrollLeft,
      moved: false
    };
  };
  const onPointerMove = e => {
    const el = railRef.current,
      d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) {
      d.moved = true;
      el.scrollLeft = d.left - dx;
    }
  };
  const endDrag = () => {
    drag.current = null;
  };
  const onClickCapture = e => {
    if (drag.current && drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const labels = props.labels ?? ["Tennis", "Football", "Ski", "Patinage artistique", "Hockey sur glace", "Cyclisme", "Athlétisme"];
  const multiple = props.multiple ?? false;
  // figma: the group always renders filled tags — selection is expressed by state, not variant
  const variant = props.variant ?? "filled";
  const [selected, setSelected] = React.useState(props.defaultSelected ?? [0]);
  const [hover, setHover] = React.useState(null);
  const [press, setPress] = React.useState(null);
  const [focus, setFocus] = React.useState(null);
  const toggle = i => {
    setSelected(cur => {
      const next = multiple ? cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i] : cur.includes(i) ? [] : [i];
      props.onSelect && props.onSelect(next, i, labels[i]);
      return next;
    });
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    ref: railRef,
    onWheel: onWheel,
    onPointerDown: onPointerDown,
    onPointerMove: onPointerMove,
    onPointerUp: endDrag,
    onPointerLeave: endDrag,
    onClickCapture: onClickCapture,
    style: {
      width: 400,
      maxWidth: "100%",
      overflowX: "auto",
      overflowY: "hidden",
      scrollbarWidth: "none",
      msOverflowStyle: "none",
      WebkitOverflowScrolling: "touch",
      overscrollBehaviorX: "contain",
      touchAction: "pan-x",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "var(--spacing-1)",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, labels.map((label, i) => {
    const on = selected.includes(i);
    // figma: no selected/active styling — press & hover darken, focus draws the outline
    const st = press === i ? "press" : hover === i ? "hover" : focus === i ? "focus" : "enabled";
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      role: "button",
      tabIndex: 0,
      "aria-pressed": on,
      onClick: () => toggle(i),
      onKeyDown: e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle(i);
        }
      },
      onPointerEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(i); },
      onPointerLeave: () => {
        setHover(h => h === i ? null : h);
        setPress(p => p === i ? null : p);
      },
      onPointerDown: () => setPress(i),
      onPointerUp: () => setPress(null),
      onFocus: e => {
        if (e.target.matches(':focus-visible')) setFocus(i);
      },
      onBlur: () => setFocus(f => f === i ? null : f),
      style: {
        position: "relative",
        height: 32,
        flexShrink: 0,
        cursor: "pointer",
        outline: "none"
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
      isRemovable: false,
      label: label,
      state: st,
      variant: variant
    }));
  })));
  const __impls = {
    // figma: Is scrollable=True
    "isScrollable=true": __body0
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { TagGroup, __ds_default_components_kit_TagGroup_11unx7e: TagGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/TagGroup.jsx", error: String((e && e.message) || e) }); }

// components/kit/TagSquare.jsx
try { (() => {
// figma node: 4:689 Tag/Square (5 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "state=" + __venc(p.state);
function TagSquare(_p = {}) {
  const props = {
    ..._p,
    label: _p.label ?? "Audio",
    state: _p.state ?? "enabled"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 112.2,
      height: 76,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-secondary-enable)",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "12px",
      paddingTop: "12px",
      paddingRight: "12px",
      paddingBottom: "12px",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 32,
      height: 32,
      flexShrink: 0
    }
  }, props.instancePicto ?? /*#__PURE__*/React.createElement(__ds_scope.PictoAudio, {
    style: {
      transform: "scale(1.067, 1.067)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 112.2,
      height: 76,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-secondary-hover)",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "12px",
      paddingTop: "12px",
      paddingRight: "12px",
      paddingBottom: "12px",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 32,
      height: 32,
      flexShrink: 0
    }
  }, props.instancePicto ?? /*#__PURE__*/React.createElement(__ds_scope.PictoAudio, {
    style: {
      transform: "scale(1.067, 1.067)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label));
  const __body2 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 112.2,
      height: 76,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-secondary-hover)",
      boxShadow: "0px 0px 2px 2px rgb(19,19,18)",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "12px",
      paddingTop: "12px",
      paddingRight: "12px",
      paddingBottom: "12px",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 32,
      height: 32,
      flexShrink: 0
    }
  }, props.instancePicto ?? /*#__PURE__*/React.createElement(__ds_scope.PictoAudio, {
    style: {
      transform: "scale(1.067, 1.067)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-base-enable)",
      flexShrink: 0
    }
  }, props.label));
  const __body3 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 112.2,
      height: 76,
      overflow: "hidden",
      borderRadius: 4,
      backgroundColor: "var(--background-disable)",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      padding: "12px 12px 12px 12px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "12px",
      paddingTop: "12px",
      paddingRight: "12px",
      paddingBottom: "12px",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 32,
      height: 32,
      flexShrink: 0,
      color: "rgb(137,137,134)"
    }
  }, props.instancePicto ?? /*#__PURE__*/React.createElement(__ds_scope.PictoAudio, {
    style: {
      transform: "scale(1.067, 1.067)",
      transformOrigin: "0 0"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "\"General Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "18px",
      color: "var(--content-disable)",
      flexShrink: 0
    }
  }, props.label));
  const __impls = {
    // figma: State=Enabled
    "state=enabled": __body0,
    // figma: State=Hover
    "state=hover": __body1,
    // figma: State=Focus
    "state=focus": __body2,
    // figma: State=Pressed
    "state=pressed": __body1,
    // figma: State=Disabled
    "state=disabled": __body3
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { TagSquare, __ds_default_components_kit_TagSquare_1dc0xku: TagSquare });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/TagSquare.jsx", error: String((e && e.message) || e) }); }

// components/kit/TextInput.jsx
try { (() => {
// Le Temps TextInput — interactive text field (Figma Data-inputs/Text input).
// Label + field (leading icon optional) + supporting text. Wired to theme tokens.
const {
  useState
} = React;
const ENVELOPE = "M2 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm0 1.5V6l8 5 8-5v-.5l-8 5-8-5Z";
function TextInput(_p = {}) {
  const p = {
    label: "Nom de famille",
    placeholder: "Placeholder",
    supportingText: "Supporting text",
    defaultValue: "",
    disabled: false,
    isError: false,
    hasIcon: true,
    ..._p
  };
  const controlled = p.value !== undefined;
  const [val, setVal] = useState(p.defaultValue);
  const [focus, setFocus] = useState(false);
  const [hover, setHover] = useState(false);
  const value = controlled ? p.value : val;
  const disabled = p.disabled,
    err = p.isError;
  let ring = 'var(--border-tertiary-enable)';
  if (disabled) ring = 'var(--border-disable)';else if (err) ring = 'var(--content-error)';else if (focus) ring = 'var(--border-base-enable)';else if (hover) ring = 'var(--content-base-enable)';
  const onInput = e => {
    if (!controlled) setVal(e.target.value);
    p.onChange && p.onChange(e.target.value, e);
  };
  const labelColor = disabled ? 'var(--content-disable)' : 'var(--content-base-enable)';
  const supColor = err ? 'var(--content-error)' : disabled ? 'var(--content-disable)' : 'var(--content-secondary-enable)';
  return /*#__PURE__*/React.createElement("div", {
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: 260,
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 4px',
      font: '500 12px/16px "General Sans", sans-serif',
      color: labelColor
    }
  }, p.label), /*#__PURE__*/React.createElement("label", {
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      height: 44,
      borderRadius: 2,
      padding: '0 12px',
      boxSizing: 'border-box',
      background: disabled ? 'var(--background-disable)' : 'var(--background-base-enable)',
      boxShadow: `0 0 0 ${focus ? 2 : 1}px ${ring}`,
      transition: 'box-shadow 120ms ease',
      cursor: disabled ? 'default' : 'text'
    }
  }, p.hasIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      color: disabled ? 'var(--content-disable)' : 'var(--content-secondary-enable)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: ENVELOPE
  }))), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: value,
    placeholder: p.placeholder,
    disabled: disabled,
    onChange: onInput,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flexGrow: 1,
      minWidth: 0,
      border: 0,
      outline: 'none',
      background: 'transparent',
      font: '400 16px/24px Roboto, "General Sans", sans-serif',
      letterSpacing: '0.5px',
      color: 'var(--content-base-enable)'
    }
  })), p.supportingText && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 0',
      font: '400 12px/16px Roboto, "General Sans", sans-serif',
      letterSpacing: '0.4px',
      color: supColor
    }
  }, p.supportingText));
}
Object.assign(__ds_scope, { TextInput, __ds_default_components_kit_TextInput_1jxks5i: TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/kit/Form.jsx
try { (() => {
// Le Temps Form — plain form layout (no embedding card). Assembles the
// data-input components. Wired to theme tokens.
const {
  useState
} = React;
function Form(_p = {}) {
  const p = {
    ..._p
  };
  const [civ, setCiv] = useState('mme');
  const [agree, setAgree] = useState(false);
  return /*#__PURE__*/React.createElement("form", {
    className: p.className,
    style: {
      width: 320,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Radio, {
    name: "civ",
    selected: civ === 'mme',
    onChange: () => setCiv('mme'),
    label: "Madame"
  }), /*#__PURE__*/React.createElement(__ds_scope.Radio, {
    name: "civ",
    selected: civ === 'mr',
    onChange: () => setCiv('mr'),
    label: "Monsieur"
  })), /*#__PURE__*/React.createElement(__ds_scope.TextInput, {
    label: "Nom de famille",
    placeholder: "Dupont",
    hasIcon: false,
    supportingText: "",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.TextInput, {
    label: "Pr\xE9nom",
    placeholder: "Marie",
    hasIcon: false,
    supportingText: "",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.TextInput, {
    label: "Num\xE9ro de t\xE9l\xE9phone",
    placeholder: "+41 79 000 00 00",
    hasIcon: false,
    supportingText: "",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.SelectInput, {
    label: "Canton",
    placeholder: "Choisir\u2026",
    options: ['Genève', 'Vaud', 'Valais', 'Fribourg', 'Neuchâtel'],
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Checkbox, {
    selected: agree,
    onChange: setAgree,
    label: "J'accepte les conditions"
  }));
}
Object.assign(__ds_scope, { Form, __ds_default_components_kit_Form_ms3s1x: Form });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Form.jsx", error: String((e && e.message) || e) }); }

// components/kit/Textarea.jsx
try { (() => {
// Le Temps Textarea — interactive multi-line field (Figma Data-inputs/Textarea).
const {
  useState
} = React;
function Textarea(_p = {}) {
  const p = {
    label: "Label",
    placeholder: "Placeholder",
    supportingText: "Supporting text",
    defaultValue: "",
    rows: 4,
    disabled: false,
    isError: false,
    ..._p
  };
  const controlled = p.value !== undefined;
  const [val, setVal] = useState(p.defaultValue);
  const [focus, setFocus] = useState(false);
  const [hover, setHover] = useState(false);
  const value = controlled ? p.value : val;
  const disabled = p.disabled,
    err = p.isError;
  let ring = 'var(--border-tertiary-enable)';
  if (disabled) ring = 'var(--border-disable)';else if (err) ring = 'var(--content-error)';else if (focus) ring = 'var(--border-base-enable)';else if (hover) ring = 'var(--content-base-enable)';
  const onInput = e => {
    if (!controlled) setVal(e.target.value);
    p.onChange && p.onChange(e.target.value, e);
  };
  const supColor = err ? 'var(--content-error)' : disabled ? 'var(--content-disable)' : 'var(--content-secondary-enable)';
  return /*#__PURE__*/React.createElement("div", {
    className: p.className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: 260,
      ...p.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 4px',
      font: '500 12px/16px "General Sans", sans-serif',
      color: disabled ? 'var(--content-disable)' : 'var(--content-base-enable)'
    }
  }, p.label), /*#__PURE__*/React.createElement("div", {
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: 2,
      padding: '8px 12px',
      boxSizing: 'border-box',
      background: disabled ? 'var(--background-disable)' : 'var(--background-base-enable)',
      boxShadow: `0 0 0 ${focus ? 2 : 1}px ${ring}`,
      transition: 'box-shadow 120ms ease'
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: value,
    placeholder: p.placeholder,
    disabled: disabled,
    rows: p.rows,
    onChange: onInput,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: '100%',
      border: 0,
      outline: 'none',
      background: 'transparent',
      resize: 'vertical',
      font: '400 16px/24px Roboto, "General Sans", sans-serif',
      letterSpacing: '0.5px',
      color: 'var(--content-base-enable)'
    }
  })), p.supportingText && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 0',
      font: '400 12px/16px Roboto, sans-serif',
      letterSpacing: '0.4px',
      color: supColor
    }
  }, p.supportingText));
}
Object.assign(__ds_scope, { Textarea, __ds_default_components_kit_Textarea_1s4oy27: Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/kit/User.jsx
try { (() => {
// figma node: 0:192 User
function User(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 20,
      height: 20,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      position: "relative",
      color: "var(--content-base-enable)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 15.750,
    height: 17.974,
    viewBox: "0 0 15.750 17.974",
    fill: "none",
    style: {
      position: "relative",
      width: 15.75,
      height: 17.974,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.688 4.474 C 10.688 3.489 10.125 2.575 9.281 2.048 C 8.402 1.556 7.313 1.556 6.469 2.048 C 5.59 2.575 5.063 3.489 5.063 4.474 C 5.063 5.493 5.59 6.407 6.469 6.935 C 7.313 7.427 8.402 7.427 9.281 6.935 C 10.125 6.407 10.688 5.493 10.688 4.474 Z M 3.375 4.474 C 3.375 2.892 4.219 1.415 5.625 0.606 C 6.996 -0.202 8.719 -0.202 10.125 0.606 C 11.496 1.415 12.375 2.892 12.375 4.474 C 12.375 6.091 11.496 7.567 10.125 8.376 C 8.719 9.185 6.996 9.185 5.625 8.376 C 4.219 7.567 3.375 6.091 3.375 4.474 Z M 1.723 16.286 L 13.992 16.286 C 13.676 14.071 11.777 12.349 9.457 12.349 L 6.258 12.349 C 3.938 12.349 2.039 14.071 1.723 16.286 Z M 0 16.954 C 0 13.474 2.777 10.661 6.258 10.661 L 9.457 10.661 C 12.938 10.661 15.75 13.474 15.75 16.954 C 15.75 17.517 15.258 17.974 14.695 17.974 L 1.02 17.974 C 0.457 17.974 0 17.517 0 16.954 Z",
    fill: "currentColor",
    fillRule: "evenodd"
  })));
}
Object.assign(__ds_scope, { User, __ds_default_components_kit_User_msff0w: User });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/User.jsx", error: String((e && e.message) || e) }); }

// components/kit/BlocLink.jsx
try { (() => {
// Le Temps Bloc link — interactive tappable card (Figma "Bloc link").
// Manages its own hover/press/focus like a native control. Wired to theme tokens.
const {
  useState
} = React;
function BlocLink(_p = {}) {
  const props = {
    device: 'mobile',
    hasIcon: true,
    hasADescription: true,
    disabled: false,
    title: 'Gestion des préférences',
    description: 'Gérer vos newsletters et communications promotionnelles.',
    ..._p
  };
  const {
    device,
    hasIcon,
    hasADescription,
    title,
    description,
    disabled,
    onClick
  } = props;
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const [focus, setFocus] = useState(false);
  const wrap = {
    boxSizing: 'border-box',
    textAlign: 'left',
    width: device === 'desktop' ? 358 : 352,
    minWidth: device === 'desktop' ? 358 : 233,
    borderRadius: 4,
    padding: 16,
    display: 'flex',
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    border: 0,
    font: 'inherit',
    outline: 'none',
    cursor: disabled ? 'default' : 'pointer',
    transition: 'background 120ms ease, box-shadow 120ms ease',
    ...props.style
  };
  if (disabled) {
    wrap.background = 'var(--background-disable)';
    wrap.boxShadow = 'none';
  } else if (focus) {
    wrap.background = 'var(--background-base-hover)';
    wrap.boxShadow = 'inset 0 0 0 1px var(--border-base-enable)';
  } else if (hover || press) {
    wrap.background = 'var(--background-base-hover)';
    wrap.boxShadow = '0px 1px 3px 0px rgba(0,0,0,0.1), 0px 1px 2px -1px rgba(0,0,0,0.1)';
  } else {
    wrap.background = 'var(--background-base-enable)';
    wrap.boxShadow = '0px 0px 0px 1px rgba(9,9,11,0.05), 0px 1px 3px 0px rgba(0,0,0,0.1), 0px 1px 2px -1px rgba(0,0,0,0.1)';
  }
  const titleColor = disabled ? 'var(--content-disable)' : 'var(--content-base-enable)';
  const descColor = disabled ? 'var(--content-disable)' : 'var(--content-secondary-enable)';
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    className: props.className,
    onClick: onClick,
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: wrap
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'flex-start',
      flexGrow: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      alignSelf: 'stretch'
    }
  }, hasIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.User, {
    style: {
      width: 20,
      height: 20,
      color: titleColor
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans", sans-serif',
      fontWeight: 600,
      fontSize: 20,
      lineHeight: '24px',
      color: titleColor,
      flexGrow: 1
    }
  }, title)), hasADescription && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans", sans-serif',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: '18px',
      color: descColor,
      alignSelf: 'stretch'
    }
  }, description)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ArrowRight2, {
    style: {
      width: 16,
      height: 16,
      color: titleColor
    }
  })));
}
Object.assign(__ds_scope, { BlocLink, __ds_default_components_kit_BlocLink_ly4srj: BlocLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/kit/BlocLink.jsx", error: String((e && e.message) || e) }); }

// components/layout-kit/Breadcrumb.jsx
try { (() => {
const DEFAULT_ITEMS = [{
  label: 'Accueil',
  href: '#'
}, {
  label: 'Suisse',
  href: '#'
}, {
  label: 'Genève',
  href: '#'
}, {
  label: 'Politique',
  href: '#'
}, {
  label: 'Article'
}];
function Crumb({
  item,
  current
}) {
  const [hover, setHover] = React.useState(false);
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: '2px 4px',
    fontFamily: '"General Sans", -apple-system, sans-serif',
    fontWeight: 500,
    fontSize: 14,
    lineHeight: '18px',
    whiteSpace: 'nowrap'
  };
  if (current || !item.href) {
    return /*#__PURE__*/React.createElement("span", {
      "aria-current": "page",
      style: {
        ...base,
        color: 'var(--content-disable)'
      }
    }, item.label);
  }
  return /*#__PURE__*/React.createElement("a", {
    href: item.href,
    onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true); },
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      color: hover ? 'var(--content-primary-hover)' : 'var(--content-primary-enable)',
      textDecoration: hover ? 'underline' : 'none',
      textUnderlineOffset: 2,
      borderRadius: 2
    }
  }, item.label);
}

/** Breadcrumb trail — link crumbs separated by chevrons, last crumb is the current page. */
function Breadcrumb(_p = {}) {
  const items = _p.items || DEFAULT_ITEMS;
  return /*#__PURE__*/React.createElement("nav", {
    "aria-label": _p.ariaLabel || "Fil d'Ariane",
    style: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      flexWrap: 'wrap',
      ..._p.style
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: "ChevronRight",
    size: 12,
    style: {
      flexShrink: 0,
      color: 'var(--content-secondary-enable)'
    }
  }), /*#__PURE__*/React.createElement(Crumb, {
    item: item,
    current: i === items.length - 1
  }))));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout-kit/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/layout-kit/Carousel.jsx
try { (() => {
const DEFAULT_ITEMS = [{
  title: "En direct, Moyen-Orient — Les Etats-Unis ont bombardé l'Iran pour la troisième nuit consécutive",
  time: 'Il y a 2 h.'
}, {
  title: "France: le gouvernement joue son budget mais l'Assemblée reste introuvable",
  time: 'Il y a 1 h.'
}, {
  title: 'Suivez la BNS en direct: le taux directeur maintenu, la conférence commence',
  time: 'Il y a 35 min.'
}, {
  title: 'Tour de France, étape 12: les échappés résistent dans les Pyrénées',
  time: 'Il y a 12 min.'
}];
const CONTEXT_TITLE = {
  topPage: 'Top page'
};
const EDITORS = [{
  title: "Jeu de poker menteur: qui reprendra le département de Guy Parmelin?",
  time: 'Il y a 4 h.',
  image: '../../assets/images/choix-parmelin.jpg'
}, {
  title: "Crise politique en Espagne: le coup de poker électoral de Pedro Sánchez",
  time: 'Il y a 5 h.',
  image: '../../assets/images/choix-sanchez.jpg'
}, {
  title: "Malgré le pétrole qui coule à flots au Moyen-Orient, les prix à la pompe continuent de flamber en Suisse",
  time: 'Hier',
  image: '../../assets/images/choix-petrole.jpg'
}, {
  title: "Défense antimissile: l’achat d’un deuxième système prend déjà du retard",
  time: 'Hier',
  image: '../../assets/images/choix-antimissile.jpg'
}];
const MOST_READ = [{
  title: "Mort violente d’une jeune cycliste: la folie routière jugée à Genève",
  time: 'Il y a 1 h.',
  image: '../../assets/images/mostread-cycliste.jpg'
}, {
  title: "Permis et seniors: alors que la population vieillit, les méthodes d'évaluation de la conduite après 75 ans sont de plus en plus contestées",
  time: 'Il y a 2 h.',
  image: '../../assets/images/mostread-permis.jpg'
}, {
  title: "L’affaire Orélien et la confusion des genres, par Metin Arditi",
  time: 'Il y a 6 h.',
  image: '../../assets/images/mostread-arditi.jpg'
}, {
  title: "Frappée par une crise du logement sans précédent, l’Europe se rebelle contre ses élites",
  time: 'Hier',
  image: '../../assets/images/mostread-europe.jpg'
}, {
  title: "Le calvaire de deux tiers des Suisses: en 20 ans, les loyers ont augmenté de 32%",
  time: 'Hier',
  image: '../../assets/images/mostread-loyers.jpg'
}, {
  title: "Affaire Thélyson Orélien: «La réception racisée des livres a toujours cours et vient d'un mode de représentation coloniale»",
  time: 'Hier',
  image: '../../assets/images/mostread-orelien.jpg'
}, {
  title: "Notre graphique: voici la hausse des primes maladie, assureur par assureur",
  time: 'Lundi',
  image: '../../assets/images/mostread-primes.png'
}, {
  title: "«Spirale du mensonge»: la stratégie de Jordan Bardella le mène-t-elle à sa chute définitive?",
  time: 'Lundi',
  image: '../../assets/images/mostread-bardella.jpg'
}, {
  title: "Les Suisses dorment moins bien qu'il y a dix ans",
  time: 'Dimanche',
  image: '../../assets/images/sci-esperance.jpg'
}, {
  title: "Ski: les stations misent sur l'été pour survivre",
  time: 'Dimanche',
  image: '../../assets/images/suisse-3.jpg'
}];
const SUGGESTED = [{
  title: "Les inégalités extrêmes résultent de choix politiques, et il est possible d’y remédier",
  time: 'Il y a 1 h.',
  image: '../../assets/images/sugg-inegalites.jpg'
}, {
  title: "Livrer Genève et Lausanne pour avoir la paix? Ce que céder des territoires signifierait pour l’Ukraine",
  time: 'Il y a 2 h.',
  image: '../../assets/images/sugg-ukraine-territoires.jpg'
}, {
  title: "Incertitude, confiance et coopération: pourquoi certaines sociétés résistent-elles mieux aux chocs?",
  time: 'Il y a 3 h.',
  image: '../../assets/images/sugg-societes-chocs.jpg'
}, {
  title: "Demi Vollering sacrée championne du monde, Marlen Reusser quatrième: deux cyclistes presque parfaites",
  time: 'Il y a 4 h.',
  image: '../../assets/images/sugg-vollering.jpg'
}, {
  title: "Après les polémiques, le succès très tranquille de l'équipe de Suisse en Macédoine du Nord",
  time: 'Il y a 5 h.',
  image: '../../assets/images/sugg-suisse-macedoine.jpg'
}, {
  title: "Andy Burnham, des tribunes d’Everton au 10 Downing Street",
  time: 'Il y a 6 h.',
  image: '../../assets/images/sugg-burnham.jpg'
}, {
  title: "Un succès qui émancipe l’équipe de Suisse de l’affaire Xhaka",
  time: 'Hier',
  image: '../../assets/images/sugg-xhaka.jpg'
}, {
  title: "Les modèles d’IA moins chers bousculent OpenAI et Anthropic",
  time: 'Hier',
  image: '../../assets/images/sugg-ia-moins-chers.jpg'
}, {
  title: "Pressions financières et concurrence, les motivations des géants de l’IA derrière le discours alarmiste",
  time: 'Hier',
  image: '../../assets/images/sugg-ia-alarmiste.jpg'
}, {
  title: "TikTok solde 400 millions de dollars de poursuites aux Etats-Unis pour avoir collecté illégalement des données de mineurs",
  time: 'Lundi',
  image: '../../assets/images/sugg-tiktok.jpg'
}];
const VIDEOS = [ // demo clips of this design system: a poster and a muted clip each
  { title: 'Glaciers : ce que révèlent les carottes de glace', rubric: 'Sciences', duration: '1:45', still: '/_blob/f8e5e003a2f30a31f3e30e5a6ebe7b31', video: '/_blob/0747f308c87207fa744e9ae7885757c0' },
  { title: 'La rédaction répond à vos questions sur les élections', rubric: 'Suisse', duration: '9:00', still: '/_blob/9bf592620c9ed3d98f3b48d4b5a75289', video: '/_blob/6cbe71a7d9f7889ea53085b99ba80348' },
  { title: "Pourquoi Mark Zuckerberg lance-t-il Muse, son agent IA?", rubric: 'Économie', duration: '1:24', still: '/_blob/dca70ec0514fe5bf6f732e9e3fd93bcb', video: '/_blob/8660d0334841125c128fef6caaf7a30c' },
  { title: "«Midterms»: comment le charcutage électoral peut changer le résultat", rubric: 'Monde', duration: '3:26', still: '../../assets/images/video-1.webp' },
  { title: "Le fiasco du F-35 suisse: que s’est-il vraiment passé?", rubric: 'Suisse', duration: '4:12', still: '../../assets/images/video-5.webp' },
];
const PODCASTS = [{
  series: "Brise-Glace",
  title: "Podcast – Dimitri, 26 ans, vierge jusqu’au mariage: «Ce qui me motive à attendre, c’est pouvoir offrir ça à ma future femme»",
  duration: "26 min. d'écoute",
  cover: '../../assets/images/pod-dimitri.jpeg',
  accent: 'var(--color-accent-podcast-brise-glace)'
}, {
  series: "The Olympic Museum Podcast: À la Croisée des Jeux",
  title: "Podcast – Jordan Temongbom-Tombidam: le flag football, du terrain lausannois au rêve olympique",
  partnerLabel: 'Contenu partenaire',
  duration: "24 min. d'écoute",
  cover: '../../assets/images/pod-olympic.jpeg',
  accent: 'var(--color-accent-podcast-monde-sonore)'
}, {
  series: "Feu sacré",
  title: "Podcast – Raymond Knigge, cofondateur d’Interiman Group, numéro un du placement de personnel en Suisse: «C’est durant les crises que j’ai fait les meilleures affaires»",
  duration: "31 min. d'écoute",
  cover: '../../assets/images/pod-knigge.jpeg',
  accent: 'var(--color-accent-podcast-feu-sacre)'
}, {
  series: "Sous la coupole",
  title: "Podcast – Bataille sur les 12%, course au Conseil d’Etat: dans le canton de Vaud, une fin de législature tendue à l’image des derniers mois",
  duration: "28 min. d'écoute",
  cover: '../../assets/images/pod-coupole.avif',
  accent: 'var(--color-accent-podcast-sous-coupole)'
}, {
  series: "Brise-Glace",
  title: "Podcast – Retenter sa chance en amour après une (ou plusieurs) décennie(s) de mariage… et un divorce",
  duration: "22 min. d'écoute",
  cover: '../../assets/images/pod-amour.jpeg',
  accent: 'var(--color-accent-podcast-brise-glace)'
}];
const VARIANTS = {
  live: {
    items: DEFAULT_ITEMS,
    kind: 'article',
    live: true
  },
  editors: {
    title: 'Le choix de la rédaction',
    items: EDITORS,
    kind: 'article',
    allActions: true,
    readTime: true
  },
  mostRead: {
    title: 'Articles les plus lus',
    items: MOST_READ.slice(0, 8),
    kind: 'article',
    allActions: true,
    ranked: true,
    readTime: true
  },
  suggested: {
    title: 'Suggéré pour vous',
    items: SUGGESTED,
    kind: 'article',
    allActions: true,
    readTime: true
  },
  videos: {
    title: 'En vidéos',
    items: VIDEOS,
    kind: 'video'
  },
  podcasts: {
    title: 'Podcasts',
    items: PODCASTS,
    kind: 'podcast'
  }
};
const LiveDot = () => /*#__PURE__*/React.createElement("svg", {
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  style: {
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement("circle", {
  cx: "10",
  cy: "10",
  r: "10",
  fill: "#950B24",
  fillOpacity: "0.1"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "9.99989",
  cy: "10",
  r: "8.13953",
  fill: "#950B24",
  fillOpacity: "0.2"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "9.99993",
  cy: "10.0001",
  r: "4.88372",
  fill: "#950B24"
}));
const READ_TIMES = [5, 8, 4, 12, 6, 3, 9, 7, 5, 10];
function VideoSlot({ c, rank }) {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%", minHeight: 320, borderRadius: 2, overflow: "hidden", boxShadow: "var(--shadow-base)", background: "var(--background-static-dark-raised)" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0 } }, /* @__PURE__ */ React.createElement(__ds_scope.VideoCard, { mode: "app", format: "short", fill: true, playWhenVisible: true, title: c.title, rubric: c.rubric, duration: c.duration, still: c.image, video: c.video, subtitles: c.subtitles, onClick: c.onClick })), rank != null && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "absolute", left: 0, right: 0, top: 0, aspectRatio: "16/9", pointerEvents: "none", zIndex: 4 } }, /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: 16, bottom: -37.5, fontFamily: "var(--font-heading)", fontWeight: "var(--font-weight-medium)", fontSize: 180, lineHeight: "180px", whiteSpace: "nowrap", color: "var(--content-static-light)", WebkitMaskImage: "linear-gradient(to bottom,#000 35%,transparent 79%)", maskImage: "linear-gradient(to bottom,#000 35%,transparent 79%)" } }, rank)));
}

/** An article teaser whose picture is a video loop (`loop`: the clip, `image`: its poster): the loop takes the picture's place,
 * plays by itself everywhere, muted, and only has a pause button — no duration, no sound (guidelines « Cartes vidéo »). */
function CardLoop({ c }) {
  const [on, setOn] = React.useState(true); const ref = React.useRef(null);
  React.useEffect(() => { const v = ref.current; if (!v) return; if (on) { const p = v.play && v.play(); if (p && p.catch) p.catch(() => {}); } else if (v.pause) v.pause(); }, [on]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("video", { ref: ref, src: c.loop, poster: c.image, muted: true, loop: true, playsInline: true, autoPlay: true, style: { display: 'block', width: '100%', aspectRatio: '16/9', objectFit: 'cover', background: 'var(--background-static-dark-raised)' } }), /*#__PURE__*/React.createElement("button", { type: "button", "aria-label": on ? 'Mettre la vidéo en pause' : 'Lire la vidéo', onPointerDown: (e) => e.stopPropagation(), onClick: (e) => { e.stopPropagation(); setOn(!on); }, style: { position: 'absolute', left: 'var(--spacing-2)', bottom: 'var(--spacing-2)', width: 28, height: 28, padding: 0, border: 0, borderRadius: 'var(--radius-full)', background: 'var(--background-scrim)', color: 'var(--content-static-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, { name: on ? 'Pause' : 'Play', size: 16 })));
}
function Card({
  c,
  live,
  allActions,
  rank,
  readTime,
  index = 0
}) {
  const CardContent = typeof window !== 'undefined' ? window.CardContent : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      cursor: 'pointer',
      boxSizing: 'border-box',
      background: 'var(--background-base-enable)',
      borderRadius: 2,
      boxShadow: 'var(--shadow-base)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, c.image && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden'
    }
  }, c.loop ? /*#__PURE__*/React.createElement(CardLoop, { c: c }) : /*#__PURE__*/React.createElement("img", {
    src: c.image,
    alt: "",
    style: {
      display: 'block',
      width: '100%',
      aspectRatio: '16/9',
      objectFit: 'cover'
    }
  }), rank != null && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 16,
      bottom: -37.5,
      fontFamily: 'var(--font-heading)',
      fontWeight: 'var(--font-weight-medium)',
      fontSize: 180,
      lineHeight: '180px',
      whiteSpace: 'nowrap',
      color: 'var(--content-static-light)',
      WebkitMaskImage: 'linear-gradient(to bottom,#000 35%,transparent 79%)',
      maskImage: 'linear-gradient(to bottom,#000 35%,transparent 79%)',
      pointerEvents: 'none'
    }
  }, rank)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      flex: 1
    }
  }, live && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontFamily: '"General Sans",sans-serif',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '16px',
      color: 'var(--content-primary-enable)'
    }
  }, /*#__PURE__*/React.createElement(LiveDot, null), "EN DIRECT"), CardContent ? /*#__PURE__*/React.createElement(CardContent, {
    variant: "default",
    textSize: "heading4",
    title: c.title,
    icon1: /*#__PURE__*/React.createElement("span", null),
    style: {
      width: '100%'
    },
    hasACategory: false,
    hasAnAuthor: false,
    hasALead: false,
    hasLiveBadge: false,
    hasLiveBulletPoint: false,
    isAPartnershipArticle: false,
    isSponsored: false
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontWeight: 500,
      fontSize: 'var(--text-heading-4-font-size)',
      lineHeight: 'var(--text-heading-4-line-height)',
      color: 'var(--content-base-enable)',
      textWrap: 'pretty'
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: 8,
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans",sans-serif',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '16px',
      color: 'var(--content-tertiary-enable)'
    }
  }, readTime ? `${c.readTime ?? READ_TIMES[index % READ_TIMES.length]} min. de lecture` : c.time), /*#__PURE__*/React.createElement(__ds_scope.CardActions, {
    show: {
      save: true,
      playlist: !!allActions,
      audio: !!allActions
    }
  }))));
}

function VideoRail({ title, items, linkLabel = "Voir plus", layout = "mobile", style }) {
  const desktop = layout === "desktop", tablet = layout === "tablet";
  const ref = React.useRef(null);
  const drag = React.useRef(null);
  const [active, setActive] = React.useState(0);
  const [bar, setBar] = React.useState({ l: 0, w: 100 });
  const [hover, setHover] = React.useState(-1);
  const measure = () => {
    const sc = ref.current;
    if (!sc || !sc.children.length) return;
    const step = sc.children[0].offsetWidth + 10;
    setActive(Math.max(0, Math.min(items.length - 1, Math.round(sc.scrollLeft / step))));
    const max = sc.scrollWidth - sc.clientWidth;
    const w = Math.max(12, sc.clientWidth / sc.scrollWidth * 100);
    setBar({ w, l: max > 0 ? sc.scrollLeft / max * (100 - w) : 0 });
  };
  React.useEffect(() => {
    measure();
  }, [items.length]);
  const down = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const sc = ref.current;
    drag.current = { x: e.clientX, left: sc.scrollLeft, v: 0, t: performance.now(), px: e.clientX, moved: false };
  };
  const move = (e) => {
    const d = drag.current, sc = ref.current;
    if (!d) return;
    if (e.buttons === 0) { up(); return; }
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      sc.style.scrollSnapType = "none";
    }
    if (!d.moved) return;
    sc.scrollLeft = d.left - dx;
    const now = performance.now();
    if (now > d.t) {
      d.v = (e.clientX - d.px) / (now - d.t);
      d.t = now;
      d.px = e.clientX;
    }
    e.preventDefault();
  };
  const up = () => {
    const d = drag.current, sc = ref.current;
    drag.current = null;
    if (!d || !d.moved) return;
    const block = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      sc.removeEventListener("click", block, true);
    };
    sc.addEventListener("click", block, true);
    setTimeout(() => sc.removeEventListener("click", block, true), 300);
    const step = sc.children[0].offsetWidth + 10;
    let i = Math.round(sc.scrollLeft / step);
    if (d.v < -0.25 && i * step <= sc.scrollLeft + 2) i += 1;
    else if (d.v > 0.25 && i * step >= sc.scrollLeft - 2) i -= 1;
    i = Math.max(0, Math.min(items.length - 1, i));
    sc.scrollTo({ left: i * step, behavior: "smooth" });
    setTimeout(() => {
      sc.style.scrollSnapType = "";
    }, 450);
  };
  return /* @__PURE__ */ React.createElement("section", { style: { display: "flex", flexDirection: "column", gap: 16, width: "100%", ...style } }, title && /* @__PURE__ */ React.createElement(__ds_scope.Title, { label: title, linkLabel, showLink: true, rule: !desktop }), /* @__PURE__ */ React.createElement(
    "div",
    {
      ref,
      onScroll: measure,
      onPointerDown: down,
      onPointerMove: move,
      onPointerUp: up,
      onPointerCancel: up,
      onPointerLeave: up,
      style: { margin: desktop ? 0 : "0 -16px", padding: desktop ? 0 : "0 16px", display: "flex", gap: 10, overflowX: "auto", scrollSnapType: "x mandatory", scrollPadding: "0 16px", scrollbarWidth: "none", cursor: "grab", touchAction: "pan-x pan-y", overscrollBehaviorX: "contain" }
    },
    items.map((c, i) => /* @__PURE__ */ React.createElement("div", { key: i, onMouseEnter: desktop ? (e) => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(i); } : void 0, onMouseLeave: desktop ? () => setHover((h) => h === i ? -1 : h) : void 0, style: { flex: desktop ? "0 0 calc((100% - 30px) / 4)" : tablet ? "0 0 calc((100% - 48px) / 3)" : "0 0 calc(100% - 28px)", scrollSnapAlign: "start", minWidth: 0 } }, /* @__PURE__ */ React.createElement(__ds_scope.VideoCard, { mode: "app", ...c, autoPlay: desktop ? i === hover : i === active, playDelay: desktop ? 0 : void 0 })))
  ), /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "relative", height: 4, margin: "0 auto", width: 120, borderRadius: "var(--radius-full)", background: "var(--border-secondary-enable)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: 0, bottom: 0, left: bar.l + "%", width: bar.w + "%", borderRadius: "var(--radius-full)", background: "var(--content-base-enable)", transition: "left .15s linear" } })), /* @__PURE__ */ React.createElement("span", { style: { alignSelf: "center", marginTop: -8, fontFamily: "var(--font-sans)", fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", color: "var(--content-secondary-enable)" } }, active + 1, " / ", items.length));
}

const RECIRC = { // « Pour vous » and « Lire aussi » under an article (RecircCarouselV3)
  forYou: { title: 'Pour vous', variant: 'dark', items: [
    { title: "Décryptage: les entrées en bourse des géants de l'IA vont-elles coûter cher aux petits porteurs?", img: '../../assets/images/sugg-ia-moins-chers.jpg' },
    { title: 'À Genève, la mobilité douce redessine les quais du Rhône', img: '../../assets/images/cycliste-geneve.jpg' },
    { title: 'Climat: les glaciers alpins ont perdu un dixième de leur volume en deux ans', img: '../../assets/images/eco-3.jpg' },
    { title: 'COP31: les petits États insulaires du Pacifique donnent de la voix', img: '../../assets/images/sci-cop31.jpg' },
    { title: 'Logement: Zurich rase ses vieux quartiers pour construire plus haut', img: '../../assets/images/mostread-loyers.jpg' }] },
  readAlso: { title: 'Lire aussi', variant: 'partner', items: [
    { title: 'Devenir propriétaire en Suisse: ce qui change en 2027', img: '../../assets/images/eco-4.jpg', partner: true },
    { title: 'Énergie: comment les PME suisses réduisent leur facture', img: '../../assets/images/eco-2.jpg', partner: true },
    { title: "Trois itinéraires en train pour redécouvrir l'arc lémanique cet été", img: '../../assets/images/sci-fribourg.jpg', partner: true },
    { title: 'Artisanat: le cuir suisse séduit une nouvelle génération', img: '../../assets/images/suisse-3.jpg', partner: true }] },
};
/** Draggable recirculation rail of live article teasers. `context` supplies the section title. */
function Carousel(_p = {}) {
  const {
    variant = 'live',
    context = 'none',
    items,
    title: titleProp,
    style
  } = _p;
  const preset = VARIANTS[variant] || VARIANTS.live;
  const list = items || preset.items;
  const track = React.useRef(null);
  const drag = React.useRef(null);
  const glide = (sc, v0) => {
    if (Math.abs(v0) < 0.08) return;
    let v = v0,
      last = performance.now();
    if (sc._raf) cancelAnimationFrame(sc._raf);
    const step = now => {
      const dt = Math.min(now - last, 32);
      last = now;
      sc.scrollLeft -= v * dt;
      v *= Math.pow(0.994, dt);
      if (Math.abs(v) > 0.06 && sc.scrollLeft > 0 && sc.scrollLeft < sc.scrollWidth - sc.clientWidth) sc._raf = requestAnimationFrame(step);
    };
    sc._raf = requestAnimationFrame(step);
  };
  const dragDown = e => {
    const sc = track.current;
    if (!sc) return;
    if (sc._raf) cancelAnimationFrame(sc._raf);
    drag.current = {
      x: e.clientX,
      left: sc.scrollLeft,
      moved: false,
      v: 0,
      t: performance.now(),
      px: e.clientX
    };
    sc.style.cursor = 'grabbing';
  };
  const dragMove = e => {
    const sc = track.current,
      d = drag.current;
    if (!sc || !d) return;
    if (e.buttons === 0) { dragUp(e); return; }
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 3) { d.moved = true; try { sc.setPointerCapture(e.pointerId); } catch (_) {} }
    sc.scrollLeft = d.left - dx;
    const now = performance.now(),
      dt = now - d.t;
    if (dt > 0) {
      d.v = (e.clientX - d.px) / dt;
      d.t = now;
      d.px = e.clientX;
    }
  };
  const dragUp = e => {
    const sc = track.current,
      d = drag.current;
    if (!sc || !d) return;
    drag.current = null;
    sc.style.cursor = 'grab';
    try {
      sc.releasePointerCapture(e.pointerId);
    } catch (_) {}
    if (performance.now() - d.t < 90) glide(sc, d.v);
    if (d.moved) {
      const sw = ev => {
        ev.stopPropagation();
        ev.preventDefault();
        sc.removeEventListener('click', sw, true);
      };
      sc.addEventListener('click', sw, true);
    }
  };
  const title = titleProp ?? (CONTEXT_TITLE[context] || preset.title);
  if (RECIRC[variant]) { const r = RECIRC[variant]; return /*#__PURE__*/React.createElement(__ds_scope.CarouselRecirculation, { title: titleProp ?? r.title, variant: r.variant, items: items || r.items, layout: _p.layout === 'desktop' ? 'grid' : _p.layout === 'tablet' ? 'tablet' : 'carousel', onSelect: _p.onSelect, style }); }
  if (preset.kind === 'video') return /*#__PURE__*/React.createElement(VideoRail, { title, items: list, layout: _p.layout || (_p.desktop ? 'desktop' : 'mobile'), style });
  const width = preset.kind === 'article' ? 272 : preset.kind === 'video' ? 'calc(100% - 28px)' : 288;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      ...style
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontWeight: 500,
      fontSize: 'var(--text-heading-3-font-size)',
      lineHeight: 'var(--text-heading-3-line-height)',
      color: 'var(--content-base-enable)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    ref: track,
    onPointerDown: dragDown,
    onPointerMove: dragMove,
    onPointerUp: dragUp,
    onPointerLeave: dragUp,
    style: {
      display: 'flex',
      gap: preset.kind === 'video' ? 10 : 16,
      overflowX: 'auto',
      padding: '8px 6px 20px',
      margin: '-8px -6px 0',
      cursor: 'grab',
      touchAction: 'pan-y',
      userSelect: 'none',
      scrollbarWidth: 'none'
    }
  }, list.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width,
      flexShrink: 0,
      position: 'relative',
      display: 'flex'
    }
  }, preset.kind === 'podcast' ? /*#__PURE__*/React.createElement(__ds_scope.PodcastCard, c) : preset.kind === 'video' ? /*#__PURE__*/React.createElement(__ds_scope.VideoCard, { mode: 'app', ...c }) : c.type === 'video' ? React.createElement(VideoSlot, { c, rank: preset.ranked ? i + 1 : null }) : /*#__PURE__*/React.createElement(Card, {
    c: c,
    live: !!preset.live && i === 0,
    allActions: !!preset.allActions,
    rank: preset.ranked ? i + 1 : null,
    readTime: !!preset.readTime,
    index: i
  })))));
}
Object.assign(__ds_scope, { Carousel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout-kit/Carousel.jsx", error: String((e && e.message) || e) }); }

// components/layout-kit/CarouselRecirculation.jsx
try { (() => {
const SANS = "var(--font-sans)";
const SERIF = "var(--font-serif)";
const CARD_W = 212, GAP = 16, STEP = CARD_W + GAP;
function InfoMark() {
  return /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", style: { flex: "0 0 14px" } }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React.createElement("path", { d: "M12 11v5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7.6v.4" }));
}
function RecircMedia({ item, pillTop }) {
  const ref = React.useRef(null);
  const held = React.useRef(false);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !held.current) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {
        });
      } else v.pause();
    }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, [item.video]);
  const toggle = (e) => {
    e.stopPropagation();
    e.preventDefault();
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      held.current = false;
      const p = v.play();
      if (p && p.catch) p.catch(() => {
      });
    } else {
      held.current = true;
      v.pause();
    }
  };
  const chip = { width: 30, height: 30, padding: 0, border: 0, borderRadius: "var(--radius-full)", background: "color-mix(in srgb, var(--background-static-dark) 72%, transparent)", color: "var(--content-static-light)", display: "flex", alignItems: "center", justifyContent: "center" };
  return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%", aspectRatio: "3/2", background: "var(--background-secondary-enable)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("img", { src: item.img, alt: "", draggable: false, loading: "lazy", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" } }), item.video && /* @__PURE__ */ React.createElement("video", { ref, src: item.video, poster: item.img, muted: true, loop: true, playsInline: true, autoPlay: true, preload: "metadata", "aria-hidden": "true", onPlay: () => setPaused(false), onPause: () => setPaused(true), style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" } }), item.video && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 10, ...pillTop ? { top: 10 } : { bottom: 10 }, display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": paused ? "Lire la vid\xE9o" : "Mettre la vid\xE9o en pause", onClick: toggle, onPointerDown: (e) => e.stopPropagation(), style: { ...chip, cursor: "pointer" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: paused ? "Play" : "Pause", size: 14 })), item.type === "video" && /* @__PURE__ */ React.createElement("span", { role: "img", "aria-label": "Son coup\xE9", style: chip }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Mute", size: 14 }))));
}
function VideoFace({ item, hover, mobile }) {
  const ref = React.useRef(null);
  const box = React.useRef(null);
  const [vis, setVis] = React.useState(false);
  const [hov, setHov] = React.useState(false);
  const [held, setHeld] = React.useState(false);
  React.useEffect(() => {
    const el = box.current;
    if (hover || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVis(e.intersectionRatio >= 0.85), { threshold: [0, 0.5, 0.85, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [hover]);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    if (hover || !vis) {
      setReady(false);
      return;
    }
    const t = setTimeout(() => setReady(true), 1e3);
    return () => clearTimeout(t);
  }, [vis, hover]);
  const playing = !!item.video && (hover ? hov : vis && ready && !held);
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {
      });
    } else v.pause();
  }, [playing]);
  const chip = { width: 30, height: 30, padding: 0, border: 0, borderRadius: "var(--radius-full)", background: "color-mix(in srgb, var(--background-static-dark) 72%, transparent)", color: "var(--content-static-light)", display: "flex", alignItems: "center", justifyContent: "center" };
  const show = playing || !hover && held;
  const [tone, setTone] = React.useState(item.tone || "var(--background-static-dark-raised)");
  React.useEffect(() => {
    if (item.tone || !item.toneFrom || typeof document === "undefined") return;
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = 8;
        c.height = 8;
        const x = c.getContext("2d");
        x.drawImage(im, 0, im.naturalHeight * 0.9, im.naturalWidth, im.naturalHeight * 0.1, 0, 0, 8, 8);
        const d = x.getImageData(0, 0, 8, 8).data;
        let r = 0, g = 0, b = 0;
        for (let i = 0; i < d.length; i += 4) {
          r += d[i];
          g += d[i + 1];
          b += d[i + 2];
        }
        const n = d.length / 4;
        setTone(`rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`);
      } catch (_) {
      }
    };
    im.src = item.toneFrom;
  }, [item.toneFrom, item.tone]);
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      ref: box,
      onMouseEnter: hover ? (e) => {
        if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHov(true);
      } : void 0,
      onMouseLeave: hover ? () => setHov(false) : void 0,
      style: { position: "absolute", inset: 0, background: "var(--background-static-dark-raised)", overflow: "hidden" }
    },
    /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: tone } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%", aspectRatio: "3/2", overflow: "hidden", flex: "none" } }, /* @__PURE__ */ React.createElement("img", { src: item.img, alt: "", draggable: false, loading: "lazy", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", display: "block" } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, height: "45%", background: `linear-gradient(to top, ${tone}, color-mix(in srgb, ${tone} 0%, transparent))` } })), /* @__PURE__ */ React.createElement("div", { style: { padding: mobile ? "12px 13px 14px" : "14px 16px 18px", display: "flex", flexDirection: "column", gap: 8, flex: 1 } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontSize: 10, lineHeight: "12px", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--color-premium-300)" } }, item.rubric || "Vid\xE9o"), /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontFamily: SERIF, fontWeight: 600, fontSize: mobile ? 17 : 18, lineHeight: 1.24, color: "var(--content-static-light)", textWrap: "pretty", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" } }, item.title), /* @__PURE__ */ React.createElement("span", { style: { marginTop: "auto", fontFamily: SANS, fontSize: 11, lineHeight: "14px", color: "color-mix(in srgb, var(--content-static-light) 66%, transparent)" } }, item.meta || "Vid\xE9o"))),
    item.video && /* @__PURE__ */ React.createElement("video", { ref, src: item.video, muted: true, loop: true, playsInline: true, preload: "metadata", "aria-hidden": "true", style: { position: "absolute", inset: 0, zIndex: 1, width: "100%", height: "100%", objectFit: "cover", background: "var(--background-static-dark)", pointerEvents: "none", opacity: playing ? 1 : 0, transition: "opacity .3s" } }),
    item.video && show && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", zIndex: 2, left: 10, top: 10, display: "flex", gap: 6 } }, !hover && /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": held ? "Lire la vid\xE9o" : "Mettre la vid\xE9o en pause", onClick: (e) => {
      e.stopPropagation();
      e.preventDefault();
      setHeld(!held);
    }, onPointerDown: (e) => e.stopPropagation(), style: { ...chip, cursor: "pointer" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: held ? "Play" : "Pause", size: 14 })), /* @__PURE__ */ React.createElement("span", { role: "img", "aria-label": "Son coup\xE9", style: chip }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Mute", size: 14 })))
  );
}
function RecircCard({ item, variant, mobile, active, onSelect }) {
  if (item.type === "webinar") return /* @__PURE__ */ React.createElement("div", { "data-rcard": "", style: { flex: mobile ? `0 0 ${CARD_W}px` : void 0, minWidth: 0 } }, /* @__PURE__ */ React.createElement(__ds_scope.VideoCard, { mode: "app", type: "webinar", format: "short", split: true, autoPlay: mobile ? !!active : false, hoverPlay: !mobile, title: item.title, rubric: item.meta || "Replay", duration: item.duration, still: item.img, video: item.video, onClick: onSelect ? () => onSelect(item) : void 0 }));
  const dark = variant === "dark";
  const lines = mobile ? 3 : 4;
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      "data-rcard": "",
      onClick: onSelect ? () => onSelect(item) : void 0,
      style: { flex: mobile ? `0 0 ${CARD_W}px` : void 0, background: dark ? "var(--background-static-dark-raised)" : "var(--background-base-enable)", borderRadius: 10, overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column", boxShadow: "none" }
    },
    /* @__PURE__ */ React.createElement(RecircMedia, { item }),
    /* @__PURE__ */ React.createElement("div", { style: { padding: mobile ? "12px 14px 14px" : "14px 16px 20px", display: "flex", flexDirection: "column", gap: 6, fontFamily: dark ? SERIF : SANS, fontSize: mobile ? 16 : 18, lineHeight: 1.24, fontWeight: 600, color: dark ? "var(--content-static-light)" : "var(--content-base-enable)" } }, !dark && /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 4, fontFamily: SANS, fontSize: 11, lineHeight: "14px", fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--content-secondary-enable)" } }, /* @__PURE__ */ React.createElement(InfoMark, null), item.label || "Contenu partenaire"), /* @__PURE__ */ React.createElement("span", { style: { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden", maxHeight: `${lines * 1.24}em` } }, item.title))
  );
}
const EDITO_W = 264, EDITO_W_TAB = 300, EDITO_GAP = 14;
function EditoCard({ item, rank, mobile, onSelect, w = EDITO_W }) {
  const lines = mobile ? 4 : 4;
  if (item.type === "video") return /* @__PURE__ */ React.createElement(
    "div",
    {
      "data-rcard": "",
      onClick: onSelect ? () => onSelect(item) : void 0,
      role: "link",
      "aria-label": "Regarder la vid\xE9o : " + item.title,
      style: { flex: mobile ? `0 0 ${w}px` : void 0, minWidth: 0, minHeight: 300, position: "relative", borderRadius: 2, overflow: "hidden", cursor: "pointer" }
    },
    /* @__PURE__ */ React.createElement(VideoFace, { item, hover: !mobile, mobile }),
    rank != null && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "absolute", zIndex: 3, left: 0, right: 0, top: 0, aspectRatio: "3 / 2", pointerEvents: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: 12, bottom: -6, fontFamily: SERIF, fontSize: 72, lineHeight: 1, fontWeight: 700, color: "var(--content-static-light)", opacity: 0.92, textShadow: "0 2px 12px rgba(0,0,0,.45)" } }, rank))
  );
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      "data-rcard": "",
      onClick: onSelect ? () => onSelect(item) : void 0,
      style: { flex: mobile ? `0 0 ${w}px` : void 0, minWidth: 0, background: "color-mix(in srgb, var(--content-static-light) 8%, transparent)", borderRadius: 2, overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column" }
    },
    /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement(RecircMedia, { item, pillTop: rank != null }), rank != null && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "absolute", left: 0, right: 0, bottom: 0, height: "64%", background: "linear-gradient(0deg, color-mix(in srgb, var(--background-static-dark) 82%, transparent), transparent)", pointerEvents: "none" } }), rank != null && /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { position: "absolute", left: 12, bottom: -6, fontFamily: SERIF, fontSize: 72, lineHeight: 1, fontWeight: 700, color: "var(--content-static-light)", opacity: 0.92, pointerEvents: "none" } }, rank)),
    /* @__PURE__ */ React.createElement("div", { style: { padding: mobile ? "12px 13px 14px" : "14px 16px 18px", display: "flex", flexDirection: "column", gap: 8, flex: 1 } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontSize: 10, lineHeight: "12px", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--color-premium-300)" } }, item.rubric || "Le Temps"), /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontFamily: SERIF, fontWeight: 600, fontSize: mobile ? 17 : 18, lineHeight: 1.24, color: "var(--content-static-light)", textWrap: "pretty", display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" } }, item.title), /* @__PURE__ */ React.createElement("span", { style: { marginTop: "auto", fontFamily: SANS, fontSize: 11, lineHeight: "14px", color: "color-mix(in srgb, var(--content-static-light) 66%, transparent)" } }, item.meta || (item.video ? "Vid\xE9o" : "3 min. de lecture")))
  );
}
function EditoButton({ dir, off, onClick }) {
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      "aria-label": dir < 0 ? "Pr\xE9c\xE9dent" : "Suivant",
      "aria-disabled": off || void 0,
      onClick: off ? void 0 : onClick,
      style: { flex: "0 0 40px", width: 40, height: 40, padding: 0, border: 0, borderRadius: "var(--radius-full)", background: off ? "var(--background-secondary-enable)" : "var(--background-primary-enable)", color: off ? "var(--content-base-enable)" : "var(--content-static-light)", cursor: off ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 160ms ease, color 160ms ease" }
    },
    /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: dir < 0 ? "ArrowLeft" : "ArrowRight", size: 16 })
  );
}
function Arrow({ dir, off, onClick, top = 59 }) {
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      "aria-label": dir < 0 ? "Articles pr\xE9c\xE9dents" : "Articles suivants",
      "aria-disabled": off || void 0,
      onClick: off ? void 0 : onClick,
      style: {
        position: "absolute",
        top,
        [dir < 0 ? "left" : "right"]: -14,
        zIndex: 6,
        width: 40,
        height: 40,
        padding: 0,
        border: 0,
        borderRadius: "var(--radius-full)",
        background: off ? "var(--background-disable)" : "var(--background-primary-enable)",
        color: off ? "var(--content-disable)" : "var(--content-static-light)",
        boxShadow: "0 2px 10px rgba(0,0,0,.28)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: off ? "default" : "pointer",
        transition: "background .2s, color .2s"
      }
    },
    /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: dir < 0 ? "ArrowLeft" : "ArrowRight", size: 18 })
  );
}
function CarouselRecirculation({ title, items = [], variant = "dark", layout = "carousel", numbered = false, onSelect, bleed = true, className, style }) {
  const ref = React.useRef(null);
  const drag = React.useRef(null);
  const [edge, setEdge] = React.useState({ s: true, e: false });
  const [act, setAct] = React.useState(0);
  const [prog, setProg] = React.useState({ w: 33, ml: 0 });
  const edito = variant === "editorial";
  const dark = variant === "dark" || edito;
  const mobile = layout !== "grid";
  const step = CARD_W + GAP;
  const tablet = layout === "tablet";
  const upd = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const s = el.scrollLeft <= 2, e = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setEdge((p) => p.s === s && p.e === e ? p : { s, e });
    const max = el.scrollWidth - el.clientWidth, vis = Math.max(18, Math.min(1, el.clientWidth / Math.max(1, el.scrollWidth)) * 100), ml = (max > 0 ? el.scrollLeft / max : 0) * (100 - vis);
    setProg((p) => Math.abs(p.w - vis) < 0.5 && Math.abs(p.ml - ml) < 0.5 ? p : { w: vis, ml });
    const r = el.getBoundingClientRect();
    let bi = 0, bv = -1;
    Array.prototype.forEach.call(el.querySelectorAll(":scope > [data-rcard]"), (c, i) => {
      const b = c.getBoundingClientRect();
      if (!b.width) return;
      const v = Math.max(0, Math.min(b.right, r.right) - Math.max(b.left, r.left)) / b.width;
      if (v > bv + 0.02) {
        bv = v;
        bi = i;
      }
    });
    setAct((p) => p === bi ? p : bi);
  }, []);
  React.useEffect(() => {
    if (mobile) requestAnimationFrame(upd);
  }, [mobile, items.length, upd]);
  const tween = (el, target) => {
    const start = el.scrollLeft, t0 = performance.now();
    cancelAnimationFrame(el._raf);
    const step2 = (now) => {
      const p = Math.min((now - t0) / 320, 1);
      el.scrollLeft = start + (target - start) * (1 - Math.pow(1 - p, 3));
      upd();
      if (p < 1) el._raf = requestAnimationFrame(step2);
    };
    el._raf = requestAnimationFrame(step2);
  };
  const go = (d) => {
    const el = ref.current;
    if (!el) return;
    if (edito) {
      const pas = Math.max(200, el.clientWidth * 0.8) * d;
      tween(el, Math.max(0, Math.min(el.scrollLeft + pas, el.scrollWidth - el.clientWidth)));
      return;
    }
    const max = el.scrollWidth - el.clientWidth;
    const center = Math.max(0, (el.clientWidth - (step - GAP)) / 2 - 6);
    const idx = Math.round((el.scrollLeft + center) / step) + d;
    tween(el, Math.max(0, Math.min(idx * step - center, max)));
  };
  const down = (e) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(el._raf);
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, moved: false, axis: null, v: 0, t: performance.now(), lx: e.clientX, id: e.pointerId };
  };
  const move = (e) => {
    const el = ref.current, d = drag.current;
    if (!el || !d) return;
    if (e.buttons === 0) {
      up();
      return;
    }
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
      d.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (d.axis === "y") {
        drag.current = null;
        return;
      }
      d.moved = true;
      el.style.cursor = "grabbing";
      try {
        el.setPointerCapture(d.id);
      } catch (_) {
      }
    }
    const now = performance.now(), dt = Math.max(1, now - d.t);
    d.v = 0.8 * ((e.clientX - d.lx) / dt) + 0.2 * d.v;
    d.t = now;
    d.lx = e.clientX;
    el.scrollLeft = d.left - dx;
    upd();
  };
  const up = () => {
    const el = ref.current, d = drag.current;
    drag.current = null;
    if (!el || !d || !d.moved) return;
    el.style.cursor = "grab";
    let v = performance.now() - d.t > 80 ? 0 : d.v, last = performance.now();
    const glide = (now) => {
      const dt = Math.max(0, Math.min(now - last, 32));
      last = Math.max(last, now);
      el.scrollLeft -= v * dt;
      v *= Math.pow(0.995, dt);
      upd();
      if (Math.abs(v) > 0.02 && el.scrollLeft > 0 && el.scrollLeft < el.scrollWidth - el.clientWidth) el._raf = requestAnimationFrame(glide);
    };
    if (Math.abs(v) > 0.05) el._raf = requestAnimationFrame(glide);
    const sw = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      el.removeEventListener("click", sw, true);
    };
    el.addEventListener("click", sw, true);
    setTimeout(() => el.removeEventListener("click", sw, true), 60);
  };
  const bg = dark ? "var(--background-static-dark)" : "var(--background-secondary-enable)";
  const head = dark ? "var(--content-static-light)" : "var(--content-base-enable)";
  if (edito && !mobile) {
    return /* @__PURE__ */ React.createElement("section", { className, "data-bleed": bleed ? "" : void 0, style: { background: bg, padding: "36px 40px", ...bleed ? { boxShadow: `0 0 0 100vmax ${bg}`, clipPath: "inset(0 -100vmax)" } : {}, ...style } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 18 } }, title && /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontFamily: SERIF, fontSize: 22, lineHeight: 1.2, fontWeight: 700, color: head } }, title), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 24 } }, items.slice(0, 4).map((it, i) => /* @__PURE__ */ React.createElement(EditoCard, { key: i, item: it, rank: numbered ? i + 1 : null, mobile: false, onSelect })))));
  }
  if (edito) {
    return /* @__PURE__ */ React.createElement("section", { className, style: { background: bg, padding: tablet ? "30px 32px 26px" : "24px 20px 22px", display: "flex", flexDirection: "column", gap: 12, ...style } }, title && /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontFamily: SERIF, fontSize: tablet ? 21 : 19, lineHeight: 1.2, fontWeight: 700, color: head } }, title), /* @__PURE__ */ React.createElement(
      "div",
      {
        ref,
        onScroll: upd,
        onPointerDown: down,
        onPointerMove: move,
        onPointerUp: up,
        onPointerCancel: up,
        style: { display: "flex", gap: EDITO_GAP, overflowX: "auto", padding: "8px 6px 18px", margin: "-8px -6px 0", cursor: "grab", touchAction: "pan-x pan-y", overscrollBehaviorX: "contain", WebkitOverflowScrolling: "touch", userSelect: "none", scrollbarWidth: "none" }
      },
      items.map((it, i) => /* @__PURE__ */ React.createElement(EditoCard, { key: i, item: it, rank: numbered ? i + 1 : null, mobile: true, w: tablet ? EDITO_W_TAB : EDITO_W, onSelect }))
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, height: 3, borderRadius: 2, background: "color-mix(in srgb, var(--content-static-light) 22%, transparent)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { height: "100%", width: `${prog.w}%`, marginLeft: `${prog.ml}%`, background: "var(--content-primary-enable)", borderRadius: 2, transition: "width 200ms ease" } })), /* @__PURE__ */ React.createElement(EditoButton, { dir: -1, off: edge.s, onClick: () => go(-1) }), /* @__PURE__ */ React.createElement(EditoButton, { dir: 1, off: edge.e, onClick: () => go(1) })));
  }
  if (!mobile) {
    return /* @__PURE__ */ React.createElement("section", { className, "data-bleed": bleed ? "" : void 0, style: { background: bg, padding: dark ? "48px 40px" : "40px 40px 56px", ...bleed ? { boxShadow: `0 0 0 100vmax ${bg}`, clipPath: "inset(0 -100vmax)" } : {}, ...style } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 } }, title && /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontFamily: SANS, fontSize: 22, fontWeight: 600, color: head } }, title), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 24 } }, items.slice(0, 4).map((it, i) => /* @__PURE__ */ React.createElement(RecircCard, { key: i, item: it, variant, mobile: false, onSelect })))));
  }
  return /* @__PURE__ */ React.createElement("section", { className, style: { background: bg, padding: tablet ? dark ? "36px 32px 16px" : "32px 32px 36px" : dark ? "28px 20px 8px" : "24px 20px 28px", ...style } }, title && /* @__PURE__ */ React.createElement("h2", { style: { margin: "0 0 14px", fontFamily: SANS, fontSize: tablet ? 20 : 18, fontWeight: 600, color: head } }, title), /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement(
    "div",
    {
      ref,
      onScroll: upd,
      onPointerDown: down,
      onPointerMove: move,
      onPointerUp: up,
      onPointerCancel: up,
      style: { display: "flex", gap: GAP, overflowX: "auto", padding: "8px 6px 20px", margin: "-8px -6px 0", cursor: "grab", touchAction: "pan-x pan-y", overscrollBehaviorX: "contain", WebkitOverflowScrolling: "touch", userSelect: "none", scrollbarWidth: "none" }
    },
    items.map((it, i) => /* @__PURE__ */ React.createElement(RecircCard, { key: i, item: it, variant, mobile: true, active: i === act, onSelect }))
  ), /* @__PURE__ */ React.createElement(Arrow, { dir: -1, off: edge.s, top: 59, onClick: () => go(-1) }), /* @__PURE__ */ React.createElement(Arrow, { dir: 1, off: edge.e, top: 59, onClick: () => go(1) })));
}
Object.assign(__ds_scope, { CarouselRecirculation });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout-kit/CarouselRecirculation.jsx", error: String((e && e.message) || e) }); }

// components/layout-kit/SliderOnboarding.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Le Temps SliderOnboarding — paged content slider with dot pagination and autoplay.
// Swipe (touch/pointer drag) or click a dot to move between pages.
function SliderOnboarding({
  children,
  selected,
  defaultSelected = 0,
  onChange,
  dots = true,
  loop = true,
  dotGap = 10,
  autoplay = true,
  interval = 5000,
  style,
  ...rest
}) {
  const pages = React.Children.toArray(children);
  const controlled = selected != null;
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = Math.min(controlled ? selected : inner, Math.max(pages.length - 1, 0));
  const go = i => {
    let n = i;
    if (loop) n = (i + pages.length) % pages.length;else n = Math.max(0, Math.min(pages.length - 1, i));
    if (!controlled) setInner(n);
    onChange?.(n);
  };
  const goRef = React.useRef(go);
  goRef.current = go;
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (!autoplay || paused || pages.length < 2) return;
    const id = setTimeout(() => goRef.current(cur + 1), interval);
    return () => clearTimeout(id);
  }, [autoplay, paused, interval, cur, pages.length]);
  const down = React.useRef(null);
  const onPointerDown = e => {
    down.current = {
      x: e.clientX,
      t: Date.now()
    };
    setPaused(true);
  };
  const onPointerUp = e => {
    const d = down.current;
    down.current = null;
    setPaused(false);
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      width: '100%',
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    onPointerDown: onPointerDown,
    onPointerUp: onPointerUp,
    style: {
      overflow: 'hidden',
      width: '100%',
      touchAction: 'pan-y'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      width: '100%',
      transform: `translateX(-${cur * 100}%)`,
      transition: 'transform .38s cubic-bezier(.4,0,.2,1)'
    }
  }, pages.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    "aria-hidden": i !== cur,
    style: {
      flex: '0 0 100%',
      minWidth: '100%'
    }
  }, p)))), dots && pages.length > 1 ? /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    "aria-label": "Pages",
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: dotGap
    }
  }, pages.map((_, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    role: "tab",
    "aria-selected": i === cur,
    "aria-label": `Page ${i + 1}`,
    onClick: () => go(i),
    style: {
      width: 10,
      height: 10,
      padding: 0,
      borderRadius: '50%',
      border: 0,
      cursor: 'pointer',
      background: i === cur ? 'var(--content-primary-enable, #930025)' : 'var(--border-secondary-enable, #D9D3BE)',
      transition: 'background .2s'
    }
  }))) : null);
}
Object.assign(__ds_scope, { SliderOnboarding, __ds_default_components_layout_kit_SliderOnboarding_1dsq6te: SliderOnboarding });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout-kit/SliderOnboarding.jsx", error: String((e && e.message) || e) }); }

// components/layout-kit/Title.jsx
try { (() => {
function Title(_p = {}) {
  const { label = "Titre de section", kicker, href = "#", linkLabel = "Tout voir", showLink = true, rule = true, closable = false, onClose, style } = _p;
  const [hidden, setHidden] = React.useState(false);
  if (hidden) return null;
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, width: "100%", ...style } }, rule && /* @__PURE__ */ React.createElement("span", { style: { display: "block", height: 6, background: "var(--border-secondary-enable)" } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 } }, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontFamily: "var(--text-label-1-font-family)", fontWeight: 600, fontSize: "var(--text-label-1-font-size)", lineHeight: "var(--text-label-1-line-height)", letterSpacing: ".06em", textTransform: "uppercase", color: "var(--content-base-enable)" } }, label), kicker && /* @__PURE__ */ React.createElement("span", { style: { fontFamily: '"General Sans",sans-serif', fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "var(--content-tertiary-enable)" } }, kicker)), (showLink || closable) && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "var(--spacing-3)", flexShrink: 0, alignSelf: "center" } }, showLink && /* @__PURE__ */ React.createElement("a", { href, style: { display: "inline-flex", alignItems: "center", gap: 4, flexShrink: 0, textDecoration: "none", fontFamily: '"General Sans",sans-serif', fontWeight: 600, fontSize: 14, lineHeight: "20px", color: "var(--content-primary-enable)" } }, linkLabel, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "ArrowRight", size: 16 })), closable && /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: 1, height: 32, background: "var(--border-secondary-enable)" } }), closable && /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": "Masquer la rubrique " + label, onClick: (e) => {
    if (onClose) onClose(e);
    else setHidden(true);
  }, style: { width: 32, height: 32, padding: 0, border: 0, background: "transparent", color: "var(--content-base-enable)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Close", size: 18 })))));
}

Object.assign(__ds_scope, { Title });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout-kit/Title.jsx", error: String((e && e.message) || e) }); }

// components/layout-kit/Section.jsx
try { (() => {
const RAILS = {
  suggestedRail: {
    label: 'Suggéré pour vous',
    carousel: 'suggested',
    link: false
  },
  editorsRail: {
    label: 'Le choix de la rédaction',
    carousel: 'editors',
    link: false
  },
  mostReadRail: {
    label: 'Articles les plus lus',
    carousel: 'mostRead',
    link: false
  },
  videosRail: {
    label: 'Vidéos',
    carousel: 'videos',
    link: true
  },
  podcastsRail: {
    label: 'Podcasts',
    carousel: 'podcasts',
    link: true
  }
};
const ROOT = (() => {
  if (typeof document === 'undefined') return '';
  const s = [...document.querySelectorAll('script[src]')].map(n => n.getAttribute('src')).find(v => /_ds_bundle\.js$/.test(v));
  return s ? s.replace(/_ds_bundle\.js$/, '') : '../../';
})();
const IMG = ROOT + 'components/data-display-kit/assets/21928712bf2111d2.jpg';
const PRESETS = {
  letempsfort: {
    label: 'Le Temps fort',
    kicker: "L'enquête du jour, en cinq volets",
    linkLabel: 'Lire le dossier',
    items: [{
      title: "Rester? Partir? A Kiev, sous les frappes russes, une atmosphère de guerre permanente",
      img: "../../assets/images/kiev-abri.png",
      lead: "Six mois de négociations, deux cantons et un fonds souverain: comment l'accord s'est noué loin des regards."
    }, {
      title: "«La vulnérabilité de l'exclave de Kaliningrad est devenue un argument politique pour Moscou»",
      img: "../../assets/images/monde-2.jpg"
    }, {
      live: true,
      title: "En direct, guerre contre l’Ukraine – Moscou visée par des centaines de drones dans la nuit, l'une des attaques les plus massives",
      img: "../../assets/images/moscou.png"
    }, {
      title: "Élodie Emery: «Les violences ont traversé l'histoire du yoga. Autour d'elles, c'est l'omerta généralisée»",
      img: "../../assets/images/yoga.png"
    }, {
      title: "A un mois des «midterms», les républicains transpirent et Donald Trump agite une possible contestation du résultat",
      img: "../../assets/images/midterms.png"
    }],
    extra: [{
      title: "A l’Opéra de Lausanne, pas de grand mistral sous le soleil de «Mireille»",
      img: "../../assets/images/mireille.png"
    }, {
      title: "En route vers la Coupe du monde 2027, l’équipe de Suisse féminine joue son match contre Israël sur deux terrains",
      img: "../../assets/images/suisse-feminine.png"
    }]
  },
  thematique: {
    label: 'Climat',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Les Alpes ont perdu un tiers de leur volume glaciaire en vingt ans",
      img: "../../assets/images/sci-cop31.jpg",
      readTime: '6',
      meta: 'Camille Rossier · Il y a 3 h.',
      lead: "Le relevé annuel du réseau Glamos confirme une accélération que les modèles n'avaient pas anticipée.",
      readTime: '6'
    }, {
      title: 'Genève teste un réseau de froid urbain alimenté par le lac',
      img: "../../assets/images/sci-datacenters.jpg",
      meta: 'Nicolas Berger · Hier',
      readTime: '4'
    }, {
      title: "Pourquoi l'assurance des récoltes devient un enjeu politique",
      img: "../../assets/images/eco-4.jpg",
      meta: 'Sarah Meylan · Hier',
      readTime: '5'
    }, {
      title: 'Le rail suisse face aux étés à 40 degrés',
      img: "../../assets/images/suisse-4.jpg",
      meta: 'Thomas Vidal · Lundi',
      readTime: '3'
    }, {
      title: 'Adaptation: les communes romandes cherchent leur méthode',
      img: "../../assets/images/suisse-5.jpg",
      meta: 'Léa Fournier · Lundi',
      readTime: '7'
    }]
  },
  opinions: {
    label: 'Opinions',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Cette étrange impression que tout se répète",
      img: "../../assets/images/sugg-societes-chocs.jpg",
      readTime: '5',
      author: {
        name: 'Nicolas Jutzet',
        initials: 'NJ',
        avatar: '../../assets/images/nicolas-jutzet.png'
      },
      role: "directeur adjoint de l'Institut Libéral",
      meta: 'Chronique · Nicolas Jutzet',
      lead: "Le protectionnisme américain oblige Bruxelles à choisir entre ses principes et ses usines."
    }, {
      title: "Le conseiller fédéral Guy Parmelin et la «paix perpétuelle» de Fribourg",
      img: "../../assets/images/choix-parmelin.jpg",
      readTime: '4',
      author: {
        name: 'François Nordmann',
        initials: 'FN',
        avatar: '../../assets/images/francois-nordmann.png'
      },
      role: 'ancien diplomate, chroniqueur'
    }]
  },
  dossier: {
    label: 'Le dossier',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      live: true,
      title: "En direct, guerre contre l’Ukraine – Deux navires attaqués par des drones en mer Noire, dont l'un a coulé",
      img: "../../assets/images/kiev-abri.png",
      readTime: '8',
      meta: 'Volet 1 · Enquête'
    }, {
      title: "L’Estonie accuse les services secrets russes d’être derrière l’incendie d’une usine de drones",
      img: "../../assets/images/estonie.png",
      readTime: '5'
    }, {
      title: "A la source de spectaculaires pénuries en Crimée, l’utilisation tactique des drones par l’Ukraine",
      img: "../../assets/images/crimee.png",
      readTime: '6'
    }]
  },
  regions: {
    label: 'Actualité des régions',
    kicker: '',
    linkLabel: '',
    items: [{
      title: "Mort violente d’une jeune cycliste: la folie routière jugée à Genève",
      img: "../../assets/images/cycliste-geneve.png",
      readTime: '4'
    }, {
      title: "La sœur du parrain de la mafia calabraise ’Ndrangheta conteste des accusations de blanchiment d'argent",
      img: "../../assets/images/tribunal-penal.png",
      readTime: '6'
    }, {
      title: "En Suisse romande, notre sélection des spectacles de théâtre, de cirque et d’humour qui enchanteront l’automne",
      img: "../../assets/images/spectacles-automne.png",
      readTime: '3'
    }]
  },
  monde: {
    label: 'Monde',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Donald Trump approuve une mise à mort par peloton d’exécution",
      img: '../../assets/images/monde-1.jpg',
      readTime: '6',
      lead: "Les Vingt-Sept financeront ensemble 150 milliards d'euros d'achats d'armement d'ici 2030."
    }, {
      title: "En Éthiopie Abiy Ahmed reconduit au pouvoir alors que les frappes continuent au Tigré",
      img: '../../assets/images/monde-2.jpg',
      readTime: '4'
    }, {
      title: "Aux élections québécoises ce lundi, les indépendantistes sont donnés favoris",
      img: '../../assets/images/monde-3.jpg',
      readTime: '5'
    }, {
      title: "Frappée par une crise du logement sans précédent, l’Europe se rebelle contre ses élites",
      img: '../../assets/images/monde-4.jpg',
      readTime: '3'
    }, {
      title: "Droit du sol ou droit du sang en France et Suisse: «l'étranger dissous» ou «l'étranger durable», un débat politique faussé en pleine campagne présidentielle",
      img: '../../assets/images/monde-5.jpg',
      readTime: '4'
    }]
  },
  suisse: {
    label: 'Suisse',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Après le Hamas, la Suisse s’apprête à interdire le Hezbollah",
      img: '../../assets/images/suisse-1.jpg',
      readTime: '5',
      lead: "Le projet doit supprimer la pénalité fiscale des couples mariés dès 2028, pour un coût estimé à un milliard."
    }, {
      title: "Le Conseil fédéral veut relever la TVA de 0,4 point pour financer la 13e rente AVS",
      img: '../../assets/images/suisse-2.jpg',
      readTime: '4'
    }, {
      title: "Une langue nationale dès le primaire? Les divisions s’étalent au grand jour",
      img: '../../assets/images/suisse-3.jpg',
      readTime: '3'
    }, {
      title: "Les maçons vaudois obtiennent davantage de vacances pour les apprentis et une meilleure protection face aux conditions météorologiques",
      img: '../../assets/images/suisse-4.jpg',
      readTime: '5'
    }, {
      title: "Dans les rangs de l’UDC, Marcel Dettling et Sylvain Freymond renoncent à succéder à Guy Parmelin, qui se dit favorable à une femme pour sa succession",
      img: '../../assets/images/suisse-5.jpg',
      readTime: '4'
    }]
  },
  economie: {
    label: 'Économie',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Donald Trump autorise tous les Américains à acheter du diesel détaxé",
      img: '../../assets/images/eco-1.jpg',
      readTime: '6',
      lead: "Le groupe veveysan accélère sa restructuration après deux trimestres de ventes en recul."
    }, {
      title: "Le géant français des équipements électriques Schneider Electric annonce un rachat record et s’effondre en bourse",
      img: '../../assets/images/eco-2.jpg',
      readTime: '4'
    }, {
      title: "Le tourisme suisse veut faire de l’automne une nouvelle saison forte",
      img: '../../assets/images/eco-3.jpg',
      readTime: '3'
    }, {
      title: "Chaleurs estivales: construisons-nous à partir de normes déjà dépassées?",
      img: '../../assets/images/eco-4.jpg',
      readTime: '5'
    }, {
      title: "Tamedia supprime encore 34 postes dans ses rédactions",
      img: '../../assets/images/eco-5.jpg',
      readTime: '3'
    }]
  },
  sciences: {
    label: 'Sciences',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Le Prix Nobel de médecine couronne Karl Deisseroth, Peter Hegemann et Georg Nagel, pionniers de l’optogénétique",
      img: "../../assets/images/sci-nobel.jpg",
      readTime: '5'
    }, {
      title: "Un sommet en amont de la COP31 aux Fidji pour attirer l'attention internationale sur le Pacifique",
      img: "../../assets/images/sci-cop31.jpg",
      readTime: '4'
    }, {
      title: "A Fribourg, le confort thermique des piétons au cœur d’une étude scientifique",
      img: "../../assets/images/sci-fribourg.jpg",
      readTime: '4'
    }, {
      title: "L’espérance de vie mondiale retrouve son niveau d’avant-Covid, mais les années en bonne santé stagnent",
      img: "../../assets/images/sci-esperance.jpg",
      readTime: '5'
    }, {
      title: "Data centers dans l’espace: la physique ne s’y oppose pas, mais leur taille et leurs conséquences posent question",
      img: "../../assets/images/sci-datacenters.jpg",
      readTime: '6'
    }]
  },
  culture: {
    label: 'Culture',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "La pop à bout portant de Leila, la Bernoise aux millions de streams",
      img: "../../assets/images/cult-leila.jpg",
      readTime: '5'
    }, {
      title: "L’écrivain britannique Jeffrey Archer est décédé",
      img: "../../assets/images/cult-archer.jpg",
      readTime: '3'
    }, {
      title: "A Genève, on apprend comment les animaux, ces êtres malins, puissants et créatifs, nous dépassent en tout",
      img: "../../assets/images/cult-animaux.jpg",
      readTime: '4'
    }, {
      title: "Klodin Erb, ou l’art de brouiller les frontières du vivant",
      img: "../../assets/images/cult-erb.jpg",
      readTime: '5'
    }, {
      title: "Avec «Terres minuscules», Catarina Gomes signe un premier roman qui interroge ce que les générations précédentes nous transmettent",
      img: "../../assets/images/cult-gomes.jpg",
      readTime: '4'
    }]
  },
  sport: {
    label: 'Sport',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "A Morat-Fribourg, un monde qui court",
      img: "../../assets/images/sport-morat.jpg",
      readTime: '4'
    }, {
      title: "Rajeunie, renforcée, régénérée, la Nati a pleinement profité de son séjour dans la Ligue B des nations",
      img: "../../assets/images/sport-nati.jpg",
      readTime: '5'
    }, {
      title: "Dans la douleur, l'équipe de Suisse bat la Slovénie et poursuit son sans-faute",
      img: "../../assets/images/sport-slovenie.jpg",
      readTime: '4'
    }, {
      title: "Le sponsoring classique ne suffit plus: les stars du sport veulent s’impliquer dans les affaires",
      img: "../../assets/images/sport-sponsoring.jpg",
      readTime: '6'
    }, {
      title: "Aux Championnats d’Europe de cyclisme, un peloton sans Tadej Pogačar, et sans oreillettes",
      img: "../../assets/images/sport-cyclisme.jpg",
      readTime: '4'
    }]
  },
  chappatte: {
    label: 'Chappatte',
    kicker: '',
    linkLabel: 'Voir plus',
    items: [{
      title: "Le départ de Guy Parmelin",
      img: "../../assets/images/chappatte-parmelin.jpg",
      meta: 'Dessin du jour',
      lead: "Retrouvez le coup de crayon aiguisé de notre dessinateur Patrick Chappatte sur l’actualité suisse et internationale."
    }]
  }
};
function Teaser({
  item,
  lead,
  image,
  imageBelow,
  imageRight,
  showChapo = true,
  showActions = true,
  allActions,
  smallTitle,
  chapoOnly,
  small
}) {
  const smallSize = small ? 'heading4' : 'heading3';
  const Img = image || imageRight ? /*#__PURE__*/React.createElement("img", {
    src: item.img || IMG,
    alt: "",
    style: {
      display: 'block',
      width: imageRight ? 122 : '100%',
      flexShrink: 0,
      aspectRatio: '16/9',
      objectFit: 'cover',
      borderRadius: 2
    }
  }) : null;
  const CardContent = typeof window !== 'undefined' ? window.CardContent : null;
  const body = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minWidth: 0,
      flex: 1
    }
  }, chapoOnly && /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--text-heading-2-font-family)',
      fontWeight: 'var(--font-weight-medium)',
      fontSize: 'var(--text-heading-2-font-size)',
      lineHeight: 'var(--text-heading-2-line-height)',
      letterSpacing: 'var(--text-heading-2-letter-spacing)',
      color: 'var(--content-base-enable)',
      textWrap: 'pretty'
    }
  }, item.title), !imageBelow && !imageRight && Img, item.live && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      alignSelf: 'flex-start',
      fontFamily: '"General Sans",sans-serif',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: '16px',
      color: 'var(--content-primary-enable)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "10",
    cy: "10",
    r: "10",
    fill: "#950B24",
    fillOpacity: "0.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "10",
    cy: "10",
    r: "8.14",
    fill: "#950B24",
    fillOpacity: "0.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "10",
    cy: "10",
    r: "4.88",
    fill: "#950B24"
  })), "EN DIRECT"), chapoOnly ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: '"General Sans",sans-serif',
      fontWeight: 400,
      fontSize: 15,
      lineHeight: '22px',
      color: 'var(--content-secondary-enable)',
      textWrap: 'pretty'
    }
  }, item.lead) : CardContent ? /*#__PURE__*/React.createElement(CardContent, {
    variant: "default",
    textSize: lead && !smallTitle ? 'heading2' : smallSize,
    title: item.title,
    icon1: /*#__PURE__*/React.createElement("span", null),
    style: {
      width: '100%'
    },
    hasACategory: false,
    hasAnAuthor: false,
    hasALead: false,
    hasLiveBadge: false,
    hasLiveBulletPoint: false,
    isAPartnershipArticle: false,
    isSponsored: false
  }) : /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-heading)',
      fontWeight: 500,
      fontSize: lead && !smallTitle ? 'var(--text-heading-2-font-size)' : `var(--text-${smallSize.replace('heading', 'heading-')}-font-size)`,
      lineHeight: lead && !smallTitle ? 'var(--text-heading-2-line-height)' : `var(--text-${smallSize.replace('heading', 'heading-')}-line-height)`,
      color: 'var(--content-base-enable)',
      textWrap: 'pretty'
    }
  }, item.title), !chapoOnly && lead && showChapo && item.lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: '"General Sans",sans-serif',
      fontWeight: 400,
      fontSize: 15,
      lineHeight: '22px',
      color: 'var(--content-secondary-enable)',
      textWrap: 'pretty'
    }
  }, item.lead), imageBelow && Img, item.author && /*#__PURE__*/React.createElement(__ds_scope.Authors, {
    authors: [item.author],
    roles: item.role
  }));
  const footer = showActions ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: item.readTime ? 'space-between' : 'flex-end',
      gap: 8
    }
  }, item.readTime && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '"General Sans",sans-serif',
      fontWeight: 400,
      fontSize: 12,
      lineHeight: '16px',
      color: 'var(--content-tertiary-enable)'
    }
  }, item.readTime, " min. de lecture"), /*#__PURE__*/React.createElement(__ds_scope.CardActions, {
    show: {
      save: true,
      playlist: allActions === true,
      audio: allActions === true
    }
  })) : null;
  return /*#__PURE__*/React.createElement("article", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: imageRight ? 12 : 0,
      minWidth: 0,
      alignItems: 'flex-start'
    }
  }, body, imageRight && Img), footer);
}

/** Editorial section: a Title plus five article teasers — one lead, four in a row. */
const D_SANS = "var(--font-sans)";
const D_META = { fontFamily: D_SANS, fontWeight: 400, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height, 16px)", color: "var(--content-tertiary-enable)" };
const D_CHAPO = { margin: 0, fontFamily: D_SANS, fontWeight: 400, fontSize: "var(--text-sm-font-size)", lineHeight: 1.55, color: "var(--content-secondary-enable)", textWrap: "pretty" };
const D_SHADOW = "var(--shadow-sm, 0 1px 3px rgba(0,0,0,.08))";
const dH = (size, extra) => ({ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: `var(--text-${size}-font-size)`, lineHeight: `var(--text-${size}-line-height)`, color: "var(--content-base-enable)", textWrap: "pretty", ...extra });
const dImg = (src, ar) => /* @__PURE__ */ React.createElement("img", { src: src || IMG, alt: "", style: { display: "block", width: "100%", aspectRatio: ar || "3/2", objectFit: "cover" } });
const dRule = (h) => /* @__PURE__ */ React.createElement("span", { style: { display: "block", height: h || 1, background: "var(--border-secondary-enable)" } });
function DPrem() {
  return /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { display: "inline-flex", verticalAlign: -3, marginRight: "var(--spacing-1)", color: "var(--background-premium-enable)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "BadgePremium", size: 18 }));
}
function DMeta({ item, all, light }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--spacing-2)" } }, /* @__PURE__ */ React.createElement("span", { style: { ...D_META, color: light ? "inherit" : D_META.color, opacity: light ? 0.85 : 1 } }, (item.readTime || "4") + " min. de lecture"), /* @__PURE__ */ React.createElement(__ds_scope.CardActions, { light: !!light, show: { save: true, playlist: !!all, audio: !!all } }));
}
function DLoc({ item }) {
  return item.place ? /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: "var(--spacing-1)", fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)", color: "var(--content-secondary-enable)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Pin", size: 14 }), item.place) : null;
}
function DHead({ label, kicker, link, rule, close }) {
  return /* @__PURE__ */ React.createElement(__ds_scope.Title, { label, kicker, linkLabel: "Voir plus", showLink: link !== false, rule: !!rule, closable: close !== false && link !== false, style: { marginBottom: 0 } });
}
function DSide({ items, all }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column" } }, items.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", gap: "var(--spacing-2)", paddingBottom: "var(--spacing-4)", marginBottom: "var(--spacing-4)", borderBottom: "1px solid var(--border-secondary-enable)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "var(--spacing-3)", alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4", { flex: 1 }) }, /* @__PURE__ */ React.createElement(DPrem, null), it.title), /* @__PURE__ */ React.createElement("div", { style: { flex: "none", width: 96 } }, dImg(it.img, "4/3"))), /* @__PURE__ */ React.createElement(DMeta, { item: it, all }))));
}
function DFluxLead({ item }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10, minWidth: 0, alignSelf: "stretch" } }, /* @__PURE__ */ React.createElement("h3", { style: dH("heading-2") }, /* @__PURE__ */ React.createElement(DPrem, null), item.title), /* @__PURE__ */ React.createElement(DLoc, { item }), item.lead && /* @__PURE__ */ React.createElement("p", { style: { ...D_CHAPO, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } }, item.lead), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }), /* @__PURE__ */ React.createElement(DMeta, { item }));
}
const D_EVENTS = [
  { d: "27", m: "Oct.", y: "2026", title: "Forum des 100", sub: "La Suisse est-elle toujours en s\xE9curit\xE9?", place: "SwissTech Convention Center, Lausanne", img: "../../assets/images/sport-morat.jpg" },
  { d: "24", m: "Nov.", y: "2026", title: "Forum Sant\xE9", sub: "Innover pour mieux soigner", place: "Th\xE9\xE2tre de Beaulieu, Lausanne", img: "../../assets/images/sci-fribourg.jpg" },
  { d: "27", m: "Avr.", y: "2027", title: "FORWARD, le rendez-vous des PME", sub: "Entreprendre dans un monde incertain", place: "SwissTech Convention Center, Lausanne", img: "../../assets/images/eco-2.jpg" }
];
const D_DASH = [
  ["Analyse", "L\u2019inflation", "Suivez l\u2019indice des prix et l\u2019\xE9volution du pouvoir d\u2019achat."],
  ["Language", "Commerce", "Analysez les flux d\u2019import-export et la balance commerciale."],
  ["Database", "PIB", "Mesurez la croissance \xE9conomique et la production nationale."],
  ["Search", "Ch\xF4mage", "Consultez les derniers taux et l\u2019\xE9volution du march\xE9 de l\u2019emploi."],
  ["Pin", "Tourisme", "Analysez la fr\xE9quentation h\xF4teli\xE8re et la provenance des visiteurs."]
];
const D_UNE = [
  { title: "En direct, Moyen-Orient \u2014 Les Etats-Unis ont bombard\xE9 l\u2019Iran pour la troisi\xE8me nuit cons\xE9cutive", live: true, readTime: "3" },
  { title: "De Weight Watchers \xE0 l\u2019Antiquit\xE9, histoire des injonctions alimentaires", image: "../../assets/images/sci-esperance.jpg", duration: "4:50", readTime: "5" },
  { title: "Suivez la BNS en direct: le taux directeur maintenu, la conf\xE9rence commence", readTime: "2" },
  { title: "Tour de France, \xE9tape 12: les \xE9chapp\xE9s r\xE9sistent dans les Pyr\xE9n\xE9es", readTime: "3" }
];
function DVidThumb({ it }) {
  const [on, setOn] = React.useState(true);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (on) {
      const p = v.play && v.play();
      if (p && p.catch) p.catch(() => {
      });
    } else if (v.pause) v.pause();
  }, [on]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", aspectRatio: "16/9", overflow: "hidden", background: "var(--background-static-dark-raised)" } }, it.video ? /* @__PURE__ */ React.createElement("video", { ref, src: it.video, poster: it.image, muted: true, loop: true, playsInline: true, autoPlay: true, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ React.createElement("img", { src: it.image, alt: "", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }), /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": on ? "Mettre la vid\xE9o en pause" : "Lire la vid\xE9o", onClick: (e) => {
    e.stopPropagation();
    setOn(!on);
  }, style: { position: "absolute", left: "var(--spacing-2)", bottom: "var(--spacing-2)", height: 28, padding: "0 10px 0 6px", border: 0, borderRadius: "var(--radius-full)", background: "var(--background-scrim)", color: "var(--content-static-light)", display: "flex", alignItems: "center", gap: "var(--spacing-1)", fontFamily: D_SANS, fontSize: "var(--text-xs-font-size)", fontWeight: 600, cursor: "pointer" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: on ? "Pause" : "Play", size: 16 }), it.duration));
}
const D_GAL_CHAPO = "Apr\xE8s des semaines de pr\xE9paration, les images d\u2019une journ\xE9e qui a marqu\xE9 la r\xE9gion. Notre s\xE9lection, en quelques instants choisis par la r\xE9daction.";
const D_GAL = () => [["sport", 0, "32 images", "Morat"], ["sciences", 1, "24 images", "Bel\xE9m"], ["culture", 2, "18 images", "Lausanne"]].map(([k, i, count, place]) => ({ ...PRESETS[k].items[i], count, place }));
function DEventBody({ it }) {
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, dImg(it.img, "3/2"), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 12, bottom: 12, width: 72, padding: "8px 0 6px", background: "var(--background-base-enable)", textAlign: "center", fontFamily: D_SANS } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "var(--text-3xl-font-size)", lineHeight: 1.1, color: "var(--content-base-enable)" } }, it.d), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "var(--text-xs-font-size)", color: "var(--content-primary-enable)" } }, it.m, " ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--content-base-enable)" } }, it.y)))), /* @__PURE__ */ React.createElement("h3", { style: { margin: "var(--spacing-2) 0 0", fontFamily: D_SANS, fontWeight: 500, fontSize: "var(--text-xl-font-size)", lineHeight: 1.2, color: "var(--content-base-enable)" } }, it.title), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: D_SANS, fontSize: "var(--text-md-font-size)", color: "var(--content-base-enable)" } }, it.sub), /* @__PURE__ */ React.createElement(DLoc, { item: it }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "var(--spacing-3)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Button, { variant: "primary", size: "sm" }, "S\u2019inscrire")));
}
function DCarousel({ children, thumb }) {
  const ref = React.useRef(null);
  const [pos, setPos] = React.useState({ l: 0, w: thumb || 25 });
  const upd = () => {
    const el = ref.current;
    if (!el || !el.scrollWidth) return;
    setPos({ l: el.scrollLeft / el.scrollWidth * 100, w: Math.min(100, el.clientWidth / el.scrollWidth * 100) });
  };
  const go = (d) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.75, behavior: "smooth" });
  };
  const btn = (d) => /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": d < 0 ? "Pr\xE9c\xE9dent" : "Suivant", onClick: () => go(d), style: { width: 36, height: 36, border: 0, borderRadius: "var(--radius-full)", background: "var(--background-primary-enable)", color: "var(--content-static-light)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: d < 0 ? "ChevronLeft" : "ChevronRight", size: 18 }));
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { ref, onScroll: upd, style: { display: "flex", gap: 14, overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", padding: "4px 4px 12px", margin: "-4px -4px 0" } }, children), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "var(--spacing-5)", marginTop: "var(--spacing-3)" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", flex: 1, height: 2, background: "var(--border-secondary-enable)" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: -1, height: 4, left: pos.l + "%", width: pos.w + "%", background: "var(--background-primary-enable)", transition: "left .2s, width .2s" } })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10 } }, btn(-1), btn(1))));
}
function DeskSection({ variant, label, kicker, items, flux, style, mob, rule }) {
  const preset = PRESETS[variant] || PRESETS.thematique;
  const thematique = ["thematique", "monde", "suisse", "economie", "sciences", "culture", "sport"].includes(variant);
  const list = items || preset.items || [];
  const S = { display: "flex", flexDirection: "column", gap: "var(--spacing-5)", width: "100%", ...style };
  const L = label != null ? label : preset.label;
  if (variant === "une") {
    const its = items || D_UNE;
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "\xC0 la une", link: false }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "var(--spacing-4)" } }, its.slice(0, 4).map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", background: "var(--background-base-enable)", boxShadow: D_SHADOW, overflow: "hidden" } }, it.image && /* @__PURE__ */ React.createElement(DVidThumb, { it }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "var(--spacing-3)", padding: "var(--spacing-3) var(--spacing-3) var(--spacing-2)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "var(--spacing-2)" } }, it.live && /* @__PURE__ */ React.createElement(__ds_scope.Badge, { type: "live", size: "sm" }), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4") }, /* @__PURE__ */ React.createElement(DPrem, null), it.live ? it.title.replace(/^En direct,\s*/, "") : it.title)), /* @__PURE__ */ React.createElement(DMeta, { item: it }))))));
  }
  if (variant === "letempsfort") {
    const [lead, r1, r2, ...more] = list;
    const grid = more.concat(preset.extra || []).slice(0, 4);
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement("article", { style: { display: "flex", flexDirection: "column", gap: "var(--spacing-4)" } }, /* @__PURE__ */ React.createElement("h2", { style: dH("heading-1") }, lead.title), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.85fr)", gap: "var(--spacing-7)", alignItems: "start" } }, /* @__PURE__ */ React.createElement("p", { style: D_CHAPO }, lead.lead), dImg(lead.img, "3/2"))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--spacing-7)", paddingBottom: "var(--spacing-7)", borderBottom: "6px solid var(--border-secondary-enable)" } }, [r1, r2].filter(Boolean).map((it, i) => /* @__PURE__ */ React.createElement("h3", { key: i, style: dH("heading-4", { paddingTop: 14, borderTop: "1px solid var(--border-secondary-enable)" }) }, /* @__PURE__ */ React.createElement(DPrem, null), it.title))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 28px" } }, grid.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", gap: "var(--spacing-3)", paddingBottom: "var(--spacing-6)", marginBottom: "var(--spacing-7)", borderBottom: "1px solid var(--border-secondary-enable)" } }, dImg(it.img, "3/2"), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4") }, /* @__PURE__ */ React.createElement(DPrem, null), it.title), /* @__PURE__ */ React.createElement(DMeta, { item: it })))));
  }
  if (thematique) {
    const n = flux || 3;
    const [lead, ...rest] = list;
    if (n === 4) return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: L, kicker }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,2.6fr) minmax(0,1fr)", gap: "var(--spacing-7)", alignItems: "start" } }, /* @__PURE__ */ React.createElement("article", { style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("h3", { style: dH("heading-2") }, /* @__PURE__ */ React.createElement(DPrem, null), lead.title), /* @__PURE__ */ React.createElement(DLoc, { item: lead }), lead.lead && /* @__PURE__ */ React.createElement("p", { style: D_CHAPO }, lead.lead), lead.meta && /* @__PURE__ */ React.createElement("span", { style: { fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)", color: "var(--content-base-enable)" } }, lead.meta.split(" \xB7 ")[0]), /* @__PURE__ */ React.createElement(DMeta, { item: lead, all: true }), dImg(lead.img, "16/9")), /* @__PURE__ */ React.createElement(DSide, { items: rest.slice(0, 3), all: true })));
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: L, kicker }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.6fr) minmax(0,1fr)", gap: "var(--spacing-6)", alignItems: "start" } }, /* @__PURE__ */ React.createElement(DFluxLead, { item: lead }), dImg(lead.img, "3/2"), /* @__PURE__ */ React.createElement(DSide, { items: rest.slice(0, n - 1) })));
  }
  if (variant === "regions") {
    const regs = ["Gen\xE8ve", "Tessin", "Vaud", "Valais"];
    const its = list.concat(PRESETS.suisse.items).slice(0, 4);
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: L, link: false }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "var(--spacing-6)" } }, its.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", gap: "var(--spacing-2)" } }, dImg(it.img, "3/2"), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: D_SANS, fontSize: "var(--text-xs-font-size)", color: "var(--content-secondary-enable)" } }, it.region || regs[i]), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4", { flex: 1 }) }, /* @__PURE__ */ React.createElement(DPrem, null), it.title), /* @__PURE__ */ React.createElement(DMeta, { item: it })))));
  }
  if (variant === "opinions") {
    return /* @__PURE__ */ React.createElement("section", { style: S }, mob ? /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "Opinions", rule }) : /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "Opinions" }), /* @__PURE__ */ React.createElement("div", null, list.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", gap: 10, paddingBottom: 18, marginBottom: 18, borderBottom: "1px solid var(--border-secondary-enable)" } }, /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4") }, /* @__PURE__ */ React.createElement(DPrem, null), it.title), it.author && /* @__PURE__ */ React.createElement(__ds_scope.Authors, { authors: [it.author], roles: it.role }), /* @__PURE__ */ React.createElement(DMeta, { item: it })))));
  }
  if (variant === "editorial") {
    const it = items && items[0] || { title: "Bilat\xE9rales III: le temps des h\xE9sitations est r\xE9volu", author: { name: "La r\xE9daction", initials: "LT" }, readTime: "3" };
    return /* @__PURE__ */ React.createElement("section", { style: S }, mob ? /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "\xC9ditorial", rule, close: false, link: false }) : /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "\xC9ditorial" }), /* @__PURE__ */ React.createElement("article", { style: { padding: "28px 20px 18px", background: "var(--background-primary-enable)", color: "var(--content-static-light)", display: "flex", flexDirection: "column", gap: "var(--spacing-4)" } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "var(--text-heading-2-font-size)", lineHeight: 1.2, textAlign: "center", textWrap: "balance" } }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { opacity: 0.55 } }, "\u201C"), it.title), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)" } }, it.author ? it.author.name : ""), /* @__PURE__ */ React.createElement(DMeta, { item: it, light: true })));
  }
  if (variant === "chappatte") {
    const its = list.length > 1 ? list : [0, 1, 2].map(() => list[0]);
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("span", { role: "img", "aria-label": "Chappatte", style: { display: "flex", color: "var(--content-base-enable)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Chappatte", size: 34 })), /* @__PURE__ */ React.createElement("a", { href: "#", onClick: (e) => e.preventDefault(), style: { fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)", fontWeight: 600, color: "var(--content-primary-enable)", textUnderlineOffset: 4 } }, "Voir plus")), /* @__PURE__ */ React.createElement(DCarousel, { thumb: 66 }, its.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { flex: "0 0 66%", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "var(--spacing-2)" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%", aspectRatio: "3/2", overflow: "hidden", background: "var(--background-secondary-enable)" } }, /* @__PURE__ */ React.createElement("img", { src: it.img || IMG, alt: "Dessin de Chappatte : " + it.title, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" } })), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-2") }, it.title), /* @__PURE__ */ React.createElement("span", { style: D_META }, "\xA9 Chappatte dans Le Temps, Gen\xE8ve \xB7 ", it.meta)))));
  }
  if (variant === "gallery") {
    const its = items || D_GAL();
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "En images" }), /* @__PURE__ */ React.createElement(DCarousel, { thumb: 66 }, its.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { flex: "0 0 66%", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, dImg(it.img, "3/2"), /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: 14, bottom: 14, height: 28, padding: "0 10px", borderRadius: "var(--radius-sm)", background: "var(--background-scrim)", color: "var(--content-static-light)", display: "flex", alignItems: "center", fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)", fontWeight: 600, gap: "var(--spacing-1)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Image", size: 14 }), it.count)), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-3") }, "En images \u2013 ", it.title), /* @__PURE__ */ React.createElement(DLoc, { item: it }), /* @__PURE__ */ React.createElement("p", { style: { ...D_CHAPO, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } }, it.lead || D_GAL_CHAPO)))));
  }
  if (variant === "partner") {
    const its = items || PRESETS.culture.items;
    const [lead, ...rest] = its;
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "Les portraits du \xABTemps\xBB", kicker: kicker != null ? kicker : "Contenu partenaire" }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.6fr) minmax(0,1fr)", gap: "var(--spacing-6)", alignItems: "start", padding: "var(--spacing-6)", background: "var(--background-base-enable)", boxShadow: D_SHADOW, borderLeft: "6px solid var(--content-info)" } }, /* @__PURE__ */ React.createElement(DFluxLead, { item: lead }), dImg(lead.img, "3/2"), /* @__PURE__ */ React.createElement(DSide, { items: rest.slice(0, 2) })));
  }
  if (variant === "events") {
    const its = items || D_EVENTS;
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "\xC9v\xE9nements", link: false }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "var(--spacing-6)" } }, its.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", gap: "var(--spacing-1)" } }, /* @__PURE__ */ React.createElement(DEventBody, { it })))));
  }
  if (variant === "dashboard") {
    const G = __ds_scope.Glyph;
    return /* @__PURE__ */ React.createElement("section", { style: S }, mob ? /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "Le tableau de bord \xE9conomique", link: false }) : /* @__PURE__ */ React.createElement(DHead, { label: label != null ? label : "Le tableau de bord \xE9conomique", link: false }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: mob ? "minmax(0,1fr)" : "repeat(3,minmax(0,1fr))", gap: "var(--spacing-6)" } }, D_DASH.map(([ic, t, x], i) => /* @__PURE__ */ React.createElement("a", { key: i, href: "#", onClick: (e) => e.preventDefault(), style: { position: "relative", display: "flex", flexDirection: "column", gap: "var(--spacing-2)", padding: "16px 16px 18px", background: "var(--background-base-enable)", border: "1px solid var(--border-secondary-enable)", boxShadow: D_SHADOW, color: "var(--content-base-enable)", textDecoration: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 6, fontFamily: D_SANS, fontSize: "var(--text-lg-font-size)", fontWeight: 600 } }, G && /* @__PURE__ */ React.createElement(G, { name: ic, size: 20 }), t), /* @__PURE__ */ React.createElement("span", { style: { paddingRight: 28, fontFamily: D_SANS, fontSize: "var(--text-xs-font-size)", lineHeight: 1.5, color: "var(--content-secondary-enable)" } }, x), /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", right: 14, bottom: 14, display: "flex" } }, G && /* @__PURE__ */ React.createElement(G, { name: "ExternalLink", size: 16 }))))));
  }
  return null;
}
function MHead({ label, kicker, link, close, rule }) {
  return /* @__PURE__ */ React.createElement(__ds_scope.Title, { label, kicker, linkLabel: "Voir plus", showLink: link !== false, rule: rule !== false, closable: close !== false && link !== false });
}
function MSlider({ children }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "var(--spacing-3)", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", margin: "0 calc(-1 * var(--spacing-4))", padding: "4px var(--spacing-4) 12px", scrollPaddingLeft: "var(--spacing-4)" } }, children);
}
function MList({ items, all, region }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column" } }, items.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { display: "flex", flexDirection: "column", gap: "var(--spacing-2)", padding: "var(--spacing-4) 0", borderTop: i ? "1px solid var(--border-secondary-enable)" : 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "var(--spacing-3)", alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--spacing-1)" } }, (it.region || region) && /* @__PURE__ */ React.createElement("span", { style: { fontFamily: D_SANS, fontSize: "var(--text-xs-font-size)", color: "var(--content-secondary-enable)" } }, it.region || region[i % region.length]), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4") }, /* @__PURE__ */ React.createElement(DPrem, null), it.title)), /* @__PURE__ */ React.createElement("div", { style: { flex: "none", width: 116 } }, dImg(it.img, "4/3"))), /* @__PURE__ */ React.createElement(DMeta, { item: it, all }))));
}
function MLead({ item, all }) {
  return /* @__PURE__ */ React.createElement("article", { style: { display: "flex", flexDirection: "column", gap: "var(--spacing-3)" } }, /* @__PURE__ */ React.createElement("h3", { style: dH("heading-2") }, /* @__PURE__ */ React.createElement(DPrem, null), item.title), /* @__PURE__ */ React.createElement(DLoc, { item }), item.lead && /* @__PURE__ */ React.createElement("p", { style: { ...D_CHAPO, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } }, item.lead), /* @__PURE__ */ React.createElement(DMeta, { item, all }), dImg(item.img, "3/2"));
}
function MUneCard({ it }) {
  return /* @__PURE__ */ React.createElement("article", { style: { flex: "0 0 82%", scrollSnapAlign: "start", display: "flex", flexDirection: "column", background: "var(--background-base-enable)", boxShadow: D_SHADOW, overflow: "hidden" } }, it.image && /* @__PURE__ */ React.createElement(DVidThumb, { it }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "var(--spacing-3)", padding: "var(--spacing-3) var(--spacing-3) var(--spacing-2)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "var(--spacing-2)" } }, it.live && /* @__PURE__ */ React.createElement(__ds_scope.Badge, { type: "live", size: "sm" }), /* @__PURE__ */ React.createElement("h3", { style: dH("heading-4") }, /* @__PURE__ */ React.createElement(DPrem, null), it.live ? it.title.replace(/^En direct,\s*/, "") : it.title)), /* @__PURE__ */ React.createElement(DMeta, { item: it })));
}
function MobSection({ variant, label, kicker, items, flux, style }) {
  const preset = PRESETS[variant] || PRESETS.thematique;
  const thematique = ["thematique", "monde", "suisse", "economie", "sciences", "culture", "sport"].includes(variant);
  const list = items || preset.items || [];
  const S = { display: "flex", flexDirection: "column", gap: "var(--spacing-4)", width: "100%", ...style };
  const L = label != null ? label : preset.label;
  if (variant === "une") return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "\xC0 la une", link: false }), /* @__PURE__ */ React.createElement(MSlider, null, (items || D_UNE).map((it, i) => /* @__PURE__ */ React.createElement(MUneCard, { key: i, it }))));
  if (variant === "letempsfort") {
    const [lead, r1, r2, ...more] = list;
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement("h2", { style: dH("heading-1") }, lead.title), dImg(lead.img, "3/2"), /* @__PURE__ */ React.createElement("div", null, [r1, r2].filter(Boolean).map((it, i) => /* @__PURE__ */ React.createElement("h3", { key: i, style: dH("heading-4", { padding: "var(--spacing-3) 0", borderTop: "1px solid var(--border-secondary-enable)" }) }, /* @__PURE__ */ React.createElement(DPrem, null), it.title))), dRule(6), /* @__PURE__ */ React.createElement(MList, { items: more.concat(preset.extra || []) }));
  }
  if (thematique) {
    const n = flux || 3;
    const [lead, ...rest] = list;
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(MHead, { label: L, kicker }), /* @__PURE__ */ React.createElement(MLead, { item: lead, all: n === 4 }), /* @__PURE__ */ React.createElement(MList, { items: rest.slice(0, n - 1), all: n === 4 }));
  }
  if (variant === "regions") return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(MHead, { label: L, link: false }), /* @__PURE__ */ React.createElement(MList, { items: list.concat(PRESETS.suisse.items).slice(0, 4), region: ["Gen\xE8ve", "Tessin", "Vaud", "Valais"] }));
  if (variant === "chappatte" || variant === "gallery") {
    const chap = variant === "chappatte";
    const its = chap ? list.length > 1 ? list : [0, 1, 2].map(() => list[0]) : items || D_GAL();
    return /* @__PURE__ */ React.createElement("section", { style: S }, chap ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("span", { role: "img", "aria-label": "Chappatte", style: { display: "flex", color: "var(--content-base-enable)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Chappatte", size: 30 })), /* @__PURE__ */ React.createElement("a", { href: "#", onClick: (e) => e.preventDefault(), style: { fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)", fontWeight: 600, color: "var(--content-primary-enable)" } }, "Voir plus")) : /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "En images" }), /* @__PURE__ */ React.createElement(MSlider, null, its.map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { flex: "0 0 85%", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "var(--spacing-2)" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, dImg(it.img, chap ? "4/3" : "3/2"), !chap && /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: 10, bottom: 10, height: 26, padding: "0 8px", borderRadius: "var(--radius-sm)", background: "var(--background-scrim)", color: "var(--content-static-light)", display: "flex", alignItems: "center", gap: "var(--spacing-1)", fontFamily: D_SANS, fontSize: "var(--text-sm-font-size)", fontWeight: 600 } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Image", size: 14 }), it.count)), /* @__PURE__ */ React.createElement("h3", { style: dH(chap ? "heading-2" : "heading-3") }, chap ? it.title : "En images \u2013 " + it.title), chap ? /* @__PURE__ */ React.createElement("span", { style: D_META }, "\xA9 Chappatte dans Le Temps, Gen\xE8ve \xB7 ", it.meta) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(DLoc, { item: it }), /* @__PURE__ */ React.createElement("p", { style: { ...D_CHAPO, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } }, it.lead || D_GAL_CHAPO))))));
  }
  if (variant === "partner") {
    const its = items || PRESETS.culture.items;
    const [lead, ...rest] = its;
    return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "Les portraits du \xABTemps\xBB", kicker: kicker != null ? kicker : "Contenu partenaire", close: false }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "var(--spacing-3)", padding: "var(--spacing-4)", background: "var(--background-base-enable)", boxShadow: D_SHADOW, borderLeft: "4px solid var(--content-info)" } }, /* @__PURE__ */ React.createElement(MLead, { item: lead }), /* @__PURE__ */ React.createElement(MList, { items: rest.slice(0, 2) })));
  }
  if (variant === "events") return /* @__PURE__ */ React.createElement("section", { style: S }, /* @__PURE__ */ React.createElement(MHead, { label: label != null ? label : "\xC9v\xE9nements" }), /* @__PURE__ */ React.createElement(MSlider, null, (items || D_EVENTS).map((it, i) => /* @__PURE__ */ React.createElement("article", { key: i, style: { flex: "0 0 82%", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "var(--spacing-1)" } }, /* @__PURE__ */ React.createElement(DEventBody, { it })))));
  return null;
}

function Section(_p = {}) {
  const {
    variant = 'thematique',
    label,
    kicker,
    items,
    mobile,
    style
  } = _p;
  const [narrow, setNarrow] = React.useState(false);
  React.useEffect(() => {
    if (mobile !== undefined || typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 700px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [mobile]);
  const stacked = mobile !== undefined ? mobile : narrow;
  const rail = RAILS[variant];
  if (rail && rail.carousel === 'videos') return /*#__PURE__*/React.createElement(__ds_scope.Carousel, { variant: 'videos', title: label ?? rail.label, layout: stacked ? 'mobile' : 'desktop', style });
  if (rail) return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      width: '100%',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Title, {
    label: label ?? rail.label, rule: _p.rule ?? stacked, closable: _p.closable ?? (!stacked || !!_p.web),
    kicker: kicker,
    linkLabel: "Voir plus",
    showLink: rail.link
  }), /*#__PURE__*/React.createElement(__ds_scope.Carousel, {
    variant: rail.carousel,
    title: ""
  }));
  if (!stacked) { const desk = DeskSection({ variant, label, kicker, items, flux: _p.flux, style, rule: _p.rule }); if (desk) return desk; } else if (_p.web) { const mw = MobSection({ variant, label, kicker, items, flux: _p.flux, style }) || (['opinions', 'editorial', 'dashboard'].includes(variant) ? DeskSection({ variant, label, kicker, items, flux: _p.flux, style, mob: true, rule: _p.rule }) : null); if (mw) return mw; }
  const preset = PRESETS[variant] || PRESETS.thematique;
  const list = items || preset.items;
  const [first, ...rest] = list.slice(0, 5);
  const fort = variant === 'letempsfort';
  const thematique = ['thematique', 'monde', 'suisse', 'economie', 'sciences', 'culture', 'sport'].includes(variant);
  const opinions = variant === 'opinions';
  const dossier = variant === 'dossier';
  const chappatte = variant === 'chappatte';
  const regions = variant === 'regions';
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      width: '100%',
      ...style
    }
  }, !fort && /*#__PURE__*/React.createElement(__ds_scope.Title, {
    label: label ?? preset.label,
    kicker: kicker ?? preset.kicker,
    linkLabel: preset.linkLabel,
    showLink: !regions,
    rule: _p.rule !== false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: stacked ? 'minmax(0,1fr)' : 'minmax(0,1.35fr) minmax(0,1fr)',
      gap: stacked ? 20 : 28,
      alignItems: 'start'
    }
  }, first && /*#__PURE__*/React.createElement(Teaser, {
    item: first,
    lead: true,
    smallTitle: opinions || regions,
    image: !opinions,
    imageRight: regions,
    imageBelow: fort || dossier,
    showChapo: !fort && !opinions && !regions && variant !== 'thematique',
    showActions: (!fort || thematique || dossier) && !chappatte,
    allActions: thematique || regions || dossier,
    chapoOnly: chappatte
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20
    }
  }, rest.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, fort && i === 2 && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: 6,
      background: 'var(--border-secondary-enable)'
    }
  }), (i > 0 || stacked) && !(fort && (i === 1 || i === 2)) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: 1,
      background: 'var(--border-secondary-enable)'
    }
  }), /*#__PURE__*/React.createElement(Teaser, {
    item: it,
    showActions: !fort || dossier,
    allActions: thematique || regions || dossier,
    imageRight: fort && i >= 2 || thematique || dossier || regions,
    small: fort && i < 2
  }))))), fort && preset.extra && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: 6,
      background: 'var(--border-secondary-enable)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: stacked ? 'minmax(0,1fr)' : 'repeat(2,minmax(0,1fr))',
      gap: stacked ? 20 : 28
    }
  }, preset.extra.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && stacked && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: 1,
      background: 'var(--border-secondary-enable)'
    }
  }), /*#__PURE__*/React.createElement(Teaser, {
    item: it,
    imageRight: true,
    showActions: false
  }))))));
}
Object.assign(__ds_scope, { Section });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout-kit/Section.jsx", error: String((e && e.message) || e) }); }

// components/navigation-tabs/Tabs.jsx
try { (() => {
const TABS_RUBRICS = [{
  label: 'À la une'
}, {
  label: 'En continu'
}, {
  label: 'Iran'
}, {
  label: 'Vidéos'
}, {
  label: 'Suisse'
}, {
  label: 'Monde'
}, {
  label: 'Économie'
}, {
  label: 'Opinions'
}, {
  label: 'Culture'
}, {
  label: 'Société'
}, {
  label: 'Sciences'
}, {
  label: 'Sport'
}, {
  label: 'Cyber'
}, {
  label: 'Podcasts'
}, {
  label: 'Data'
}, {
  label: 'Immobilier'
}, {
  label: 'Carrières et formation'
}, {
  label: 'Gastronomie et vins'
}, {
  label: 'Dossiers'
}, {
  label: 'Grands formats'
}, {
  label: 'En images'
}, {
  label: '',
  icon: 'Chappatte'
}];
function Tabs(_p = {}) {
  const items = _p.items ?? TABS_RUBRICS;
  const controlled = _p.selected != null;
  const [inner, setInner] = React.useState(_p.defaultSelected ?? 0);
  const [hover, setHover] = React.useState(-1);
  const sel = controlled ? _p.selected : inner;
  const pick = i => {
    if (!controlled) setInner(i);
    _p.onSelect && _p.onSelect(i);
  };
  const listRef = React.useRef(null);
  const drag = React.useRef(null);
  // vertical wheel scrolls the rail horizontally; pointer drag pans it (desktop parity with touch)
  const onWheel = e => {
    const el = listRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };
  const onPointerDown = e => {
    const el = listRef.current;
    if (!el) return;
    drag.current = {
      x: e.clientX,
      left: el.scrollLeft,
      moved: false
    };
  };
  const onPointerMove = e => {
    const el = listRef.current,
      d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) {
      d.moved = true;
      el.scrollLeft = d.left - dx;
    }
  };
  const endDrag = () => {
    drag.current = null;
  };
  // keep the selected tab centred in the rail (on click and when `selected` changes)
  React.useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const tab = el.children[sel];
    if (!tab) return;
    const target = tab.offsetLeft + tab.offsetWidth / 2 - el.clientWidth / 2;
    el.scrollTo({
      left: Math.max(0, target),
      behavior: 'smooth'
    });
  }, [sel]);
  const guardClick = i => e => {
    if (drag.current && drag.current.moved) {
      e.preventDefault();
      return;
    }
    pick(i);
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    className: _p.className,
    ref: listRef,
    onWheel: onWheel,
    onPointerDown: onPointerDown,
    onPointerMove: onPointerMove,
    onPointerUp: endDrag,
    onPointerLeave: endDrag,
    style: {
      position: 'relative',
      display: 'flex',
      height: 48,
      overflowX: 'auto',
      overflowY: 'hidden',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      WebkitOverflowScrolling: 'touch',
      overscrollBehaviorX: 'contain',
      flexWrap: 'nowrap',
      touchAction: 'pan-x',
      background: 'var(--background-base-enable, #fff)',
      borderBottom: _p.divider === false ? 'none' : '1px solid var(--border-secondary-enable, #E3E0CE)',
      ..._p.style
    }
  }, items.map((t, i) => {
    const on = sel === i,
      hot = hover === i && !on;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      role: "tab",
      "aria-selected": on,
      onClick: guardClick(i),
      onMouseEnter: e => { if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(i); },
      onMouseLeave: () => setHover(h => h === i ? -1 : h),
      style: {
        position: 'relative',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        padding: '14px 12px',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: 14,
        lineHeight: '18px',
        whiteSpace: 'nowrap',
        fontWeight: 400,
        color: on || hot ? 'var(--content-base-enable, rgb(21,20,17))' : 'var(--content-secondary-enable, rgb(63,61,52))',
        background: hot ? 'var(--background-secondary-enable, rgba(0,0,0,.04))' : 'transparent',
        transition: 'color .15s, background .15s'
      }
    }, t.icon ? /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
      name: t.icon,
      size: 16
    })) : null, t.label, t.badge ? /*#__PURE__*/React.createElement("span", {
      "aria-label": t.badge + ' nouveautés',
      style: { minWidth: 18, height: 18, padding: '0 4px', boxSizing: 'border-box', borderRadius: 'var(--radius-full)', flexShrink: 0, background: 'var(--lt-primary-action-container)', color: 'var(--lt-txt-on-primary-container)', fontSize: 12, fontWeight: 600, lineHeight: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }
    }, t.badge) : null, t.dot && !t.badge ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        flexShrink: 0,
        background: 'var(--content-primary-enable, #930025)'
      }
    }) : null, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: 0,
        height: 4,
        borderRadius: 20,
        background: 'var(--content-base-enable, rgb(42,41,35))',
        transform: on ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'transform .2s'
      }
    }));
  }));
}
Object.assign(__ds_scope, { TABS_RUBRICS, Tabs, __ds_default_components_navigation_tabs_Tabs_u0mfei: Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation-tabs/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/web-kit/PaywallWeb.jsx
try { (() => {
const sans = '"General Sans", -apple-system, sans-serif';
const DEFAULT_FEATURES = ['Accédez à tous nos articles et contenus', 'Accédez à T, le magazine du Temps et aux suppléments', 'Partagez 5 articles par mois avec vos proches', 'Participez à nos événements abonnés et profitez d’avantages exclusifs'];

/** Paywall (web): faded article teaser followed by the subscription block — login prompt, title, pitch, CTA and collapsible benefits list. */
function PaywallWeb(_p = {}) {
  const {
    teaser = '',
    loginPrompt = 'Déjà un compte ?',
    loginLabel = 'Se connecter',
    title = 'Abonnez-vous pour lire la suite.',
    text = 'Rejoignez une communauté de lecteurs engagés et curieux. Accédez à l’information de qualité dès CHF 29.- par mois.',
    ctaLabel = 'S’abonner',
    features = DEFAULT_FEATURES,
    collapsible = true,
    defaultOpen = true,
    openLabel = 'Voir les avantages',
    closeLabel = 'Fermer les avantages',
    size = 'mobile',
    onLogin,
    onSubscribe,
    onToggle,
    style
  } = _p;
  const [open, setOpen] = React.useState(defaultOpen);
  const m = size === 'mobile';
  const shown = !collapsible || open;
  const toggle = () => {
    setOpen(o => {
      onToggle && onToggle(!o);
      return !o;
    });
  };
  const body = {
    fontFamily: sans,
    fontWeight: 400,
    fontSize: 16,
    lineHeight: '20px',
    color: 'var(--content-base-enable)'
  };
  const rule = /*#__PURE__*/React.createElement("span", {
    style: {
      flexGrow: 1,
      height: 0,
      borderTop: '1px solid var(--border-offer-enable)'
    }
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      isolation: 'isolate',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      alignSelf: 'stretch',
      height: 120,
      overflow: 'hidden',
      zIndex: 2
    }
  }, teaser ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      padding: m ? '0 16px' : '0 32px',
      maxWidth: 745,
      marginInline: 'auto',
      boxSizing: 'content-box',
      fontFamily: 'var(--font-serif)',
      fontSize: m ? 17 : 19,
      lineHeight: 1.6,
      color: 'var(--content-base-enable)'
    }
  }, teaser) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, var(--background-offer-enable-100) 100%)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      background: 'var(--background-offer-enable-100)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: m ? '24px 16px' : '24px 32px 48px',
      boxSizing: 'border-box',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 745,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 44,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...body,
      textAlign: 'center'
    }
  }, loginPrompt), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    onClick: onLogin
  }, loginLabel)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: sans,
      fontWeight: 600,
      fontSize: 26,
      lineHeight: '28px',
      textAlign: 'center',
      color: 'var(--content-offer-enable)',
      textWrap: 'balance'
    }
  }, title)), text ? /*#__PURE__*/React.createElement("p", {
    style: {
      ...body,
      margin: 0,
      alignSelf: 'stretch',
      textAlign: 'center',
      textWrap: 'pretty'
    }
  }, text) : null, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    onClick: onSubscribe
  }, ctaLabel), shown ? /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      minWidth: 270,
      maxWidth: 400,
      margin: '0 auto',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      display: 'flex',
      justifyContent: 'center',
      flexShrink: 0,
      color: 'var(--content-base-enable)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
    name: "Check",
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      ...body,
      flexGrow: 1
    }
  }, f)))) : null, collapsible ? /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      minHeight: 44,
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, rule, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "offer",
    appearance: "text",
    "aria-expanded": open,
    rightIcon: /*#__PURE__*/React.createElement(__ds_scope.Glyph, {
      name: open ? 'ChevronUp' : 'ChevronDown',
      size: 20
    }),
    onClick: toggle
  }, open ? closeLabel : openLabel), rule) : null)));
}
Object.assign(__ds_scope, { PaywallWeb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/web-kit/PaywallWeb.jsx", error: String((e && e.message) || e) }); }

// components/web-kit/Registerwall.jsx
try { (() => {
const sans = '"General Sans", -apple-system, sans-serif';

/** Registerwall (web): faded article teaser followed by the free-account form — e-mail, password, consents, CTA, link to offers. */
function Registerwall(_p = {}) {
  const {
    teaser = '',
    loginPrompt = 'Déjà un compte ?',
    loginLabel = 'Se connecter',
    title = '5 articles offerts, 0 engagements',
    text = 'Créez votre compte gratuitement pour débloquer immédiatement vos 3 articles.\nRejoignez notre communauté de lecteurs en quelques secondes pour approfondir les sujets qui vous importent !',
    emailLabel = 'E-mail',
    passwordLabel = 'Mot de passe',
    passwordHint = 'Min. 6 caractères',
    optInLabel = "J'accepte de recevoir des informations relatives aux offres et services",
    termsLabel = "J'accepte la politique de confidentialité et les conditions générales d'utilisation. (obligatoire)",
    ctaLabel = 'Je crée mon compte',
    offersPrompt = "Profitez d'un accès illimité.",
    offersLabel = 'Découvrir les offres',
    size = 'desktop',
    onLogin,
    onSubmit,
    onOffers,
    style
  } = _p;
  const m = size === 'mobile';
  const body = {
    fontFamily: sans,
    fontWeight: 400,
    fontSize: 16,
    lineHeight: '20px',
    color: 'var(--content-base-enable)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      isolation: 'isolate',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      alignSelf: 'stretch',
      height: 120,
      overflow: 'hidden',
      zIndex: 2
    }
  }, teaser ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      padding: m ? '0 16px' : '0 32px',
      maxWidth: 745,
      marginInline: 'auto',
      boxSizing: 'content-box',
      fontFamily: 'var(--font-serif)',
      fontSize: m ? 17 : 19,
      lineHeight: 1.6,
      color: 'var(--content-base-enable)'
    }
  }, teaser) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, var(--background-offer-enable-100) 100%)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      background: 'var(--background-offer-enable-100)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: m ? '24px 16px' : '24px 32px 48px',
      boxSizing: 'border-box',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      maxWidth: 745,
      margin: '0 auto',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 44,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...body,
      textAlign: 'center'
    }
  }, loginPrompt), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    onClick: onLogin
  }, loginLabel)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: sans,
      fontWeight: 600,
      fontSize: 26,
      lineHeight: '28px',
      textAlign: 'center',
      color: 'var(--content-offer-enable)',
      textWrap: 'balance'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...body,
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, String(text).split('\n').map((t, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      margin: 0
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TextInput, {
    label: emailLabel,
    placeholder: "",
    supportingText: "",
    hasIcon: false,
    style: {
      width: '100%',
      alignSelf: 'stretch'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.TextInput, {
    label: passwordLabel,
    placeholder: "",
    supportingText: passwordHint,
    hasIcon: false,
    style: {
      width: '100%',
      alignSelf: 'stretch'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Checkbox, {
    label: optInLabel,
    style: {
      alignSelf: 'stretch',
      textAlign: 'left'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Checkbox, {
    label: termsLabel,
    style: {
      alignSelf: 'stretch',
      textAlign: 'left'
    }
  }))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    onClick: onSubmit
  }, ctaLabel), /*#__PURE__*/React.createElement("hr", {
    style: {
      alignSelf: 'stretch',
      width: '100%',
      margin: 0,
      border: 0,
      borderTop: '1px solid var(--border-secondary-enable)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: sans,
      fontSize: 14,
      lineHeight: '18px',
      color: 'var(--content-base-enable)'
    }
  }, /*#__PURE__*/React.createElement("span", null, offersPrompt), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    size: "sm",
    onClick: onOffers
  }, offersLabel)))));
}
Object.assign(__ds_scope, { Registerwall });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/web-kit/Registerwall.jsx", error: String((e && e.message) || e) }); }

// foundations/image-slot.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <image-slot> — user-fillable image placeholder.
 *
 * Drop this into a deck, mockup, or page wherever a design needs an image.
 * You control the slot's shape; it sizes to its container by default. When the search_stock_photos tool
 * is available, prefill the slot by default — write the photo's URL into
 * src (with credit/credit-href); the user can still fill or replace it
 * by dragging an image file onto it (or clicking to browse). The dropped
 * image persists across reloads via a .image-slots.state.json sidecar —
 * same read-via-fetch / write-via-window.omelette pattern as
 * design_canvas.jsx, so the filled slot shows on share links, downloaded
 * zips, and PPTX export. Outside the omelette runtime the slot is read-only.
 *
 * The sidecar is a SIBLING of the HTML file that uses this component: the
 * read is a document-relative fetch, and the host resolves the bridge's
 * sidecar writes into the previewed file's directory to match (same
 * contract as design_canvas.jsx). Pages in the same directory share one
 * sidecar; keep slot ids distinct across them.
 *
 * Attributes:
 *   id           Persistence key. REQUIRED for the drop to survive reload —
 *                every slot on the page needs a distinct id.
 *   shape        'rect' | 'rounded' | 'circle' | 'pill'   (default 'rounded')
 *                'circle' applies 50% border-radius; on a non-square slot
 *                that's an ellipse — set equal width and height for a true
 *                circle.
 *   radius       Corner radius in px for 'rounded'.       (default 12)
 *   mask         Any CSS clip-path value. Overrides `shape` — use this for
 *                hexagons, blobs, arbitrary polygons.
 *   fit          Initial framing baseline: cover | contain.   (default 'cover')
 *                cover starts the image filling the frame (overflow cropped);
 *                contain starts it fully visible (letterboxed). Either way the
 *                user can always pan/scale from there — double-click, or the
 *                Edit control, enters reframe mode (drag to move, scroll or
 *                corner-handles to scale; Escape / click-out commits). The
 *                crop persists alongside the image in the sidecar.
 *   placeholder  Empty-state caption.                      (default 'Drop an image')
 *   src          Optional initial/fallback image URL. Prefill it with a real
 *                photo via search_stock_photos when that tool is available
 *                (set credit/credit-href from the result). A user drop
 *                overrides it; clearing the drop reveals src again.
 *   credit       Attribution text shown as a small overlay at the
 *                bottom-left of the filled slot. REQUIRED whenever src
 *                points at any Unsplash host (images.unsplash.com,
 *                plus.unsplash.com, …): an Unsplash src with no credit
 *                renders an error tile INSTEAD of the photo (Unsplash
 *                terms forbid showing their photos unattributed). Use the
 *                exact form 'Photo by {photographer name} on Unsplash' —
 *                the overlay then links the name to credit-href and
 *                'Unsplash' to the Unsplash homepage, and links back to
 *                unsplash.com automatically get the required utm referral
 *                params appended at render time. The credit belongs to
 *                the src image, so it only shows while src is what's
 *                displayed — a user-dropped image hides it.
 *   credit-href  Link for the photographer's name in the credit overlay
 *                (their Unsplash profile URL from the stock-photo search
 *                results). http(s) URLs only — anything else renders the
 *                name as plain text.
 *
 * Sizing: the slot fills its container by default (width/height 100%).
 * Put it in a sized wrapper — absolutely positioned, a grid cell, a fixed
 * frame — and it takes exactly that box. When the parent's height is
 * indefinite (ordinary flow), it falls back to full width at a 3:2 aspect
 * ratio instead of collapsing. In a shrink-to-fit parent (a float,
 * width:max-content, an unsized absolute wrapper), percentages have
 * nothing to resolve against — size the slot or its wrapper explicitly
 * there. For a fixed-size slot, set
 * width/height on the element itself (inline style), which overrides the
 * default. When
 * layering content above a slot (full-bleed layouts), make the overlay
 * click-through — pointer-events: none on scrims/text plates, re-enabled
 * on interactive children — so the slot's hover controls stay reachable.
 * Keep the slot's bottom-left corner visually clear as well: the credit
 * overlay renders there, and a dark fade or text plate covering it hides
 * the attribution Unsplash's terms require — end the fade above that
 * corner, or keep it nearly transparent where the credit sits.
 *
 * Usage:
 *   <div style="position:relative;width:100%;height:100%">      <!-- full-bleed: -->
 *     <image-slot id="bg" shape="rect"></image-slot>            <!-- fills the wrapper -->
 *   </div>
 *   <image-slot id="hero"   style="width:800px;height:450px" shape="rounded" radius="20"
 *               placeholder="Drop a hero image"></image-slot>
 *   <image-slot id="avatar" style="width:120px;height:120px" shape="circle"></image-slot>
 *   <image-slot id="kite"   style="width:300px;height:300px"
 *               mask="polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"></image-slot>
 */
/* END USAGE */

(() => {
  const STATE_FILE = '.image-slots.state.json';

  // Unsplash terms require visible attribution wherever their photos
  // display, and every link back to unsplash.com must carry utm referral
  // params. Two render-time rules enforce that here:
  //  - an Unsplash-src slot with NO credit attribute renders an error
  //    tile INSTEAD of the photo (an uncredited Unsplash photo on screen
  //    is itself the terms violation, so it never renders bare);
  //  - rendered credit links pointing at unsplash.com get the referral
  //    params appended when absent (credit-href values live in page
  //    content that can't be edited after the fact).
  // Keep the utm_source value in sync with UTM_SOURCE in
  // platform/web-agent/unsplash.ts — this file is a project-local
  // artifact and cannot import it (equality is pinned by tests).
  const UNSPLASH_HOMEPAGE_HREF = 'https://unsplash.com/?utm_source=claude_design&utm_medium=referral';
  // Host rule mirrors the hotlink validator that admits Unsplash srcs into
  // pages in the first place (cdn$ in unsplash.ts: apex or any subdomain)
  // — Unsplash+ results serve from plus.unsplash.com, not just images.*,
  // and an admitted-but-uncredited photo must error whatever unsplash
  // host it rides on.
  // Trailing-dot FQDNs (images.unsplash.com.) are the same host to the
  // browser but would miss the regex — strip one dot so the check fails
  // CLOSED (unrecognized-but-real Unsplash srcs must error, not render).
  const isUnsplashHost = u => {
    try {
      return /(^|\.)unsplash\.com$/.test(new URL(u, document.baseURI).hostname.replace(/\.$/, ''));
    } catch {
      return false;
    }
  };
  // Render-time referral normalization for links back to Unsplash:
  // appends utm_source/utm_medium when absent, preserves every existing
  // query param, never overwrites an existing utm_source, and passes
  // non-Unsplash URLs through untouched. Input is an ABSOLUTE validated
  // http(s) URL (the credit render funnel resolves + validates first).
  const withReferral = href => {
    try {
      const u = new URL(href);
      if (!/(^|\.)unsplash\.com$/.test(u.hostname.replace(/\.$/, ''))) {
        return href;
      }
      if (!u.searchParams.has('utm_source')) {
        u.searchParams.set('utm_source', 'claude_design');
      }
      if (!u.searchParams.has('utm_medium')) {
        u.searchParams.set('utm_medium', 'referral');
      }
      return u.toString();
    } catch (e) {
      return href;
    }
  };
  // 2× a ~600px slot in a 1920-wide deck — retina-sharp without making the
  // sidecar enormous. A 1200px WebP at q=0.85 is ~150-300KB.
  const MAX_DIM = 1200;
  // Raster formats only. SVG is excluded (can carry script; createImageBitmap
  // on SVG blobs is inconsistent). GIF is excluded because the canvas
  // re-encode keeps only the first frame, so an animated GIF would silently
  // go still — better to reject than surprise.
  const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

  // ── Shared sidecar store ────────────────────────────────────────────────
  // One fetch + immediate write-on-change for every <image-slot> on the
  // page. Reads via fetch() so viewing works anywhere the HTML and sidecar
  // are served together; writes go through window.omelette.writeFile, which
  // the host allowlists to *.state.json basenames only.
  const subs = new Set();
  let slots = {};
  // ids explicitly cleared before the sidecar fetch resolved — otherwise
  // the merge below can't tell "never set" from "just deleted" and would
  // resurrect the sidecar's stale value.
  const tombstones = new Set();
  let loaded = false;
  let loadP = null;
  function load() {
    if (loadP) return loadP;
    loadP = fetch(STATE_FILE).then(r => r.ok ? r.json() : null).then(j => {
      // Merge: sidecar loses to any in-memory change that raced ahead of
      // the fetch (drop or clear) so neither is clobbered by hydration.
      if (j && typeof j === 'object') {
        const merged = Object.assign({}, j, slots);
        // A framing-only write that raced ahead of hydration must not
        // drop a user image that's only on disk — inherit u from the
        // sidecar for any in-memory entry that lacks one.
        for (const k in slots) {
          if (merged[k] && !merged[k].u && j[k]) {
            merged[k].u = typeof j[k] === 'string' ? j[k] : j[k].u;
          }
        }
        for (const id of tombstones) delete merged[id];
        slots = merged;
      }
      tombstones.clear();
    }).catch(() => {}).then(() => {
      loaded = true;
      subs.forEach(fn => fn());
    });
    return loadP;
  }

  // Serialize writes so two near-simultaneous drops on different slots
  // can't reorder at the backend and leave the sidecar with only the
  // first. A save requested mid-flight just marks dirty and re-fires on
  // completion with the then-current slots.
  let saving = false;
  let saveDirty = false;
  // Unload-time flush: save()'s serialization defers a mid-RTT re-fire to a
  // .then that never runs in an unloading document, silently dropping a
  // pagehide commit. Post the current slots immediately instead — content
  // is a superset snapshot of any in-flight save's, the write is a
  // whole-file last-writer-wins replace, and postMessage FIFO delivers it
  // to the host after the in-flight one, so a backend-side reorder at
  // worst reproduces the dropped-commit outcome this flush improves on.
  // Guarded on the initial sidecar read: pre-hydration slots can miss
  // other slots' persisted entries, and flushing it would clobber them —
  // that narrow case stays best-effort (the in-memory merge in load()
  // cannot happen in an unloading document anyway).
  function flushNow() {
    if (!loaded) return;
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    try {
      Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {});
    } catch (e) {}
  }
  function save() {
    if (saving) {
      saveDirty = true;
      return;
    }
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    saving = true;
    Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {}).then(() => {
      saving = false;
      if (saveDirty) {
        saveDirty = false;
        save();
      }
    });
  }
  const S_MAX = 5;
  const clampS = s => Math.max(1, Math.min(S_MAX, s));

  // Normalize a stored slot value. Pre-reframe sidecars stored a bare
  // data-URL string; newer ones store {u, s, x, y}. Either shape is valid.
  function getSlot(id) {
    const v = slots[id];
    if (!v) return null;
    return typeof v === 'string' ? {
      u: v,
      s: 1,
      x: 0,
      y: 0
    } : v;
  }
  function setSlot(id, val) {
    if (!id) return;
    if (val) {
      slots[id] = val;
      tombstones.delete(id);
    } else {
      delete slots[id];
      if (!loaded) tombstones.add(id);
    }
    subs.forEach(fn => fn());
    // A drop is rare + high-value — write immediately so nav-away can't lose
    // it. Gate on the initial read so we don't overwrite a sidecar we haven't
    // merged yet; the merge in load() keeps this change once the read lands.
    if (loaded) save();else load().then(save);
  }

  // ── Image downscale ─────────────────────────────────────────────────────
  // Encode through a canvas so the sidecar carries resized bytes, not the
  // raw upload. Longest side is capped at 2× the slot's rendered width
  // (retina) and at MAX_DIM. WebP keeps alpha and is ~10× smaller than PNG
  // for photos, so there's no need for per-image format picking.
  async function toDataUrl(file, targetW) {
    const bitmap = await createImageBitmap(file);
    try {
      const cap = Math.min(MAX_DIM, Math.max(1, Math.round(targetW * 2)) || MAX_DIM);
      const scale = Math.min(1, cap / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      return canvas.toDataURL('image/webp', 0.85);
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  // ── Custom element ──────────────────────────────────────────────────────
  const stylesheet =
  // Fill the container by default: slots are usually placed inside a
  // sized wrapper (a hero frame, a grid cell, an inset:0 layer) and are
  // expected to take that box — a fixed intrinsic size would render as
  // a small tile in the corner of a full-bleed wrapper instead.
  // aspect-ratio is the companion fallback that keeps a bare slot
  // visible when the parent's height is indefinite: height:100%
  // resolves to auto there, and the ratio then derives height from
  // width instead of letting the slot collapse to zero height.
  // Explicit width/height on the element override all of this.
  // color:inherit (not a fixed near-black): the placeholder chrome —
  // empty-state icon/caption (currentColor) and the dashed ring — must
  // read on dark decks too, and the slide's own text color is the one
  // color guaranteed to contrast with the slide background. The soft
  // look comes from opacity on those parts, not from a baked-in alpha.
  ':host{display:block;position:relative;' + '  font:13px/1.3 system-ui,-apple-system,sans-serif;' + '  width:100%;height:100%;aspect-ratio:3/2}' + '.empty .cap,.empty .sub{opacity:.75}' + '.frame{position:absolute;inset:0;overflow:hidden;background:rgba(127,127,127,.08)}' +
  // .frame img (clipped) and .spill (unclipped ghost + handles) share the
  // same left/top/width/height in frame-%, computed by _applyView(), so the
  // inside-mask crop and the outside-mask spill stay pixel-aligned.
  '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);' + '  -webkit-user-drag:none;user-select:none;touch-action:none}' +
  // Reframe mode (double-click): the full image spills past the mask. The
  // spill layer is sized to the IMAGE bounds so its corners are where the
  // resize handles belong. The ghost <img> inside is translucent; the real
  // clipped <img> underneath shows the opaque in-mask crop.
  // popover=manual promotes the spill to the top layer on reframe, so it is
  // not clipped by any overflow:hidden / clip-path / scroll-container
  // ancestor (a plain z-index can't escape overflow clipping). UA popover
  // defaults (inset:0;margin:auto) are reset; _applyView sets viewport px.
  '.spill{position:fixed;margin:0;inset:auto;border:0;padding:0;background:transparent;' + '  overflow:visible;transform:translate(-50%,-50%);z-index:1;cursor:grab;touch-action:none}' + ':host([data-panning]) .spill{cursor:grabbing}' + '.spill .ghost{position:absolute;inset:0;width:100%;height:100%;opacity:.35;' + '  pointer-events:none;-webkit-user-drag:none;user-select:none;' + '  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 12px 32px rgba(0,0,0,.2)}' + '.spill .handle{position:absolute;width:12px;height:12px;border-radius:50%;' + '  background:#fff;box-shadow:0 0 0 1.5px #c96442,0 1px 3px rgba(0,0,0,.3);' + '  transform:translate(-50%,-50%)}' + '.spill .handle[data-c=nw]{left:0;top:0;cursor:nwse-resize}' + '.spill .handle[data-c=ne]{left:100%;top:0;cursor:nesw-resize}' + '.spill .handle[data-c=sw]{left:0;top:100%;cursor:nesw-resize}' + '.spill .handle[data-c=se]{left:100%;top:100%;cursor:nwse-resize}' + ':host([data-reframe]){z-index:10}' + ':host([data-reframe]) .frame{box-shadow:0 0 0 2px #c96442}' + '.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  cursor:pointer;user-select:none}' + '.empty svg{opacity:.45}' + '.empty .cap{max-width:90%;font-weight:500;letter-spacing:.01em}' + '.empty .sub{font-size:11px}' + '.empty .sub u{text-underline-offset:2px}' + '.empty:hover .sub{opacity:1}' + ':host([data-over]) .frame{outline:2px solid #c96442;outline-offset:-2px;' + '  background:rgba(201,100,66,.10)}' + '.ring{position:absolute;inset:0;pointer-events:none;border:1.5px dashed currentColor;' + '  opacity:.35;transition:border-color .12s,opacity .12s}' + ':host([data-over]) .ring{border-color:#c96442;opacity:1}' + ':host([data-filled]) .ring{display:none}' +
  // Controls overlay INSIDE the frame, pinned to the top-right corner, so
  // a full-bleed slot in an overflow:hidden container still shows them
  // (the old below-mask placement got clipped). Credit sits bottom-left,
  // so top-right avoids collision. The blurred pill background keeps them
  // legible over the image.
  // The UA [popover] base rule styles the element in EVERY state (only
  // display:none is gated on :not(:popover-open), and the display:flex
  // below overrides that) — so the UA resets live HERE, like .spill's,
  // or the ordinary hover-state strip renders as a bordered Canvas box
  // centered by margin:auto. inset:auto precedes top/right (shorthand).
  '.ctl{position:absolute;inset:auto;top:8px;right:8px;margin:0;border:0;padding:0;' + '  background:transparent;overflow:visible;' + '  display:flex;gap:6px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2;' + '  white-space:nowrap}' +
  // While reframing, the spill owns the top layer and would swallow every
  // click on the in-frame controls. Promoting .ctl into the top layer
  // ABOVE the spill (shown after it — later popovers stack higher) keeps
  // Edit-as-toggle and Replace clickable mid-reframe. _applyView pins it
  // to the frame's top-right in viewport px (translateX(-100%)
  // right-aligns against the computed left edge); inset:auto clears the
  // base rule's top/right so the inline left/top position it alone.
  '.ctl:popover-open{position:fixed;inset:auto;transform:translateX(-100%)}' + ':host([data-filled][data-editable]:hover) .ctl,:host([data-reframe]) .ctl' + '  {opacity:1;pointer-events:auto}' + '.ctl button{appearance:none;border:0;border-radius:6px;padding:5px 10px;cursor:pointer;' + '  background:rgba(0,0,0,.65);color:#fff;font:11px/1 system-ui,-apple-system,sans-serif;' + '  backdrop-filter:blur(6px)}' + '.ctl button:hover{background:rgba(0,0,0,.8)}' + '.err{position:absolute;left:8px;bottom:8px;right:8px;color:#b3261e;font-size:11px;' + '  background:rgba(255,255,255,.85);padding:4px 6px;border-radius:5px;pointer-events:none}' +
  // Replacement in flight: after a src swap the browser keeps painting
  // the PREVIOUS image until the new one decodes, so a Replace would
  // flash the old photo and then pop. Hide the stale frame (visibility,
  // not display — _applyView geometry still applies) and spin until the
  // new image reports in (load/error clears data-swapping).
  ':host([data-swapping]) .frame img{visibility:hidden}' + '.loading{position:absolute;inset:0;display:none;align-items:center;' + '  justify-content:center;pointer-events:none}' + ':host([data-swapping]) .loading{display:flex}' + '.loading::after{content:"";width:22px;height:22px;border-radius:50%;' + '  border:2px solid rgba(127,127,127,.25);border-top-color:currentColor;' + '  animation:om-slot-spin .7s linear infinite}' + '@keyframes om-slot-spin{to{transform:rotate(360deg)}}' +
  // Reduced motion: the static two-tone ring still reads as "working".
  '@media (prefers-reduced-motion:reduce){.loading::after{animation:none}}' + '.credit{position:absolute;left:6px;bottom:6px;max-width:calc(100% - 12px);display:none;' + '  padding:3px 7px;border-radius:5px;background:rgba(0,0,0,.55);color:#fff;' + '  font:10px/1.2 system-ui,-apple-system,sans-serif;text-decoration:none;' + '  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;backdrop-filter:blur(6px)}' +
  // The credit is a SPAN holding one or two <a>s (Unsplash's prescribed
  // form links the photographer AND Unsplash) — anchors style inline so
  // the overlay reads as one line of text.
  '.credit a{color:inherit;text-decoration:none}' + '.credit a:hover,.credit a:focus-visible{text-decoration:underline}' + ':host([data-filled][data-credit]) .credit{display:block}' +
  // Exports must ship JUST the image — no hover controls, no credit chip
  // (the host marks <html data-om-exporting> for the capture window; the
  // page-level hide script can't reach shadow DOM, this rule can).
  ':host-context([data-om-exporting]) .ctl,' + ':host-context([data-om-exporting]) .credit{display:none !important}' +
  // Print must ship just the image too: the hover-gated controls can be
  // mid-hover when print() fires, and the credit chip is screen chrome —
  // the same rule the capture window gets, keyed on print media instead
  // of the host's data-om-exporting mark (the print path sets no mark).
  '@media print{.ctl,.credit{display:none !important}}' +
  // No export-window mask rules here on purpose: the export capture
  // releases the replacement mask by REMOVING data-swapping (the
  // shadow-root pass in pages/export/shared.ts HIDE_EXPORT_CHROME_SCRIPT)
  // — attribute removal works in every engine (:host-context is
  // Chromium-only), is scoped by construction to slots actually
  // mid-swap, and hides the spinner through the same gate. A masked img
  // would otherwise be silently dropped from PPTX decks (the capture
  // walk skips visibility:hidden imgs).
  // Attribution error tile: REPLACES the photo when an Unsplash src has
  // no credit attribute — rendering the photo uncredited is the terms
  // violation, so the photo must not appear at all.
  // Calm and neutral on purpose (review feedback): the tile informs the
  // user; the fix instructions are machine-facing (usage docblock, tool
  // description, and the turn-end scan's bounce copy name the attributes
  // for the agent).
  '.attr-error{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  background:#f2f1ef;color:#6e6c66;user-select:none;' + '  font:13px/1.45 system-ui,-apple-system,sans-serif}' + '.attr-error svg{opacity:.55}' + '.attr-error .cap{max-width:92%;font-weight:500;letter-spacing:.01em}' + ':host([data-attribution-error]) .attr-error{display:flex}' + ':host([data-attribution-error]) .ring{display:none}';
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' + '<path d="m21 15-5-5L5 21"/></svg>';
  const warnIcon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/>' + '<path d="M12 9v4"/><path d="M12 17h.01"/></svg>';
  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'placeholder', 'src', 'id', 'credit', 'credit-href'];
    }

    /** Duplicate-slide hook (called by deck-stage, see its
     *  _remintDuplicateIds): copy this id's stored image, if any, under a
     *  freshly minted key and return that key — so a duplicated slide's
     *  slot keeps its dropped photo instead of reverting to the
     *  placeholder. 'isFree' is the caller's uniqueness check (document
     *  ids); candidates must ALSO be unused in the sidecar, which can
     *  hold keys from other pages sharing the project root. (An EMPTY
     *  slot on another page leaves no sidecar entry, so its id is not
     *  detectable here — a minted key can collide with it and that slot
     *  would show this photo. Same blast radius as two pages reusing an
     *  id by hand, which the shared sidecar already permits.) Returns null
     *  when no id could be minted (caller strips the id, today's
     *  behavior). */
    static cloneSlot(fromId, isFree) {
      if (typeof fromId !== 'string' || !fromId) return null;
      // Pre-hydration the store can't veto candidates or source the copy
      // — degrade to the strip (today's behavior) rather than mint
      // against keys we can't see yet. Any rendered (= droppable) slot
      // means load() has already settled.
      if (!loaded) return null;
      const stem = fromId.replace(/-\d+$/, '') || fromId;
      for (let n = 2; n < 100; n++) {
        const toId = stem + '-' + n;
        if (toId === fromId) continue;
        if (slots[toId] !== undefined) {
          // Reuse a key holding this exact value (bytes AND crop) if no
          // live element here owns it — a duplicate op the host refused
          // after minting leaves such a key behind, and reusing keeps
          // refused retries from accumulating one orphaned copy per
          // attempt. Full equality (not just bytes) so a byte-identical
          // key another PAGE owns with its own crop is stepped past, not
          // adopted or rewritten. (Entries without .u never match.)
          const prev = getSlot(toId);
          const cur = getSlot(fromId);
          if (!(prev && cur && prev.u && prev.u === cur.u && prev.s === cur.s && prev.x === cur.x && prev.y === cur.y && (typeof isFree !== 'function' || isFree(toId)))) continue;
          return toId;
        }
        if (typeof isFree === 'function' && !isFree(toId)) continue;
        const v = getSlot(fromId);
        if (v) setSlot(toId, Object.assign({}, v));
        return toId;
      }
      return null;
    }
    constructor() {
      super();
      // clonable: rail thumbnails deep-clone slides and carry this shadow
      // along; reuse an already-cloned root so upgrade-after-clone works.
      // (Deliberately NOT serializable — a getHTML consumer would embed
      // multi-MB sidecar data-URLs into serialized page HTML.)
      const root = this.shadowRoot || this.attachShadow({
        mode: 'open',
        clonable: true
      });
      // .spill and .ctl sit OUTSIDE .frame so overflow:hidden + border-radius
      // on the frame (circle, pill, rounded) can't clip them.
      root.innerHTML = '<style>' + stylesheet + '</style>' + '<div class="frame" part="frame">' + '  <img part="image" alt="" draggable="false" style="display:none">' + '  <div class="empty" part="empty">' + icon + '    <div class="cap"></div>' + '    <div class="sub">or <u>browse files</u></div></div>' + '  <div class="attr-error" part="attribution-error">' + warnIcon + '    <div class="cap">This photo needs attribution</div></div>' + '  <div class="loading" part="loading"></div>' + '  <div class="ring" part="ring"></div>' + '</div>' +
      // Outside .frame, like .spill/.ctl — the frame's overflow:hidden +
      // border-radius/clip-path would cut the credit off on circle/pill/mask.
      // A SPAN, not an <a>: the prescribed Unsplash credit holds two links
      // (photographer + Unsplash), built per-render in _render().
      '<span class="credit" part="credit"></span>' + '<div class="spill" popover="manual" data-dc-edit-transparent>' + '  <img class="ghost" alt="" draggable="false">' + '  <div class="handle" data-c="nw"></div><div class="handle" data-c="ne"></div>' + '  <div class="handle" data-c="sw"></div><div class="handle" data-c="se"></div>' + '</div>' +
      // data-dc-edit-transparent: the DC editor's edit-mode picker lets
      // clicks through for chrome marked with it (EDIT_TRANSPARENT_SEL)
      // — without it, Replace/Edit clicks in Edit mode are swallowed by
      // element selection and the controls look dead.
      '<div class="ctl" popover="manual" data-dc-edit-transparent><button data-act="replace" title="Replace image">Replace</button>' + '  <button data-act="edit" title="Reframe image">Edit</button></div>' + '<input type="file" accept="' + ACCEPT.join(',') + '" hidden>';
      this._frame = root.querySelector('.frame');
      this._ring = root.querySelector('.ring');
      this._img = root.querySelector('.frame img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._sub = root.querySelector('.sub');
      this._spill = root.querySelector('.spill');
      this._ctl = root.querySelector('.ctl');
      this._credit = root.querySelector('.credit');
      this._attrError = root.querySelector('.attr-error');
      // Credit clicks open the link, not browse/reframe.
      this._credit.addEventListener('click', e => e.stopPropagation());
      this._credit.addEventListener('dblclick', e => e.stopPropagation());
      this._ghost = root.querySelector('.ghost');
      this._err = null;
      this._input = root.querySelector('input');
      this._depth = 0;
      this._gen = 0;
      // Encode-in-flight marker (the owning _ingest generation): while set,
      // the same-src "nothing in flight" clear in _render must not fire —
      // the stored value still points at the OLD image until the encode
      // lands, so that clear would unmask the stale image mid-replace.
      this._swapGen = 0;
      // Render-owned swap in flight: set when _render assigns a new src,
      // cleared only by the img's own load/error (or the empty branch).
      // img.complete CANNOT stand in for this — setting src only QUEUES
      // the current-request swap (a microtask), so synchronously after an
      // assignment, complete still reports the OLD settled request. The
      // pick path does exactly that: the host sets src, credit, and
      // credit-href back-to-back in one task, and renders #2/#3 would
      // read the stale complete === true and drop the mask one render
      // after it was set.
      this._loadPending = false;
      // See _render's empty branch: a transient attribution-error wipe of a
      // showing image must make the follow-up render a replacement (spinner),
      // not a first fill (blank frame).
      this._hidShowing = false;
      this._view = {
        s: 1,
        x: 0,
        y: 0
      };
      this._subFn = () => this._render();
      // Shadow-DOM listeners live with the shadow DOM — bound once here so
      // disconnect/reconnect (e.g. React remount) doesn't stack handlers.
      this._empty.addEventListener('click', () => this._input.click());
      root.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (!act) return;
        // The hidden controls are opacity-0 but still tabbable — without
        // this gate a keyboard user could drive them on a read-only share
        // link (mirrors the dblclick handler's editable gate).
        if (!this.hasAttribute('data-editable')) return;
        if (act === 'replace') {
          this._exitReframe(true);
          // Host-owned picker (Unsplash modal; it also offers local import).
          this.dispatchEvent(new CustomEvent('image-slot:pick', {
            bubbles: true,
            composed: true,
            detail: {
              id: this.id || null
            }
          }));
        }
        if (act === 'edit') {
          if (!this._reframes()) return;
          if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
        }
      });
      this._input.addEventListener('change', () => {
        const f = this._input.files && this._input.files[0];
        if (f) this._ingest(f);
        this._input.value = '';
      });
      // naturalWidth/Height aren't known until load — re-apply so the cover
      // baseline is computed from real dimensions, not the 100%×100% fallback.
      // load/error also release the replacement-in-flight mask (via the
      // single discipline in _releaseMask): the swap is only revealed once
      // the new image can actually paint (on error the frame shows its
      // background, same as a fresh slot with a broken src).
      this._img.addEventListener('load', () => {
        this._loadPending = false;
        this._releaseMask(true);
        this._applyView();
      });
      this._img.addEventListener('error', () => {
        this._loadPending = false;
        this._releaseMask(true);
      });
      // Gated only on editable — any filled slot can be repositioned/scaled,
      // regardless of fit. Share links (no writeFile) stay static.
      this.addEventListener('dblclick', e => {
        if (!this.hasAttribute('data-editable') || !this._reframes()) return;
        e.preventDefault();
        if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
      });
      // Pan + resize both originate on the spill layer. A handle pointerdown
      // drives an aspect-locked resize anchored at the opposite corner; any
      // other pointerdown on the spill pans. Offsets are frame-% so a
      // reframed slot survives responsive resize / PPTX export.
      this._spill.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        e.stopPropagation();
        this._spill.setPointerCapture(e.pointerId);
        const rect = this.getBoundingClientRect();
        const fw = rect.width || 1,
          fh = rect.height || 1;
        const corner = e.target.getAttribute && e.target.getAttribute('data-c');
        let move;
        if (corner) {
          // Resize about the OPPOSITE corner. Viewport-px throughout (rect
          // fw/fh, not clientWidth) so the math survives a transform:scale()
          // ancestor — deck_stage renders slides scaled-to-fit.
          const iw = this._img.naturalWidth || 1,
            ih = this._img.naturalHeight || 1;
          const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
          const base = contain ? Math.min(fw / iw, fh / ih) : Math.max(fw / iw, fh / ih);
          const sx = corner.includes('e') ? 1 : -1;
          const sy = corner.includes('s') ? 1 : -1;
          const s0 = this._view.s;
          const w0 = iw * base * s0,
            h0 = ih * base * s0;
          const cx0 = (50 + this._view.x) / 100 * fw;
          const cy0 = (50 + this._view.y) / 100 * fh;
          const ox = cx0 - sx * w0 / 2,
            oy = cy0 - sy * h0 / 2;
          const diag0 = Math.hypot(w0, h0);
          const ux = sx * w0 / diag0,
            uy = sy * h0 / diag0;
          move = ev => {
            const proj = (ev.clientX - rect.left - ox) * ux + (ev.clientY - rect.top - oy) * uy;
            const s = clampS(s0 * proj / diag0);
            const d = diag0 * s / s0;
            this._view.s = s;
            this._view.x = (ox + ux * d / 2) / fw * 100 - 50;
            this._view.y = (oy + uy * d / 2) / fh * 100 - 50;
            this._clampView();
            this._applyView();
          };
        } else {
          this.setAttribute('data-panning', '');
          const start = {
            px: e.clientX,
            py: e.clientY,
            x: this._view.x,
            y: this._view.y
          };
          move = ev => {
            this._view.x = start.x + (ev.clientX - start.px) / fw * 100;
            this._view.y = start.y + (ev.clientY - start.py) / fh * 100;
            this._clampView();
            this._applyView();
          };
        }
        const up = () => {
          try {
            this._spill.releasePointerCapture(e.pointerId);
          } catch {}
          this._spill.removeEventListener('pointermove', move);
          this._spill.removeEventListener('pointerup', up);
          this._spill.removeEventListener('pointercancel', up);
          this.removeAttribute('data-panning');
          this._dragUp = null;
        };
        // Stashed so _exitReframe (Escape / outside-click mid-drag) can
        // tear the capture + listeners down synchronously.
        this._dragUp = up;
        this._spill.addEventListener('pointermove', move);
        this._spill.addEventListener('pointerup', up);
        this._spill.addEventListener('pointercancel', up);
      });
      // Wheel zoom stays available inside reframe mode as a trackpad nicety —
      // zooms toward the cursor (offset' = cursor·(1-k) + offset·k).
      this.addEventListener('wheel', e => {
        if (!this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        const r = this.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width * 100 - 50;
        const cy = (e.clientY - r.top) / r.height * 100 - 50;
        const prev = this._view.s;
        const next = clampS(prev * Math.pow(1.0015, -e.deltaY));
        if (next === prev) return;
        const k = next / prev;
        this._view.s = next;
        this._view.x = cx * (1 - k) + this._view.x * k;
        this._view.y = cy * (1 - k) + this._view.y * k;
        this._clampView();
        this._applyView();
      }, {
        passive: false
      });
    }
    connectedCallback() {
      // Warn once per page — an id-less slot works for the session but
      // cannot persist, and two id-less slots would share nothing.
      if (!this.id && !ImageSlot._warned) {
        ImageSlot._warned = true;
        console.warn('<image-slot> without an id will not persist its dropped image.');
      }
      this.addEventListener('dragenter', this);
      this.addEventListener('dragover', this);
      this.addEventListener('dragleave', this);
      this.addEventListener('drop', this);
      subs.add(this._subFn);
      // The host may inject window.omelette.writeFile AFTER the first render;
      // re-render on hover so the editable-gated controls reliably appear.
      this.addEventListener('pointerenter', this._subFn);
      // width%/height% in _applyView encode the frame aspect at call time —
      // a host resize (responsive grid, pane divider) would stretch the
      // image until the next _render. Re-render on size change: _render()
      // re-seeds _view from stored before clamp/apply, so a shrink→grow
      // cycle round-trips instead of ratcheting x/y toward the narrower
      // frame's clamp range.
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this);
      load();
      this._render();
    }
    disconnectedCallback() {
      subs.delete(this._subFn);
      this.removeEventListener('pointerenter', this._subFn);
      this.removeEventListener('dragenter', this);
      this.removeEventListener('dragover', this);
      this.removeEventListener('dragleave', this);
      this.removeEventListener('drop', this);
      if (this._ro) {
        this._ro.disconnect();
        this._ro = null;
      }
      // commit=false: a disconnect is not a user intent — committing here
      // would persist whatever half-finished drag a React remount or DOM
      // splice happened to interrupt. Deliberate exits commit on their own
      // paths (Escape/click-out/toggle), and unloads commit via pagehide.
      this._exitReframe(false);
    }
    _enterReframe() {
      if (this.hasAttribute('data-reframe')) return;
      this.setAttribute('data-reframe', '');
      this._signalReframe(true);
      // Best-effort commit when the document unloads mid-reframe (a host
      // navigation racing the enter signal, a manual reload, tab close):
      // the sidecar write rides the host bridge, which outlives this
      // document, so the crop survives even though the mode dies with the
      // DOM. Held on the instance so _exitReframe detaches exactly what
      // was attached.
      this._pagehide = () => {
        this._exitReframe(true);
        flushNow();
      };
      window.addEventListener('pagehide', this._pagehide);
      // Promote spill to the top layer, then keep it pinned over the frame:
      // scroll/resize cover the common cases, and a per-frame rect check
      // catches layout shifts that fire neither (an image above finishing
      // load, streamed DOM pushing the slot down, an ancestor transform
      // change) so the overlay can't detach from the frame.
      try {
        this._spill.showPopover();
      } catch {}
      // After the spill, so the controls stack above it in the top layer.
      try {
        this._ctl.showPopover();
      } catch {}
      this._reposition = () => {
        if (this.hasAttribute('data-reframe')) this._applyView();
      };
      window.addEventListener('scroll', this._reposition, true);
      window.addEventListener('resize', this._reposition);
      this._lastRect = '';
      this._watch = () => {
        if (!this.hasAttribute('data-reframe')) return;
        const r = this.getBoundingClientRect();
        const key = r.left + ',' + r.top + ',' + r.width + ',' + r.height;
        if (key !== this._lastRect) {
          this._lastRect = key;
          this._applyView();
        }
        this._watchId = requestAnimationFrame(this._watch);
      };
      this._watchId = requestAnimationFrame(this._watch);
      this._applyView();
      // Close on click outside (the spill handler stopPropagation()s so
      // in-image drags don't reach this) and on Escape. Listeners are held
      // on the instance so _exitReframe / disconnectedCallback can detach
      // exactly what was attached.
      this._outside = e => {
        if (e.composedPath && e.composedPath().includes(this)) return;
        this._exitReframe(true);
      };
      this._esc = e => {
        if (e.key === 'Escape') this._exitReframe(true);
      };
      document.addEventListener('pointerdown', this._outside, true);
      document.addEventListener('keydown', this._esc, true);
    }
    _exitReframe(commit) {
      if (!this.hasAttribute('data-reframe')) return;
      if (this._dragUp) this._dragUp();
      this.removeAttribute('data-reframe');
      this.removeAttribute('data-panning');
      if (this._outside) document.removeEventListener('pointerdown', this._outside, true);
      if (this._esc) document.removeEventListener('keydown', this._esc, true);
      this._outside = this._esc = null;
      if (this._reposition) {
        window.removeEventListener('scroll', this._reposition, true);
        window.removeEventListener('resize', this._reposition);
        this._reposition = null;
      }
      if (this._watchId) {
        cancelAnimationFrame(this._watchId);
        this._watchId = 0;
      }
      if (this._pagehide) {
        window.removeEventListener('pagehide', this._pagehide);
        this._pagehide = null;
      }
      try {
        this._spill.hidePopover();
      } catch {}
      try {
        this._ctl.hidePopover();
      } catch {}
      this._ctl.style.left = '';
      this._ctl.style.top = '';
      if (commit) this._commitView();
      this._signalReframe(false);
    }

    // Reframe state lives only in this DOM until commit, invisible to the
    // host's dirty signals — announce enter/exit so the host can hold
    // auto-reloads for exactly the gesture (the guest bundle forwards
    // image-slot:reframe to the host as imageSlotReframe). Dispatched on
    // the element (composed, so it escapes shadow roots) while connected;
    // a disconnected exit (disconnectedCallback) falls back to document so
    // the host still hears it.
    _signalReframe(active) {
      const target = this.isConnected ? this : document;
      target.dispatchEvent(new CustomEvent('image-slot:reframe', {
        bubbles: true,
        composed: true,
        detail: {
          active: active,
          id: this.id || null
        }
      }));
    }

    // Public: host's "Import from computer" calls this to run local browse.
    openFilePicker() {
      this._exitReframe(true);
      this._input.click();
    }

    // A src write is a newer intent for this slot's content — the host
    // pick path (setImageSlotImage) or an agent edit — so it must win
    // over any encode still in flight from an earlier drop: left live,
    // that encode lands later, passes _ingest's gen guard, and its
    // setSlot silently overwrites the pick (the stored value shadows
    // src in _render). Bumping _gen kills the encode before its own
    // _swapGen clear runs, so clear the dead claim here too — otherwise
    // _releaseMask (gated on !_swapGen) never fires and the pick's
    // spinner is stranded. src ONLY: the pick sets credit/credit-href
    // in the same task, and clearing _swapGen on those would let the
    // same-src branch unmask the old image mid-encode.
    attributeChangedCallback(name, oldVal, newVal) {
      if (name === 'src' && oldVal !== newVal) {
        this._gen++;
        this._swapGen = 0;
      }
      if (this.shadowRoot) this._render();
    }

    // handleEvent — one listener object for all four drag events keeps the
    // add/remove symmetric and the depth counter correct.
    handleEvent(e) {
      if (e.type === 'dragenter' || e.type === 'dragover') {
        // Without preventDefault the browser never fires 'drop'.
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        if (e.type === 'dragenter') this._depth++;
        this.setAttribute('data-over', '');
      } else if (e.type === 'dragleave') {
        // dragenter/leave fire for every descendant crossing — count depth
        // so hovering the icon inside the empty state doesn't flicker.
        if (--this._depth <= 0) {
          this._depth = 0;
          this.removeAttribute('data-over');
        }
      } else if (e.type === 'drop') {
        e.preventDefault();
        e.stopPropagation();
        this._depth = 0;
        this.removeAttribute('data-over');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) this._ingest(f);
      }
    }
    async _ingest(file) {
      this._setError(null);
      if (!file || ACCEPT.indexOf(file.type) < 0) {
        this._setError('Drop a PNG, JPEG, WebP, or AVIF image.');
        return;
      }
      // toDataUrl can take hundreds of ms on a large photo. A Clear or a
      // newer drop during that window would be clobbered when this await
      // resumes — bump + capture a generation so stale encodes bail.
      const gen = ++this._gen;
      // Replacing a shown image: surface the swap through the encode too,
      // not just the decode — otherwise the old photo sits there with no
      // feedback while the canvas re-encode runs. An empty slot keeps its
      // placeholder (no spinner) until the encode lands, as before.
      // _swapGen guards the mask against re-renders DURING the encode
      // (pointerenter, ResizeObserver, another slot's store write): the
      // stored value still resolves to the old image there, so _render's
      // same-src clear would otherwise unmask it mid-replace.
      if (this.hasAttribute('data-filled')) {
        this.setAttribute('data-swapping', '');
        this._swapGen = gen;
      }
      try {
        const w = this.clientWidth || this.offsetWidth || MAX_DIM;
        const url = await toDataUrl(file, w);
        if (gen !== this._gen) return;
        // Only exit reframe once the new image is in hand — a rejected type
        // or decode failure leaves the in-progress crop untouched.
        this._exitReframe(false);
        // Clear BEFORE setSlot: its synchronous re-render must see no
        // pending encode, so a byte-identical re-upload (same data URL, no
        // load event coming) still clears the mask via the complete branch.
        this._swapGen = 0;
        const val = {
          u: url,
          s: 1,
          x: 0,
          y: 0
        };
        setSlot(this.id || '', val);
        // Keep a session-local copy for id-less slots so the drop still
        // shows, even though it cannot persist.
        if (!this.id) {
          this._local = val;
          this._render();
        }
      } catch (err) {
        if (gen !== this._gen) return;
        this._swapGen = 0;
        // Reveal the kept old image — unless another replacement (a
        // remote pick's src swap) is still in flight, in which case the
        // mask stays until THAT image settles (its load/error releases).
        this._releaseMask();
        this._setError('Could not read that image.');
        console.warn('<image-slot> ingest failed:', err);
      }
    }
    _setError(msg) {
      if (this._err) {
        this._err.remove();
        this._err = null;
      }
      if (!msg) return;
      const d = document.createElement('div');
      d.className = 'err';
      d.textContent = msg;
      this.shadowRoot.appendChild(d);
      this._err = d;
      setTimeout(() => {
        if (this._err === d) {
          d.remove();
          this._err = null;
        }
      }, 3000);
    }

    // Reframing (pan/resize) is available on any filled slot — the user can
    // always reposition/scale. `fit` only sets the initial baseline (see
    // _geom): contain starts fully-visible, cover starts frame-filling.
    _reframes() {
      return this.hasAttribute('data-filled');
    }

    // The single release discipline for the replacement-in-flight mask
    // (data-swapping). The mask comes off only when BOTH hold:
    //  - no encode is pending (_swapGen) — mid-encode the stored value
    //    still resolves to the old image, so any reveal paints it;
    //  - the frame img has settled on its current src — an unsettled src
    //    means some replacement is still in flight (e.g. a remote pick),
    //    whoever started it, and revealing would paint the previous
    //    frame. The load/error listeners pass settled=true (the event IS
    //    the settlement signal, per spec complete is true by then);
    //    other callers rely on the complete flag (covers loaded AND
    //    failed).
    // Every release path funnels through here EXCEPT _render's empty
    // branch (the img is being cleared — nothing will ever settle).
    _releaseMask(settled) {
      if (!this._swapGen && !this._loadPending && (settled || this._img.complete)) {
        this.removeAttribute('data-swapping');
      }
    }

    // Baseline geometry, shared by clamp/apply/resize. `base` is the scale at
    // view-scale s=1: cover = fill the frame (overflow on the looser axis),
    // contain = fit fully inside (letterboxed). Zooming a contain image past
    // s where it overflows naturally becomes a crop. Null until the img has
    // loaded (naturalWidth is 0 before that) or when the slot has no layout
    // box — ResizeObserver fires with a 0×0 rect under display:none, and
    // clamping against a degenerate 1×1 frame would silently pull the stored
    // pan toward zero.
    _geom() {
      const iw = this._img.naturalWidth,
        ih = this._img.naturalHeight;
      const fw = this.clientWidth,
        fh = this.clientHeight;
      if (!iw || !ih || !fw || !fh) return null;
      const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
      const base = contain ? Math.min(fw / iw, fh / ih) : Math.max(fw / iw, fh / ih);
      return {
        iw,
        ih,
        fw,
        fh,
        base
      };
    }
    _clampView() {
      // Pan range on each axis is half the overflow past the frame edge.
      const g = this._geom();
      if (!g) return;
      const mx = Math.max(0, (g.iw * g.base * this._view.s / g.fw - 1) * 50);
      const my = Math.max(0, (g.ih * g.base * this._view.s / g.fh - 1) * 50);
      this._view.x = Math.max(-mx, Math.min(mx, this._view.x));
      this._view.y = Math.max(-my, Math.min(my, this._view.y));
    }
    _applyView() {
      const g = this._geom();
      // Top-layer controls: pin to the frame's top-right in viewport px
      // (the same 8px inset as the in-frame layout; unscaled — top-layer UI
      // reads as chrome, not page content). BEFORE the geometry branch:
      // placement needs only the frame rect, and a not-yet-loaded or broken
      // src must not leave the promoted strip floating unpositioned. Gated
      // on the popover actually being open: without the Popover API,
      // showPopover() threw (swallowed in _enterReframe), .ctl stays in
      // its in-frame absolute layout, and viewport-px coordinates would
      // shove it off-frame — and matches(':popover-open') itself throws
      // there (unknown pseudo-class), hence the try/catch.
      if (this.hasAttribute('data-reframe')) {
        let onTop = false;
        try {
          onTop = this._ctl.matches(':popover-open');
        } catch {}
        if (onTop) {
          const r = this.getBoundingClientRect();
          this._ctl.style.left = r.right - 8 + 'px';
          this._ctl.style.top = r.top + 8 + 'px';
        }
      }
      if (!g) {
        // Dimensions not known yet (before img load) — centered fit so there
        // is no flash of an unpositioned image before the geometry lands.
        const contain = (this.getAttribute('fit') || 'cover').toLowerCase() === 'contain';
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = contain ? 'contain' : 'cover';
        return;
      }
      // Baseline (cover-fill or contain-fit) × view scale. Width/height and
      // left/top are all frame-% — depends only on the frame aspect ratio, so
      // a responsive resize keeps the same crop. The spill layer mirrors the
      // same box so its corners = image corners.
      const k = g.base * this._view.s;
      const w = g.iw * k / g.fw * 100 + '%';
      const h = g.ih * k / g.fh * 100 + '%';
      const l = 50 + this._view.x + '%';
      const t = 50 + this._view.y + '%';
      this._img.style.width = w;
      this._img.style.height = h;
      this._img.style.left = l;
      this._img.style.top = t;
      this._img.style.objectFit = '';
      if (this.hasAttribute('data-reframe')) {
        // Top-layer spill: position in viewport px over the frame. The top
        // layer escapes ancestor transforms entirely, so EVERY term must be
        // in viewport units: getBoundingClientRect gives the frame's scaled
        // origin AND size, and the rect/layout ratio rescales the ghost —
        // sizing from layout px alone renders it 1/scale too large under a
        // scaled deck slide. Inner ghost + handles stay box-relative.
        const r = this.getBoundingClientRect();
        const sx = g.fw ? r.width / g.fw : 1;
        const sy = g.fh ? r.height / g.fh : 1;
        this._spill.style.width = g.iw * k * sx + 'px';
        this._spill.style.height = g.ih * k * sy + 'px';
        this._spill.style.left = r.left + (50 + this._view.x) / 100 * r.width + 'px';
        this._spill.style.top = r.top + (50 + this._view.y) / 100 * r.height + 'px';
      }
    }
    _commitView() {
      const v = {
        s: this._view.s,
        x: this._view.x,
        y: this._view.y
      };
      if (this._userUrl) v.u = this._userUrl;
      // Framing-only (no u) persists too so an author-src slot remembers its
      // crop; clearing the sidecar still falls through to src=.
      if (this.id) setSlot(this.id, v);else {
        this._local = v;
      }
    }
    _render() {
      // Shape / mask. Presets use border-radius so the dashed ring can
      // follow the rounded outline; clip-path is only applied for an
      // explicit `mask` (the ring is hidden there since a rectangle
      // dashed border chopped by an arbitrary polygon looks broken).
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';else if (shape === 'pill') radius = '9999px';else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._ring.style.borderRadius = mask ? '' : radius;
      this._ring.style.display = mask ? 'none' : '';

      // Controls and reframe entry gate on this so share links stay read-only.
      const editable = !!(window.omelette && window.omelette.writeFile);
      this.toggleAttribute('data-editable', editable);
      this._sub.style.display = editable ? '' : 'none';

      // Content. The sidecar is also writable by the agent's write_file
      // tool, so its value isn't guaranteed canvas-originated — only accept
      // data:image/ URLs from it. The `src` attribute is author-controlled
      // (Claude wrote it into the HTML) so it passes through unchanged.
      let stored = this.id ? getSlot(this.id) : this._local;
      if (stored && stored.u && !/^data:image\//i.test(stored.u)) stored = null;
      const srcAttr = this.getAttribute('src') || '';
      this._userUrl = stored && stored.u || null;
      const url = this._userUrl || srcAttr;
      // Don't clobber an in-flight reframe with a store-triggered re-render.
      if (!this.hasAttribute('data-reframe')) {
        this._view = {
          s: stored && Number.isFinite(stored.s) ? clampS(stored.s) : 1,
          x: stored && Number.isFinite(stored.x) ? stored.x : 0,
          y: stored && Number.isFinite(stored.y) ? stored.y : 0
        };
      }
      this._cap.textContent = this.getAttribute('placeholder') || 'Drop an image';
      // Toggle via style.display — the [hidden] attribute alone loses to
      // the display:flex / display:block rules in the stylesheet above.
      // An Unsplash src with no credit attribute must NOT render — showing
      // the photo uncredited is the Unsplash-terms violation itself. The
      // error tile replaces the photo until the credit is written. A
      // user-dropped image is the user's own content and always renders.
      // Trimmed: credit is agent/user-editable content, and a whitespace-
      // only value must count as missing — otherwise it would suppress the
      // error tile AND render an empty credit box (no text, no links),
      // exactly the unattributed state this gate exists to prevent.
      const credit = (this.getAttribute('credit') || '').trim();
      const attrError = !!(!credit && !this._userUrl && srcAttr && isUnsplashHost(srcAttr));
      this.toggleAttribute('data-attribution-error', attrError);
      if (url && !attrError) {
        const prev = this._img.getAttribute('src');
        if (prev !== url) {
          // Replacing an already-shown image: mark the swap BEFORE setting
          // src so the stale frame is never revealed (see the data-swapping
          // stylesheet rules). First fill (prev empty) keeps the existing
          // placeholder-until-load behavior — no spinner. _hidShowing
          // covers the pick path's transient attribution-error wipe: prev
          // is gone, but an image WAS showing, so this is a replacement.
          if (prev || this._hidShowing) this.setAttribute('data-swapping', '');
          // Mark the swap BEFORE assigning src: complete keeps reporting
          // the old settled request until the browser's
          // update-the-image-data microtask runs, so same-task re-renders
          // (the pick path's credit/credit-href setAttributes) need this
          // flag, not complete, to know a load is in flight.
          this._loadPending = true;
          this._img.src = url;
          this._ghost.src = url;
        } else {
          // Same-src re-render — release if settled, so an ingest-set
          // spinner can't stick after a byte-identical re-upload (same
          // data URL, no further load event ever fires).
          this._releaseMask();
        }
        this._hidShowing = false;
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this.setAttribute('data-filled', '');
        this._clampView();
        this._applyView();
      } else {
        this.removeAttribute('data-swapping');
        // The src is being removed — no load/error will ever fire for it.
        this._loadPending = false;
        // A transient attribution-error wipe of a showing image happens on
        // the pick path: the host sets src one setAttribute before credit,
        // so render N hides the old image (attrError) and render N+1
        // restores a URL. Remember the wipe so that restore renders as a
        // replacement (spinner), not a first fill (blank frame).
        this._hidShowing = attrError && !!this._img.getAttribute('src');
        this._img.style.display = 'none';
        this._img.removeAttribute('src');
        this._ghost.removeAttribute('src');
        // The error tile owns the blocked-photo state; .empty stays for
        // the genuinely-empty slot.
        this._empty.style.display = attrError ? 'none' : 'flex';
        this.removeAttribute('data-filled');
      }

      // Credit belongs to the author src, so a user drop hides it.
      // textContent + the http(s)-only funnel keep external strings inert.
      const showCredit = !!(url && credit && !this._userUrl && !attrError);
      this._credit.textContent = '';
      if (showCredit) {
        // Validate once (resolved against the document, http(s) only),
        // then append the terms-required utm referral params to links
        // that point back at unsplash.com.
        let href = '';
        const rawHref = this.getAttribute('credit-href') || '';
        if (rawHref) {
          try {
            const u = new URL(rawHref, document.baseURI);
            if (u.protocol === 'http:' || u.protocol === 'https:') {
              href = withReferral(u.href);
            }
          } catch {}
        }
        const mkLink = (text, linkHref) => {
          const a = document.createElement('a');
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
          a.setAttribute('href', linkHref);
          a.textContent = text;
          return a;
        };
        // Unsplash's prescribed credit is TWO links — the photographer's
        // name to their profile (credit-href) and 'Unsplash' to the
        // homepage. Render that split whenever the text has the canonical
        // shape; other text keeps the legacy single-link rendering.
        const m = /^Photo by (.+) on Unsplash$/.exec(credit);
        if (m) {
          this._credit.appendChild(document.createTextNode('Photo by '));
          this._credit.appendChild(href ? mkLink(m[1], href) : document.createTextNode(m[1]));
          this._credit.appendChild(document.createTextNode(' on '));
          this._credit.appendChild(mkLink('Unsplash', UNSPLASH_HOMEPAGE_HREF));
        } else if (href) {
          this._credit.appendChild(mkLink(credit, href));
        } else {
          this._credit.textContent = credit;
        }
      }
      this.toggleAttribute('data-credit', showCredit);
    }
  }
  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "foundations/image-slot.js", error: String((e && e.message) || e) }); }

// foundations/prim-map.js
try { (() => {
window.__LT_PRIM = {
  "light": {
    "--logo": "--color-primary-500",
    "--background-disable": "--color-tertiary-200",
    "--background-error": "--color-error-50",
    "--background-success": "--color-success-100",
    "--background-warning": "--color-warning-50",
    "--background-info": "--color-info-50",
    "--background-overlay-white": "literal rgba(255, 255, 255, 0.85)",
    "--background-scrim": "literal rgba(21, 20, 17, 0.5)",
    "--background-page-base": "--color-secondary-50",
    "--background-base-enable": "--color-tertiary-50",
    "--background-base-hover": "--color-secondary-300",
    "--background-invert-enable": "--color-tertiary-900",
    "--background-invert-hover": "--color-tertiary-700",
    "--background-primary-enable": "--color-primary-500",
    "--background-primary-hover": "--color-primary-600",
    "--background-secondary-enable": "--color-secondary-200",
    "--background-secondary-hover": "--color-secondary-300",
    "--background-tertiary-enable": "--color-tertiary-800",
    "--background-tertiary-hover": "--color-tertiary-700",
    "--background-static-dark": "--color-tertiary-800",
    "--background-static-dark-raised": "--color-tertiary-900",
    "--background-offer-enable": "--color-offer-500",
    "--background-offer-enable-100": "--color-offer-100",
    "--background-offer-hover": "--color-offer-600",
    "--background-premium-enable": "--color-premium-500",
    "--background-premium-enable-100": "--color-premium-100",
    "--background-chart-yes": "--color-success-600",
    "--background-chart-no": "--color-primary-500",
    "--background-chart-neutral": "--color-tertiary-100",
    "--border-error": "--color-error-600",
    "--border-success": "--color-success-600",
    "--border-warning": "--color-warning-600",
    "--border-info": "--color-info-600",
    "--border-disable": "--color-tertiary-400",
    "--border-base-enable": "--color-tertiary-900",
    "--border-base-hover": "--color-primary-600",
    "--border-invert-enable": "--color-secondary-50",
    "--border-primary-enable": "--color-primary-500",
    "--border-primary-hover": "--color-primary-600",
    "--border-secondary-enable": "--color-secondary-200",
    "--border-secondary-hover": "--color-primary-600",
    "--border-tertiary-enable": "--color-tertiary-600",
    "--border-tertiary-hover": "--color-primary-600",
    "--border-offer-enable": "--color-offer-700",
    "--border-offer-hover": "--color-offer-800",
    "--border-partnership-enable": "--color-partnership-600",
    "--border-premium-enable": "--color-premium-700",
    "--border-premium-hover": "--color-premium-800",
    "--content-error": "--color-error-600",
    "--content-success": "--color-success-600",
    "--content-warning": "--color-warning-700",
    "--content-info": "--color-info-600",
    "--content-disable": "--color-tertiary-500",
    "--content-base-enable": "--color-tertiary-900",
    "--content-base-hover": "--color-primary-600",
    "--content-active": "--color-primary-600",
    "--content-invert-enable": "--color-tertiary-50",
    "--content-invert-hover": "--color-primary-300",
    "--content-static-light": "--color-tertiary-50",
    "--content-primary-enable": "--color-primary-500",
    "--content-primary-hover": "--color-primary-600",
    "--content-secondary-enable": "--color-secondary-600",
    "--content-secondary-hover": "--color-primary-600",
    "--content-tertiary-enable": "--color-tertiary-600",
    "--content-tertiary-hover": "--color-primary-600",
    "--content-offer-enable": "--color-offer-700",
    "--content-offer-hover": "--color-offer-800",
    "--content-partnership-enable": "--color-partnership-600",
    "--content-premium-enable": "--color-premium-700",
    "--content-premium-hover": "--color-premium-800",
    "--switch-background-success": "--color-success-600"
  },
  "dark": {
    "--logo": "--color-tertiary-50",
    "--background-disable": "--color-tertiary-700",
    "--background-error": "--color-error-900",
    "--background-success": "--color-success-900",
    "--background-warning": "--color-warning-900",
    "--background-info": "--color-info-900",
    "--background-overlay-white": "literal rgba(21, 20, 17, 0.85)",
    "--background-scrim": "literal rgba(21, 20, 17, 0.5)",
    "--background-page-base": "--color-secondary-900",
    "--background-base-enable": "--color-tertiary-800",
    "--background-base-hover": "--color-tertiary-600",
    "--background-invert-enable": "--color-tertiary-50",
    "--background-invert-hover": "--color-tertiary-200",
    "--background-primary-enable": "--color-primary-200",
    "--background-primary-hover": "--color-primary-300",
    "--background-secondary-enable": "--color-tertiary-600",
    "--background-secondary-hover": "--color-tertiary-700",
    "--background-tertiary-enable": "--color-tertiary-800",
    "--background-tertiary-hover": "--color-tertiary-700",
    "--background-static-dark": "--color-tertiary-800",
    "--background-static-dark-raised": "--color-tertiary-900",
    "--background-offer-enable": "--color-offer-500",
    "--background-offer-enable-100": "--color-offer-100",
    "--background-offer-hover": "--color-offer-600",
    "--background-premium-enable": "--color-premium-600",
    "--background-premium-enable-100": "--color-premium-100",
    "--background-chart-yes": "--color-success-300",
    "--background-chart-no": "--color-primary-200",
    "--background-chart-neutral": "--color-tertiary-600",
    "--border-error": "--color-error-200",
    "--border-success": "--color-success-50",
    "--border-warning": "--color-warning-50",
    "--border-info": "--color-info-200",
    "--border-disable": "--color-tertiary-400",
    "--border-base-enable": "--color-tertiary-50",
    "--border-base-hover": "--color-primary-300",
    "--border-invert-enable": "--color-secondary-900",
    "--border-primary-enable": "--color-primary-200",
    "--border-primary-hover": "--color-primary-300",
    "--border-secondary-enable": "--color-secondary-300",
    "--border-secondary-hover": "--color-primary-300",
    "--border-tertiary-enable": "--color-tertiary-200",
    "--border-tertiary-hover": "--color-primary-300",
    "--border-offer-enable": "--color-offer-500",
    "--border-offer-hover": "--color-offer-600",
    "--border-partnership-enable": "--color-partnership-300",
    "--border-premium-enable": "--color-premium-500",
    "--border-premium-hover": "--color-premium-600",
    "--content-error": "--color-error-300",
    "--content-success": "--color-success-300",
    "--content-warning": "--color-warning-300",
    "--content-info": "--color-info-200",
    "--content-disable": "--color-tertiary-400",
    "--content-base-enable": "--color-tertiary-50",
    "--content-base-hover": "--color-primary-300",
    "--content-active": "—",
    "--content-invert-enable": "--color-tertiary-900",
    "--content-invert-hover": "--color-primary-300",
    "--content-static-light": "--color-tertiary-50",
    "--content-primary-enable": "--color-primary-200",
    "--content-primary-hover": "--color-primary-300",
    "--content-secondary-enable": "--color-secondary-300",
    "--content-secondary-hover": "--color-primary-300",
    "--content-tertiary-enable": "--color-tertiary-200",
    "--content-tertiary-hover": "--color-primary-300",
    "--content-offer-enable": "--color-offer-500",
    "--content-offer-hover": "--color-offer-600",
    "--content-partnership-enable": "--color-partnership-300",
    "--content-premium-enable": "--color-premium-500",
    "--content-premium-hover": "--color-premium-600",
    "--switch-background-success": "--color-success-50"
  }
};
(function () {
  function ann() {
    document.querySelectorAll('.col').forEach(function (col) {
      var m = window.__LT_PRIM[col.classList.contains('dark') ? 'dark' : 'light'];
      col.querySelectorAll('.meta').forEach(function (meta) {
        if (meta.querySelector('.prim')) return;
        var v = meta.querySelector('.var');
        if (!v) return;
        var p = m[v.textContent.trim()];
        if (!p) return;
        var d = document.createElement('div');
        d.className = 'prim';
        d.textContent = p;
        meta.appendChild(d);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ann);else ann();
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "foundations/prim-map.js", error: String((e && e.message) || e) }); }

if (__ds_scope.__ds_default_components_icons_kit_icon_data_1atifze$151cebd === undefined) __ds_scope.__ds_default_components_icons_kit_icon_data_1atifze$151cebd = __ds_scope.__ds_default_components_icons_kit_icon_data_1atifze;
if (__ds_scope.__ds_default_components_icons_kit_raster_icons_19jdrjo$1o6gmjl === undefined) __ds_scope.__ds_default_components_icons_kit_raster_icons_19jdrjo$1o6gmjl = __ds_scope.__ds_default_components_icons_kit_raster_icons_19jdrjo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.BottomNavArticleIOS = __ds_scope.BottomNavArticleIOS;

__ds_ns.PaywallApp = __ds_scope.PaywallApp;

__ds_ns.AccountMenu = __ds_scope.AccountMenu;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.AuthorName = __ds_scope.AuthorName;

__ds_ns.Authors = __ds_scope.Authors;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.BadgeOffer = __ds_scope.BadgeOffer;

__ds_ns.BadgePayment = __ds_scope.BadgePayment;

__ds_ns.BadgeStatus = __ds_scope.BadgeStatus;

__ds_ns.CardActions = __ds_scope.CardActions;

__ds_ns.PodcastCard = __ds_scope.PodcastCard;

// components/data-display-kit/VideoCard.jsx (16:9 video box)
try { (() => {
const STILL = "https://picsum.photos/seed/glacier/640/360";
const SANS = "var(--font-sans)";
const PILL = { display: "flex", alignItems: "center", gap: 2, height: 24, padding: "0 8px 0 4px", borderRadius: "var(--radius-full)", background: "var(--background-scrim)", color: "var(--content-static-light)", fontFamily: SANS, fontSize: "var(--text-xs-font-size)", fontWeight: 600 };
const AUTOPLAY_DELAY = 1e3;
const PANEL = { background: "color-mix(in srgb, var(--background-static-dark-raised) 70%, transparent)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" };
function useAfter(flag, ms) {
  const [v, setV] = React.useState(false);
  React.useEffect(() => {
    if (!flag) {
      setV(false);
      return;
    }
    const id = setTimeout(() => setV(true), ms);
    return () => clearTimeout(id);
  }, [flag, ms]);
  return v;
}
function useClip(on, sound) {
  const ref = React.useRef(null);
  const [p, setP] = React.useState(0);
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = !sound;
    if (!sound) v.setAttribute("muted", "");
    else v.removeAttribute("muted");
    if (!on) {
      if (v.pause) v.pause();
      return;
    }
    const go = () => {
      if (v.paused) {
        const r = v.play && v.play();
        if (r && r.catch) r.catch(() => {
        });
      }
    };
    go();
    v.addEventListener("canplay", go);
    const id = setInterval(go, 1200);
    return () => {
      clearInterval(id);
      v.removeEventListener("canplay", go);
    };
  }, [on, sound]);
  const onTime = (e) => {
    const v = e.currentTarget;
    setT(v.currentTime);
    if (v.duration) setP(v.currentTime / v.duration);
  };
  return [ref, p, onTime, t];
}
const LIVE_KF = "@keyframes ltVcPulse{0%,100%{opacity:1}50%{opacity:.35}}";
function TypeTag({ type, label }) {
  if (type === "live") return /* @__PURE__ */ React.createElement("span", { style: { ...PILL, padding: "0 10px", gap: 6, background: "var(--background-primary-enable)", textTransform: "uppercase", letterSpacing: ".04em" } }, !label && /* @__PURE__ */ React.createElement("style", null, LIVE_KF), !label && /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: 8, height: 8, borderRadius: "var(--radius-full)", background: "var(--content-static-light)", animation: "ltVcPulse 1.6s ease-in-out infinite" } }), label || "En direct");
  if (type === "webinar") return /* @__PURE__ */ React.createElement("span", { style: { ...PILL, padding: "0 10px", background: "var(--background-base-enable)", color: "var(--content-base-enable)", textTransform: "uppercase", letterSpacing: ".04em" } }, "Webinaire");
  return null;
}
function WebinarFace({ title, meta, duration, still, wide }) {
  const text = /* @__PURE__ */ React.createElement("div", { style: { flex: wide ? "1 1 56%" : "1 1 auto", minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: "3cqmin", padding: wide ? "6cqh 5cqw 6cqh 6cqw" : "6cqw", borderLeft: "6px solid var(--border-info)" } }, /* @__PURE__ */ React.createElement("span", { style: { alignSelf: "flex-start", padding: "4px 8px", borderRadius: "var(--radius-sm)", background: "var(--background-info)", color: "var(--content-info)", fontFamily: SANS, fontSize: "var(--text-xs-font-size)", lineHeight: 1, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" } }, "Webinaire"), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontWeight: 700, fontSize: wide ? "clamp(15px, 9.5cqh, 44px)" : "clamp(14px, 7cqw, 36px)", lineHeight: 1.08, letterSpacing: "-.01em", color: "var(--content-base-enable)", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden", textWrap: "balance" } }, title), (meta || duration) && /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", fontWeight: 500, color: "var(--content-secondary-enable)" } }, [meta, duration].filter(Boolean).join(" \xB7 ")));
  const pic = /* @__PURE__ */ React.createElement("div", { style: { flex: wide ? "0 0 44%" : "0 0 46%", position: "relative", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("img", { src: still, alt: "", draggable: false, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }));
  return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, containerType: "size", display: "flex", flexDirection: wide ? "row" : "column", background: "var(--background-base-enable)" } }, wide ? /* @__PURE__ */ React.createElement(React.Fragment, null, text, pic) : /* @__PURE__ */ React.createElement(React.Fragment, null, pic, text));
}
function Subtitle({ subtitles, t, bottom }) {
  if (!subtitles) return null;
  const text = typeof subtitles === "string" ? subtitles : (subtitles.find((c) => t >= c.from && t < c.to) || {}).text;
  if (!text) return null;
  return /* @__PURE__ */ React.createElement("div", { "aria-live": "off", style: { position: "absolute", zIndex: 3, left: 12, right: 12, bottom, display: "flex", justifyContent: "center", pointerEvents: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { maxWidth: "100%", padding: "4px 8px", borderRadius: "var(--radius-sm)", background: "color-mix(in srgb, var(--background-static-dark-raised) 70%, transparent)", color: "var(--content-static-light)", fontFamily: SANS, fontSize: "var(--text-sm-font-size)", lineHeight: "var(--text-sm-line-height)", fontWeight: 500, textAlign: "center", textWrap: "balance" } }, text));
}
function AppCard({ title, duration, still, video, rubric, subtitles, type = "video", tag, format, autoPlay = true, playDelay = AUTOPLAY_DELAY, fill = false, titlePanel = type === "live", split = false, stack = false, tone = "var(--background-static-dark-raised)", hoverPlay = false, playWhenVisible = false, onClick, style }) {
  const [sound, setSound] = React.useState(false);
  const [hov, setHov] = React.useState(false);
  const box = React.useRef(null);
  const [vis, setVis] = React.useState(false);
  React.useEffect(() => {
    const el = box.current;
    if (!playWhenVisible || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([en]) => setVis(en.intersectionRatio >= 0.85), { threshold: [0, 0.5, 0.85, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [playWhenVisible]);
  const playing = useAfter(!!video && (hoverPlay ? hov : playWhenVisible ? vis && autoPlay : autoPlay), hoverPlay ? 0 : playDelay);
  const [ref, p, onTime, t] = useClip(playing, sound);
  const wideF = fill || (format ? format === "normal" : true);
  const sp = split && type === "webinar";
  const fade = sp ? {} : { opacity: playing ? 0 : 1, transition: "opacity .3s" };
  const st = stack && type !== "webinar";
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      ref: box,
      role: "link",
      tabIndex: 0,
      "aria-label": "Regarder la vid\xE9o : " + title,
      onClick,
      onMouseEnter: hoverPlay ? (e) => {
        if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHov(true);
      } : void 0,
      onMouseLeave: hoverPlay ? () => setHov(false) : void 0,
      onFocus: hoverPlay ? () => setHov(true) : void 0,
      onBlur: hoverPlay ? () => setHov(false) : void 0,
      style: { width: "100%", height: fill ? "100%" : void 0, cursor: "pointer", ...st ? { position: "relative", display: "flex", flexDirection: "column", borderRadius: "var(--radius-sm)", overflow: "hidden", background: "var(--background-static-dark-raised)" } : {}, ...style }
    },
    /* @__PURE__ */ React.createElement("div", { style: st ? { position: "absolute", inset: 0, overflow: "hidden", background: "var(--background-static-dark-raised)" } : { position: "relative", width: "100%", aspectRatio: fill ? void 0 : (format ? format === "normal" : type !== "video") ? "16/9" : "4/5", height: fill ? "100%" : void 0, overflow: "hidden", borderRadius: "var(--radius-sm)", background: "var(--background-static-dark-raised)" } }, st ? /* @__PURE__ */ React.createElement("img", { src: still, alt: "", draggable: false, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" } }) : /* @__PURE__ */ React.createElement("img", { src: still, alt: "", draggable: false, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: type === "video" ? "50% 100%" : "50% 50%" } }), " ", video && !sp && /* @__PURE__ */ React.createElement("video", { ref, src: video, poster: st ? void 0 : still, muted: true, loop: true, playsInline: true, preload: "auto", onTimeUpdate: onTime, style: { position: "absolute", inset: 0, zIndex: st ? 2 : void 0, width: "100%", height: "100%", objectFit: "cover", background: st ? "var(--background-static-dark)" : void 0, pointerEvents: "none", opacity: playing ? 1 : 0, transition: "opacity .3s" } }), " ", type === "webinar" && /* @__PURE__ */ React.createElement("div", { style: fade }, /* @__PURE__ */ React.createElement(WebinarFace, { title, meta: rubric, duration, still, wide: wideF })), video && sp && /* @__PURE__ */ React.createElement("video", { ref, src: video, poster: still, muted: true, loop: true, playsInline: true, preload: "auto", onTimeUpdate: onTime, style: { position: "absolute", top: 0, right: 0, width: wideF ? "44%" : "100%", height: wideF ? "100%" : "46%", objectFit: "cover", pointerEvents: "none", opacity: playing ? 1 : 0, transition: "opacity .3s" } }), video && sp && /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { position: "absolute", top: 0, right: 0, width: wideF ? "44%" : "100%", height: wideF ? "100%" : "46%", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", opacity: playing ? 0 : 1, transition: "opacity .3s" } }, /* @__PURE__ */ React.createElement("span", { style: PILL }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Play", size: 16 }), duration)), " ", type !== "webinar" && /* @__PURE__ */ React.createElement("div", { style: { ...fade, position: "absolute", zIndex: 3, left: 10, top: 10, display: "flex", gap: 6 } }, type === "live" && !tag ? /* @__PURE__ */ React.createElement(TypeTag, { type: "live" }) : /* @__PURE__ */ React.createElement("span", { style: PILL }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Play", size: 16 }), duration), type === "live" && tag && /* @__PURE__ */ React.createElement(TypeTag, { type: "live", label: tag })), video && /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": sound ? "Couper le son" : "Activer le son", onClick: (e) => {
      e.stopPropagation();
      setSound(!sound);
    }, style: { position: "absolute", zIndex: 3, right: 6, top: 6, width: 44, height: 44, padding: 0, border: 0, background: "transparent", color: "var(--content-static-light)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("span", { style: { width: 32, height: 32, borderRadius: "var(--radius-full)", background: "var(--background-scrim)", display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: sound ? "Volume" : "Mute", size: 18 }))), type !== "webinar" && titlePanel && !st && /* @__PURE__ */ React.createElement("div", { style: { ...PANEL, ...fade, position: "absolute", left: 0, right: 0, bottom: 0, padding: "12px 14px 16px", display: "flex", flexDirection: "column", gap: "var(--spacing-2)", color: "var(--content-static-light)", pointerEvents: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase" } }, type === "live" ? "Live" : type === "webinar" ? "Webinaire" : "Vid\xE9o", rubric ? " \xB7 " + rubric : ""), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-serif)", fontSize: "var(--text-lg-font-size)", lineHeight: "var(--text-lg-line-height)", fontWeight: 500, textWrap: "pretty" } }, title)), playing && !sp && /* @__PURE__ */ React.createElement(Subtitle, { subtitles, t, bottom: 14 }), video && !sp && /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", style: { position: "absolute", zIndex: 3, left: 0, right: 0, bottom: 0, height: 3, background: "color-mix(in srgb, var(--content-static-light) 30%, transparent)" } }, /* @__PURE__ */ React.createElement("div", { style: { height: "100%", width: (p * 100).toFixed(1) + "%", background: "var(--content-static-light)", transition: "width .4s linear" } }))),
    st && /* @__PURE__ */ React.createElement("div", { style: { flex: "none", marginTop: "auto", position: "relative", zIndex: 1, background: `linear-gradient(to top, ${tone} 0%, ${tone} 55%, color-mix(in srgb, ${tone} 0%, transparent) 100%)`, padding: "56px var(--spacing-4) var(--spacing-4)", display: "flex", flexDirection: "column", gap: "var(--spacing-1)", color: "var(--content-static-light)" } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SANS, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--color-premium-300)" } }, type === "live" ? "Live" : "Vid\xE9o", rubric ? " \xB7 " + rubric : ""), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-serif)", fontSize: "var(--text-md-font-size)", lineHeight: 1.25, fontWeight: 500, textWrap: "pretty" } }, title))
  );
}
function DesktopTile({ title, duration, still, video, meta, badge, subtitles, type = "video", tag, format, autoPlay = false, onClick, style }) {
  const [hover, setHover] = React.useState(false);
  const auto = useAfter(!!video && autoPlay, AUTOPLAY_DELAY);
  const live = !!video && (hover || auto);
  const [ref, , onTime, t] = useClip(live, false);
  const wide = format ? format === "normal" : type !== "video";
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      "aria-label": "Regarder : " + title,
      onClick,
      onMouseEnter: (e) => {
        if (!e.currentTarget.closest('[data-lt-input="touch"]')) setHover(true);
      },
      onMouseLeave: () => setHover(false),
      onFocus: () => setHover(true),
      onBlur: () => setHover(false),
      style: { position: "relative", display: "block", width: "100%", aspectRatio: wide ? "16/9" : "9/16", padding: 0, border: 0, borderRadius: "var(--lt-radius-md)", overflow: "hidden", background: "var(--background-static-dark-raised)", cursor: "pointer", textAlign: "left", transform: hover ? "translateY(-4px)" : "none", transition: "transform .2s ease", ...style }
    },
    /* @__PURE__ */ React.createElement("img", { src: still, alt: "", draggable: false, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }),
    video && /* @__PURE__ */ React.createElement("video", { ref, src: video, muted: true, loop: true, playsInline: true, preload: "none", onTimeUpdate: onTime, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: live ? 1 : 0, transition: "opacity .2s", pointerEvents: "none" } }),
    type === "webinar" && /* @__PURE__ */ React.createElement("span", { style: { opacity: live ? 0 : 1, transition: "opacity .2s" } }, /* @__PURE__ */ React.createElement(WebinarFace, { title, meta, duration, still, wide })),
    type !== "webinar" && /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: 8, top: 8, display: "flex", gap: 6, opacity: live ? 0 : 1, transition: "opacity .2s" } }, type === "live" && !tag ? /* @__PURE__ */ React.createElement(TypeTag, { type: "live" }) : /* @__PURE__ */ React.createElement("span", { style: { ...PILL, fontWeight: 500 } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: "Play", size: 16 }), duration), type === "live" && tag && /* @__PURE__ */ React.createElement(TypeTag, { type: "live", label: tag })),
    badge && /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", right: 8, top: 8, height: 24, padding: "0 8px", borderRadius: "var(--radius-sm)", background: badge === "En direct" ? "var(--background-primary-enable)" : "var(--background-scrim)", color: "var(--content-static-light)", fontFamily: SANS, fontSize: "var(--text-xs-font-size)", fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", display: "flex", alignItems: "center" } }, badge),
    type !== "webinar" && /* @__PURE__ */ React.createElement("span", { style: { ...PANEL, position: "absolute", left: 0, right: 0, bottom: 0, padding: "10px 10px 12px", color: "var(--content-static-light)", fontFamily: SANS, fontSize: "var(--text-sm-font-size)", lineHeight: "var(--text-sm-line-height)", fontWeight: 600, display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden", opacity: live ? 0 : 1, transition: "opacity .2s" } }, title, meta && /* @__PURE__ */ React.createElement("span", { style: { display: "block", marginTop: 4, fontSize: "var(--text-xs-font-size)", lineHeight: "var(--text-xs-line-height)", fontWeight: 500, opacity: 0.8 } }, meta)),
    live && /* @__PURE__ */ React.createElement(Subtitle, { subtitles, t, bottom: 12 })
  );
}
function RailCard({ title, duration, still, style }) {
  const [saved, setSaved] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const stop = (e) => e.stopPropagation();
  return /* @__PURE__ */ React.createElement("div", { style: { width: "100%", overflow: "hidden", background: "var(--background-static-dark-raised)", boxShadow: "var(--shadow-base)", display: "flex", flexDirection: "column", ...style } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("img", { src: still, alt: "", draggable: false, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" } }), /* @__PURE__ */ React.createElement("button", { "aria-label": playing ? "Pause" : "Lire la vid\xE9o", "aria-pressed": playing, onPointerDown: stop, onClick: () => setPlaying((v) => !v), style: { position: "absolute", left: 12, bottom: 12, height: 40, padding: "0 14px 0 10px", gap: 6, borderRadius: "var(--radius-full)", border: 0, background: "var(--background-scrim)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", color: "var(--content-static-light)", cursor: "pointer", display: "flex", alignItems: "center", font: "500 14px/1 var(--font-sans)" } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: playing ? "Pause" : "Play", size: 20 }), /* @__PURE__ */ React.createElement("span", null, duration))), /* @__PURE__ */ React.createElement("div", { style: { padding: "16px 18px 14px", display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--text-heading-3-font-family)", fontWeight: "var(--font-weight-medium)", fontSize: "var(--text-heading-3-font-size)", lineHeight: "var(--text-heading-3-line-height)", color: "var(--content-static-light)", textWrap: "pretty" } }, title), /* @__PURE__ */ React.createElement("button", { "aria-label": "Enregistrer", "aria-pressed": saved, onPointerDown: stop, onClick: () => setSaved((v) => !v), style: { alignSelf: "flex-end", width: 44, height: 44, border: 0, background: "transparent", color: "var(--content-static-light)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginRight: -10 } }, /* @__PURE__ */ React.createElement(__ds_scope.Glyph, { name: saved ? "Saved" : "Save", size: 22 }))));
}
function VideoCard(_p = {}) {
  const p = { title: "\xABOn ne peut pas concevoir d'adaptation au changement climatique sans r\xE9duction des \xE9missions de gaz \xE0 effet de serre\xBB", duration: "3:26", still: STILL, ..._p };
  if (p.mode === "desktop") return /* @__PURE__ */ React.createElement(DesktopTile, { ...p });
  if (p.mode === "rail") return /* @__PURE__ */ React.createElement(RailCard, { ...p });
  return /* @__PURE__ */ React.createElement(AppCard, { ...p });
}
Object.assign(__ds_scope, { VideoCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display-kit/VideoCard.jsx", error: String((e && e.message) || e) }); }

__ds_ns.VideoCard = __ds_scope.VideoCard;

__ds_ns.Glyph = __ds_scope.Glyph;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.ArrowRight2 = __ds_scope.ArrowRight2;

__ds_ns.BlocLink = __ds_scope.BlocLink;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Close = __ds_scope.Close;

__ds_ns.DatePicker = __ds_scope.DatePicker;

__ds_ns.FileInput = __ds_scope.FileInput;

__ds_ns.Form = __ds_scope.Form;

__ds_ns.PictoAudio = __ds_scope.PictoAudio;

__ds_ns.Popover = __ds_scope.Popover;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.RangeSlider = __ds_scope.RangeSlider;

__ds_ns.SearchInput = __ds_scope.SearchInput;

__ds_ns.SelectInput = __ds_scope.SelectInput;

__ds_ns.Snackbar = __ds_scope.Snackbar;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.TagGroup = __ds_scope.TagGroup;

__ds_ns.TagSquare = __ds_scope.TagSquare;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.User = __ds_scope.User;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.Carousel = __ds_scope.Carousel;

__ds_ns.CarouselRecirculation = __ds_scope.CarouselRecirculation;

__ds_ns.Section = __ds_scope.Section;

__ds_ns.SliderOnboarding = __ds_scope.SliderOnboarding;

__ds_ns.Title = __ds_scope.Title;

__ds_ns.TABS_RUBRICS = __ds_scope.TABS_RUBRICS;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.PaywallWeb = __ds_scope.PaywallWeb;

__ds_ns.Registerwall = __ds_scope.Registerwall;

})();

// components/navigation-kit/nav-customizer.js
try {
// components/navigation-kit/nav-customizer.js
// Navigation customisation (Figma « Personnalisation des menus »): TabsBar, Sheet, InfoBox,
// SortableCheckList, BottomNavPreview and NavCustomizer. Plain React.createElement, design-system tokens only.
(() => {
const NS = window.LeTempsDesignSystem_96fa2c;
const h = React.createElement;
const { useState, useRef, useEffect, useCallback } = React;
const SANS = 'var(--font-sans)';
const CAPS = { fontFamily: SANS, fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '.02em', textTransform: 'uppercase', color: 'var(--content-tertiary-enable)' };

/** Rubric rail (Tabs) with an end fade and a settings button (sliders icon) on the right. */
function TabsBar({ items, selected, defaultSelected, onSelect, onSettings, settingsLabel = 'Personnaliser la navigation', divider = true, style, className }) {
  const wrap = useRef(null);
  const [fade, setFade] = useState({ l: false, r: true });
  useEffect(() => {
    const el = wrap.current && wrap.current.querySelector('[role=tablist]');
    if (!el) return;
    const on = () => setFade({ l: el.scrollLeft > 2, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
    on(); el.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [items]);
  const fadeStyle = (side) => ({ position: 'absolute', top: 0, bottom: 1, width: 40, pointerEvents: 'none', transition: 'opacity .2s',
    [side]: 0, opacity: fade[side === 'left' ? 'l' : 'r'] ? 1 : 0,
    background: `linear-gradient(to ${side === 'left' ? 'right' : 'left'}, var(--background-base-enable), transparent)` });
  return h('div', { ref: wrap, className, style: { position: 'relative', display: 'flex', alignItems: 'stretch', background: 'var(--background-base-enable)', borderBottom: divider ? '1px solid var(--border-secondary-enable)' : 'none', ...style } },
    h('div', { style: { position: 'relative', flex: 1, minWidth: 0 } },
      h(NS.Tabs, { items, selected, defaultSelected, onSelect, divider: false }),
      h('span', { 'aria-hidden': true, style: fadeStyle('left') }),
      h('span', { 'aria-hidden': true, style: fadeStyle('right') })),
    h('button', { type: 'button', 'aria-label': settingsLabel, title: settingsLabel, onClick: onSettings,
      style: { flex: 'none', width: 44, border: 0, background: 'var(--background-base-enable)', color: 'var(--content-base-enable)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 } },
      h(NS.Glyph, { name: 'Filters', size: 22 })));
}

/** Responsive overlay window: bottom sheet (mobile), centred window (tablet) or right side panel (desktop).
 *  layout: 'bottom' | 'center' | 'side' | 'auto' (auto picks from the container width). */
function Sheet({ open = true, title, onClose, footer, children, layout = 'auto', contained = false, labelledBy, style }) {
  const box = useRef(null);
  const [auto, setAuto] = useState('bottom');
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (layout !== 'auto') return;
    const el = box.current; if (!el) return;
    const pick = () => { const w = el.clientWidth; setAuto(w >= 1024 ? 'side' : w >= 640 ? 'center' : 'bottom'); };
    pick(); window.addEventListener('resize', pick); return () => window.removeEventListener('resize', pick);
  }, [layout]);
  useEffect(() => { if (open) { const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true))); return () => cancelAnimationFrame(r); } setShown(false); }, [open]);
  useEffect(() => { const k = e => { if (e.key === 'Escape' && onClose) onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  if (!open) return null;
  const L = layout === 'auto' ? auto : layout;
  const panel = {
    bottom: { left: 0, right: 0, bottom: 0, top: 24, borderRadius: 'var(--radius-2xl) var(--radius-2xl) 0 0', transform: shown ? 'none' : 'translateY(100%)' },
    center: { left: '50%', top: '50%', width: 'min(640px, calc(100% - 48px))', height: 'min(860px, calc(100% - 96px))', borderRadius: 'var(--radius-2xl)', transform: shown ? 'translate(-50%,-50%)' : 'translate(-50%,-46%)', opacity: shown ? 1 : 0 },
    side: { right: 0, top: 0, bottom: 0, width: 'min(440px, 100%)', borderRadius: 0, transform: shown ? 'none' : 'translateX(100%)' }
  }[L];
  const id = labelledBy || 'sheet-title';
  return h('div', { ref: box, style: { position: contained ? 'absolute' : 'fixed', inset: 0, zIndex: 40, ...style } },
    h('div', { onClick: onClose, style: { position: 'absolute', inset: 0, background: 'var(--background-scrim)', opacity: shown ? 1 : 0, transition: 'opacity .3s ease' } }),
    h('div', { role: 'dialog', 'aria-modal': true, 'aria-labelledby': id, style: { position: 'absolute', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--background-base-enable)', boxShadow: 'var(--shadow-xl)', transition: 'transform .38s cubic-bezier(.32,.72,0,1), opacity .25s ease', ...panel } },
      h('div', { style: { position: 'relative', flex: 'none', padding: '20px 56px 0 20px' } },
        h('h2', { id, style: { margin: 0, fontFamily: SANS, fontSize: 20, lineHeight: '26px', fontWeight: 600, color: 'var(--content-base-enable)' } }, title),
        h('button', { type: 'button', 'aria-label': 'Fermer', onClick: onClose, style: { position: 'absolute', top: 14, right: 12, width: 40, height: 40, border: 0, borderRadius: 'var(--radius-full)', background: 'transparent', color: 'var(--content-base-enable)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } }, h(NS.Glyph, { name: 'Close', size: 22 }))),
      h('div', { style: { flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', overscrollBehavior: 'contain' } }, children),
      footer && h('div', { style: { flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '12px 20px 20px', background: 'var(--background-base-enable)', borderTop: '1px solid var(--border-secondary-enable)' } }, footer)));
}

/** Framed note on the page background (e.g. items that are always available). */
function InfoBox({ text, children, style }) {
  return h('div', { style: { border: '1px solid var(--border-secondary-enable)', borderRadius: 'var(--radius-xl)', background: 'var(--background-page-base)', padding: '10px 16px 4px', ...style } },
    text && h('p', { style: { margin: 0, fontFamily: SANS, fontSize: 13, lineHeight: '18px', color: 'var(--content-base-enable)' } }, text),
    children);
}

/** Checklist whose rows can be reordered: long press (or press on the handle) then drag; ↑/↓ on the handle with the keyboard.
 *  items: [{ id, label, checked, disabled }]; onChange(nextItems). max: once that many are checked, the unchecked ones are disabled. */
function SortableCheckList({ items, onChange, max, handles = true, style }) {
  const listRef = useRef(null);
  const timer = useRef(null);
  const g = useRef(null);
  const justDragged = useRef(false);
  const [drag, setDrag] = useState(null); // { id, from, to, dy, h }
  const count = items.filter(i => i.checked).length;
  const full = max != null && count >= max;
  const set = (next) => onChange && onChange(next);
  const move = (from, to) => { if (to < 0 || to >= items.length || from === to) return; const n = items.slice(); const [x] = n.splice(from, 1); n.splice(to, 0, x); set(n); };
  const toggle = (id, v) => set(items.map(i => i.id === id ? { ...i, checked: v } : i));
  // the list's scroll box: while a row is held, only the row moves; held near the top or bottom edge, the box scrolls slowly
  const scrollBox = (n) => { for (; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n); if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 2) return n; } return null; };
  const raf = useRef(0);
  const follow = () => {
    const r = g.current; if (!r || !r.started) return;
    const sc = r.sc;
    if (sc && r.lastY != null) { const b = sc.getBoundingClientRect(); const edge = 64; let v = 0;
      if (r.lastY > b.bottom - edge) v = Math.min(1, (r.lastY - (b.bottom - edge)) / edge); else if (r.lastY < b.top + edge) v = -Math.min(1, ((b.top + edge) - r.lastY) / edge);
      if (v) { const before = sc.scrollTop; sc.scrollTop += v * 12; if (sc.scrollTop !== before) setDrag(d => d && ({ ...d, dy: r.lastY - r.y + (sc.scrollTop - r.sTop), to: Math.max(0, Math.min(items.length - 1, d.from + Math.round((r.lastY - r.y + (sc.scrollTop - r.sTop)) / d.h))) })); } }
    raf.current = requestAnimationFrame(follow);
  };
  const begin = (e, idx, row) => {
    const sc = scrollBox(row);
    g.current = { x: e.clientX, y: e.clientY, idx, row, pid: e.pointerId, started: false, sc, sTop: sc ? sc.scrollTop : 0, lastY: null };
    const start = () => {
      const r = g.current; if (!r) return; r.started = true; r.sTop = r.sc ? r.sc.scrollTop : 0;
      try { r.row.setPointerCapture(r.pid); } catch (_) {}
      if (listRef.current) listRef.current.setAttribute('data-sortdrag', ''); // tells page-level drag-to-scroll helpers to stand still
      setDrag({ id: items[idx].id, from: idx, to: idx, dy: 0, h: r.row.offsetHeight });
      cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(follow);
    };
    if (e.target.closest('[data-handle]')) start(); else timer.current = setTimeout(start, 380);
  };
  const onDown = (idx) => (e) => {
    if (e.button && e.button !== 0) return;
    if (e.target.closest('[role=checkbox]') && !e.target.closest('[data-handle]')) { /* long press on the label still drags */ }
    begin(e, idx, e.currentTarget);
  };
  const onMove = (e) => {
    const r = g.current; if (!r) return;
    if (!r.started) { if (Math.hypot(e.clientX - r.x, e.clientY - r.y) > 8) { clearTimeout(timer.current); g.current = null; } return; }
    e.preventDefault(); e.stopPropagation(); r.lastY = e.clientY;
    setDrag(d => { if (!d) return d; const dy = e.clientY - r.y + (r.sc ? r.sc.scrollTop - r.sTop : 0); const to = Math.max(0, Math.min(items.length - 1, d.from + Math.round(dy / d.h))); return { ...d, dy, to }; });
  };
  const onUp = () => {
    clearTimeout(timer.current); cancelAnimationFrame(raf.current);
    if (listRef.current) listRef.current.removeAttribute('data-sortdrag');
    const r = g.current; g.current = null;
    if (r && r.started) { justDragged.current = true; setTimeout(() => { justDragged.current = false; }, 0); }
    if (r && r.started && drag) { const { from, to } = drag; setDrag(null); move(from, to); }
  };
  useEffect(() => () => { clearTimeout(timer.current); cancelAnimationFrame(raf.current); }, []);
  useEffect(() => { // touch: once a row is held, the finger moves the row, not the page
    const el = listRef.current; if (!el) return;
    const tm = (e) => { if (g.current && g.current.started) e.preventDefault(); };
    el.addEventListener('touchmove', tm, { passive: false }); return () => el.removeEventListener('touchmove', tm);
  }, []);
  return h('div', { ref: listRef, role: 'list', style: { position: 'relative', userSelect: drag ? 'none' : undefined, ...style } },
    items.map((it, i) => {
      const dis = it.disabled || (full && !it.checked);
      let ty = 0, lifted = false;
      if (drag) {
        if (it.id === drag.id) { ty = drag.dy; lifted = true; }
        else if (drag.from < drag.to && i > drag.from && i <= drag.to) ty = -drag.h;
        else if (drag.from > drag.to && i < drag.from && i >= drag.to) ty = drag.h;
      }
      return h('div', { key: it.id, role: 'listitem', onPointerDown: dis ? undefined : onDown(i), onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp,
        onContextMenu: e => e.preventDefault(),
        onClickCapture: e => { if (justDragged.current) { e.preventDefault(); e.stopPropagation(); } },
        style: { position: 'relative', zIndex: lifted ? 2 : 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '0 4px 0 8px', minHeight: 48,
          background: 'var(--background-base-enable)', borderRadius: lifted ? 'var(--radius-lg)' : 0, boxShadow: lifted ? 'var(--shadow-lg)' : 'none',
          transform: `translateY(${ty}px)`, transition: lifted ? 'box-shadow .15s' : 'transform .18s ease', touchAction: drag ? 'none' : 'pan-y', cursor: lifted ? 'grabbing' : undefined } },
        h(NS.Checkbox, { label: it.label, selected: !!it.checked, disabled: dis, onChange: v => toggle(it.id, v), style: { flex: 1, minWidth: 0, fontFamily: SANS, fontSize: 16, color: 'var(--content-base-enable)' } }),
        handles && !dis && h('button', { type: 'button', 'data-handle': true, 'aria-label': `Déplacer ${it.label}`, title: 'Glisser pour déplacer · ↑ ↓ au clavier',
          onKeyDown: e => { if (e.key === 'ArrowUp') { e.preventDefault(); move(i, i - 1); } if (e.key === 'ArrowDown') { e.preventDefault(); move(i, i + 1); } },
          style: { flex: 'none', width: 40, height: 40, border: 0, background: 'transparent', color: 'var(--content-base-enable)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'grab', touchAction: 'none', padding: 0 } },
          h(NS.Glyph, { name: lifted ? 'DagAndDrop' : 'Menu', size: 24 })));
    }));
}

/** Read-only preview of the app's bottom bar. items: [{ icon, label, muted }]. */
function BottomNavPreview({ items, style }) {
  return h('div', { 'aria-label': 'Aperçu du menu du bas', style: { display: 'flex', border: '1px solid var(--border-secondary-enable)', borderRadius: 'var(--radius-xl)', background: 'var(--background-page-base)', padding: '10px 4px', ...style } },
    items.map((t, i) => h('div', { key: i, style: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: t.muted ? 'var(--content-disable)' : 'var(--content-base-enable)' } },
      h('span', { style: { position: 'relative', display: 'flex' } }, h(NS.Glyph, { name: t.icon, size: 22 }), t.badge ? h('span', { 'aria-label': t.badge + ' nouveautés', style: { position: 'absolute', top: -4, right: -10, minWidth: 18, height: 18, padding: '0 4px', boxSizing: 'border-box', borderRadius: 'var(--radius-full)', background: 'var(--lt-primary-action-container)', color: 'var(--lt-txt-on-primary-container)', fontFamily: SANS, fontSize: 12, fontWeight: 600, lineHeight: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } }, t.badge) : null),
      h('span', { style: { fontFamily: SANS, fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' } }, t.label))));
}

const NAV_FIXED = [{ id: 'alaune', label: 'À la une' }, { id: 'encontinu', label: 'En continu' }];
const NAV_RUBRICS = ['Iran', 'Vidéos', 'Suisse', 'Monde', 'Économie', 'Opinions', 'Culture', 'Société', 'Sciences', 'Sport', 'Cyber', 'Podcasts', 'E-Paper', 'Data'].map(l => ({ id: l.toLowerCase(), label: l, checked: true, ...(l === 'Vidéos' ? { badge: 3 } : {}) }));
const NAV_SHORTCUTS = [
  { id: 'contenus', label: 'Mes contenus', icon: 'Save', checked: true }, { id: 'epaper', label: 'E-Paper', icon: 'EPaper', checked: true },
  { id: 'audio', label: 'Audio', icon: 'Audio', checked: false }, { id: 'videos', label: 'Vidéos', icon: 'Video', checked: false, badge: 3 },
  { id: 'images', label: 'En images', icon: 'Image', checked: false }, { id: 'chappatte', label: 'Chappatte', icon: 'Chappatte', checked: false }];

/** « Personnaliser la navigation »: top rubrics menu and bottom menu shortcuts, in a Sheet. */
function NavCustomizer({ open = true, onClose, onSave, rubrics = NAV_RUBRICS, shortcuts = NAV_SHORTCUTS, defaultRubrics = NAV_RUBRICS, defaultShortcuts = NAV_SHORTCUTS,
  fixed = NAV_FIXED, maxShortcuts = 3, layout = 'auto', contained = false, defaultTab = 0, web = false }) {
  // web: the site has no bottom bar — only the top rubric menu is customised (no tabs, no shortcuts)
  const [tabState, setTab] = useState(defaultTab);
  const tab = web ? 0 : tabState;
  const [rub, setRub] = useState(rubrics);
  const [sc, setSc] = useState(shortcuts);
  useEffect(() => { if (open) { setRub(rubrics); setSc(shortcuts); } }, [open]);
  const n = sc.filter(s => s.checked).length;
  const linkBtn = (label, onClick) => h('button', { type: 'button', onClick, style: { border: 0, background: 'transparent', padding: '8px 4px', cursor: 'pointer', fontFamily: SANS, fontSize: 15, fontWeight: 600, color: 'var(--content-base-enable)', textDecoration: 'underline', textUnderlineOffset: 3 } }, label);
  const footer = h(React.Fragment, null,
    tab === 0 ? linkBtn('Tout décocher', () => setRub(rub.map(r => ({ ...r, checked: false })))) : linkBtn('Menus par défaut', () => { setRub(defaultRubrics); setSc(defaultShortcuts); }),
    h(NS.Button, { variant: 'primary', onClick: () => onSave && onSave({ rubrics: rub, shortcuts: sc }) }, 'Enregistrer'));
  const preview = [{ icon: 'Home', label: 'À la Une', muted: true }, ...sc.filter(s => s.checked).map(s => ({ icon: s.icon, label: s.label, badge: s.badge })), { icon: 'Search', label: 'Explorer', muted: true }];
  return h(Sheet, { open, onClose, layout, contained, title: 'Personnaliser la navigation', footer },
    h('div', { style: { padding: '8px 20px 0' } },
      h('p', { style: { margin: '0 0 8px', fontFamily: SANS, fontSize: 15, lineHeight: '21px', color: 'var(--content-base-enable)' } }, 'Choisissez les rubriques du menu. Pour modifier l’ordre d’affichage, appuyez longuement sur une rubrique, puis faites-la glisser.'),
      !web && h(NS.Tabs, { items: [{ label: 'Menu des rubriques en haut' }, { label: 'Menu du bas' }], selected: tab, onSelect: setTab })),
    tab === 0
      ? h('div', { style: { padding: '16px 16px 16px' } },
          h(InfoBox, { text: 'Pour ne rien manquer de l’actualité, À la Une et En continu sont toujours disponibles', style: { marginBottom: 8 } },
            fixed.map(f => h('div', { key: f.id, style: { padding: '0 4px' } }, h(NS.Checkbox, { label: f.label, selected: true, disabled: true, style: { fontFamily: SANS, fontSize: 16 } })))),
          h(SortableCheckList, { items: rub, onChange: setRub }))
      : h('div', { style: { padding: '16px 20px 16px' } },
          h('div', { style: { ...CAPS, marginBottom: 8 } }, 'Aperçu du menu'),
          h(BottomNavPreview, { items: preview }),
          h('div', { role: 'status', style: { ...CAPS, margin: '20px 0 4px' } }, `${n} raccourci${n > 1 ? 's' : ''} affiché${n > 1 ? 's' : ''} sur ${maxShortcuts}`),
          h(SortableCheckList, { items: sc, onChange: setSc, max: maxShortcuts, style: { margin: '0 -4px' } })));
}

Object.assign(NS, { TabsBar, Sheet, InfoBox, SortableCheckList, BottomNavPreview, NavCustomizer, NAV_RUBRICS, NAV_SHORTCUTS, NAV_FIXED });
})();

} catch (e) { var __n=window.LeTempsDesignSystem_96fa2c; __n && __n.__errors && __n.__errors.push({ path: "components/navigation-kit/nav-customizer.js", error: String((e && e.message) || e) }); }
