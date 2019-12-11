var gulp = require('gulp'), // famoso gulp
  imagemin = require('gulp-imagemin'),  //comprime imagens
  sass = require('gulp-sass'), // sass compiler
  inlinesource = require('gulp-inline-source'), // inline de recursos
  autoprefixer = require('gulp-autoprefixer'), // autoprefix
  cleanCSS = require('gulp-clean-css'), // minifica, limpa e comprime css
  terser = require('gulp-terser'); // minifica, limpa e comprime js

/* GULPFILE CONFIG */
const backwardsToFowardslash = (path => { //caso esteja no windows, o terminal utiliza '\' ao invés de  '/', nesse caso, essa função será chamada para normalizar os paths
  return path.replace(/\\/g, "/");
});

/*
 * Retorna o nome da pasta do gulp
 * Deverá ser o mesmo nome da pasta em stg
*/
const getStoreFolderName = function () {
  var dir_root = __dirname;
  dir_root = backwardsToFowardslash(dir_root);
  var arr = dir_root.split('/');
  dir_root = arr[arr.length - 1];

  return dir_root;
}

/*
 * Procura a pasta de stg a partir do nome da pasta do gulp
*/
const directoryHelper = function() {
  return `../../Dropbox/vnda_stg_${ getStoreFolderName() }`;
}

const CONFIGS = {
  "isWindows": /^win/.test(process.platform), // Booleano, se for windows, será true; só é checado para normalizar os '\' do terminal
  folder_store_name: getStoreFolderName() //guarda o nome da pasta do gulp
}
console.log(CONFIGS.isWindows);

/* DIRECTORY PATHS */

const output_folder = directoryHelper();

const PATH = {
  "root": '**/*',
  "assets": 'assets/**/*',
  "liquid": 'liquids/**/*',
  "css": 'assets/stylesheets/**/*',
  "js": 'assets/javascripts/**/*',
  "sass": 'assets/sass/**/*.scss',
  "images":  'assets/images/**/*',
  "self_js": 'assets/javascripts',
  "self_sass": 'assets/sass',
  "self_images": 'assets/images',
  "self_css": 'assets/stylesheets',
  "self_liquid": 'liquids',
  "output_root": `${output_folder}`,
  "output_js": `${output_folder}/public/javascripts`,
  "output_rawjs": `${output_folder}/public/javascripts_raw`,
  "output_css": `${output_folder}/public/stylesheets`,
  "output_sass": `${output_folder}/public/sass`,
  "output_images": `${output_folder}/public/images`,
  "output_liquid": `${output_folder}/`,
}

/* HELPER FUNCTIONS */

const pathHelper = ((eventPath, fileType) => {

  let output;

  switch(fileType) {
    case 'liquids':
      output = PATH.output_root;
      break;
    case 'sass':
      output = PATH.output_css;
      break;
    case 'javascripts':
      output = PATH.output_js;
      break;
    case 'images':
      output = PATH.output_images;
      break;
    case 'output_sass':
      fileType = 'sass';
      output = PATH.output_sass;
      break;
    default:
      console.log("Nenhum filetype informado");
      return;
      break;
  }

  let path = eventPath.split(fileType);

  if (CONFIGS.isWindows) {
    console.log(path[1]);
    path = backwardsToFowardslash(path[1]);
    console.log(path);
  } else {
    path = path[1];
  }

  let slashCount = path.split('/').length - 1;

  if (slashCount == 1) {
    return path = output;
  } else {
    let index = path.lastIndexOf('/');
    return path = output + (path.substr(0, index));
  }
});

const selfPathHelper = ((eventPath, fileType) => {
  let output;

  switch(fileType) {
    case 'liquids':
      output = PATH.self_liquids;
      break;
    case 'sass':
      output = PATH.self_css;
      break;
    case 'javascripts':
      output = PATH.self_js;
      break;
    case 'images':
      output = PATH.self_images;
      break;
    default:
      console.log("Nenhum filetype informado");
      return;
      break;
  }

  let path = eventPath.split(fileType);

  if (CONFIGS.isWindows) {
    console.log(path[1]);
    path = backwardsToFowardslash(path[1]);
    console.log(path[1]);
  } else {
    path = path[1];
  }

  let slashCount = path.split('/').length - 1;

  if (slashCount == 1) {
    return path = output;
  } else {
    let index = path.lastIndexOf('/');
    return path = output + (path.substr(0, index));
  }
});

const addZero = (i) => {
  if (i < 10) {
    i = "0" + i;
  }
  return i;
}

const getTime = () => {
    var d = new Date();
    var h = addZero(d.getHours());
    var m = addZero(d.getMinutes());
    var s = addZero(d.getSeconds());
    return  h + ":" + m + ":" + s;
}



/* BASE TASKS */

gulp.task('sass', () => {
  return gulp.src(PATH.sass)
    .pipe(gulp.dest(PATH.output_sass))
    .pipe(sass({outputStyle: 'compressed'})
      .on('error', sass.logError))
    .pipe(gulp.dest(PATH.self_css))
    .pipe(gulp.dest(PATH.output_css));
});

gulp.task('build-img', () => {

  return gulp.src(PATH.images)
    .pipe(imagemin())
    .pipe(gulp.dest(PATH.output_images));
});


gulp.task('inlinesource', () => {
  return gulp.src(PATH.liquid)
    .pipe(inlinesource())
    .pipe(gulp.dest(PATH.output_liquid));
});



/* WATCHER */

gulp.task('dev', () => {
  gulp.watch(PATH.sass).on('change', event => {

    console.log("["+ getTime() +"] Sass alterado em:", event.path);

    let output_path = pathHelper(event.path, 'sass');
    let self_path = selfPathHelper(event.path, 'sass');
    let sass_path = pathHelper(event.path, 'output_sass');
    console.log(sass_path);

    return gulp.src(event.path)
      .pipe(gulp.dest(sass_path)) //arrumar a gambiarra depois
      .pipe(sass({outputStyle: 'compressed'})
        .on('error', sass.logError))
      .pipe(autoprefixer({
          browsers: ['last 50 versions'],
          cascade: false
      }))
      .pipe(cleanCSS({compatibility: 'ie8'}))
      .pipe(gulp.dest(output_path))
      .pipe(gulp.dest(self_path));
  });

  gulp.watch(PATH.css, ['inlinesource']);

  gulp.watch(PATH.js).on('change', event => {
    console.log("["+ getTime() +"] Javascript alterado em:", event.path);

    let path = pathHelper(event.path, 'javascripts');

    return gulp.src(event.path)
      .pipe(gulp.dest(PATH.output_rawjs)) //falta dinamizar o caminho do output_rawjs
      .pipe(terser())
        .on('error', function(err) {
          console.error('Error in terser task', err.toString());
        })
      .pipe(gulp.dest(path));
  });

  gulp.watch(PATH.liquid).on('change', event => {

    let path = pathHelper(event.path, 'liquids');

    console.log("["+ getTime() +"] Liquid alterado em:", path);

    gulp.src(event.path)
      .pipe(inlinesource())
      .pipe(gulp.dest(path));
  });
});
