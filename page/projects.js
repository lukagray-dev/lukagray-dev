async function loadDescription(link) {
  const paragraph = link.querySelector("p");
  try {
    const response = await fetch("https://api.github.com/repos" + link.pathname, {
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("GitHub returned " + response.status);
    const repo = await response.json();
    paragraph.textContent = repo.description || "View repository on GitHub";
  } catch {
    paragraph.textContent = "View repository on GitHub";
  }
}

document.querySelectorAll("#work a").forEach(loadDescription);
