# Lab 3 — Inheritance in Practice

**Student:** Mouhamadou Moustapha Diagne  
**Course:** Object-Oriented Programming — DAUST Fall 2026

---

### Question 1 (Part 1.1)
**How many places did you edit? How many would it be if DAUST also had exchange students and doctoral students, each in their own copied class?**

I had to edit **2** places (`Student.addCredits` and `GraduateStudent.addCredits`). If DAUST also had exchange and doctoral students in separate copied classes, I would have to edit **4** places (and $N$ places for $N$ copied classes).

---

### Prediction 1 (Part 2)
**The class lost its own `addCredits()` and `describe()`. What will the first three output lines be now?**

```text
true true true
Awa (S-001): 18 credits
Fatou (G-001): 15 credits
```

---

### Question 2 (Part 2.1)
**Hover over the red underline when `this.advisor = advisor;` is placed before `super(name, id);`. Copy the error message.**

`'super' must be called before accessing 'this' in the constructor of a derived class. ts(17009)`

### Prediction 2
**Run the file anyway with `node students.ts`. Will it run, as it did with `private` violations in Lab 2?**

No—unlike `private`, JavaScript itself enforces `super()` before `this` in derived constructors, so `node` will crash with a `ReferenceError` at runtime.

### Question 3
**This time the program stops with a `ReferenceError`. Unlike `private`, this rule is enforced by JavaScript itself. Why must the base part of the object exist before `this` is used?**

In JavaScript's class model, the base class constructor allocates and initializes the underlying `this` object instance; until `super()` executes, `this` is uninitialized in the temporal dead zone and does not exist yet to attach subclass properties onto.

---

### Question 4 (Part 2.2)
**Read the error on `this.name`. A `GraduateStudent` object contains a `name`. Why can it not use it?**

`Property 'name' is private and only accessible within class 'Student'. ts(2341)` — `private` encapsulation holds across inheritance hierarchies so a superclass can protect its internal representation and invariants from subclasses as well as external callers.

---

### Question 5 (Part 3.2)
**Copy the error message when `override describe()` is renamed to `override describ()`. What does the compiler suggest?**

`This member cannot have an 'override' modifier because it is not declared in the base class 'Student'. Did you mean 'describe'? ts(4113)` — the compiler suggests `'describe'`.

### Prediction 3
**After removing `override` while keeping the typo `describ()`, what does `fatou.describe()` print?**

It calls `Student.prototype.describe()` and prints `Fatou (G-001): 15 credits` without her advisor.

### Question 6
**Without `override`, the typo silently created a new, unused method. In one sentence: what does the `override` keyword protect you from?**

The `override` keyword guarantees at compile time that the method actually matches and overrides a method declared in a superclass, catching typos or base-class signature changes immediately.

---

### Prediction 4 (Part 3.3)
**What do the first and last output lines show now?**

First line: `true true false`  
Last line: `false false`

### Question 7
**`addCredits()` is written only in `Student`. When `fatou.addCredits(6)` runs, which version of `getCreditLimit()` is called, and why?**

`GraduateStudent`'s `getCreditLimit()` (which returns `12`) is called because dynamic dispatch resolves `this.getCreditLimit()` on the runtime object (`fatou`, an instance of `GraduateStudent`), not on the class where `addCredits()` was defined.

### Question 8
**How many places now contain the whole-number rule? Compare with Question 1.**

Only **1** place (`Student.addCredits`), down from 2 (or $N$ across copied classes) in Question 1.

---

### Prediction 5 (Part 3.4)
**The array is declared as `Student[]`. Will Fatou's line include her advisor?**

Yes, `fatou.describe()` still calls `GraduateStudent.prototype.describe()` via polymorphism and prints `Fatou (G-001): 9 credits, advisor: Dr. Diop`.

---

### Prediction 6 (Part 4)
**Will `oop.add("Awa")`, `oop.add("Intruder")`, `oop.clear()` show red underlines? What will the two counts be?**

