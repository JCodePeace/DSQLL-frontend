## Description

In this lab you will practise the basics from **Lesson 1**: reading data with `SELECT` and `FROM`,
filtering rows with `WHERE`, and sorting results with `ORDER BY`.

You are working with the product catalogue of a small online store. The `products` table has already
been created and filled with data. Pick a task, write the query in the editor and press **Run** to see
the result. Press **Check** to verify your answer — solved tasks are marked as completed.

## Goals

After completing this lab you should be able to:

- select all columns or only specific columns from a table;
- rename columns in the result with `AS`;
- filter rows with comparison operators (`=`, `!=`, `>`, `<`, `>=`, `<=`);
- sort rows in ascending and descending order, including by several columns;
- combine `WHERE` and `ORDER BY` in a single query.

## The `products` table

| Column     | Type           | Description                                |
|------------|----------------|--------------------------------------------|
| `id`       | `INT`          | Unique product identifier                  |
| `name`     | `VARCHAR(50)`  | Product name                               |
| `category` | `VARCHAR(30)`  | `Electronics`, `Furniture` or `Stationery` |
| `price`    | `DECIMAL(7,2)` | Price in USD                               |
| `stock`    | `INT`          | Units in the warehouse                     |
| `country`  | `VARCHAR(30)`  | Country of the supplier                    |

The table contains 12 products. Run `SELECT * FROM products;` first to look at the data.

## Requirements

- Each task says how many rows the result should contain — use it to check yourself.
- Use only `SELECT`, `FROM`, `WHERE`, `ORDER BY` and `AS` — the topics from Lesson 1.
- Select only the columns asked for in the task; use `SELECT *` only when the task says "all columns".
- Write text values in single quotes: `'Furniture'`, not `"Furniture"`.
- Keep the clause order: `SELECT` → `FROM` → `WHERE` → `ORDER BY`.

> **Tip:** if you break the data, reload the page — the `products` table is recreated from scratch.
> Checking always uses the original data, so changes you make in the editor do not affect it.
