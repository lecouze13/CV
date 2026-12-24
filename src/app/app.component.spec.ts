import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ICONES } from './icones';
import { LOGOS } from './logos';

// Pictogrammes, dingbats, flèches et sélecteur d'émoji : le CV n'en utilise plus (icônes SVG à la place).
const EMOJI = /[\u{1F000}-\u{1FAFF}]|[☀-➿]|[⬀-⯿]|️/u;

describe('AppComponent', () => {
  let composant: AppComponent;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents();
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    composant = fixture.componentInstance;
    page = fixture.nativeElement as HTMLElement;
  });

  it('affiche le nom et le titre dans le seul h1', () => {
    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelector('h1')?.textContent).toContain('Lorenzo GEANO');
    expect(page.textContent).toContain('Ingénieur informatique');
  });

  it("n'affiche aucun émoji : les icônes sont des SVG masqués aux lecteurs d'écran", () => {
    expect(page.textContent ?? '').not.toMatch(EMOJI);
    for (const svg of Array.from(page.querySelectorAll('svg.ico'))) expect(svg.getAttribute('aria-hidden')).toBe('true');
  });

  it('chaque logiciel a un logo qui existe ou un monogramme', () => {
    for (const groupe of composant.logiciels) {
      for (const l of groupe.items) {
        if (l.logo) expect(LOGOS[l.logo]).withContext(`${l.nom} : logo « ${l.logo} » absent de logos.ts`).toBeDefined();
        else expect(l.monogramme).withContext(`${l.nom} : ni logo ni monogramme`).toBeTruthy();
      }
    }
  });

  it('les logos ont un nom accessible', () => {
    for (const svg of Array.from(page.querySelectorAll('svg.logo'))) expect(svg.getAttribute('aria-label')).toBeTruthy();
  });

  it('toutes les icônes utilisées existent', () => {
    for (const i of composant.interets) expect(ICONES[i.icone]).withContext(i.nom).toBeDefined();
    for (const l of composant.liens) if (!l.logo) expect(ICONES[l.icone!]).withContext(l.libelle).toBeDefined();
  });

  it('les liens externes sont en https et ne donnent pas accès à la page appelante', () => {
    const externes = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]'));
    expect(externes.length).toBeGreaterThanOrEqual(5);
    for (const a of externes) {
      expect(a.href).toMatch(/^https:\/\//);
      expect(a.rel).toContain('noopener');
    }
  });

  it('montre la certification Scrum avec son identifiant', () => {
    expect(page.textContent).toContain('Scrum Fundamentals Certified');
    expect(page.textContent).toContain('1204107');
  });

  it('liste les sites et les applications Android de l’éditeur, avec leur adresse', () => {
    const adresses = composant.projets.flatMap((p) => p.liens ?? []).map((l) => l.url);
    for (const h of ['simulateurfinance.fr', 'mnemoz.com', 'calculerdetete.fr', 'quoisemer.fr', 'financelevels.com', 'id=com.calculerdetete.app', 'id=fr.quoisemer.app', 'id=com.financelevels']) expect(adresses.some((a) => a.includes(h))).withContext(h).toBe(true);
  });

  it("n'expose ni numéro de téléphone ni date de naissance", () => {
    expect(page.textContent ?? '').not.toMatch(/\b0[67][\s.]?\d{2}[\s.]?\d{2}[\s.]?\d{2}[\s.]?\d{2}\b/);
    expect(page.textContent ?? '').not.toMatch(/\bné(e)? le\b/i);
  });
});
