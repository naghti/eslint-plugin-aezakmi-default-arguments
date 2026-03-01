const { DEFAULT_INTIALIZE_ARGUMENTS, ARGUMENT_ERROR_MESSAGE } = require("../consts");

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow passing default values to props that have default initializers",
      category: "Best Practices",
      recommended: false,
    },
    fixable: null,
    schema: [
      {
        type: 'object',
        properties: {
          alias: { type: 'string' },
          ignoreImportPatterns: { type: 'array' },
        },
        additionalProperties: false,
      }
    ],
    messages: {
      defaultProp: "Prop '{{propName}}' has default value '{{defaultValue}}', consider removing it.",
      positionalArg: "Argument at position {{position}} has default value '{{defaultValue}}', consider removing it.",
    },
  },

  create(context) {
    const sourceCode = context.sourceCode || context.getSourceCode();

    function normalizeDefaultValue(value) {
      // Handle non‑string defaults
      if (typeof value !== 'string') {
        if (value && typeof value === 'object') {
          if (Array.isArray(value)) {
            return value.length === 0 ? '[]' : null;
          } else {
            // Plain object
            return Object.keys(value).length === 0 ? '{}' : null;
          }
        }
        return String(value);
      }

      const trimmed = value.trim();
      if ((trimmed.startsWith("'") && trimmed.endsWith("'")) ||
          (trimmed.startsWith('"') && trimmed.endsWith('"'))) {
        return trimmed.slice(1, -1);
      }
      return trimmed;
    }

    function getNormalizedValue(node) {
      if (!node) return null;

      if (node.type === 'Literal') {
        // Apply the same normalization as for default values
        return normalizeDefaultValue(String(node.value));
      }

      if (node.type === 'ArrayExpression' && node.elements.length === 0) {
        return '[]';
      }

      if (node.type === 'ObjectExpression' && node.properties.length === 0) {
        return '{}';
      }

      if (node.type === 'Identifier') {
        return node.name;
      }

      if (node.type === 'JSXElement') {
        return sourceCode.getText(node);
      }

      if (node.type === 'JSXExpressionContainer') {
        return getNormalizedValue(node.expression);
      }

      return null;
    }

    function checkProp(attrNode, propName, propValueNode, defaultValStr) {
      const normalizedDefault = normalizeDefaultValue(defaultValStr);
      // If the default is a complex object that we cannot compare, skip
      if (normalizedDefault === null) return;

      const normalized = getNormalizedValue(propValueNode);
      if (normalized !== null && normalized === normalizedDefault) {
        context.report({
          node: attrNode,
          message: ARGUMENT_ERROR_MESSAGE
        });
      }
    }

    function checkPositionalArg(argNode, defaultValStr, position) {
      const normalizedDefault = normalizeDefaultValue(defaultValStr);
      if (normalizedDefault === null) return;

      const normalized = getNormalizedValue(argNode);
      if (normalized !== null && normalized === normalizedDefault) {
        context.report({
          node: argNode,
          message: ARGUMENT_ERROR_MESSAGE
        });
      }
    }

    return {
      JSXOpeningElement(node) {
        const componentName = node.name.name;
        if (typeof componentName !== 'string') return;

        const componentDefaults = DEFAULT_INTIALIZE_ARGUMENTS[componentName];
        if (!componentDefaults || Array.isArray(componentDefaults)) return;

        node.attributes.forEach(attr => {
          if (attr.type !== 'JSXAttribute') return;

          const propName = attr.name.name;
          const defaultValue = componentDefaults[propName];
          if (defaultValue === undefined) return;

          const valueNode = attr.value;
          if (!valueNode) return;

          checkProp(attr, propName, valueNode, defaultValue);
        });
      },

      CallExpression(node) {
        const callee = node.callee;
        if (callee.type !== 'Identifier') return;

        const args = node.arguments;
        const functionName = callee.name;
        const defaults = DEFAULT_INTIALIZE_ARGUMENTS[functionName];
        if (!defaults) return;

        if (Array.isArray(defaults)) {
          // Positional arguments
          node.arguments.forEach((arg, index) => {
            if (index >= defaults.length) return;
            const defaultVal = defaults[index];
            if (defaultVal === null) return;
            if (index == args.length - 1) checkPositionalArg(arg, defaultVal, index);
          });
        } else if (typeof defaults === 'object') {
          // Single object parameter
          const args = node.arguments;
          if (args.length === 1 && args[0].type === 'ObjectExpression') {
            const objArg = args[0];
            // Check each property
            objArg.properties.forEach(prop => {
              if (prop.type !== 'Property') return;
              if (prop.key.type !== 'Identifier' && prop.key.type !== 'Literal') return;

              const propName = prop.key.type === 'Identifier' ? prop.key.name : String(prop.key.value);
              const defaultValue = defaults[propName];
              if (defaultValue === undefined) return;

              checkProp(prop, propName, prop.value, defaultValue);
            });

            // If the object is empty and the default object is also empty, report
            if (objArg.properties.length === 0 && Object.keys(defaults).length === 0) {
              context.report({
                node: objArg,
                message: ARGUMENT_ERROR_MESSAGE
              });
            }
          }
        }
      },
    };
  },
};