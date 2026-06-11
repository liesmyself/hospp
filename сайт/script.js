// при нажатии на кнопку показываем сообщение
var btn = document.querySelector('.btn');
if (btn) {
  btn.addEventListener('click', function() {
    console.log('Переход на страницу расписания');
  });
}
