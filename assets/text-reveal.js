/*
  <text-reveal>: blur-in stagger for a headline, by word or by letter, played once when it scrolls
  into view. Screen readers get the plain sentence (visually hidden copy); the animated pieces are
  aria-hidden. Letter mode keeps each word in a no-wrap group so lines never split mid-word.
  Without JS, or with reduced motion, the text simply shows as written.
*/
(() => {
  if (customElements.get('text-reveal')) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  class TextReveal extends HTMLElement {
    connectedCallback() {
      if (this.armed || reduceMotion.matches) return;
      const target = this.querySelector('[data-reveal-text]');
      const text = target ? target.textContent.replace(/\s+/g, ' ').trim() : '';
      if (!text) return;
      this.armed = true;

      const byLetters = this.dataset.by === 'letters';
      const words = text.split(' ');
      const visible = document.createElement('span');
      visible.className = 'text-reveal__segments';
      visible.setAttribute('aria-hidden', 'true');

      let index = 0;
      const segment = (value) => {
        const el = document.createElement('span');
        el.className = 'text-reveal__seg';
        el.style.setProperty('--i', index);
        index += 1;
        el.textContent = value;
        return el;
      };

      words.forEach((word, wordIndex) => {
        if (byLetters) {
          const group = document.createElement('span');
          group.className = 'text-reveal__word';
          [...word].forEach((char) => group.append(segment(char)));
          visible.append(group);
        } else {
          visible.append(segment(word));
        }
        if (wordIndex < words.length - 1) visible.append(' ');
      });

      const spoken = document.createElement('span');
      spoken.className = 'visually-hidden';
      spoken.textContent = text;

      target.replaceChildren(spoken, visible);
      this.classList.add('is-armed');

      const reveal = () => this.classList.add('is-revealed');
      if (!('IntersectionObserver' in window)) return reveal();
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            reveal();
            this.observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      this.observer.observe(this);
    }

    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
    }
  }

  customElements.define('text-reveal', TextReveal);
})();
