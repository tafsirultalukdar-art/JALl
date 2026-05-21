# Book Borrow Quantity Management Fix

## সমস্যা
Book borrow করার সময় total quantity থেকে কমানো হচ্ছিল না এবং return করার সময় বাড়ানো হচ্ছিল না।

## সমাধান

### 1. Book Model Update (models/Book.js)
- `availableQuantity` field যোগ করা হয়েছে
- Pre-save middleware এ `availableQuantity` automatically set হয় যদি না থাকে

### 2. Admin Routes Update (routes/adminRoutes.js)

#### Borrow Creation:
- Book availability check করা হয়
- Borrow record তৈরি করার পর `availableQuantity` কমানো হয়
- Member কে notification পাঠানো হয়

#### Return Processing:
- Book return করার সময় `availableQuantity` বাড়ানো হয়
- Maximum quantity check করা হয় যাতে total quantity exceed না করে

### 3. Admin UI Update (js/manage-books.js & admin/manage-books.html)
- Book table এ "Available Quantity" এবং "Status" column যোগ করা হয়েছে
- Real-time availability status দেখানো হয় (Available/Out of Stock)

## Test Scripts

### 1. test-book-borrow.js
```bash
node test-book-borrow.js
```
- Complete borrow/return functionality test করে
- Quantity changes verify করে

### 2. fix-book-quantities.js
```bash
node fix-book-quantities.js
```
- Existing books এর জন্য `availableQuantity` set করে
- Currently borrowed books consider করে

## কিভাবে Test করবেন

1. **Database Fix করুন:**
   ```bash
   node fix-book-quantities.js
   ```

2. **Test Script চালান:**
   ```bash
   node test-book-borrow.js
   ```

3. **Admin Panel এ Test করুন:**
   - Admin login করুন
   - "Borrowed Books" page এ যান
   - একটি member find করুন
   - Book borrow করুন
   - "Manage Books" page এ দেখুন quantity কমেছে কিনা
   - Book return করুন
   - আবার check করুন quantity বেড়েছে কিনা

## Features

### ✅ Fixed:
- Book borrow করলে `availableQuantity` কমে যায়
- Book return করলে `availableQuantity` বেড়ে যায়
- Admin panel এ real-time availability status
- Out of stock books borrow করা যায় না
- Proper error handling এবং validation

### 🔄 Flow:
1. Admin member find করে
2. Available book select করে
3. Borrow record create করে
4. Book এর `availableQuantity` automatically কমে যায়
5. Member notification পায়
6. Return করার সময় `availableQuantity` বেড়ে যায়

## Database Schema

```javascript
// Book Model
{
  quantity: Number,        // Total books (never changes)
  availableQuantity: Number // Available for borrowing (changes)
}

// Borrow Model
{
  member: ObjectId,
  book: ObjectId,
  status: 'borrowed'|'returned'|'overdue',
  borrowDate: Date,
  dueDate: Date,
  returnDate: Date
}
```

এখন আপনার book borrow system সম্পূর্ণভাবে কাজ করবে! 🎉