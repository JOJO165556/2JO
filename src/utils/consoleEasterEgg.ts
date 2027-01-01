/** Subtle DevTools greeting styled in the Carbone et laiton palette (CTF step 1/3). */
export function printConsoleEasterEgg(): void {
  if (typeof window === "undefined" || typeof console === "undefined") return;

  const badgeStyle =
    "background:#111110;color:#d99a4e;border:1px solid #d99a4e;border-radius:4px;padding:4px 10px;font-family:monospace;font-size:13px;font-weight:700;";
  const textStyle = "color:#a19e95;font-family:monospace;font-size:12px;line-height:1.6;";
  const accentStyle = "color:#d99a4e;font-family:monospace;font-size:12px;font-weight:700;";

  console.log(
    "\n%cGET /dev-tools HTTP/2 200 OK%c\nSalut, curieux. Si tu inspectes ce code, tu regardes au bon endroit.\n\n[CTF 1/3] Indice : les robots lisent un fichier à la racine avant d'explorer.\nEssaie : %c/robots.txt%c  |  Source : %chttps://github.com/JOJO165556/2JO%c\n",
    badgeStyle,
    textStyle,
    accentStyle,
    textStyle,
    accentStyle,
    textStyle,
  );
}
