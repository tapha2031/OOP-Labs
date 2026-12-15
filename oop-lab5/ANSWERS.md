# Lab 5 — UML, Part 1: Class Diagrams

**Student:** Mouhamadou Moustapha Diagne  
**Course:** Object-Oriented Programming — DAUST Fall 2026

---

## Step 1

```mermaid
classDiagram
    class Restaurant {
        -name: string
        -address: string
        +getName() string
    }
```

---

## Step 4

### Prediction 1

| Line | Will it be underlined in red? Which symbol in the diagrams of Steps 1 and 3 tells you? | The error message |
|---|---|---|
| (a) `const water = new MenuItem("Water", 300);` | Yes — the `<<abstract>>` stereotype on `MenuItem` in Step 3 tells us `MenuItem` cannot be instantiated directly. | `Cannot create an instance of an abstract class. ts(2511)` |
| (b) `console.log(thieb.category());` | Yes — the `#` visibility symbol on `#category() string` in Step 3 tells us it is `protected` and inaccessible outside the hierarchy. | `Property 'category' is protected and only accessible within class 'MenuItem' and its subclasses. ts(2445)` |
| (c) `console.log(awa.name);` | Yes — the `-` visibility symbol on `-name: string` in Step 1 tells us `name` is `private` to `Customer`. | `Property 'name' is private and only accessible within class 'Customer'. ts(2341)` |

---

## Step 5

### Question 1

- **(a) Can a customer exist without ever having placed an order?**  
  **Yes** — shown by the multiplicity `0..*` at the `Order` end of the `places` association.
- **(b) Can one order belong to two customers?**  
  **No** — shown by the multiplicity `1` at the `Customer` end of the `places` association.
- **(c) Can Bissap appear in many order lines?**  
  **Yes** — shown by the multiplicity `0..*` at the `OrderLine` end of the `refers to` association.
- **(d) Can one order line refer to two menu items?**  
  **No** — shown by the multiplicity `1` at the `MenuItem` end of the `refers to` association.

---

## Step 6

### Question 2
**Why not let an order simply keep a list of `MenuItem`s, with no `OrderLine` class? Give one problem with that design.**

A `MenuItem` itself does not belong to a single order, so storing `quantity` on `MenuItem` would corrupt quantities across different customers' orders—and simply repeating the same `MenuItem` reference multiple times in an array cannot cleanly represent or update line-item quantities and subtotals.

---

## Step 7

### Question 3
**The `Order`–`OrderLine` line has a filled diamond, but the `OrderLine`–`MenuItem` line from Step 6 has none. In one sentence about who owns what, explain why.**

An `Order` exclusively creates and owns its `OrderLine` parts (they do not exist outside that order), whereas an `OrderLine` merely references a shared `MenuItem` from the menu without owning it.

---

## Step 8

### Question 4

- **(a) The diagram links one customer to `0..*` orders, yet `Customer` has no `orders` field. Is your code wrong? Explain.**  
  No, the code is not wrong: an undirected association line (`Customer "1" -- "0..*" Order`) models a conceptual relationship between classes, and in implementation it only needs to be navigated in the direction the application requires (`Order` holds a reference to `Customer`).
- **(b) The diagram says an order contains `1..*` lines, yet `new Order(awa)` starts with none. Is the code wrong, the diagram wrong, or neither? Suggest one change, to the code or to the diagram, that makes them agree.**  
  Neither is inherently "wrong" (the diagram expresses the business rule for a valid submitted order, whereas the constructor creates a draft order before lines are added); to make them agree strictly, either change the diagram's multiplicity at the `OrderLine` end to `0..*`, or require an initial `(item, quantity)` argument in `new Order(customer, firstItem, quantity)` so an order is never constructed empty.

---

## Part B diagram

