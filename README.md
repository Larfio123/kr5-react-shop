# Линия | SPA интернет-магазина на React

[Открыть магазин](https://larfio123.github.io/kr5-react-shop/) · [Перейти в каталог](https://larfio123.github.io/kr5-react-shop/#/catalog)

**КР №5. React SPA интернет-магазина**  
Габараев Ринат Зурабович, ЭФБО-06-25  
Дисциплина «Фронтенд и бэкенд разработка»

«Линия» - учебный магазин мебели, света и декора. Из [КР №4](https://github.com/Larfio123/kr4-js-shop) взяты предметная область, фирменный знак и фотографии. В этой версии React обновляет содержимое одной HTML-страницы. Пользователь может собрать заказ из нескольких предметов или попросить помощи с выбором.

## Запуск

Нужны Node.js (22.12+ из ветки 22 или более новая совместимая версия) и npm. В терминале из папки с package.json выполните

```bash
npm install
npm run dev
```

Перейдите по адресу Local из терминала. Для точного воспроизведения версий из package-lock.json вместо npm install можно выполнить npm ci. Для остановки сервера нажмите Ctrl+C.

| Команда | Результат |
| --- | --- |
| `npm test` | Тесты каталога, расчётов и валидации |
| `npm run lint` | Статическая проверка кода |
| `npm run build` | Сборка в dist |
| `npm run preview` | Предпросмотр после сборки |

## Навигация

React Router сопоставляет URL с компонентом внутри App. При разработке BrowserRouter использует обычные пути. В сборке HashRouter хранит путь после #, поэтому GitHub Pages открывает index.html даже при обновлении вложенной страницы. Ветка main содержит исходники, gh-pages содержит сборку.

| Путь | Страница и назначение |
| --- | --- |
| / | HomePage, подборка недели и слайдер |
| /catalog | CatalogPage, все товары |
| /catalog/:productId | ProductPage, характеристики и действия с товаром |
| /favorites | CatalogPage в режиме избранного |
| /cart | CartPage, количество и итог заказа |
| /order | OrderPage, заявка на товар, корзину или консультацию |
| /contacts | ContactsPage, условия доставки и помощь |
| * | NotFoundPage, неизвестный путь |

## Устройство проекта

- `src/main.jsx` подключает React, маршрутизатор и стили. В `src/App.jsx` находятся маршруты, шапка и подвал.
- `src/pages/` содержит страницы. Они получают общее состояние магазина через props.
- `src/components/` содержит Header и Brand для навигации, CatalogControls для фильтров, ProductList для списка, ProductCard для карточки, Bill для расчётов, FormField для полей и LoadState для загрузки и ошибки.
- `src/hooks/` содержит useProducts для запросов, useShop для корзины и избранного, useStoredState для связи с localStorage.
- `src/utils/` отделяет правила проверки формы и вычисления от JSX. В `tests/shop.test.js` они проверяются через node:test.
- `src/index.css` задаёт базовые стили, `src/App.css` описывает компоненты и адаптивную сетку, `src/fonts.css` подключает локальные Lora и Manrope. Иконки взяты из lucide-react.

## Данные и API

В `public/products.json` восемь объектов. У каждого есть числовой id, название title, цена price в рублях, категория category, основа имени изображения image, описание description, материал material, размер size и признак наличия isAvailable. Товар под заказ можно включить в заявку.

В `src/api/productsApi.js` функция getProducts загружает JSON через fetch, проверяет HTTP-статус, поля и уникальность id. getProductById возвращает один объект или null. Для подключения сервера можно заменить эти функции запросами GET /api/products и GET /api/products/:id, сохранив формат ответа и обработку отсутствующего товара. useProducts отменяет устаревшие запросы через AbortController.

## Каталог и заявка

Поиск убирает пробелы по краям и сравнивает названия без учёта регистра. Фильтры категории и наличия применяются одновременно. Сортировка меняет копию списка, полученную через filter. Параметры q, category, stock и sort сохраняются в URL. Ссылка «В каталог» из карточки восстанавливает выборку.

Поля формы управляются состоянием React. Проверяются имя, почта, российский телефон, выбор темы и согласие. Для консультации нужен вопрос. Длина текста ограничена 500 символами. Ошибки связаны с полями через aria-describedby, фокус переходит к первой ошибке. После успешной проверки кнопка временно блокируется, затем форма и черновик очищаются. Это имитация отправки без передачи данных на сервер. Используйте вымышленные контакты.

## Дополнительные возможности и проверка

| Сценарий | Как проверить |
| --- | --- |
| Корзина и скидка | Добавьте Luma и Sora. Из 51 300 ₽ вычитается 5 130 ₽. Измените количество или удалите кресло. При сумме ниже 30 000 ₽ скидка исчезнет. |
| Сохранение | Нажмите сердце, обновите страницу и откройте избранное. Ключи line5-cart и line5-favorites сохраняют количество и выбранные id. |
| Черновик | Заполните часть формы и обновите страницу. Ключ line5-draft хранит поля кроме согласия. Кнопка очистки удаляет запись. |
| Фильтры | Введите «лампа», выберите «В наличии». Останется Luma. В категории «Декор» появится предложение сбросить фильтры. |
| Ошибки маршрутов | /catalog/1 открывает Luma, /catalog/999 сообщает об отсутствии товара, /unknown-page показывает общую страницу 404. |
| Загрузка | В DevTools включите медленную сеть для просмотра каркаса карточек. Заблокируйте products.json и перейдите в каталог. Снимите блокировку и нажмите «Повторить загрузку». |
| Адаптивность | На ширине 360 px откройте меню, закройте его по Escape, проверьте форму и корзину. У изображений три размера WebP, браузер выбирает файл по srcset и sizes. |

## Фотографии

- Вазы Kira - [Chloe Bolton](https://unsplash.com/photos/ceramic-vases-on-wooden-surface-R0qthXq3jec).
- Скамья Alto - [Callum Shaw](https://unsplash.com/photos/rectangular-brown-and-black-wooden-chair-Se-KWWW19mA).
- Лампа Luma - [Christian Mackie](https://unsplash.com/photos/table-lamp-on-desk-inside-room-lDlU1zbjGQA).
- Лампа Luma Graphite - [Christopher Jolly](https://unsplash.com/photos/black-table-lamp-on-nightstand-GqbU78bdJFM).
- Кресло Sora - [Fujiphilm](https://unsplash.com/photos/a-green-armchair-sits-in-a-colorful-room-with-artwork-jEUnzt9DvgM).
- Кресло Sora Sand - [Costa Live](https://unsplash.com/photos/modern-living-room-with-beige-chairs-and-coffee-table-nTs44XIyz7s).
- Кружка Mori - [Krisztina Papp](https://unsplash.com/photos/red-ceramic-mug-6_GOv1_h7ac).
- Органайзер Nook - [Zoshua Colah](https://unsplash.com/photos/a-bamboo-pencil-holder-with-pens-and-markers-2vrbec8atp0).
