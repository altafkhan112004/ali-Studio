# Security Specification - Ali Studio

## Data Invariants
1. **User Identity**: A user profile document in `/users/{userId}` must only be manageable by the user with that exact UID.
2. **Booking Ownership**: Every booking in `/bookings/{bookingId}` must be linked to a valid `userId`. Users can only create, read, and list their own bookings.
3. **Immutability**: Once a booking is created, the `userId` and `createdAt` fields cannot be modified.
4. **Validation**: All inputs (strings, dates) must respect size limits to prevent resource exhaustion.

## The Dirty Dozen (Test Payloads)
The following operations must be rejected by Firestore Security Rules:

1. **Identity Theft**: Auth user `A` tries to read `users/B`.
2. **Profile Hijack**: Auth user `A` tries to update `users/B`.
3. **Spoofed Ownership**: Auth user `A` tries to create `bookings/XXX` with `userId: 'B'`.
4. **Data Scraping**: Auth user `A` tries to list all `bookings` without a `where` clause filtering by their own `userId`.
5. **Foreign Booking Access**: Auth user `A` tries to read `bookings/YYY` which belongs to user `B`.
6. **Shadow Update**: Auth user `A` tries to update their own booking but injects an unauthorized field `isVerified: true`.
7. **Status Manipulation**: Auth user `A` tries to change their booking status from `pending` to `confirmed`.
8. **Resource Exhaustion**: Auth user `A` tries to create a booking with a 1MB string as the `location`.
9. **ID Poisoning**: Auth user `A` tries to create a booking with a document ID that is 2KB long.
10. **Orphaned Writes**: Auth user `A` tries to create a booking referencing a `userId` that doesn't have a matching profile in `users/`.
11. **Timestamp Forgery**: Auth user `A` tries to set a `createdAt` date in the past instead of using `request.time`.
12. **Anonymous Breach**: An unauthenticated user tries to create a booking.

## Implementation Guide
- Use `isValidUser()` and `isValidBooking()` helpers for strict schema validation.
- Enforce `affectedKeys().hasOnly()` for updates.
- Use `request.auth.uid` for all identity checks.
