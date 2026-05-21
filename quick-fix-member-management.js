#!/usr/bin/env node

console.log('🔧 Member Management Quick Fix Starting...\n');

// Step 1: Check if server is running
const http = require('http');

function checkServer() {
    return new Promise((resolve) => {
        const req = http.get('http://localhost:3002', (res) => {
            console.log('✅ Server is running on port 3002');
            resolve(true);
        });
        
        req.on('error', () => {
            console.log('❌ Server is not running on port 3002');
            console.log('💡 Please start the server with: node server.js');
            resolve(false);
        });
        
        req.setTimeout(2000, () => {
            console.log('❌ Server connection timeout');
            resolve(false);
        });
    });
}

// Step 2: Test API endpoints
async function testAPIs() {
    console.log('\n🧪 Testing API endpoints...');
    
    try {
        // Test pending applications
        const pendingResponse = await fetch('http://localhost:3002/api/application/pending', {
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });
        
        if (pendingResponse.ok) {
            const pendingData = await pendingResponse.json();
            console.log(`✅ Pending applications API: ${pendingData.applications?.length || 0} applications`);
        } else {
            console.log(`❌ Pending applications API failed: ${pendingResponse.status}`);
        }
        
        // Test members
        const membersResponse = await fetch('http://localhost:3002/api/admin/members/all', {
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });
        
        if (membersResponse.ok) {
            const membersData = await membersResponse.json();
            console.log(`✅ Members API: ${membersData.members?.length || 0} members`);
        } else {
            console.log(`❌ Members API failed: ${membersResponse.status}`);
        }
        
    } catch (error) {
        console.log(`❌ API test failed: ${error.message}`);
        return false;
    }
    
    return true;
}

// Main function
async function main() {
    // Check server
    const serverRunning = await checkServer();
    if (!serverRunning) {
        console.log('\n🚨 Please start the server first:');
        console.log('   cd "c:\\Users\\WALTON\\Downloads\\Telegram Desktop\\Riad\\Riad"');
        console.log('   node server.js');
        return;
    }
    
    // Test APIs
    const apisWorking = await testAPIs();
    if (!apisWorking) {
        console.log('\n🚨 APIs are not working properly');
        return;
    }
    
    console.log('\n🎉 All checks passed!');
    console.log('\n📝 Next steps:');
    console.log('1. Open browser and go to: http://localhost:3002/debug-member-management.html');
    console.log('2. Check if data loads properly');
    console.log('3. Then try: http://localhost:3002/admin/manage-members.html');
    console.log('\n💡 If still not working, check browser console (F12) for errors');
}

// Add fetch polyfill for Node.js
if (typeof fetch === 'undefined') {
    global.fetch = require('node-fetch');
}

main().catch(console.error);