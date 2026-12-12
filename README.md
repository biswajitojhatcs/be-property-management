## Environment Configuration

```env
DATABASE_URL=mysql://username:password@localhost:3306/property_management
DATABASE_USER=username
DATABASE_PASSWORD=password
DATABASE_NAME=property_management
DATABASE_HOST=localhost
DATABASE_PORT=3306

PORT=8080

JWT_SECRET_KEY=your_secret_key
JWT_EXPIRES_IN=24h
```

# API Documentation

## **Base URL:** `http://localhost:8080`

## Authentication

### 1. Register

**`POST /auth/register`**

**Request Body:**

```json
{
  "firstName": "Biswajit",
  "lastName": "Ojha",
  "email": "biswajit@email.com",
  "password": "mypassword",
  "role": "PROPERTY_OWNER"
}
```

**Success Status:** `201`

**Response:**

```json
{
  "message": "User registered successfully.",
  "data": {
    "id": 5,
    "firstName": "Biswajit",
    "lastName": "Ojha",
    "email": "biswajit@email.com",
    "role": "PROPERTY_OWNER"
  }
}
```

### 2. Login

**`POST /auth/login`**

**Request Body:**

```json
{
  "email": "biswajit@email.com",
  "password": "mypassword"
}
```

**Success Status:** `200`

**Response:**

```json
{
  "id": 5,
  "firstName": "Biswajit",
  "lastName": "Ojha",
  "email": "biswajit@email.com",
  "role": "PROPERTY_OWNER",
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJpZCI6NSwicm9sZSI6IlBST1BFUlRZX09XTkVSIiwiaWF0IjoxNzk1NzAyMzY4LCJleHAiOjE3OTU3MDk1Njh9.doCp16uouWSYIc5_LXGm2qi5k8Z9eeGh94H3S_FBrGM",
  "tokenType": "Bearer"
}
```

## Locations

### 1. State List

**`GET /locations/stateList`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Success Status:** `200`

**Response:**

```json
[
  {
    "id": 1,
    "name": "Andaman and Nicobar Islands",
    "type": "Union Territory"
  },
  {
    "id": 26,
    "name": "Odisha",
    "type": "State"
  }
]
```

### 2. City List

**`GET /locations/cityList/:stateId`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Success Status:** `200`

**Response:**

```json
[
  {
    "id": 100,
    "name": "Bhubaneswar",
    "stateId": 26
  },
  {
    "id": 380,
    "name": "Khordha",
    "stateId": 26
  }
]
```

## Properties

### 1. Create Property

**`POST /properties/create`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
Content-Type: multipart/form-data
```

#### Form-Data Payload

| Field           | Value                              |
| :-------------- | :--------------------------------- |
| `title`         | `1BHK in Patia`                    |
| `description`   | `1 Bed room, 1 Hall and 1 Kitchen` |
| `stateId`       | 26                                 |
| `cityId`        | 100                                |
| `address`       | `Patia, Bhubaneswar`               |
| `price`         | 1000                               |
| `noOfBedrooms`  | 1                                  |
| `noOfBathrooms` | 1                                  |
| `plotSize`      | 1200                               |
| `rentType`      | `DAILY`                            |
| `propertyType`  | `INDEPENDENT_HOUSE_VILLA`          |
| `file`          | `picture.jpg`                      |

**Success Status:** `201`

**Response:**

```json
{
  "message": "Property added successfully.",
  "data": {
    "id": 2,
    "title": "1BHK in patia",
    "description": "1 Bed room, 1 Hall and 1 Kitchen",
    "stateId": 26,
    "cityId": 100,
    "address": "Patia, Bhubaneswar",
    "price": 1000,
    "noOfBedrooms": 1,
    "noOfBathrooms": 1,
    "plotSize": 1200,
    "imageUrl": "picture-33a37d21-cc30-4ab9-a0ba-c66eb11c5ae7.jpg",
    "rentType": "DAILY",
    "propertyType": "INDEPENDENT_HOUSE_VILLA",
    "status": "PENDING",
    "createdById": 5
  }
}
```

### 2. Property List

**`GET /properties/getAll`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Success Status:** `200`

**Response:**

```json
[
  {
    "id": 2,
    "title": "1Bhk in patia",
    "description": "it's an independent house",
    "address": "Patia, Bhubaneswar",
    "price": 1000,
    "noOfBedrooms": 1,
    "noOfBathrooms": 2,
    "plotSize": 1000,
    "imageUrl": "picture-33a37d21-cc30-4ab9-a0ba-c66eb11c5ae7.jpg",
    "rentType": "DAILY",
    "propertyType": "INDEPENDENT_HOUSE_VILLA",
    "status": "PENDING",
    "createdById": 5,
    "createdBy": {
      "email": "biswajit@email.com",
      "firstName": "Biswajit",
      "lastName": "Ojha"
    },
    "state": {
      "id": 26,
      "name": "Odisha",
      "type": "State"
    },
    "city": {
      "id": 100,
      "name": "Bhubaneswar",
      "stateId": 26
    }
  }
]
```

### 3. Property Status Update

**`POST /properties/updateStatus`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "propertyId": 2,
  "status": "APPROVED"
}
```

