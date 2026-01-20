#!/bin/bash

cd /home/claude/crisp/frontend

# Generate all SVG icons
cat > public/icons/logo.svg << 'EOF'
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 4C11.163 4 4 11.163 4 20C4 28.837 11.163 36 20 36C28.837 36 36 28.837 36 20C36 11.163 28.837 4 20 4ZM20 32C13.373 32 8 26.627 8 20C8 13.373 13.373 8 20 8C26.627 8 32 13.373 32 20C32 26.627 26.627 32 20 32Z" fill="#00ff88"/>
  <path d="M20 12C15.589 12 12 15.589 12 20C12 24.411 15.589 28 20 28C24.411 28 28 24.411 28 20C28 15.589 24.411 12 20 12ZM20 24C17.794 24 16 22.206 16 20C16 17.794 17.794 16 20 16C22.206 16 24 17.794 24 20C24 22.206 22.206 24 20 24Z" fill="#00ff88"/>
</svg>
EOF

cat > public/icons/meal-icon.svg << 'EOF'
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8.1 13.34L3.91 9.16L2.5 10.57L8.1 16.17L19.68 4.59L18.27 3.18L8.1 13.34Z" fill="currentColor"/>
  <circle cx="17" cy="17" r="5" stroke="currentColor" stroke-width="2" fill="none"/>
  <path d="M7 13L12 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg>
EOF

cat > public/icons/calories-icon.svg << 'EOF'
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
</svg>
EOF

cat > public/icons/dashboard-icon.svg << 'EOF'
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor"/>
  <rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor"/>
  <rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor"/>
  <rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor"/>
</svg>
EOF

cat > public/icons/chat-icon.svg << 'EOF'
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H6L4 18V4H20V16Z" fill="currentColor"/>
  <circle cx="8" cy="10" r="1.5" fill="currentColor"/>
  <circle cx="12" cy="10" r="1.5" fill="currentColor"/>
  <circle cx="16" cy="10" r="1.5" fill="currentColor"/>
</svg>
EOF

cat > public/icons/profile-icon.svg << 'EOF'
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="8" r="4" fill="currentColor"/>
  <path d="M12 14C7.58 14 4 16.58 4 20V22H20V20C20 16.58 16.42 14 12 14Z" fill="currentColor"/>
</svg>
EOF

cat > public/icons/analytics-icon.svg << 'EOF'
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M5 9.2H8V19H5V9.2Z" fill="currentColor"/>
  <path d="M10.6 5H13.4V19H10.6V5Z" fill="currentColor"/>
  <path d="M16.2 13H19V19H16.2V13Z" fill="currentColor"/>
</svg>
EOF

echo "✅ SVG icons created"

