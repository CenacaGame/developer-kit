// Browser helper. Pass a checkout URL obtained from your own authenticated backend.
// Render the link before the player clicks it, keeping the game tab open.
export function checkoutLink(anchor, checkoutUrl) {
  const url = new URL(checkoutUrl);
  if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" ||
      url.username || url.password || url.search || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) {
    throw new Error("Invalid Cenaca Checkout URL");
  }
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.href = url.href;
  return anchor;
}
