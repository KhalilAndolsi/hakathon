# Authentication Setup

This project uses **Better Auth** for authentication with **Zod** for form validation.

## Features

✅ Sign-in with email/password
✅ Sign-up with name, email, password validation
✅ Form validation with Zod schemas
✅ Better Auth integration
✅ Comprehensive unit and integration tests
✅ Server-side rendering for pages with client-side form components

## File Structure

```
app/(auth)/
├── sign-in/
│   ├── page.tsx                  # Server-side page
│   └── _components/
│       ├── signInForm.tsx        # Client-side form component
│       └── signInForm.test.tsx   # Form tests
├── sign-up/
│   ├── page.tsx                  # Server-side page
│   └── _components/
│       ├── signUpForm.tsx        # Client-side form component
│       └── signUpForm.test.tsx   # Form tests
└── layout.tsx

lib/
├── auth.ts                       # Better Auth server config
├── auth-client.ts               # Better Auth client config
└── validations.ts               # Zod schemas & tests
```

## Validation Schemas

### Sign In
```typescript
{
  email: string (valid email)
  password: string (min 6 characters)
}
```

### Sign Up
```typescript
{
  name: string (min 2 characters)
  email: string (valid email)
  password: string (min 6 characters)
  confirmPassword: string (must match password)
}
```

## Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm test:watch

# Run specific test file
npm test -- signInForm.test.tsx
```

## Form Features

### Sign-In Form
- Email and password validation
- Remember me checkbox
- Error messages for invalid input
- Loading state during submission
- Forgot password link (not yet implemented)

### Sign-Up Form
- Full name validation
- Email validation with duplicate checking
- Password confirmation
- Terms & Conditions agreement required
- Error messages for validation failures
- Loading state during submission

## Better Auth Integration

The forms use `authClient` from `lib/auth-client.ts` for authentication:

```typescript
// Sign in
await authClient.signIn.email({
  email: "user@example.com",
  password: "password123",
});

// Sign up
await authClient.signUp.email({
  name: "John Doe",
  email: "user@example.com",
  password: "password123",
});
```

## Error Handling

All forms handle errors gracefully:
- Validation errors show field-specific messages
- Network errors display general error messages
- Form disables during submission
- Auto-clear errors on field change

## Next Steps

1. Configure database connection in `.env`
2. Run Prisma migrations
3. Customize redirect URLs after auth (currently redirects to `/`)
4. Add password reset functionality
5. Add email verification
6. Implement social auth providers
