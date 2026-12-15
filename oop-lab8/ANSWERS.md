# Lab 8 — UML, Part 4: Use-Case Diagrams

**Student:** Mouhamadou Moustapha Diagne  
**Course:** Object-Oriented Programming — DAUST Fall 2026

---

## Step 1

> Students should be able to **rent a bike** and **return** it at any station. They pay from a balance in the app, which they **top up** with mobile money through our payment provider.
>
> Our technician needs to **mark a bike as repaired** once it is fixed.
>
> Staff members can do everything a student rider can, and they can also **book a cargo bike**.

---

## Step 2

| Candidate | Kept as | Why |
|---|---|---|
| Rider | Actor | A role outside the system. |
| Technician | Actor | A role outside the system. |
| Payment provider | Actor | An **outside system**, not a person, but still an actor. |
| The bike database | Not kept | **Part** of the system, so not an actor. |
| Rent a bike | Use case | Verb + object, and the rider gets a result. |
| Return a bike | Use case | Result: the ride ends. |
| Top up balance | Use case | Result: more money in the balance. |
| Mark bike as repaired | Use case | Result: the bike can be rented again. |
| Scan the QR code | Not kept | A **step** of *Rent a bike*, not a goal. |

---

## Step 3

```mermaid
usecase-beta
direction LR
actor RD("Rider")
actor TE("Technician")
systemBoundary SYS("Campus Bike Share")
  RENT("Rent a bike")
  RET("Return a bike")
  TOP("Top up balance")
  FIX("Mark bike as repaired")
end
actor PG("Payment Provider")
RD -- RENT
RD -- RET
RD -- TOP
TE -- FIX
TOP -- PG
```
![Step 3](step3.png)

---

## Step 4

```mermaid
usecase-beta
direction LR
actor ST("Staff Member")
actor RD("Rider")
actor TE("Technician")
systemBoundary SYS("Campus Bike Share")
  RENT("Rent a bike")
  RET("Return a bike")
  TOP("Top up balance")
  CARGO("Book a cargo bike")
  FIX("Mark bike as repaired")
end
actor PG("Payment Provider")
ST --|> RD
RD -- RENT
RD -- RET
RD -- TOP
ST -- CARGO
TE -- FIX
TOP -- PG
```
![Step 4](step4.png)

---

## Step 5

**Rent a bike** — Actor: Rider

1. The rider chooses a bike at a station.
2. The system checks that the balance covers one ride (200 FCFA).
3. The system unlocks the bike and starts the ride.

**If something goes differently:**

- **2a.** The balance is too low: the system asks the rider to top up. End.

---

## Step 6

### 1. Diagram

```mermaid
usecase-beta
direction LR
actor ST("Staff Member")
actor RD("Rider")
actor TE("Technician")
systemBoundary SYS("Campus Bike Share")
  RENT("Rent a bike")
  RET("Return a bike")
  TOP("Top up balance")
  RES("Reserve a bike")
  CARGO("Book a cargo bike")
  FIX("Mark bike as repaired")
end
actor PG("Payment Provider")
actor SMS("SMS Gateway")
ST --|> RD
RD -- RENT
RD -- RET
RD -- TOP
RD -- RES
ST -- CARGO
TE -- FIX
TOP -- PG
RES -- SMS
```
![Step 6](step6.png)

### 2. Use-Case Description

**Reserve a bike** — Actor: Rider

1. The rider selects an available bike at a station to reserve.
2. The system locks the bike for 10 minutes and starts a countdown timer.
3. The rider arrives at the station within 10 minutes and unlocks the reserved bike.

**If something goes differently:**

- **2a.** No bikes are available at the selected station: the system informs the rider and suggests nearby stations. End.
- **3a.** The 10-minute reservation expires before the rider unlocks the bike: the system releases the reservation and sends an expiration SMS through the SMS Gateway. End.

### 3. Question

*Send SMS* is a step because it is an internal sub-action triggered inside *Reserve a bike* when the timer expires rather than an independent user goal (*verb + object*) that a rider initiates on its own.
