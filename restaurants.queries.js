// 1. Show all documents in the Restaurants collection
db.restaurants.find()

// 2. Show restaurant_id, name, borough, and cuisine for all documents
db.restaurants.find({}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 3. Show restaurant_id, name, borough, and cuisine but exclude _id
db.restaurants.find({}, {_id: 0, restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 4. Show restaurant_id, name, borough, and zip code but exclude _id
db.restaurants.find({}, {restaurant_id: 1, name: 1, borough: 1, "address.zipcode": 1, _id: 0})

// 5. Show all restaurants located in the Bronx
db.restaurants.find({borough: "Bronx"})

// 6. Show the first 5 restaurants located in the Bronx
db.restaurants.find({borough: "Bronx"}).limit(5)

// 7. Show the next 5 restaurants after skipping the first 5 in the Bronx
db.restaurants.find({borough: "Bronx"}).skip(5).limit(5)

// 8. Find restaurants with a score greater than 90
db.restaurants.find({"grades.score": {$gt: 90}})

// 9. Find restaurants with a score greater than 80 but less than 100
db.restaurants.find({"grades.score": {$gt: 80, $lt: 100}})

// 10. Find restaurants located at a latitude less than -95.754168
db.restaurants.find({"address.coord.0": {$lt: -95.754168}})

// 11. Find restaurants that do not prepare any 'American' cuisine, have a grade score above 70, and longitude less than -65.754168
db.restaurants.find({$and:[{cuisine: {$ne: "American"}}, {"grades.score": {$gt: 70}}, {"address.coord.0": {$lt: -65.754168}}]})

// 12. Same as 11 but without using $and operator
db.restaurants.find({cuisine: {$ne: "American"}, "grades.score": {$gt: 70}, "address.coord.0": {$lt: -65.754168}})

// 13. Find restaurants that do not prepare 'American', got a grade 'A', and do not belong to Brooklyn. Show results ordered by cuisine descending
db.restaurants.find({cuisine: {$ne: "American"}, "grades.grade": "A", borough: {$ne: "Brooklyn"}}).sort({cuisine: -1})

// 14. Find restaurant_id, name, borough, and cuisine for restaurants whose name begins with 'Wil'
db.restaurants.find({name: /^Wil/},{restaurant_id: 1, name: 1, borough: 1, cuisine: 1})


// 15. Find restaurant_id, name, borough, and cuisine for restaurants whose name ends with 'ces'
db.restaurants.find({name: /ces$/},{restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 16. Find restaurant_id, name, borough, and cuisine for restaurants whose name contains 'Reg'
db.restaurants.find({name: /Reg/},{restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 17. Find restaurants in the Bronx that prepare either American or Chinese dishes
db.restaurants.find({borough: "Bronx", cuisine: {$in: ["American", "Chinese"]}})

// 18. Find restaurant_id, name, borough, and cuisine for restaurants in Staten Island, Queens, Bronx, or Brooklyn
db.restaurants.find({borough: {$in: ["Staten Island", "Queens", "Bronx", "Brooklyn"]}}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 19. Find restaurant_id, name, borough, and cuisine for restaurants not in Staten Island, Queens, Bronx, or Brooklyn
db.restaurants.find({borough: {$nin: ["Staten Island", "Queens", "Bronx", "Brooklyn"]}}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 20. Find restaurant_id, name, borough, and cuisine for restaurants with a score not greater than 10
db.restaurants.find({"grades.score": {$lte: 10}},{restaurant_id: 1, name: 1, borough: 1, cuisine: 1})

// 21. Find restaurant_id, name, borough, and cuisine for restaurants that serve fish but not 'American' or 'Chinese' OR whose name starts with 'Wil'
db.restaurants.find({$or: [{ cuisine: "Seafood" }, { name: /^Wil/ }]}, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 })

// 22. Find restaurant_id, name, and grades for restaurants that got grade "A" and score 11 on ISODate "2014-08-11T00:00:00Z"
db.restaurants.find({"grades": {$elemMatch: {grade: "A", score: 11, date: ISODate("2014-08-11T00:00:00Z")}}}, {restaurant_id: 1, name: 1, grades: 1})

// 23. Find restaurant_id, name, and grades for restaurants where the 2nd element of grades array is grade "A" with score 9 on ISODate "2014-08-11T00:00:00Z"
db.restaurants.find({"grades.1.grade": "A", "grades.1.score": 9, "grades.1.date": ISODate("2014-08-11T00:00:00Z")}, {restaurant_id: 1, name: 1, grades: 1})

// 24. Find restaurant_id, name, address, and coord where the second element of coord array is more than 42 and up to 52
db.restaurants.find({"address.coord.1": {$gt: 42, $lte: 52}}, {restaurant_id: 1, name: 1, "address.coord": 1})

// 25. Order the restaurant names ascending with all columns
db.restaurants.find().sort({name: 1})

// 26. Order the restaurant names descending with all columns
db.restaurants.find().sort({name: -1})

// 27. Order cuisine ascending and borough descending
db.restaurants.find().sort({cuisine: 1, borough: -1})

// 28. Find all addresses that do not contain the street field
db.restaurants.find({"address.street": {$exists: false}})

// 29. Select all documents where the coord field is of type Double
db.restaurants.find({"address.coord.0": { $type: "double"}})

// 30. Select restaurant_id, name, and grades where score % 7 == 0
db.restaurants.find({"grades.score": {$mod: [7,0]}},{restaurant_id:1,name:1,grades:1})

// 31. Find name, borough, longitude, latitude, and cuisine for restaurants with 'mon' in their name
db.restaurants.find({name: /mon/},{name: 1, borough: 1, "address.coord": 1, cuisine: 1})

// 32. Find name, borough, longitude, latitude, and cuisine for restaurants whose name starts with 'Mad'
db.restaurants.find({name: /^Mad/},{name: 1, borough: 1, "address.coord": 1, cuisine: 1})