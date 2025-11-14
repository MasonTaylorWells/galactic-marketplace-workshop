# Galactic Marketplace - AI Coding Workshop

## Workshop Overview
**Duration:** 90 minutes
**Tool:** Claude Code
**Level:** Experienced software engineers new to AI-assisted coding

Welcome to the Galactic Marketplace workshop! You'll learn how to effectively use AI-assisted coding with Claude Code by completing practical tasks on a production-quality e-commerce application. This workshop covers essential Claude Code techniques including planning mode, memory/context, project documentation, and code exploration.

---

## Workshop Structure

### Part 1: Introduction & App Overview (10 minutes)
- Claude Code capabilities and effective prompting
- Galactic Marketplace tech stack walkthrough
- Key features and architecture explanation
- Best practices and tips for AI-assisted development

### Part 2: Hands-On Tasks (60 minutes)
- Task #1: Create Project Context File (10 min)
- Task #2: Add Real-Time Stock Warnings (12 min)
- Task #3: Implement Admin Dashboard Filtering (12 min)
- Task #4: Create Spacecraft Comparison Feature (15 min)
- Task #5: Add Product Search with Planning Mode (15 min)
- Brief team comparisons after each task

### Part 3: Wrap-Up (20 minutes)
- Solution showcase across all tasks
- Claude Code techniques comparison
- Key learnings and best practices
- Q&A

---

## Test Accounts

**Customer Account:**
- Email: `astronaut@space.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@galactic.com`
- Password: `admin123`

---

## Task #1: Create Project Context File (10 minutes)

### Context
When working with AI coding assistants, providing project context helps generate better, more consistent code. Claude Code automatically reads the `claude.md` file in your project root to understand your project's architecture, conventions, and patterns. This task demonstrates how to create effective project documentation for AI assistance.

**How to create it:** Simply ask Claude to create the file conversationally - no special commands needed! Just say: *"Please create a claude.md file that documents..."*

### Requirements
1. Ask Claude to create a `claude.md` file in the project root
2. Document the following:
   - **Project Architecture**: Tech stack (Vue 3, Express, SQLite, WebSocket)
   - **Code Organization**: Folder structure and file naming conventions
   - **Component Patterns**: Vue Composition API, Pinia store patterns
   - **Styling Approach**: Tailwind CSS + custom space theme classes
   - **API Patterns**: REST endpoints, WebSocket usage
   - **TypeScript Conventions**: Type definitions location, naming patterns
3. Test the context by asking Claude to suggest a new feature following the documented patterns

### Hints for Claude Code
- **How to create**: Just ask Claude conversationally - *"Please create a claude.md file..."*
- Ask Claude to analyze the codebase first before documenting
- Focus on patterns that would help AI generate consistent code
- Include examples of existing patterns (e.g., how stores are structured)
- Document the "why" behind conventions, not just the "what"
- The `claude.md` file sits in your project root and Claude reads it automatically

### Example Prompts

**Initial Analysis:**
```
"Analyze the Galactic Marketplace codebase and identify the key architectural patterns, coding conventions, and project structure. Help me understand what context would be most valuable to document for AI-assisted development."
```

**Documentation Creation (just ask Claude!):**
```
"Please create a claude.md file in the project root that documents this project for AI-assisted development. Include:
1. The tech stack and how components interact
2. File organization and naming conventions
3. Vue Composition API patterns used in this project
4. Pinia store structure and patterns
5. Styling approach with Tailwind and custom theme classes
6. TypeScript conventions

Make it concise but comprehensive so that AI can generate code that follows our established patterns."
```

**Testing the Context:**
```
"Now that you have the project context, suggest how to add a 'Recently Viewed Products' feature following the established patterns in this codebase."
```

### Success Criteria
- ✅ `claude.md` file created in project root (verify with `ls -la claude.md` or just look in your file explorer)
- ✅ Documents tech stack and architecture
- ✅ Includes code organization and file structure
- ✅ Describes component and store patterns with examples
- ✅ Documents styling approach and theme classes
- ✅ Can be used to generate consistent code suggestions

**Tip:** After creating the file, ask Claude a question about your project to see if it references the context you just created!

### What You'll Learn
- **Project Documentation for AI**: What context AI assistants need
- **Pattern Recognition**: How to identify and document code conventions
- **Consistency**: Using documentation to maintain coding standards
- **AI Context Management**: How project files improve AI suggestions

---

## Task #2: Add Real-Time Stock Warnings (12 minutes)

### Context
The marketing team wants visual warnings on product cards when items are running low on inventory. The application already has WebSocket connections providing real-time inventory updates, but we need to display this information to users.

