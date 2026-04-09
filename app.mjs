// // import {MongoClient} from "mongodb"

// // const url="mongodb://localhost:27017/"
// // const client=new MongoClient(url);
// // // client.connect()
// // const db=await clientdb.connect();
// // console.log("database connected");

// // const db=client.db("StudentDetails");
// // const collection=db.collection("SFSstudentDetails");
// // // collection.insertOne({name:"Sourav",id:123,age:22,loctaion:"BLR"})
// // // const find=await collection.find().toArray()
// // // console.log(find);

// // const result=await collection.insertOne({
// //     Name:Devdas,
// //     Age:22,
// //     City:Blr
// // });
// // console.log(result);

// // import { MongoClient } from "mongodb";

// // const url = "mongodb://localhost:27017/";
// // const clientdb = new MongoClient(url);

// // const db = await clientdb.connect();
// // console.log("Database Connected");

// // const database = clientdb.db("CollegeData");
// // const collection = database.collection("StudentDetails");

// // const result = await collection.insertOne({
// //   name: "Devdas",
// //   age: 22,
// //   city: "blr"
// // });

// // console.log(result)

// import { MongoClient } from "mongodb";
// const url="mongodb://localhost:27017/"
// const clientdb=new MongoClient(url)
// const db=await clientdb.connect()
// console.log("Database Connected")
// const databse=clientdb.db("CollegeData")
// const collection =databse.collection("StudentDetails")

// const result =await collection.insertMany([
//   {
//     "name": "Rahul Sharma",
//     "email": "rahul.sharma@gmail.com",
//     "plan": "Pro",
//     "price": 999,
//     "billingCycle": "Monthly",
//     "status": "Active",
//     "startDate": "2026-03-01",
//     "renewalDate": "2026-04-01",
//     "paymentMethod": "UPI",
//     "country": "India"
//   },
//   {
//     "name": "Ananya Reddy",
//     "email": "ananya.reddy@gmail.com",
//     "plan": "Basic",
//     "price": 499,
//     "billingCycle": "Monthly",
//     "status": "Active",
//     "startDate": "2026-02-15",
//     "renewalDate": "2026-03-15",
//     "paymentMethod": "Card",
//     "country": "India"
//   },
//   {
//     "name": "Vikram Patel",
//     "email": "vikram.patel@gmail.com",
//     "plan": "Enterprise",
//     "price": 4999,
//     "billingCycle": "Yearly",
//     "status": "Active",
//     "startDate": "2025-12-01",
//     "renewalDate": "2026-12-01",
//     "paymentMethod": "Net Banking",
//     "country": "India"
//   },
//   {
//     "name": "Sneha Iyer",
//     "email": "sneha.iyer@gmail.com",
//     "plan": "Pro",
//     "price": 999,
//     "billingCycle": "Monthly",
//     "status": "Cancelled",
//     "startDate": "2026-01-10",
//     "renewalDate": "2026-02-10",
//     "paymentMethod": "UPI",
//     "country": "India"
//   },
//   {
//     "name": "Arjun Verma",
//     "email": "arjun.verma@gmail.com",
//     "plan": "Basic",
//     "price": 499,
//     "billingCycle": "Monthly",
//     "status": "Expired",
//     "startDate": "2025-11-05",
//     "renewalDate": "2025-12-05",
//     "paymentMethod": "Card",
//     "country": "India"
//   },
//   {
//     "name": "Priya Nair",
//     "email": "priya.nair@gmail.com",
//     "plan": "Pro",
//     "price": 999,
//     "billingCycle": "Monthly",
//     "status": "Active",
//     "startDate": "2026-03-20",
//     "renewalDate": "2026-04-20",
//     "paymentMethod": "UPI",
//     "country": "India"
//   },
//   {
//     "name": "Kiran Kumar",
//     "email": "kiran.kumar@gmail.com",
//     "plan": "Enterprise",
//     "price": 4999,
//     "billingCycle": "Yearly",
//     "status": "Active",
//     "startDate": "2026-01-01",
//     "renewalDate": "2027-01-01",
//     "paymentMethod": "Bank Transfer",
//     "country": "India"
//   },
//   {
//     "name": "Megha Singh",
//     "email": "megha.singh@gmail.com",
//     "plan": "Basic",
//     "price": 499,
//     "billingCycle": "Monthly",
//     "status": "Active",
//     "startDate": "2026-04-01",
//     "renewalDate": "2026-05-01",
//     "paymentMethod": "UPI",
//     "country": "India"
//   }
// ])
// console.log(result)

import { MongoClient } from "mongodb";
 const url="mongodb://localhost:27017/"
 const clientdb=new MongoClient(url)
 const db=await clientdb.connect()
 console.log("Database Connected")
 const databse=clientdb.db("CollegeData")
 const collection =databse.collection("StudentDetails")

//  const result = await collection.find().toArray()
// console.log(result)

// const result = await collection.deleteMany({name:{$in:["Ananya Reddy","Vikram Patel"]}})
// console.log(result);

// const result = await collection.updateOne({name:"Sneha Iyer"},{$set:{price:11}})

const result = await collection.updateMany({name:{$in:["Sneha Iyer","Arjun Verma"]}},
    {$set:{country:"usa"}}
)
