/**
 * Konfigurace typů projektů
 * Centrální místo pro definici všech podporovaných typů projektů
 * Pro přidání nového typu stačí přidat nový záznam do tohoto objektu
 */

const PROJECT_TYPES = {
  express: {
    id: 'express',
    label: 'REST API s Express',
    description: 'Node.js REST API server s Express frameworkem',
    templateDir: 'express',
    files: [
      { template: 'index.js', output: 'src/index.js' },
      { template: 'routes/api.js', output: 'src/routes/api.js' },
      { template: 'package.json', output: 'package.json' },
      { template: 'README.md', output: 'README.md' },
      { template: '.gitignore', output: '.gitignore' },
      { template: 'Dockerfile', output: 'Dockerfile' },
      { template: '.env.example', output: '.env.example' },
    ],
    postInstructions: [
      'npm install',
      'npm run dev',
    ],
  },
  
  static: {
    id: 'static',
    label: 'Statický web',
    description: 'Jednoduchý statický web s HTML, CSS a JavaScript',
    templateDir: 'static',
    files: [
      { template: 'index.html', output: 'index.html' },
      { template: 'css/style.css', output: 'css/style.css' },
      { template: 'js/main.js', output: 'js/main.js' },
      { template: 'README.md', output: 'README.md' },
      { template: '.gitignore', output: '.gitignore' },
      { template: 'Dockerfile', output: 'Dockerfile' },
    ],
    postInstructions: [
      'Otevři index.html v prohlížeči',
      'nebo použij: npx serve',
    ],
  },
  
  python: {
    id: 'python',
    label: 'Python skript',
    description: 'Python projekt s virtuálním prostředím',
    templateDir: 'python',
    files: [
      { template: 'main.py', output: 'main.py' },
      { template: 'requirements.txt', output: 'requirements.txt' },
      { template: 'README.md', output: 'README.md' },
      { template: '.gitignore', output: '.gitignore' },
      { template: 'Dockerfile', output: 'Dockerfile' },
    ],
    postInstructions: [
      'python -m venv venv',
      'source venv/bin/activate  # nebo venv\\Scripts\\activate na Windows',
      'pip install -r requirements.txt',
      'python main.py',
    ],
  },
};

module.exports = { PROJECT_TYPES };
