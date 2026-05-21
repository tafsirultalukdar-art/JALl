#!/usr/bin/env node

/**
 * জাগ্রত আছিম গ্রন্থাগার - Site Testing Script
 * সাইটের সব functionality test করার জন্য
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3002';
const TEST_RESULTS = [];

// Test helper functions
function makeRequest(url, options = {}) {
    return new Promise((resolve, reject) => {
        const protocol = url.startsWith('https') ? https : http;
        const req = protocol.request(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, data, headers: res.headers }));
        });
        req.on('error', reject);
        if (options.body) req.write(options.body);
        req.end();
    });
}

function logTest(name, status, message = '') {
    const result = { name, status, message, timestamp: new Date().toISOString() };
    TEST_RESULTS.push(result);
    const icon = status === 'PASS' ? '✅' : status === 'FAIL' ? '❌' : '⚠️';
    console.log(`${icon} ${name}: ${message || status}`);
}

// Test cases
async function testServerConnection() {
    try {
        const response = await makeRequest(BASE_URL);
        if (response.statusCode === 200) {
            logTest('Server Connection', 'PASS', 'Server is running');
        } else {
            logTest('Server Connection', 'FAIL', `Status: ${response.statusCode}`);
        }
    } catch (error) {
        logTest('Server Connection', 'FAIL', error.message);
    }
}

async function testStaticFiles() {
    const staticFiles = [
        '/css/styles.css',
        '/js/api.js',
        '/js/member-auth.js',
        '/images/jagroto.jpeg'
    ];

    for (const file of staticFiles) {
        try {
            const response = await makeRequest(BASE_URL + file);
            if (response.statusCode === 200) {
                logTest(`Static File: ${file}`, 'PASS');
            } else {
                logTest(`Static File: ${file}`, 'FAIL', `Status: ${response.statusCode}`);
            }
        } catch (error) {
            logTest(`Static File: ${file}`, 'FAIL', error.message);
        }
    }
}

async function testAPIEndpoints() {
    const endpoints = [
        { path: '/api/books', method: 'GET' },
        { path: '/api/events', method: 'GET' },
        { path: '/api/public/registration-stats', method: 'GET' }
    ];

    for (const endpoint of endpoints) {
        try {
            const response = await makeRequest(BASE_URL + endpoint.path, {
                method: endpoint.method,
                headers: { 'X-Requested-With': 'XMLHttpRequest' }
            });
            
            if (response.statusCode === 200) {
                logTest(`API: ${endpoint.path}`, 'PASS');
            } else {
                logTest(`API: ${endpoint.path}`, 'FAIL', `Status: ${response.statusCode}`);
            }
        } catch (error) {
            logTest(`API: ${endpoint.path}`, 'FAIL', error.message);
        }
    }
}

async function testPages() {
    const pages = [
        '/',
        '/pages/books.html',
        '/pages/events.html',
        '/pages/member-login.html',
        '/pages/register.html',
        '/admin/index.html'
    ];

    for (const page of pages) {
        try {
            const response = await makeRequest(BASE_URL + page);
            if (response.statusCode === 200) {
                logTest(`Page: ${page}`, 'PASS');
            } else {
                logTest(`Page: ${page}`, 'FAIL', `Status: ${response.statusCode}`);
            }
        } catch (error) {
            logTest(`Page: ${page}`, 'FAIL', error.message);
        }
    }
}

async function testDatabaseConnection() {
    try {
        const response = await makeRequest(BASE_URL + '/api/books', {
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });
        
        if (response.statusCode === 200) {
            const data = JSON.parse(response.data);
            if (Array.isArray(data)) {
                logTest('Database Connection', 'PASS', `Found ${data.length} books`);
            } else {
                logTest('Database Connection', 'WARN', 'Unexpected response format');
            }
        } else {
            logTest('Database Connection', 'FAIL', `API returned ${response.statusCode}`);
        }
    } catch (error) {
        logTest('Database Connection', 'FAIL', error.message);
    }
}

async function checkFileStructure() {
    const requiredFiles = [
        'server.js',
        'package.json',
        '.env',
        'index.html',
        'css/styles.css',
        'js/api.js',
        'js/member-auth.js',
        'models/Book.js',
        'models/Member.js',
        'routes/bookRoutes.js',
        'routes/memberAuthRoutes.js'
    ];

    for (const file of requiredFiles) {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            logTest(`File Structure: ${file}`, 'PASS');
        } else {
            logTest(`File Structure: ${file}`, 'FAIL', 'File missing');
        }
    }
}

async function generateReport() {
    const passed = TEST_RESULTS.filter(r => r.status === 'PASS').length;
    const failed = TEST_RESULTS.filter(r => r.status === 'FAIL').length;
    const warnings = TEST_RESULTS.filter(r => r.status === 'WARN').length;
    const total = TEST_RESULTS.length;

    console.log('\n' + '='.repeat(60));
    console.log('🏁 জাগ্রত আছিম গ্রন্থাগার - Test Results');
    console.log('='.repeat(60));
    console.log(`✅ Passed: ${passed}/${total}`);
    console.log(`❌ Failed: ${failed}/${total}`);
    console.log(`⚠️  Warnings: ${warnings}/${total}`);
    console.log(`📊 Success Rate: ${((passed/total)*100).toFixed(1)}%`);
    
    if (failed > 0) {
        console.log('\n❌ Failed Tests:');
        TEST_RESULTS.filter(r => r.status === 'FAIL').forEach(test => {
            console.log(`   • ${test.name}: ${test.message}`);
        });
    }

    // Save detailed report
    const reportPath = path.join(__dirname, 'test-report.json');
    fs.writeFileSync(reportPath, JSON.stringify({
        summary: { total, passed, failed, warnings, successRate: ((passed/total)*100).toFixed(1) },
        results: TEST_RESULTS,
        timestamp: new Date().toISOString()
    }, null, 2));
    
    console.log(`\n📄 Detailed report saved: ${reportPath}`);
    
    if (failed === 0) {
        console.log('\n🎉 All tests passed! Site is ready to use.');
    } else {
        console.log('\n⚠️  Some tests failed. Please check the issues above.');
    }
}

// Main test runner
async function runTests() {
    console.log('🚀 Starting জাগ্রত আছিম গ্রন্থাগার Site Tests...\n');
    
    await checkFileStructure();
    await testServerConnection();
    await testStaticFiles();
    await testPages();
    await testAPIEndpoints();
    await testDatabaseConnection();
    
    await generateReport();
}

// Run tests if called directly
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { runTests, TEST_RESULTS };