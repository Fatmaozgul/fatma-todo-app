/**
 * Interfaces / Todo.js
 * ------------------------------------------------------------
 * Bu proje saf JavaScript (JSX + Babel) ile yazildigi icin
 * TypeScript interface kullanilmamistir. Ayni amaca hizmet etmesi
 * icin JSDoc @typedef ile veri yapisi burada tanimlanmistir.
 *
 * @typedef {Object} Todo
 * @property {number} id - Benzersiz kimlik (Date.now() ile uretilir)
 * @property {string} title - Gorev basligi
 * @property {boolean} done - Gorev tamamlandi mi
 * @property {string} createdAt - ISO formatinda olusturulma tarihi
 */

const STORAGE_KEY = "fatma_todo_app_v1";
