#!/usr/bin/env node

/**
 * Vstupní bod CLI nástroje
 * Oddělení bin scriptu od hlavní logiky pro lepší testovatelnost
 */

const { program } = require('commander');
const { run } = require('../src/index');
const pkg = require('../package.json');

program
  .name('muj-starter')
  .description('CLI nástroj pro generování boilerplate projektů')
  .version(pkg.version)
  .argument('[nazev-projektu]', 'Název nového projektu')
  .option('-t, --type <type>', 'Typ projektu (express, static, python)')
  .action(async (projectName, options) => {
    try {
      await run(projectName, options);
    } catch (error) {
      console.error('Chyba:', error.message);
      process.exit(1);
    }
  });

program.parse();
