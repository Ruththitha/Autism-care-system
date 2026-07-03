# 🚀 QUICK START - Autism Care System

## ⚠️ IMPORTANT: Database Configuration Required

**YES, you need to configure the database connection on the new device!**

---

## 📝 3-Minute Setup

### 1️⃣ Install Required Software (One-time)
- Java JDK 17+
- Node.js 16+
- MySQL 8.0+
- Python 3.8+
- Maven 3.6+

### 2️⃣ Configure Database (REQUIRED)
```bash
# Start MySQL and create database
mysql -u root -p
CREATE DATABASE autism_db;
USE autism_db;
SOURCE database/schema.sql;
EXIT;
```

### 3️⃣ Update Database Password (REQUIRED)
**Edit:** `backend/src/main/resources/application.properties`

Change this line:
```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 4️⃣ Run the Application
```bash
# Terminal 1 - ML Model
cd ml-model
pip install -r requirements.txt
python train_model.py
python app.py

# Terminal 2 - Backend
cd backend
mvn spring-boot:run

# Terminal 3 - Frontend
cd frontend
npm install
npm start
```

### 5️⃣ Access Application
Open browser: **http://localhost:3000**

---

## 📚 Detailed Instructions

See **DEPLOYMENT_GUIDE.md** for:
- Complete setup instructions
- Troubleshooting guide
- Network access configuration
- Security best practices

---

## ❓ Why Database Configuration is Needed?

**Each device has different MySQL credentials:**
- Different root passwords
- Different usernames
- Different security settings

**You MUST update:**
1. `application.properties` with YOUR MySQL password
2. Create the database on YOUR MySQL server
3. Load the schema into YOUR database

**The application.properties file is NOT shared** because it contains sensitive credentials specific to each environment.

---

## 🔧 What Needs Configuration?

### ✅ MUST Configure:
- MySQL username/password in `application.properties`
- Create database `autism_db`
- Load schema from `database/schema.sql`

### ❌ NO Configuration Needed:
- Frontend API endpoints (already set to localhost:8080)
- Backend ML model URL (already set to localhost:5000)
- CORS settings (already configured)
- Port numbers (8080, 5000, 3000)

---

## 🎯 Configuration Checklist

- [ ] MySQL installed and running
- [ ] Database `autism_db` created
- [ ] Schema loaded from `database/schema.sql`
- [ ] Updated `application.properties` with YOUR password
- [ ] ML model trained (run `train_model.py`)
- [ ] All dependencies installed (npm, pip, maven)

---

## 🆘 Need Help?

1. **Read:** DEPLOYMENT_GUIDE.md (comprehensive guide)
2. **Check:** SETUP_CONFIG.txt (configuration template)
3. **Verify:** All 3 terminals are running without errors

---

## 📊 System Architecture

```
Frontend (React)          Backend (Spring Boot)      ML Model (Flask)
Port: 3000        →       Port: 8080          →      Port: 5000
                                ↓
                          MySQL Database
                          Port: 3306
```

---

## ✨ First Time Setup Summary

1. Install prerequisites (Java, Node, MySQL, Python, Maven)
2. Create MySQL database and load schema
3. Update `application.properties` with YOUR MySQL password
4. Train ML model: `python train_model.py`
5. Start all 3 services (ML, Backend, Frontend)
6. Access: http://localhost:3000

**Total Time:** ~15-20 minutes (including installations)

---

## 🎉 Ready to Go!

Once configured, you can:
- Register users
- Complete autism screening
- Get ML predictions
- Play learning games
- Track performance
- View analytics dashboard
