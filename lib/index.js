"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : String(i); }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var _require = require('../package.json'),
  name = _require.name,
  version = _require.version;
var makeRule = require('./utils/makeRule');

/**
 * @typedef {Object} Rule
 * @property {Object} meta - Metadata about the rule.
 * @property {Function} create - Function to create the rule.
 */

/**
 * @typedef {Object} Plugin
 * @property {Object} meta - Metadata about the plugin.
 * @property {string} meta.name - The name of the plugin.
 * @property {string} meta.version - The version of the plugin.
 * @property {string} meta.namespace - The namespace used in configurations.
 * @property {PluginConfigs} configs - The flat configurations provided by the plugin.
 * @property {PluginConfigs} flatConfigs - Deprecated alias for configs.
 * @property {Object<string, Rule>} rules - The rules provided by the plugin.
 */

/**
 * @typedef {Object} ParserOptions
 * @property {Object} ecmaFeatures - ECMAScript features configuration.
 * @property {boolean} ecmaFeatures.jsx - Whether JSX is enabled.
 */

/**
 * @typedef {Object} FlatConfig
 * @property {string} name - The name of the configuration.
 * @property {Object<string, Plugin>} plugins - The plugins used in the configuration.
 * @property {Object} languageOptions - The language options for the configuration.
 * @property {ParserOptions} languageOptions.parserOptions - Parser options for the configuration.
 * @property {Object<string, string | [string, Object]>} rules - Rules defined in the configuration.
 */

/**
 * @typedef {{ recommended: FlatConfig, strict: FlatConfig }} PluginConfigs
 */

