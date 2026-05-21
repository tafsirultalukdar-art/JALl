#!/usr/bin/env node

/**
 * জাগ্রত আছিম গ্রন্থাগার - Health Check Script
 * সাইটের real-time health monitoring
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const CONFIG = {
    BASE_URL: 'http://localhost:3002',
    CHECK_INTERVAL: 30000, // 30 seconds
    LOG_FILE: path.join(__dirname, 'health-log.txt'),
    ALERT_THRESHOLD: 3 // consecutive failures before alert
};

let consecutiveFailures = 0;
let isRunning = false;

function log(message, type = 'INFO') {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${type}] ${message}\n`;
    
    console.log(logEntry.trim());
    
    // Append to log file
    fs.appendFileSync(CONFIG.LOG_FILE, logEntry);
}

function makeHealthCheck() {
    return new Promise((resolve) => {
        const req = http.request(CONFIG.BASE_URL, { timeout: 5000 }, (res) => {
            resolve({ success: true, statusCode: res.statusCode });
        });
        
        req.on('error', (error) => {
            resolve({ success: false, error: error.message });
        });
        
        req.on('timeout', () => {
            req.destroy();
            resolve({ success: false, error: 'Request timeout' });
        });
        
        req.end();
    });
}

async function checkDatabaseConnection() {
    return new Promise((resolve) => {
        const req = http.request(CONFIG.BASE_URL + '/api/books', {
            timeout: 5000,
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    resolve({ success: true, count: Array.isArray(parsed) ? parsed.length : 0 });
                } catch (error) {
                    resolve({ success: false, error: 'Invalid JSON response' });
                }
            });
        });
        
        req.on('error', (error) => {
            resolve({ success: false, error: error.message });
        });
        
        req.on('timeout', () => {
            req.destroy();
            resolve({ success: false, error: 'Database check timeout' });
        });
        
        req.end();
    });
}

async function performHealthCheck() {
    const startTime = Date.now();
    
    // Check server
    const serverCheck = await makeHealthCheck();
    const responseTime = Date.now() - startTime;
    
    if (!serverCheck.success) {
        consecutiveFailures++;
        log(`❌ Server DOWN: ${serverCheck.error} (Failures: ${consecutiveFailures})`, 'ERROR');
        
        if (consecutiveFailures >= CONFIG.ALERT_THRESHOLD) {
            log(`🚨 ALERT: Server has been down for ${consecutiveFailures} consecutive checks!`, 'ALERT');
        }
        return;
    }
    
    // Check database
    const dbCheck = await checkDatabaseConnection();
    
    if (!dbCheck.success) {
        consecutiveFailures++;
        log(`❌ Database DOWN: ${dbCheck.error} (Failures: ${consecutiveFailures})`, 'ERROR');
        return;
    }
    
    // All checks passed
    consecutiveFailures = 0;
    log(`✅ System HEALTHY - Server: ${serverCheck.statusCode}, DB: ${dbCheck.count} books, Response: ${responseTime}ms`, 'SUCCESS');
}

function startMonitoring() {
    if (isRunning) {
        console.log('⚠️  Health monitoring is already running');
        return;
    }
    
    isRunning = true;
    log('🚀 Starting health monitoring for জাগ্রত আছিম গ্রন্থাগার', 'INFO');
    log(`📊 Check interval: ${CONFIG.CHECK_INTERVAL/1000}s, Alert threshold: ${CONFIG.ALERT_THRESHOLD} failures`, 'INFO');
    
    // Initial check\n    performHealthCheck();\n    \n    // Set up interval\n    const interval = setInterval(performHealthCheck, CONFIG.CHECK_INTERVAL);\n    \n    // Graceful shutdown\n    process.on('SIGINT', () => {\n        log('🛑 Stopping health monitoring...', 'INFO');\n        clearInterval(interval);\n        isRunning = false;\n        process.exit(0);\n    });\n    \n    process.on('SIGTERM', () => {\n        log('🛑 Stopping health monitoring...', 'INFO');\n        clearInterval(interval);\n        isRunning = false;\n        process.exit(0);\n    });\n}\n\nfunction showStatus() {\n    console.log('📊 জাগ্রত আছিম গ্রন্থাগার - Health Status');\n    console.log('='.repeat(50));\n    \n    if (fs.existsSync(CONFIG.LOG_FILE)) {\n        const logs = fs.readFileSync(CONFIG.LOG_FILE, 'utf8').split('\\n').filter(Boolean);\n        const recentLogs = logs.slice(-10); // Last 10 entries\n        \n        console.log('Recent Health Checks:');\n        recentLogs.forEach(log => console.log(log));\n        \n        const successCount = logs.filter(log => log.includes('[SUCCESS]')).length;\n        const errorCount = logs.filter(log => log.includes('[ERROR]')).length;\n        const totalChecks = successCount + errorCount;\n        \n        if (totalChecks > 0) {\n            const uptime = ((successCount / totalChecks) * 100).toFixed(1);\n            console.log(`\\n📈 Uptime: ${uptime}% (${successCount}/${totalChecks} successful checks)`);\n        }\n    } else {\n        console.log('No health check data available. Run with --start to begin monitoring.');\n    }\n}\n\n// CLI interface\nconst args = process.argv.slice(2);\n\nif (args.includes('--start') || args.includes('-s')) {\n    startMonitoring();\n} else if (args.includes('--status') || args.includes('-st')) {\n    showStatus();\n} else if (args.includes('--clear-logs')) {\n    if (fs.existsSync(CONFIG.LOG_FILE)) {\n        fs.unlinkSync(CONFIG.LOG_FILE);\n        console.log('✅ Health logs cleared');\n    } else {\n        console.log('ℹ️  No logs to clear');\n    }\n} else {\n    console.log('জাগ্রত আছিম গ্রন্থাগার - Health Monitor');\n    console.log('Usage:');\n    console.log('  node health-check.js --start     Start monitoring');\n    console.log('  node health-check.js --status    Show current status');\n    console.log('  node health-check.js --clear-logs Clear log files');\n}\n\nmodule.exports = { startMonitoring, performHealthCheck, showStatus };