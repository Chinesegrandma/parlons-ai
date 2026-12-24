/** Mirrors backend/app/persona.py: only free chat is introduced by Camille. */
export function sceneOpening(scene: { id: string; opening: string }) {
  if (scene.id !== "daily") return scene.opening;
  const content = scene.opening
    .replace(/^(Bonjour|Bonsoir|Salut)[ !,.]*/, "")
    .trim();
  return (
    "Bonjour, moi c’est Camille, ton assistante de français. " +
    content.slice(0, 1).toUpperCase() +
    content.slice(1)
  );
}
