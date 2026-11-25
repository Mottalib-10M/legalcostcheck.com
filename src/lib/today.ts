/** Date de Londres au moment du build : valeur par défaut des champs date au premier rendu (RECETTE §17.5). */
const now = new Date();
export const BUILD_TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
