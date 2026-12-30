const projectDetails = document.getElementById('project-details');
const sceneRoot = document.getElementById('cleaning-scene');
let scene;
let loading;

async function openScene() {
  if (scene || loading) return;
  loading = import('./cleaning/scene2d.mjs');
  try {
    const { mountCleaningScene } = await loading;
    scene = mountCleaningScene(sceneRoot);
    if (!projectDetails.open) scene.pause();
  } catch {
    sceneRoot.innerHTML = '<p class="scene-fallback" role="status">The simulation could not load. The detection example and project code remain available. Close and reopen the details to retry.</p>';
  } finally {
    loading = null;
  }
}

projectDetails.addEventListener('toggle', () => {
  if (projectDetails.open) openScene();
  else scene?.pause();
});

function revealLinkedDetails() {
  if (['#project-details', '#cleaning-scene', '#detection-example'].includes(location.hash)) {
    projectDetails.open = true;
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
}

window.addEventListener('hashchange', revealLinkedDetails);
revealLinkedDetails();
if (projectDetails.open) openScene();
