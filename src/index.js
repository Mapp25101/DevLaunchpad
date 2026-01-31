/**
 * Hlavní modul CLI nástroje
 * Orchestruje interakci s uživatelem a generování projektu
 */

const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const { ProjectGenerator } = require('./generators/ProjectGenerator');
const { PROJECT_TYPES } = require('./config/projectTypes');

/**
 * Získá vstupní data od uživatele pomocí interaktivních promptů
 * @param {string} projectName - Předvyplněný název projektu
 * @param {object} options - CLI options
 * @returns {Promise<object>} - Uživatelské volby
 */
async function getUserInput(projectName, options) {
  const questions = [];

  // Ptáme se na název projektu, pokud nebyl zadán
  if (!projectName) {
    questions.push({
      type: 'input',
      name: 'projectName',
      message: 'Jak se má projekt jmenovat?',
      default: 'muj-projekt',
      validate: (input) => {
        if (/^[a-zA-Z0-9-_]+$/.test(input)) {
          return true;
        }
        return 'Název projektu může obsahovat pouze písmena, čísla, pomlčky a podtržítka.';
      },
    });
  }

  // Ptáme se na typ projektu, pokud nebyl zadán
  if (!options.type) {
    questions.push({
      type: 'list',
      name: 'projectType',
      message: 'Jaký projekt chceš vytvořit?',
      choices: Object.values(PROJECT_TYPES).map((type) => ({
        name: type.label,
        value: type.id,
      })),
    });
  }

  const answers = await inquirer.prompt(questions);

  return {
    projectName: projectName || answers.projectName,
    projectType: options.type || answers.projectType,
  };
}

/**
 * Hlavní funkce pro spuštění CLI
 * @param {string} projectName - Název projektu z argumentu
 * @param {object} options - CLI options
 */
async function run(projectName, options) {
  console.log(chalk.bold.cyan('\n🚀 Muj-Starter - Generátor projektů\n'));

  // Získání vstupu od uživatele
  const userInput = await getUserInput(projectName, options);
  
  // Validace typu projektu
  if (!PROJECT_TYPES[userInput.projectType]) {
    throw new Error(`Neznámý typ projektu: ${userInput.projectType}`);
  }

  const targetPath = path.resolve(process.cwd(), userInput.projectName);
  const projectConfig = PROJECT_TYPES[userInput.projectType];

  console.log(chalk.gray(`\nVytvářím ${projectConfig.label} v: ${targetPath}\n`));

  // Vytvoření projektu se spinnerem
  const spinner = ora('Generuji projekt...').start();

  try {
    const generator = new ProjectGenerator(userInput.projectName, targetPath, projectConfig);
    await generator.generate();
    
    spinner.succeed(chalk.green('Projekt byl úspěšně vytvořen!'));
    
    // Zobrazení instrukcí po vytvoření
    console.log(chalk.cyan('\n📁 Co dál:\n'));
    console.log(chalk.white(`   cd ${userInput.projectName}`));
    
    projectConfig.postInstructions.forEach((instruction) => {
      console.log(chalk.white(`   ${instruction}`));
    });
    
    console.log(chalk.gray('\n   Hodně štěstí s projektem! 🎉\n'));
  } catch (error) {
    spinner.fail(chalk.red('Nepodařilo se vytvořit projekt.'));
    throw error;
  }
}

module.exports = { run };
