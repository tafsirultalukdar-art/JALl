# Jagroto Assim Library - Complete Algorithms Documentation
## জাগ্রত আছিম লাইব্রেরি - সম্পূর্ণ অ্যালগরিদম ডকুমেন্টেশন

---

## Table of Contents
1. [Homepage (index.html)](#1-homepage-indexhtml)
2. [Books Page (books.html)](#2-books-page-bookshtml)
3. [Events Page (events.html)](#3-events-page-eventshtml)
4. [Member Dashboard (member-dashboard.html)](#4-member-dashboard-member-dashboardhtml)
5. [Member Login (member-login.html)](#5-member-login-member-loginhtml)
6. [Member Registration (register.html)](#6-member-registration-registerhtml)
7. [Feedback/Complain (complain.html)](#7-feedbackcomplain-complainhtml)
8. [Admin Dashboard](#8-admin-dashboard)
9. [Search Results (search-results.html)](#9-search-results-search-resultshtml)
10. [Member Books (member-books.html)](#10-member-books-member-bookshtml)

---

## 1. Homepage (index.html)

### Algorithm 1.1: Dynamic Stats Loading
**Purpose**: Homepage-এ real-time library statistics display করা

```
ALGORITHM LoadHomepageStats()
INPUT: None
OUTPUT: Display total books, members, borrowed count

1. START
2. Initialize API endpoint: '/api/content/stats'
3. FETCH statistics from server
4. IF fetch successful THEN
   a. Parse JSON response
   b. Extract totalBooks, totalMembers, totalBorrowed
   c. Update DOM elements:
      - #total-books ← totalBooks
      - #total-members ← totalMembers
      - #total-borrowed ← totalBorrowed
   d. Animate numbers (count-up effect)
5. ELSE
   a. Display fallback values
   b. Show error message in console
6. END IF
7. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 1.2: Authentication State Detection
**Purpose**: User logged in আছে কিনা check করা এবং appropriate UI show করা

```
ALGORITHM CheckAuthenticationState()
INPUT: None
OUTPUT: Show/hide login dropdown or member menu

1. START
2. Check localStorage for 'memberToken'
3. IF token exists THEN
   a. Validate token with API: '/api/auth/verify'
   b. IF valid THEN
      i. Hide login dropdown (#login-dropdown)
      ii. Show member menu (#member-menu)
      iii. Load member name and avatar
      iv. RETURN true
   c. ELSE
      i. Remove invalid token
      ii. Show login dropdown
      iii. RETURN false
   d. END IF
4. ELSE
   a. Show login dropdown
   b. RETURN false
5. END IF
6. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 1.3: Mobile Menu Toggle
**Purpose**: Mobile device-এ responsive menu handling

```
ALGORITHM HandleMobileMenu()
INPUT: Button click event
OUTPUT: Toggle navigation menu visibility

1. START
2. Listen for click on #mobile-menu-toggle
3. ON CLICK:
   a. Get current state of #main-nav
   b. IF nav is hidden THEN
      i. Add class 'mobile-active' to nav
      ii. Change hamburger icon to 'X'
      iii. Prevent body scroll
   c. ELSE
      i. Remove class 'mobile-active'
      ii. Change 'X' icon back to hamburger
      iii. Enable body scroll
   d. END IF
4. Listen for window resize
5. IF width > 768px THEN
   a. Remove mobile-specific classes
   b. Enable body scroll
6. END IF
7. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

---

## 2. Books Page (books.html)

### Algorithm 2.1: Book Search with Fuzzy Matching
**Purpose**: User query অনুযায়ী books search করা

```
ALGORITHM SearchBooks(searchQuery)
INPUT: searchQuery (string)
OUTPUT: Filtered and sorted book list

1. START
2. Convert searchQuery to lowercase
3. Initialize matchedBooks = []
4. FOR each book IN bookDatabase DO
   a. Calculate relevance score:
      i. Exact match in Book ID = 100 points
      ii. Exact match in Book Name = 90 points
      iii. Exact match in Writer = 80 points
      iv. Exact match in Catalog = 70 points
      v. Partial match in Book Name = 60 points
      vi. Partial match in Writer = 50 points
      vii. Partial match in Catalog = 40 points
   b. IF score > 0 THEN
      i. Add book to matchedBooks with score
   c. END IF
5. END FOR
6. Sort matchedBooks by score (descending)
7. IF matchedBooks is empty THEN
   a. Display "No books found" message
8. ELSE
   a. Display matchedBooks in table
9. END IF
10. STOP

TIME COMPLEXITY: O(n log n) where n = number of books
SPACE COMPLEXITY: O(n)
```

### Algorithm 2.2: Table Sorting with Multi-criteria
**Purpose**: Serial, Writer, Catalog column অনুযায়ী sorting

```
ALGORITHM SortBookTable(columnName, sortOrder)
INPUT: columnName (string), sortOrder ('asc' or 'desc')
OUTPUT: Sorted table rows

1. START
2. Get all table rows from tbody
3. Convert rows to array
4. Define comparator function:
   a. IF columnName == 'serial' THEN
      i. Compare as integers
   b. ELSE IF columnName == 'writer' OR 'catalog' THEN
      i. Compare as strings (case-insensitive)
   c. END IF
5. Sort array using comparator
6. IF sortOrder == 'desc' THEN
   a. Reverse array
7. END IF
8. Clear tbody
9. FOR each row IN sorted array DO
   a. Append row to tbody
10. END FOR
11. Update sort icon (↑ or ↓)
12. Store sort state in memory
13. STOP

TIME COMPLEXITY: O(n log n)
SPACE COMPLEXITY: O(n)
```

### Algorithm 2.3: Pagination System
**Purpose**: Large book list কে pages এ divide করা

```
ALGORITHM PaginateBooks(books, pageNumber, itemsPerPage)
INPUT: books[] (array), pageNumber (int), itemsPerPage (int)
OUTPUT: Display current page with navigation

1. START
2. Calculate totalPages = CEILING(books.length / itemsPerPage)
3. Calculate startIndex = (pageNumber - 1) × itemsPerPage
4. Calculate endIndex = MIN(startIndex + itemsPerPage, books.length)
5. Extract currentPageBooks = books[startIndex to endIndex-1]
6. Display currentPageBooks in table
7. Generate pagination controls:
   a. Create "Previous" button
      i. IF pageNumber > 1 THEN enable ELSE disable
   b. FOR i = 1 TO totalPages DO
      i. Create page number button
      ii. IF i == pageNumber THEN highlight as active
   c. END FOR
   d. Create "Next" button
      i. IF pageNumber < totalPages THEN enable ELSE disable
8. END Generate
9. Attach click handlers to pagination buttons
10. STOP

TIME COMPLEXITY: O(n) where n = total pages
SPACE COMPLEXITY: O(1)
```

---

## 3. Events Page (events.html)

### Algorithm 3.1: Event Status Classifier
**Purpose**: Event date অনুযায়ী status determine করা

```
ALGORITHM ClassifyEventStatus(event)
INPUT: event object with startDate and endDate
OUTPUT: Status string ('upcoming', 'ongoing', or 'ended')

1. START
2. Get current date and time: currentDate
3. Parse event.startDate to Date object: startDate
4. Parse event.endDate to Date object: endDate
5. IF currentDate < startDate THEN
   a. RETURN 'upcoming'
6. ELSE IF currentDate >= startDate AND currentDate <= endDate THEN
   a. RETURN 'ongoing'
7. ELSE IF currentDate > endDate THEN
   a. RETURN 'ended'
8. END IF
9. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 3.2: Event Filtering System
**Purpose**: User-selected filter অনুযায়ী events show করা

```
ALGORITHM FilterEvents(filterType)
INPUT: filterType ('all', 'upcoming', 'ongoing', 'ended')
OUTPUT: Filtered event list displayed

1. START
2. Fetch all events from API: '/api/events'
3. Initialize filteredEvents = []
4. IF filterType == 'all' THEN
   a. filteredEvents = allEvents
5. ELSE
   a. FOR each event IN allEvents DO
      i. status = ClassifyEventStatus(event)
      ii. IF status == filterType THEN
         - Add event to filteredEvents
      iii. END IF
   b. END FOR
6. END IF
7. Sort filteredEvents by startDate (descending for upcoming, ascending for ended)
8. Display filteredEvents in grid layout
9. Update active filter button UI
10. STOP

TIME COMPLEXITY: O(n) where n = number of events
SPACE COMPLEXITY: O(n)
```

### Algorithm 3.3: Event Card Rendering
**Purpose**: Each event কে attractive card format এ display করা

```
ALGORITHM RenderEventCard(event)
INPUT: event object
OUTPUT: HTML card element

1. START
2. Create card container div
3. Add event status badge (based on ClassifyEventStatus)
4. Add event thumbnail image or default icon
5. Create event details section:
   a. Add event title (h3)
   b. Add event description (truncated to 150 chars)
   c. Add date range display:
      i. Format: "DD MMM YYYY - DD MMM YYYY"
   d. Add location/venue if available
   e. Add organizer information
6. Create action section:
   a. IF event is 'upcoming' THEN
      i. Add "Register" button (if registration open)
   b. ELSE IF event is 'ongoing' THEN
      i. Add "View Details" button
   c. ELSE IF event is 'ended' THEN
      i. Add "View Gallery" button (if photos available)
   d. END IF
7. END Create
8. Apply hover animations
9. RETURN card HTML
10. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

---

## 4. Member Dashboard (member-dashboard.html)

### Algorithm 4.1: Dashboard Data Aggregation
**Purpose**: Member-এর complete profile data একসাথে load করা

```
ALGORITHM LoadMemberDashboard(memberId)
INPUT: memberId from authentication token
OUTPUT: Complete dashboard with all widgets

1. START
2. Verify authentication token
3. Initialize promises array for parallel fetching:
   a. promise1 = FETCH member profile ('/api/auth/profile')
   b. promise2 = FETCH borrowed books ('/api/books/borrowed')
   c. promise3 = FETCH notifications ('/api/notifications')
   d. promise4 = FETCH membership stats ('/api/auth/stats')
4. AWAIT all promises using Promise.all()
5. IF all successful THEN
   a. Parse all responses
   b. Update member info section:
      i. Display name, ID, email, phone
      ii. Display profile picture or default avatar
      iii. Display membership type and expiry
   c. Update statistics cards:
      i. Books borrowed count
      ii. Membership duration (days)
      iii. Unread notifications count
   d. Render borrowed books list
   e. Display recent notifications
6. ELSE
   a. Handle errors gracefully
   b. Display error message for failed sections
   c. Redirect to login if auth failed
7. END IF
8. STOP

TIME COMPLEXITY: O(1) - parallel requests
SPACE COMPLEXITY: O(n) where n = total data items
```

### Algorithm 4.2: Notification Priority Sorting
**Purpose**: Notifications কে importance এবং time অনুযায়ী sort করা

```
ALGORITHM SortNotifications(notifications)
INPUT: Array of notification objects
OUTPUT: Sorted notifications array

1. START
2. Define priority weights:
   a. 'urgent' = 100
   b. 'important' = 75
   c. 'normal' = 50
   d. 'low' = 25
3. FOR each notification IN notifications DO
   a. Calculate score:
      i. priorityScore = priority weight
      ii. timeScore = (current time - notification time) / 1000
      iii. unreadBonus = notification.isRead ? 0 : 50
      iv. totalScore = priorityScore - timeScore + unreadBonus
   b. Attach score to notification object
4. END FOR
5. Sort notifications by totalScore (descending)
6. Group by date:
   a. Today
   b. Yesterday
   c. This Week
   d. Older
7. RETURN sorted and grouped notifications
8. STOP

TIME COMPLEXITY: O(n log n)
SPACE COMPLEXITY: O(n)
```

### Algorithm 4.3: Membership Duration Calculator
**Purpose**: Member কতদিন library member আছে তা calculate করা

```
ALGORITHM CalculateMembershipDuration(joinDate)
INPUT: joinDate (timestamp or date string)
OUTPUT: Duration object with days, months, years

1. START
2. Parse joinDate to Date object
3. Get current date: currentDate
4. Calculate difference in milliseconds:
   a. diffMs = currentDate - joinDate
5. Convert to days:
   a. totalDays = FLOOR(diffMs / (1000 × 60 × 60 × 24))
6. Calculate components:
   a. years = FLOOR(totalDays / 365)
   b. remainingDays = totalDays MOD 365
   c. months = FLOOR(remainingDays / 30)
   d. days = remainingDays MOD 30
7. Create readable string:
   a. IF years > 0 THEN add "X years"
   b. IF months > 0 THEN add "Y months"
   c. IF days > 0 THEN add "Z days"
8. RETURN formatted duration string
9. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

---

## 5. Member Login (member-login.html)

### Algorithm 5.1: Secure Login Authentication
**Purpose**: Member credentials verify করে secure login provide করা

```
ALGORITHM AuthenticateMember(memberId, password)
INPUT: memberId (string), password (string)
OUTPUT: Authentication result and JWT token

1. START
2. Validate input:
   a. IF memberId is empty THEN
      i. Display error: "Member ID required"
      ii. RETURN false
   b. IF password is empty THEN
      i. Display error: "Password required"
      ii. RETURN false
   c. IF password length < 6 THEN
      i. Display error: "Password too short"
      ii. RETURN false
3. END Validate
4. Hash password using bcrypt (client-side pre-hash optional)
5. Send POST request to '/api/auth/login':
   a. Body: { memberId, password }
   b. Headers: { 'Content-Type': 'application/json' }
6. AWAIT response
7. IF response.status == 200 THEN
   a. Extract JWT token from response
   b. Store token in localStorage: 'memberToken'
   c. Extract user info: name, id, email
   d. Store user info in localStorage
   e. Set session expiry time (e.g., 7 days)
   f. Display success message
   g. Redirect to member-dashboard.html after 1 second
   h. RETURN true
8. ELSE IF response.status == 401 THEN
   a. Display error: "Invalid credentials"
   b. Clear password field
   c. Increment failed attempt counter
   d. IF failed attempts >= 3 THEN
      i. Implement temporary lockout (5 minutes)
   e. END IF
   f. RETURN false
9. ELSE IF response.status == 403 THEN
   a. Display error: "Account suspended. Contact admin."
   b. RETURN false
10. ELSE
   a. Display error: "Login failed. Try again."
   b. RETURN false
11. END IF
12. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 5.2: "Remember Me" Functionality
**Purpose**: User preferences save করে next visit এ auto-fill করা

```
ALGORITHM HandleRememberMe(rememberChecked, memberId)
INPUT: rememberChecked (boolean), memberId (string)
OUTPUT: Saved or cleared preferences

1. START
2. IF rememberChecked == true THEN
   a. Encrypt memberId using Base64 or simple cipher
   b. Store in localStorage: 'rememberedMemberId'
   c. Set flag: 'rememberMe' = true
3. ELSE
   a. Remove 'rememberedMemberId' from localStorage
   b. Remove 'rememberMe' flag
4. END IF
5. ON PAGE LOAD:
   a. Check if 'rememberMe' flag exists
   b. IF exists THEN
      i. Retrieve 'rememberedMemberId'
      ii. Decrypt memberId
      iii. Pre-fill memberId input field
      iv. Check "Remember Me" checkbox
   c. END IF
6. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

---

## 6. Member Registration (register.html)

### Algorithm 6.1: Multi-step Form Validation
**Purpose**: Registration form এ step-by-step validation করা

```
ALGORITHM ValidateRegistrationForm(formData)
INPUT: formData object with all fields
OUTPUT: Validation result (true/false) with error messages

1. START
2. Initialize errors = []
3. STEP 1: Personal Information
   a. Validate fullName:
      i. IF empty THEN add error: "Name required"
      ii. IF length < 3 THEN add error: "Name too short"
      iii. IF contains numbers THEN add error: "Invalid name"
   b. Validate email:
      i. IF empty THEN add error: "Email required"
      ii. IF not matches email regex THEN add error: "Invalid email"
      iii. Check email uniqueness via API
   c. Validate phone:
      i. IF empty THEN add error: "Phone required"
      ii. IF not matches BD phone pattern THEN add error: "Invalid phone"
      iii. Check phone uniqueness via API
   d. Validate dateOfBirth:
      i. IF empty THEN add error: "Date of birth required"
      ii. Calculate age from DOB
      iii. IF age < 10 THEN add error: "Minimum age 10 years"
      iv. IF age > 100 THEN add error: "Invalid age"
4. STEP 2: Address Information
   a. Validate presentAddress:
      i. IF empty THEN add error: "Address required"
      ii. IF length < 10 THEN add error: "Address too short"
   b. Validate village, postOffice, upazila, district:
      i. All required fields
      ii. Minimum length validation
5. STEP 3: Account Setup
   a. Validate password:
      i. IF empty THEN add error: "Password required"
      ii. IF length < 8 THEN add error: "Password minimum 8 chars"
      iii. IF no uppercase THEN add error: "Need uppercase letter"
      iv. IF no lowercase THEN add error: "Need lowercase letter"
      v. IF no number THEN add error: "Need number"
      vi. IF no special char THEN add error: "Need special character"
   b. Validate confirmPassword:
      i. IF not matches password THEN add error: "Passwords don't match"
6. STEP 4: Terms & Conditions
   a. IF terms not accepted THEN add error: "Accept terms"
7. IF errors array is empty THEN
   a. RETURN { valid: true }
8. ELSE
   a. RETURN { valid: false, errors: errors }
9. END IF
10. STOP

TIME COMPLEXITY: O(n) where n = number of fields
SPACE COMPLEXITY: O(m) where m = number of errors
```

### Algorithm 6.2: Password Strength Meter
**Purpose**: Real-time password strength visualization

```
ALGORITHM CalculatePasswordStrength(password)
INPUT: password string
OUTPUT: Strength score (0-100) and label

1. START
2. Initialize score = 0
3. Check length:
   a. IF length >= 8 THEN score += 20
   b. IF length >= 12 THEN score += 10
   c. IF length >= 16 THEN score += 10
4. Check character variety:
   a. IF has lowercase THEN score += 15
   b. IF has uppercase THEN score += 15
   c. IF has numbers THEN score += 15
   d. IF has special chars THEN score += 15
5. Check patterns:
   a. IF no sequential chars (e.g., "abc", "123") THEN score += 5
   b. IF no repeated chars (e.g., "aaa") THEN score += 5
6. Determine strength label:
   a. IF score < 30 THEN label = "Weak" (red)
   b. ELSE IF score < 60 THEN label = "Fair" (orange)
   c. ELSE IF score < 80 THEN label = "Good" (yellow)
   d. ELSE label = "Strong" (green)
7. Update UI:
   a. Set progress bar width to score%
   b. Change color based on label
   c. Display label text
8. RETURN { score, label }
9. STOP

TIME COMPLEXITY: O(n) where n = password length
SPACE COMPLEXITY: O(1)
```

### Algorithm 6.3: Member ID Generation
**Purpose**: Unique member ID automatically generate করা

```
ALGORITHM GenerateMemberID()
INPUT: None
OUTPUT: Unique member ID string

1. START
2. Get current year: year (e.g., 2025)
3. Query database for last member ID of current year
4. IF no members in current year THEN
   a. sequence = 1
5. ELSE
   a. Extract sequence number from last ID
   b. sequence = lastSequence + 1
6. END IF
7. Pad sequence to 4 digits (e.g., 0001)
8. Construct member ID:
   a. Format: "JAL-YYYY-XXXX"
   b. Example: "JAL-2025-0001"
   c. JAL = Jagroto Assim Library
9. Check uniqueness in database (collision detection)
10. IF collision THEN
   a. Increment sequence and retry
11. END IF
12. RETURN memberID
13. STOP

TIME COMPLEXITY: O(1) average case
SPACE COMPLEXITY: O(1)
```

---

## 7. Feedback/Complain (complain.html)

### Algorithm 7.1: Feedback Form Submission
**Purpose**: User feedback collect এবং process করা

```
ALGORITHM SubmitFeedback(feedbackData)
INPUT: feedbackData object
OUTPUT: Submission status

1. START
2. Validate feedback data:
   a. Check if name exists and length >= 3
   b. Check if email is valid format
   c. Check if phone is valid (optional)
   d. Check if subject is selected
   e. Check if message length >= 20
3. IF validation fails THEN
   a. Display specific error messages
   b. Highlight invalid fields
   c. RETURN false
4. END IF
5. Check if member is logged in:
   a. IF logged in THEN
      i. Attach memberId to feedbackData
      ii. Pre-fill user details
6. END IF
7. Add metadata:
   a. timestamp = current datetime
   b. status = 'pending'
   c. priority = DeterminePriority(feedbackData)
8. Send POST request to '/api/feedbacks':
   a. Include feedbackData with metadata
9. IF response successful THEN
   a. Display success message
   b. Clear form
   c. Show confirmation with ticket number
   d. Send email notification to user
   e. Send notification to admin
10. ELSE
   a. Display error message
   b. Keep form data intact
11. END IF
12. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 7.2: Feedback Priority Determination
**Purpose**: Feedback urgency অনুযায়ী priority assign করা

```
ALGORITHM DeterminePriority(feedbackData)
INPUT: feedbackData with subject and message
OUTPUT: Priority level (low/medium/high/urgent)

1. START
2. Initialize score = 0
3. Check subject category:
   a. IF subject == "Complaint" THEN score += 50
   b. IF subject == "Technical Issue" THEN score += 40
   c. IF subject == "Suggestion" THEN score += 20
   d. IF subject == "Inquiry" THEN score += 10
4. Analyze message content for urgent keywords:
   a. urgentKeywords = ["urgent", "immediately", "asap", "critical", "emergency"]
   b. FOR each keyword IN urgentKeywords DO
      i. IF message contains keyword THEN score += 30
   c. END FOR
5. Check if member is premium/VIP:
   a. IF premium member THEN score += 20
6. Determine priority based on score:
   a. IF score >= 80 THEN priority = "urgent"
   b. ELSE IF score >= 50 THEN priority = "high"
   c. ELSE IF score >= 30 THEN priority = "medium"
   d. ELSE priority = "low"
7. RETURN priority
8. STOP

TIME COMPLEXITY: O(k) where k = number of keywords
SPACE COMPLEXITY: O(1)
```

---

## 8. Admin Dashboard

### Algorithm 8.1: Admin Analytics Dashboard
**Purpose**: Library-র overall statistics এবং analytics display করা

```
ALGORITHM LoadAdminDashboard()
INPUT: Admin authentication token
OUTPUT: Complete dashboard with analytics

1. START
2. Verify admin authentication
3. Fetch data in parallel:
   a. totalBooks = GET '/api/books/count'
   b. totalMembers = GET '/api/admin/members/count'
   c. activeBorrows = GET '/api/books/active-borrows'
   d. overdueBooks = GET '/api/books/overdue'
   e. recentActivity = GET '/api/admin/recent-activity'
   f. monthlyStats = GET '/api/admin/monthly-stats'
4. Process and display:
   a. Summary Cards:
      i. Total Books (with growth %)
      ii. Total Members (with new this month)
      iii. Active Borrows
      iv. Overdue Books (with alert if > 0)
   b. Charts:
      i. Monthly Borrowing Trend (line chart)
      ii. Popular Categories (pie chart)
      iii. Member Growth (bar chart)
   c. Recent Activity Feed:
      i. New registrations
      ii. Book borrows/returns
      iii. Feedback submissions
5. Calculate insights:
   a. Most borrowed book
   b. Most active member
   c. Peak borrowing hours
   d. Low-stock books alert
6. Display recommendations:
   a. Books to reorder
   b. Inactive members to follow up
   c. Overdue books to remind
7. STOP

TIME COMPLEXITY: O(n) where n = data points
SPACE COMPLEXITY: O(n)
```

### Algorithm 8.2: Member Management Search & Filter
**Purpose**: Admin panel এ members efficiently search এবং filter করা

```
ALGORITHM SearchAndFilterMembers(query, filters)
INPUT: query string, filters object
OUTPUT: Filtered member list

1. START
2. Fetch all members from database
3. Initialize filteredMembers = []
4. Apply search query:
   a. IF query not empty THEN
      i. FOR each member IN allMembers DO
         - IF member.id CONTAINS query OR
              member.name CONTAINS query OR
              member.email CONTAINS query OR
              member.phone CONTAINS query THEN
            * Add to filteredMembers
         - END IF
      ii. END FOR
5. Apply filters:
   a. IF filters.membershipType is set THEN
      i. Filter by membership type
   b. IF filters.status is set THEN
      i. Filter by active/inactive/suspended
   c. IF filters.joinDateRange is set THEN
      i. Filter by date range
   d. IF filters.hasOverdueBooks == true THEN
      i. Filter members with overdue books
6. Sort results:
   a. Default: by join date (newest first)
   b. Allow sorting by: name, ID, join date, borrow count
7. Apply pagination (50 members per page)
8. Display results with action buttons:
   a. View details
   b. Edit profile
   c. Suspend account
   d. View borrow history
9. STOP

TIME COMPLEXITY: O(n) where n = number of members
SPACE COMPLEXITY: O(m) where m = filtered results
```

### Algorithm 8.3: Book Inventory Management
**Purpose**: Book stock monitor এবং low-inventory alerts

```
ALGORITHM ManageBookInventory()
INPUT: None
OUTPUT: Inventory report with alerts

1. START
2. Fetch all books with copy counts
3. Initialize alerts = []
4. FOR each book IN bookDatabase DO
   a. totalCopies = book.totalCopies
   b. availableCopies = book.availableCopies
   c. borrowedCopies = totalCopies - availableCopies
   d. Calculate availability ratio:
      i. ratio = availableCopies / totalCopies
   e. IF ratio < 0.2 (20%) THEN
      i. Add to alerts: "Low availability for " + book.name
      ii. Suggest ordering more copies
   f. IF availableCopies == 0 THEN
      i. Add to alerts: "Out of stock: " + book.name
      ii. Show waiting list count (if any)
   g. Track demand:
      i. requestCount = number of borrow requests
      ii. IF requestCount > totalCopies × 2 THEN
         - High demand alert
         - Recommend increasing stock
5. END FOR
6. Generate report:
   a. Total books in inventory
   b. Total copies (all books)
   c. Available copies
   d. Borrowed copies
   e. Out of stock books count
   f. Low stock books count
7. Display alerts with priority
8. Provide bulk actions:
   a. Mark for reorder
   b. Update stock quantities
   c. Remove damaged copies
9. STOP

TIME COMPLEXITY: O(n) where n = number of books
SPACE COMPLEXITY: O(a) where a = number of alerts
```

---

## 9. Search Results (search-results.html)

### Algorithm 9.1: Global Search with Multi-field Matching
**Purpose**: Site-wide search across books, events, members (admin only)

```
ALGORITHM GlobalSearch(searchTerm)
INPUT: searchTerm (string)
OUTPUT: Categorized search results

1. START
2. Validate searchTerm:
   a. IF empty OR length < 2 THEN
      i. Display: "Enter at least 2 characters"
      ii. RETURN empty results
3. Initialize result categories:
   a. booksResults = []
   b. eventsResults = []
   c. membersResults = [] (admin only)
4. Search Books:
   a. Query: books WHERE
      i. bookName LIKE '%searchTerm%' OR
      ii. writer LIKE '%searchTerm%' OR
      iii. catalog LIKE '%searchTerm%' OR
      iv. bookId == searchTerm
   b. Calculate relevance score for each match
   c. Sort by relevance and add to booksResults
5. Search Events:
   a. Query: events WHERE
      i. title LIKE '%searchTerm%' OR
      ii. description LIKE '%searchTerm%' OR
      iii. location LIKE '%searchTerm%'
   b. Filter: only upcoming and ongoing events
   c. Sort by date and add to eventsResults
6. IF user is admin THEN
   a. Search Members:
      i. Query: members WHERE
         - memberId LIKE '%searchTerm%' OR
         - name LIKE '%searchTerm%' OR
         - email LIKE '%searchTerm%' OR
         - phone LIKE '%searchTerm%'
      ii. Add to membersResults
7. END IF
8. Aggregate results:
   a. totalResults = booksResults.length + eventsResults.length + membersResults.length
   b. IF totalResults == 0 THEN
      i. Display: "No results found for 'searchTerm'"
      ii. Show search suggestions
   c. ELSE
      i. Display results by category
      ii. Show result count for each category
      iii. Allow filtering by category
9. END IF
10. Log search query for analytics
11. STOP

TIME COMPLEXITY: O(n + m + p) where n=books, m=events, p=members
SPACE COMPLEXITY: O(r) where r = total results
```

### Algorithm 9.2: Search Suggestions & Auto-complete
**Purpose**: User type করার সাথে সাথে suggestions show করা

```
ALGORITHM GenerateSearchSuggestions(partialTerm)
INPUT: partialTerm (string)
OUTPUT: Array of suggestions

1. START
2. IF partialTerm.length < 2 THEN
   a. RETURN empty array
3. Initialize suggestions = []
4. Get popular searches from cache
5. Search in indexed data:
   a. Check book names (prefix match)
   b. Check author names (prefix match)
   c. Check event titles (prefix match)
6. Rank suggestions by:
   a. Exact prefix matches (highest priority)
   b. Popularity score (search frequency)
   c. Recent searches by user
7. Limit to top 10 suggestions
8. Format suggestions:
   a. Highlight matching portion
   b. Add category icon (book/event/member)
   c. Add quick preview info
9. RETURN suggestions array
10. STOP

TIME COMPLEXITY: O(log n) - using indexed search
SPACE COMPLEXITY: O(k) where k = suggestion count (max 10)
```

---

## 10. Member Books (member-books.html)

### Algorithm 10.1: Book Borrowing Request
**Purpose**: Member book borrow request করতে পারবে

```
ALGORITHM RequestBookBorrow(memberId, bookId)
INPUT: memberId, bookId
OUTPUT: Borrow request status

1. START
2. Verify member authentication
3. Check member eligibility:
   a. Fetch member details
   b. IF account suspended THEN
      i. Display: "Account suspended. Contact admin."
      ii. RETURN false
   c. IF membership expired THEN
      i. Display: "Renew membership to borrow books"
      ii. RETURN false
   d. Check current borrow limit:
      i. activeBorrows = COUNT books borrowed by member
      ii. borrowLimit = member.membershipType.limit (e.g., 5)
      iii. IF activeBorrows >= borrowLimit THEN
         - Display: "Borrow limit reached"
         - Show current borrowed books
         - RETURN false
   e. Check if member has overdue books:
      i. IF hasOverdueBooks THEN
         - Display: "Return overdue books first"
         - RETURN false
4. Check book availability:
   a. Fetch book details
   b. IF book.availableCopies <= 0 THEN
      i. Display: "Book not available"
      ii. Offer to join waiting list
      iii. RETURN false
5. Calculate due date:
   a. borrowDuration = member.membershipType.borrowDays (e.g., 14)
   b. dueDate = TODAY + borrowDuration days
6. Create borrow record:
   a. borrowRecord = {
      memberId: memberId,
      bookId: bookId,
      borrowDate: TODAY,
      dueDate: dueDate,
      status: 'pending_approval',
      approvedBy: null
   }
7. Save to database
8. Update book availability:
   a. book.availableCopies -= 1
9. Send notifications:
   a. To member: "Borrow request submitted"
   b. To admin: "New borrow request from [member]"
10. Display success message with due date
11. RETURN true
12. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 10.2: Book Return Processing
**Purpose**: Book return এবং late fee calculation

```
ALGORITHM ProcessBookReturn(borrowId)
INPUT: borrowId
OUTPUT: Return confirmation with fine details

1. START
2. Fetch borrow record by borrowId
3. Verify borrower:
   a. IF current user != borrower THEN
      i. Display error: "Unauthorized"
      ii. RETURN false
4. Calculate return date difference:
   a. returnDate = TODAY
   b. dueDate = borrowRecord.dueDate
   c. daysOverdue = returnDate - dueDate
   d. IF daysOverdue < 0 THEN daysOverdue = 0
5. Calculate late fee:
   a. IF daysOverdue > 0 THEN
      i. lateFeePerDay = 5 (BDT)
      ii. totalLateFee = daysOverdue × lateFeePerDay
      iii. IF daysOverdue > 30 THEN
         - Add penalty: totalLateFee += 50
   b. ELSE
      i. totalLateFee = 0
6. Update borrow record:
   a. borrowRecord.returnDate = returnDate
   b. borrowRecord.status = 'returned'
   c. borrowRecord.lateFee = totalLateFee
7. Update book availability:
   a. book.availableCopies += 1
8. IF totalLateFee > 0 THEN
   a. Create payment record:
      i. dueAmount = totalLateFee
      ii. paymentStatus = 'pending'
   b. Display payment instructions
   c. Block new borrows until paid
9. ELSE
   a. Display: "Book returned successfully!"
10. END IF
11. Send notification to admin
12. Check waiting list for this book:
   a. IF waiting list not empty THEN
      i. Notify next person in queue
13. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm 10.3: Book Recommendation System
**Purpose**: Member-এর পছন্দ অনুযায়ী book suggestions

```
ALGORITHM RecommendBooks(memberId)
INPUT: memberId
OUTPUT: Array of recommended books

1. START
2. Fetch member's borrow history
3. Initialize recommendations = []
4. Collaborative Filtering:
   a. Find similar members:
      i. Members who borrowed same books
      ii. Calculate similarity score using Jaccard index
   b. Get books borrowed by similar members
   c. Filter out books already borrowed by current member
   d. Sort by frequency and rating
   e. Add top 5 to recommendations
5. Content-Based Filtering:
   a. Extract member's preferred categories:
      i. Analyze borrowed books' catalogs
      ii. Calculate category frequency
   b. Find books in preferred categories
   c. Filter out already borrowed
   d. Sort by popularity and rating
   e. Add top 5 to recommendations
6. Trending Books:
   a. Get most borrowed books in last 30 days
   b. Filter out already borrowed
   c. Add top 3 to recommendations
7. New Arrivals:
   a. Get recently added books (last 60 days)
   b. Match with member's preferences
   c. Add top 2 to recommendations
8. Remove duplicates from recommendations
9. Shuffle and limit to 15 total recommendations
10. Sort by confidence score
11. RETURN recommendations with reasons:
    a. "Because you read [similar book]"
    b. "Popular in [category]"
    c. "New arrival in your favorite genre"
12. STOP

TIME COMPLEXITY: O(n × m) where n=members, m=books
SPACE COMPLEXITY: O(k) where k=recommendations
```

---

## Additional Cross-cutting Algorithms

### Algorithm X.1: Session Management
**Purpose**: User session securely manage করা

```
ALGORITHM ManageSession(token)
INPUT: JWT token
OUTPUT: Session validity status

1. START
2. Extract token from:
   a. localStorage OR
   b. Cookie OR
   c. Request header
3. IF token exists THEN
   a. Verify token signature
   b. Check expiration:
      i. Extract exp claim
      ii. IF current time > exp THEN
         - Token expired
         - Clear session
         - Redirect to login
         - RETURN false
   c. Decode payload:
      i. Extract userId, role, permissions
   d. Validate against server:
      i. Check if token is blacklisted
      ii. Check if user still active
   e. IF all valid THEN
      i. Extend session (refresh token)
      ii. RETURN true
   f. ELSE
      i. Clear invalid session
      ii. RETURN false
4. ELSE
   a. User not logged in
   b. RETURN false
5. END IF
6. STOP

TIME COMPLEXITY: O(1)
SPACE COMPLEXITY: O(1)
```

### Algorithm X.2: Real-time Data Synchronization
**Purpose**: Multiple users একই data edit করলে conflict handle করা

```
ALGORITHM SyncDataRealtime(resourceType, resourceId, changeData)
INPUT: resourceType, resourceId, changeData
OUTPUT: Synchronized data

1. START
2. Establish WebSocket connection (if not exists)
3. Get resource version:
   a. clientVersion = local data version
   b. serverVersion = remote data version
4. IF clientVersion == serverVersion THEN
   a. Apply changes locally
   b. Send changes to server
   c. Broadcast to other clients
   d. Increment version
5. ELSE IF clientVersion < serverVersion THEN
   a. Conflict detected
   b. Fetch latest version from server
   c. Attempt auto-merge:
      i. IF changes in different fields THEN
         - Merge both changes
      ii. ELSE
         - Show conflict resolution UI
         - Let user choose version
   d. Apply resolved version
6. END IF
7. Update local cache
8. Trigger UI refresh
9. STOP

TIME COMPLEXITY: O(1) for single field, O(n) for merge
SPACE COMPLEXITY: O(1)
```

### Algorithm X.3: Error Handling & Retry Logic
**Purpose**: Network failures এবং errors gracefully handle করা

```
ALGORITHM HandleRequestWithRetry(requestFunction, maxRetries)
INPUT: requestFunction, maxRetries (default 3)
OUTPUT: Response or error

1. START
2. Initialize attempt = 0
3. WHILE attempt < maxRetries DO
   a. TRY
      i. response = EXECUTE requestFunction()
      ii. IF response.status == 200 THEN
         - RETURN response.data
      iii. ELSE IF response.status >= 500 THEN
         - Server error, retry
         - INCREMENT attempt
      iv. ELSE IF response.status >= 400 THEN
         - Client error, don't retry
         - THROW error with message
   b. CATCH error
      i. Log error details
      ii. IF network error THEN
         - Check internet connection
         - Show offline message
         - Attempt retry after delay
      iii. IF timeout error THEN
         - Increase timeout
         - Retry
      iv. ELSE
         - THROW error
   c. Calculate backoff delay:
      i. delay = 2^attempt × 1000 milliseconds
      ii. WAIT for delay
   d. INCREMENT attempt
4. END WHILE
5. IF all retries failed THEN
   a. Show user-friendly error message
   b. Offer manual retry button
   c. Log error for debugging
6. STOP

TIME COMPLEXITY: O(r) where r = retry attempts
SPACE COMPLEXITY: O(1)
```

---

## Performance Optimization Algorithms

### Algorithm P.1: Lazy Loading for Images
**Purpose**: Page load time কমানোর জন্য images on-demand load করা

```
ALGORITHM LazyLoadImages()
INPUT: None
OUTPUT: Progressively loaded images

1. START
2. Select all images with 'lazy' attribute
3. Initialize Intersection Observer:
   a. threshold = 0.1 (10% visibility)
   b. rootMargin = '50px' (load 50px before visible)
4. FOR each lazyImage DO
   a. Observe image element
   b. ON INTERSECTION:
      i. IF image is visible THEN
         - Get data-src attribute
         - Set src = data-src
         - Remove lazy class
         - Stop observing this image
5. END FOR
6. Handle loading states:
   a. Show loading spinner while loading
   b. Show loaded image when complete
   c. Show error placeholder if failed
7. STOP

TIME COMPLEXITY: O(n) where n = number of images
SPACE COMPLEXITY: O(1)
```

### Algorithm P.2: Data Caching Strategy
**Purpose**: Repeated API calls reduce করে performance improve করা

```
ALGORITHM CacheDataWithExpiry(key, fetchFunction, expiryMinutes)
INPUT: key (string), fetchFunction, expiryMinutes
OUTPUT: Cached or fresh data

1. START
2. Check if data exists in cache:
   a. cachedItem = localStorage.getItem(key)
3. IF cachedItem exists THEN
   a. Parse cachedItem to object
   b. Check expiry:
      i. currentTime = NOW
      ii. cacheTime = cachedItem.timestamp
      iii. age = currentTime - cacheTime
      iv. IF age < expiryMinutes × 60000 milliseconds THEN
         - Cache still valid
         - RETURN cachedItem.data
      v. ELSE
         - Cache expired
         - Remove from cache
4. END IF
5. Fetch fresh data:
   a. data = AWAIT fetchFunction()
6. Store in cache:
   a. cacheObject = {
      data: data,
      timestamp: NOW
   }
   b. localStorage.setItem(key, JSON.stringify(cacheObject))
7. RETURN data
8. STOP

TIME COMPLEXITY: O(1) for cache hit, O(n) for fetch
SPACE COMPLEXITY: O(d) where d = data size
```

---

## Summary & Implementation Notes

### Key Points:
1. **সব algorithms real-world scenarios বিবেচনা করে design করা হয়েছে**
2. **Security, performance, এবং user experience priority**
3. **Error handling এবং edge cases handle করা হয়েছে**
4. **Scalability মাথায় রেখে design করা**

### Next Steps for Implementation:
1. প্রতিটি algorithm এর জন্য unit tests লিখুন
2. Performance benchmarking করুন
3. User feedback অনুযায়ী algorithms optimize করুন
4. Documentation update রাখুন

---

**Created by:** AI Assistant for Jagroto Assim Library
**Date:** 2025
**Version:** 1.0
