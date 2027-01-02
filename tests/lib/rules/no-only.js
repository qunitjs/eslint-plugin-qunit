/**
 * @fileoverview Forbid the use of QUnit.only.
 * @author Kevin Partington
 */
"use strict";

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require("../../../lib/rules/no-only"),
    RuleTester = require("eslint").RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester();

ruleTester.run("no-only", rule, {
    valid: [
        "QUnit.module.test('Name', function() { });",
        "QUnit.test('Name', function() { });",
        "module.test('Name', function() { });",
        "test('Name', function() { });",
        "QUnit.test.each('Name', [1, 2], function() { });",
        "QUnit.todo.each('Name', [1, 2], function() { });",
        "QUnit.test.todo.each('Name', [1, 2], function() { });",
        "QUnit.test.if.each('Name', true, [1, 2], function() { });",
        "todo.each('Name', [1, 2], function() { });",
        "test.each('Name', [1, 2], function() { });",
        "each('Name', [1, 2], function() { });",
        "foo.only.each('Name', [1, 2], function() { });",
        "foo.test.only.each('Name', [1, 2], function() { });",
        "QUnit.a.b.only.each('Name', [1, 2], function() { });",
        "QUnit.only.each.each('Name', [1, 2], function() { });",
        "QUnit.test.only.each.each('Name', [1, 2], function() { });",
        "QUnit.only[each]('Name', [1, 2], function() { });",
        "QUnit.only['each']('Name', [1, 2], function() { });",
        "QUnit.test.only[each]('Name', [1, 2], function() { });",
        "test.only[each]('Name', [1, 2], function() { });",
        "only[each]('Name', [1, 2], function() { });",
        "QUnit.only.foo('Name', [1, 2], function() { });",
        "QUnit.test.only.each.foo('Name', [1, 2], function() { });",
        "const fn = QUnit.only.each;",
    ],

    invalid: [
        {
            code: "QUnit.module.only('Name', function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "QUnit.only('Name', function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "module.only('Name', function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "only('Name', function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "test.only('Name', function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "QUnit.test.only('Name', function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "QUnit.only.each('Name', [1, 2], function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "QUnit.test.only.each('Name', [1, 2], function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "test.only.each('Name', [1, 2], function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "only.each('Name', [1, 2], function() { });",
            errors: [
                {
                    messageId: "noQUnitOnly",
                },
            ],
        },
        {
            code: "QUnit.only('Name', function() { }).each();",
            errors: [
                {
                    messageId: "noQUnitOnly",
                    line: 1,
                    column: 1,
                    endLine: 1,
                    endColumn: 35,
                },
            ],
        },
    ],
});
