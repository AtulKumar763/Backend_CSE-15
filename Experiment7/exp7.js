// 1. Switch to (and create) database 'studentDB'
use studentDB

// 2. Explicitly create the 'students' collection
db.createCollection("students")

// 3. Verify database and collections
show dbs
show collections
