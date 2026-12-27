'use strict'

import { skapaNavigeringsMeny } from './navigeringsMeny.js'

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
     <header class="sidhuvud">
        <div class="logotyp">
          <a href="index.html">
            <img class="logotyp-bild" src="assets/Logotyp_nordRig.svg" alt="NordRig Studio logotyp" width="254" height="142">
          </a>
        </div>

        <nav class="navigering" id="navigering">
          <ul id="meny-lista" class="meny-lista"></ul>
        </nav>

        <div class="header-kontroller">
   

          <button class="meny-knapp" id="meny-knapp" aria-label="Öppna navigeringsmeny" aria-expanded="false">
            <span class="meny-barre"></span>
            <span class="meny-barre"></span>
            <span class="meny-barre"></span>
          </button>
        </div>
      </header>
    `
    skapaNavigeringsMeny()
    // Öppna/stäng mobilmenyn vid klick på hamburgarknappen
    const menyKnapp = this.querySelector('#meny-knapp')
    const navigering = this.querySelector('#navigering')

    menyKnapp?.addEventListener('click', () => {
      const arOppen = navigering.classList.toggle('oppen')
      menyKnapp.classList.toggle('oppen', arOppen)
      menyKnapp.setAttribute('aria-expanded', String(arOppen))
    })
    // Stäng mobilmenyn med Escape-tangenten (tillgänglighet)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navigering?.classList.contains('oppen')) {
        navigering.classList.remove('oppen')
        menyKnapp?.classList.remove('oppen')
        menyKnapp?.setAttribute('aria-expanded', 'false')
        menyKnapp?.focus()
      }
    })
  }
}
customElements.define('site-header', SiteHeader)
