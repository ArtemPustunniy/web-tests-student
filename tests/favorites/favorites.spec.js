import { test, expect } from '../../fixtures/auth.fixture.js';
import { uniqueAdvertisement } from '../../helpers/advertisements.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('F1: избранное нового гостя пусто', async ({ page }) => {
  const favoritesPage = new FavoritesPage(page);

  await favoritesPage.open('/favorites');

  await expect(favoritesPage.heading).toHaveText('Избранное');
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await expect(favoritesPage.cards, 'у нового гостя не должно быть карточек').toHaveCount(0);
});

test('F2: гость добавляет объявление в избранное', async ({ page, adManager }) => {
  const advertisement = await adManager.create(uniqueAdvertisement());
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  await catalogPage.search(advertisement.title);

  await catalogPage.favoriteButton(advertisement.title).click();

  await expect(catalogPage.favoriteButton(advertisement.title)).toHaveAttribute('aria-pressed', 'true');
  await favoritesPage.open('/favorites');
  const favoriteCard = favoritesPage.cardByTitle(advertisement.title);
  await expect(favoritesPage.titleInCard(advertisement.title)).toHaveText(advertisement.title);
  await expect(favoriteCard.locator('a')).toHaveAttribute('href', `/advertisements/${advertisement.id}`);
});

test('F3: избранное гостя сохраняется после обновления страницы', async ({ page, adManager }) => {
  const advertisement = await adManager.create(uniqueAdvertisement());
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  await catalogPage.search(advertisement.title);
  await catalogPage.favoriteButton(advertisement.title).click();
  await favoritesPage.open('/favorites');

  await page.reload();

  await expect(favoritesPage.titleInCard(advertisement.title)).toHaveText(advertisement.title);
  await expect(favoritesPage.favoriteButton(advertisement.title)).toHaveAttribute('aria-pressed', 'true');
});

test('F4: гость удаляет объявление из избранного', async ({ page, adManager }) => {
  const advertisement = await adManager.create(uniqueAdvertisement());
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  await catalogPage.search(advertisement.title);
  await catalogPage.favoriteButton(advertisement.title).click();
  await favoritesPage.open('/favorites');

  await favoritesPage.favoriteButton(advertisement.title).click();

  await expect(favoritesPage.cardByTitle(advertisement.title)).toHaveCount(0);
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await catalogPage.open();
  await catalogPage.search(advertisement.title);
  await expect(catalogPage.favoriteButton(advertisement.title)).toHaveAttribute('aria-pressed', 'false');
});

test('F5: поиск по избранному скрывает и возвращает две карточки', async ({ page, adManager }) => {
  const firstAdvertisement = await adManager.create(uniqueAdvertisement({ title: `Alpha-${Date.now()}` }));
  const secondAdvertisement = await adManager.create(uniqueAdvertisement({ title: `Beta-${Date.now()}` }));
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  for (const advertisement of [firstAdvertisement, secondAdvertisement]) {
    await catalogPage.search(advertisement.title);
    await catalogPage.favoriteButton(advertisement.title).click();
    await expect(catalogPage.favoriteButton(advertisement.title)).toHaveAttribute('aria-pressed', 'true');
  }
  await favoritesPage.open('/favorites');

  await favoritesPage.search('слово-которого-точно-нет');

  await expect(favoritesPage.cards).toHaveCount(0);
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await favoritesPage.clearSearch();
  for (const advertisement of [firstAdvertisement, secondAdvertisement]) {
    await expect(favoritesPage.titleInCard(advertisement.title)).toHaveText(advertisement.title);
    await expect(favoritesPage.favoriteButton(advertisement.title)).toHaveAttribute('aria-pressed', 'true');
  }
});
