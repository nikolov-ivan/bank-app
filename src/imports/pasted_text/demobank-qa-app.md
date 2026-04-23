Create a realistic, modern, responsive web application for a fictional bank called "DemoBank" that will be used as a complete QA automation practice website for Selenium and Playwright testing.

The purpose of this application is not just to look like an online banking site, but also to provide as many testable UI and browser interaction scenarios as possible, while keeping the banking theme realistic and consistent.

Design it as a fully interactive multi-page web application with a clean banking style, professional layout, realistic forms, dashboards, tables, and workflows. All data must be fictional and safe for demo/testing purposes only.

Main goal:
Build a demo online banking platform that supports both:
1. standard banking user journeys
2. a wide range of browser automation interactions typically used in Selenium and Playwright tests

Include the following pages and flows:

1. Public / guest pages
- Home page
- About page
- Products page
- Contact page
- FAQ page
- Branch / ATM locator page with a searchable filter and map placeholder
- Login page
- Registration page
- Forgot password page
- Reset password page

2. Authentication features
- User registration with validation
- Login form with email / username and password
- “Remember me” checkbox
- Show / hide password toggle
- Forgot password flow
- Simulated two-factor authentication page with OTP input
- Invalid login error handling
- Account lock message after repeated failed attempts
- Logout flow
- Session timeout warning modal

3. Logged-in banking pages
- Dashboard
- Accounts overview
- Transaction history
- Money transfer page
- Scheduled payments page
- Beneficiaries management page
- Cards page
- Statements page
- Profile page
- Settings page
- Notifications center
- Support / messages page

4. Banking operations
- View account balances
- View multiple accounts (checking, savings, credit card, loan)
- View transaction history in a table
- Search transactions
- Filter transactions by amount, date range, type, and status
- Sort transactions by date and amount
- Paginate transaction results
- Transfer money between own accounts
- Transfer money to another bank account
- International transfer form
- Add beneficiary
- Edit beneficiary
- Delete beneficiary with confirmation dialog
- Schedule a future payment
- Cancel a scheduled payment
- Pay a bill
- Download account statement as PDF and CSV
- View card details
- Freeze / unfreeze a card
- Change card daily limit
- Update personal profile
- Change password
- Update notification preferences

5. Mandatory UI elements for test automation coverage
Include as many of the following UI controls and interaction patterns as possible:

- Text inputs
- Password inputs
- Email inputs
- Number inputs
- Textarea
- Checkbox
- Radio buttons
- Toggle switches
- Standard select dropdown
- Multi-select dropdown
- Searchable dropdown / autocomplete
- Date picker
- Time picker
- Range slider
- Buttons in different states (enabled, disabled, loading)
- Links
- Cards
- Tables
- Accordions
- Tabs
- Tooltips
- Badges
- Toast notifications
- Inline validation messages
- Form-level validation summary
- Progress bar
- Spinner / loading overlay
- Modal dialog
- Confirmation popup
- Side drawer / slide-out panel
- Collapsible sidebar menu
- Breadcrumbs
- Pagination component
- File upload control
- File download button
- Drag and drop area
- Hover-triggered menus
- Contextual actions menu
- Sticky header
- Infinite scroll or lazy-loaded section
- Hidden element revealed on hover or click
- Expand / collapse sections

6. Browser automation scenarios to support
The application should intentionally include testable scenarios for:
- Navigation between pages
- Assertions on page titles, URLs, headings, and texts
- Form filling and form validation
- Positive and negative test cases
- Waiting for dynamic content
- Handling loading spinners
- Handling delayed responses
- Dealing with visible / hidden elements
- Opening content in a new browser tab or window
- Handling browser alerts / confirm dialogs / prompt-like interactions
- Working with iframes (for example, an embedded secure card widget or support frame)
- Drag and drop interaction
- Mouse hover interaction
- Double click / right click style interaction areas
- File upload
- File download
- Search / filter / sort in tables
- Pagination
- Session expiration behavior
- Responsive behavior across desktop, tablet, and mobile

7. QA-friendly requirements
This is very important:
- Add stable and meaningful IDs or data-testid attributes to all important elements
- Use predictable element names for automation
- Keep forms and tables realistic, but structured for reliable test automation
- Avoid overly random layouts
- Keep enough visual variety for real test cases
- Include both success and error scenarios
- Include realistic toast messages, validation messages, and confirmation messages
- Include disabled states and edge-case states
- Include empty-state pages where appropriate
- Include loading-state versions of key pages
- Include mock demo data for users, accounts, balances, beneficiaries, and transactions

8. Suggested demo user data
Provide fictional seed data such as:
- User: john.doe@demobank.test / Password123!
- Savings account
- Checking account
- Credit card account
- Sample beneficiaries
- Sample transactions with various statuses: completed, pending, failed, scheduled

9. Design requirements
- Professional online banking look and feel
- Clean modern UI
- Responsive layout
- Clear navigation
- High usability
- Realistic dashboard cards and charts
- Consistent design system and components
- Banking-themed color palette (blue, white, gray, subtle accent colors)
- Make it look like a believable customer banking portal

10. Extra QA playground section
Also include a special internal page or section called “QA Playground” within the banking app theme. This page should still visually match the banking product, but it should contain additional reusable components specifically for automation practice:
- dropdown variations
- modal variations
- toast variations
- drag-and-drop area
- upload/download controls
- iframe example
- delayed loading example
- dynamic table example
- hover and tooltip examples
- tabs and accordion examples
- hidden/revealed elements
- disabled/enabled state examples

Final output:
Create a coherent, interactive, testable banking web app prototype with all the above pages, components, and behaviors. The end result should be suitable as a realistic demo application for building and validating Selenium and Playwright test frameworks.