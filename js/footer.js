'use strict'

import { sidor } from './sidor.js'

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="sidfot">
        <div class="sidfot-innehall">
          <!-- Kolumn 1: Om tjänsten / Logotyp -->
          <div class="sidfot-kolumn">
            <img class="sidfot-logotyp" src="assets/Logotyp_nordRig.svg" alt="NordRig Studio logotyp" width="280" height="60">
            <p>Professionell grip- och belysningsutrustning för film, TV och studio. Levereras från vårt lager i Fagersta.</p>
          </div>

              <!-- Kolumn 3: Kontakt  -->
          <div class="sidfot-kolumn">
            <h2 class="sidfot-rubrik">Kontakt </h2>
            <ul class="sidfot-lista">
              <li>Telefon: <a href="tel:022344000">0223-412 80</a></li>
              <li>Org nr: 559412-8830</a></li>
              <li>E-post: <a href="mailto:order@nordrig.se">order@nordrig.se</a></li>
              <li>Företagsnamn: NordRig AB</li>
             
            </ul>
          </div>
          <!-- Kolumn 2: sociala media (Meny) -->
          <nav class="sidfot-kolumn" aria-label="Sidfotsmeny">
            <h2 class="sidfot-rubrik">Sociala Media</h2>
            <ul id="sidfot-meny-lista" class="sidfot-lista"></ul>
          </nav>
        </div>
        <div class="sidfot-botten">
          <p>&copy; 2026 NordRig – Professionell grip och belysningsutrustning för film</p>
        </div>
      </footer>
    `

    this.skapaSidfotsMeny()
  }
  skapaSidfotsMeny() {
    const menyLista = this.querySelector('#sidfot-meny-lista')
    if (!menyLista) return

    const nuvarandesida =
      window.location.pathname.split('/').pop() || 'index.html'

    sidor.forEach((sida) => {
      const li = document.createElement('li')
      const a = document.createElement('a')
      a.href = sida.lank
      a.textContent = sida.namn

      if (nuvarandesida === sida.lank) {
        a.classList.add('aktiv')
      }

      li.appendChild(a)
      menyLista.appendChild(li)
    })
  }
}

customElements.define('site-footer', SiteFooter)
