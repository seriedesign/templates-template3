import { setFilters } from "../components/vndaComponents";

const Tag = {
  init: function () {
    setFilters();

    $('.open-filter').on('click', function () {
      if ($('#filtros').innerHeight() > 0) {
        $('#filtros').css('height', 0);
      } else {
        $('#filtros').css(
          'height',
          $('#filtros').find('.container-fluid').innerHeight() + 50
        );
      }
    });
  },
};

window.addEventListener('DOMContentLoaded', () => {
  Tag.init();
})
