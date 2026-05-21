const fs = require('fs');
const path = require('path');

const adminDir = path.join(__dirname, 'admin');

// Function to update HTML files
function updateAdminPages() {
    try {
        const files = fs.readdirSync(adminDir);
        const htmlFiles = files.filter(file => file.endsWith('.html'));
        
        console.log('Found HTML files:', htmlFiles);
        
        htmlFiles.forEach(file => {
            const filePath = path.join(adminDir, file);
            let content = fs.readFileSync(filePath, 'utf8');
            
            // Check if file has profile dropdown
            if (content.includes('profile-menu') && content.includes('edit-profile-btn')) {
                console.log(`Updating ${file}...`);
                
                // Remove Edit Profile and Change Password menu items
                const oldDropdown = /<div class="profile-menu" id="profile-menu">[\s\S]*?<\/div>/;
                const newDropdown = `<div class="profile-menu" id="profile-menu">
                        <a href="site-settings.html" class="menu-item">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
                            Manage Home Page
                        </a>
                        <a href="#" class="menu-item logout" id="logout-button">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>
                            Logout
                        </a>
                    </div>`;
                
                content = content.replace(oldDropdown, newDropdown);
                
                // Remove profile modals if they exist
                content = content.replace(/<!-- Profile Edit Modal -->[\s\S]*?<!-- Change Password Modal -->[\s\S]*?<\/div>/g, '');
                
                // Remove profile-related scripts
                content = content.replace(/<script src="\.\.\/js\/admin-profile\.js"><\/script>/g, '');
                content = content.replace(/<script>[\s\S]*?function openProfileModal\(\)[\s\S]*?<\/script>/g, '');
                
                fs.writeFileSync(filePath, content, 'utf8');
                console.log(`✅ Updated ${file}`);
            } else {
                console.log(`⏭️ Skipped ${file} (no profile dropdown found)`);
            }
        });
        
        console.log('✅ All admin pages updated successfully!');
        
    } catch (error) {
        console.error('❌ Error updating admin pages:', error);
    }
}

updateAdminPages();