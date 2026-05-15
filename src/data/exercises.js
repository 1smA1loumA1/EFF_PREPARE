export const exercises = [
  {
    id: 1,
    module: 'SQL',
    title: 'Create a Students Table',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create a table named "students" with columns: id (primary key, auto increment), name (varchar 100), email (varchar 100), age (integer), and enrollment_date (date).',
    starterCode: `CREATE TABLE students (
  -- Add your columns here
);`,
    solution: `CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100),
  age INT,
  enrollment_date DATE
);`
  },
  {
    id: 2,
    module: 'SQL',
    title: 'Insert Multiple Students',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Insert 3 students into the students table with different names, emails, ages, and enrollment dates.',
    starterCode: `INSERT INTO students (name, email, age, enrollment_date)
VALUES
  -- Add your data here
;`,
    solution: `INSERT INTO students (name, email, age, enrollment_date)
VALUES
  ('John Doe', 'john@example.com', 20, '2024-01-15'),
  ('Jane Smith', 'jane@example.com', 22, '2024-01-16'),
  ('Bob Johnson', 'bob@example.com', 21, '2024-01-17');`
  },
  {
    id: 3,
    module: 'SQL',
    title: 'Query Students Over 20',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Write a query to select all students who are older than 20 years.',
    starterCode: `SELECT * FROM students
WHERE -- Add your condition here
;`,
    solution: `SELECT * FROM students
WHERE age > 20;`
  },
  {
    id: 4,
    module: 'SQL',
    title: 'Update Student Email',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Update the email of the student with id = 1 to "newemail@example.com".',
    starterCode: `UPDATE students
SET -- Add your update here
WHERE -- Add your condition here
;`,
    solution: `UPDATE students
SET email = 'newemail@example.com'
WHERE id = 1;`
  },
  {
    id: 5,
    module: 'SQL',
    title: 'Join Students and Courses',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Write a query to get student names and their enrolled course names using INNER JOIN. Assume tables: students, enrollments (student_id, course_id), and courses (id, course_name).',
    starterCode: `SELECT students.name, courses.course_name
FROM students
-- Add your joins here
;`,
    solution: `SELECT students.name, courses.course_name
FROM students
INNER JOIN enrollments ON students.id = enrollments.student_id
INNER JOIN courses ON enrollments.course_id = courses.id;`
  },
  {
    id: 6,
    module: 'SQL',
    title: 'Count Students by Age',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Write a query to count how many students are at each age, showing only ages with more than 1 student.',
    starterCode: `SELECT age, COUNT(*) as student_count
FROM students
-- Add GROUP BY and HAVING here
;`,
    solution: `SELECT age, COUNT(*) as student_count
FROM students
GROUP BY age
HAVING COUNT(*) > 1;`
  },
  {
    id: 7,
    module: 'SQL',
    title: 'Subquery for Top Students',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Find all students who are enrolled in the course with id = 101 using a subquery.',
    starterCode: `SELECT name FROM students
WHERE id IN (
  -- Add your subquery here
);`,
    solution: `SELECT name FROM students
WHERE id IN (
  SELECT student_id FROM enrollments WHERE course_id = 101
);`
  },
  {
    id: 8,
    module: 'Laravel',
    title: 'Create a Basic Route',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create a GET route "/products" that returns a JSON response with an array of products.',
    starterCode: `Route::get('/products', function () {
    // Return JSON response here
});`,
    solution: `Route::get('/products', function () {
    return response()->json([
        ['id' => 1, 'name' => 'Laptop', 'price' => 999],
        ['id' => 2, 'name' => 'Mouse', 'price' => 29]
    ]);
});`
  },
  {
    id: 9,
    module: 'Laravel',
    title: 'Create a Controller Method',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create an index method in ProductController that returns all products from the database.',
    starterCode: `public function index()
{
    // Get all products and return them
}`,
    solution: `public function index()
{
    $products = Product::all();
    return response()->json($products);
}`
  },
  {
    id: 10,
    module: 'Laravel',
    title: 'Create a Product Model',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create a Product model with fillable fields: name, price, description, and stock.',
    starterCode: `namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    // Add fillable property here
}`,
    solution: `namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    protected $fillable = ['name', 'price', 'description', 'stock'];
}`
  },
  {
    id: 11,
    module: 'Laravel',
    title: 'Validate Product Data',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Add validation to a store method: name (required, max 255), price (required, numeric, min 0), stock (required, integer, min 0).',
    starterCode: `public function store(Request $request)
{
    $validated = $request->validate([
        // Add validation rules here
    ]);
    
    return Product::create($validated);
}`,
    solution: `public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|max:255',
        'price' => 'required|numeric|min:0',
        'stock' => 'required|integer|min:0'
    ]);
    
    return Product::create($validated);
}`
  },
  {
    id: 12,
    module: 'Laravel',
    title: 'Create Products Migration',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Create a migration for products table with: id, name (string), price (decimal 8,2), description (text, nullable), stock (integer, default 0), timestamps.',
    starterCode: `public function up()
{
    Schema::create('products', function (Blueprint $table) {
        // Add columns here
    });
}`,
    solution: `public function up()
{
    Schema::create('products', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->decimal('price', 8, 2);
        $table->text('description')->nullable();
        $table->integer('stock')->default(0);
        $table->timestamps();
    });
}`
  },
  {
    id: 13,
    module: 'Laravel',
    title: 'Define One-to-Many Relationship',
    difficulty: 'Advanced',
    completed: false,
    instructions: 'Add a relationship method in the Category model to get all products belonging to that category.',
    starterCode: `class Category extends Model
{
    // Add relationship method here
}`,
    solution: `class Category extends Model
{
    public function products()
    {
        return $this->hasMany(Product::class);
    }
}`
  },
  {
    id: 14,
    module: 'React',
    title: 'Create a Welcome Component',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create a functional component called Welcome that accepts a "name" prop and displays "Hello, {name}!".',
    starterCode: `function Welcome(props) {
  // Return JSX here
}

export default Welcome;`,
    solution: `function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

export default Welcome;`
  },
  {
    id: 15,
    module: 'React',
    title: 'Create a Counter with State',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create a Counter component with a count state that starts at 0 and has a button to increment it.',
    starterCode: `import { useState } from 'react';

function Counter() {
  // Add state and logic here
  
  return (
    <div>
      {/* Add JSX here */}
    </div>
  );
}

export default Counter;`,
    solution: `import { useState } from 'react';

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

export default Counter;`
  },
  {
    id: 16,
    module: 'React',
    title: 'Render a Product List',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Create a ProductList component that renders an array of products (id, name, price) as a list.',
    starterCode: `function ProductList() {
  const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Mouse', price: 29 },
    { id: 3, name: 'Keyboard', price: 79 }
  ];
  
  return (
    <ul>
      {/* Map products here */}
    </ul>
  );
}`,
    solution: `function ProductList() {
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
}`
  },
  {
    id: 17,
    module: 'React',
    title: 'Create a Controlled Form',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Create a form with email and password inputs (controlled components) and a submit handler that logs the values.',
    starterCode: `import { useState } from 'react';

function LoginForm() {
  // Add state here
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Log form data
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Add inputs here */}
    </form>
  );
}`,
    solution: `import { useState } from 'react';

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
}`
  },
  {
    id: 18,
    module: 'React',
    title: 'Fetch Data with useEffect',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Create a component that fetches products from an API on mount and displays them. Handle loading and error states.',
    starterCode: `import { useState, useEffect } from 'react';

function Products() {
  // Add state for products, loading, error
  
  useEffect(() => {
    // Fetch data here
  }, []);
  
  // Handle loading and error states
  
  return (
    <ul>
      {/* Display products */}
    </ul>
  );
}`,
    solution: `import { useState, useEffect } from 'react';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetch('https://api.example.com/products')
      .then(res => res.json())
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
}`
  },
  {
    id: 19,
    module: 'React',
    title: 'Setup React Router',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Setup React Router with routes for Home (/), About (/about), and Products (/products) pages.',
    starterCode: `import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Add routes here */}
      </Routes>
    </BrowserRouter>
  );
}`,
    solution: `import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}`
  },
  {
    id: 20,
    module: 'MongoDB',
    title: 'Insert a Product Document',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Insert a product document with name "Laptop", price 999.99, and stock 50 into the products collection.',
    starterCode: `db.products.insertOne({
  // Add fields here
})`,
    solution: `db.products.insertOne({
  name: "Laptop",
  price: 999.99,
  stock: 50
})`
  },
  {
    id: 21,
    module: 'MongoDB',
    title: 'Find Products Over $100',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Find all products with a price greater than 100.',
    starterCode: `db.products.find({
  // Add query here
})`,
    solution: `db.products.find({
  price: { $gt: 100 }
})`
  },
  {
    id: 22,
    module: 'MongoDB',
    title: 'Update Product Stock',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Update the product with name "Laptop" to decrease its stock by 5 using the $inc operator.',
    starterCode: `db.products.updateOne(
  { name: "Laptop" },
  {
    // Add update operation here
  }
)`,
    solution: `db.products.updateOne(
  { name: "Laptop" },
  {
    $inc: { stock: -5 }
  }
)`
  },
  {
    id: 23,
    module: 'MongoDB',
    title: 'Delete Out of Stock Products',
    difficulty: 'Beginner',
    completed: false,
    instructions: 'Delete all products where stock equals 0.',
    starterCode: `db.products.deleteMany({
  // Add condition here
})`,
    solution: `db.products.deleteMany({
  stock: 0
})`
  },
  {
    id: 24,
    module: 'MongoDB',
    title: 'Query with Multiple Conditions',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Find all products where price is greater than 50 AND stock is greater than 0 using $and.',
    starterCode: `db.products.find({
  // Add $and query here
})`,
    solution: `db.products.find({
  $and: [
    { price: { $gt: 50 } },
    { stock: { $gt: 0 } }
  ]
})`
  },
  {
    id: 25,
    module: 'MongoDB',
    title: 'Add Tag to Product',
    difficulty: 'Intermediate',
    completed: false,
    instructions: 'Add a tag "featured" to the tags array of the product with _id = 1 using $push.',
    starterCode: `db.products.updateOne(
  { _id: 1 },
  {
    // Add $push operation here
  }
)`,
    solution: `db.products.updateOne(
  { _id: 1 },
  {
    $push: { tags: "featured" }
  }
)`
  },
  {
    id: 26,
    module: 'MongoDB',
    title: 'Aggregate Average Price',
    difficulty: 'Advanced',
    completed: false,
    instructions: 'Use aggregation to calculate the average price of all products.',
    starterCode: `db.products.aggregate([
  {
    // Add $group stage here
  }
])`,
    solution: `db.products.aggregate([
  {
    $group: {
      _id: null,
      avgPrice: { $avg: "$price" }
    }
  }
])`
  }
];