### Requirements
1. Add a **"Low Stock!"** badge (yellow) when `stock_quantity < 10`
2. Add an **"Out of Stock"** badge (red) when `stock_quantity === 0`
3. The badges should appear on product cards in the product listing
4. Use the existing real-time inventory data from the WebSocket connection
5. Badges should be visually prominent and match the futuristic theme

### Files to Modify
- `client/src/components/product/ProductCard.vue`

### Hints for Claude Code
- Ask Claude to analyze the existing ProductCard component first
- The component already receives product data with `stock_quantity`
- Look for the comment: `<!-- NOTE: Low stock badges will be added here in workshop Task #2 -->`
- Use existing badge classes: `badge-warning` (yellow) and `badge-danger` (red)

### Example Prompts

**Initial Exploration:**
```
"Show me the ProductCard component and explain how it currently displays product information."
```

**Implementation:**
```
"Add low stock warning badges to the ProductCard component. Show a yellow 'Low Stock!' badge when stock_quantity is below 10, and a red 'Out of Stock' badge when stock_quantity is 0. Place these badges in the image area next to the featured badge."
```

**Refinement:**
```
"Make the low stock badges more prominent with a subtle pulse animation."
```

### Success Criteria
- ✅ Yellow badge appears when stock < 10
- ✅ Red badge appears when stock = 0
- ✅ Badges are visible on product cards
- ✅ Badges update in real-time with WebSocket updates
- ✅ Visual styling matches the application theme

---

## Task #3: Implement Admin Dashboard Product Filtering (12 minutes)

### Context
The admin dashboard currently displays all products in a table, but admins need to filter products by category and stock status to manage inventory efficiently. The UI for filters already exists but isn't functional yet.

### Requirements
1. Implement filtering by **Category** (all, spaceship-parts, travel-packages, exotic-goods, spacecraft)
2. Implement filtering by **Stock Status**:
   - **All**: Show all products
   - **In Stock**: `stock_quantity > 10`
   - **Low Stock**: `stock_quantity > 0 AND stock_quantity <= 10`
   - **Out of Stock**: `stock_quantity === 0`
3. Filters should work together (e.g., "Spaceship Parts" + "Low Stock")
4. Remove the yellow warning banner once filtering is implemented

### Files to Modify
- `client/src/pages/AdminDashboardPage.vue`
- `client/src/stores/admin.ts`

### Hints for Claude Code
- The filter dropdowns already exist but don't filter anything yet
- The `updateFilters` function in admin store needs implementation
- You'll need to add a computed property to filter the products array
- Consider how the filters should interact (AND logic vs OR logic)

### Example Prompts

**Analysis:**
```
"Analyze the AdminDashboardPage and admin store. Show me where filtering should be implemented and explain the current setup."
```

**Implementation:**
```
"Implement product filtering in the admin dashboard. The filter dropdowns for category and stock status already exist. Make them functional so admins can filter by category (spaceship-parts, travel-packages, etc.) and by stock status (in stock > 10, low stock 1-10, out of stock = 0). Filters should work together."
```

**Clean Up:**
```
"Remove the yellow warning banner about incomplete filtering now that the feature is implemented."
```

### Success Criteria
- ✅ Category filter works correctly
- ✅ Stock status filter works correctly
- ✅ Both filters can be used simultaneously
- ✅ Warning banner is removed
- ✅ Filter state updates properly when selections change

---

## Task #4: Create Spacecraft Comparison Feature with Planning Mode (15 minutes)

### Context
Customers want to compare spacecraft side-by-side before making a major purchase decision. This is a new feature that needs to be built from scratch. All spacecraft products have 8 standardized specs for comparison.

**This task introduces Planning Mode** - a technique for breaking down complex features into manageable steps before coding.

### Requirements
1. Add a **"Compare"** checkbox to product cards (only for "Spacecraft" category)
2. Allow users to select **up to 3 spacecraft** for comparison
3. Show a **floating "Compare"** button when 1-3 items are selected
4. Create a **comparison modal** that shows:
   - Selected spacecraft side-by-side
   - Product images, names, and prices
   - All 8 specs in a table format (Crew Capacity, Passenger Capacity, Max Speed, Range, Fuel Type, Cargo Capacity, Shield Rating, Weapons Systems)
5. Store comparison state in Pinia
6. **Optional (if time)**: Highlight best values or add "Add to Cart" buttons

### Files to Create/Modify
- Create: `client/src/stores/comparison.ts` (new Pinia store)
- Create: `client/src/components/product/ComparisonModal.vue` (new component)
- Modify: `client/src/components/product/ProductCard.vue` (add comparison checkbox)

### Hints for Claude Code
- **Use Planning Mode**: Ask Claude to create a step-by-step plan BEFORE coding
- This is a multi-file feature requiring coordination between store, UI, and modal
- Break it down: Store creation → ProductCard integration → Modal component
- Ask Claude to help design the data structure for comparison state
- Implement one step at a time, testing as you go

