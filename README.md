
# Website Visit Tracker

## Backend Setup (Node.js & Redis)

1. **Install Dependencies**:
   In the `backend` directory, run:
   ```bash
   npm install
   ```

2. **Run Redis**:
   Make sure Redis is installed and running on the default port `6379`. 
   You can use the command below to check if Redis is running:
   ```bash
   redis-server
   ```

3. **Start the Server**:
   Run the following command to start the backend:
   ```bash
   node server.js
   ```

4. **API Endpoints**:
   - `POST /update-stats`: Updates visit count for a given country code.
   - `GET /get-stats`: Retrieves visit statistics for all countries.

## Frontend Setup (React)

1. **Install Dependencies**:
   In the `frontend` directory, run:
   ```bash
   npm install
   ```

2. **Start the React App**:
   Run the following command to start the frontend:
   ```bash
   npm start
   ```

   The React app will be running at `http://localhost:3000`.

## Testing (Jest)

1. **Install Testing Dependencies**:
   In the `testing` directory, run:
   ```bash
   npm install
   ```

2. **Run Tests**:
   Use the following command to run the tests:
   ```bash
   npx jest
   ```





