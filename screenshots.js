const captureWebsite = require('../cadastros/node_modules/capture-website');
// import captureWebsite from '../cadastros/node_modules/capture-website/index.js';

const options = {
  fullPage: true,
  overwrite: true,
  timeout: 25,
  delay: 10,
  scaleFactor: 1,
  disableAnimations: true,
  hideElements: ['[data-popup-newsletter]'],
  preloadFunction: 'setTimeout(() => lazyLoadInstance.loadAll(), 2000)',
  launchOptions: {
		args: [
			'--no-sandbox',
			'--disable-setuid-sandbox'
		]
	}
};

const storeUrl = 'https://template3.vnda.dev/';

const items = [
  [storeUrl, '01-geral'],
  [storeUrl, '02-home'],
  [storeUrl + 'tag-1', '03-tag'],
  [storeUrl + 'produto/transpare-nt-needle-nome-em-ingles-nome-em-espanhol-5', '04-produto'],
  [storeUrl + 'p/sobre', '05-sobre'],
  [storeUrl + 'p/atendimento', '06-atendimento'],
  [storeUrl + 'p/default', '07-default']
];

(async () => {
  await Promise.all(items.map(([url, filename]) => {
    return captureWebsite.file(url, `./assets/images/prints/${filename}.png`, options);
  }));
})();
