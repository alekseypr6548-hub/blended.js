/*Task-1*/
// Напишіть скрипт, який для об'єкту user, послідовно:
// 1 - додасть поле mood зі значенням 'happy',
// 2 - замінить hobby на 'skydiving',
// 3 - замінить значення premium на false,
// 4 - виведе зміст об'єкта user у форматі
// '<ключ>:<значення>' використовуя Object.keys() та for...of

// const user = {
//     name: "John",
//     age: 20,
//     hobby: "tenis",
//     premium: true,
//   };

const user = {
    name: "John",
    age: 20,
    hobby: "tenis",
    premium: true,
};

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;

const keys = Object.keys(user);
for (const key of keys) {
    console.log(`${key}:${user[key]}`);
}

console.log(user);

/*Task-2*/
// Є об'єкт, в якому зберігаються зарплати команди
// Напишіть код для додавання усіх зарплат та
// збережіть його результат в змінній sum.
// Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//     Mango: 100,
//     Poly: 160,
//     Ajax: 1470,
//   };

/*Task-3*/
// Напишіть функцію getProperty(obj, key),
// яка повертає значення властивості за ключем.
// Якщо такої властивості немає,
// поверніть undefined.

// const product = {
//   name: "Phone",
//   price: 15000,
//   color: "white",
// };

/*Task-4*/
// Напишіть функцію updateProperty(obj, key, value),
// яка змінює значення властивості.
// Якщо властивості немає,
// додайте її до об'єкта.

// const user = {
//   name: "Alex",
//   age: 20,
// };

/*Task-5*/
// Напишіть функцію getStringValues(obj),
// яка повертає новий масив,
// що містить тільки рядкові значення об'єкта.

// const data = {
//   name: "Alex",
//   age: 25,
//   city: "Kyiv",
//   isOnline: true,
//   score: 100,
// };

/*Task-6*/
// Напишіть функцію invertObject(obj),
// яка міняє місцями ключі та значення об'єкта.
// Наприклад: { a: 1 } повинно стати { 1: "a" }.

// const colors = {
//   red: "ff0000",
//   green: "00ff00",
//   blue: "0000ff",
// };

/*Task-7*/
// Напишіть функцію getEmptyValues(obj),
// яка повертає масив ключів властивостей,
// значення яких дорівнює null,
// undefined або порожньому рядку.

// const user = {
//   name: "Alex",
//   email: "",
//   age: null,
//   city: "Kyiv",
//   phone: undefined,
// };

/*Task-8*/
// Напишіть функцію findKeyByValue(obj, value),
// яка знаходить та повертає ключ,
// значення якого дорівнює переданому value.
// Якщо значення не знайдено, поверніть null.

// const user = {
//   name: "Alex",
//   city: "Kyiv",
//   country: "Ukraine",
//   hobby: "football",
// };

/*Task-9*/
// Напишіть функцію filterObject(obj, keys),
// яка повертає новий об'єкт,
// що містить тільки властивості,
// ключі яких є в масиві keys.

// const user = {
//   name: "Alex",
//   age: 25,
//   city: "Kyiv",
//   email: "alex@gmail.com",
//   hobby: "football",
// };

// const keys = ["name", "email", "age"];

/*Task-10*/
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'

/*Task-11*/
// Напишіть функцію calcTotalPrice(fruits, fruitName),
// яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// Функція рахує і повертає загальну вартість фрукта
// з таким ім'ям, ціною та кількістю з об'єкта.

// Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою
// назвою фрукта, це також треба урахувати.

// const fruits = [
//     { name: "Яблуко", price: 45, quantity: 7 },
//     { name: "Апельсин", price: 60, quantity: 4 },
//     { name: "Банан", price: 125, quantity: 8 },
//     { name: "Груша", price: 350, quantity: 2 },
//     { name: "Виноград", price: 440, quantity: 3 },
//     { name: "Банан", price: 125, quantity: 3 },
//   ];

// -------------------------------- 5

