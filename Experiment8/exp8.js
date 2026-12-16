use studentDB

// 1. Insert 5 student records
db.students.insertMany([
    { name: "Aarav", age: 19, course: "BCA" },
    { name: "Priya", age: 22, course: "MCA" },
    { name: "Rohan", age: 21, course: "B.Tech" },
    { name: "Sneha", age: 18, course: "B.Sc" },
    { name: "Vikram", age: 24, course: "M.Tech" }
])

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne(
    { name: "Aarav" },
    { $set: { age: 20 } }
)

// 4. Delete one student
db.students.deleteOne({ name: "Sneha" })

// Verify final records
db.students.find()
