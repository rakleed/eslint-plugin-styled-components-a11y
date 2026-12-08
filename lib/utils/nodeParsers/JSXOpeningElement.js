"use strict";

var mergeStyledAttrsWithNodeAttrs = require('../mergeStyledAttrsWithNodeAttrs');
var getAsProp = require('../getAsProp');
var mapChainExpressions = require('../mapChainExpressions');
module.exports = function (context, styledComponents, rule) {
  return {
    JSXOpeningElement: function JSXOpeningElement(node) {
      try {
        var elementName = node.name.name;
        if (!elementName && node.name.type === 'JSXMemberExpression') {
          elementName = "".concat(node.name.object.name, ".").concat(node.name.property.name);
        }
        var styledComponent = styledComponents[elementName];
        if (styledComponent) {
          var tag = styledComponent.tag,
            attrs = styledComponent.attrs;
          var originalNodeAttr = node.attributes;
          var originalNodeName = node.name;
          try {
            var _ref, _node$typeArguments;
            var allAttrs = mergeStyledAttrsWithNodeAttrs(attrs, originalNodeAttr);
            var asProp = getAsProp(allAttrs);
            node.attributes = mapChainExpressions(allAttrs);

            // Suggestions insert attributes after the name, including any TSX type arguments.
            var nameEnd = (_ref = (_node$typeArguments = node.typeArguments) !== null && _node$typeArguments !== void 0 ? _node$typeArguments : node.typeParameters) !== null && _ref !== void 0 ? _ref : originalNodeName;
            node.name = {
              type: 'JSXIdentifier',
              name: asProp || tag,
              loc: {
                start: originalNodeName.loc.start,
                end: nameEnd.loc.end
              },
              range: [originalNodeName.range[0], nameEnd.range[1]],
              parent: originalNodeName.parent
            };
            // if we haven't discovered what type of tag the component is based off, bail
            if (!(asProp || tag)) return;
            rule.create(context).JSXOpeningElement(node);
          } finally {
            node.name = originalNodeName;
            node.attributes = originalNodeAttr;
          }
        }
      } catch (_unused) {}
    }
  };
};