// Debug admin panel issues
console.log('=== Admin Panel Debug ===');

// Check if elements exist
const elements = {
    'pending-applications-list': document.getElementById('pending-applications-list'),
    'registered-members-list': document.getElementById('registered-members-list'),
    'application-modal': document.getElementById('application-modal'),
    'member-modal': document.getElementById('member-modal')
};

console.log('Elements check:', elements);

// Check if admin is logged in
fetch('/api/admin/me', { 
    credentials: 'include',
    headers: { 'X-Requested-With': 'XMLHttpRequest' }
})
.then(res => {
    console.log('Admin auth status:', res.status);
    return res.json();
})
.then(data => {
    console.log('Admin data:', data);
})
.catch(err => {
    console.error('Admin auth error:', err);
});

// Test members API
fetch('/api/admin/members/all?limit=5', { 
    credentials: 'include',
    headers: { 'X-Requested-With': 'XMLHttpRequest' }
})
.then(res => {
    console.log('Members API status:', res.status);
    return res.json();
})
.then(data => {
    console.log('Members data:', data);
})
.catch(err => {
    console.error('Members API error:', err);
});

// Test applications API
fetch('/api/application/pending', { 
    credentials: 'include',
    headers: { 'X-Requested-With': 'XMLHttpRequest' }
})
.then(res => {
    console.log('Applications API status:', res.status);
    return res.json();
})
.then(data => {
    console.log('Applications data:', data);
})
.catch(err => {
    console.error('Applications API error:', err);
});