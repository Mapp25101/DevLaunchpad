/**
 * Generátor projektů
 * Zodpovědný za vytvoření složek a souborů projektu
 */

const fs = require('fs').promises;
const path = require('path');
const { TemplateEngine } = require('../utils/TemplateEngine');

class ProjectGenerator {
  /**
   * @param {string} projectName - Název projektu
   * @param {string} targetPath - Cílová cesta pro projekt
   * @param {object} projectConfig - Konfigurace typu projektu
   */
  constructor(projectName, targetPath, projectConfig) {
    this.projectName = projectName;
    this.targetPath = targetPath;
    this.projectConfig = projectConfig;
    this.templateEngine = new TemplateEngine();
  }

  /**
   * Vygeneruje celý projekt
   */
  async generate() {
    // Kontrola, zda složka již neexistuje
    await this.ensureDirectoryNotExists();
    
    // Vytvoření hlavní složky projektu
    await this.createDirectory(this.targetPath);
    
    // Vygenerování všech souborů
    for (const file of this.projectConfig.files) {
      await this.generateFile(file);
    }
  }

  /**
   * Zkontroluje, zda cílová složka neexistuje
   */
  async ensureDirectoryNotExists() {
    try {
      await fs.access(this.targetPath);
      throw new Error(`Složka '${this.projectName}' již existuje!`);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      // Složka neexistuje - to je správně
    }
  }

  /**
   * Vytvoří složku (včetně vnořených)
   * @param {string} dirPath - Cesta ke složce
   */
  async createDirectory(dirPath) {
    await fs.mkdir(dirPath, { recursive: true });
  }

  /**
   * Vygeneruje jeden soubor z šablony
   * @param {object} fileConfig - Konfigurace souboru
   */
  async generateFile(fileConfig) {
    const templatePath = path.join(
      __dirname,
      '..',
      'templates',
      this.projectConfig.templateDir,
      fileConfig.template
    );
    
    const outputPath = path.join(this.targetPath, fileConfig.output);
    
    // Vytvoření složky pro soubor, pokud neexistuje
    await this.createDirectory(path.dirname(outputPath));
    
    // Načtení a zpracování šablony
    const templateContent = await fs.readFile(templatePath, 'utf-8');
    const processedContent = this.templateEngine.process(templateContent, {
      projectName: this.projectName,
      year: new Date().getFullYear(),
    });
    
    // Zápis souboru
    await fs.writeFile(outputPath, processedContent, 'utf-8');
  }
}

module.exports = { ProjectGenerator };
