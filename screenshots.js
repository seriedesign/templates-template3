const captureWebsite = require('../cadastros/node_modules/capture-website');

const options = {
  fullPage: true,
  overwrite: true,
  timeout: 20,
  delay: 5,
  scaleFactor: 1,
  disableAnimations: true,
  hideElements: ['[data-popup-newsletter]'], // caso tenha alguma popup sobre o layout que precise esconder
  scripts: [
    'AOS.init({ disable: true });',
    'lazyLoadInstance.update();'
  ]
};

const items = [
  ['https://template3.vnda.com.br/', 'layout'],
  ['https://template3.vnda.com.br/', 'home'],
  ['https://template3.vnda.com.br/tag-1', 'tag'],
  ['https://template3.vnda.com.br/produto/transpare-nt-needle-nome-em-ingles-nome-em-espanhol-5', 'produto'],
  ['https://template3.vnda.com.br/p/default', 'default'],
  ['https://template3.vnda.com.br/p/sobre', 'sobre'],
  ['https://template3.vnda.com.br/p/atendimento', 'atendimento']
];

(async () => {
  await Promise.all(items.map(([url, filename]) => {
    return captureWebsite.file(url, `./assets/images/prints/${filename}.png`, options);
  }));
})();
