# Lab 2 — Encapsulation in Practice

**Student:** Mouhamadou Moustapha Diagne  
**Course:** Object-Oriented Programming — DAUST Fall 2026

---

### Prediction 1 (Part 1)
**For each attempt (`oop.capacity = -100`, `oop.enrolledStudents.push("Intruder")`, `oop.registrationOpen = true`): will it run, and will it succeed?**

All three lines will run without error and all three will succeed, mutating `oop`'s capacity to `-100`, inserting `"Intruder"` into `enrolledStudents`, and re-opening registration.

---

### Question 1 (Part 2)
**Copy the exact error message from the tooltip when hovering over `oop.capacity = -100;`.**

`Property 'capacity' is private and only accessible within class 'Course'. ts(2341)`

---

### Prediction 2 (Part 3)
**Before running `node course.ts` with the three red-underlined lines still present: will the program execute? Will the bypass attempts succeed?**

Yes, `node course.ts` will still execute the file and all three bypass attempts will succeed at runtime.

### Question 2
**The program runs, and the attempts succeed — even though the editor marks those exact lines as errors. Explain why, using two facts from Lecture 2: what does `node` do with type annotations, and at what moment is `private` enforced?**

1. Node.js executes TypeScript by simply **stripping type annotations and access modifiers (`private`)** without running the TypeScript type checker.
2. TypeScript's `private` keyword is enforced **only at compile time** by the TypeScript compiler/editor—it generates no runtime protection in the emitted JavaScript.

---

### Question 3 (Part 4)
**Lecture 2 argued that a class full of getters and setters is procedural code in OOP syntax — yet `getEnrollmentCount()` is acceptable. Why is it acceptable, while a `getEnrolledStudents()` returning the array would quietly re-enable bypass attempt 2?**

`getEnrollmentCount()` returns a primitive `number` (copied by value), so the caller can inspect the count without gaining any way to alter the internal array. In contrast, `getEnrolledStudents()` would return a **reference** to the internal `enrolledStudents` array, letting outside code call `.push("Intruder")` or `.length = 0` directly and bypass every rule in `enroll()`.

---

### Question 4 (Part 5)
**Which invariants can this caller silently break today? Why will the situation worsen as rules are added (prerequisites, registration holds, deadlines)?**

Today, exposing `getStudents()` allows the caller to mutate the array directly (`course.getStudents().push(student)`), bypassing capacity limits, duplicate checks, and closed-registration checks if any `if` condition is forgotten or miswritten. As new rules (prerequisites, holds, deadlines) are added, every single caller across the codebase would have to be updated to check all of them—leading directly back to shotgun changes and inconsistent enforcement.

---

### Part 6 — Design Questions (`Book`)

1. **The invariant.** A book cannot be borrowed while it is already borrowed, and a book that is not currently borrowed cannot be returned.
2. **The responsibility.** The `Book` instance itself decides whether it can be borrowed or returned.
3. **The state.** A `Book` owns `private title: string` and `private borrowed: boolean = false`—both fields must be `private` so external code cannot flip `borrowed` directly.
4. **The behaviour.** `borrow(): boolean` sets `this.borrowed = true` and returns `true` only if `!this.borrowed` (otherwise returns `false`); `giveBack(): boolean` sets `this.borrowed = false` and returns `true` only if `this.borrowed` is `true` (returning `false` if the book is not borrowed).
5. **The window.** Read-only queries returning primitives: `getTitle(): string` and `isBorrowed(): boolean`.

### Prediction 3
**Before running: what does this print?**

```text
true
false
true
false
```

### Question 5
**Attempt one bypass on your own class — for example, setting its borrowed status directly from outside. Confirm the editor rejects it, and copy the error message.**

Attempting `book.borrowed = true;` produces the TypeScript compiler error:  
`Property 'borrowed' is private and only accessible within class 'Book'. ts(2341)`
