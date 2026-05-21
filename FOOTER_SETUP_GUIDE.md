# Global Footer Setup Guide

## কিভাবে কাজ করে?

এই system টি `index.html` এর footer কে automatically সব page এ load করবে। যখন আপনি `index.html` এর footer change করবেন, সব page এ automatically সেই change reflect হবে।

## Setup Instructions

### ১. প্রতিটি page এ global-footer.js script add করুন

**Pages folder এর জন্য (pages/books.html, pages/events.html, etc.):**

```html
<script src="../js/global-footer.js"></script>
```

**Admin folder এর জন্য (admin/dashboard.html, admin/books.html, etc.):**

```html
<script src="../js/global-footer.js"></script>
```

### ২. Script টি body tag এর শেষে add করুন

```html
    <script src="../js/your-page-script.js"></script>
    <script src="../js/mobile-menu.js"></script>
    <script src="../js/navigation.js"></script>
    <script src="../js/global-footer.js"></script>  <!-- এটি add করুন -->
</body>
</html>
```

### ৩. পুরানো footer code রাখতে পারেন (optional)

পুরানো footer code রাখলেও কোনো সমস্যা নেই। Script automatically সেটি replace করে দেবে নতুন footer দিয়ে।

## কোন pages এ apply করতে হবে?

### Pages folder:
- ✅ books.html (Already added as example)
- pages/events.html
- pages/complain.html
- pages/catalog.html
- pages/member-login.html
- pages/register.html
- pages/member-dashboard.html
- pages/member-books.html
- pages/account.html
- pages/search-results.html

### Admin folder:
- admin/index.html
- admin/dashboard.html
- admin/books.html
- admin/members.html
- admin/events.html
- admin/manage-books.html
- admin/manage-members.html
- admin/manage-events.html
- admin/manage-complain.html
- admin/manage-admins.html
- admin/admins.html
- admin/site-settings.html

## Benefits

✅ **Single Source of Truth**: শুধু `index.html` এর footer edit করলেই সব page এ change হবে

✅ **Easy Maintenance**: একবার setup করলে আর কোনো manual work লাগবে না

✅ **Automatic Updates**: নতুন link বা information add করলে সব page এ automatically update হবে

✅ **Consistent Design**: সব page এ same footer design থাকবে

## Testing

1. `index.html` এর footer এ কোনো text change করুন
2. অন্য কোনো page open করুন (যেখানে script add করেছেন)
3. দেখবেন footer automatically update হয়ে গেছে

## Note

- `index.html` page এ script কাজ করবে না (কারণ সেখানে already footer আছে)
- অন্য সব page এ script automatically footer load করবে
