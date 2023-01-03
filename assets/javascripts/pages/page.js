const Page = {
    tabsAtendimento: function(){
        // Se descomentar essa parte a primeira tab iniciará aberta
        var  tabContainer = $('[open-tab]').first().closest(".accordion")
        var tabContent = $(tabContainer).first().find(".content")
        var handle = $('[open-tab]').first();

        $(tabContent).slideToggle();
        $(handle).toggleClass("open");

        $('[open-tab]').on('click', function() {
            var  tabContainer = $(this).closest(".accordion")
            var tabContent = $(tabContainer).find(".content")
            var handle = $(this);
    
            $(tabContent).slideToggle();
            $(handle).toggleClass("open");
        })
    },
    init: function () {
      this.tabsAtendimento();
    },
  };
  
  window.addEventListener('DOMContentLoaded', () => {
    Page.init();
  })
  