"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : String(i); }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var rules = require('eslint-plugin-jsx-a11y-x')["default"].rules;
var path = require('path');
var collectStyledComponentData = require('./collectStyledComponentData');
var ruleNameToTypeDict = require('./ruleNameToTypeDict');
module.exports = function (name) {
  return {
    meta: rules[name].meta,
    create: function create(context) {
      var settings = context.settings;
      var legacySettings = settings['jsx-a11y'];
      var jsxA11ySettings = settings['jsx-a11y-x'];
      var ruleContext = legacySettings ? Object.create(context, {
        settings: {
          value: _objectSpread(_objectSpread({}, settings), {}, {
            'jsx-a11y-x': _objectSpread(_objectSpread(_objectSpread({}, legacySettings), jsxA11ySettings), {}, {
              components: _objectSpread(_objectSpread({}, legacySettings.components), jsxA11ySettings === null || jsxA11ySettings === void 0 ? void 0 : jsxA11ySettings.components)
            })
          })
        }
      }) : context;
      var nodeParserPath = path.join(__dirname, 'nodeParsers', ruleNameToTypeDict[name]);
      var rule = rules[name];
      var styledComponents = {};
      var nodesArray = [];
      var parserMapping = {
        JSXOpeningElement: 'JSXOpeningElement',
        JSXElement: 'JSXElement',
        JSXAttribute: 'JSXOpeningElement'
      };
      var parsedElement = parserMapping[ruleNameToTypeDict[name]];
      return _objectSpread(_objectSpread({}, collectStyledComponentData(styledComponents, ruleContext)), {}, _defineProperty(_defineProperty({}, parsedElement, function (node) {
        return nodesArray.push(node);
      }), 'Program:exit', function ProgramExit() {
        var parser = require(nodeParserPath)(ruleContext, styledComponents, rule);
        nodesArray.forEach(function (node) {
          return parser[parsedElement](node);
        });
      }));
    }
  };
};