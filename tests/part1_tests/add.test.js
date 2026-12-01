import add from '../../src/add.js';

describe("Testing add() - TESTS FROM PART 1", () => {

    describe("Add positive numbers", () => {
        const inputs = [
            [[2, 3], 5],
            [[989, 46081], 47070],
            [[9, 1], 10]
        ];

        test.each(inputs)("Add %p to equal %p", ([a, b], expected) => {
            expect(add(a, b)).toBe(expected);
        });
    });

    describe("Add negative and positive numbers", () => {
        const inputs = [
            [[10, -2], 8],
            [[2, -10], -8],
            [[-10, 2], -8],
            [[-2, 10], 8],
        ];

        test.each(inputs)("Add %p to equal %p", ([a, b], expected) => {
            expect(add(a, b)).toBe(expected);
        });
    });

    describe("Add two negative numbers", () => {
        const inputs = [
            [[-2, -3], -5],
            [[-10, -2], -12],
        ];

        test.each(inputs)("Add %p to equal %p", ([a, b], expected) => {
            expect(add(a, b)).toBe(expected);
        });
    });

    describe("Zero and floating-point cases", () => {
        test.each([
            [[0, 0], 0],
            [[0, 5], 5],
            [[-5, 0], -5],
            [[0.1, 0.2], 0.3],
        ])("Add %p to equal %p", ([a, b], expected) => {
            expect(add(a, b)).toBeCloseTo(expected);
        });
    });

    describe("Invalid or edge inputs (negative test cases)", () => {
        test("Concatenates when either argument is a string", () => {
            expect(add("2", 3)).toBe("23");
            expect(add(3, "2")).toBe("32");
            expect(add("abc", 5)).toBe("abc5");
        });

        test("Handles undefined and null according to createMathOperation rules", () => {
            expect(add(undefined, undefined)).toBe(0);
            expect(add(undefined, 5)).toBe(5);
            expect(add(5, undefined)).toBe(5);
            expect(add(null, 5)).toBe(5);
        });

        test("Returns NaN for non-numeric objects and NaN", () => {
            expect(add(NaN, 5)).toBeNaN();
            expect(add({}, 5)).toBeNaN();
        });
    });
});
