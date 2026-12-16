# Backend AI-Agent Prompt — Add Active Role Support

Context
- Frontend sets `localStorage.activeRole` and will send an `X-Active-Role` header (or `active_role` query param) when a user switches dashboards.
- Users may have multiple roles (e.g., `chief_editor` + `author`). When a user is acting as `author` we must ensure the API returns only that user's manuscripts.
- Backend is Laravel-based; you have permission to modify it.

Goal
- Implement authoritative, server-side "active role" support so endpoints return role-scoped data and enforce access control. Primary target: `GET /manuscripts` (index). The middleware/controller must validate the header and ensure the user actually holds the requested role.

High-level tasks
1. Add middleware `EnsureActiveRole` to:
   - Read `X-Active-Role` header or `active_role` query param.
   - Normalize the role string.
   - Verify the authenticated user has that role (`$user->hasRole($role)` or equivalent).
   - If invalid, return 403; otherwise attach `$request->attributes->set('active_role', $role)`.
2. Register the middleware in `app/Http/Kernel.php` (API group).
3. Update `ManuscriptController@index` to read the active role and apply role-scoped filters:
   - If `active_role === 'author'`, filter manuscripts by `author_id = $request->user()->id`.
   - For super-admin/chief_editor, preserve existing behavior.
4. Add PHPUnit Feature tests that cover:
   - A user with roles `['chief_editor','author']` gets all manuscripts when `X-Active-Role: chief_editor`.
   - The same user gets only their manuscripts when `X-Active-Role: author`.
   - Invalid role in header returns 403.
5. (Optional) Extend other endpoints that must behave differently per active role (e.g., `/reviews`, `/users`).

Recommended code snippets

Middleware: `app/Http/Middleware/EnsureActiveRole.php`

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EnsureActiveRole
{
    public function handle(Request $request, Closure $next)
    {
        $role = $request->header('X-Active-Role') ?? $request->query('active_role');

        if (!$role) {
            return $next($request);
        }

        $role = Str::snake(Str::lower($role));
        $user = $request->user();

        if (!$user || !method_exists($user, 'hasRole')) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        if (!$user->hasRole($role)) {
            return response()->json(['message' => 'Invalid active role'], 403);
        }

        $request->attributes->set('active_role', $role);

        return $next($request);
    }
}
```

Register middleware (`app/Http/Kernel.php`) — add to `api` middleware group:

```php
protected $middlewareGroups = [
    'api' => [
        // ... existing
        \App\Http\Middleware\EnsureActiveRole::class,
    ],
];
```

Controller change (excerpt) — `ManuscriptController@index`

```php
public function index(Request $request)
{
    $query = Manuscript::query();

    $activeRole = $request->attributes->get('active_role');

    if ($activeRole === 'author') {
        $query->where('author_id', $request->user()->id);
    }

    // apply other filters: status, q, pagination

    return ManuscriptResource::collection($query->paginate(20));
}
```

Tests (high-level)
- Test: user with `chief_editor` + `author` roles
  - Request with `X-Active-Role: chief_editor` → receive all manuscripts (as before).
  - Request with `X-Active-Role: author` → receive only manuscripts where `author_id === $user->id`.
- Test: user sends a role they don't have → 403 response.

Curl examples

Author view (expected: only user's manuscripts):

```bash
curl -H "Authorization: Bearer <token>" -H "X-Active-Role: author" "https://api.example.com/manuscripts"
```

Invalid role (expected: 403):

```bash
curl -H "Authorization: Bearer <token>" -H "X-Active-Role: non_existent_role" "https://api.example.com/manuscripts"
```

Acceptance criteria
- `X-Active-Role: author` while authenticated as a multi-role user returns only that user’s manuscripts.
- `X-Active-Role` with a role the user does not have returns HTTP 403.
- Behavior is unchanged when header absent.
- Pagination, search, and status filters still function correctly.

Security notes
- Validate that the `active_role` claim is actually assigned to the authenticated user (server-side). Do not trust client-only checks.
- Use middleware to centralize validation to prevent gaps.
- Log/monitor suspicious header claims.

Rollout suggestions
- Implement for `manuscripts` (index + show) first with tests.
- Gradually extend to other endpoints (`reviews`, `users`, `issues`) that differ by role.
- Inform frontend team of header name and normalization rules.

Next options I can generate for you
- A set of patch files (diffs) to drop into a Laravel repo (middleware, Kernel, controller changes, PHPUnit tests).
- A Postman collection to test the new behavior.

If you want the patches, say "generate patches" and I will produce prepared diffs for the middleware, kernel, controller, and tests.
