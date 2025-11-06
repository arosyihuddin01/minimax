#!/bin/bash
# Simple test to verify authentication components

cd /workspace/ai-trading-platform

echo "=== AI Trading Platform - Component Verification ==="
echo ""

# Check if all required files exist
echo "Checking authentication pages..."

check_file() {
    if [ -f "$1" ]; then
        echo "✓ $1 exists"
        return 0
    else
        echo "✗ $1 missing"
        return 1
    fi
}

check_file "app/auth/signin/page.tsx"
check_file "app/auth/signup/page.tsx"
check_file "app/auth/forgot-password/page.tsx"
check_file "app/auth/reset-password/page.tsx"
check_file "app/auth/callback/page.tsx"
check_file "lib/oauth-utils.ts"

echo ""
echo "Checking configuration files..."
check_file "package.json"
check_file ".env.local"
check_file "vercel.json"

echo ""
echo "=== Verification Complete ==="