/**
 * Напиши скрипт, який для об'єкта user, послідовно:
 * - додає поле mood зі значенням 'happy'
 * - замінює значення hobby на 'skydiving'
 * - замінює значення premium на false
 * - виводить вміст об'єкта user у форматі ключ:значення використовуючи Object.keys() та for...of
 */

// const user = {
//   name: "Alice",
//   age: 20,
//   hobby: "html",
//   premium: true,
// };

// const user2 = {
//     name: "Petya",
//     age: 30,
//     hobby: "css",
//     premium: true
// }

// user.mood = "happy";
// user.hobby = "skydiving";
// user.premium = false;

// const keys = Object.keys(user);

// for(const key of keys) {
//     console.log(`${key}: ${user[key]}`);
// }


// function foo(obj) { // const obj = user // http://my-pc/1
//     obj.mood = "happy";
//     obj.hobby = "skydiving";
//     obj.premium = false;

//     const keys = Object.keys(obj);

//     for(const key of keys) {
//         console.log(`${key}: ${obj[key]}`); // {name: alice}.
//     }  
// }

// foo(user);
// // foo(user2);

// console.log(user);







/**
 * У нас є об'єкт, де зберігаються зарплати нашої команди. Напишіть код для
 * підсумовування всіх зарплат і збережіть результат у змінній sum.
 * Повинно вийти 390. Якщо об'єкт salaries порожній, то результат має бути 0.
 */


// const salaries = {
//     alice: 130,
//     petya: 100,
//     yura: 160
// }

// function summa(obj) {
//     let sum = 0;
//     const values = Object.values(obj);
    
//     for(const value of values) {
//         sum += value;
//     }
//     return sum;
// }

// const res = summa(salaries);
// console.log(`Result: ${res}`);


// const obj = {
//    "Алжирський динар": 0.32823,
//    "Австралійський долар": 30.0404,
//    "Канадський долар": 31.6095,
//    "Чеська крона": 2.02,
//    "Гонконгівський долар": 5.7501
// }


// const keys = Object.keys(obj);

// for(const key of keys) {
//     console.log(`${key}: ${obj[key]}`);
// }


const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

/*
 * Кожна транзакція це об'єкт із властивостями: id, type та amount
 */

const account = {
  // Поточний баланс рахунку
  balance: 0,

  // Історія транзакцій
  transactions: [],

  /*
   * Метод створює та повертає об'єкт транзакції.
   * Приймає суму та тип транзакції.
   */
  createTransaction(amount, type) {
    const obj = { id: amount, amount, type };
    return obj;
  },

  /*
   * Метод, що відповідає за додавання суми до балансу.
   * Приймає суму транзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його до історії транзакцій
   */
  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
  },

  /*
   * Метод, що відповідає за зняття суми з балансу.
   * Приймає суму транзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його до історії транзакцій.
   *
   * Якщо amount більше ніж поточний баланс, виводь повідомлення
   * про те, що зняття такої суми не можливе, недостатньо коштів.
   */
  withdraw(amount) {
    if(this.balance < amount) {
      console.log("зняття такої суми не можливе, недостатньо коштів");
      return;
    }

    this.balance -= amount;
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
  },

  /*
   * Метод повертає поточний баланс
   */
  getBalance() {
    return this.balance;
  },

  /*
   * Метод шукає та повертає об'єкт транзакції по id
   */
  getTransactionDetails(id) {
    for(const item of this.transactions) {
      if(item.id === id) {
        return item;
      }
    }

    return "Not found";
  },

  /*
   * Метод повертає кількість коштів
   * певного типу транзакції з усієї історії транзакцій
   */
  getTransactionTotal(type) {
    let sum = 0;

    for(const transaction of this.transactions) {
      if(transaction.type === type) {
        sum += transaction.amount;
      }
    }

    return sum;
  },
};
account.deposit(200);
account.deposit(300);

account.withdraw(100);

console.log(account.getTransactionTotal(Transaction.WITHDRAW)); // 200 (или 100, если transactions был пустым)
console.log(account.transactions); // Выведет весь массив объектов транзакций
console.log(account.getBalance()); // 400


/*Task-12*/
// Напишіть функцію calculateCartTotal(cart),
// яка обчислює загальну вартість кошика.
// Кожен товар має ціну та кількість.

