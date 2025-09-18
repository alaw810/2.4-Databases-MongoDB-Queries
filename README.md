# 🍽️ MongoDB Restaurants Queries

## 📄 Description
This project contains a set of **32 MongoDB queries** designed to practice filtering, projection, sorting, and aggregation using the **NYC Restaurants dataset**.

---

## 💻 Technologies Used
- **MongoDB** (community edition, run in Docker)  
- **MongoDB Compass** (GUI for testing queries)  
- **mongosh** (MongoDB shell for running queries)  
- **JavaScript (.js) files** to store the queries  

---

## 📋 Requirements
- Docker installed and running  
- A running MongoDB container with the `restaurants.json` dataset imported  

---

## 🛠️ Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/alaw810/2.4-Databases-MongoDB-Queries.git
   ```
2. Make sure your MongoDB container is running:
   ```bash
   docker ps
   ```
3. Import the dataset if not already imported:
   ```bash
   mongoimport --host localhost --port 27017 --db test --collection restaurants --file restaurants.json
   ```

---

## ▶️ Execution
- Open **mongosh** connected to your MongoDB instance:
  ```bash
  mongosh
  use test
  ```
- Load the queries file:
  ```bash
  load("restaurants.queries.js")
  ```
- You can also run each query directly inside Compass using the **Filter** and **Project** fields.

---

## 🌐 Deployment
This project is intended for **local development and learning purposes**.  
For deployment in a production environment, ensure:
- MongoDB is properly secured (authentication enabled, no public exposure).  
- Queries are tested and optimized with indexes if necessary. 