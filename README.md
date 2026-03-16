# Basketball Jersey Store (VueJS + Firebase)

Basketball Jersey Store is a single-page web application that allows users to browse, search, and manage basketball jersey products. The application provides an interactive and responsive shopping experience where users can explore product details, manage items, and interact with the store.

This project is developed using **VueJS**, **Vuex**, and **Bootstrap**, while **Firebase Firestore**, **Firebase Authentication**, and **Firebase Storage** are used to manage data and user accounts.

---

# Features

* Browse basketball jersey products
* Search products by product name
* View detailed product information including image, description, and price
* Add new products
* Edit or remove products
* User registration and login
* Like products
* Submit feedback
* Responsive design for desktop, tablet, and mobile devices

---

# Technologies Used

Frontend

* VueJS
* Vuex
* Vue Router
* Bootstrap

Backend

* Firebase Firestore
* Firebase Authentication
* Firebase Storage

Other Tools

* JavaScript
* HTML
* CSS

---

# Application Architecture

The application follows a **Single Page Application (SPA)** architecture.

```
User Interface (Vue Components)
        │
        ▼
Vue Router
        │
        ▼
Vuex Store (State Management)
        │
        ▼
Firebase (Firestore + Authentication + Storage)
```

Vue components manage the UI, Vuex manages application state, and Firebase provides database and authentication services.

---

# Main Pages

Home Page
Displays the store introduction and navigation.

Product List Page
Shows all available basketball jerseys.

Search Page
Allows users to search for products by name.

Product Detail Page
Displays detailed information including product images, descriptions, and price.

Login Page
Allows existing users to log in.

Sign Up Page
Allows new users to create an account.

Profile Page
Displays user profile information.

Add Product Page
Allows users to add new products to the store.

Feedback Page
Allows users to submit comments and feedback.

---

# How to Run the Project

1. Clone the repository

```
git clone https://github.com/your-username/basketball-store-vue.git
```

2. Navigate to the project folder

```
cd store
```

3. Install dependencies

```
npm install
```

4. Run the development server

```
npm run serve
```

5. Open the application in the browser

```
http://localhost:8080
```

---

# Firebase Configuration

The project uses Firebase services for backend functionality:

* Firebase Firestore Database
* Firebase Authentication
* Firebase Storage

Firebase configuration is included in the project. When running the application, it connects to the configured Firebase project to retrieve and store product data.


---

# Author

Do Thanh An
Student ID: 104182588

---

# License

This project is developed for educational purposes.

---