There will be **no** red underlines, and the two counts printed will be `5` and `0`.

### Question 9
**The course had capacity 3 and no duplicates. Which rules did these four lines break, and why did the compiler not object?**

They broke the **no-duplicates rule** (adding `"Awa"` twice), the **capacity rule** (increasing enrollment to `5` > `3`), and **roster integrity** (wiping all students via `clear()`). The compiler did not object because `Course extends StudentList` publicly inherited all of `StudentList`'s public methods (`add`, `clear`) as part of `Course`'s own public interface.

---

### Question 10 (Part 4.1)
**Copy the error message for `oop.add("Awa")` after switching to composition.**

`Property 'add' does not exist on type 'Course'. ts(2339)`

### Prediction 7
**Run the file with those lines still present. Will `node` run them, as it ran `private` violations in Lab 2?**

`node` will start executing the file, print the first two `console.log` lines, and then crash at runtime with `TypeError: oop.add is not a function` when it reaches `oop.add("Awa")`.

### Question 11
**The program stops with `TypeError: oop.add is not a function`. A `private` field still exists in the running object; `add()` does not exist on a `Course` at all. Explain why composition protects the course even at runtime.**

With composition, `StudentList` is stored in a separate object (`this.students`) rather than placed on `Course`'s prototype chain, so `add()` and `clear()` literally do not exist as methods on `Course` instances at runtime.

---

### Prediction 8 (Part 5.1)
**What do the two lines print (`oop.enroll("Late Student")` and `seminar.enroll("Late Student")`)?**

```text
false
true
```

### Question 12
**`endRegistrationPeriod` is correct for `Course`. Which class is at fault: the function, or `AlwaysOpenCourse`? State the rule that was broken in one sentence.**

`AlwaysOpenCourse` is at fault because it violates the **Liskov Substitution Principle (behavioral subtyping)**: a subclass must honor the behavioral promises/postconditions of its superclass (`closeRegistration()` must close registration) so it can be substituted anywhere the parent type is expected.

---

### Question 13 (Part 5.2)
**Why does `LabCourse.enroll()` call `super.enroll()` instead of adding the student to the list itself? Give two reasons.**

1. `enrolledStudents`, `capacity`, and `registrationOpen` are `private` in `Course`, so `LabCourse` cannot push to `enrolledStudents` directly.
2. Calling `super.enroll(student)` reuses all of `Course`'s existing rules (registration open check, duplicate check, and capacity check) without duplicating them.

### Question 14
**`LabCourse` refuses students that `Course` would accept. Why is that not a broken promise, while `AlwaysOpenCourse` is? (Hint: what did `enroll()` already promise its callers?)**

`Course.enroll()` returns a `boolean` and already promises callers that enrollment may be refused (returning `false`) when course conditions are not met, so adding a safety-training check stays within the existing contract; whereas `Course.closeRegistration(): void` promises that the course becomes closed afterward, which `AlwaysOpenCourse` directly breaks.

---

### Part 6 — Decide

| Design | Is-a? | Substitutable? | Stable? | Verdict |
|---|---|---|---|---|
| `GraduateStudent extends Student` | Yes | Yes | Yes | **Use inheritance** |
| `Course extends StudentList` | No (has-a) | No (exposes `add`/`clear`) | Yes | **Reject — use composition** |
| `AlwaysOpenCourse extends Course` | Yes | No (breaks `closeRegistration`) | Yes | **Reject — violates LSP** |
| `LabCourse extends Course` | Yes | Yes | Yes | **Use inheritance** |

### Question 15
**Mamadou is a student who becomes a teaching assistant for one year. Would `TeachingAssistant extends Student` pass all three tests? Which one fails, and what would you use instead?**

No—it fails the **stability** test because being a teaching assistant is a temporary role (for one year) rather than a permanent identity of the person object; instead, use **composition / role objects** (e.g., a `Person` or `Student` has an optional `TeachingAssistantAssignment` role).
