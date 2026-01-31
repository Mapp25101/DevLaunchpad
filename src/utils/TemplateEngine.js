/**
 * Jednoduchý šablonovací engine
 * Nahrazuje placeholdery ve formátu {{klíč}} za hodnoty z kontextu
 */

class TemplateEngine {
  /**
   * Zpracuje šablonu a nahradí placeholdery
   * @param {string} template - Obsah šablony
   * @param {object} context - Objekt s hodnotami pro nahrazení
   * @returns {string} - Zpracovaná šablona
   */
  process(template, context) {
    let result = template;
    
    for (const [key, value] of Object.entries(context)) {
      const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'g');
      result = result.replace(regex, value);
    }
    
    return result;
  }
}

module.exports = { TemplateEngine };
