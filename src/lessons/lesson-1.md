# Lesson 1. SQL Syntax Basics: SELECT, WHERE, ORDER BY

## Lesson goals

By the end of this lesson you will be able to:

- understand the basic structure of an SQL query;
- retrieve data from a table using `SELECT` and `FROM`;
- filter rows with `WHERE` and comparison operators (`>`, `<`, `=`, `!=`);
- sort results with `ORDER BY`, including sorting by several columns.

---

## 1. Sample table

All examples in this lesson use the `students` table:

| id | first_name | last_name | age | city   | average_grade |
|----|------------|-----------|-----|--------|---------------|
| 1  | Olena      | Kovalenko | 19  | Kyiv   | 4.5           |
| 2  | Andrii     | Shevchenko| 21  | Lviv   | 3.8           |
| 3  | Maria      | Bondarenko| 20  | Kyiv   | 4.9           |
| 4  | Taras      | Melnyk    | 22  | Odesa  | 3.2           |
| 5  | Iryna      | Tkachenko | 19  | Lviv   | 4.5           |
| 6  | Dmytro     | Kravchenko| 20  | Kharkiv| 4.1           |

You can create it yourself:

```sql
CREATE TABLE students (
  id            INT PRIMARY KEY,
  first_name    VARCHAR(50),
  last_name     VARCHAR(50),
  age           INT,
  city          VARCHAR(50),
  average_grade DECIMAL(2, 1)
);

INSERT INTO students VALUES
  (1, 'Olena',  'Kovalenko',  19, 'Kyiv',    4.5),
  (2, 'Andrii', 'Shevchenko', 21, 'Lviv',    3.8),
  (3, 'Maria',  'Bondarenko', 20, 'Kyiv',    4.9),
  (4, 'Taras',  'Melnyk',     22, 'Odesa',   3.2),
  (5, 'Iryna',  'Tkachenko',  19, 'Lviv',    4.5),
  (6, 'Dmytro', 'Kravchenko', 20, 'Kharkiv', 4.1);
```

---

## 2. SQL syntax basics

SQL (Structured Query Language) is a language for working with relational databases.
A query is made of **clauses**, each starting with a keyword:

```sql
SELECT column1, column2   -- what to return
FROM table_name           -- where to take it from
WHERE condition           -- which rows to keep
ORDER BY column1;         -- how to sort the result
```

General rules:

- Keywords (`SELECT`, `FROM`, ...) are **not case-sensitive**, but writing them in UPPERCASE makes queries easier to read.
- A query ends with a semicolon `;`.
- Text values are written in **single quotes**: `'Kyiv'`.
- Comments start with `--` (single line) or are wrapped in `/* ... */` (multi-line).
- Clauses must appear in a fixed order: `SELECT` → `FROM` → `WHERE` → `ORDER BY`.

---

## 3. SELECT and FROM

`SELECT` says **which columns** to return, `FROM` says **which table** to read.

Select all columns:

```sql
SELECT * FROM students;
```

Select only specific columns:

```sql
SELECT first_name, last_name, city
FROM students;
```

Rename a column in the result with an alias (`AS`):

```sql
SELECT first_name AS name, average_grade AS grade
FROM students;
```

> **Tip:** avoid `SELECT *` in real applications. Listing columns explicitly is faster and makes the query's intent clear.

---

## 4. Filtering with WHERE

`WHERE` keeps only the rows for which the condition is **true**.

```sql
SELECT first_name, last_name
FROM students
WHERE city = 'Kyiv';
```

Result:

| first_name | last_name  |
|------------|------------|
| Olena      | Kovalenko  |
| Maria      | Bondarenko |

### Comparison operators

| Operator | Meaning                  | Example                 |
|----------|--------------------------|-------------------------|
| `=`      | equal to                 | `age = 20`              |
| `!=`     | not equal to (also `<>`) | `city != 'Lviv'`        |
| `>`      | greater than             | `average_grade > 4.0`   |
| `<`      | less than                | `age < 21`              |
| `>=`     | greater than or equal    | `age >= 20`             |
| `<=`     | less than or equal       | `average_grade <= 3.8`  |

Examples:

