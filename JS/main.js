
  // نختار كل عناصر القائمة وعناصر الوجبات
  const filterItems = document.querySelectorAll('.filters_menu li');
  const menuBoxes = document.querySelectorAll('.filters-content .col-sm-6');

  filterItems.forEach(item => {
    item.addEventListener('click', () => {
      // إزالة 'active' من جميع العناصر
      filterItems.forEach(i => i.classList.remove('active'));
      // إضافة 'active' للعنصر المضغوط
      item.classList.add('active');

      const filterValue = item.getAttribute('data-filter'); // قيمة الفلترة

      menuBoxes.forEach(box => {
        if(filterValue === '*' || box.classList.contains(filterValue.slice(1))){
          box.style.display = 'block'; // إظهار العنصر
        } else {
          box.style.display = 'none'; // إخفاء العنصر
        }
      });
    });
  });




$(document).ready(function(){
  $(".client_owl-carousel").owlCarousel({
    loop: true,           // يخلي السلايدر يلف
    margin: 15,           // مسافة بين العناصر
    nav: true,            // يظهر الأسهم
    autoplay: true,       // تشغيل تلقائي
    autoplayTimeout: 3000,// كل 3 ثواني يتغيّر
    responsive: {
      0: { items: 1 },    // موبايل: عنصر واحد
      768: { items: 2 },  // تابلت: عنصرين
      1024: { items: 3 }  // كمبيوتر: 3 عناصر
    }
  });
});
