# Driver Location Service

## Overview

A nodejs application to store and retrive driver location data. This service used to simulate a driver location service for a ride-hailing platform. 


## Features

* Store driver latest location 
* Get latest driver location
* Get driver location history

## Tech stack & Dependencies

* Node.js version 22 or higher
* Express.js
* Mongoose
* MongoDB
* Zod

## Installation

1. Clone the project to your machine
    ```bash
    git clone git@github.com:NizamSaidin/drivers-location-service.git
    ``` 

2. Run `npm install` to get all packages

## Environment setup
copy `.env.example` to `.env` and set these variables accordingly or leave them as defaults.

```
 cp .env.example .env
```

* `DB_HOST` for your Mongo DB url (default is `mongodb://localhost:27017/drivers-location-service`)
* `PORT` for the app port (default is `3030`) - change this port if necessary if there is a conflict with another service


## Run the app
```bash
npm run dev
```

## Run simulation script
To simulate driver location updates, run the script:
```bash
npm run simulate
```

## API end points

### Store driver location

* URL  : `POST /location`
* Body :

  * `driver_id` as text
  * `latitude` as number
  * `longitude` as number
```bash
curl -X POST http://localhost:3030/location \
-H "Content-Type: application/json" \
-d '{
  "driver_id": "driver_001",
  "latitude": 1.3521,
  "longitude": 103.8198
}'
```


### Get driver's latest location

* URL  : `GET /location/:driver_id`
```bash
curl -X GET http://localhost:3030/location/driver_001
```

### Get driver location history

* URL  : `GET /location/:driver_id/history`
```bash
curl -X GET http://localhost:3030/location/driver_001/history
```


## Total time spent
Approximately 1.5 days including setup, coding, testing, and documentation.

## Future improvements

1. Add authentication as per requested
2. Add caching to speed up fetching of latest driver location
3. Add rate limiting to prevent abuse of the API
4. Implement unit tests for the API endpoints