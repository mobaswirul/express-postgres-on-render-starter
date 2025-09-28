# PostgreSQL (from Render) + Node/Express Starter

A tiny API tutorial that connects to a shared PostgreSQL database on **Render**.

* `GET /` — welcome message
* `GET /api/gettime` — returns the current time **from the database** (proof the DB connection works)

## 1) Prerequisites

* Node.js 18+ installed
* A Render account (free)
* You won't need to install PostgreSQL locally to follow this tutorial.

---

## 2) Files you’ll need

**`index.js`**, **`package.json`** already provided.

**`.env`**
```
DATABASE_URL={copy paste the external URL from Render here}
PORT=3000
```

**`.gitignore`**
```
node_modules
.env
```

---

## 3) Set up the shared PostgreSQL on Render (one-time)

1. Log in to **Render** → **New** → **PostgreSQL**.
2. Give your DB a name (e.g., `team-shared-db`).
3. Create it. Render will show you a **Connection** section with a **Database URL** (looks like `postgres://user:pass@host:port/dbname`).
4. Copy that URL. This is your `DATABASE_URL`.

---

## 4) Code explanation
Read the comments in **`index.js`**.

## 5) Run the server locally

1. Create a file called **`.env`** in your project root:

   ```
   DATABASE_URL=postgres://USER:PASSWORD@HOST:PORT/DBNAME
   PORT=3000
   ```

2. Install and start:

   ```bash
   npm install
   npm run dev     
    # or: node index.js
   ```

3. Test in your browser:

   * `http://localhost:3000/` → welcome JSON
   * `http://localhost:3000/api/gettime` → should return `{ time: "..." }` from Postgres

If `/api/gettime` works, your DB connection is good.

---