Login Test Cases

## Positive Cases

TC01 - Login with valid email and valid password  
Expected: Redirect to dashboard

TC02 - Login with valid credentials using Enter key  
Expected: Successful login

TC03 - Login with Remember Me checked  
Expected: Session persists after browser reopen

---

## Negative Cases

TC04 - Valid email + wrong password  
Expected: Error message shown

TC05 - Wrong email + valid password  
Expected: Error message shown

TC06 - Wrong email + wrong password  
Expected: Error message shown

TC07 - Empty email field  
Expected: Validation message shown

TC08 - Empty password field  
Expected: Validation message shown

TC09 - Both fields empty  
Expected: Validation messages shown

TC10 - Invalid email format  
Expected: Email format validation shown

---

## Security / Behavior

TC11 - Password masked by default  
Expected: Password hidden

TC12 - SQL injection attempt in login field  
Expected: Input rejected / login denied

TC13 - XSS script in email field  
Expected: Sanitized / rejected

TC14 - Multiple failed attempts (5x)  
Expected: Account locked or rate limited

---

## UX / Session

TC15 - Logout then browser back button  
Expected: User stays logged out

TC16 - Session timeout after inactivity  
Expected: User asked to log in again

TC17 - Error message disappears after successful login  
Expected: Clean state

---

## Input Handling

TC18 - Email with leading/trailing spaces  
Expected: Trimmed or validated

TC19 - Password is case sensitive  
Expected: Exact match required

TC20 - Very long input values  
Expected: Handled safely