**Success Status:** `200`

**Response:**

```json
{
  "message": "Status updated successfully.",
  "data": {
    "id": 2,
    "title": "1Bhk in patia",
    "description": "it's an independent house",
    "stateId": 26,
    "cityId": 100,
    "address": "Patia, Bhubaneswar",
    "price": 1000,
    "noOfBedrooms": 1,
    "noOfBathrooms": 2,
    "plotSize": 1000,
    "imageUrl": "picture-lake-33a37d21-cc30-4ab9-a0ba-c66eb11c5ae7.jpg",
    "rentType": "DAILY",
    "propertyType": "INDEPENDENT_HOUSE_VILLA",
    "status": "APPROVED",
    "createdById": 5
  }
}
```

## File Serving

### 1. Get file

**`GET /files/:fileName`**

#### Example:

`<img src="http://localhost:8080/files/picture.jpg" alt="Image" />`

## Bookings

### 1. Create Booking

**`POST /bookings/create`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "startDate": "2026-11-30T14:24:49.750Z",
  "endDate": "2026-11-30T18:29:59.000Z",
  "propertyId": 2
}
```

**Success Status:** `201`

**Response:**

```json
{
  "message": "Booked successfully.",
  "data": {
    "id": 13,
    "bookingId": "BKG-261130-411C44",
    "startDate": "2026-11-30T14:24:49.750Z",
    "endDate": "2026-11-30T18:29:59.000Z",
    "status": "PENDING",
    "bookedById": 4,
    "propertyId": 2
  }
}
```

### 2. Booking List

**`GET /bookings/getAll`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Success Status:** `200`

**Response:**

```json
[
  {
    "id": 1,
    "bookingId": "BKG-261130-0015E1",
    "startDate": "2026-11-30T10:51:00.000Z",
    "endDate": "2026-11-30T10:51:00.000Z",
    "status": "PENDING",
    "bookedById": 4,
    "propertyId": 2,
    "bookedBy": {
      "id": 4,
      "firstName": "first",
      "lastName": "last",
      "email": "customer@email.com"
    },
    "property": {
      "id": 2,
      "address": "Patia, Bhubaneswar",
      "title": "1Bhk in patia",
      "stateId": 26,
      "cityId": 100,
      "rentType": "DAILY",
      "price": 1000,
      "createdBy": {
        "id": 5,
        "firstName": "Biswajit",
        "lastName": "Ojha",
        "email": "biswajit@email.com"
      },
      "state": {
        "id": 26,
        "name": "Odisha",
        "type": "State"
      },
      "city": {
        "id": 100,
        "name": "Bhubaneswar",
        "stateId": 26
      }
    }
  }
]
```

### 3. Booking Status Update

**`POST /bookings/updateStatus`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Request Body:**

```json
{
  "bookingId": 14,
  "bookingStatus": "CHECKED_IN"
}
```

**Success Status:** `200`

**Response:**

```json
{
  "message": "Status updated successfully.",
  "data": {
    "id": 14,
    "bookingId": "BKG-261205-7E4466",
    "startDate": "2026-12-05T14:24:49.750Z",
    "endDate": "2026-12-06T18:29:59.000Z",
    "status": "CHECKED_IN",
    "bookedById": 4,
    "propertyId": 2
  }
}
```

### 4. Current And Upcoming Bookings For Property

**`GET /bookings/currentAndUpcomingBookings/:propertyId`**

**Headers:**

```http
Authorization: Bearer <your_jwt_token>
```

**Success Status:** `200`

**Response:**

```json
[
  {
    "id": 14,
    "bookingId": "BKG-261205-7E4466",
    "startDate": "2026-12-05T14:24:49.750Z",
    "endDate": "2026-12-06T18:29:59.000Z",
    "status": "CHECKED_IN",
    "bookedById": 4,
    "propertyId": 2
  }
]
```
