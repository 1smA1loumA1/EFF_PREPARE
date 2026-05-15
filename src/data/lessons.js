export const lessons = [
  {
    id: 1,
    module: 'SQL',
    title: 'Database Basics',
    duration: '15 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# Database Basics

A database is an organized collection of data stored electronically. MySQL is a relational database management system (RDBMS) that uses SQL (Structured Query Language).

## Key Concepts:
- **Database**: Container for tables
- **Table**: Collection of related data in rows and columns
- **Row**: Single record in a table
- **Column**: Field in a table with a specific data type

## Common Data Types:
- INT: Integer numbers
- VARCHAR(n): Variable-length string
- TEXT: Long text
- DATE: Date values (YYYY-MM-DD)
- DECIMAL(m,d): Decimal numbers

## Example:
\`\`\`sql
CREATE DATABASE school;
USE school;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    age INT,
    enrollment_date DATE
);
\`\`\``,
  },
  {
    id: 2,
    module: 'SQL',
    title: 'CRUD Operations',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# CRUD Operations

CRUD stands for Create, Read, Update, Delete - the four basic operations for database management.

## INSERT (Create):
\`\`\`sql
INSERT INTO students (name, email, age, enrollment_date)
VALUES ('John Doe', 'john@example.com', 20, '2024-01-15');
\`\`\`

## SELECT (Read):
\`\`\`sql
-- Get all students
SELECT * FROM students;

-- Get specific columns
SELECT name, email FROM students;

-- Filter with WHERE
SELECT * FROM students WHERE age > 18;
\`\`\`

## UPDATE:
\`\`\`sql
UPDATE students 
SET age = 21 
WHERE id = 1;
\`\`\`

## DELETE:
\`\`\`sql
DELETE FROM students WHERE id = 1;
\`\`\``,
  },
  {
    id: 3,
    module: 'SQL',
    title: 'SQL Joins',
    duration: '25 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# SQL Joins

Joins combine rows from two or more tables based on a related column.

## INNER JOIN:
Returns records with matching values in both tables.
\`\`\`sql
SELECT students.name, courses.course_name
FROM students
INNER JOIN enrollments ON students.id = enrollments.student_id
INNER JOIN courses ON enrollments.course_id = courses.id;
\`\`\`

## LEFT JOIN:
Returns all records from left table and matched records from right.
\`\`\`sql
SELECT students.name, enrollments.course_id
FROM students
LEFT JOIN enrollments ON students.id = enrollments.student_id;
\`\`\`

## RIGHT JOIN:
Returns all records from right table and matched records from left.

## CROSS JOIN:
Returns cartesian product of both tables.`,
  },
  {
    id: 4,
    module: 'SQL',
    title: 'GROUP BY and Aggregation',
    duration: '20 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# GROUP BY and Aggregation

Aggregate functions perform calculations on multiple rows and return a single value.

## Common Aggregate Functions:
- COUNT(): Count rows
- SUM(): Sum values
- AVG(): Average value
- MAX(): Maximum value
- MIN(): Minimum value

## Examples:
\`\`\`sql
-- Count students by age
SELECT age, COUNT(*) as student_count
FROM students
GROUP BY age;

-- Average age
SELECT AVG(age) as average_age FROM students;

-- Students per course
SELECT course_id, COUNT(*) as enrollment_count
FROM enrollments
GROUP BY course_id
HAVING COUNT(*) > 5;
\`\`\`

**Note**: HAVING filters groups, WHERE filters rows.`,
  },
  {
    id: 5,
    module: 'SQL',
    title: 'Subqueries',
    duration: '20 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# Subqueries

A subquery is a query nested inside another query.

## In WHERE Clause:
\`\`\`sql
SELECT name FROM students
WHERE id IN (
    SELECT student_id FROM enrollments WHERE course_id = 101
);
\`\`\`

## In FROM Clause:
\`\`\`sql
SELECT avg_age.average
FROM (
    SELECT AVG(age) as average FROM students
) as avg_age;
\`\`\`

## With EXISTS:
\`\`\`sql
SELECT name FROM students s
WHERE EXISTS (
    SELECT 1 FROM enrollments e 
    WHERE e.student_id = s.id
);
\`\`\``,
  },
  {
    id: 6,
    module: 'Laravel',
    title: 'Routes',
    duration: '15 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# Laravel Routes

Routes define how your application responds to HTTP requests. Routes are defined in routes/web.php and routes/api.php.

## Basic Route:
\`\`\`php
Route::get('/welcome', function () {
    return 'Welcome to Laravel!';
});
\`\`\`

## Route with Parameters:
\`\`\`php
Route::get('/user/{id}', function ($id) {
    return 'User ' . $id;
});
\`\`\`

## Route to Controller:
\`\`\`php
Route::get('/products', [ProductController::class, 'index']);
Route::post('/products', [ProductController::class, 'store']);
\`\`\`

## Resource Routes:
\`\`\`php
Route::resource('products', ProductController::class);
\`\`\`
This creates all CRUD routes automatically.`,
  },
  {
    id: 7,
    module: 'Laravel',
    title: 'Controllers',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# Laravel Controllers

Controllers handle request logic and organize related request handling in a single class.

## Creating a Controller:
\`\`\`bash
php artisan make:controller ProductController
\`\`\`

## Basic Controller:
\`\`\`php
namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;

class ProductController extends Controller
{
    public function index()
    {
        return view('products.index');
    }

    public function store(Request $request)
    {
        // Handle form submission
        $data = $request->all();
        return response()->json($data);
    }

    public function show($id)
    {
        return "Product: " . $id;
    }
}
\`\`\``,
  },
  {
    id: 8,
    module: 'Laravel',
    title: 'Models and Eloquent',
    duration: '25 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# Laravel Models

Models represent database tables and provide an elegant way to interact with your database using Eloquent ORM.

## Creating a Model:
\`\`\`bash
php artisan make:model Product
\`\`\`

## Basic Model:
\`\`\`php
namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    protected $fillable = ['name', 'price', 'description'];
}
\`\`\`

## Using Models:
\`\`\`php
// Create
$product = Product::create([
    'name' => 'Laptop',
    'price' => 999.99
]);

// Read
$products = Product::all();
$product = Product::find(1);
$products = Product::where('price', '>', 100)->get();

// Update
$product->update(['price' => 899.99]);

// Delete
$product->delete();
\`\`\``,
  },
  {
    id: 9,
    module: 'Laravel',
    title: 'Migrations',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# Laravel Migrations

Migrations are version control for your database schema.

## Creating a Migration:
\`\`\`bash
php artisan make:migration create_products_table
\`\`\`

## Migration File:
\`\`\`php
public function up()
{
    Schema::create('products', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->decimal('price', 8, 2);
        $table->text('description')->nullable();
        $table->integer('stock')->default(0);
        $table->timestamps();
    });
}

public function down()
{
    Schema::dropIfExists('products');
}
\`\`\`

## Running Migrations:
\`\`\`bash
php artisan migrate
php artisan migrate:rollback
php artisan migrate:fresh
\`\`\``,
  },
  {
    id: 10,
    module: 'Laravel',
    title: 'Validation',
    duration: '20 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# Laravel Validation

Laravel provides several ways to validate incoming data.

## Controller Validation:
\`\`\`php
public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|max:255',
        'email' => 'required|email|unique:users',
        'age' => 'required|integer|min:18',
        'price' => 'required|numeric|min:0'
    ]);

    // Data is valid, proceed
    Product::create($validated);
}
\`\`\`

## Common Validation Rules:
- required: Field must be present
- email: Must be valid email
- unique:table,column: Must be unique in database
- min:value / max:value: Minimum/maximum value
- numeric: Must be numeric
- string: Must be string
- array: Must be array
- exists:table,column: Must exist in database`,
  },
  {
    id: 11,
    module: 'Laravel',
    title: 'API CRUD',
    duration: '30 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# Laravel API CRUD

Building a RESTful API with Laravel.

## API Routes (routes/api.php):
\`\`\`php
Route::apiResource('products', ProductController::class);
\`\`\`

## API Controller:
\`\`\`php
class ProductController extends Controller
{
    public function index()
    {
        return Product::all();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required',
            'price' => 'required|numeric'
        ]);

        $product = Product::create($validated);
        return response()->json($product, 201);
    }

    public function show($id)
    {
        return Product::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        $product->update($request->all());
        return response()->json($product);
    }

    public function destroy($id)
    {
        Product::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}
\`\`\``,
  },
  {
    id: 12,
    module: 'Laravel',
    title: 'Relationships',
    duration: '25 min',
    difficulty: 'Advanced',
    completed: false,
    content: `# Laravel Relationships

Eloquent makes managing database relationships easy.

## One to Many:
\`\`\`php
// Category Model
class Category extends Model
{
    public function products()
    {
        return $this->hasMany(Product::class);
    }
}

// Product Model
class Product extends Model
{
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}

// Usage
$category = Category::find(1);
$products = $category->products;

$product = Product::find(1);
$category = $product->category;
\`\`\`

## Many to Many:
\`\`\`php
class Product extends Model
{
    public function tags()
    {
        return $this->belongsToMany(Tag::class);
    }
}

// Usage
$product->tags()->attach($tagId);
$product->tags()->detach($tagId);
\`\`\``,
  },
  {
    id: 13,
    module: 'React',
    title: 'Components',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# React Components

Components are the building blocks of React applications. They are reusable pieces of UI.

## Functional Component:
\`\`\`jsx
function Welcome(props) {
    return <h1>Hello, {props.name}</h1>;
}
\`\`\`

## Arrow Function Component:
\`\`\`jsx
const Welcome = (props) => {
    return <h1>Hello, {props.name}</h1>;
};
\`\`\`

## Using Components:
\`\`\`jsx
function App() {
    return (
        <div>
            <Welcome name="John" />
            <Welcome name="Jane" />
        </div>
    );
}
\`\`\`

## Component Rules:
- Component names must start with capital letter
- Components must return JSX
- Components can be nested`,
  },
  {
    id: 14,
    module: 'React',
    title: 'Props',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# React Props

Props (properties) are arguments passed to components. They are read-only.

## Passing Props:
\`\`\`jsx
<ProductCard 
    name="Laptop" 
    price={999.99} 
    inStock={true}
/>
\`\`\`

## Receiving Props:
\`\`\`jsx
function ProductCard(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Price: \${props.price}</p>
            {props.inStock && <span>In Stock</span>}
        </div>
    );
}
\`\`\`

## Destructuring Props:
\`\`\`jsx
function ProductCard({ name, price, inStock }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Price: \${price}</p>
            {inStock && <span>In Stock</span>}
        </div>
    );
}
\`\`\`

## Default Props:
\`\`\`jsx
ProductCard.defaultProps = {
    inStock: false
};
\`\`\``,
  },
  {
    id: 15,
    module: 'React',
    title: 'State with useState',
    duration: '25 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# React State

State allows components to create and manage their own data.

## Using useState:
\`\`\`jsx
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}
\`\`\`

## Multiple State Variables:
\`\`\`jsx
function Form() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState(0);

    return (
        <form>
            <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
        </form>
    );
}
\`\`\`

## State with Objects:
\`\`\`jsx
const [user, setUser] = useState({
    name: '',
    email: ''
});

setUser({ ...user, name: 'John' });
\`\`\``,
  },
  {
    id: 16,
    module: 'React',
    title: 'Forms',
    duration: '25 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# React Forms

Handling forms in React with controlled components.

## Controlled Input:
\`\`\`jsx
function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ email, password });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
            />
            <button type="submit">Login</button>
        </form>
    );
}
\`\`\`

## Form with Multiple Fields:
\`\`\`jsx
const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
});

const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
};
\`\`\``,
  },
  {
    id: 17,
    module: 'React',
    title: 'Lists and Keys',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# React Lists and Keys

Rendering lists of data in React.

## Rendering a List:
\`\`\`jsx
function ProductList() {
    const products = [
        { id: 1, name: 'Laptop', price: 999 },
        { id: 2, name: 'Mouse', price: 29 },
        { id: 3, name: 'Keyboard', price: 79 }
    ];

    return (
        <ul>
            {products.map(product => (
                <li key={product.id}>
                    {product.name} - \${product.price}
                </li>
            ))}
        </ul>
    );
}
\`\`\`

## Keys:
- Keys help React identify which items have changed
- Keys must be unique among siblings
- Use stable IDs, not array indexes when possible

## Filtering Lists:
\`\`\`jsx
const expensiveProducts = products.filter(p => p.price > 50);

return (
    <ul>
        {expensiveProducts.map(product => (
            <li key={product.id}>{product.name}</li>
        ))}
    </ul>
);
\`\`\``,
  },
  {
    id: 18,
    module: 'React',
    title: 'React Router',
    duration: '25 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# React Router

React Router enables navigation between different pages in your app.

## Setup:
\`\`\`bash
npm install react-router-dom
\`\`\`

## Basic Routing:
\`\`\`jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/products">Products</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
            </Routes>
        </BrowserRouter>
    );
}
\`\`\`

## Route Parameters:
\`\`\`jsx
<Route path="/product/:id" element={<ProductDetail />} />

// In component
import { useParams } from 'react-router-dom';

function ProductDetail() {
    const { id } = useParams();
    return <div>Product {id}</div>;
}
\`\`\``,
  },
  {
    id: 19,
    module: 'React',
    title: 'useEffect Hook',
    duration: '25 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# useEffect Hook

useEffect lets you perform side effects in function components.

## Basic Usage:
\`\`\`jsx
import { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);

        // Cleanup function
        return () => clearInterval(interval);
    }, []); // Empty array = run once on mount

    return <div>Seconds: {seconds}</div>;
}
\`\`\`

## Dependency Array:
\`\`\`jsx
// Run on every render
useEffect(() => {
    console.log('Runs every render');
});

// Run once on mount
useEffect(() => {
    console.log('Runs once');
}, []);

// Run when count changes
useEffect(() => {
    console.log('Count changed');
}, [count]);
\`\`\``,
  },
  {
    id: 20,
    module: 'React',
    title: 'API Calls with Fetch',
    duration: '30 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# API Calls in React

Fetching data from APIs using fetch and useEffect.

## GET Request:
\`\`\`jsx
function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://api.example.com/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <ul>
            {products.map(p => (
                <li key={p.id}>{p.name}</li>
            ))}
        </ul>
    );
}
\`\`\`

## POST Request:
\`\`\`jsx
const handleSubmit = async (e) => {
    e.preventDefault();
    
    const response = await fetch('https://api.example.com/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, price })
    });
    
    const data = await response.json();
    console.log(data);
};
\`\`\``,
  },
  {
    id: 21,
    module: 'MongoDB',
    title: 'Documents and Collections',
    duration: '20 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# MongoDB Documents and Collections

MongoDB is a NoSQL database that stores data in flexible, JSON-like documents.

## Key Concepts:
- **Database**: Container for collections
- **Collection**: Group of documents (like a table)
- **Document**: A record in JSON format (like a row)
- **Field**: A key-value pair in a document (like a column)

## Document Structure:
\`\`\`json
{
    "_id": ObjectId("507f1f77bcf86cd799439011"),
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25,
    "address": {
        "street": "123 Main St",
        "city": "New York"
    },
    "hobbies": ["reading", "gaming"]
}
\`\`\`

## Creating a Collection:
\`\`\`javascript
db.createCollection("users")
\`\`\`

Collections are created automatically when you insert the first document.`,
  },
  {
    id: 22,
    module: 'MongoDB',
    title: 'CRUD Operations',
    duration: '25 min',
    difficulty: 'Beginner',
    completed: false,
    content: `# MongoDB CRUD Operations

## Insert (Create):
\`\`\`javascript
// Insert one document
db.products.insertOne({
    name: "Laptop",
    price: 999.99,
    stock: 50
})

// Insert multiple documents
db.products.insertMany([
    { name: "Mouse", price: 29.99 },
    { name: "Keyboard", price: 79.99 }
])
\`\`\`

## Find (Read):
\`\`\`javascript
// Find all
db.products.find()

// Find with filter
db.products.find({ price: { $gt: 50 } })

// Find one
db.products.findOne({ name: "Laptop" })
\`\`\`

## Update:
\`\`\`javascript
// Update one
db.products.updateOne(
    { name: "Laptop" },
    { $set: { price: 899.99 } }
)

// Update many
db.products.updateMany(
    { stock: { $lt: 10 } },
    { $set: { status: "low stock" } }
)
\`\`\`

## Delete:
\`\`\`javascript
// Delete one
db.products.deleteOne({ name: "Mouse" })

// Delete many
db.products.deleteMany({ stock: 0 })
\`\`\``,
  },
  {
    id: 23,
    module: 'MongoDB',
    title: 'Query Filters',
    duration: '25 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# MongoDB Query Filters

## Comparison Operators:
\`\`\`javascript
// Greater than
db.products.find({ price: { $gt: 100 } })

// Less than or equal
db.products.find({ stock: { $lte: 20 } })

// Not equal
db.products.find({ status: { $ne: "discontinued" } })

// In array
db.products.find({ category: { $in: ["electronics", "computers"] } })
\`\`\`

## Logical Operators:
\`\`\`javascript
// AND
db.products.find({
    $and: [
        { price: { $gt: 50 } },
        { stock: { $gt: 0 } }
    ]
})

// OR
db.products.find({
    $or: [
        { category: "electronics" },
        { price: { $lt: 100 } }
    ]
})

// NOT
db.products.find({
    price: { $not: { $gt: 100 } }
})
\`\`\`

## Array Queries:
\`\`\`javascript
// Array contains value
db.products.find({ tags: "sale" })

// All values in array
db.products.find({ tags: { $all: ["sale", "featured"] } })
\`\`\``,
  },
  {
    id: 24,
    module: 'MongoDB',
    title: 'Update Operators',
    duration: '20 min',
    difficulty: 'Intermediate',
    completed: false,
    content: `# MongoDB Update Operators

## Field Update Operators:
\`\`\`javascript
// Set field value
db.products.updateOne(
    { _id: 1 },
    { $set: { price: 99.99, stock: 100 } }
)

// Increment value
db.products.updateOne(
    { _id: 1 },
    { $inc: { stock: -5 } }
)

// Multiply value
db.products.updateOne(
    { _id: 1 },
    { $mul: { price: 0.9 } }
)

// Remove field
db.products.updateOne(
    { _id: 1 },
    { $unset: { discount: "" } }
)

// Rename field
db.products.updateOne(
    { _id: 1 },
    { $rename: { "qty": "stock" } }
)
\`\`\`

## Array Update Operators:
\`\`\`javascript
// Add to array
db.products.updateOne(
    { _id: 1 },
    { $push: { tags: "new" } }
)

// Remove from array
db.products.updateOne(
    { _id: 1 },
    { $pull: { tags: "old" } }
)

// Add if not exists
db.products.updateOne(
    { _id: 1 },
    { $addToSet: { tags: "featured" } }
)
\`\`\``,
  },
  {
    id: 25,
    module: 'MongoDB',
    title: 'Aggregation Pipeline',
    duration: '30 min',
    difficulty: 'Advanced',
    completed: false,
    content: `# MongoDB Aggregation

Aggregation pipeline processes documents through multiple stages.

## Basic Aggregation:
\`\`\`javascript
db.products.aggregate([
    // Stage 1: Filter
    { $match: { category: "electronics" } },
    
    // Stage 2: Group
    { $group: {
        _id: "$brand",
        avgPrice: { $avg: "$price" },
        count: { $sum: 1 }
    }},
    
    // Stage 3: Sort
    { $sort: { avgPrice: -1 } }
])
\`\`\`

## Common Stages:
- **$match**: Filter documents
- **$group**: Group by field
- **$sort**: Sort results
- **$project**: Select fields
- **$limit**: Limit results
- **$skip**: Skip documents

## Example - Sales Report:
\`\`\`javascript
db.orders.aggregate([
    { $match: { status: "completed" } },
    { $group: {
        _id: "$product_id",
        totalSales: { $sum: "$amount" },
        orderCount: { $sum: 1 }
    }},
    { $sort: { totalSales: -1 } },
    { $limit: 10 }
])
\`\`\``,
  }
];