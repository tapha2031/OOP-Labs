# Lab 1 — From Shared State to a First Class

**Student:** Mouhamadou Moustapha Diagne  
**Course:** Object-Oriented Programming — DAUST Fall 2026

---

### Question 1
**Would you create a class for this program? One sentence why or why not.**

No, because the program manages only one small list with two functions and has no invariants or multiple course instances that could fall out of sync.

---

### Prediction 1 (Section 2.1)
**What happens when you run this — an error before execution, an error during execution, wrong output, or silent success?**

An error during execution (`TypeError: Cannot read properties of undefined (reading 'length')`), because `enrolledStudents[2]` is `undefined`.

### Question 2
**What actually happened, and on which line? Did anything warn you before the program ran?**

The program crashed at runtime with `TypeError: Cannot read properties of undefined (reading 'length')` on the `if (enrolledStudents[courseIndex].length >= capacities[courseIndex])` line inside `enroll()`, and nothing warned me before the program ran.

---

### Prediction 2 (Section 2.2)
**After `capacities[0] = -100;`, what does `enroll(0, "Ibrahima")` do? Will there be any error?**

`enroll(0, "Ibrahima")` silently returns without adding Ibrahima because `enrolledStudents[0].length >= -100` is immediately true, and no error or warning is thrown.

### Question 3
**Registration for this course is now completely broken, yet there is no error and no crash. Suppose this line were buried in a 100,000-line codebase maintained by ten developers. In two sentences: how would you locate it?**

Because `capacities` is a global mutable array accessible from anywhere, I would have to search the entire codebase for every write reference to `capacities` and inspect each call site or trace execution with a debugger/watchpoint. Even with version control (`git log -S capacities`), every developer and module that touches the array is a suspect because no single boundary guards mutations to it.

---

### Question 4
**`importEnrollment` and `transferStudent` can both overfill a course. Which invariant from the lecture do they violate?**

They violate the **capacity invariant**: the number of enrolled students in a course must never exceed that course's capacity (`enrolledStudents[courseIndex].length <= capacities[courseIndex]`).

---

### Section 3.1 — Table

| Function | Edited? | Are you certain it needed (or did not need) the check? |
|---|---|---|
| `addCourse` | Yes | Certain — it must initialize `registrationOpen.push(true)` so the parallel arrays stay aligned. |
| `enroll` | Yes | Certain — normal student registration must be blocked when `registrationOpen[courseIndex]` is `false`. |
| `importEnrollment` | Yes | Uncertain without a policy — external batch imports might bypass open/closed status or might be required to respect it; I added the check to enforce the rule consistently. |
| `transferStudent` | Yes | Uncertain without a policy — the requirement did not specify whether transfers *into* a closed course are allowed, so I had to guess and block transfers into closed courses. |
| `withdraw` | No | Reasonably certain — withdrawing removes a student rather than registering one, though an admin policy might freeze all roster changes after closing. |
| `printCourse` | No | Certain — it only reads and displays state without modifying enrollment. |

### Question 5
**Total number of functions you edited for this one sentence of requirements:** `4` (`addCourse`, `enroll`, `importEnrollment`, `transferStudent`, plus adding `closeRegistration`).

### Question 6
**For `transferStudent`, is a transfer *into* a closed course allowed? You had to make a policy decision the requirement did not state. Where is that decision recorded for the next developer?**

I disallowed transfers into a closed course (`if (!registrationOpen[toCourse]) return;`), and that decision is recorded only implicitly inside the `if` statement of `transferStudent` (unless a developer manually leaves a comment), with no single authoritative place guaranteeing all registration paths obey the same rule.

---

### Prediction 3 (Part 4, Step 2)
**Can enrolling into `oop` ever change `databases`? Why or why not?**

No, because `new Course()` creates two separate instances in memory, each with its own independent `enrolledStudents` array (`this.enrolledStudents`).

### Question 7
**Total number of methods you edited this time:** `1` (`enroll`, plus adding the `registrationOpen` field and `closeRegistration()` method).  
**Compare with Question 5. Same requirement, same rules — explain the difference in one sentence.**

In the class version, the data (`registrationOpen`) and all enrollment rules live together inside `Course`, eliminating the scattered functions and parallel arrays that forced a shotgun change in the procedural version.

---

### Question 8
**The line `oop.capacity = -100;` executed without complaint, and the rules in `enroll` are now meaningless — the object is responsible for its state, yet outside code can still bypass its behaviour. What is missing from the class?**

**Encapsulation** (access control / marking the fields `private`) is missing so outside code cannot directly mutate the object's internal state.