var namespace = 'styled-components-a11y';
var configs = /** @type {PluginConfigs} */{};
var plugin = {
  meta: {
    name: name,
    version: version,
    namespace: namespace
  },
  configs: configs,
  /** @deprecated Use `configs` instead. */
  flatConfigs: configs,
  rules: {
    'alt-text': makeRule('alt-text'),
    'anchor-has-content': makeRule('anchor-has-content'),
    'anchor-is-valid': makeRule('anchor-is-valid'),
    'aria-activedescendant-has-tabindex': makeRule('aria-activedescendant-has-tabindex'),
    'aria-props': makeRule('aria-props'),
    'aria-proptypes': makeRule('aria-proptypes'),
    'aria-role': makeRule('aria-role'),
    'aria-unsupported-elements': makeRule('aria-unsupported-elements'),
    'autocomplete-valid': makeRule('autocomplete-valid'),
    'click-events-have-key-events': makeRule('click-events-have-key-events'),
    'control-has-associated-label': makeRule('control-has-associated-label'),
    'heading-has-content': makeRule('heading-has-content'),
    'html-has-lang': makeRule('html-has-lang'),
    'iframe-has-title': makeRule('iframe-has-title'),
    'img-redundant-alt': makeRule('img-redundant-alt'),
    'interactive-supports-focus': makeRule('interactive-supports-focus'),
    'label-has-associated-control': makeRule('label-has-associated-control'),
    lang: makeRule('lang'),
    'media-has-caption': makeRule('media-has-caption'),
    'mouse-events-have-key-events': makeRule('mouse-events-have-key-events'),
    'no-access-key': makeRule('no-access-key'),
    'no-autofocus': makeRule('no-autofocus'),
    'no-distracting-elements': makeRule('no-distracting-elements'),
    'no-interactive-element-to-noninteractive-role': makeRule('no-interactive-element-to-noninteractive-role'),
    'no-noninteractive-element-interactions': makeRule('no-noninteractive-element-interactions'),
    'no-noninteractive-element-to-interactive-role': makeRule('no-noninteractive-element-to-interactive-role'),
    'no-noninteractive-tabindex': makeRule('no-noninteractive-tabindex'),
    'no-redundant-roles': makeRule('no-redundant-roles'),
    'no-static-element-interactions': makeRule('no-static-element-interactions'),
    'role-has-required-aria-props': makeRule('role-has-required-aria-props'),
    'role-supports-aria-props': makeRule('role-supports-aria-props'),
    scope: makeRule('scope'),
    'tabindex-no-positive': makeRule('tabindex-no-positive')
  }
};
var flatConfigBase = {
  plugins: _defineProperty({}, namespace, plugin),
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true
      }
    }
  }
};
Object.assign(configs, {
  recommended: _objectSpread(_objectSpread({}, flatConfigBase), {}, {
    name: 'styled-components-a11y/recommended',
    rules: {
      'styled-components-a11y/alt-text': 'error',
      'styled-components-a11y/anchor-has-content': 'error',
      'styled-components-a11y/anchor-is-valid': 'error',
      'styled-components-a11y/aria-activedescendant-has-tabindex': 'error',
      'styled-components-a11y/aria-props': 'error',
      'styled-components-a11y/aria-proptypes': 'error',
      'styled-components-a11y/aria-role': 'error',
      'styled-components-a11y/aria-unsupported-elements': 'error',
      'styled-components-a11y/autocomplete-valid': 'error',
      'styled-components-a11y/click-events-have-key-events': 'error',
      'styled-components-a11y/control-has-associated-label': ['off', {
        ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video'],
        ignoreRoles: ['grid', 'listbox', 'menu', 'menubar', 'radiogroup', 'row', 'tablist', 'toolbar', 'tree', 'treegrid'],
        includeRoles: ['alert', 'dialog']
      }],
      'styled-components-a11y/heading-has-content': 'error',
      'styled-components-a11y/html-has-lang': 'error',
      'styled-components-a11y/iframe-has-title': 'error',
      'styled-components-a11y/img-redundant-alt': 'error',
      'styled-components-a11y/interactive-supports-focus': ['error', {
        tabbable: ['button', 'checkbox', 'link', 'searchbox', 'spinbutton', 'switch', 'textbox']
      }],
      'styled-components-a11y/label-has-associated-control': 'error',
      'styled-components-a11y/media-has-caption': 'error',
      'styled-components-a11y/mouse-events-have-key-events': 'error',
      // 'styled-components-a11y/no-access-key': 'error',
      'styled-components-a11y/no-autofocus': 'error',
      'styled-components-a11y/no-distracting-elements': 'error',
      'styled-components-a11y/no-interactive-element-to-noninteractive-role': ['error', {
        tr: ['none', 'presentation'],
        canvas: ['img']
      }],
      'styled-components-a11y/no-noninteractive-element-interactions': ['error', {
        handlers: ['onClick', 'onError', 'onLoad', 'onMouseDown', 'onMouseUp', 'onKeyPress', 'onKeyDown', 'onKeyUp'],
        alert: ['onKeyUp', 'onKeyDown', 'onKeyPress'],
        body: ['onError', 'onLoad'],
        dialog: ['onKeyUp', 'onKeyDown', 'onKeyPress'],
        iframe: ['onError', 'onLoad'],
        img: ['onError', 'onLoad']
      }],
      'styled-components-a11y/no-noninteractive-element-to-interactive-role': ['error', {
        ul: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
        ol: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
        li: ['menuitem', 'option', 'row', 'tab', 'treeitem'],
        table: ['grid'],
        td: ['gridcell'],
        fieldset: ['radiogroup', 'presentation']
      }],
      'styled-components-a11y/no-noninteractive-tabindex': ['error', {
        tags: [],
        roles: ['tabpanel'],
        allowExpressionValues: true
      }],
      'styled-components-a11y/no-redundant-roles': 'error',
      'styled-components-a11y/no-static-element-interactions': ['error', {
        allowExpressionValues: true,
        handlers: ['onClick', 'onMouseDown', 'onMouseUp', 'onKeyPress', 'onKeyDown', 'onKeyUp']
      }],
      'styled-components-a11y/role-has-required-aria-props': 'error',
      'styled-components-a11y/role-supports-aria-props': 'error',
      'styled-components-a11y/scope': 'error',
      'styled-components-a11y/tabindex-no-positive': 'error'
    }
  }),
  strict: _objectSpread(_objectSpread({}, flatConfigBase), {}, {
    name: 'styled-components-a11y/strict',
    rules: {
      'styled-components-a11y/alt-text': 'error',
      'styled-components-a11y/anchor-has-content': 'error',
      'styled-components-a11y/anchor-is-valid': 'error',
      'styled-components-a11y/aria-activedescendant-has-tabindex': 'error',
      'styled-components-a11y/aria-props': 'error',
      'styled-components-a11y/aria-proptypes': 'error',
      'styled-components-a11y/aria-role': 'error',
      'styled-components-a11y/aria-unsupported-elements': 'error',
      'styled-components-a11y/autocomplete-valid': 'error',
      'styled-components-a11y/click-events-have-key-events': 'error',
      'styled-components-a11y/control-has-associated-label': ['off', {
        ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video'],
        ignoreRoles: ['grid', 'listbox', 'menu', 'menubar', 'radiogroup', 'row', 'tablist', 'toolbar', 'tree', 'treegrid'],
        includeRoles: ['alert', 'dialog']
      }],
      'styled-components-a11y/heading-has-content': 'error',
      'styled-components-a11y/html-has-lang': 'error',
      'styled-components-a11y/iframe-has-title': 'error',
      'styled-components-a11y/img-redundant-alt': 'error',
      'styled-components-a11y/interactive-supports-focus': ['error', {
        tabbable: ['button', 'checkbox', 'link', 'progressbar', 'searchbox', 'slider', 'spinbutton', 'switch', 'textbox']
      }],
      'styled-components-a11y/label-has-associated-control': 'error',
      'styled-components-a11y/media-has-caption': 'error',
      'styled-components-a11y/mouse-events-have-key-events': 'error',
      'styled-components-a11y/no-access-key': 'error',
      'styled-components-a11y/no-autofocus': 'error',
      'styled-components-a11y/no-distracting-elements': 'error',
      'styled-components-a11y/no-interactive-element-to-noninteractive-role': 'error',
      'styled-components-a11y/no-noninteractive-element-interactions': ['error', {
        body: ['onError', 'onLoad'],
        iframe: ['onError', 'onLoad'],
        img: ['onError', 'onLoad']
      }],
      'styled-components-a11y/no-noninteractive-element-to-interactive-role': 'error',
      'styled-components-a11y/no-noninteractive-tabindex': 'error',
      'styled-components-a11y/no-redundant-roles': 'error',
      'styled-components-a11y/no-static-element-interactions': 'error',
      'styled-components-a11y/role-has-required-aria-props': 'error',
      'styled-components-a11y/role-supports-aria-props': 'error',
      'styled-components-a11y/scope': 'error',
      'styled-components-a11y/tabindex-no-positive': 'error'
    }
  })
});
module.exports = plugin;