### Example Prompts

**Planning Phase (CRITICAL):**
```
"I need to build a spacecraft comparison feature. Please create a step-by-step implementation plan that breaks this down into:
1. Data structure and Pinia store design
2. ProductCard integration (checkbox and state management)
3. Comparison modal component structure
4. Floating compare button logic

For each step, specify which files to create/modify and what changes are needed."
```

**Step-by-Step Implementation:**
```
"Let's implement Step 1 from the plan: Create the Pinia comparison store at client/src/stores/comparison.ts. It should track selected spacecraft (max 3), have functions to add/remove spacecraft, and expose computed properties."
```

```
"Now Step 2: Add the comparison checkbox to ProductCard component, but only for spacecraft products. Use the comparison store and prevent selecting more than 3."
```

```
"Step 3: Create the ComparisonModal component that displays selected spacecraft side-by-side in a table format with all 8 specs."
```

```
"Final step: Add a floating 'Compare' button that appears when 1-3 spacecraft are selected and opens the modal."
```

### Success Criteria
- ✅ Comparison checkbox appears only on spacecraft products
- ✅ Can't select more than 3 spacecraft
- ✅ Floating compare button shows when items selected
- ✅ Modal displays spacecraft side-by-side
- ✅ All 8 specs are compared in table format
- ✅ Product images, names, and prices are displayed
- ⭐ **Bonus**: Best values highlighted or add-to-cart functionality

### What You'll Learn
- **Planning Mode**: Breaking down multi-component features into sequential steps
- **Multi-file Coordination**: Store → UI → Modal coordination
- **Iterative Development**: Testing each component before moving to the next
- **State Management**: Designing Pinia stores for complex interactions

---

## Task #5: Add Product Search with Planning Mode (15 minutes)

### Context
Users need a way to quickly find products without scrolling through the entire catalog. This task demonstrates how to use Claude's planning mode to break down a multi-step feature into manageable pieces before implementation. You'll add a search bar with autocomplete functionality.

### Requirements
1. Add a **search input field** in the Header component
2. Implement **debounced search** (wait 300ms after typing stops)
3. Create a **backend search endpoint** that searches products by name
4. Display **autocomplete suggestions** as user types
5. Navigate to product detail when suggestion is clicked
6. Show **"No results"** message when search returns empty

### Files to Create/Modify
- Modify: `client/src/components/layout/Header.vue` (add search UI)
- Modify: `client/src/stores/products.ts` (add search action and state)
- Modify: `client/src/api/products.api.ts` (add search API call)
- Modify: `server/src/controllers/products.controller.ts` (add search endpoint)
- Modify: `server/src/routes/products.routes.ts` (add search route)

### Hints for Claude Code
- **Use Planning Mode**: Ask Claude to break down the feature into steps BEFORE coding
- Start with backend, then frontend integration
- Use existing debounce patterns from the codebase
- The autocomplete dropdown should match the space theme styling
- Consider edge cases: empty search, no results, navigation

### Example Prompts

**Planning Phase (CRITICAL):**
```
"I want to add product search with autocomplete to the header. Please create a step-by-step implementation plan that breaks this down into:
1. Backend changes needed
2. API client changes
3. Store modifications
4. UI component updates
5. Styling considerations

For each step, specify which files to modify and what changes are needed."
```

**Step-by-Step Implementation:**
```
"Let's implement Step 1 from the plan: Add the backend search endpoint. It should search products by name (case-insensitive) and return matching products."
```

```
"Now Step 2: Add the search method to the products API client that calls this new endpoint."
```

```
"Step 3: Update the products store to include search state and a debounced search action."
```

```
"Final step: Add the search UI to the Header component with autocomplete dropdown. Use the existing glass-card styling for the dropdown."
```

**Testing:**
```
"Help me test edge cases: What happens with empty search? No results? How do we handle rapid typing?"
```

