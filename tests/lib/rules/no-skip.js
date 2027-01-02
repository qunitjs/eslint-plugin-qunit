/**
 * @fileoverview Forbid the use of QUnit.skip
 * @author Steve Calvert
 */
"use strict";

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require("../../../lib/rules/no-skip"),
    RuleTester = require("eslint").RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester();

ruleTester.run("no-skip", rule, {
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
        "foo.skip.each('Name', [1, 2], function() { });",
        "foo.test.skip.each('Name', [1, 2], function() { });",
        "QUnit.a.b.skip.each('Name', [1, 2], function() { });",
        "QUnit.skip.each.each('Name', [1, 2], function() { });",
        "QUnit.test.skip.each.each('Name', [1, 2], function() { });",
        "QUnit.skip[each]('Name', [1, 2], function() { });",
        "QUnit.skip['each']('Name', [1, 2], function() { });",
        "QUnit.test.skip[each]('Name', [1, 2], function() { });",
        "test.skip[each]('Name', [1, 2], function() { });",
        "skip[each]('Name', [1, 2], function() { });",
        "QUnit.skip.foo('Name', [1, 2], function() { });",
        "QUnit.test.skip.each.foo('Name', [1, 2], function() { });",
        "const fn = QUnit.skip.each;",
    ],

    invalid: [
        {
            code: "QUnit.module.skip('Name', function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "QUnit.skip('Name', function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "module.skip('Name', function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "skip('Name', function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "test.skip('Name', function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "QUnit.test.skip('Name', function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "QUnit.skip.each('Name', [1, 2], function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "QUnit.test.skip.each('Name', [1, 2], function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "test.skip.each('Name', [1, 2], function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "skip.each('Name', [1, 2], function() { });",
            errors: [{ messageId: "noQUnitSkip" }],
        },
        {
            code: "QUnit.skip('Name', function() { }).each();",
            errors: [
                {
                    messageId: "noQUnitSkip",
                    line: 1,
                    column: 1,
                    endLine: 1,
                    endColumn: 35,
                },
            ],
        },
    ],
});
