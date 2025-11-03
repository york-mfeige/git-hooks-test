const { add } = require("./main.js")

describe("Additional Tests", () => {
    test("should add two numbers correctly", () => {
        expect(add(2,3)).toBe(5);
    })
})