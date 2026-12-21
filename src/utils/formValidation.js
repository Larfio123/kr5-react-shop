export const emptyDraft = { name: "", email: "", phone: "", item: "", message: "" };

export function validDraft(value) {
  return value && Object.keys(emptyDraft).every((key) => typeof value[key] === "string");
}

export function validate(data, choices) {
  const errors = {};
  if (!/^[\p{L}][\p{L} '-]*\p{L}$/u.test(data.name.trim()))
    errors.name = "Укажите имя минимум из двух букв.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(data.email.trim()))
    errors.email = "Введите почту в формате name@example.ru.";
  if (!/^(\+7|8)\d{10}$/.test(data.phone.replace(/[\s()-]/g, "")))
    errors.phone = "Введите +7 или 8 и десять цифр.";
  if (!choices.includes(data.item)) errors.item = "Выберите товар или тему.";
  if (data.item === "help" && !data.message.trim()) errors.message = "Опишите, с чем нужна помощь.";
  if (data.message.length > 500) errors.message = "Сократите текст до 500 символов.";
  if (!data.consent) errors.consent = "Подтвердите согласие.";
  return errors;
}