// const cart = {
//   apple: { price: 30, quantity: 3 },
//   banana: { price: 20, quantity: 5 },
//   orange: { price: 40, quantity: 2 },
// };

/*Task-13*/
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'

const calculator = {
  // Принимает два числа и сохраняет их как свойства текущего объекта
  read(a, b) {
    this.a = a;
    this.b = b;
  },
  // Проверяет, заданы ли оба свойства (вернет true, если оба не undefined, иначе false)
  exist() {
    return this.a !== undefined && this.b !== undefined;
  },
  // Возвращает сумму сохраненных значений
  sum() {
    // Вызываем метод exist() через this; если свойств нет — возвращаем сообщение из условия
    if (!this.exist()) {
      return "No such propeties";
    }
    // Если проверка пройдена — складываем и возвращаем результат
    return this.a + this.b;
  },
  // Возвращает произведение сохраненных значений
  mult() {
    // Проверяем наличие свойств перед умножением
    if (!this.exist()) {
      return "No such propeties";
    }
    // Перемножаем свойства объекта и возвращаем результат
    return this.a * this.b;
  },
};

// Проверка работы методов:
console.log(calculator.sum());  // "No such propeties" (значения еще не заданы)
calculator.read(1, 2);          // Записываем a = 1, b = 2 в объект calculator
console.log(calculator.sum());  // 3
console.log(calculator.mult()); // 2



/*Task-14*/
// Напишіть функцію calcTotalPrice(fruits, fruitName),
// яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// Функція рахує і повертає загальну вартість фрукта
// з таким ім'ям, ціною та кількістю з об'єкта.

// Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою
// назвою фрукта, це також треба урахувати.

// const fruits = [
//     { name: "Яблуко", price: 45, quantity: 7 },
//     { name: "Апельсин", price: 60, quantity: 4 },
//     { name: "Банан", price: 125, quantity: 8 },
//     { name: "Груша", price: 350, quantity: 2 },
//     { name: "Виноград", price: 440, quantity: 3 },
//     { name: "Банан", price: 125, quantity: 3 },
//   ];


/* Task-15 */
// Створіть об'єкт car з методами:
//
// start() - запускає автомобіль,
// stop() - зупиняє автомобіль,
// accelerate(speed) - збільшує швидкість,
// brake(speed) - зменшує швидкість,
// getSpeed() - повертає поточну швидкість,
// getStatus() - повертає статус автомобіля.
//
// Умови:
// 1. Автомобіль спочатку вимкнений.
// 2. Не можна прискорювати вимкнений автомобіль.
// 3. Швидкість не може бути меншою за 0.
// 4. Після stop() швидкість повинна дорівнювати 0.
//
// const car = {};

/* Task-16 */
// Створіть об'єкт student з методами:
//
// setGrades(math, english, physics) - зберігає три оцінки,
// getAverage() - повертає середню оцінку,
// getMinGrade() - повертає найменшу оцінку,
// getMaxGrade() - повертає найбільшу оцінку,
// isExcellent() - перевіряє, чи всі оцінки не менші за 10.
//
// Умови:
// 1. Оцінки повинні бути від 1 до 12.
// 2. Якщо оцінки не задані, методи повертають "No grades".
//
// const student = {};

/* Task-17 */
// Створіть об'єкт warehouse з методами:
//
// addProduct(name, quantity) - додає товар,
// removeProduct(name, quantity) - зменшує кількість товару,
// getQuantity(name) - повертає кількість товару,
// getTotalQuantity() - повертає загальну кількість усіх товарів,
// getProductCount() - повертає кількість різних товарів.
//
// Умови:
// 1. Кожен товар зберігається як окрема властивість об'єкта.
// 2. Якщо товар уже існує, збільшуємо його кількість.
// 3. Якщо товару немає, створюємо нову властивість.
// 4. Не можна видалити більше товару, ніж є.
// 5. Для підрахунку кількості товарів використовуйте Object.keys().
//
// const warehouse = {};

