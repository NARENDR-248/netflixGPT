import React from 'react'

export const Valid = (email,password) => {
   const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

   const isValidPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password);

    if(!isValidEmail){
        return "Invalid Email Format";
    }
    if(!isValidPassword){
        return "Password must be at least 8 characters long and include both letters and numbers.";
    }
    return null
  
}

