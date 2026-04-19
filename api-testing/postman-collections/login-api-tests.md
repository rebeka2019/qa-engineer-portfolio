# Login API Test Scenarios

## Endpoint Example

POST /api/login

---

## Positive Tests

### API01 - Successful login with valid credentials

**Input:** Valid email + valid password

**Validate:**
- Response status is 200 / 201
- Authentication token is returned
- User profile data is returned
- Sensitive data (password) is not returned
- Response time is acceptable

---

## Negative Tests

### API02 - Valid email + wrong password

**Validate:**
- Response status is 401 / 403
- Proper error message returned

### API03 - Unknown email address

**Validate:**
- Response status is 401 / generic auth error
- No account information leakage

### API04 - Empty email field

**Validate:**
- Response status is 400
- Email validation message returned

### API05 - Empty password field

**Validate:**
- Response status is 400
- Password validation message returned

### API06 - Invalid email format

**Validate:**
- Response status is 400
- Format validation message returned

---

## Security Tests

### API07 - SQL injection payload in email/password

**Validate:**
- Request rejected safely
- No server crash
- No unauthorized access

### API08 - XSS payload in input fields

**Validate:**
- Payload sanitized or rejected

### API09 - Repeated failed attempts

**Validate:**
- Rate limiting / temporary block / captcha triggered (if applicable)

---

## Response Validation

### API10 - Token field validation

**Validate:**
- Token exists
- Token format valid
- Token not empty

### API11 - Sensitive data exposure

**Validate:**
- Password not present in response
- No internal technical data leaked

### API12 - Error response consistency

**Validate:**
- Standard JSON structure returned
- Message/code consistent across failures

---

## Reliability / Resilience

### API13 - Slow request handling

**Validate:**
- Timeout handled gracefully
- User-friendly response

### API14 - Internal server error handling

**Validate:**
- 500 response handled properly
- No stack trace exposed
- 