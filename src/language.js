// Keep the current section when a visitor changes languages.
function updateLanguageLinks() {
  for (const link of document.querySelectorAll('.langs a')) {
    link.hash = window.location.hash;
  }
}
updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);