/* Task-18 */
// Створіть об'єкт parking з методами:
//
// park(carNumber) - додає автомобіль на парковку,
// leave(carNumber) - видаляє автомобіль,
// isParked(carNumber) - перевіряє наявність автомобіля,
// getFreePlaces() - повертає кількість вільних місць,
// getParkedCars() - повертає кількість автомобілів,
// getParkingInfo() - виводить інформацію про парковку.
//
// Умови:
// 1. Парковка має 5 місць.
// 2. Номер автомобіля є ключем об'єкта.
// 3. Значення властивості може бути true.
// 4. Не можна додати автомобіль, якщо парковка заповнена.
// 5. Не можна додати автомобіль, який уже припаркований.
// 6. Для підрахунку автомобілів використовуйте Object.keys().
//
// const parking = {};
/**
 * Объект parking управляет парковкой на 5 мест.
 * Номера припаркованных автомобилей хранятся как свойства самого объекта
 * в формате { "AA1234BB": true }.
 */
const parking = {
  // 1. Проверяет, находится ли автомобиль с номером carNumber на парковке
  isParked(carNumber) {
    // Преобразуем значение свойства this[carNumber] в булевый тип (true или false).
    // Если такой ключ есть, вернет true; если ключа нет (undefined), вернет false.
    return Boolean(this[carNumber]);
  },

  // 2. Возвращает текущее количество припаркованных автомобилей
  getParkedCars() {
    // По условию №6 используем Object.keys(this), чтобы получить массив всех ключей объекта.
    // Важно: так как методы объекта (park, leave и др.) тоже являются ключами объекта parking,
    // мы вычитаем их количество (6 методов), чтобы получить только количество машин!
    const totalKeys = Object.keys(this).length;
    const methodsCount = 6;
    return totalKeys - methodsCount;
  },

  // 3. Возвращает количество свободных мест (всего мест 5 по условию №1)
  getFreePlaces() {
    return 5 - this.getParkedCars();
  },

  // 4. Добавляет автомобиль на парковку
  park(carNumber) {
    // Условие №4: нельзя добавить авто, если свободных мест нет
    if (this.getFreePlaces() === 0) {
      console.log("Парковка заполнена! Свободных мест нет.");
      return;
    }

    // Условие №5: нельзя добавить авто, которое уже стоит на парковке
    if (this.isParked(carNumber)) {
      console.log(`Автомобиль ${carNumber} уже припаркован.`);
      return;
    }

    // Условия №2 и №3: записываем номер авто как динамический ключ объекта со значением true
    this[carNumber] = true;
    console.log(`Автомобиль ${carNumber} успешно припаркован.`);
  },

  // 5. Удаляет автомобиль с парковки
  leave(carNumber) {
    // Проверяем, есть ли вообще такая машина на парковке
    if (!this.isParked(carNumber)) {
      console.log(`Автомобиля ${carNumber} нет на парковке.`);
      return;
    }

    // Удаляем свойство с номером автомобиля из объекта
    delete this[carNumber];
    console.log(`Автомобиль ${carNumber} покинул парковку.`);
  },

  // 6. Выводит полную информацию о состоянии парковки
  getParkingInfo() {
    console.log(
      `Занято мест: ${this.getParkedCars()} из 5. Свободно мест: ${this.getFreePlaces()}.`
    );
  },
};

// --- БЛОК ПРОВЕРКИ ---

parking.getParkingInfo(); // Занято мест: 0 из 5. Свободно мест: 5.

parking.park("AA1111AA"); // Автомобиль AA1111AA успешно припаркован.
parking.park("BB2222BB"); // Автомобиль BB2222BB успешно припаркован.
parking.park("AA1111AA"); // Автомобиль AA1111AA уже припаркован.

console.log(parking.isParked("BB2222BB")); // true
console.log(parking.getFreePlaces());      // 3
parking.getParkingInfo();                  // Занято мест: 2 из 5. Свободно мест: 3.

parking.leave("BB2222BB"); // Автомобиль BB2222BB покинул парковку.
parking.getParkingInfo();  // Занято мест: 1 из 5. Свободно мест: 4.
