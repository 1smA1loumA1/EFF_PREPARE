export const examQuestions = {
  SQL: [
    {
      id: 1,
      type: 'multiple-choice',
      question: 'Which SQL command is used to retrieve data from a database?',
      options: ['GET', 'SELECT', 'RETRIEVE', 'FETCH'],
      correctAnswer: 'SELECT',
      explanation: 'SELECT is the SQL command used to query and retrieve data from database tables.'
    },
    {
      id: 2,
      type: 'multiple-choice',
      question: 'What does INNER JOIN return?',
      options: [
        'All records from both tables',
        'Only records with matching values in both tables',
        'All records from the left table',
        'All records from the right table'
      ],
      correctAnswer: 'Only records with matching values in both tables',
      explanation: 'INNER JOIN returns only the rows where there is a match in both tables.'
    },
    {
      id: 3,
      type: 'code',
      question: 'Write a SQL query to select all products with price greater than 100.',
      correctAnswer: 'SELECT * FROM products WHERE price > 100;',
      explanation: 'Use WHERE clause with comparison operator > to filter records.'
    },
    {
      id: 4,
      type: 'multiple-choice',
      question: 'Which clause is used to filter groups in SQL?',
      options: ['WHERE', 'HAVING', 'FILTER', 'GROUP'],
      correctAnswer: 'HAVING',
      explanation: 'HAVING is used to filter groups after GROUP BY, while WHERE filters individual rows.'
    },
    {
      id: 5,
      type: 'code',
      question: 'Write a SQL query to count the number of students grouped by age.',
      correctAnswer: 'SELECT age, COUNT(*) FROM students GROUP BY age;',
      explanation: 'Use COUNT(*) with GROUP BY to count records in each group.'
    },
    {
      id: 6,
      type: 'multiple-choice',
      question: 'What is the purpose of AUTO_INCREMENT?',
      options: [
        'To automatically update a column',
        'To automatically generate unique numbers for new rows',
        'To increment all values in a column',
        'To create an index'
      ],
      correctAnswer: 'To automatically generate unique numbers for new rows',
      explanation: 'AUTO_INCREMENT generates a unique number automatically when a new record is inserted.'
    },
    {
      id: 7,
      type: 'multiple-choice',
      question: 'Which JOIN returns all records from the left table?',
      options: ['INNER JOIN', 'RIGHT JOIN', 'LEFT JOIN', 'FULL JOIN'],
      correctAnswer: 'LEFT JOIN',
      explanation: 'LEFT JOIN returns all records from the left table and matched records from the right table.'
    },
    {
      id: 8,
      type: 'code',
      question: 'Write a SQL query to update the price of product with id=1 to 99.99.',
      correctAnswer: 'UPDATE products SET price = 99.99 WHERE id = 1;',
      explanation: 'Use UPDATE with SET to change values and WHERE to specify which record to update.'
    }
  ],
  Laravel: [
    {
      id: 9,
      type: 'multiple-choice',
      question: 'Which file contains web routes in Laravel?',
      options: ['routes/api.php', 'routes/web.php', 'app/routes.php', 'config/routes.php'],
      correctAnswer: 'routes/web.php',
      explanation: 'Web routes are defined in routes/web.php file.'
    },
    {
      id: 10,
      type: 'multiple-choice',
      question: 'What is Eloquent in Laravel?',
      options: [
        'A templating engine',
        'An ORM for database operations',
        'A routing system',
        'A validation library'
      ],
      correctAnswer: 'An ORM for database operations',
      explanation: 'Eloquent is Laravel\'s ORM (Object-Relational Mapping) for working with databases.'
    },
    {
      id: 11,
      type: 'code',
      question: 'Write a Laravel route that responds to GET /products and returns all products.',
      correctAnswer: 'Route::get(\'/products\', [ProductController::class, \'index\']);',
      explanation: 'Use Route::get() with the path and controller method.'
    },
    {
      id: 12,
      type: 'multiple-choice',
      question: 'Which command creates a new Laravel controller?',
      options: [
        'php artisan create:controller',
        'php artisan make:controller',
        'php artisan new:controller',
        'php artisan generate:controller'
      ],
      correctAnswer: 'php artisan make:controller',
      explanation: 'php artisan make:controller is the command to create a new controller.'
    },
    {
      id: 13,
      type: 'code',
      question: 'Write code to create a Product with name "Laptop" and price 999 using Eloquent.',
      correctAnswer: 'Product::create([\'name\' => \'Laptop\', \'price\' => 999]);',
      explanation: 'Use Model::create() with an array of attributes.'
    },
    {
      id: 14,
      type: 'multiple-choice',
      question: 'What does $fillable property do in a Laravel model?',
      options: [
        'Specifies which fields can be mass assigned',
        'Specifies required fields',
        'Specifies hidden fields',
        'Specifies validation rules'
      ],
      correctAnswer: 'Specifies which fields can be mass assigned',
      explanation: '$fillable defines which attributes can be mass assigned for security.'
    },
    {
      id: 15,
      type: 'multiple-choice',
      question: 'Which validation rule checks if a value is unique in the database?',
      options: ['exists', 'unique', 'distinct', 'different'],
      correctAnswer: 'unique',
      explanation: 'The unique rule validates that a value doesn\'t already exist in a database table.'
    },
    {
      id: 16,
      type: 'code',
      question: 'Write a migration line to create a string column named "email".',
      correctAnswer: '$table->string(\'email\');',
      explanation: 'Use $table->string() to create a VARCHAR column in migrations.'
    }
  ],
  React: [
    {
      id: 17,
      type: 'multiple-choice',
      question: 'What is JSX?',
      options: [
        'A JavaScript library',
        'A syntax extension for JavaScript',
        'A CSS framework',
        'A database query language'
      ],
      correctAnswer: 'A syntax extension for JavaScript',
      explanation: 'JSX is a syntax extension that allows writing HTML-like code in JavaScript.'
    },
    {
      id: 18,
      type: 'multiple-choice',
      question: 'Which hook is used to manage state in functional components?',
      options: ['useEffect', 'useState', 'useContext', 'useReducer'],
      correctAnswer: 'useState',
      explanation: 'useState is the hook for adding state to functional components.'
    },
    {
      id: 19,
      type: 'code',
      question: 'Write code to create a state variable "count" initialized to 0.',
      correctAnswer: 'const [count, setCount] = useState(0);',
      explanation: 'useState returns an array with the state value and setter function.'
    },
    {
      id: 20,
      type: 'multiple-choice',
      question: 'What are props in React?',
      options: [
        'Component properties passed from parent to child',
        'Component state variables',
        'CSS properties',
        'Event handlers'
      ],
      correctAnswer: 'Component properties passed from parent to child',
      explanation: 'Props are arguments passed to components, similar to function parameters.'
    },
    {
      id: 21,
      type: 'multiple-choice',
      question: 'When does useEffect with empty dependency array run?',
      options: [
        'On every render',
        'Only once on mount',
        'Only on unmount',
        'Never'
      ],
      correctAnswer: 'Only once on mount',
      explanation: 'useEffect with [] runs only once when the component mounts.'
    },
    {
      id: 22,
      type: 'code',
      question: 'Write code to map an array of products and render each product name in a list item.',
      correctAnswer: '{products.map(p => <li key={p.id}>{p.name}</li>)}',
      explanation: 'Use map() to transform array items into JSX elements, always include a key prop.'
    },
    {
      id: 23,
      type: 'multiple-choice',
      question: 'What is the purpose of the key prop in lists?',
      options: [
        'To style list items',
        'To help React identify which items have changed',
        'To sort the list',
        'To filter the list'
      ],
      correctAnswer: 'To help React identify which items have changed',
      explanation: 'Keys help React identify which items have changed, been added, or removed.'
    },
    {
      id: 24,
      type: 'multiple-choice',
      question: 'Which component from react-router-dom is used for navigation links?',
      options: ['Link', 'Navigate', 'Redirect', 'Anchor'],
      correctAnswer: 'Link',
      explanation: 'Link component is used to create navigation links without page reload.'
    }
  ],
  MongoDB: [
    {
      id: 25,
      type: 'multiple-choice',
      question: 'What is a document in MongoDB?',
      options: [
        'A table',
        'A row in JSON format',
        'A database',
        'A query'
      ],
      correctAnswer: 'A row in JSON format',
      explanation: 'A document is a record stored in JSON-like format (BSON).'
    },
    {
      id: 26,
      type: 'multiple-choice',
      question: 'Which operator is used to find values greater than a specified value?',
      options: ['$gt', '$gte', '$greater', '$more'],
      correctAnswer: '$gt',
      explanation: '$gt is the greater than operator in MongoDB queries.'
    },
    {
      id: 27,
      type: 'code',
      question: 'Write a MongoDB query to find all products with price greater than 100.',
      correctAnswer: 'db.products.find({ price: { $gt: 100 } })',
      explanation: 'Use find() with $gt operator for greater than comparisons.'
    },
    {
      id: 28,
      type: 'multiple-choice',
      question: 'Which method inserts a single document?',
      options: ['insert()', 'insertOne()', 'add()', 'create()'],
      correctAnswer: 'insertOne()',
      explanation: 'insertOne() is used to insert a single document into a collection.'
    },
    {
      id: 29,
      type: 'code',
      question: 'Write a MongoDB command to update the stock field to 50 for product with _id = 1.',
      correctAnswer: 'db.products.updateOne({ _id: 1 }, { $set: { stock: 50 } })',
      explanation: 'Use updateOne() with $set operator to update specific fields.'
    },
    {
      id: 30,
      type: 'multiple-choice',
      question: 'What does the $inc operator do?',
      options: [
        'Includes a field',
        'Increments a numeric value',
        'Inserts a document',
        'Indexes a collection'
      ],
      correctAnswer: 'Increments a numeric value',
      explanation: '$inc increments (or decrements with negative value) a numeric field.'
    },
    {
      id: 31,
      type: 'multiple-choice',
      question: 'Which operator adds an element to an array?',
      options: ['$add', '$push', '$append', '$insert'],
      correctAnswer: '$push',
      explanation: '$push adds an element to an array field.'
    },
    {
      id: 32,
      type: 'code',
      question: 'Write a MongoDB aggregation to calculate average price of all products.',
      correctAnswer: 'db.products.aggregate([{ $group: { _id: null, avgPrice: { $avg: "$price" } } }])',
      explanation: 'Use aggregate() with $group and $avg to calculate averages.'
    }
  ]
};