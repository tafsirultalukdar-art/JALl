// Integration Testing Script for Jagroto Assim Library Management System
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const API_URL = `${BASE_URL}/api`;

// Test results tracking
const results = {
    passed: 0,
    failed: 0,
    tests: []
};

// Test data
let testMemberToken = null;
let testAdminToken = null;
let testMemberId = null;
let testEventId = null;
let testApplicationId = null;

// Helper functions
const log = (message, type = 'info') => {
    const colors = {
        success: '\x1b[32m',
        error: '\x1b[31m',
        info: '\x1b[36m',
        warning: '\x1b[33m'
    };
    console.log(`${colors[type]}${message}\x1b[0m`);
};

const test = async (name, fn) => {
    try {
        await fn();
        results.passed++;
        results.tests.push({ name, status: 'PASSED' });
        log(`✓ ${name}`, 'success');
    } catch (error) {
        results.failed++;
        results.tests.push({ name, status: 'FAILED', error: error.message });
        log(`✗ ${name}: ${error.message}`, 'error');
    }
};

// Test suites
const testDatabaseConnection = async () => {
    log('\n=== Testing Database Connection ===', 'info');
    
    await test('Server is running', async () => {
        const response = await axios.get(BASE_URL);
        if (response.status !== 200) throw new Error('Server not responding');
    });
};

const testMembershipApplication = async () => {
    log('\n=== Testing Membership Application System ===', 'info');
    
    await test('Submit membership application', async () => {
        const response = await axios.post(`${API_URL}/auth/apply`, {
            fullName: 'Test Member',
            phone: '01712345678',
            email: 'test@example.com',
            dateOfBirth: '1990-01-01',
            gender: 'male',
            address: 'Test Address',
            city: 'Dhaka',
            postalCode: '1200',
            occupation: 'Student',
            institution: 'Test University',
            emergencyContact: '01798765432',
            emergencyRelation: 'Parent',
            membershipType: 'student',
            interests: ['Fiction', 'Science'],
            agreeToTerms: true
        });
        if (response.status !== 201) throw new Error('Application submission failed');
        testApplicationId = response.data.application?._id;
    });

    await test('Check application status', async () => {
        const response = await axios.get(`${API_URL}/auth/application-status/01712345678`);
        if (response.status !== 200) throw new Error('Status check failed');
        if (response.data.status !== 'pending') throw new Error('Invalid status');
    });

    await test('Prevent duplicate application', async () => {
        try {
            await axios.post(`${API_URL}/auth/apply`, {
                fullName: 'Test Member',
                phone: '01712345678',
                email: 'test@example.com',
                dateOfBirth: '1990-01-01',
                gender: 'male',
                address: 'Test Address',
                city: 'Dhaka',
                postalCode: '1200',
                occupation: 'Student',
                institution: 'Test University',
                emergencyContact: '01798765432',
                emergencyRelation: 'Parent',
                membershipType: 'student',
                interests: ['Fiction'],
                agreeToTerms: true
            });
            throw new Error('Should have prevented duplicate');
        } catch (error) {
            if (error.response?.status !== 400) throw error;
        }
    });
};