```mermaid
classDiagram
    direction TB
    class Trackable {
        <<interface>>
        +location() string
    }
    class Courier {
        -name: string
        -position: string
        +getName() string
        +moveTo(place: string) void
        +location() string
    }
    class DeliveryBike {
        -plate: string
        -gpsFix: string
        +location() string
    }
    class DeliveryZone {
        -name: string
        -couriers: Courier[]
        +getName() string
        +addCourier(courier: Courier) void
        +removeCourier(courier: Courier) boolean
        +firstAvailable() Courier | undefined
    }
    class Dispatcher {
        +assign(orderRef: string, zone: DeliveryZone) string | undefined
    }
    Trackable <|.. Courier
    Trackable <|.. DeliveryBike
    DeliveryZone "0..*" o-- "0..*" Courier
    Dispatcher ..> DeliveryZone
    Dispatcher ..> Courier
```

### Prediction 2 (Step 10)
**Write down the two new output lines, then run.**

```text
Moussa
undefined Moussa Médina
```

### Question 5 (Step 10)
**A teammate draws a filled diamond at `DeliveryZone` instead (composition). Which lines of the test show that this is wrong, and why?**

The lines `plateau.removeCourier(moussa);` followed by `medina.addCourier(moussa);` and `moussa.moveTo("Médina");` show composition is wrong because `moussa` survives being removed from `plateau` and is reassigned to another zone (`medina`), proving `Courier` has an independent lifecycle.

### Question 6 (Step 11)
**What would `Dispatcher` need to have to justify a solid line to `DeliveryZone` instead of a dashed one?**

`Dispatcher` would need to store a `DeliveryZone` (or `DeliveryZone[]`) as a **field** on the class rather than only receiving `zone` temporarily as a parameter of `assign()`.

### Question 7 (Step 12)

| Relationship | Line number in `dispatch.ts` | That line of code |
|---|---|---|
| `Courier` realizes `Trackable` | 5 | `class Courier implements Trackable {` |
| `DeliveryBike` realizes `Trackable` | 26 | `class DeliveryBike implements Trackable {` |
| `DeliveryZone` aggregates `Courier` | 42 | `private couriers: Courier[] = [];` |
| `Dispatcher` depends on `DeliveryZone` | 69 | `assign(orderRef: string, zone: DeliveryZone): string \| undefined {` |
| `Dispatcher` depends on `Courier` | 70 | `const courier = zone.firstAvailable();` |

---

## Part C — When the Diagram Stops Telling the Truth

### Prediction 3 (Step 13)
**Write down the two new output lines (two numbers each), then run.**

```text
6500 2500
26500 25000
```

### Checkpoint 13
Fatou's `copy` order holds a reference to the exact same `OrderLine` object instance as Awa's `order` (`order.getLines()[0]`), so mutating that shared `OrderLine` via `changeQuantity(10)` automatically changes the subtotal calculated in both orders.

### Question 8 (Step 14)
**Which part of that claim is now false? For each of the two new methods of `Order`, say how it helped break it.**

The claim that **each order line belongs to exactly one order, which owns it** is now false: `getLines()` hands internal `OrderLine` references **out** of `Order` to external callers, and `addExistingLine(line)` takes an existing `OrderLine` reference **in** so two orders share ownership of the same part.

### Question 9 (Step 16)
**Apply the three inheritance tests (is-a, substitution, stability) to "`Courier` is a subclass of `Customer`". Which test fails first, and why? What would you draw instead?**

The **is-a** test fails immediately because a courier delivering food is **not** a kind of customer ordering food (sharing `name` and `phone` attributes does not make one a subtype of the other, and substitution would also fail anywhere a `Customer` placing orders is expected). Instead, draw two separate classes (`Customer` and `Courier`) with no inheritance arrow between them (or extract a shared `Person` superclass if shared contact behavior is genuinely needed).

---

## Part D — Step 17

```mermaid
classDiagram
    direction LR
    class PromoCalculator {
        +apply(order: Order, code: string) number
    }
    class Order
    PromoCalculator ..> Order : uses

    class Menu
    class MenuSection
    Menu "1" *-- "1..*" MenuSection : contains

    class MenuItem
    MenuSection "0..*" o-- "0..*" MenuItem : lists

    class Restaurant
    class Courier
    Restaurant "0..*" -- "0..*" Courier : works with
```

### Question 10

