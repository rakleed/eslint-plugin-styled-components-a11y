"use strict";

var mergeStyledAttrsWithNodeAttrs = require('../mergeStyledAttrsWithNodeAttrs');
var getAsProp = require('../getAsProp');
module.exports = function (context, styledComponents, rule) {
  return {
    JSXElement: function JSXElement(node) {
      try {
        var elementName = node.openingElement.name.name;
        if (!elementName && node.openingElement.name.type === 'JSXMemberExpression') {
          elementName = "".concat(node.openingElement.name.object.name, ".").concat(node.openingElement.name.property.name);
        }
        var styledComponent = styledComponents[elementName];
        if (styledComponent) {
          var tag = styledComponent.tag,
            attrs = styledComponent.attrs;
          var originalNodeAttr = node.openingElement.attributes;
          var originalNodeName = node.openingElement.name;
          try {
            var allAttrs = mergeStyledAttrsWithNodeAttrs(attrs, originalNodeAttr);
            var asProp = getAsProp(allAttrs);
            node.openingElement.attributes = allAttrs;

            // Use a JSXIdentifier so the JSX a11y rule sees the underlying tag.
            node.openingElement.name = {
              type: 'JSXIdentifier',
              name: asProp || tag,
              loc: originalNodeName.loc,
              range: originalNodeName.range,
              parent: originalNodeName.parent
            };
            // if we haven't discovered what type of tag the component is based off, bail
            if (!(asProp || tag)) return;
            rule.create(context).JSXElement(node);
          } finally {
            node.openingElement.name = originalNodeName;
            node.openingElement.attributes = originalNodeAttr;
          }
        }
      } catch (_unused) {}
    }
  };
};