```sql
-- Students with a grade above 4.0
SELECT first_name, average_grade
FROM students
WHERE average_grade > 4.0;

-- Students who are not from Lviv
SELECT first_name, city
FROM students
WHERE city != 'Lviv';

-- Students younger than 21
SELECT first_name, age
FROM students
WHERE age < 21;
```

---

## 5. Sorting with ORDER BY

`ORDER BY` sorts the result.

- `ASC` — ascending (default): A → Z, 1 → 9
- `DESC` — descending: Z → A, 9 → 1

```sql
-- From the highest grade to the lowest
SELECT first_name, average_grade
FROM students
ORDER BY average_grade DESC;
```

`ORDER BY` can be combined with `WHERE`. `WHERE` always comes first:

```sql
SELECT first_name, age
FROM students
WHERE city = 'Kyiv'
ORDER BY age;
```

### Sorting by several columns

List columns separated by commas. Rows are sorted by the first column; if values are equal, the second column decides, and so on. Each column can have its own direction.

```sql
SELECT first_name, city, average_grade
FROM students
ORDER BY city ASC, average_grade DESC;
```

Result:

| first_name | city    | average_grade |
|------------|---------|---------------|
| Dmytro     | Kharkiv | 4.1           |
| Maria      | Kyiv    | 4.9           |
| Olena      | Kyiv    | 4.5           |
| Iryna      | Lviv    | 4.5           |
| Andrii     | Lviv    | 3.8           |
| Taras      | Odesa   | 3.2           |

Inside each city, students are ordered from the best grade to the worst.

---

## 6. Common mistakes

| Mistake                                   | Correct                                   |
|-------------------------------------------|-------------------------------------------|
| `WHERE city = "Kyiv"` (double quotes)     | `WHERE city = 'Kyiv'`                     |
| `ORDER BY age WHERE age > 19` (wrong order) | `WHERE age > 19 ORDER BY age`           |
| `SELECT first_name last_name` (no comma)  | `SELECT first_name, last_name`            |
| `WHERE age = > 20` (space in operator)    | `WHERE age >= 20`                         |

---

## 7. Self-study assignment

Use the `students` table from section 1 and write queries for each task.

**Simple queries**

1. Show the first and last names of all students.
2. Show every column for all students.
3. Show the first name and city of each student, naming the columns `name` and `hometown`.

**Filtering**

4. Find all students from Lviv.
5. Find students whose average grade is greater than 4.0.
6. Find students who are **not** 20 years old.
7. Find students younger than 21.

**Sorting**

8. Show all students sorted by last name alphabetically.
9. Show students sorted by age from oldest to youngest.
10. Show students sorted by age (ascending) and, for the same age, by average grade (descending).

**Combined**

11. Show students from Kyiv, sorted by average grade from highest to lowest.
12. Show the names and grades of students with a grade of at least 4.5, sorted by first name.

<details>
<summary>Check your answers</summary>

```sql
-- 1
SELECT first_name, last_name FROM students;
-- 2
SELECT * FROM students;
-- 3
SELECT first_name AS name, city AS hometown FROM students;
-- 4
SELECT * FROM students WHERE city = 'Lviv';
-- 5
SELECT * FROM students WHERE average_grade > 4.0;
-- 6
SELECT * FROM students WHERE age != 20;
-- 7
SELECT * FROM students WHERE age < 21;
-- 8
SELECT * FROM students ORDER BY last_name;
-- 9
SELECT * FROM students ORDER BY age DESC;
-- 10
SELECT * FROM students ORDER BY age ASC, average_grade DESC;
-- 11
SELECT * FROM students WHERE city = 'Kyiv' ORDER BY average_grade DESC;
-- 12
SELECT first_name, average_grade FROM students
WHERE average_grade >= 4.5
ORDER BY first_name;
```

</details>

---

## Summary

- `SELECT` chooses the columns, `FROM` chooses the table.
- `WHERE` filters rows using comparison operators: `=`, `!=`, `>`, `<`, `>=`, `<=`.
- `ORDER BY` sorts the result: `ASC` (default) or `DESC`.
- You can sort by several columns: `ORDER BY col1, col2 DESC`.
- Clause order matters: `SELECT` → `FROM` → `WHERE` → `ORDER BY`.
