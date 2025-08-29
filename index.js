
// require("dotenv").config();
// const express = require("express");

// const app = express();
// app.use(express.json()); // no need for body-parser

// // Validate env vars
// if (!process.env.FULL_NAME || !process.env.DOB || !process.env.EMAIL || !process.env.ROLL_NUMBER) {
//   console.error("❌ Missing required environment variables. Check your .env file.");
//   process.exit(1);
// }

// // User details from .env
// const fullName = process.env.FULL_NAME.toLowerCase();
// const dob = process.env.DOB;
// const email = process.env.EMAIL;
// const rollNumber = process.env.ROLL_NUMBER;

// // Helper: alternating caps reverse string
// function alternatingCapsReverse(str) {
//   let reversed = str.split("").reverse().join("");
//   return reversed
//     .split("")
//     .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
//     .join("");
// }

// // API Endpoint
// app.post("/bfhl", (req, res) => {
//   try {
//     const inputArray = req.body.array;

//     if (!Array.isArray(inputArray)) {
//       return res.status(400).json({
//         is_success: false,
//         user_id: `${fullName}_${dob}`,
//         message: "Invalid input. 'array' must be provided as an array."
//       });
//     }

//     let evenNumbers = [];
//     let oddNumbers = [];
//     let alphabets = [];
//     let specialCharacters = [];
//     let sum = 0;

//     inputArray.forEach(item => {
//       if (typeof item === "number") {
//         if (item % 2 === 0) evenNumbers.push(item);
//         else oddNumbers.push(item);
//         sum += item;
//       } else if (typeof item === "string") {
//         if (/^[a-zA-Z]$/.test(item)) {
//           alphabets.push(item.toUpperCase());
//         } else {
//           specialCharacters.push(item);
//         }
//       } else {
//         specialCharacters.push(item);
//       }
//     });

//     const concatenatedAlphabets = alternatingCapsReverse(alphabets.join(""));

//     return res.status(200).json({
//       is_success: true,
//       user_id: `${fullName}_${dob}`,
//       email,
//       roll_number: rollNumber,
//       even_numbers: evenNumbers,
//       odd_numbers: oddNumbers,
//       alphabets,
//       special_characters: specialCharacters,
//       sum,
//       concatenated_alphabets: concatenatedAlphabets
//     });
//   } catch (error) {
//     return res.status(500).json({
//       is_success: false,
//       user_id: `${fullName}_${dob}`,
//       message: "Internal server error",
//       error: error.message
//     });
//   }
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}/bfhl`);
// });
require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// ✅ User details from .env (with fallbacks)
const fullName = (process.env.FULL_NAME || "john_doe").toLowerCase();
const dob = process.env.DOB || "17091999";
const email = process.env.EMAIL || "john@xyz.com";
const rollNumber = process.env.ROLL_NUMBER || "ABCD123";

// 🔹 Helper: alternating caps reverse string
function alternatingCapsReverse(str) {
  let reversed = str.split("").reverse().join("");
  return reversed
    .split("")
    .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
}

// 🔹 GET health check
app.get("/bfhl", (req, res) => {
  res.status(200).json({
    operation_code: 1,
    message: "Server is running. Use POST /bfhl to process data."
  });
});

// 🔹 POST endpoint
app.post("/bfhl", (req, res) => {
  try {
    const { array } = req.body;

    if (!Array.isArray(array)) {
      return res.status(400).json({
        is_success: false,
        user_id: `${fullName}_${dob}`,
        message: "Invalid input. 'array' must be an array."
      });
    }

    let evens = [];
    let odds = [];
    let alphabets = [];
    let specials = [];
    let sum = 0;

    array.forEach(item => {
      // ✅ Check if item is a number or numeric string
      if (!isNaN(item)) {
        const num = Number(item);
        if (num % 2 === 0) evens.push(num);
        else odds.push(num);
        sum += num;
      } 
      // ✅ Check if it's an alphabet
      else if (typeof item === "string" && /^[a-zA-Z]$/.test(item)) {
        alphabets.push(item.toUpperCase());
      } 
      // ✅ Everything else = special character
      else {
        specials.push(item);
      }
    });

    const concatAlpha = alternatingCapsReverse(alphabets.join(""));

    return res.status(200).json({
      is_success: true,
      user_id: `${fullName}_${dob}`,
      email,
      roll_number: rollNumber,
      odd_numbers: odds,
      even_numbers: evens,
      alphabets,
      special_characters: specials,
      sum,
      concatenated_alphabets: concatAlpha
    });

  } catch (error) {
    return res.status(500).json({
      is_success: false,
      user_id: `${fullName}_${dob}`,
      message: "Internal server error",
      error: error.message
    });
  }
});

// 🔹 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/bfhl`);
});