const testAdminAuthentication = async () => {
    log('\n=== Testing Admin Authentication ===', 'info');
    
    await test('Admin login', async () => {
        const response = await axios.post(`${API_URL}/admin/login`, {
            phone: process.env.ADMIN_PHONE || '01700000000',
            password: process.env.ADMIN_PASSWORD || 'admin123'
        });
        if (response.status !== 200) throw new Error('Admin login failed');
        testAdminToken = response.data.token;
    });

    await test('Admin access protected route', async () => {
        const response = await axios.get(`${API_URL}/admin-data/profile`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Protected route access failed');
    });
};

const testAdminMemberManagement = async () => {
    log('\n=== Testing Admin Member Management ===', 'info');
    
    await test('Get pending applications', async () => {
        const response = await axios.get(`${API_URL}/admin/members/pending`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get pending applications');
        if (!Array.isArray(response.data)) throw new Error('Invalid response format');
    });

    await test('Get membership statistics', async () => {
        const response = await axios.get(`${API_URL}/admin/members/stats`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get statistics');
        if (typeof response.data.total !== 'number') throw new Error('Invalid stats format');
    });

    await test('Approve membership application', async () => {
        if (!testApplicationId) {
            log('Skipping: No application ID available', 'warning');
            return;
        }
        const response = await axios.put(
            `${API_URL}/admin/members/${testApplicationId}/approve`,
            { customMemberId: 'TEST001' },
            { headers: { Authorization: `Bearer ${testAdminToken}` } }
        );
        if (response.status !== 200) throw new Error('Approval failed');
        testMemberId = response.data.member?._id;
    });

    await test('Get all members', async () => {
        const response = await axios.get(`${API_URL}/admin/members/all`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get members');
    });
};

const testMemberAuthentication = async () => {
    log('\n=== Testing Member Authentication ===', 'info');
    
    await test('Member login with Member ID', async () => {
        const response = await axios.post(`${API_URL}/auth/login`, {
            memberId: 'TEST001',
            phone: '01712345678'
        });
        if (response.status !== 200) throw new Error('Member login failed');
        testMemberToken = response.data.token;
    });

    await test('Get member profile', async () => {
        const response = await axios.get(`${API_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${testMemberToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get profile');
    });

    await test('Get session info', async () => {
        const response = await axios.get(`${API_URL}/auth/session`, {
            headers: { Authorization: `Bearer ${testMemberToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get session');
    });

    await test('Update member profile', async () => {
        const response = await axios.put(
            `${API_URL}/auth/update-profile`,
            { address: 'Updated Address' },
            { headers: { Authorization: `Bearer ${testMemberToken}` } }
        );
        if (response.status !== 200) throw new Error('Profile update failed');
    });
};

const testEventManagement = async () => {
    log('\n=== Testing Event Management ===', 'info');
    
    await test('Create event (admin)', async () => {
        const response = await axios.post(
            `${API_URL}/events`,
            {
                title: 'Test Event',
                description: 'Test event description',
                date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                time: '10:00 AM',
                location: 'Library Hall',
                category: 'workshop',
                maxParticipants: 50,
                registrationDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
            },
            { headers: { Authorization: `Bearer ${testAdminToken}` } }
        );
        if (response.status !== 201) throw new Error('Event creation failed');
        testEventId = response.data.event?._id;
    });

    await test('Get all events (public)', async () => {
        const response = await axios.get(`${API_URL}/events`);
        if (response.status !== 200) throw new Error('Failed to get events');
        if (!Array.isArray(response.data)) throw new Error('Invalid response format');
    });

    await test('Get single event', async () => {
        if (!testEventId) {
            log('Skipping: No event ID available', 'warning');
            return;
        }
        const response = await axios.get(`${API_URL}/events/${testEventId}`);
        if (response.status !== 200) throw new Error('Failed to get event');
    });

    await test('Register for event (member)', async () => {
        if (!testEventId) {
            log('Skipping: No event ID available', 'warning');
            return;
        }
        const response = await axios.post(
            `${API_URL}/events/${testEventId}/register`,
            {},
            { headers: { Authorization: `Bearer ${testMemberToken}` } }
        );
        if (response.status !== 200) throw new Error('Event registration failed');
    });

    await test('Update event (admin)', async () => {
        if (!testEventId) {
            log('Skipping: No event ID available', 'warning');
            return;
        }
        const response = await axios.put(
            `${API_URL}/events/${testEventId}`,
            { title: 'Updated Test Event' },
            { headers: { Authorization: `Bearer ${testAdminToken}` } }
        );
        if (response.status !== 200) throw new Error('Event update failed');
    });

    await test('Get event statistics (admin)', async () => {
        const response = await axios.get(`${API_URL}/events/admin/stats`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get event stats');
    });
};

const testNotificationSystem = async () => {
    log('\n=== Testing Notification System ===', 'info');
    
    await test('Get member notifications', async () => {
        const response = await axios.get(`${API_URL}/auth/notifications`, {
            headers: { Authorization: `Bearer ${testMemberToken}` }
        });
        if (response.status !== 200) throw new Error('Failed to get notifications');
        if (!Array.isArray(response.data)) throw new Error('Invalid response format');
    });

    await test('Mark all notifications as read', async () => {
        const response = await axios.put(
            `${API_URL}/auth/notifications/mark-all-read`,
            {},
            { headers: { Authorization: `Bearer ${testMemberToken}` } }
        );
        if (response.status !== 200) throw new Error('Failed to mark notifications');
    });
};

const testSecurityFeatures = async () => {
    log('\n=== Testing Security Features ===', 'info');
    
    await test('Reject unauthorized access to admin routes', async () => {
        try {
            await axios.get(`${API_URL}/admin/members/all`);
            throw new Error('Should have rejected unauthorized access');
        } catch (error) {
            if (error.response?.status !== 401) throw error;
        }
    });

    await test('Reject invalid token', async () => {
        try {
            await axios.get(`${API_URL}/auth/me`, {
                headers: { Authorization: 'Bearer invalid_token' }
            });
            throw new Error('Should have rejected invalid token');
        } catch (error) {
            if (error.response?.status !== 401) throw error;
        }
    });

    await test('Validate member login credentials', async () => {
        try {
            await axios.post(`${API_URL}/auth/login`, {
                memberId: 'INVALID',
                phone: '00000000000'
            });
            throw new Error('Should have rejected invalid credentials');
        } catch (error) {
            if (error.response?.status !== 401) throw error;
        }
    });
};

const testMemberLogout = async () => {
    log('\n=== Testing Logout Functionality ===', 'info');
    
    await test('Member logout', async () => {
        const response = await axios.post(
            `${API_URL}/auth/logout`,
            {},
            { headers: { Authorization: `Bearer ${testMemberToken}` } }
        );
        if (response.status !== 200) throw new Error('Logout failed');
    });
};

const cleanup = async () => {
    log('\n=== Cleanup ===', 'info');
    
    await test('Delete test event', async () => {
        if (!testEventId) {
            log('Skipping: No event to delete', 'warning');
            return;
        }
        const response = await axios.delete(`${API_URL}/events/${testEventId}`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Event deletion failed');
    });

    await test('Delete test member', async () => {
        if (!testMemberId) {
            log('Skipping: No member to delete', 'warning');
            return;
        }
        const response = await axios.delete(`${API_URL}/admin/members/${testMemberId}`, {
            headers: { Authorization: `Bearer ${testAdminToken}` }
        });
        if (response.status !== 200) throw new Error('Member deletion failed');
    });
};

// Main test runner
const runTests = async () => {
    log('╔════════════════════════════════════════════════════════════╗', 'info');
    log('║   Jagroto Assim Library - Integration Testing Suite       ║', 'info');
    log('╚════════════════════════════════════════════════════════════╝', 'info');
    
    try {
        await testDatabaseConnection();
        await testMembershipApplication();
        await testAdminAuthentication();
        await testAdminMemberManagement();
        await testMemberAuthentication();
        await testEventManagement();
        await testNotificationSystem();
        await testSecurityFeatures();
        await testMemberLogout();
        await cleanup();
        
        // Print summary
        log('\n╔════════════════════════════════════════════════════════════╗', 'info');
        log('║                      TEST SUMMARY                          ║', 'info');
        log('╚════════════════════════════════════════════════════════════╝', 'info');
        log(`Total Tests: ${results.passed + results.failed}`, 'info');
        log(`Passed: ${results.passed}`, 'success');
        log(`Failed: ${results.failed}`, results.failed > 0 ? 'error' : 'success');
        log(`Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(2)}%`, 'info');
        
        if (results.failed > 0) {
            log('\nFailed Tests:', 'error');
            results.tests
                .filter(t => t.status === 'FAILED')
                .forEach(t => log(`  - ${t.name}: ${t.error}`, 'error'));
        }
        
        process.exit(results.failed > 0 ? 1 : 0);
    } catch (error) {
        log(`\nFatal Error: ${error.message}`, 'error');
        process.exit(1);
    }
};

// Run tests
runTests();
