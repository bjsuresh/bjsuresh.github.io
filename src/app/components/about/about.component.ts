import { Component } from '@angular/core';
import { ABOUT_PARAGRAPHS, EDUCATION, PROFILE, SERVICES } from '../../data/portfolio.data';

interface Token { text: string; kind: string; }

/** Minimal highlighter for the object literal shown in the code window. */
function highlight(source: string): Token[][] {
  const pattern = /('[^']*')|\b(const)\b|(\w+)(?=:)|(\w+)|(\s+)|([^\w\s']+)/g;
  return source.split('\n').map(line => {
    const tokens: Token[] = [];
    for (const m of line.matchAll(pattern)) {
      const [text, str, kw, prop, word, space] = m;
      const kind = str ? 'tk-str' : kw ? 'tk-kw' : prop ? 'tk-prop' : word ? 'tk-var' : space ? '' : 'tk-punct';
      tokens.push({ text, kind });
    }
    return tokens;
  });
}

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly paragraphs = ABOUT_PARAGRAPHS;
  readonly services = SERVICES;

  readonly facts = [
    { icon: 'fa-location-dot',    label: 'Based in',  value: PROFILE.shortLocation },
    { icon: 'fa-briefcase',       label: 'Currently', value: `${PROFILE.currentRole} at ${PROFILE.currentCompany}` },
    { icon: 'fa-graduation-cap',  label: 'Education', value: `${EDUCATION[0].degree.replace(' — ', ', ')}` }
  ];

  readonly codeLines = highlight(
    [
      'const suresh = {',
      `  role: '${PROFILE.role}',`,
      `  experience: '${PROFILE.yearsExperience} years',`,
      `  location: '${PROFILE.shortLocation}',`,
      "  frontend: ['Angular', 'React', 'Ionic'],",
      "  backend: ['Node.js', 'Express', 'Python'],",
      "  alsoInto: ['AI / LLMs', 'Docker'],",
      "  openTo: ['Full-time', 'Freelance'],",
      '};'
    ].join('\n')
  );
}
