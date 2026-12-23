const React = require("react");
const { render } = require("@testing-library/react-native");
const { lightColors } = require("../../../shared/theme/theme");
const LocationRows = require("./LocationRows").default;

it("resolves location codes into their names", async () => {
  const screen = await render(React.createElement(LocationRows, {
    location: { department: "15", province: "1501", district: "150101" },
    colors: lightColors,
  }));
  expect(screen.getByText("Department")).toBeTruthy();
  expect(screen.getByText("Province")).toBeTruthy();
  expect(screen.getByText("District")).toBeTruthy();
  expect(screen.getAllByText("LIMA")).toHaveLength(3);
});

it("preserves unknown location codes instead of displaying empty values", async () => {
  const screen = await render(React.createElement(LocationRows, {
    location: { department: "unknown-department", province: "unknown-province", district: "unknown-district" },
    colors: lightColors,
  }));
  expect(screen.getByText("unknown-department")).toBeTruthy();
  expect(screen.getByText("unknown-province")).toBeTruthy();
  expect(screen.getByText("unknown-district")).toBeTruthy();
});
