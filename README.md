# ✨ Quote Generator with History

A full-stack web application that generates random inspirational quotes using an external API and stores every generated quote in MongoDB for future reference.

## 🚀 Features

- Generate random inspirational quotes.
- Fetch quotes from an external API.
- Display quote and author details.
- Automatically save generated quotes in MongoDB.
- View previously generated quotes in History.
- Copy quotes to clipboard.
- Responsive and user-friendly interface.
- Persistent quote history.

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**External API**
- DummyJSON Quotes API

## 📁 Project Structure

```text
Quote-Generator/
│
├── models/
│   └── quoteModel.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/GowthamR-2007/Quote-Generator-with-History.git
```

2. Navigate to the project folder:

```bash
cd Quote-Generator-with-History
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

6. Open your browser:

```text
http://localhost:5000
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/test` | Test API |
| GET | `/api/quote` | Generate and save a random quote |
| GET | `/api/history` | Retrieve saved quote history |

## 🌐 External API

[DummyJSON Quotes API](https://dummyjson.com/quotes/random)

## 🎯 Project Objective

The main objective of this project is to understand external API integration, backend development, database connectivity, and persistent data storage using MongoDB.

## 👨‍💻 Developer

**Gowtham R-2007**

GitHub: [GowthamR-2007](https://github.com/GowthamR-2007)

---

⭐ If you find this project useful, consider giving it a star!
