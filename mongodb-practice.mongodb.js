/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

const { Collection } = require('mongoose');

// Select the database to use.

// Insert a few documents into the sales collection.
use('test');

// db.products.insertMany([
//     {
//         name: 'iPhone 15',
//         category: 'mobile',
//         price: 900,
//         stock: 10,
//         brand: 'Apple',
//     },
//     {
//         name: 'Samsung S24',
//         category: 'mobile',
//         price: 800,
//         stock: 15,
//         brand: 'Samsung',
//     },
//     {
//         name: 'Dell Laptop',
//         category: 'laptop',
//         price: 1200,
//         stock: 5,
//         brand: 'Dell',
//     },
//     {
//         name: 'HP Laptop',
//         category: 'laptop',
//         price: 700,
//         stock: 8,
//         brand: 'HP',
//     },
//     {
//         name: 'AirPods',
//         category: 'accessory',
//         price: 180,
//         stock: 30,
//         brand: 'Apple',
//     },
// ]);
// db.products.find();
// db.createCollection('Employees');
// db.getCollection();
// db.Employees.insertMany([
//     {
//         empId: 107,
//         name: 'usman',
//         age: 28,
//         gender: 'Male',
//         department: 'IT',
//         salary: 100000,
//         experience: 4,
//         skills: ['Java', 'Spring Boot', 'MongoDB',' Python'] ,
//         city: 'Delhi',
//         status: 'Active',
//         joiningDate: new Date('2022-03-15'),
//     },
//     {
//         empId: 108,
//         name: 'Priya Verma',
//         age: 25,
//         gender: 'Female',
//         department: 'HR',
//         salary: 45000,
//         experience: 2,
//         skills: ['Recruitment', 'Communication'],
//         city: 'Noida',
//         status: 'Active',
//         joiningDate: new Date('2021-08-10'),
//     },
//     {
//         empId: 103,
//         name: 'Rahul Gupta',
//         age: 32,
//         gender: 'Male',
//         department: 'Finance',
//         salary: 85000,
//         experience: 8,
//         skills: ['Accounting', 'Excel'],
//         city: 'Gurgaon',
//         status: 'Inactive',
//         joiningDate: new Date('2019-01-20'),
//     },
//     {
//         empId: 104,
//         name: 'Sneha Kapoor',
//         age: 29,
//         gender: 'Female',
//         department: 'IT',
//         salary: 95000,
//         experience: 6,
//         skills: ['React', 'Node.js', 'MongoDB'],
//         city: 'Delhi',
//         status: 'Active',
//         joiningDate: new Date('2023-06-12'),
//     },
//     {
//         empId: 105,
//         name: 'Karan Malhotra',
//         age: 35,
//         gender: 'Male',
//         department: 'Admin',
//         salary: 40000,
//         experience: 10,
//         skills: ['Management'],
//         city: 'Delhi',
//         status: 'Active',
//         joiningDate: new Date('2018-04-18'),
//     },
//     {
//         empId: 106,
//         name: 'Neha Singh',
//         age: 27,
//         gender: 'Female',
//         department: 'IT',
//         salary: 72000,
//         experience: 5,
//         skills: ['Angular', 'Java', 'SQL'],
//         city: 'Pune',
//         status: 'Inactive',
//         joiningDate: new Date('2020-11-05'),
//     },
// ]);
// db.Employees.find({}, { name: 1, salary: 1, _id: 0 })
//     .sort({ salary: -1 })
//     .skip(1)
//     .limit(1); // Employees with names ending with 'A'
// db.Employees.updateMany({ department: 'IT' }, { $mul: { salary: 1.1 } });
// db.Employees.find(
//     { department: 'IT' },
//     { name: 1, department: 1, salary: 1, _id: 0 },
// );
// db.Employees.updateOne(
//     { name: 'Aman Sharma' },
//     { $addToSet: { skills: 'Microservices' } },
// );
// db.Employees.find({ : 'Aman Sharma' }, { name: 1, skills: 1, _id: 0 });
// // db.Employees.find({ name: 'Aman Sharma' }, { name: 1, skills: 1, _id: 0 });
// db.Employees.updateMany(
//     { department: 'Admin' },
//     { $set: { department: 'Operations' } },
// );
// db.Employees.find(
//     { department: 'Operations' },
//     { name: 1, department: 1, _id: 0 },
// );
// db.Employees.deleteMany({ experience: { $lte: 3 } });
// db.Employees.find(
//     { experience: { $lte: 3 } },
//     { name: 1, experience: 1, _id: 0 },
// );
// db.Employees.aggregate([
//     { $group: { _id: '$department', avgSalary: { $avg: '$salary' } } },
// ]);
// db.Employees.find({}, { department: 1, salary: 1 });
// db.Employees.aggregate([
//     { $group: { _id: '$department', Total_Employes: { $sum: 1 } } },
// ]);

// db.Employees.aggregate([
//     {
//         $group: { _id: '$department', TotalSalary: { $sum: '$salary' } },
//     },
//     {
//         $project: {
//             _id: 0,
//             department: '$_id',
//             totalSalary: 1,
//         },
//     },
//     // { $sort: { department: 1 } },
// ]);
// db.Employees.aggregate([
//     {
//         $group: { _id: '$salary' },
//     },
//     { $sort: { _id: -1 } },
//     { $skip: 1 },
//     { $limit: 1 },
//     {

//     },
// ]);
// db.Employees.find({}, { name: 1, salary: 1, _id: 0 })
//     .sort({ salary: -1 })
//     .skip(1)
//     .limit(2);
// db.Employees.aggregate([
//     {
//         $group: { _id:  },
//     },
//     { $sort: { _id: -1 } },
//     { $skip: 1 },
//     { $limit: 1 },
//     {

//     },
// ]);
// db.Employees.countDocuments();
// db.Employees.find({
//     skills: { $all: ['Java', 'MongoDB'] },
// });
// db.Employees.find({
//     joiningDate: { $gte: ISODate('2023-01-01'), $lt: ISODate('2024-01-01') },
// });
// db.Employees.find({
//     salary: { $gt: 70000 },
//     city: 'Delhi',
// });
// db.Employees.find({
//     city: { $ne: 'Delhi' },
// });
// db.Employees.createIndex({ department: 1, salary: -1 });
// db.Employees.find({ department: 'IT' }, { name: 1, department: 1, _id: 0 });
db.Employees.getIndexes();
