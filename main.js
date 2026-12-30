// Задания 1
const extrackNumbers = (str) => {
  return str.match(/\d/g)?.map(Number) || [];
};
console.log(extrackNumbers('a1fg5hj6'));

// Задание 2

const fibanacci = (a = 0, b = 1) => {
  console.log(a);

  if (a === 144) {
    return;
  }
  setTimeout(() => {
    fibanacci(b, a + b);
  }, 1000);
};
fibanacci();

// Задание 3

const getProducts = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    data.forEach((product) => {
      console.log(product.title);
    });
  } catch (error) {
    console.log('Ошибка', error);
  }
};
getProducts();

// Задание 4

const colors = document.querySelector('#colors');

colors.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    document.body.style.backgroundColor = event.target.textContent;
  }
});

// Задание 5

const menuBtn = document.querySelector('#menuBtn');
const menu = document.querySelector('#menu');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});

menu.addEventListener('click', (event) => {
  if (event.target.tagName === 'LI') {
    menu.querySelectorAll('li').forEach((item) => {
      item.classList.remove('active');
    });
    event.target.classList.add('active');
  }
});

// Задание 6

const counter = document.querySelector('#counter');

let number = 0;

const interval = setInterval(() => {
  number++;
  counter.textContent = number;
  if (number === 100) {
    clearInterval(interval);
  }
}, 1);

// Задание 7

const productContainer = document.querySelector('#products');

const getProduct = async () => {
  try {
    const response = await fetch('./products.json');
    const products = await response.json();

    const availableProducts = products.filter((product) => {
      return product.inStock === true;
    });
    availableProducts.forEach((product) => {
      productContainer.innerHTML += `
          <div class="card">
              <h2>${product.name}</h2>
              <p>Цена: $${product.price}</p>
          </div>
      `;
    });
  } catch (error) {
    console.log('Ошибка:', error);
  }
};
getProduct();

// Задание 8

const loadBtn = document.querySelector('#loadBtn');
const search = document.querySelector('#search');
const productsContainer = document.querySelector('#productSearch');

let allProducts = [];

const getsProducts = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error('Ошибка загрузки товаров');
    }
    allProducts = await response.json();
    showProducts(allProducts);
  } catch (error) {
    console.log('Ошибка:', error);
    productsContainer.textContent = 'Не удалось загрузить товары';
  }
};
const showProducts = (products) => {
  productsContainer.innerHTML = '';

  products.forEach((product) => {
    productsContainer.innerHTML += `
        <div class="card">
              <h2>${product.title}</h2>
              <p>Цена: $${product.price}</p>
              <p>Рейтинг:${product.rating.rate}</p>
          </div>
    `;
  });
};

loadBtn.addEventListener('click', () => {
  getsProducts();
});

search.addEventListener('input', () => {
  const value = search.value.toLowerCase();

  const filteredProducts = allProducts.filter((product) => {
    return product.title.toLowerCase().includes(value);
  });
  showProducts(filteredProducts);
});
