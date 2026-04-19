# Login Edge Cases

## Input Edge Cases

EC01 - Email with leading spaces  
EC02 - Email with trailing spaces  
EC03 - Email in uppercase letters  
EC04 - Password with leading/trailing spaces  
EC05 - Extremely long email value  
EC06 - Extremely long password value  
EC07 - Special characters in email field  
EC08 - Unicode characters in password

---

## Validation Edge Cases

EC09 - Empty email + filled password  
EC10 - Filled email + empty password  
EC11 - Invalid email format (missing @)  
EC12 - Invalid email format (missing domain)

---

## Security Edge Cases

EC13 - SQL injection string in email field  
EC14 - SQL injection string in password field  
EC15 - XSS script in input fields  
EC16 - Brute-force repeated login attempts  
EC17 - Login after account lock

---

## Session Edge Cases

EC18 - User logs in on two browsers simultaneously  
EC19 - Session expires during use  
EC20 - Browser back after logout

---

## Network / System Edge Cases

EC21 - Slow network during login  
EC22 - API timeout during login  
EC23 - Server returns 500 error  
EC24 - Login button clicked multiple times rapidly