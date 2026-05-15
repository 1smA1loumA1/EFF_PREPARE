export const projectSteps = [
  {
    id: 1,
    title: 'Setup MySQL Database',
    description: 'Create database and tables for the Products Management App',
    module: 'SQL',
    completed: false,
    instructions: `
1. Create a database named "products_db"
2. Create a "categories" table with: id, name, description
3. Create a "products" table with: id, name, price, description, stock, category_id
4. Insert sample categories (Electronics, Clothing, Books)
5. Insert sample products for each category
    `,
    code: `CREATE DATABASE products_db;
USE products_db;

CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  description TEXT
);

CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  stock INT DEFAULT 0,
  category_id INT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

INSERT INTO categories (name, description) VALUES
  ('Electronics', 'Electronic devices and gadgets'),
  ('Clothing', 'Apparel and accessories'),
  ('Books', 'Books and publications');

INSERT INTO products (name, price, description, stock, category_id) VALUES
  ('Laptop', 999.99, 'High-performance laptop', 50, 1),
  ('T-Shirt', 19.99, 'Cotton t-shirt', 100, 2),
  ('JavaScript Guide', 29.99, 'Complete JS guide', 30, 3);`
  },
  {
    id: 2,
    title: 'Create Laravel Project',
    description: 'Setup Laravel backend for the API',
    module: 'Laravel',
    completed: false,
    instructions: `
1. Create a new Laravel project
2. Configure database connection in .env
3. Create Category and Product models
4. Create migrations for categories and products
5. Run migrations
    `,
    code: `# Create project
composer create-project laravel/laravel products-api

# Configure .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=products_db
DB_USERNAME=root
DB_PASSWORD=

# Create models and migrations
php artisan make:model Category -m
php artisan make:model Product -m

# Run migrations
php artisan migrate`
  },
  {
    id: 3,
    title: 'Define Laravel Models',
    description: 'Setup Eloquent models with relationships',
    module: 'Laravel',
    completed: false,
    instructions: `
1. Define fillable fields in Category model
2. Define fillable fields in Product model
3. Add hasMany relationship in Category
4. Add belongsTo relationship in Product
    `,
    code: `// Category Model
class Category extends Model
{
    protected $fillable = ['name', 'description'];
    
    public function products()
    {
        return $this->hasMany(Product::class);
    }
}

// Product Model
class Product extends Model
{
    protected $fillable = [
        'name', 'price', 'description', 'stock', 'category_id'
    ];
    
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}`
  },
  {
    id: 4,
    title: 'Create API Routes',
    description: 'Define RESTful API routes',
    module: 'Laravel',
    completed: false,
    instructions: `
1. Open routes/api.php
2. Create resource routes for categories
3. Create resource routes for products
4. Test routes with php artisan route:list
    `,
    code: `// routes/api.php
Route::apiResource('categories', CategoryController::class);
Route::apiResource('products', ProductController::class);`
  },
  {
    id: 5,
    title: 'Implement Category Controller',
    description: 'Create CRUD operations for categories',
    module: 'Laravel',
    completed: false,
    instructions: `
1. Create CategoryController
2. Implement index method (get all)
3. Implement store method (create)
4. Implement show method (get one)
5. Implement update method
6. Implement destroy method (delete)
    `,
    code: `php artisan make:controller CategoryController --api

class CategoryController extends Controller
{
    public function index()
    {
        return Category::all();
    }
    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|max:100',
            'description' => 'nullable'
        ]);
        
        return Category::create($validated);
    }
    
    public function show($id)
    {
        return Category::findOrFail($id);
    }
    
    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);
        $category->update($request->all());
        return $category;
    }
    
    public function destroy($id)
    {
        Category::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}`
  },
  {
    id: 6,
    title: 'Implement Product Controller',
    description: 'Create CRUD operations for products',
    module: 'Laravel',
    completed: false,
    instructions: `
1. Create ProductController
2. Implement all CRUD methods
3. Add validation for product data
4. Include category relationship in responses
    `,
    code: `php artisan make:controller ProductController --api

class ProductController extends Controller
{
    public function index()
    {
        return Product::with('category')->get();
    }
    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id'
        ]);
        
        return Product::create($validated);
    }
    
    public function show($id)
    {
        return Product::with('category')->findOrFail($id);
    }
    
    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        $product->update($request->all());
        return $product;
    }
    
    public function destroy($id)
    {
        Product::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}`
  },
  {
    id: 7,
    title: 'Enable CORS',
    description: 'Allow React frontend to access the API',
    module: 'Laravel',
    completed: false,
    instructions: `
1. Install Laravel CORS package (if not included)
2. Configure CORS in config/cors.php
3. Test API endpoints with Postman
    `,
    code: `// config/cors.php
'paths' => ['api/*'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://localhost:5173'],
'allowed_headers' => ['*'],`
  },
  {
    id: 8,
    title: 'Create React Project',
    description: 'Setup React frontend',
    module: 'React',
    completed: false,
    instructions: `
1. Create React app with Vite
2. Install React Router
3. Create folder structure (components, pages, services)
4. Setup basic routing
    `,
    code: `npm create vite@latest products-frontend -- --template react
cd products-frontend
npm install
npm install react-router-dom

# Folder structure:
src/
  components/
  pages/
  services/
  App.jsx
  main.jsx`
  },
  {
    id: 9,
    title: 'Create API Service',
    description: 'Setup API communication layer',
    module: 'React',
    completed: false,
    instructions: `
1. Create api.js service file
2. Define base URL
3. Create functions for all API endpoints
4. Handle errors properly
    `,
    code: `// src/services/api.js
const API_URL = 'http://localhost:8000/api';

export const api = {
  // Categories
  getCategories: () => 
    fetch(\\\`\\\${API_URL}/categories\\\`).then(r => r.json()),
  
  createCategory: (data) =>
    fetch(\\\`\\\${API_URL}/categories\\\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),
  
  // Products
  getProducts: () =>
    fetch(\\\`\\\${API_URL}/products\\\`).then(r => r.json()),
  
  createProduct: (data) =>
    fetch(\\\`\\\${API_URL}/products\\\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),
  
  updateProduct: (id, data) =>
    fetch(\\\`\\\${API_URL}/products/\\\${id}\\\`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),
  
  deleteProduct: (id) =>
    fetch(\\\`\\\${API_URL}/products/\\\${id}\\\`, {
      method: 'DELETE'
    })
};`
  },
  {
    id: 10,
    title: 'Create Product List Component',
    description: 'Display all products',
    module: 'React',
    completed: false,
    instructions: `
1. Create ProductList component
2. Fetch products on mount with useEffect
3. Display products in a table or cards
4. Add loading and error states
5. Add delete button for each product
    `,
    code: `import { useState, useEffect } from 'react';
import { api } from '../services/api';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadProducts();
  }, []);
  
  const loadProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async (id) => {
    if (confirm('Delete this product?')) {
      await api.deleteProduct(id);
      loadProducts();
    }
  };
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      <h2>Products</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>\${product.price}</td>
              <td>{product.stock}</td>
              <td>{product.category?.name}</td>
              <td>
                <button onClick={() => handleDelete(product.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`
  },
  {
    id: 11,
    title: 'Create Product Form Component',
    description: 'Add and edit products',
    module: 'React',
    completed: false,
    instructions: `
1. Create ProductForm component
2. Add form fields for all product properties
3. Fetch categories for dropdown
4. Handle form submission
5. Support both create and edit modes
    `,
    code: `import { useState, useEffect } from 'react';
import { api } from '../services/api';

function ProductForm({ productId, onSave }) {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    stock: '',
    category_id: ''
  });
  
  useEffect(() => {
    api.getCategories().then(setCategories);
    
    if (productId) {
      // Load product for editing
      api.getProduct(productId).then(product => {
        setFormData(product);
      });
    }
  }, [productId]);
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (productId) {
      await api.updateProduct(productId, formData);
    } else {
      await api.createProduct(formData);
    }
    
    onSave();
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Product Name"
        required
      />
      <input
        name="price"
        type="number"
        step="0.01"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        required
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <input
        name="stock"
        type="number"
        value={formData.stock}
        onChange={handleChange}
        placeholder="Stock"
        required
      />
      <select
        name="category_id"
        value={formData.category_id}
        onChange={handleChange}
        required
      >
        <option value="">Select Category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
      <button type="submit">
        {productId ? 'Update' : 'Create'} Product
      </button>
    </form>
  );
}`
  },
  {
    id: 12,
    title: 'MongoDB Practice Queries',
    description: 'Practice same operations in MongoDB',
    module: 'MongoDB',
    completed: false,
    instructions: `
1. Create products collection in MongoDB
2. Insert sample products
3. Practice find, update, delete operations
4. Compare with SQL approach
    `,
    code: `// Create and insert
db.products.insertMany([
  {
    name: "Laptop",
    price: 999.99,
    description: "High-performance laptop",
    stock: 50,
    category: "Electronics"
  },
  {
    name: "T-Shirt",
    price: 19.99,
    description: "Cotton t-shirt",
    stock: 100,
    category: "Clothing"
  }
]);

// Find all products
db.products.find();

// Find products over $50
db.products.find({ price: { $gt: 50 } });

// Update stock
db.products.updateOne(
  { name: "Laptop" },
  { $inc: { stock: -5 } }
);

// Delete product
db.products.deleteOne({ name: "T-Shirt" });

// Aggregate by category
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      avgPrice: { $avg: "$price" },
      totalStock: { $sum: "$stock" }
    }
  }
]);`
  }
];