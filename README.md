# Task 01 - HTTP Server and Routing

A Node.js server (built-in `http` module) that returns JSON.

## Run
```
node server.js
```
Server starts on http://localhost:3000

## Routes
| Method | Route    | Response                                   | Status |
|--------|----------|--------------------------------------------|--------|
| GET    | /        | `{"message":"Welcome to my server"}`       | 200    |
| GET    | /about   | `{"name":"Task 01 API","version":"1.0.0"}` | 200    |
| GET    | /time    | `{"time":"<ISO date>"}`                    | 200    |
| GET    | /users   | `{"users":[{"id":1,...},{"id":2,...}]}`    | 200    |
| GET    | any other| `{"error":"Not Found","path":"..."}`       | 404    |
| other methods | any | `{"error":"Method Not Allowed"}`        | 405    |

## Test
```
curl -i http://localhost:3000/users
curl -i http://localhost:3000/xyz
```
