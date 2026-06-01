const categories = [
    { title: "memes", type: "memes", image: "public/placeholder1.png" },
    { title: "fails", type: "fails", image: "public/placeholder2.jpg" },
    { title: "tweets", type: "tweets", image: "public/placeholder3.png" },
    // { title: "Graafschap College", type: "memes", image: "public/graafschap-college.png" }
];

for (let i = 0; i < 10; i++) {
    const index = Math.min(Math.floor(Math.random() * categories.length), categories.length - 1);

    const component = document.createElement('li');
    component.classList.add('mdc-image-list__item');
    component.classList.add(`category-${categories[index].type}`);
    component.addEventListener('click', () => openSheet());

    const image = document.createElement('img');
    image.classList.add('mdc-image-list__image');
    image.src = categories[index].image;
    image.title = categories[index].title;

    component.append(image);
    document.querySelector('.mdc-image-list--masonry').append(component);
}

const topAppBar = new MDCTopAppBar(document.querySelector('.mdc-top-app-bar'));
const drawer = MDCDrawer.attachTo(document.querySelector('.mdc-drawer'));
const tabBar = new MDCTabBar(document.querySelector('.mdc-tab-bar'));

document.querySelector('.mdc-drawer .mdc-list').addEventListener('click', (event) => {
    drawer.open = false;
});

document.querySelector('.mdc-top-app-bar__title').addEventListener('click', (event) => {
    let component = document.querySelector('.mdc-tab--active');
    if (component != null)
        component.classList.remove('mdc-tab--active');

    component = document.querySelector('.mdc-tab-indicator--active');
    if (component != null)
        component.classList.remove('mdc-tab-indicator--active');
});

document.body.addEventListener('MDCDrawer:closed', () => {
    document.querySelector('.main-content input, button').focus();
});

const openDrawer = () => drawer.open = true;

function clickHome() {
    resetTabScroller();
    goToCategory('*');
}

function resetTabScroller() {
    document.querySelectorAll('.mdc-tab.mdc-tab--active').forEach((component) => {
        component.classList.remove('.mdc-tab--active');
    });
}

function goToCategory(category) {
    document.querySelectorAll('.mdc-image-list__item').forEach((component) => {
        component.classList.add('hidden');
    });

    const component_class = category === '*' ? "" : `.category-${category}`;
    document.querySelectorAll(`.mdc-image-list__item${component_class}`).forEach((component) => {
        component.classList.remove('hidden');
    });
}

function openSheet() {
    const main = document.querySelector("body > main");
    if (main != null)
        main.classList.add("display-none");

    const sheet = document.querySelector(".sheet");
    if (sheet != null)
        sheet.classList.remove("sheet-out-of-view");

    const title = sheet.querySelector(".mdc-top-app-bar__title");
    if (title != null)
        title.textContent = event.target.title;

    const image = sheet.querySelector("main img");
    if (image != null)
        image.src = event.target.src;
}

function closeSheet() {
    const main = document.querySelector("body > main");
    if (main != null)
        main.classList.remove("display-none");

    const sheet = document.querySelector(".sheet");
    if (sheet != null)
        sheet.classList.add("sheet-out-of-view");
}