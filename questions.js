// CS 211 Midterm Trainer - question bank
// Built from: GMU CS211 Fall2026 Canvas syllabus, Weeks 1-7 lecture topics,
// CS211_MidtermExam_StudyGuide.pdf and SampleCS211MidtermExam.pdf.
// `official: true` marks a question taken directly (or near-verbatim) from the
// professor's own Sample Midterm Exam document.

const QUESTIONS = [

// ======================= JAVA BASICS =======================
{
  category: "Java Basics",
  question: "What does the Java compiler translate your source code into?",
  options: [
    "Native machine code for your exact CPU",
    "Bytecode that runs on the Java Virtual Machine (JVM)",
    "Python bytecode",
    "An executable .exe only"
  ],
  answer: 1,
  explanation: "javac compiles .java source into platform-independent bytecode (.class files). The JVM (or an interpreter) then translates that bytecode into real machine instructions for your specific CPU."
},
{
  category: "Java Basics",
  question: "Which best distinguishes 'syntax' from 'semantics'?",
  options: [
    "Syntax is the meaning of code; semantics is how it's written",
    "Syntax is how you write something in the language; semantics is what it means",
    "They are the same thing",
    "Syntax only applies to comments"
  ],
  answer: 1,
  explanation: "Syntax = the rules for how code must be written. Semantics = the actual meaning/behavior of that code."
},
{
  category: "Java Basics",
  question: "int x = 10; double y = x / 3; double z = (double) x / 3; What is y and what is z?",
  options: [
    "y = 3.3333..., z = 3.3333...",
    "y = 3.0, z = 3.3333...",
    "y = 3.0, z = 3.0",
    "y = 3.3333..., z = 3.0"
  ],
  answer: 1,
  explanation: "x/3 is int/int integer division first (= 3), THEN widened to double (3.0) when assigned to y. (double)x/3 explicitly casts x to double before the division, so it's a true decimal division: 3.3333... This is a classic implicit-vs-explicit casting trap."
},
{
  category: "Java Basics",
  question: "Which of these is a PRIMITIVE type in Java?",
  options: ["String", "int", "Scanner", "int[]"],
  answer: 1,
  explanation: "The 8 primitives are boolean, char, byte, short, int, long, float, double. String, arrays, and classes like Scanner are all reference types."
},
{
  category: "Java Basics",
  question: "Which statement about Strings is TRUE?",
  options: [
    "Strings should always be compared with ==",
    "Strings are mutable - you can change their characters in place",
    "Strings are immutable, and you should compare them with .equals()",
    "You cannot concatenate a String with an int"
  ],
  answer: 2,
  explanation: "String objects can never be changed once created; any 'modification' creates a new String object. == compares references (identity), not content, so use .equals() for content comparison."
},
{
  category: "Java Basics",
  question: "What kind of error is this: the program compiles and runs, but a method meant to find the maximum of an array always returns the minimum instead (because '>' was swapped for '<')?",
  options: ["Compile-time error", "Run-time error", "Semantic error", "Syntax error"],
  answer: 2,
  explanation: "The code is syntactically valid and doesn't crash (no run-time exception) - it simply doesn't do what the programmer intended. That's a semantic error."
},
{
  category: "Java Basics",
  question: "Which of the following would cause a RUN-TIME error (not a compile-time error)?",
  options: [
    "Forgetting a semicolon at the end of a statement",
    "Misspelling a variable name",
    "int[] a = new int[3]; System.out.println(a[5]);",
    "Declaring a variable with the same name twice in the same scope"
  ],
  answer: 2,
  explanation: "Accessing index 5 of a length-3 array compiles fine, but throws ArrayIndexOutOfBoundsException while running - a run-time error. The others are all compile-time errors."
},
{
  category: "Java Basics",
  question: "A variable declared with the `final` keyword...",
  options: [
    "Can be reassigned any number of times",
    "Must never be given an initial value",
    "Cannot be reassigned after it is first given a value (acts as a constant)",
    "Is automatically static"
  ],
  answer: 2,
  explanation: "final marks a 'variable' as a constant - once assigned, its value can never change. Convention: name constants in ALL_CAPS, e.g. MAX_HEIGHT."
},
{
  category: "Java Basics",
  question: "What does `x += 1 * foo(a, b);` have in common with `x+=1*foo(a,b);`?",
  options: [
    "Nothing - they do different things",
    "They are exactly the same statement; whitespace between tokens doesn't change meaning in Java",
    "The second one is a syntax error",
    "The first one runs faster"
  ],
  answer: 1,
  explanation: "Java (unlike Python) doesn't give whitespace semantic meaning outside of separating tokens and string literals - extra spaces are purely stylistic."
},

// ======================= CONTROL FLOW =======================
{
  category: "Control Flow",
  official: true,
  question: "For what values of x does the default case execute? (x is declared as an int.)",
  code: "switch (x) {\n  case 2:\n    ...\n    break;\n  case 3:\n    ...\n    break;\n  case 4:\n    ...\n    break;\n  default:\n    ... // When does this execute?\n}",
  options: [
    "Only for value 5",
    "Only for all values greater than 4",
    "Only for values that are not 2, 3, or 4",
    "For any value"
  ],
  answer: 2,
  explanation: "The default case is a catch-all: it runs whenever x doesn't match ANY of the listed case values (not just 5, and not just values > 4)."
},
{
  category: "Control Flow",
  official: true,
  question: "How many times will the loop body execute if the Scanner input stream (read one int at a time) is: 105 107 99 103 ?",
  code: "x = scnr.nextInt();\nwhile (x > 100) {\n  // Do something\n  x = scnr.nextInt();\n}",
  options: ["1", "2", "3", "4"],
  answer: 1,
  explanation: "x=105 (>100, loop runs, reads next: 107). x=107 (>100, loop runs again, reads next: 99). x=99 (not >100, loop stops). The body executed 2 times."
},
{
  category: "Control Flow",
  question: "Which loop is GUARANTEED to execute its body at least once?",
  options: ["for loop", "while loop", "do-while loop", "for-each loop"],
  answer: 2,
  explanation: "A do-while loop checks its guard AFTER running the body once, so the body always runs at least one time. A while/for loop can run zero times if the guard is false immediately."
},
{
  category: "Control Flow",
  question: "Which is true about Java's switch statement without any break statements?",
  options: [
    "Only the first matching case runs, then switch exits automatically",
    "Execution 'falls through' into the following cases until a break (or the end) is hit",
    "It is a syntax error to omit break",
    "default always runs first"
  ],
  answer: 1,
  explanation: "Without break, once a case matches, execution falls through and keeps running the code in subsequent cases too, regardless of their labels, until a break or the end of the switch."
},
{
  category: "Control Flow",
  question: "Java has no 'elif' keyword like Python. How do we get the same effect?",
  options: [
    "Java cannot do multi-branch conditionals",
    "Chained if-else statements using braces: if (...) { } else if (...) { } else { }",
    "Nested switch statements only",
    "The ternary operator is required"
  ],
  answer: 1,
  explanation: "Since Java uses braces rather than meaningful indentation, chaining else-if blocks gives the same multi-branch behavior Python gets from elif."
},
{
  category: "Control Flow",
  question: "What is the value of result?\nint x = 7;\nString result = (x % 2 == 0) ? \"even\" : \"odd\";",
  options: ["\"even\"", "\"odd\"", "true", "Compile error"],
  answer: 1,
  explanation: "The ternary ?: operator is an EXPRESSION that evaluates condition ? valueIfTrue : valueIfFalse. 7 % 2 == 0 is false, so result is \"odd\"."
},
{
  category: "Control Flow",
  question: "A for-each loop like `for (int n : numbers) { ... }` requires that `numbers` be:",
  options: [
    "A primitive int",
    "An Iterator-compatible structure (arrays qualify)",
    "Sorted ascending",
    "A String"
  ],
  answer: 1,
  explanation: "for-each works over anything Iterable (or an array, which Java treats as Iterator-compatible for this purpose). It lets you access each element without manually managing an index."
},

// ======================= ARRAYS =======================
{
  category: "Arrays",
  official: true,
  question: "What is the content of array `ages` after calling shift(ages)?",
  code: "public static void shift(int[] nums) {\n  int i;\n  for (i = 0; i < nums.length - 1; ++i) {\n    nums[i] = nums[i+1];\n  }\n}\n\npublic static void main(String[] args) {\n  int[] ages = {16, 19, 24, 17};\n  shift(ages);\n}",
  options: [
    "{16, 19, 24, 17}",
    "{19, 24, 17, 17}",
    "{19, 24, 17, 16}",
    "{16, 16, 19, 24}"
  ],
  answer: 1,
  explanation: "Each element is overwritten with the NEXT element's value, shifting everything left by one. The last slot (index 3) is never assigned a new value here, so it keeps its old value (17): {19, 24, 17, 17}. Because arrays are reference types, main's `ages` sees this mutation."
},
{
  category: "Arrays",
  question: "Which array declaration/instantiation is INVALID Java?",
  options: [
    "int[] xs = {1, 2, 3};",
    "int[] xs = new int[]{1, 2, 3};",
    "int[] xs = new int[3]; xs = {1, 2, 3};",
    "int[] xs = new int[3];"
  ],
  answer: 2,
  explanation: "The bare {1,2,3} array-literal shorthand is ONLY allowed at the moment of declaration. Once `xs` already exists, you must write `xs = new int[]{1, 2, 3};`."
},
{
  category: "Arrays",
  question: "What are the default values in `boolean[] flags = new boolean[5];`?",
  options: [
    "Random true/false values",
    "All null",
    "All false",
    "All 0"
  ],
  answer: 2,
  explanation: "new T[n] fills every slot with that type's default value: 0 for numeric types, false for boolean, null for any reference type."
},
{
  category: "Arrays",
  question: "Does Java support Python-style slicing, like `xs[1:3]`?",
  options: ["Yes, identical syntax", "No - you must use a loop or Arrays.copyOfRange", "Only for String arrays", "Only in 2D arrays"],
  answer: 1,
  explanation: "Java arrays don't support slice syntax directly; you access single elements with xs[index], or use a library method like Arrays.copyOfRange() to get a sub-array."
},
{
  category: "Arrays",
  question: "How do you declare a 2D array of doubles in Java?",
  options: ["double[2][] grid;", "double[][] grid;", "double<> grid;", "double grid[,];"],
  answer: 1,
  explanation: "Extra pairs of [] after the base type add dimensions: double[][] is 2D, double[][][] is 3D, and so on."
},

// ======================= CLASSES & OBJECTS =======================
{
  category: "Classes & Objects",
  official: true,
  question: "Select the DEFAULT constructor signature for a Student class.",
  options: [
    "public Student( )",
    "public void Student( )",
    "private void Student( )",
    "private Student( )"
  ],
  answer: 0,
  explanation: "A constructor never has a return type (not even void) and its name must exactly match the class name. The no-argument 'default' constructor is normally public so other code can create Student objects."
},
{
  category: "Classes & Objects",
  question: "What values do a class's instance variables receive if you DON'T write any constructor at all?",
  options: [
    "A compile error always occurs",
    "Java provides an implicit default constructor that sets fields to their default values (0/false/null)",
    "They remain uninitialized and crash on first use",
    "They are all set to -1"
  ],
  answer: 1,
  explanation: "If you write no constructors, Java automatically supplies a no-arg default constructor that gives every field its type's default value."
},
{
  category: "Classes & Objects",
  question: "A Coordinate class is defined with `private int x; private int y;`. If you create two Coordinate objects, how many copies of x exist?",
  options: ["1 total, shared by all Coordinates", "2 - one per object, since x is an instance variable", "0 until a method is called", "It depends on whether x is final"],
  answer: 1,
  explanation: "Instance (non-static) variables are per-object: every Coordinate object gets its own independent copy of x and y."
},
{
  category: "Classes & Objects",
  question: "Which best defines the relationship between a class and an object?",
  options: [
    "A class is a value; an object is a type",
    "A class is a blueprint/type; an object is an instance (a value) of that type",
    "They are interchangeable terms",
    "An object can exist without any class"
  ],
  answer: 1,
  explanation: "A class defines the fields and methods every instance will have. An object is one concrete value created from (an instance of) that class."
},
{
  category: "Classes & Objects",
  question: "Inside a constructor, why might you write `this.brand = brand;` instead of just `brand = brand;`?",
  options: [
    "There is no difference, ever",
    "`this.brand` disambiguates the instance field from a same-named parameter in scope",
    "`this` makes the field static",
    "It is required syntax for all assignments"
  ],
  answer: 1,
  explanation: "When a parameter shadows a field (same name), `this.brand` explicitly refers to the object's field, while plain `brand` refers to the local parameter."
},

// ======================= METHODS =======================
{
  category: "Methods",
  question: "What are the parts of a method signature?",
  options: [
    "Just the method name",
    "Modifiers, return type, name, and parameter list",
    "Only the parameter list",
    "The method body"
  ],
  answer: 1,
  explanation: "E.g. `public static void main(String[] args)` - public/static are modifiers, void is the return type, main is the name, and (String[] args) is the parameter list."
},
{
  category: "Methods",
  question: "What must be true for two methods in the same class to successfully OVERLOAD each other?",
  options: [
    "They must have different return types only",
    "They must have the same name but differ in number and/or types of parameters",
    "They must both be static",
    "Overloading is not allowed in Java"
  ],
  answer: 1,
  explanation: "Overload resolution is based on the parameter list only (types/number/order) - return type alone can't distinguish overloads. Constructors can be overloaded too."
},
{
  category: "Methods",
  question: "A method is declared `public void processData() { ... }` with no return statement that produces a value. What must every `return` inside it look like?",
  options: [
    "`return someValue;`",
    "Plain `return;` with no value, or simply fall off the end of the method",
    "`return null;` only",
    "Methods must always return something"
  ],
  answer: 1,
  explanation: "void means 'no return value'. A return used purely for early exit must have no expression; it's also valid to just let control flow reach the closing brace."
},
{
  category: "Methods",
  question: "What is passed when you call a method with a primitive argument, like `doThing(x)` where x is an int?",
  options: [
    "A reference to x",
    "A COPY of x's value - changes inside the method never affect the caller's x",
    "The actual variable x itself",
    "Nothing - primitives can't be passed as arguments"
  ],
  answer: 1,
  explanation: "Java is always pass-by-value. For primitives, that means the method receives a brand-new copy of the value; reassigning the parameter inside the method has zero effect on the caller's variable."
},

// ======================= REFERENCES & MEMORY =======================
{
  category: "References & Memory",
  question: "Two reference variables, `a` and `b`, both point to the same Dog object (b = a). If a method does `b.setName(\"Rex\")`, what happens to a.getName()?",
  options: [
    "a is unaffected - only b's object changed",
    "a.getName() now also returns \"Rex\", because a and b are aliases of the SAME object",
    "This throws a runtime exception",
    "a becomes null"
  ],
  answer: 1,
  explanation: "a and b are aliases: two different reference variables holding the address of the exact same object. Mutating the object through one alias is visible through every alias."
},
{
  category: "References & Memory",
  question: "A method parameter `Dog d` receives a reference argument. If the method does `d = new Dog(\"New\");` (reassigning the local parameter), what happens to the caller's original reference variable?",
  options: [
    "The caller's variable now also points to the new Dog",
    "The caller's original reference is unaffected - only the local copy of the reference was reassigned",
    "A compile-time error occurs",
    "The old Dog object is deleted immediately"
  ],
  answer: 1,
  explanation: "Even for reference types, Java passes a COPY of the reference value. Reassigning that local copy to point elsewhere doesn't change what the caller's own variable points to - but mutating the shared object's fields *would* be visible to the caller."
},
{
  category: "References & Memory",
  question: "Where do Java objects created with `new` actually live in memory?",
  options: ["On the stack, with local variables", "In the heap", "In the source code file", "Inside the JVM's bytecode"],
  answer: 1,
  explanation: "Local variables (including reference variables) live on the call stack, but the objects they point to live in the heap, where they persist as long as something references them."
},

// ======================= PACKAGES, SCOPE & VISIBILITY =======================
{
  category: "Packages, Scope & Visibility",
  question: "What is the main purpose of Java packages?",
  options: [
    "To make code run faster",
    "To group related classes for organization/distribution and avoid naming clashes",
    "To replace the need for classes",
    "To enforce that every class must be public"
  ],
  answer: 1,
  explanation: "Packages mirror a folder structure, let you reuse code across projects, organize large codebases, and prevent two unrelated classes from colliding if they happen to share a name."
},
{
  category: "Packages, Scope & Visibility",
  question: "A field declared `private int balance;` inside class BankAccount can be directly accessed by:",
  options: [
    "Any class in the same package",
    "Any subclass, anywhere",
    "Only code written inside the BankAccount class itself",
    "Any code that imports BankAccount"
  ],
  answer: 2,
  explanation: "private is the most restrictive visibility: only members of that exact class can see/use it directly. Outside code must go through public accessor/mutator methods."
},
{
  category: "Packages, Scope & Visibility",
  question: "Why do we usually write getBalance()/setBalance() ('accessors/mutators') for a private field instead of making the field public?",
  options: [
    "Because private fields are slower",
    "To support encapsulation - we control/validate how outside code reads or changes our internal state",
    "Java requires a getter/setter for every field",
    "There's no real reason, it's just a style choice with no benefit"
  ],
  answer: 1,
  explanation: "Encapsulation keeps implementation details private while exposing a controlled public 'interface'. A setter can validate input (e.g., reject a negative balance) in a way a public field never could."
},
{
  category: "Packages, Scope & Visibility",
  question: "A variable declared inside a method body (a 'local variable') can be used:",
  options: [
    "Anywhere in the whole program",
    "By any method in the same class",
    "Only within that method (its scope)",
    "Only by static methods"
  ],
  answer: 2,
  explanation: "Local data's scope is limited to the method (or block) where it's declared. Class-level fields, by contrast, are visible to every method in that class."
},
{
  category: "Packages, Scope & Visibility",
  question: "What does Javadoc do?",
  options: [
    "Compiles Java source into bytecode",
    "Generates HTML API documentation from source code and /** ... */ comments with @tags",
    "Runs unit tests automatically",
    "Minifies Java source files"
  ],
  answer: 1,
  explanation: "javadoc scrapes your classes (fields, methods, inheritance, interfaces) plus specially-formatted /** */ comments (using @param, @return, @author, etc.) to build browsable HTML documentation."
},

// ======================= COMPOSITION =======================
{
  category: "Composition",
  question: "Composition is best described as a ______ relationship, while inheritance is an ______ relationship.",
  options: [
    "'is-a' ... 'has-a'",
    "'has-a' ... 'is-a'",
    "'has-a' ... 'has-a'",
    "'is-a' ... 'is-a'"
  ],
  answer: 1,
  explanation: "Composition: a Car HAS-A Engine (contains a reference to one). Inheritance: a Car IS-A Vehicle (extends it)."
},
{
  category: "Composition",
  question: "class Car { private Engine engine; Car() { this.engine = new Engine(); } void start() { engine.start(); } } is an example of:",
  options: [
    "Inheritance and overriding",
    "Composition with delegation",
    "An interface implementation",
    "Static method usage"
  ],
  answer: 1,
  explanation: "Car doesn't extend Engine - it HAS a private Engine member, and start() delegates the actual work to engine.start(). That's composition + delegation."
},
{
  category: "Composition",
  question: "Which is a benefit of composition over deep inheritance chains?",
  options: [
    "Composition automatically inherits ALL of the other class's public and private members",
    "You can swap out the composed object at runtime for more flexible behavior, and avoid fragile base-class problems",
    "Composition requires no constructor logic at all",
    "Composed objects must always be public"
  ],
  answer: 1,
  explanation: "Because you only use/delegate to the specific methods you choose, you get more runtime flexibility (swap in a different component) without being locked into one rigid inheritance chain."
},

// ======================= INHERITANCE =======================
{
  category: "Inheritance",
  official: true,
  question: "Which method below counts as an OVERRIDE of a Vehicle method?",
  code: "public class Vehicle {\n  public void setID(int pID) { ... }\n  public String getName(){ ... }\n}\n\npublic class Plane extends Vehicle {\n  public Plane(){ ... }\n  public void setID(int pID1, int pID2){ ... }   // (A)\n  public void getName(String name){ ... }        // (B)\n  public String getName(){ ... }                  // (C)\n}",
  options: [
    "(A) setID(int pID1, int pID2)",
    "(B) getName(String name)",
    "(C) getName()",
    "The constructor Plane()"
  ],
  answer: 2,
  explanation: "An override must match the parent's signature EXACTLY (name, parameter types/count/order, return type). (C) getName() with zero params matches Vehicle's getName() exactly - that's an override. (A) and (B) have different parameter lists than any Vehicle method, so they are OVERLOADS (new methods), not overrides."
},
{
  category: "Inheritance",
  question: "What keyword lets a child class call its parent's constructor, and where must that call appear?",
  options: [
    "this(args); - can appear anywhere in the constructor",
    "super(args); - must be the first statement in the child's constructor",
    "parent(args); - must be the last statement",
    "extends(args); - anywhere"
  ],
  answer: 1,
  explanation: "super(args) invokes a parent constructor and MUST be the first statement. If you omit it, Java silently inserts a no-arg super() for you - which fails to compile if the parent has no zero-arg constructor."
},
{
  category: "Inheritance",
  question: "class Labrador extends Dog { ... } and you write: `Dog d = new Labrador(); d.makeNoise();` where Labrador overrides makeNoise(). Which version runs?",
  options: [
    "Dog's version, because d is declared as type Dog",
    "Labrador's version, because that's the object's ACTUAL run-time type",
    "Neither - this throws an exception",
    "It alternates randomly"
  ],
  answer: 1,
  explanation: "Overridden methods are resolved by the object's actual constructed type, not by the type of the variable/reference you're viewing it through. Since d really IS a Labrador, Labrador's makeNoise() always runs - even through a Dog-typed reference, and even with a cast like ((Dog)d).makeNoise()."
},
{
  category: "Inheritance",
  question: "How many classes can a single Java class directly extend?",
  options: ["As many as you want", "Exactly one (single inheritance); Object is the implicit parent if none is specified", "Exactly two", "Zero, always"],
  answer: 1,
  explanation: "Java only allows single inheritance for classes. If you don't write `extends`, your class's parent is automatically Object. Multiple-inheritance-like behavior must come from implementing multiple interfaces instead."
},
{
  category: "Inheritance",
  question: "Which visibility level can be seen by a SUBCLASS that lives in a DIFFERENT package than its parent?",
  options: ["private", "default (package-private)", "protected", "None of the above"],
  answer: 2,
  explanation: "protected is visible within the same package AND to subclasses outside the package. private is never visible outside its own class; default (no modifier) is only visible within the same package, even to subclasses."
},
{
  category: "Inheritance",
  question: "Difference between overloading and overriding?",
  options: [
    "They mean the same thing",
    "Overloading needs inheritance; overriding doesn't",
    "Overloading = same name/different parameters, no inheritance required. Overriding = inherited method re-implemented with the IDENTICAL signature.",
    "Overriding can only be done on static methods"
  ],
  answer: 2,
  explanation: "Overloading lets multiple same-named methods coexist peacefully based on differing parameter lists (works even with zero inheritance). Overriding specifically replaces an inherited method's behavior and requires matching the signature exactly."
},

// ======================= ABSTRACT CLASSES =======================
{
  category: "Abstract Classes",
  question: "What does it mean for a class to be 'abstract'?",
  options: [
    "It cannot have any fields",
    "It cannot be instantiated directly - you can't create `new Shape()` if Shape is abstract",
    "It automatically becomes final",
    "All of its methods must be private"
  ],
  answer: 1,
  explanation: "`public abstract class Shape { ... }` means you can never write `new Shape()`. You CAN still create objects of a concrete subclass that implements all its abstract methods."
},
{
  category: "Abstract Classes",
  question: "An abstract method is written as:",
  options: [
    "public abstract void draw() { }",
    "public abstract void draw();   // no body, just a semicolon",
    "public final void draw();",
    "private void draw() { return; }"
  ],
  answer: 1,
  explanation: "Abstract methods declare a signature with NO body - just a semicolon. Subclasses are responsible for providing the implementation."
},
{
  category: "Abstract Classes",
  question: "For a subclass of an abstract class to be CONCRETE (instantiable), it must:",
  options: [
    "Override at least one abstract method",
    "Implement every abstract method it inherited, or else it must also be declared abstract",
    "Declare no new fields",
    "Be declared final"
  ],
  answer: 1,
  explanation: "If even one inherited abstract method is left unimplemented, the subclass must itself be marked abstract (passing the obligation further down the hierarchy)."
},

// ======================= INTERFACES =======================
{
  category: "Interfaces",
  question: "Which of these can an interface contain?",
  options: [
    "Instance fields with values",
    "A group of abstract method signatures that implementing classes must provide",
    "Constructors",
    "Only static methods"
  ],
  answer: 1,
  explanation: "An interface defines a contract of abstract methods (no fields, no constructors in the classic sense) - any class that implements it must provide real bodies for all of them."
},
{
  category: "Interfaces",
  question: "`public class Car implements Sellable { ... }` but Car does NOT implement every method declared in Sellable. What happens?",
  options: [
    "It compiles fine and the missing methods just do nothing",
    "Either Car provides all the missing methods, or Car itself must be declared abstract - otherwise it's a compile error",
    "Java automatically generates the missing methods",
    "Sellable is removed from Car at runtime"
  ],
  answer: 1,
  explanation: "A class only 'fulfills the contract' of an interface if it implements every single method. Leaving one out forces Car to be abstract (so a further subclass can finish the job) or it fails to compile."
},
{
  category: "Interfaces",
  question: "Which standard Java interface provides just the compareTo(Object o) method, useful for sorting?",
  options: ["Iterator", "Serializable", "Comparable", "Runnable"],
  answer: 2,
  explanation: "Comparable<T> defines compareTo(T o), letting objects define a natural ordering so they can be sorted (e.g. with Collections.sort or Arrays.sort)."
},
{
  category: "Interfaces",
  question: "Can an interface extend another interface?",
  options: ["No, never", "Yes - interfaces can extend other interfaces", "Only if both have zero methods", "Only abstract classes can do that"],
  answer: 1,
  explanation: "Interfaces can extend (even multiple) other interfaces, building up richer sets of required methods."
},

// ======================= STATIC (bonus - noted as NOT on this semester's exam) =======================
{
  category: "Static (Bonus)",
  question: "What does the `static` keyword actually mean for a field?",
  options: [
    "The value can never change (that's what static means)",
    "There is exactly ONE shared copy of that field for the whole class, regardless of how many objects exist",
    "The field is automatically private",
    "The field must be final"
  ],
  answer: 1,
  explanation: "static means 'one definition total' (a class variable), NOT 'unchanging' - that's what `final` is for. Access it as ClassName.fieldName (or just fieldName from inside the class)."
},
{
  category: "Static (Bonus)",
  question: "Why can a static method NOT directly use an instance (non-static) variable?",
  options: [
    "It's just a style rule, not a real restriction",
    "A static method can be called without ever creating an object, so there's no specific object's instance variable to refer to",
    "Static methods run before the JVM starts",
    "Instance variables are always private"
  ],
  answer: 1,
  explanation: "Static methods are callable as ClassName.method() with no object at all. Since instance variables only exist per-object, a static method has no 'this' object to pull them from."
},
{
  category: "Static (Bonus)",
  question: "Why is `main` always declared `public static void main(String[] args)`?",
  options: [
    "Because the JVM hasn't created any object of your class yet when it starts the program, so main must be callable without one",
    "Because main must always return void by law",
    "It's arbitrary and could be changed",
    "Because args must be static"
  ],
  answer: 0,
  explanation: "The JVM needs to invoke main before any object of your class exists, so main (and any 'helper' methods it calls directly) must be static."
},

// ======================= ENUMS (bonus - noted as NOT on this semester's exam) =======================
{
  category: "Enums (Bonus)",
  question: "`enum TrafficLight { RED, AMBER, GREEN }` - what kind of type is TrafficLight?",
  options: [
    "A primitive type",
    "A finite, named set of values grouped into a brand-new type",
    "Just three separate int constants with no real type",
    "A kind of array"
  ],
  answer: 1,
  explanation: "An enum defines a new reference type consisting of exactly the listed set of values - nothing else can ever be a TrafficLight."
},
{
  category: "Enums (Bonus)",
  question: "Given `enum Price { SMALL(10), MEDIUM(15), LARGE(20); private int amount; Price(int amount){ this.amount = amount; } public int getAmount(){ return amount; } }` what must be true of the Price constructor's visibility?",
  options: [
    "It must be public",
    "It must be private or package-default - enum constructors can never be called from outside the enum's fixed value list",
    "It must be protected",
    "Enums cannot have constructors"
  ],
  answer: 1,
  explanation: "Enum constructors are implicitly restricted so no code outside the enum can create extra values - only the fixed list declared at the top (SMALL(10), MEDIUM(15), LARGE(20)) ever gets constructed."
},
{
  category: "Enums (Bonus)",
  question: "How do you loop over every value of an enum named Grade?",
  options: [
    "for (Grade g = 0; g < Grade.length; g++)",
    "for (Grade g : Grade.values()) { ... }",
    "Grade.forEach(g -> ...)   only",
    "You cannot iterate over an enum"
  ],
  answer: 1,
  explanation: "Every enum automatically gets a static values() method returning an array of all its constants, perfect for a for-each loop."
},

// =============== POST-MIDTERM: EXCEPTIONS THROUGH LAMBDA EXPRESSIONS (WEEKS 8-15) ===============

// ======================= EXCEPTIONS AND ERROR HANDLING (WEEK 8) =======================
{
  category: "Exceptions and Error Handling",
  question: "What is the output of the code below?",
  code: "try {\n    int[] arr = {1, 2, 3};\n    System.out.println(arr[5]);\n} catch (NullPointerException e) {\n    System.out.println(\"NPE\");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"AIOOBE\");\n}",
  options: [
    "NPE",
    "AIOOBE",
    "Compile error: catch blocks in the wrong order",
    "5",
    "Nothing is printed"
  ],
  answer: 1,
  explanation: "arr[5] throws ArrayIndexOutOfBoundsException, which matches the second catch block; NullPointerException and ArrayIndexOutOfBoundsException are unrelated sibling types, so order here is fine."
},
{
  category: "Exceptions and Error Handling",
  question: "Which best describes a *checked* exception in Java?",
  options: [
    "A RuntimeException subclass, checked automatically by the JVM.",
    "An exception the compiler forces you to either catch or declare with `throws`.",
    "An exception that can only occur inside a try block.",
    "Any exception whose name ends in \"Exception\".",
    "An exception the compiler checks for, but then ignores."
  ],
  answer: 1,
  explanation: "Checked exceptions (like IOException) are enforced at compile time - you must handle or declare them."
},
{
  category: "Exceptions and Error Handling",
  question: "What is printed, and in what order, when `test()` is called as `System.out.println(test());`?",
  code: "public static int test() {\n    try {\n        return 1;\n    } finally {\n        System.out.println(\"finally ran\");\n    }\n}",
  options: [
    "Nothing is printed; it returns 1.",
    "\"finally ran\" is printed, then 1 is printed.",
    "1 is printed, then \"finally ran\" is printed.",
    "Compile error: cannot have finally after return.",
    "\"finally ran\" is printed, and the method never actually returns."
  ],
  answer: 1,
  explanation: "`finally` always runs before the method truly returns its value - even though `return 1;` already executed - so the message prints first, then `println` prints the returned 1."
},
{
  category: "Exceptions and Error Handling",
  question: "Which exception type must a method either catch or declare with `throws` in its signature?",
  options: [
    "RuntimeException and its subclasses.",
    "Error and its subclasses.",
    "Checked exceptions (e.g. IOException).",
    "NullPointerException specifically.",
    "None - Java never requires this."
  ],
  answer: 2,
  explanation: "Only checked exceptions are enforced by the compiler this way; unchecked (RuntimeException) and Error are not."
},
{
  category: "Exceptions and Error Handling",
  question: "To actually signal this error from a `withdraw` method, which line would you add inside it?",
  code: "public class InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String message) {\n        super(message);\n    }\n}",
  options: [
    "catch (InsufficientFundsException e) { }",
    "throw new InsufficientFundsException(\"Not enough funds\");",
    "throws InsufficientFundsException;",
    "new InsufficientFundsException();",
    "InsufficientFundsException();"
  ],
  answer: 1,
  explanation: "`throw` (not `throws`) actually raises the exception, and you must construct an instance of it with `new`."
},
{
  category: "Exceptions and Error Handling",
  question: "A method that can raise a checked exception but does not catch it must include which clause in its signature?",
  options: [
    "catches IOException",
    "throw IOException",
    "throws IOException",
    "@throws IOException",
    "exception IOException"
  ],
  answer: 2,
  explanation: "`throws IOException` in the method signature tells callers this method might propagate that checked exception."
},
{
  category: "Exceptions and Error Handling",
  question: "What is wrong with the code below?",
  code: "try {\n    ...\n} catch (Exception e) {\n    System.out.println(\"general\");\n} catch (ArithmeticException e) {\n    System.out.println(\"arithmetic\");\n}",
  options: [
    "Nothing; it compiles and runs fine.",
    "Compile error: the ArithmeticException catch is unreachable, since Exception already catches everything.",
    "Runtime error: both catch blocks always run.",
    "Compile error: Exception cannot be caught.",
    "It will always print \"arithmetic\" first."
  ],
  answer: 1,
  explanation: "catch blocks are checked top-to-bottom; once the broader `Exception` is listed first, the more specific `ArithmeticException` below it can never be reached - a compile error."
},
{
  category: "Exceptions and Error Handling",
  question: "What is the output of the code below?",
  code: "try {\n    System.out.println(\"A\");\n    throw new RuntimeException(\"boom\");\n} catch (RuntimeException e) {\n    System.out.println(\"B: \" + e.getMessage());\n} finally {\n    System.out.println(\"C\");\n}",
  options: [
    "A",
    "A B: boom",
    "A, then \"B: boom\", then C (one per line)",
    "A, then C (finally skips because an exception was thrown)",
    "Nothing - an uncaught exception crashes before any printing"
  ],
  answer: 2,
  explanation: "The try block prints A, then throws; the catch block handles it and prints B: boom; finally *always* runs afterward and prints C."
},

// ======================= GENERICS (WEEK 9) =======================
{
  category: "Generics",
  question: "Which generic class declaration is syntactically correct for a simple container holding one item of any type?",
  options: [
    "public class Box<T> { private T item; }",
    "public class Box<type> { private type item; }",
    "public class Box(T) { private T item; }",
    "public class Box<T extends> { private T item; }",
    "public class Box { private <T> item; }"
  ],
  answer: 0,
  explanation: "A type parameter is declared in angle brackets right after the class name: `class Box<T>`."
},
{
  category: "Generics",
  question: "Given `Box<String> b = new Box<>();`, what is the compile-time type of `b.getItem()` if `getItem()` returns `T`?",
  options: [
    "Object",
    "String",
    "T",
    "Box",
    "Compile error"
  ],
  answer: 1,
  explanation: "For this specific instance, T is bound to String, so the compiler treats getItem()'s return type as String."
},
{
  category: "Generics",
  question: "Which declaration restricts `T` to only types that implement `Comparable<T>` (so you can call `compareTo`)?",
  options: [
    "<T implements Comparable<T>>",
    "<T extends Comparable<T>>",
    "<T: Comparable<T>>",
    "<Comparable<T> T>",
    "<T super Comparable<T>>"
  ],
  answer: 1,
  explanation: "Java always uses the keyword `extends` to bound a type parameter, even when bounding to an interface."
},
{
  category: "Generics",
  question: "Where does a generic method declare its own type parameter?",
  code: "public static <T> void printArray(T[] arr) {\n    for (T item : arr) {\n        System.out.println(item);\n    }\n}",
  options: [
    "After the method name, in parentheses.",
    "Right before the return type, in angle brackets.",
    "It can't - only classes can be generic.",
    "In the throws clause.",
    "As the first parameter."
  ],
  answer: 1,
  explanation: "A generic method's own `<T>` appears immediately before its return type: `static <T> void printArray(...)`."
},
{
  category: "Generics",
  question: "What happens if you try to write `new T[10]` inside a generic class `Box<T>`?",
  options: [
    "It works exactly like `new Object[10]`.",
    "Compile error - you cannot instantiate a generic array type directly.",
    "It creates an array of Integers by default.",
    "It only works if T extends Number.",
    "It throws a runtime ClassCastException."
  ],
  answer: 1,
  explanation: "Due to type erasure, the JVM doesn't know what T is at runtime, so `new T[...]` is disallowed by the compiler."
},
{
  category: "Generics",
  question: "Which parameter type accepts a List of ANY type (List<String>, List<Integer>, etc.) when you only need to read from it?",
  options: [
    "List<T>",
    "List<Object>",
    "List<?>",
    "List<Any>",
    "List<*>"
  ],
  answer: 2,
  explanation: "The wildcard `List<?>` means \"a list of some unknown type\" and can accept a list of any element type."
},
{
  category: "Generics",
  question: "Why can't you write `if (obj instanceof List<String>)` in Java?",
  options: [
    "Syntax error - instanceof only works on classes, not interfaces.",
    "Due to type erasure, generic type info isn't available at runtime, so you can only check `instanceof List<?>` or `instanceof List`.",
    "List<String> is a primitive type.",
    "You actually can - this is valid Java.",
    "instanceof never works with any collection."
  ],
  answer: 1,
  explanation: "Generic type parameters are erased at compile time, so at runtime the JVM only knows \"this is a List,\" not what it holds."
},
{
  category: "Generics",
  question: "Given the generic class below, which call is valid?",
  code: "public class NumberBox<T extends Number> {\n    private T value;\n    public NumberBox(T value) { this.value = value; }\n    public double doubleValue() { return value.doubleValue(); }\n}",
  options: [
    "new NumberBox<String>(\"5\")",
    "new NumberBox<Integer>(5)",
    "new NumberBox<Object>(new Object())",
    "new NumberBox<Boolean>(true)",
    "new NumberBox<>(\"hello\")"
  ],
  answer: 1,
  explanation: "T is bounded to `extends Number`; Integer is a subclass of Number, but String/Object/Boolean are not."
},

// ======================= COLLECTIONS FRAMEWORK (WEEK 10) =======================
{
  category: "Collections Framework",
  question: "Which interface do both ArrayList and LinkedList implement?",
  options: [
    "Set",
    "List",
    "Map",
    "Queue only",
    "Iterable only, not List"
  ],
  answer: 1,
  explanation: "Both are concrete implementations of the List interface (LinkedList also implements Deque/Queue, but List is the shared one here)."
},
{
  category: "Collections Framework",
  question: "What is the main practical difference between ArrayList and LinkedList for *random access* (get(i))?",
  options: [
    "ArrayList is O(1) (direct index); LinkedList is O(n) (must walk the chain).",
    "They're both O(1).",
    "They're both O(n).",
    "ArrayList is O(n); LinkedList is O(1).",
    "Random access isn't supported by either."
  ],
  answer: 0,
  explanation: "ArrayList stores elements in a contiguous array (direct indexing); LinkedList must traverse node by node."
},
{
  category: "Collections Framework",
  question: "What does `names` contain after this code runs?",
  code: "List<String> names = new ArrayList<>(List.of(\"Ann\", \"Bo\", \"Cy\"));\nIterator<String> it = names.iterator();\nwhile (it.hasNext()) {\n    String n = it.next();\n    if (n.equals(\"Bo\")) {\n        it.remove();\n    }\n}",
  options: [
    "[Ann, Bo, Cy] (unchanged)",
    "[Ann, Cy]",
    "[Ann]",
    "Throws ConcurrentModificationException",
    "[Bo]"
  ],
  answer: 1,
  explanation: "Iterator.remove() is the safe way to remove an element mid-iteration, leaving [Ann, Cy]."
},
{
  category: "Collections Framework",
  question: "What happens when the code below runs?",
  code: "for (String n : names) {\n    if (n.equals(\"Bo\")) {\n        names.remove(n);\n    }\n}",
  options: [
    "Nothing - this is the correct way to remove while iterating.",
    "Throws ConcurrentModificationException because the list is structurally modified during a for-each loop.",
    "This only works for LinkedList, not ArrayList.",
    "It silently skips the removal.",
    "It removes every element instead of just \"Bo\"."
  ],
  answer: 1,
  explanation: "Calling the collection's own remove() during a for-each (instead of the iterator's remove()) throws ConcurrentModificationException."
},
{
  category: "Collections Framework",
  question: "What is printed by the code below?",
  code: "Queue<Integer> q = new LinkedList<>();\nq.offer(1);\nq.offer(2);\nq.offer(3);\nSystem.out.println(q.poll());\nSystem.out.println(q.peek());",
  options: [
    "1 then 1",
    "1 then 2",
    "3 then 2",
    "1 then 3",
    "3 then 1"
  ],
  answer: 1,
  explanation: "poll() removes and returns the front (1); peek() then returns the new front (2) without removing it."
},
{
  category: "Collections Framework",
  question: "Which Collection method returns the number of elements currently stored?",
  options: [
    "length()",
    "length (a field)",
    "size()",
    "count()",
    "getSize()"
  ],
  answer: 2,
  explanation: "Java Collections use `size()`; arrays use `.length`, but Collections use the `size()` method."
},
{
  category: "Collections Framework",
  question: "What's the key behavioral difference between a List and a Set?",
  options: [
    "A List allows duplicates and preserves insertion order; a Set does not allow duplicates.",
    "A Set allows duplicates; a List does not.",
    "They are identical interfaces.",
    "A List can only hold numbers.",
    "A Set is always sorted; a List never is."
  ],
  answer: 0,
  explanation: "Lists are ordered and allow duplicate elements; Sets enforce uniqueness (and are not guaranteed ordered, depending on implementation)."
},
{
  category: "Collections Framework",
  question: "An ArrayList's internal array becomes full. What happens when you call `add()` one more time?",
  options: [
    "A compile error occurs.",
    "It throws an exception immediately.",
    "It automatically allocates a larger internal array and copies the existing elements over.",
    "It silently discards the new element.",
    "It converts itself into a LinkedList."
  ],
  answer: 2,
  explanation: "ArrayList grows dynamically: when full, it allocates a bigger backing array (often double the size) and copies everything over."
},

// ======================= RECURSION (WEEK 11) =======================
{
  category: "Recursion",
  question: "Every correct recursive method must have at least one:",
  options: [
    "Loop",
    "Base case that stops the recursion",
    "Static variable",
    "Return type of void",
    "Private constructor"
  ],
  answer: 1,
  explanation: "Without a base case, the method would call itself forever."
},
{
  category: "Recursion",
  question: "What does `fact(4)` return?",
  code: "public static int fact(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fact(n - 1);\n}",
  options: [
    "4",
    "10",
    "24",
    "120",
    "Infinite recursion"
  ],
  answer: 2,
  explanation: "fact(4) = 4 × fact(3) = 4×3×fact(2) = 4×3×2×fact(1) = 4×3×2×1 = 24."
},
{
  category: "Recursion",
  question: "For `fact(4)` above, how many total stack frames (calls to fact) exist at the deepest point, just before any return?",
  options: [
    "1",
    "2",
    "3",
    "4",
    "5"
  ],
  answer: 3,
  explanation: "fact(4), fact(3), fact(2), and fact(1) are all on the stack at once, right when fact(1) hits the base case - 4 frames."
},
{
  category: "Recursion",
  question: "What happens when you call `mystery(5)` below?",
  code: "public static int mystery(int n) {\n    return n * mystery(n - 1);\n}",
  options: [
    "Returns 120",
    "Returns 0",
    "Compile error: missing base case",
    "Runs until a StackOverflowError, since there is no base case to stop it.",
    "Returns 5"
  ],
  answer: 3,
  explanation: "There is no condition that stops the recursion, so it keeps calling itself (n keeps decreasing forever) until the stack overflows."
},
{
  category: "Recursion",
  question: "What is `fib(5)`?",
  code: "public static int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}",
  options: [
    "3",
    "5",
    "8",
    "13",
    "4"
  ],
  answer: 1,
  explanation: "The Fibonacci sequence starting at fib(0) is 0, 1, 1, 2, 3, 5, ... so fib(5) = 5."
},
{
  category: "Recursion",
  question: "Which statement about recursion is TRUE?",
  options: [
    "Recursion is always faster than an equivalent loop.",
    "Every recursive method can be rewritten using iteration (a loop) instead.",
    "Recursive methods never use the call stack.",
    "Java does not support recursion.",
    "A recursive method can never return a value."
  ],
  answer: 1,
  explanation: "Recursion and iteration are equally powerful - anything written recursively can also be written with a loop (and vice versa)."
},
{
  category: "Recursion",
  question: "What does `sum(new int[]{2, 4, 6}, 0)` return?",
  code: "public static int sum(int[] arr, int i) {\n    if (i == arr.length) {\n        return 0;\n    }\n    return arr[i] + sum(arr, i + 1);\n}",
  options: [
    "0",
    "2",
    "6",
    "12",
    "Compile error"
  ],
  answer: 3,
  explanation: "sum adds arr[0] + arr[1] + arr[2] recursively = 2 + 4 + 6 = 12."
},
{
  category: "Recursion",
  question: "What is the most likely result of calling a recursive method whose base case is never actually reached (a logic bug)?",
  options: [
    "The JVM automatically detects and fixes it.",
    "It returns null.",
    "A StackOverflowError is eventually thrown once the call stack is exhausted.",
    "It becomes an infinite loop that never uses any memory.",
    "A compile-time error is reported."
  ],
  answer: 2,
  explanation: "Each unfinished recursive call keeps its own stack frame; with no base case, frames pile up until memory runs out."
},

// ======================= SORTING AND SEARCHING (WEEK 12) =======================
{
  category: "Sorting and Searching",
  question: "Bubble sort works by:",
  options: [
    "Repeatedly selecting the minimum remaining element and moving it to the front.",
    "Repeatedly swapping adjacent elements that are out of order, letting large values \"bubble\" to the end.",
    "Dividing the array in half, sorting each half, then merging.",
    "Picking a pivot and partitioning around it.",
    "Inserting each new element into its correct position among the already-sorted elements before it."
  ],
  answer: 1,
  explanation: "Bubble sort's defining move is swapping adjacent out-of-order pairs, pass after pass."
},
{
  category: "Sorting and Searching",
  question: "Selection sort works by:",
  options: [
    "Swapping adjacent out-of-order elements repeatedly.",
    "Repeatedly finding the minimum (or maximum) of the unsorted remainder and swapping it into place.",
    "Recursively dividing the array and merging sorted halves.",
    "Inserting each element into its correct position among the elements before it.",
    "Randomly shuffling until sorted."
  ],
  answer: 1,
  explanation: "Each pass of selection sort scans the unsorted remainder for the smallest value and swaps it into position."
},
{
  category: "Sorting and Searching",
  question: "Insertion sort works by:",
  options: [
    "Finding the global minimum first, always.",
    "Dividing and conquering recursively.",
    "Taking each element in turn and inserting it into its correct position among the already-sorted elements before it.",
    "Comparing only the first and last elements.",
    "Bubbling the largest element to the front."
  ],
  answer: 2,
  explanation: "Insertion sort grows a sorted prefix one element at a time, shifting larger elements over to make room."
},
{
  category: "Sorting and Searching",
  question: "What does the array look like after just the FIRST full pass of bubble sort (adjacent swaps, left to right)?",
  code: "Array: [5, 2, 4, 1]",
  options: [
    "[1, 2, 4, 5]",
    "[2, 4, 1, 5]",
    "[2, 5, 4, 1]",
    "[5, 2, 4, 1]",
    "[1, 5, 2, 4]"
  ],
  answer: 1,
  explanation: "(5,2)→swap→[2,5,4,1]; (5,4)→swap→[2,4,5,1]; (5,1)→swap→[2,4,1,5] - the largest value (5) \"bubbles\" all the way to the end."
},
{
  category: "Sorting and Searching",
  question: "Binary search requires the array to be:",
  options: [
    "Of even length",
    "Sorted",
    "All positive numbers",
    "Smaller than 100 elements",
    "A LinkedList, not an array"
  ],
  answer: 1,
  explanation: "Binary search relies on being able to rule out half the remaining range each step - that only works on sorted data."
},
{
  category: "Sorting and Searching",
  question: "What is the time complexity of binary search on an array of n elements?",
  options: [
    "O(1)",
    "O(n)",
    "O(log n)",
    "O(n log n)",
    "O(n^2)"
  ],
  answer: 2,
  explanation: "Each comparison eliminates half of the remaining search space, giving logarithmic time."
},
{
  category: "Sorting and Searching",
  question: "Using binary search on the sorted array below, which index does the FIRST comparison check (0-indexed)?",
  code: "Array (sorted, length 10): [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nTarget: 23",
  options: [
    "Index 0",
    "Index 9",
    "Index 4 or 5 (the middle)",
    "Index 23",
    "It checks every index in order"
  ],
  answer: 2,
  explanation: "Binary search always starts at the middle of the current range; for indices 0-9, that's index 4 (using integer division of (0+9)/2)."
},
{
  category: "Sorting and Searching",
  question: "Which is the worst-case time complexity shared by bubble sort, selection sort, AND insertion sort?",
  options: [
    "O(log n)",
    "O(n)",
    "O(n log n)",
    "O(n^2)",
    "O(1)"
  ],
  answer: 3,
  explanation: "All three simple sorting algorithms degrade to roughly n² comparisons/swaps in the worst case."
},

// ======================= COMPLEXITY / BIG-O (WEEK 13) =======================
{
  category: "Complexity and Big-O",
  question: "Which of these growth rates is SLOWEST growing (best) as n gets large?",
  options: [
    "O(n^2)",
    "O(n log n)",
    "O(log n)",
    "O(n)",
    "O(2^n)"
  ],
  answer: 2,
  explanation: "Among these options, O(log n) grows the most slowly as n increases."
},
{
  category: "Complexity and Big-O",
  question: "What is the time complexity of the loop below?",
  code: "for (int i = 0; i < n; i++) {\n    System.out.println(i);\n}",
  options: [
    "O(1)",
    "O(log n)",
    "O(n)",
    "O(n^2)",
    "O(n!)"
  ],
  answer: 2,
  explanation: "A single loop that runs n times is O(n)."
},
{
  category: "Complexity and Big-O",
  question: "What is the time complexity of the nested loop below?",
  code: "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        System.out.println(i + j);\n    }\n}",
  options: [
    "O(n)",
    "O(2n)",
    "O(n^2)",
    "O(n log n)",
    "O(log n)"
  ],
  answer: 2,
  explanation: "The inner loop runs n times for each of the outer loop's n iterations: n × n = O(n²)."
},
{
  category: "Complexity and Big-O",
  question: "What is merge sort's time complexity?",
  options: [
    "O(n)",
    "O(n^2)",
    "O(n log n)",
    "O(log n)",
    "O(1)"
  ],
  answer: 2,
  explanation: "Merge sort splits the array in half repeatedly (log n levels) and merges all elements at each level (O(n) per level)."
},
{
  category: "Complexity and Big-O",
  question: "Why is merge sort generally preferred over bubble/selection/insertion sort for LARGE datasets?",
  options: [
    "It uses less memory.",
    "O(n log n) grows much more slowly than O(n^2) as n gets large.",
    "It doesn't require recursion.",
    "It only works on already-sorted data.",
    "It's the only stable sort."
  ],
  answer: 1,
  explanation: "For large n, O(n log n) completes dramatically fewer operations than O(n²)."
},
{
  category: "Complexity and Big-O",
  question: "Which ordering correctly lists these from slowest-growing (best) to fastest-growing (worst)?",
  options: [
    "O(1) < O(log n) < O(n) < O(n^2)",
    "O(n^2) < O(n) < O(log n) < O(1)",
    "O(1) < O(n^2) < O(n) < O(log n)",
    "They all grow at the same rate.",
    "O(log n) < O(1) < O(n) < O(n^2)"
  ],
  answer: 0,
  explanation: "From best to worst: constant, logarithmic, linear, quadratic - O(1) < O(log n) < O(n) < O(n²)."
},
{
  category: "Complexity and Big-O",
  question: "In Big-O analysis, what do we usually care about most?",
  options: [
    "The exact runtime in seconds on a specific computer.",
    "How the runtime grows as the input size n grows very large.",
    "The amount of code written.",
    "The programmer's typing speed.",
    "The number of variables declared."
  ],
  answer: 1,
  explanation: "Big-O is about asymptotic growth rate, independent of any particular machine's raw speed."
},
{
  category: "Complexity and Big-O",
  question: "For a sorted array of 1,000,000 elements, roughly how many comparisons does binary search need in the worst case?",
  options: [
    "About 1,000,000 as well",
    "About 500,000",
    "About 20",
    "About 1",
    "About 1,000"
  ],
  answer: 2,
  explanation: "log₂(1,000,000) ≈ 20 - a dramatic improvement over linear search's up-to-1,000,000 comparisons."
},

// ======================= STRINGS, I/O AND LAMBDA EXPRESSIONS (WEEKS 14-15) =======================
{
  category: "Strings, I/O and Lambda Expressions",
  question: "What is printed by the code below?",
  code: "String s = \"Hello\";\ns.concat(\" World\");\nSystem.out.println(s);",
  options: [
    "Hello World",
    "Hello",
    "World",
    "Compile error",
    "Hello  World (extra space)"
  ],
  answer: 1,
  explanation: "Strings are immutable - concat() returns a brand-new String, but s itself was never reassigned, so it's still \"Hello\"."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "Why is StringBuilder generally preferred over repeated String concatenation (+=) inside a loop?",
  options: [
    "StringBuilder is immutable, just like String.",
    "Each String += creates a brand new String object, which is wasteful in a loop; StringBuilder mutates one buffer in place.",
    "StringBuilder can only hold numbers.",
    "There's no real difference.",
    "String += is actually faster."
  ],
  answer: 1,
  explanation: "Repeated String += allocates a new String every single time; StringBuilder grows one internal buffer instead."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "What is printed by the code below?",
  code: "Runnable r = () -> System.out.println(\"Running!\");\nr.run();",
  options: [
    "Nothing - the lambda is never executed.",
    "Running!",
    "Compile error: Runnable cannot be a lambda.",
    "r.run (literally)",
    "() -> System.out.println(\"Running!\")"
  ],
  answer: 1,
  explanation: "Runnable is a functional interface (one abstract method, run()); the lambda supplies its body, and calling r.run() executes it."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "What does the code below print?",
  code: "List<String> names = new ArrayList<>(List.of(\"Charlie\", \"Al\", \"Bob\"));\nnames.sort((a, b) -> a.length() - b.length());\nSystem.out.println(names);",
  options: [
    "[Al, Bob, Charlie]",
    "[Charlie, Al, Bob] (unchanged)",
    "[Bob, Al, Charlie]",
    "[Charlie, Bob, Al]",
    "Compile error"
  ],
  answer: 0,
  explanation: "The lambda compares by string length (Al=2, Bob=3, Charlie=7), sorting shortest to longest."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "Which kind of interface must a lambda expression implement in order to be assignable to a variable?",
  options: [
    "Any interface with any number of abstract methods.",
    "A functional interface - one with exactly one abstract method.",
    "Comparable only.",
    "Runnable only.",
    "Lambdas can't implement interfaces."
  ],
  answer: 1,
  explanation: "A lambda's body supplies the implementation for exactly one abstract method, so its target type must be a functional interface."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "What is printed by the code below?",
  code: "List<Integer> nums = List.of(1, 2, 3);\nnums.forEach(n -> System.out.print(n * 2 + \" \"));",
  options: [
    "1 2 3 ",
    "2 4 6 ",
    "1 4 9 ",
    "3 6 9 ",
    "Compile error"
  ],
  answer: 1,
  explanation: "forEach applies the lambda to each element, printing double each value: 2, 4, 6."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "What is printed by the code below?",
  code: "String a = new String(\"hi\");\nString b = new String(\"hi\");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));",
  options: [
    "true, true",
    "false, false",
    "true, false",
    "false, true",
    "Compile error"
  ],
  answer: 3,
  explanation: "`new String(...)` forces two distinct objects, so == (reference comparison) is false; .equals() compares content, which matches - true."
},
{
  category: "Strings, I/O and Lambda Expressions",
  question: "Which class is most commonly used to read user input from the keyboard in Java?",
  options: [
    "FileReader",
    "Scanner",
    "StringBuilder",
    "BufferedImage",
    "Comparator"
  ],
  answer: 1,
  explanation: "`new Scanner(System.in)` is the standard way to read keyboard input in Java."
},

// ======================= OFFICIAL SAMPLE EXAM - PROGRAMMING STYLE =======================
{
  category: "Official Sample Exam",
  official: true,
  question: "Given this hierarchy, Tshirt is abstract with an abstract display() method, and Clothing has a protected-ish getMaterial(). Which statement MUST be true about any class that extends Tshirt directly (like GraphicTShirt) if it wants to be instantiated with `new`?",
  code: "public abstract class Tshirt extends Clothing {\n  private String color;\n  private Price size;\n  public Tshirt(String material, String color, Price size) {\n    super(material);\n    this.color = color;\n    this.size = size;\n  }\n  public String getColor() { return color; }\n  public Price getSize() { return size; }\n  public abstract String display();\n}",
  options: [
    "It doesn't need to do anything special",
    "It must provide a concrete implementation of display()",
    "It must override getColor() and getSize()",
    "It must re-declare color and size as its own fields"
  ],
  answer: 1,
  explanation: "Tshirt leaves display() abstract. Any subclass that wants to be instantiable (non-abstract) MUST implement display() itself - exactly what GraphicTShirt does in the official sample exam's programming question."
},
{
  category: "Official Sample Exam",
  official: true,
  question: "In the official sample exam's GraphicTShirt constructor, which line correctly starts it off, given Tshirt's constructor is `Tshirt(String material, String color, Price size)`?",
  code: "public GraphicTShirt(String material, String color, Price size, String brand, StoreLocation loc) {\n  ____________________;\n  this.brand = brand;\n  this.loc = loc;\n}",
  options: [
    "this(material, color, size);",
    "super(material, color, size);",
    "Tshirt(material, color, size);",
    "super();"
  ],
  answer: 1,
  explanation: "To initialize the parent (Tshirt) portion of the object, the FIRST statement must call super(...) matching one of Tshirt's real constructors - here super(material, color, size). (this(...) would call another constructor in GraphicTShirt itself, which doesn't apply.)"
},
{
  category: "Official Sample Exam",
  official: true,
  question: "Given `StoreLocation loc = new StoreLocation(\"New York\"); GraphicTShirt shirt = new GraphicTShirt(\"Cotton\", \"Pink\", Price.MEDIUM, \"Gucci\", loc); shirt.display();` and display() builds a string using getSize().getAmount() (MEDIUM = 15), what would the 'Price:' portion of the output show?",
  options: ["Price: MEDIUM", "Price: 15", "Price: Cotton", "This throws a NullPointerException"],
  answer: 1,
  explanation: "getSize() returns the Price enum value MEDIUM, and calling .getAmount() on it returns its associated int (15) - so the displayed string shows 'Price: 15', matching the official sample exam's expected output."
},

];
