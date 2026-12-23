const { homeSchema } = require("./homeSchema");

describe("homeSchema", () => {
  it("trims valid trainer names", () => {
    expect(homeSchema.parse({ name: "  Ash  " })).toEqual({ name: "Ash" });
  });

  it("accepts a name of 30 characters after trimming", () => {
    expect(homeSchema.parse({ name: ` ${"a".repeat(30)} ` }).name).toHaveLength(30);
  });

  it.each([
    [undefined, "Enter your trainer name."],
    ["", "Enter your trainer name."],
    ["   ", "Enter your trainer name."],
    ["a".repeat(31), "The name cannot exceed 30 characters."],
  ])("rejects an invalid name: %s", (name, message) => {
    const result = homeSchema.safeParse({ name });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].message).toBe(message);
  });
});
