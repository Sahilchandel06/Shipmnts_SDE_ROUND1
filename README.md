# Shipment Management API

A Node.js REST API for managing maritime shipments, vessels, voyages, and containers. This API allows you to track ships, manage voyages, and handle container shipments with due dates and late charges.

## Project Overview

The Shipment Management API is built with Express.js and MongoDB, designed to manage:

- **Vessels/Ships**: Cargo ships with capacity information
- **Voyages**: Trips made by ships to various destinations
- **Containers**: Individual cargo containers with delivery schedules and late charge calculations

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB (Mongoose 9.9.2)
- **Middleware**:
  - CORS for cross-origin requests
  - dotenv for environment variable management
- **Development**: Nodemon for auto-reloading

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd sde-interview-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shipment_db
NODE_ENV=development
```

4. Start the server:

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5000`

## Project Structure

```
sde-interview-api/
├── src/
│   ├── config/
│   │   └── db.js              # Database connection configuration
│   ├── controllers/           # Business logic (placeholder)
│   ├── middleware/            # Custom middleware (placeholder)
│   ├── models/
│   │   ├── Ship.js            # Ship/Vessel schema
│   │   ├── Voyage.js          # Voyage schema
│   │   └── Container.js       # Container schema
│   └── routes/
│       └── Shiproutes.js      # API routes
├── server.js                  # Express app setup and server initialization
├── package.json               # Project dependencies
└── README.md                  # This file
```

## API Endpoints

### Health Check

- **GET** `/health`
  - Returns API status
  - Response: `{ success: true, message: "API is running" }`

### Vessels

- **POST** `/vessels`
  - Create a new vessel
  - Request body:
    ```json
    {
      "name": "Ship Name",
      "vessel_number": "VESSEL-001",
      "capacity": 500
    }
    ```
  - Validation:
    - All fields are required
    - Capacity must be greater than 0
    - Vessel number must be unique

### Voyages

- **POST** `/voyages`
  - Create a new voyage
  - Request body:
    ```json
    {
      "vessel_id": "64a1b2c3d4e5f6g7h8i9j0k1",
      "voyage_number": "VOY-001",
      "destination": "Singapore",
      "status": "PLANNED",
      "effective_route": ["Port1", "Port2", "Port3"]
    }
    ```
  - Validation:
    - vessel_id, voyage_number, and destination are required
    - vessel_id must reference an existing vessel
    - voyage_number must be unique
  - Status options: PLANNED, SAILING, COMPLETED

### Containers

- **POST** `/voyages/:id/container`
  - Add a container to a voyage
  - Request body:
    ```json
    {
      "container_number": "CONT-001",
      "due_date": "2024-12-31",
      "destination": "Singapore",
      "late_charge": 100
    }
    ```
  - Validation:
    - All fields are required
    - Container must be associated with a valid voyage

## Data Models

### Ship

```javascript
{
  _id: ObjectId,
  name: String,           // Required
  vessel_number: String,  // Required, Unique
  capacity: Number        // Required, Min: 1
}
```

### Voyage

```javascript
{
  _id: ObjectId,
  vessel_id: String,           // Required
  voyage_number: String,       // Required
  vessel_number: ObjectId,     // Reference to Ship
  destination: String,         // Required
  status: String,              // Enum: PLANNED, SAILING, COMPLETED
  effective_route: [String]    // Array of ports
}
```

### Container

```javascript
{
  _id: ObjectId,
  voyage_id: ObjectId,         // Reference to Voyage
  container_number: String,    // Required
  destination: String,         // Required
  due_date: Date,             // Required
  late_charge: Number         // Required (penalty for late delivery)
}
```

## Error Handling

The API returns appropriate HTTP status codes:

- **200**: Successful GET request
- **201**: Successful POST request (resource created)
- **400**: Bad Request (missing/invalid fields)
- **404**: Not Found (resource not found)
- **409**: Conflict (duplicate vessel_number or voyage_number)
- **500**: Server Error

## Development

### Running in Development Mode

```bash
npm run dev
```

This uses Nodemon to automatically restart the server when files change.

### Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server with Nodemon in development mode
- `npm test` - Run tests (currently not implemented)

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000                                              # Server port
MONGODB_URI=mongodb://localhost:27017/shipment_db     # MongoDB connection string
NODE_ENV=development                                   # Environment mode
```