| # | Relationship | Reason, in one sentence |
|---|---|---|
| 1 | Dependency (`..>`) | `PromoCalculator` receives `Order` only as a method parameter to compute a discount and does not store it as a field. |
| 2 | Composition (`*--`) | `Menu` creates and exclusively owns its `MenuSection`s, which cannot exist meaningfully outside their menu. |
| 3 | Aggregation (`o--`) | `MenuSection` groups `MenuItem`s, but the same `MenuItem` (like Bissap) can be shared across multiple sections and exists independently. |
| 4 | Association (`--`) | `Restaurant` and `Courier` maintain an ongoing peer-to-peer working relationship (`0..*` to `0..*`) where neither owns the other. |

---

## Part E — Model a Bus Cooperative

### Step 21 — First Draft

## Part E — first draft

```mermaid
classDiagram
    direction TB
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus {
    }
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computePrice(route: Route, stopsTravelled: number) number
    }

    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : driven by
    Trip "0..*" --> "1" Vehicle : uses
    Trip "0..*" --> "1" Route : follows
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "2..*" Stop : ordered stops
    FareCalculator ..> Route : computes from
```

---

### Step 22 — Final Diagram

## Part E — final

```mermaid
classDiagram
    direction TB
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computePrice(route: Route, stopsTravelled: number) number
    }

    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : driven by
    Trip "0..*" --> "1" Vehicle : uses
    Trip "0..*" --> "1" Route : follows
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "2..*" Stop : ordered stops
    FareCalculator ..> Route : computes from
```

### Question 11

| Classes | Relationship | Requirement sentence that justifies it |
|---|---|---|
| `Minibus`, `Vehicle` | Generalization | "Each vehicle is either a minibus … or a taxi. There is no such thing as a plain vehicle." |
| `Taxi`, `Vehicle` | Generalization | "Each vehicle is either a minibus … or a taxi. There is no such thing as a plain vehicle." |
| `Vehicle`, `Insurable` | Realization | "Vehicles and drivers must both be able to report `insuranceExpiry(): Date`. They are not the same kind of thing." |
| `Driver`, `Insurable` | Realization | "Vehicles and drivers must both be able to report `insuranceExpiry(): Date`. They are not the same kind of thing." |
| `Minibus`, `Route` | Association (`0..*` to `1`) | "Each vehicle is either a minibus (which serves one fixed route) …" |
| `Trip`, `Driver` | Association (`0..*` to `1`) | "A trip records a date, the driver, the vehicle and the route. A driver makes many trips …" |
| `Trip`, `Vehicle` | Association (`0..*` to `1`) | "A trip records a date, the driver, the vehicle and the route. … and so does a vehicle." |
| `Trip`, `Route` | Association (`0..*` to `1`) | "A trip records a date, the driver, the vehicle and the route." |
| `Trip`, `Ticket` | Composition (`1` to `0..*`) | "During a trip, tickets are sold. A ticket has a number and a price, belongs to exactly one trip, and means nothing without it." |
| `Route`, `Stop` | Aggregation (`0..*` to `2..*`) | "A route has a name and an ordered list of stops. The same stop, for example Colobane, is used by several routes." |
| `FareCalculator`, `Route` | Dependency (`..>`) | "A fare calculator computes a ticket price from a route and a number of stops travelled. It keeps nothing." |

- **(a) Which relationship was hardest to choose, and what made you decide?**  
  Choosing **aggregation** (`o--`) rather than composition (`*--`) between `Route` and `Stop` was the most important decision, because the requirement explicitly notes that *"The same stop, for example Colobane, is used by several routes"*, meaning a `Stop` is shared across multiple routes and is not exclusively owned by one route.
- **(b) Compare your first draft with your final diagram. Name two things you changed, and why. If you changed nothing, say what you checked.**  
  In reviewing the first draft against the requirements, I verified two subtle details: (1) `Trip` links to `Route` directly (even when a `Taxi` with no fixed route makes the trip, or when a `Minibus` runs a trip), and (2) `Ticket` multiplicity at the `Trip` end is `0..*` rather than `1..*` because a scheduled trip begins before any passenger buys the first ticket.
