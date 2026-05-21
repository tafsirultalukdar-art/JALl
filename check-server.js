#!/usr/bin/env node

/**
 * Server Status Checker
 * জাগ্রত আছিম গ্রন্থাগার
 */

const http = require('http');

function checkServer() {
    return new Promise((resolve) => {
        const req = http.request('http://localhost:3002', { timeout: 3000 }, (res) => {
            resolve({ running: true, status: res.statusCode });
        });
        
        req.on('error', () => {
            resolve({ running: false, error: 'Server not responding' });
        });
        
        req.on('timeout', () => {
            req.destroy();
            resolve({ running: false, error: 'Connection timeout' });
        });
        
        req.end();
    });
}

async function main() {
    console.log('🔍 Checking server status...');
    
    const result = await checkServer();
    
    if (result.running) {
        console.log('✅ Server is running on http://localhost:3002');
        console.log(`📊 Status: ${result.status}`);
        console.log('\n🌐 Admin Login: http://localhost:3002/admin/index.html');
        console.log('👤 Username: 01341860370');
        console.log('🔑 Password: jagroto1468');
    } else {
        console.log('❌ Server is NOT running');
        console.log('💡 To start the server, run: npm start');
        console.log('🔧 Or setup admin first: npm run setup-admin');
    }
}

main();