const { trainerSchema } = require("./trainerSchema");

const validProfile = {
  fullName: "Ash Ketchum",
  age: "18",
  email: "ash@example.com",
  department: "15",
  province: "1501",
  district: "150101",
  favoriteType: "water",
};

describe("trainerSchema", () => {
  it.each(["18", "99"])("accepts age %s", (age) => {
    expect(trainerSchema.safeParse({ ...validProfile, age }).success).toBe(true);
  });

  it.each(["", "17", "100", "18.5", "-18", "abc"])("rejects age %s", (age) => {
    expect(trainerSchema.safeParse({ ...validProfile, age }).success).toBe(false);
  });

  it.each([
    ["fullName", ""],
    ["fullName", "a".repeat(61)],
    ["email", "not-an-email"],
    ["department", ""],
    ["province", ""],
    ["district", ""],
    ["favoriteType", ""],
  ])("rejects invalid %s", (field, value) => {
    const result = trainerSchema.safeParse({ ...validProfile, [field]: value });
    expect(result.success).toBe(false);
    expect(result.error.issues.some((issue) => issue.path[0] === field)).toBe(true);
  });

  it.each([
    [{ department: "01" }, "province"],
    [{ province: "0101" }, "province"],
    [{ district: "010101" }, "district"],
  ])("rejects inconsistent locations", (changes, field) => {
    const result = trainerSchema.safeParse({ ...validProfile, ...changes });
    expect(result.success).toBe(false);
    expect(result.error.issues.some((issue) => issue.path[0] === field)).toBe(true);
  });
});
