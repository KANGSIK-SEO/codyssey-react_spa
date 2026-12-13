# Codyssey React SPA

A single-domain CRUD app based on React + React Router + Supabase.

## Routes (5 + 404)

| Path | Component |
|---|---|
| `/` | HomePage |
| `/items` | ItemListPage |
| `/items/new` | ItemFormPage (mode=create) |
| `/items/:id` | ItemDetailPage |
| `/items/:id/edit` | ItemFormPage (mode=edit) |
| `*` | NotFoundPage |

## Components (8+ reusable)

- `Layout` (navigation + Outlet)
- `ItemList` / `ItemCard` / `ItemForm`
- `Loading` / `EmptyState` / `ErrorState` (unified loading/empty/error states)
- Page components (separated from UI components)

## State Management

| State | Where |
|---|---|
| Form input (controlled) | useState inside `ItemForm` |
| List data + loading/error | `useItems` custom hook |
| Single-item data + loading/error | `useItemDetail` custom hook |
| Submitting | useState inside the page component |

All data fetch/update flows are separated into custom hooks in `hooks/useItems.js`.

## Form UX

- Required field (title) validation → inline error message display
- Button disabled while submitting + "Saving..." shown
- On success, navigate to the detail page
- On failure, show an error message and allow retry

## Setup

```bash
cp .env.example .env
# Fill in the Supabase URL / anon key in .env
```

`.env` is included in `.gitignore`. When deploying, register it directly in Vercel/Netlify Environment Variables.

## Run

```bash
npm install
npm run dev   # http://localhost:5173
```

## Supabase Setup

1. Create a project at https://supabase.com
2. Run `supabase_schema.sql` in the SQL Editor
3. Copy the URL and anon key from Project Settings → API → fill them into `.env`

## Deployment (Vercel)

```bash
npm run build
# In the Vercel dashboard, connect the GitHub repository + register Environment Variables
```

## 3 Explicit "Event → State → Render" Flows

1. **Loading the list**: component mounts → `useItems` useEffect → loading=true → fetch → success → ItemList renders
2. **Delete**: delete button clicked → `deleting=true` → API call → on success `nav("/items")` → list page reloads
3. **Form submit**: `submit` event → validation → submitting=true → API call → navigate on success / update submitError state on failure
