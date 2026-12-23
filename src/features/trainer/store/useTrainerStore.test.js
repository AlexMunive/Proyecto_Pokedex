const { useTrainerStore } = require("./useTrainerStore");

beforeEach(() => {
  useTrainerStore.setState({ trainerName: "", trainerProfile: null });
});

it("updates the trainer name and saves a profile", () => {
  useTrainerStore.getState().setTrainerName("Misty");
  expect(useTrainerStore.getState().trainerName).toBe("Misty");

  const profile = {
    fullName: "Ash Ketchum",
    age: 18,
    email: "ash@example.com",
    department: "15",
    province: "1501",
    district: "150101",
    favoriteType: "water",
  };
  useTrainerStore.getState().saveTrainerProfile(profile);
  expect(useTrainerStore.getState().trainerProfile).toEqual(profile);
  expect(useTrainerStore.getState().trainerName).toBe(profile.fullName);
});
