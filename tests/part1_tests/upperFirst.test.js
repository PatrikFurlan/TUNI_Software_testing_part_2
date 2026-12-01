import upperFirst from '../../src/upperFirst.js';

describe("Testing upperFirst() - TESTS FROM PART 1", () => {

    describe("Lowercase strings", () => {
        const inputs = [
            ["hello", "Hello"],
            ["h", "H"],
            ["hello world", "Hello world"],
        ];

        test.each(inputs)("upperFirst(%p) to equal %p", (input, expected) => {
            expect(upperFirst(input)).toBe(expected);
        });
    });

    describe("Uppercase strings", () => {
        const inputs = [
            ["HELLO", "HELLO"],
            ["HELLO WORLD", "HELLO WORLD"],
        ];

        test.each(inputs)("upperFirst(%p) to equal %p", (input, expected) => {
            expect(upperFirst(input)).toBe(expected);
        });
    });

    describe("Mixed strings", () => {
        const inputs = [
            ["HeLlO", "HeLlO"],
            ["hElLo", "HElLo"],
            ["Hello", "Hello"],
        ];

        test.each(inputs)("upperFirst(%p) to equal %p", (input, expected) => {
            expect(upperFirst(input)).toBe(expected);
        });
    });

    describe("Edge and special string cases", () => {
        test.each([
            ["", ""],
            [" hello", " hello"],
            ["123abc", "123abc"],
            ["über", "Über"],
        ])("upperFirst(%p) to equal %p", (input, expected) => {
            expect(upperFirst(input)).toBe(expected);
        });
    });

    describe("Invalid or unexpected inputs (negative test cases)", () => {
        test.each([
            [null],
            [undefined],
        ])("Returns empty string for falsy input %p", (input) => {
            expect(upperFirst(input)).toBe("");
        });

        test.each([
            [123],
            [{}],
        ])("Throws for non-string truthy input %p", (input) => {
            expect(() => upperFirst(input)).toThrow();
        });
    });
});
