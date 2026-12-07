# Portfólio — Leonardo Rossi

Site pessoal em React + Vite + Tailwind CSS, com textos em português e inglês (i18next).
Publicado em https://web-portifolio-eight.vercel.app

## Rodar localmente

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Onde mudar o conteúdo

- Textos (PT e EN): `src/locales/pt/translation.json` e `src/locales/en/translation.json`
- Links dos projetos: `src/components/ProjectsSection.jsx` (a ordem dos itens segue a das listas `projectList` e `otherProjects` nos JSON)
- Habilidades: `src/components/SkillsSection.jsx`
- Currículos em PDF: `public/LeonardoRossi.pdf` (PT) e `public/LeonardoRossi_english.pdf` (EN)
