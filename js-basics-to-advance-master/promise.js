// const getUserData = new Promise((resolve, reject) => {
//     console.log("start promise");

//     setTimeout(() =>{
//         const serverUp = false;
//         if (serverUp){
//             resolve("got the data")
//         } else {
//             reject("server is not responding")
//         }
//     },3000)
// });
// console.log(getUserData);
// //traditional
// getUserData
// .then((res )=> console.log(res, "then"))
// .catch(()=> console.log(res,"catch"));

// const getuser = async () =>{
//     try {
//         const result = await getUserData;
//         console.log(result)
//     } catch (err) {
//         console.log(err)
//     }
// };
// getuser()

// async function getCars(){
//     try {
//         const res = await fetch("https://myfakeapi.com/api/cars /")
//         const data = await res.json();
//         console.log(data, "test");
//     } catch (e) {
//         console.log(e.message)
//     }
// }
// getCars();


// function getUserData(userId) {
//     return new Promise((resolve, reject) => {
//         console.log("start promise", userId);

//         setTimeout(() => {
//             const serverUp = true;

//             const users = {
//                 1: { id: 1, name: "Krish", email: "krish12@gmail.com" },
//                 2: { id: 2, name: "Rahul", email: "rahul34@gmail.com" },
//                 3: { id: 3, name: "Aman", email: "aman56@gmail.com" }
//             };

//             if (serverUp) {
//                 resolve(users[userId]);
//             } else {
//                 reject("Server is not responding");
//             }
//         }, 3000);
//     });
// }
// getUserData(1).then(res => console.log(res, "then"))
// .catch((err) => console.log(err, "catch"));
// getUserData(2).then(res => console.log(res, "then"))
// .catch((err) => console.log(err, "catch"));
// getUserData(3).then(res => console.log(res, "then"))
// .catch((err) => console.log(err, "catch"));


// const getUserData = (id) => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("User " + id + " data mil gaya");
//         }, 3000);
//     });
// };

// const getAllUsers = async () => {
//     const user1 = await getUserData(1);
//     console.log(user1);

//     const user2 = await getUserData(2);
//     console.log(user2);

//     const user3 = await getUserData(3);
//     console.log(user3);
// };

// getAllUsers();