### Success Criteria
- ✅ Search input appears in header
- ✅ Search is debounced (doesn't fire on every keystroke)
- ✅ Autocomplete dropdown shows matching products
- ✅ Clicking a suggestion navigates to product detail
- ✅ "No results" message displays appropriately
- ✅ Search works case-insensitively
- ✅ Dropdown styling matches the space theme

### What You'll Learn
- **Planning Mode**: Breaking complex features into sequential steps
- **Multi-file Coordination**: Backend → API → Store → UI flow
- **Iterative Development**: Implementing one step at a time
- **Edge Case Handling**: Testing and refining with AI assistance

---

## AI Coding Best Practices

### 1. Use Planning Mode for Complex Features
**Technique Demonstrated in:** Tasks #4 (Spacecraft Comparison) & #5 (Product Search)
- Ask Claude to create a step-by-step plan BEFORE coding
- Break down multi-file features into sequential steps
- Implement one step at a time, verifying each works
- Example: "Create a step-by-step plan for building the comparison feature"

### 2. Document Project Context
**Technique Demonstrated in:** Task #1 (Project Context File)
- Create `claude.md` with project conventions
- Document architecture, patterns, and coding standards
- Include examples of existing patterns to follow
- Update context as patterns evolve
- Example: Document how stores are structured, naming conventions, styling approach

### 3. Leverage Memory and Context
**Technique Demonstrated in:** Tasks #2, #3, #4
- Reference work done in previous tasks
- Ask Claude to "use the same pattern we established earlier"
- Build on documented conventions from `claude.md`
- Maintain context across conversations
- Example: "Following the store pattern we used for comparison..."

### 4. Start with Exploration
- Ask Claude to show you the existing code first
- Understand the current architecture before making changes
- Request explanations of complex patterns
- Example: "Show me how the ProductCard component works"

### 5. Be Specific
- Provide clear requirements and constraints
- Specify exact file paths when needed
- Mention styling preferences and existing patterns
- Example: "Use the glass-card styling from the existing components"

### 6. Iterate Incrementally
- Break large tasks into smaller steps
- Test each change before moving forward
- Ask for refinements and improvements
- Example: "First add the backend endpoint, then we'll do the frontend"

### 7. Validate and Test
- Ask Claude to explain potential issues
- Request edge case handling
- Verify TypeScript types and error handling
- Example: "What edge cases should we handle for empty search results?"

---

## Claude Code Techniques Demonstrated

This workshop covers four key Claude Code techniques through hands-on practice:

### Planning Mode
**Tasks #4 & #5: Spacecraft Comparison & Product Search**
- Breaking complex features into step-by-step plans
- Sequencing implementation across multiple files
- Coordinating store, UI, and modal components (Task #4)
- Coordinating backend, API, store, and UI changes (Task #5)
- Thinking before coding for better results

**Key Takeaway:** Ask Claude to plan first, then execute each step systematically.

### Project Documentation
**Task #1: Project Context File (claude.md)**
- Creating AI-friendly project documentation
- Documenting architecture, patterns, and conventions
- Helping Claude generate more consistent code
- Building a knowledge base for the team
- **How**: Just ask Claude to create the file - no special commands needed!

**Key Takeaway:** Good documentation improves AI suggestions throughout the project lifecycle.

### Memory & Context
**Tasks #2, #3, #4, and #5: Building on Previous Work**
- Referencing patterns established in earlier tasks
- Asking Claude to "follow the same approach we used before"
- Maintaining consistency across feature development
- Building iteratively on documented conventions

**Key Takeaway:** Claude can remember and reference earlier decisions, making development more coherent.

### Code Exploration
**All Tasks: Understanding Before Building**
- Analyzing existing code before modifications
- Understanding architecture and patterns
- Finding the right files to modify
- Learning how components interact

**Key Takeaway:** Always explore and understand the codebase before implementing changes.

---

## Common Claude Code Commands

```bash
# Ask Claude to find files
"Find all components related to products"

# Request code explanations
"Explain how the WebSocket connection works in this app"

# Ask for implementation
"Implement [feature] following the existing patterns in this codebase"

# Request refactoring
"Refactor this component to use TypeScript"

# Debug issues
"This component isn't updating when inventory changes. Why?"

# Get suggestions
"What's the best way to implement filtering in this table?"
```

---

## Troubleshooting

### WebSocket Not Connecting
- Check that the server is running on port 3000
- Verify WebSocket connection in browser DevTools (Network tab)
- Look for WebSocket errors in console

### TypeScript Errors
- Ask Claude to check type definitions in `client/src/types/index.ts`
- Verify imports are correct
- Check for missing properties in types

### Styling Issues
- Refer to `client/src/assets/styles/main.css` for available classes
- Use existing badge, button, and card classes
- Follow the space theme color palette

### State Not Updating
- Check if Pinia store actions are being called
- Verify reactivity with Vue DevTools
- Ensure data is being saved/loaded from localStorage

---

## Resources

- **Application Code:** All source code is in this repository
- **Vue 3 Docs:** https://vuejs.org
- **Pinia Docs:** https://pinia.vuejs.org
- **TypeScript:** https://www.typescriptlang.org
- **Tailwind CSS:** https://tailwindcss.com

---

## After the Workshop

Feel free to extend the application with additional features:
- Product wishlist
- Advanced search with autocomplete
- User reviews with images
- Order tracking map
- Recommendation engine
- Multi-currency support

---
