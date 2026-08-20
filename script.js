const searchInput = document.querySelector('#keyboard-search');
const searchButton = document.querySelector('#search-button');
const noResults = document.querySelector('#no-results');
const productModal = document.querySelector('#product-modal');
const modalImage = document.querySelector('#modal-product-image');
const modalName = document.querySelector('#modal-product-name');
const modalDetails = document.querySelector('#modal-product-details');
const modalExtra = document.querySelector('#modal-product-extra');
const modalCloseButton = document.querySelector('.product-modal__close');
const viewLinks = document.querySelectorAll('.view-link');
const siteViews = document.querySelectorAll('.site-view');

function normalizeSearchText(text) {
	return text
		.trim()
		.toLocaleLowerCase()
		.replace(/х/g, 'h')
		.replace(/ё/g, 'е');
}

function filterKeyboards() {
	const query = normalizeSearchText(searchInput.value);
	const keyboardItems = document.querySelectorAll('.keyboard-item');
	let visibleItems = 0;

	keyboardItems.forEach((item) => {
		const name = normalizeSearchText(item.querySelector('.product-name').textContent);
		const matches = query === '' || name.split(/\s+/).some((word) => word.startsWith(query));

		item.hidden = !matches;
		if (matches) {
			visibleItems += 1;
		}
	});

	noResults.hidden = visibleItems > 0;
}

function goToKeyboard() {
	filterKeyboards();

	const keyboardItems = document.querySelectorAll('.keyboard-item');
	const firstMatch = Array.from(keyboardItems).find((item) => !item.hidden);
	if (!firstMatch || searchInput.value.trim() === '') {
		return;
	}

	firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
	firstMatch.classList.add('search-highlight');
	setTimeout(() => firstMatch.classList.remove('search-highlight'), 1400);
}

function openProductModal(item) {
	const image = item.querySelector('img');
	const name = item.querySelector('.product-name');
	const details = item.querySelector('.product-details');

	modalImage.src = image.src;
	modalImage.alt = image.alt;
	modalName.textContent = name.textContent;
	modalDetails.textContent = details.textContent;
	const sectionType = item.closest('[data-view]')?.dataset.view;
	const extraText = {
		catalog: 'Надійна периферія з комфортним форматом для ігор і роботи.',
		mice: 'Точний сенсор, зручна форма та швидкий відгук для комфортної гри.',
		headphones: 'Комфортна посадка, якісний звук і мікрофон для командного спілкування.'
	};
	modalExtra.textContent = extraText[sectionType] || 'Якісна периферія для ігор і роботи.';
	productModal.hidden = false;
	document.body.classList.add('modal-open');
	modalCloseButton.focus();
}

function closeProductModal() {
	productModal.hidden = true;
	document.body.classList.remove('modal-open');
}

function showView(viewName) {
	siteViews.forEach((view) => {
		view.classList.toggle('is-active', view.dataset.view === viewName);
	});
	viewLinks.forEach((link) => {
		link.classList.toggle('is-active', link.dataset.viewTarget === viewName);
	});
	window.scrollTo({ top: 0, behavior: 'smooth' });
}

viewLinks.forEach((link) => {
	link.addEventListener('click', (event) => {
		event.preventDefault();
		showView(link.dataset.viewTarget);
	});
});

document.querySelectorAll('.keyboard-item').forEach((item) => {
	item.addEventListener('click', () => openProductModal(item));
	item.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openProductModal(item);
		}
	});
});

document.querySelectorAll('.product-card').forEach((item) => {
	item.addEventListener('click', () => openProductModal(item));
	item.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openProductModal(item);
		}
	});
});

modalCloseButton.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (event) => {
	if (event.target === productModal) {
		closeProductModal();
	}
});
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && !productModal.hidden) {
		closeProductModal();
	}
});

searchInput.addEventListener('input', filterKeyboards);
searchInput.addEventListener('keydown', (event) => {
	if (event.key === 'Enter') {
		event.preventDefault();
		goToKeyboard();
	}
});
searchButton.addEventListener('click', goToKeyboard);
