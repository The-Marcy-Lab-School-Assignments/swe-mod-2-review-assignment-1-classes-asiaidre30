# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. `Composition`- A car has engine, but an engine is not a type of car.
2. `Inheritance` - A dog is a type of animal.
3. `Composition` - A classroom contains multiple students.
4. `Inheritance` - A rectangle is a type of shape.
5. `Composition` - A computer contains a CPU.
6. `Inheritance` - A manager is a type of employee.

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

`polymorphism` means that different classes can use the **_same method name_** but behaves in different ways.

In this `assignment` `Song`, `Podcast`, and `AudioBook` all extend the `MediaItem` base class. Even though they all share the method name (`play()`), each one does something:

- A **Song** plays music
- A **Podcast** plays an episode.
- An **Audiobook** plays a book narration

This is useful because we can treat all of them as `MediaItems` objects and still get the correct behavior when `play()` is calling. It makes the code easier to reuse, organize and extends without changing the existing logic.

---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) An **instance property** belongs to a specific object created from a class. Each instance can have its own value, and you access it using the value itself.

A **static property** belongs to the class itself, and not to any individual instance.It is shared across all instances and is accessed using the class name.

b) You would use a **static property** or **method** when the data or behavior applies to the class as a whole. not to one specific object.

For example, a `mediaItem` class might use a static properrty to keep track of the total number of media items created, or a static method to display general information about media items. This makes sense because that information does not belong to any single instance.
