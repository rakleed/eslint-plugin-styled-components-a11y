"use strict";

var mergeStyledAttrsWithNodeAttrs = require('../mergeStyledAttrsWithNodeAttrs');
var getAsProp = require('../getAsProp');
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
          var allAttrs = mergeStyledAttrsWithNodeAttrs(attrs, originalNodeAttr);
          var asProp = getAsProp(allAttrs);
          allAttrs.forEach(function (atr) {
            var originalAtrLoc = atr.loc;
            var originalParent = atr.parent;
            // need to save the attrs of both the atr parent and the actual node depending on which one we use as the parent so we can reassign them back after
            var originalAtrParentAttributes = atr.parent && atr.parent.attributes;
            var originalNodeAttributes = node.attributes;
            var nodeNameProperties;
            try {
              if (!atr.parent) {
                atr.parent = node;
                nodeNameProperties = originalNodeName;
              } else {
                nodeNameProperties = originalParent.name;
              }
              atr.loc = node.loc;
              // Use a JSXIdentifier so the JSX a11y rule sees the underlying tag.
              atr.parent.name = {
                type: 'JSXIdentifier',
                name: asProp || tag,
                loc: nodeNameProperties.loc,
                range: nodeNameProperties.range,
                parent: nodeNameProperties.parent
              };
              atr.parent.attributes = allAttrs;
              // if we haven't discovered what type of tag the component is based off, bail
              if (!(asProp || tag)) return;
              rule.create(context).JSXAttribute(atr);
            } finally {
              atr.loc = originalAtrLoc;
              atr.parent = originalParent;
              if (originalAtrParentAttributes) atr.parent.attributes = originalAtrParentAttributes;
              node.name = originalNodeName;
              node.attributes = originalNodeAttributes;
            }
          });
        }
      } catch (_unused) {}
    }
  };
};