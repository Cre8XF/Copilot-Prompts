// Hent DOM-elementer
const container = document.getElementById('prompt-container');
const titleEl = document.getElementById('category-title');

// Les kategori fra URL
const params = new URLSearchParams(window.location.search);
const category = params.get('category');

// Sjekk om kategori er valgt
if (!category) {
  container.innerHTML = '<p>Ingen kategori valgt. Vennligst velg en kategori fra startsiden.</p>';
} else {
  // Last inn kategori-data
  fetch(`assets/data/${category}.json`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Kunne ikke laste kategori');
      }
      return response.json();
    })
    .then(data => {
      // Sett kategoritittel
      titleEl.textContent = data.category;
      
      // Generer prompt-kort
      data.prompts.forEach(item => {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        
        card.innerHTML = `
          <h3>${item.title}</h3>
          <pre>${item.prompt}</pre>
          <button>Kopier</button>
        `;
        
        // Legg til kopier-funksjonalitet
        const button = card.querySelector('button');
        button.onclick = () => {
          navigator.clipboard.writeText(item.prompt)
            .then(() => {
              button.textContent = '✓ Kopiert!';
              setTimeout(() => {
                button.textContent = 'Kopier';
              }, 2000);
            })
            .catch(err => {
              console.error('Kunne ikke kopiere:', err);
              button.textContent = 'Feil';
            });
        };
        
        container.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Feil:', error);
      container.innerHTML = `<p>Kunne ikke laste prompter for denne kategorien. Sjekk at filen finnes.</p>`;
    });
}
