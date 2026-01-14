# MongoDB Setup Instructions

## Windows

### Option 1: Install MongoDB Community Server (Recommended)

1. **Download MongoDB**
   - Go to https://www.mongodb.com/try/download/community
   - Select "Windows" platform
   - Download and run the installer

2. **Install MongoDB**
   - Choose "Complete" installation
   - Install MongoDB as a Service (check the box)
   - Install MongoDB Compass (optional GUI tool)

3. **Verify Installation**
   ```cmd
   mongod --version
   ```

4. **Start MongoDB Service**
   ```cmd
   net start MongoDB
   ```

### Option 2: Use MongoDB Docker Container (If you have Docker)

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## macOS

```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify
mongod --version
```

## Linux (Ubuntu/Debian)

```bash
# Import MongoDB public GPG Key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Reload package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod

# Verify
mongod --version
```

## Checking if MongoDB is Running

### Windows
```cmd
# Check service status
sc query MongoDB

# Or check with net
net start | findstr MongoDB
```

### macOS/Linux
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Or use systemctl (Linux)
sudo systemctl status mongod
```

## Common MongoDB Commands

### Start MongoDB Service
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Stop MongoDB Service
```bash
# Windows
net stop MongoDB

# macOS
brew services stop mongodb-community

# Linux
sudo systemctl stop mongod
```

### Restart MongoDB Service
```bash
# Windows
net stop MongoDB && net start MongoDB

# macOS
brew services restart mongodb-community

# Linux
sudo systemctl restart mongod
```

## Alternative: MongoDB Atlas (Cloud Database)

If you prefer not to install MongoDB locally, you can use MongoDB Atlas (free tier available):

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Create a database user
5. Whitelist your IP address (or use 0.0.0.0/0 for development)
6. Get your connection string
7. Update `backend/.env`:
   ```
   # Replace <USERNAME>, <PASSWORD>, and <CLUSTER> with your actual credentials
   MONGODB_URI=mongodb+srv://<USERNAME>:<PASSWORD>@<CLUSTER>.mongodb.net/floralis?retryWrites=true&w=majority
   ```

## Verify MongoDB Connection

After starting MongoDB, test the connection:

```bash
cd backend
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/floralis').then(() => console.log('✓ Connected to MongoDB')).catch(err => console.error('✗ Connection failed:', err.message));"
```

## Next Steps

Once MongoDB is running, proceed with seeding the database:

```bash
cd backend
npm run seed
```

This will create:
- Sample products in all categories
- Admin user (username: admin, password: admin123)
