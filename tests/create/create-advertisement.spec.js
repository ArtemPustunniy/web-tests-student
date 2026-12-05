import { test, expect } from '../../fixtures/auth.fixture.js';
import { uniqueAdvertisement } from '../../helpers/advertisements.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { MyAdvertisementsPage } from '../../pages/myAdvertisementsPage.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { AdvertisementPage } from '../../pages/advertisementPage.js';
import { LoginPage } from '../../pages/loginPage.js';

test('C1: пользователь публикует объявление и видит его во всех разделах', async ({ authedPage, adManager }) => {
  const data = uniqueAdvertisement();
  const createPage = new CreateAdvertisementPage(authedPage);
  const mainPage = new MainPage(authedPage);
  const myAdvertisementsPage = new MyAdvertisementsPage(authedPage);
  const catalogPage = new CatalogPage(authedPage);
  const advertisementPage = new AdvertisementPage(authedPage);

  await createPage.open('/advertisements/create');
  await createPage.fill(data);
  const createResponsePromise = authedPage.waitForResponse(response =>
    response.url().endsWith('/api/v1/advertisement') && response.request().method() === 'POST');
  await createPage.submit();
  const createResponse = await createResponsePromise;
  expect(createResponse.status(), 'создание объявления должно вернуть 201').toBe(201);
  const createdAdvertisement = await createResponse.json();
  adManager.track(createdAdvertisement.id);

  await mainPage.openProfile();
  await mainPage.openMyAdvertisements();
  await expect(myAdvertisementsPage.titleInCard(data.title), 'объявление отсутствует в профиле')
    .toHaveText(data.title);

  await catalogPage.open();
  await catalogPage.search(data.title);
  const catalogCard = catalogPage.cardByTitle(data.title);
  await expect(catalogPage.titleInCard(data.title), 'объявление отсутствует в результатах поиска')
    .toHaveText(data.title);
  await expect(catalogCard.locator('a'), 'карточка должна вести на созданное объявление')
    .toHaveAttribute('href', `/advertisements/${createdAdvertisement.id}`);
  await catalogPage.openCard(data.title);

  await expect(advertisementPage.title, 'название на странице объявления не совпало').toHaveText(data.title);
  await expect(advertisementPage.description, 'описание на странице объявления не совпало')
    .toHaveText(data.description);
  await expect(advertisementPage.price, 'цена на странице объявления не совпала').toHaveText('12 345 ₽');
  await expect(advertisementPage.quantity, 'количество на странице объявления не совпало')
    .toHaveText('В наличии 3 шт.');
  await expect(advertisementPage.photoByTitle(data.title), 'фотография объявления не отображается').toBeVisible();
});

test('C2: пустая форма показывает ошибки обязательных полей', async ({ authedPage }) => {
  const createPage = new CreateAdvertisementPage(authedPage);
  await createPage.open('/advertisements/create');

  await createPage.submit();

  await expect(createPage.form, 'форма должна остаться открытой').toBeVisible();
  await expect(authedPage, 'адрес страницы создания не должен измениться').toHaveURL(/\/advertisements\/create$/);
  await expect(createPage.titleError).toHaveText('Введите название объявления');
  await expect(createPage.descriptionError).toHaveText('Добавьте описание');
  await expect(createPage.photoError).toHaveText('Загрузите хотя бы одну фотографию');
});

test('C3: цена больше миллиона блокирует публикацию', async ({ authedPage }) => {
  const data = uniqueAdvertisement({ price: 1_000_001, quantity: undefined });
  const createPage = new CreateAdvertisementPage(authedPage);
  let createRequests = 0;
  authedPage.on('request', request => {
    if (request.url().endsWith('/api/v1/advertisement') && request.method() === 'POST') createRequests += 1;
  });
  await createPage.open('/advertisements/create');
  await createPage.fill(data);

  await createPage.submit();

  await expect(createPage.priceError).toHaveText('Цена не должна превышать 1 000 000 ₽');
  await expect(createPage.titleInput).toHaveValue(data.title);
  await expect(createPage.descriptionInput).toHaveValue(data.description);
  await expect(createPage.priceInput).toHaveValue('1000001');
  await expect(createPage.photoPreview).toHaveCount(1);
  await expect(authedPage).toHaveURL(/\/advertisements\/create$/);
  expect(createRequests, 'запрос создания не должен отправляться при невалидной цене').toBe(0);
});

test('C4: количество больше ста блокирует публикацию', async ({ authedPage }) => {
  const data = uniqueAdvertisement({ quantity: 101 });
  const createPage = new CreateAdvertisementPage(authedPage);
  let createRequests = 0;
  authedPage.on('request', request => {
    if (request.url().endsWith('/api/v1/advertisement') && request.method() === 'POST') createRequests += 1;
  });
  await createPage.open('/advertisements/create');
  await createPage.fill(data);

  await createPage.submit();

  await expect(createPage.quantityError).toHaveText('Количество не должно превышать 100');
  await expect(createPage.titleInput).toHaveValue(data.title);
  await expect(createPage.descriptionInput).toHaveValue(data.description);
  await expect(createPage.priceInput).toHaveValue(String(data.price));
  await expect(createPage.quantityInput).toHaveValue('101');
  await expect(createPage.photoPreview).toHaveCount(1);
  await expect(authedPage).toHaveURL(/\/advertisements\/create$/);
  expect(createRequests, 'запрос создания не должен отправляться при невалидном количестве').toBe(0);
});

test('C5: гостя со страницы создания переводит на вход', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/advertisements/create');

  await expect(page, 'гость должен быть перенаправлен на страницу входа').toHaveURL(/\/auth\/login$/);
  await expect(loginPage.heading).toBeVisible();
});
