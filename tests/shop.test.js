import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { filterProducts, totals, cartLines } from "../src/utils/productUtils.js";
import { validate, emptyDraft } from "../src/utils/formValidation.js";

const products = JSON.parse(readFileSync(new URL("../public/products.json", import.meta.url), "utf8"));

test("Поиск, категория и наличие действуют вместе", () => {
  const options = { search: " ЛАМПА ", category: "Свет", stock: true };
  assert.deepEqual(
    filterProducts(products, options).map((p) => p.id),
    [1],
  );
  assert.deepEqual(filterProducts(products, { ...options, category: "Мебель" }), []);
});

test("Сортировка не меняет исходный каталог", () => {
  const result = filterProducts(products, { search: "", sort: "asc" });
  assert.equal(result[0].price, 2100);
  assert.equal(products[0].id, 1);
});

test("Скидка действует с 30 000 рублей", () => {
  const line = (price) => ({ product: { price }, quantity: 1 });
  assert.equal(totals([line(29999)]).discount, 0);
  assert.equal(totals([line(30000)]).total, 27000);
  assert.equal(totals(cartLines(products, { 1: 2, 2: 1 })).total, 57780);
  assert.equal(totals([]).total, 0);
});

test("Пустая форма и неизвестный товар отклоняются", () => {
  assert.deepEqual(Object.keys(validate(emptyDraft, ["1"])), [
    "name",
    "email",
    "phone",
    "item",
    "consent",
  ]);
  assert.ok(validate({ ...emptyDraft, item: "999" }, ["1"]).item);
});

test("Для консультации нужен вопрос, для товара комментарий необязателен", () => {
  const values = {
    name: "Иван",
    email: "test@example.org",
    phone: "+7 (900) 123-45-67",
    consent: true,
    item: "1",
    message: "",
  };
  assert.deepEqual(validate(values, ["1"]), {});
  assert.ok(validate({ ...values, item: "help" }, ["help"]).message);
  assert.ok(validate({ ...values, phone: "123" }, ["1"]).phone);
  assert.ok(validate({ ...values, email: "abc@" }, ["1"]).email);
});

test("Проверка точек и дефисов в адресе почты", () => {
  for (const email of ["a..b@example.org", "a@b..ru", "a@-example.ru", ".a@example.org"]) {
    assert.ok(validate({ ...emptyDraft, email }, []).email);
  }
  assert.equal(validate({ ...emptyDraft, email: "r.test+1@my-shop.example" }, []).email, undefined);
});
