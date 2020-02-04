var instagram = {
    qtdPostsInstagram: 8,
    boxPosts: $('[data-posts-instagram]'),
    accessToken: $('[data-posts-instagram]').data('token-instagram'),
    urlInsta: 'https://api.instagram.com/v1/users/self/media/recent',
    username: 'vndaecommerce',
    posts: [],
    getPostsFromApi: function (callback) {
      var _this = this;
  
      $.ajax({ 
        url: _this.urlInsta, 
        type: 'get',
        dataType: 'jsonp', 
        data: {
          access_token: _this.accessToken,
          count: _this.qtdPostsInstagram
        },
      })
      .done(function(_resp) {
        callback(_resp);
      })
      .fail(function(_error) {
        //console.error(_error.responseText);
      });
    },
    getPosts: function (callback) {
      var _this = this;
  
      if (localStorage.instagramCache && _this.validateCache()) {
        //console.log("existe cache e ele é válido");
        
        var data = _this.fetchFromCache();
  
        _this.posts = data.posts;
  
        _this.renderPosts();
  
      } else {
        //console.log("nao existe cache");
  
        _this.getPostsFromApi(function (_resp) {
          _this.posts = _resp.data;
  
          var cache = {};
          cache.posts = _resp.data;
          cache.expires = _this.setValid();
          localStorage.setItem('instagramCache', JSON.stringify(cache));
          
          _this.renderPosts();
        });
      }
    },
    renderPosts: function () {
      var _this = this;
      var htmlPosts = '';
      var $boxPosts = _this.boxPosts;
  
      //console.info('init renderPosts', _this.posts);
      //console.info(typeof _this.posts, _this.posts.length);
  
      if (typeof _this.posts != 'undefined') {
        //console.info('entrou aqui');
        for (var i = 0; i < _this.posts.length; i++) {
  
          //console.info(_this.posts[i]);
  
          var altImg;
  
          if (_this.posts[i].caption != null && _this.posts[i].caption != '') {
            altImg = _this.posts[i].caption.text;
          } else {
            altImg = '';
          }
  
          htmlPosts += '<div class="image">' +
                        '<a href="' + _this.posts[i].link + '">' +
                          '<img src="' + _this.posts[i].images.low_resolution.url + '" alt="' + _this.posts[i].caption.text + '">' +
                        '</a>' +
                      '</div>';
        }
  
  
        // var cache = {};
        // cache.data = htmlPosts;
        // cache.expires = _this.setValid();
        // localStorage.setItem("instagramCache", JSON.stringify(cache));
  
        //console.info($boxPosts, htmlPosts);
  
        $boxPosts.empty();
        $boxPosts.html(htmlPosts);
        $('.instagram .post').css('height', $('.instagram .post').width());
      }
    },
    setValid: function() {
      var date = new Date();
      date.setDate(date.getDate() + 1);
  
      var formattedDate = (date.getMonth()+1) +'/'+ date.getDate() +'/'+date.getFullYear();
      return formattedDate;
    },
    todayDate: function() {
      var date = new Date();
      var formattedDate = (date.getMonth()+1)+'/'+ date.getDate() +'/'+date.getFullYear();
      return formattedDate;
    },
    fetchFromCache: function() {
      var cache = JSON.parse(localStorage.instagramCache);
      return cache;
    },
    dateDiffInDays: function(a, b) {
      var _MS_PER_DAY = 1000 * 60 * 60 * 24;
      var utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
      var utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  
      return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    },
    validateCache: function() {
  
      var cache = JSON.parse(localStorage.instagramCache);
      var today = this.todayDate();
  
      //console.log(cache.expires)
      //console.log(today)
      var a = new Date(today),
          b = new Date(cache.expires),
          difference = this.dateDiffInDays(a, b);
  
      //console.log(difference);
  
      if (difference > 0) {
        return true;
      } else {
        return false;
      }
    },
    init: function () {
      var _this = this;
  
      //console.info('init instagram');
  
      if (_this.boxPosts.length > 0) {
        //console.info('carrega o instagram');
  
        _this.boxPosts.each(function(index, el) {
          _this.getPosts(function () {
            _this.renderPosts();
          });
        });
  
        /*if (localStorage.instagramCache) {
          console.log("existe cache");
  
          if (_this.validateCache()) {
            console.log("cache valido");
  
            _this.fetchFromCache();
          } else {
              console.log("cache invalido");
  
            _this.getPosts(function () {
              _this.renderPosts();
            });
          }
        } else {
          console.log("nao existe cache");
  
          _this.getPosts(function () {
            _this.renderPosts();
          });
        }*/
      }
    }
  }
  //console.log('oieeeeeee')
  $(window).on('load', function(){
    //console.log('ready');
    instagram.init();
  });
