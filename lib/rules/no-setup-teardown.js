/**
 * @fileoverview Forbid setup/teardown module hooks
 * @author Kevin Partington
 * @copyright 2016 Kevin Partington. All rights reserved.
 * See LICENSE file in root directory for full license.
 */
"use strict";

const utils = require("../utils");

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
    meta: {
        type: "suggestion",
        docs: {
            description: "disallow setup/teardown module hooks",
            category: "Possible Errors",
            url: "https://github.com/platinumazure/eslint-plugin-qunit/blob/main/docs/rules/no-setup-teardown.md",
        },
        fixable: "code",
        messages: {
            noSetupTeardown: "Use {{preferred}} instead of {{forbidden}}.",
        },
        schema: [],
    },

    create: function (context) {
        const replacements = {
            setup: "beforeEach",
            teardown: "afterEach",
        };

        /**
         * @param {import('estree').Property} propertyNode
         */
        function checkModuleHook(propertyNode) {
            if (
                propertyNode.type === "Property" &&
                propertyNode.key.type === "Identifier" &&
                Object.prototype.hasOwnProperty.call(
                    replacements,
                    propertyNode.key.name,
                )
            ) {
                const propertyKeyName = propertyNode.key.name;
                if (
                    propertyKeyName !== "setup" &&
                    propertyKeyName !== "teardown"
                ) {
                    return;
                }
                const replacement = replacements[propertyKeyName];
                context.report({
                    node: propertyNode,
                    messageId: "noSetupTeardown",
                    data: {
                        forbidden: propertyNode.key.name,
                        preferred: replacement,
                    },
                    fix(fixer) {
                        return fixer.replaceText(
                            propertyNode.key,
                            propertyNode.shorthand
                                ? `${replacement}: ${propertyKeyName}`
                                : replacement,
                        );
                    },
                });
            }
        }

        return {
            Property: function (node) {
                if (
                    utils.isModuleHookPropertyKey(node.key) &&
                    utils.isInModule(node)
                ) {
                    checkModuleHook(node);
                }
            },
        };
    },
};
