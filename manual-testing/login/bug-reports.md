# Login Bug Reports

---

## BUG01 - Valid login rejected with correct credentials

**Module:** Authentication / Login  
**Severity:** Critical  
**Priority:** High  

### Steps to Reproduce
1. Open login page
2. Enter valid registered email
3. Enter correct password
4. Click Login

### Expected Result
User is redirected to dashboard successfully.

### Actual Result
Error message: "Invalid credentials"

### Notes
Occurs consistently on Chrome.

---

## BUG02 - No validation message when fields are empty

**Module:** Authentication / Login  
**Severity:** Major  
**Priority:** Medium  

### Steps to Reproduce
1. Open login page
2. Leave email and password empty
3. Click Login

### Expected Result
Required field validation messages displayed.

### Actual Result
No validation shown.

---

## BUG03 - Multiple clicks create duplicate login requests

**Module:** Authentication / Login  
**Severity:** Major  
**Priority:** Medium  

### Steps to Reproduce
1. Enter valid credentials
2. Click Login button rapidly 5 times

### Expected Result
Single request sent, button disabled/loading state shown.

### Actual Result
Multiple API requests triggered.

---

## BUG04 - Password visible after browser autofill

**Module:** Authentication / Login  
**Severity:** Minor  
**Priority:** Low  

### Expected Result
Password remains masked.

### Actual Result
Password briefly visible after autofill.

---

## BUG05 - Back button returns to dashboard after logout

**Module:** Session Management  
**Severity:** Major  
**Priority:** High  

### Steps to Reproduce
1. Login successfully
2. Logout
3. Press browser back button

### Expected Result
User remains logged out or redirected to login.

### Actual Result
Dashboard page displayed from cache.
