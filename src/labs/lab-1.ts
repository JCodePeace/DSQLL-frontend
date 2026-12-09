import description from './lab-1.md?raw'
import type { Lab } from './types'

const setup = `CREATE TABLE products (
  id       INT PRIMARY KEY,
  name     VARCHAR(50),
  category VARCHAR(30),
  price    DECIMAL(7, 2),
  stock    INT,
  country  VARCHAR(30)
);

INSERT INTO products VALUES
  (1,  'Laptop Pro 14',       'Electronics', 1299.99, 12,  'USA'),
  (2,  'Wireless Mouse',      'Electronics',   24.50, 150, 'China'),
  (3,  'Office Chair',        'Furniture',    189.00, 35,  'Poland'),
  (4,  'Standing Desk',       'Furniture',    449.00, 8,   'Poland'),
  (5,  'Notebook A5',         'Stationery',     3.20, 500, 'Ukraine'),
  (6,  'Gel Pen Set',         'Stationery',     7.90, 320, 'Ukraine'),
  (7,  'USB-C Hub',           'Electronics',   39.99, 0,   'China'),
  (8,  'Bookshelf',           'Furniture',    129.00, 3,   'Ukraine'),
  (9,  'Monitor 27',          'Electronics',  279.00, 20,  'South Korea'),
  (10, 'Desk Lamp',           'Furniture',     45.00, 60,  'China'),
  (11, 'Sticky Notes',        'Stationery',     2.50, 800, 'China'),
  (12, 'Mechanical Keyboard', 'Electronics',   89.00, 45,  'Taiwan');
`

export const lab1: Lab = {
  id: 'lab-1',
  title: 'Lab 1. Querying Data: SELECT, WHERE, ORDER BY',
  description,
  setup,
  parts: [
    {
      title: 'Part 1. Selecting columns',
      tasks: [
        {
          id: 'lab-1:task-1',
          text: 'Show the name and price of every product. *(12 rows)*',
          solution: 'SELECT name, price FROM products;',
          ordered: false
        },
        {
          id: 'lab-1:task-2',
          text: 'Show the same data, but name the columns `product` and `cost_usd`. *(12 rows)*',
          solution: 'SELECT name AS product, price AS cost_usd FROM products;',
          ordered: false
        }
      ]
    },
    {
      title: 'Part 2. Filtering with WHERE',
      tasks: [
        {
          id: 'lab-1:task-3',
          text: 'Show all columns for products in the `Furniture` category. *(4 rows)*',
          solution: `SELECT * FROM products WHERE category = 'Furniture';`,
          ordered: false
        },
        {
          id: 'lab-1:task-4',
          text: 'Find products with fewer than 10 units in stock. Show the name and stock. *(3 rows)*',
          solution: 'SELECT name, stock FROM products WHERE stock < 10;',
          ordered: false
        },
        {
          id: 'lab-1:task-5',
          text: 'Find products whose supplier is **not** from China. Show the name and country. *(8 rows)*',
          solution: `SELECT name, country FROM products WHERE country != 'China';`,
          ordered: false
        },
        {
          id: 'lab-1:task-6',
          text: 'Find products that cost at least 100 USD. Show the name and price. *(5 rows)*',
          solution: 'SELECT name, price FROM products WHERE price >= 100;',
          ordered: false
        }
      ]
    },
    {
      title: 'Part 3. Sorting with ORDER BY',
      tasks: [
        {
          id: 'lab-1:task-7',
          text: 'Show the name and price of all products, from the cheapest to the most expensive. *(12 rows)*',
          solution: 'SELECT name, price FROM products ORDER BY price;',
          ordered: true
        },
        {
          id: 'lab-1:task-8',
          text: 'Show the name and stock of all products, starting with the largest stock. *(12 rows)*',
          solution: 'SELECT name, stock FROM products ORDER BY stock DESC;',
          ordered: true
        },
        {
          id: 'lab-1:task-9',
          text: 'Show the name, category and price of all products sorted by category alphabetically and, inside each category, from the most expensive to the cheapest. *(12 rows)*',
          solution: 'SELECT name, category, price FROM products ORDER BY category ASC, price DESC;',
          ordered: true
        }
      ]
    },
    {
      title: 'Part 4. Combined queries',
      tasks: [
        {
          id: 'lab-1:task-10',
          text: 'Show the name and price of `Electronics` products, from the most expensive to the cheapest. *(5 rows)*',
          solution: `SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY price DESC;`,
          ordered: true
        },
        {
          id: 'lab-1:task-11',
          text: 'Show the name and price of products cheaper than 50 USD, sorted by name alphabetically. *(6 rows)*',
          solution: 'SELECT name, price FROM products WHERE price < 50 ORDER BY name;',
          ordered: true
        },
        {
          id: 'lab-1:task-12',
          text: 'Show the name, country and stock of products with more than 30 units in stock, sorted by country and, for the same country, by stock from largest to smallest. *(7 rows)*',
          solution: 'SELECT name, country, stock FROM products WHERE stock > 30 ORDER BY country, stock DESC;',
          ordered: true
        }
      ]
    }
  ]
}
