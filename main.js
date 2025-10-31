console.log('#8. JavaScript homework example file')

/*
 * #1
 *
 * Задача: Створення та додавання DOM-елемента до вказаного контейнера
 * Мета: Розробити функцію createDomElement, яка приймає назву тега, текстовий вміст та контейнер, до якого потрібно додати новий елемент. Функція створює новий елемент з вказаним тегом та текстовим вмістом і додає цей елемент до заданого контейнера.
 *
 * Вимоги:
 * 1. Функція має приймати три параметри:
 *    - tagName - рядок, що вказує на назву тега нового елемента.
 *    - textContent - рядок, що вказує на текстовий вміст нового елемента.
 *    - container - DOM-елемент, до якого буде додано новий створений елемент.
 * 2. Функція має створити новий DOM-елемент з вказаним тегом і текстовим вмістом.
 * 3. Створений елемент має бути доданий до вказаного контейнера.
 * 4. Функція повертає посилання на створений елемент, що дозволяє подальшу взаємодію з ним.
 * 5. Функція має бути експортована для використання в інших модулях та тестування.
 */

export function createDomElement(tagName, textContent, container) {
  // Створюємо новий елемент з вказаним тегом
  const element = document.createElement(tagName);
  
  // Встановлюємо текстовий вміст
  element.textContent = textContent;
  
  // Додаємо створений елемент до контейнера
  container.appendChild(element);
  
  // Повертаємо посилання на створений елемент
  return element;
}

// Демонстрація використання функції
const container = document.body; // В якості прикладу використовуємо body як контейнер
const newParagraph = createDomElement('p', 'This paragraph has been added to the specified container.', container);
console.log(newParagraph);
console.log('------------------------------------------------------------------');

/*
 * #2
 *
 * Задача: Встановлення cookie з корисною інформацією на 10 секунд
 * Мета: Розробити функцію setUserInfoCookie, яка встановлює cookie з ім'ям userInfo та значенням у форматі "ключ=значення", яке зберігає корисну інформацію про користувача (наприклад, обрану мову інтерфейсу) та має термін дії 10 секунд. Значення cookie повинно бути відповідно закодовано для безпечного зберігання у веб-браузері.
 *
 * Вимоги до функції:
 *
 * 1. Функція приймає два аргументи: key (назва інформаційного параметра) та value (значення параметра).
 * 2. Функція кодує значення параметра для коректного зберігання у cookie.
 * 3. Функція встановлює cookie userInfo з закодованим значенням "ключ=значення" та встановлює термін його дії на 10 секунд.
 * 4. При встановленні cookie, функція виводить інформаційне повідомлення у консоль про успішне зберігання даних.
 */

// setUserInfoCookie.js

export function setUserInfoCookie(key, value) {
  // Кодуємо ключ та значення для безпечного зберігання
  const encodedKey = encodeURIComponent(key);
  const encodedValue = encodeURIComponent(value);
  
  // Формуємо значення cookie у форматі "ключ=значення"
  const cookieValue = `${encodedKey}=${encodedValue}`;
  
  // Встановлюємо термін дії на 10 секунд
  const expirationDate = new Date();
  expirationDate.setTime(expirationDate.getTime() + 10 * 1000); // 10 секунд = 10000 мілісекунд
  
  // Формуємо строку cookie з терміном дії
  document.cookie = `userInfo=${encodeURIComponent(cookieValue)}; expires=${expirationDate.toUTCString()}; path=/`;
  
  // Виводимо інформаційне повідомлення у консоль
  console.log(`Cookie "userInfo" успішно збережено з даними: ${key}=${value}. Термін дії: 10 секунд.`);
}

// Демонстрація використання функції
setUserInfoCookie('language', 'en');

// Додаткові приклади
setUserInfoCookie('theme', 'dark');
setUserInfoCookie('userName', 'Mykola Grynevych');

// Для перевірки останього встановленого cookie:
console.log('Поточні cookies:', document.cookie);
console.log('------------------------------------------------------------------');

/*
 * #3
 *
 * Задача: Робота з sessionStorage для зберігання та отримання даних користувача
 * Мета: Створити дві функції, saveUserInfo і getUserInfo, для взаємодії з sessionStorage. Перша функція повинна зберігати інформацію про користувача, а друга - отримувати її. Крім того, обидві функції повинні виводити відповідні повідомлення у консоль про успішне збереження або отримання даних.
 *
 * Вимоги до saveUserInfo:
 *
 * 1. Функція приймає два параметри: ключ (key) та значення (value).
 * 2. Зберігає пару ключ-значення в sessionStorage.
 * 3. Виводить у консоль повідомлення формату "Saved key: value".
 *
 * Вимоги до getUserInfo:
 *
 * 1. Функція приймає один параметр: ключ (key).
 * 2. Отримує значення за вказаним ключем з sessionStorage.
 * 3. Виводить у консоль повідомлення формату "Retrieved key: value", де value - це значення, отримане з sessionStorage.
 * 4. Повертає значення отримане з sessionStorage.
 */

export function saveUserInfo(key, value) {
  // Зберігаємо пару ключ-значення в sessionStorage
  sessionStorage.setItem(key, value);
  
  // Виводимо повідомлення про успішне збереження
  console.log(`Saved ${key}: ${value}`);
}

export function getUserInfo(key) {
  // Отримуємо значення за ключем з sessionStorage
  const value = sessionStorage.getItem(key);
  
  // Виводимо повідомлення про отримання даних
  console.log(`Retrieved ${key}: ${value}`);
  
  // Повертаємо отримане значення
  return value;
}

// Демонстрація використання функцій
saveUserInfo('username', 'JohnDoe'); // Saved username: JohnDoe
console.log(getUserInfo('username')); // Retrieved username: JohnDoe, потім виведе: JohnDoe

// Додаткові приклади
saveUserInfo('email', 'john@example.com'); // Saved email: john@example.com
saveUserInfo('theme', 'dark'); // Saved theme: dark

console.log(getUserInfo('email')); // Retrieved email: john@example.com
console.log(getUserInfo('theme')); // Retrieved theme: dark
console.log(getUserInfo('nonexistent')); // Retrieved nonexistent: null
