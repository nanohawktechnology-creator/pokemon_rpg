const loadReferenceData = async (path) => {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Reference data request failed with status ${response.status}: ${path}`);
  return response.json();
};

Promise.all([
  GameTrainerData.ready,
  loadReferenceData("data/gym-generations.json"),
  loadReferenceData("data/gym-badges.json"),
  loadReferenceData("data/items.json")
]).then(([, generations, badges, items]) => {
  window.GameReferenceData = { generations, badges, items };
  const app = document.createElement("script");
  app.src = "app.js";
  app.onerror = () => {
    console.error("Could not load the game application.");
    document.querySelector("#screen").textContent = "The game could not be loaded. Please refresh and try again.";
  };
  document.body.append(app);
}).catch((error) => {
  console.error("Could not load Gym Leader data.", error);
  document.querySelector("#screen").textContent = "Game data could not be loaded. Please refresh and try again.";
});
