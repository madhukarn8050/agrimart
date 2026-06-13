# AgriMart - Agriculture E-Commerce Management System

AgriMart is a full-stack e-commerce platform designed to connect farmers directly with customers and vendors. It empowers farmers to sell their produce at better prices while providing customers with fresh, high-quality agricultural products.

## 🚀 Features

-   **User Roles**:
    -   **Farmers**: Add and manage products, view inventory.
    -   **Customers**: Browse products, add to cart, and place orders.
    -   **Vendors**: Bulk purchasing options (logic implemented).
    -   **Admin**: Manage users, view all orders, and oversee the platform.
-   **Product Management**: Farmers can list produce with images, prices, and stock levels.
-   **Shopping Cart**: Fully functional cart with quantity adjustments.
-   **Checkout System**: Streamlined checkout process for placing orders.
-   **Authentication**: Secure JWT-based authentication for all user roles.
-   **Responsive Design**: Modern, mobile-friendly UI built with Tailwind CSS.

## 🛠️ Tech Stack

-   **Frontend**: React.js, Tailwind CSS, Vite
-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB
-   **Authentication**: JSON Web Tokens (JWT)

## 📋 Prerequisites

Before running the project, ensure you have the following installed:

-   [Node.js](https://nodejs.org/) (v14 or higher)
-   [MongoDB](https://www.mongodb.com/) (Local or Atlas connection string)
-   [Git](https://git-scm.com/)

## 🔧 Installation & Setup

Follow these steps to get the project running locally.

### 1. Clone the Repository

```bash
git clone https://github.com/VarshithKumarK/AgriMart.git
cd AgriMart
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd ../frontend
npm install
```

## 🏃‍♂️ Running the Application

### Start the Backend Server

Open a terminal in the `backend` directory:

```bash
npm run dev
```
The server will start on `http://localhost:5000`.

### Start the Frontend Application

Open a new terminal in the `frontend` directory:

```bash
npm run dev
```
The application will start on `http://localhost:5173` (or the port shown in your terminal).

## 🌱 Seeding Data (Optional)

To populate the database with sample products and users:

1.  Ensure your `.env` file is correctly set up in the `backend` folder.
2.  Run the seeder script:

```bash
cd backend
node seeder.js
```
*Note: This will clear existing data and add sample data.*

## 👥 User Credentials (for Testing)

You can use the following credentials to test different roles (if seeded):

-   **Admin**: `admin@example.com` / `123456`
-   **Farmer**: `farmer@example.com` / `123456`
-   **Customer**: `customer@example.com` / `123456`

## 📄 License

This project is licensed under the MIT License.
