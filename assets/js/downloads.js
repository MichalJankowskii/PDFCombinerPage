async function showPublishedVersion() {
  const response = await fetch('downloads/PDFCombiner-Setup.version.txt');
  if (!response.ok) {
    return;
  }

  const metadata = (await response.text()).trim();
  const release = /^(\d+\.\d+\.\d+)\.\d+ \([0-9a-f]{40}\)$/.exec(metadata);
  if (!release) {
    return;
  }

  document.getElementById('download-status').textContent = `Version ${release[1]} for Windows x64`;
}

showPublishedVersion().catch(() => {
  // Keep the default download description if version metadata cannot be retrieved.
});
