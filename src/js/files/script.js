// ===========================Прогресс бар при сколле======================
const progress = document.querySelector('.progress');
window.addEventListener('scroll', progressBar);
function progressBar(e) {
	let windowScroll = document.body.scrollTop || document.documentElement.scrollTop;
	let windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
	let persent = windowScroll / windowHeight * 100;
	progress.style.width = persent + '%';
	progress.classList.add('_scroll');
}
// ===========================Прогресс бар при сколле======================
// ===========================read more======================
let moreText = document.querySelector('.this__more');
let moreTextButton = document.querySelector('.this__btn');
if (moreTextButton) {
	moreTextButton.addEventListener("click", function (e) {
		moreTextButton.classList.toggle("_active")
		moreText.classList.toggle("_active")
		e.preventDefault();
		return false;
	}, false);
};
// ===========================read more======================
//===============================================================================//

document.addEventListener("DOMContentLoaded", function () {
	// 1. Описываем все прогресс-бары в одном массиве
	const progressSettings = [
		{ id: '#container', type: 'Circle', value: 0.80 },
		{ id: '#container-2', type: 'Circle', value: 0.75 },
		{ id: '#container-3', type: 'Circle', value: 0.60 },
		{ id: '#container-4', type: 'Line', value: 0.80 },
		{ id: '#container-5', type: 'Line', value: 0.65 },
		{ id: '#container-6', type: 'Line', value: 0.75 },
		{ id: '#container-7', type: 'Line', value: 0.25 },
		{ id: '#container-8', type: 'Line', value: 0.15 },
		{ id: '#container-9', type: 'Line', value: 0.98 },
		{ id: '#container-10', type: 'Line', value: 0.75 },
		{ id: '#container-11', type: 'Line', value: 0.50 },
		{ id: '#container-12', type: 'Line', value: 1.0 }
	];

	// Настройка наблюдателя
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				// Извлекаем экземпляр бара, сохраненный в свойстве элемента
				const bar = entry.target.progressBarInstance;
				const targetValue = entry.target.dataset.value;

				if (bar) {
					bar.animate(targetValue, { duration: 2000 });
					observer.unobserve(entry.target); // Анимация только 1 раз
				}
			}
		});
	}, { threshold: 0.2 });

	// 2. Инициализируем каждый бар из массива
	progressSettings.forEach(settings => {
		const container = document.querySelector(settings.id);
		if (!container) return;

		// Сохраняем целевое значение прямо в HTML-элемент
		container.dataset.value = settings.value;

		// Общие настройки для всех
		const options = {
			color: '#19bd9a',
			easing: 'easeOut',
			strokeWidth: settings.type === 'Circle' ? 3 : 1,
			trailColor: settings.type === 'Circle' ? '#047378' : '#e1e4e9',
			trailWidth: 1,
			svgStyle: settings.type === 'Line' ? { width: '100%', height: '100%' } : null,
			text: {
				value: '0',
				className: 'progress-text',
				style: { color: '#81868e' },
				autoStyleContainer: false
			},
			from: { color: "#19bd9a", width: 1 },
			to: { color: "#19bd9a", width: settings.type === 'Circle' ? 3 : 1 },
			step: (state, shape) => {
				shape.path.setAttribute("stroke", state.color);
				shape.path.setAttribute("stroke-width", state.width);
				const suffix = settings.type === 'Line' ? ' %' : '';
				shape.setText(Math.round(shape.value() * 100) + suffix);
			}
		};

		// Создаем экземпляр (Circle или Line)
		const bar = new ProgressBar[settings.type](settings.id, options);

		// Привязываем бар к DOM-элементу, чтобы наблюдатель мог его вызвать
		container.progressBarInstance = bar;

		// Начинаем следить за контейнером
		observer.observe(container);
	});
});



//====================isotope filter========================================
const elem = document.querySelector('.portfolio__grid');
const iso = new Isotope(elem, {
	itemSelector: '.grid-portfolio__item',
	layoutMode: 'masonry',
	persentPosition: true,
	masonry: {
		columnWidth: '.grid-portfolio__item',
		horizontalOrder: true,
	}
});
document.querySelectorAll('.nav-portfolio__link').forEach(el => {
	el.addEventListener('click', (e) => {
		// Отменяем переход
		e.preventDefault();
		let filter = e.currentTarget.dataset.filter;
		iso.arrange({ filter: `${filter}` });
	});
});
//========= Добавка активного класса на кнопки фильтра===================================================
var btnContainer = document.getElementById("myDIV");
// Сделать все кнопки с class="btn" внутри контейнера
var btns = btnContainer.getElementsByClassName("nav-portfolio__link");
// Выполните цикл по кнопкам и добавьте активный класс к текущей/нажатой кнопке
for (var i = 0; i < btns.length; i++) {
	btns[i].addEventListener("click", function () {
		var current = document.getElementsByClassName("active");
		// Если нет активного класса
		if (current.length > 0) {
			current[0].className = current[0].className.replace(" active", "");
		}
		// Добавить активный класс для текущей/нажатой кнопки
		this.className += " active";
	});
}
//============================================================
let angleMap = document.querySelector('.map__label');
if (angleMap) {
	let angleDown = document.querySelector('.map__angle');
	angleMap.addEventListener('click', function (e) {
		angleMap.classList.add('_activ');
	});
	angleDown.addEventListener('click', function (e) {
		angleMap.classList.add('_activ');
	});
}
