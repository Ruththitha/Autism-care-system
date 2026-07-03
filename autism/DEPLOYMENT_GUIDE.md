# Autism Care System - Deployment Guide

## 📋 Prerequisites

### Required Software:
1. **Java JDK 17+** - [Download](https://www.oracle.com/java/technologies/downloads/)
2. **Node.js 16+** - [Download](https://nodejs.org/)
3. **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/mysql/)
4. **Python 3.8+** - [Download](https://www.python.org/downloads/)
5. **Maven 3.6+** - [Download](https://maven.apache.org/download.cgi)

---

## 🚀 Setup on New Device

### Step 1: Install Prerequisites

**Windows:**
```bash
# Verify installations
java -version
node -v
npm -v
python --version
mvn -version
mysql --version
```

**Mac/Linux:**
```bash
# Verify installations
java -version
node -v
npm -v
python3 --version
mvn -version
mysql --version
```

---

### Step 2: Database Setup

#### 2.1 Start MySQL Server
```bash
# Windows
net start MySQL80

# Mac
brew services start mysql

# Linux
sudo systemctl start mysql
```

#### 2.2 Create Database
```bash
mysql -u root -p
```

**Enter your MySQL root password**, then run:
```sql
CREATE DATABASE autism_db;
USE autism_db;
SOURCE /path/to/autism/database/schema.sql;
EXIT;
```

#### 2.3 Update Database Credentials

**Edit:** `backend/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/autism_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

**⚠️ IMPORTANT:** Change `YOUR_MYSQL_USERNAME` and `YOUR_MYSQL_PASSWORD` to match your MySQL credentials.

---

### Step 3: ML Model Setup

```bash
cd ml-model

# Install dependencies
pip install -r requirements.txt

# Train the model (creates autism_model.pkl)
python train_model.py

# Start ML API server
python app.py
```

**ML API runs on:** `http://localhost:5000`

**Keep this terminal open!**

---

### Step 4: Backend Setup

**Open a NEW terminal:**

```bash
cd backend

# Install dependencies and build
mvn clean install

# Run Spring Boot application
mvn spring-boot:run
```

**Backend API runs on:** `http://localhost:8080`

**Keep this terminal open!**

---

### Step 5: Frontend Setup

**Open a NEW terminal:**

```bash
cd frontend

# Install dependencies
npm install

# Start React application
npm start
```

**Frontend runs on:** `http://localhost:3000`

**Browser will open automatically!**

---

## 🔧 Configuration Files to Update

### 1. Database Configuration
**File:** `backend/src/main/resources/application.properties`

```properties
# Update these lines with YOUR credentials
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 2. No Other Changes Needed!
- Frontend already points to `localhost:8080`
- Backend already points to `localhost:5000`
- All CORS settings are configured

---

## 📝 Quick Start Commands

**Terminal 1 - ML Model:**
```bash
cd ml-model
python app.py
```

**Terminal 2 - Backend:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm start
```

---

## ✅ Verify Installation

### 1. Check ML Model
```bash
curl http://localhost:5000/predict -X POST -H "Content-Type: application/json" -d "{\"answers\":[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1]}"
```

### 2. Check Backend
Open browser: `http://localhost:8080/api/learning/activities`

### 3. Check Frontend
Open browser: `http://localhost:3000`

---

## 🐛 Common Issues & Solutions

### Issue 1: MySQL Connection Failed
**Error:** `Communications link failure`

**Solution:**
1. Check MySQL is running: `mysql -u root -p`
2. Verify credentials in `application.properties`
3. Ensure database `autism_db` exists

### Issue 2: Port Already in Use
**Error:** `Port 8080 is already in use`

**Solution:**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8080 | xargs kill -9
```

### Issue 3: ML Model Not Found
**Error:** `FileNotFoundError: autism_model.pkl`

**Solution:**
```bash
cd ml-model
python train_model.py
```

### Issue 4: Maven Build Failed
**Error:** `Failed to execute goal`

**Solution:**
```bash
cd backend
mvn clean
mvn install -U
```

### Issue 5: npm Install Failed
**Error:** `EACCES permission denied`

**Solution:**
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 🌐 Network Access (Optional)

### To Access from Other Devices on Same Network:

#### 1. Find Your IP Address
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

#### 2. Update Frontend API Calls
**Edit:** `frontend/src/pages/*.js` files

Replace `localhost` with your IP:
```javascript
// Before
axios.get('http://localhost:8080/api/...')

// After
axios.get('http://192.168.1.100:8080/api/...')
```

#### 3. Update Backend CORS
**Edit:** `backend/src/main/java/com/autism/controller/*.java`

```java
@CrossOrigin(origins = {"http://localhost:3000", "http://192.168.1.100:3000"})
```

#### 4. Access from Other Device
Open browser: `http://192.168.1.100:3000`

---

## 📦 Database Backup & Restore

### Backup Database
```bash
mysqldump -u root -p autism_db > autism_backup.sql
```

### Restore Database
```bash
mysql -u root -p autism_db < autism_backup.sql
```

---

## 🔐 Security Notes

### For Production Deployment:

1. **Change JWT Secret**
   - Edit `application.properties`
   - Use strong random string

2. **Use Environment Variables**
   ```properties
   spring.datasource.password=${DB_PASSWORD}
   ```

3. **Enable HTTPS**
   - Configure SSL certificates
   - Update CORS settings

4. **Secure MySQL**
   - Create dedicated database user
   - Grant minimal permissions

---

## 📊 System Requirements

### Minimum:
- **RAM:** 4GB
- **Storage:** 2GB free space
- **CPU:** Dual-core processor

### Recommended:
- **RAM:** 8GB+
- **Storage:** 5GB+ free space
- **CPU:** Quad-core processor

---

## 📞 Support

If you encounter issues:
1. Check all 3 terminals are running
2. Verify database connection
3. Check firewall settings
4. Review error logs in each terminal

---

## ✨ Success Checklist

- [ ] MySQL installed and running
- [ ] Database `autism_db` created
- [ ] Schema loaded successfully
- [ ] ML model trained (autism_model.pkl exists)
- [ ] ML API running on port 5000
- [ ] Backend running on port 8080
- [ ] Frontend running on port 3000
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can complete screening
- [ ] Can play games
- [ ] Can view dashboard

---

## 🎉 You're All Set!

Access the application at: **http://localhost:3000**

Default test flow:
1. Register new account
2. Login
3. Complete 20-question screening
4. View results and recommendations
5. Play learning games
6. Check dashboard analytics
