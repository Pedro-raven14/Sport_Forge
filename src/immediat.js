/* Déclenche l’action dès l’appui, sans attendre le relâchement. Le clic qui suit est ignoré,
   mais il reste actif seul pour le clavier et les lecteurs d’écran.
   tactile: false pour un bouton posé dans la page : au doigt, l’appui peut être le début d’un défilement. */
let traite = null

export const immediat = (action, { tactile = true } = {}) => ({
  onPointerDown(e) {
    if (e.button !== 0 || !e.isPrimary || (!tactile && e.pointerType === 'touch')) return
    traite = e.currentTarget
    action()
  },
  onPointerCancel() { traite = null },
  onClick(e) {
    const dejaFait = traite === e.currentTarget && e.detail !== 0
    traite = null
    if (!dejaFait) action()
  },
})
