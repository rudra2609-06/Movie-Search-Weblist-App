// const data = {
//   users: [
//     {
//       id: 1,
//       profile: {
//         name: {
//           first: "Rudra",
//           last: "Thakkar"
//         },
//         contact: {
//           email: "rudra@example.com",
//           phone: "9876543210"
//         }
//       },
//       hobbies: ["coding", "music", "travel"]
//     }
//   ]
// };


// const {users} = data;
// // console.log(users);

// const [userData] = users;
// // console.log(userData);

// const {
// 	profile : {name : {first,last}},
// 	contact : email,
// 	hobbies : [,favhobby]
// } = userData;

// console.log(userData);

// console.log(first);     // Rudra
// console.log(last);      // Thakkar
// console.log(email);     // rudra@example.com
// console.log(favHobby);


// const movieData = {
//   title: "Inception",
//   director: {
//     firstName: "Christopher",
//     lastName: "Nolan"
//   },
//   cast: [
//     { name: "Leonardo DiCaprio", role: "Cobb" },
//     { name: "Joseph Gordon-Levitt", role: "Arthur" },
//     { name: "Elliot Page", role: "Ariadne" }
//   ]
// };

// //title,firstname,second character in cast

// const {
// 	title : movieTitle,
// 	director : {firstName : directorFirstName},
// 	cast : [,{role : secondActorRole}]
// } = movieData

// console.log(title);
// console.log(director);
// console.log(cast);


// const userProfile = {
//   id: 101,
//   name: {
//     first: "Alice",
//     last: "Johnson"
//   },
//   contact: {
//     email: "alice@example.com",
//     phone: "1234567890"
//   },
//   skills: ["JavaScript", "Python", "React"]
// };

// // Using destructuring, extract:
// // first name → store in firstName
// // email → store in userEmail
// // The last skill in the skills array → store in lastSkill

// const {
// 	name : {first : firstName},
// 	contact : {email: userEmail},
// 	skills : [,,lastSkill]
// } = userProfile