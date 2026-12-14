(() => {
  const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
  const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const JSCPP_ESM_CDN = 'https://esm.sh/JSCPP@2.0.9';

  const CURRICULUM = {
    java: {
      name: 'Java',
      badge: '☕ Java',
      filename: 'Main.java',
      mode: 'JAVA',
      runtime: 'OpenJDK 22',
      title: 'Java Programming Contents & IDE',
      subtitle: 'Master Core Java syntax, OOP design, Collections Framework, and exception handling.',
      topics: [
        {
          title: 'Introduction, JVM & First Program',
          subtitle: 'Class structure & println()',
          summary: 'Every Java application starts inside a class with a public static void main(String[] args) entry point executed by the Java Virtual Machine (JVM).',
          points: [
            'Class name matches the source filename (Main.java -> Main).',
            'System.out.println() prints a line and moves to the next line.',
            'Java compiles to platform-independent bytecode (.class) before running on the JVM.'
          ],
          code: `public class Main {\n    public static void main(String[] args) {\n        String student = "Pradyumna";\n        int year = 2026;\n        System.out.println("Welcome to Java IDE, " + student + "!");\n        System.out.println("B.Tech CSE (Data Science) | Batch " + year);\n    }\n}\n`,
          stdin: ''
        },
        {
          title: 'Variables, Data Types & Scanner Input',
          subtitle: 'Primitives & java.util.Scanner',
          summary: 'Java enforces static typing across primitive types (int, double, boolean, char) and reference types like String, with Scanner reading user input from stdin.',
          points: [
            'Primitives store raw values directly in memory (int: 4 bytes, double: 8 bytes).',
            'Import java.util.Scanner and wrap System.in to read console tokens.',
            'Use type casting like (double) sum / count to avoid integer truncation.'
          ],
          code: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.hasNextInt() ? sc.nextInt() : 18;\n        int b = sc.hasNextInt() ? sc.nextInt() : 7;\n        double avg = (a + b) / 2.0;\n        System.out.println("Numbers: " + a + " & " + b);\n        System.out.println("Sum = " + (a + b) + ", Average = " + avg);\n        sc.close();\n    }\n}\n`,
          stdin: '25\n15'
        },
        {
          title: 'Control Flow: If-Else, Switch & Loops',
          subtitle: 'Branching & iteration logic',
          summary: 'Combine conditional branches with for, while, and enhanced for-each loops to build problem-solving algorithms cleanly.',
          points: [
            'Use if / else-if / else for range comparisons and boolean logic.',
            'Use for loops when iteration count is known; while loops when condition-driven.',
            'break exits a loop early; continue skips to the next iteration.'
          ],
          code: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Fibonacci Sequence (First 8 terms):");\n        int n1 = 0, n2 = 1;\n        for (int i = 1; i <= 8; i++) {\n            System.out.print(n1 + (i < 8 ? ", " : "\\n"));\n            int next = n1 + n2;\n            n1 = n2;\n            n2 = next;\n        }\n    }\n}\n`,
          stdin: ''
        },
        {
          title: 'Methods, Recursion & Overloading',
          subtitle: 'Modular functions & base cases',
          summary: 'Methods organize reusable logic. Java allows multiple methods with the same name but different parameter lists (method overloading), plus recursive calls.',
          points: [
            'Static methods belong to the class and can be called directly from main.',
            'Every recursive method needs a clear base case to prevent StackOverflowError.',
            'Overloading improves API readability when parameter types differ.'
          ],
          code: `public class Main {\n    static long factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n\n    static int area(int side) { return side * side; }\n    static int area(int w, int h) { return w * h; }\n\n    public static void main(String[] args) {\n        System.out.println("5! = " + factorial(5));\n        System.out.println("Square area(6) = " + area(6));\n        System.out.println("Rect area(4, 9) = " + area(4, 9));\n    }\n}\n`,
          stdin: ''
        },
        {
          title: 'Arrays & Strings Manipulation',
          subtitle: '1D arrays, StringBuilder & traversal',
          summary: 'Java arrays have fixed length (.length) while Strings are immutable character objects paired with StringBuilder for fast mutable operations.',
          points: [
            'Always compare Strings with .equals(), never with ==.',
            'Arrays index from 0 to arr.length - 1.',
            'Use StringBuilder.reverse() for O(n) palindrome and string reversals.'
          ],
          code: `public class Main {\n    public static void main(String[] args) {\n        int[] scores = {88, 94, 79, 97, 91};\n        int max = scores[0];\n        for (int s : scores) {\n            if (s > max) max = s;\n        }\n        String topic = "DataScience";\n        String reversed = new StringBuilder(topic).reverse().toString();\n        System.out.println("Highest Score: " + max);\n        System.out.println(topic + " reversed -> " + reversed);\n    }\n}\n`,
          stdin: ''
        },
        {
          title: 'OOP: Classes, Objects & Constructors',
          subtitle: 'Encapsulation & this keyword',
          summary: 'Classes act as blueprints bundling fields (state) and methods (behavior). Constructors initialize objects upon creation with new.',
          points: [
            'Keep fields private and expose controlled getters/setters.',
            'Use this.field to distinguish instance fields from constructor parameters.',
            'Encapsulation safeguards object invariants across large codebases.'
          ],
          code: `public class Main {\n    static class Student {\n        private String name;\n        private double cgpa;\n\n        Student(String name, double cgpa) {\n            this.name = name;\n            this.cgpa = cgpa;\n        }\n\n        void display() {\n            System.out.println("Student: " + name + " | CGPA: " + cgpa);\n        }\n    }\n\n    public static void main(String[] args) {\n        Student s1 = new Student("Pradyumna", 9.43);\n        s1.display();\n    }\n}\n`,
          stdin: ''
        },
        {
          title: 'Inheritance, Polymorphism & Interfaces',
          subtitle: 'extends, @Override & contracts',
          summary: 'Subclasses inherit reusable members via extends and customize behavior via method overriding, enabling runtime polymorphism through parent or interface references.',
          points: [
            'Use @Override so the compiler verifies matching method signatures.',
            'Interfaces define capability contracts implemented with implements.',
            'A base reference pointing to a child instance dispatches dynamically.'
          ],
          code: `public class Main {\n    interface ComputeTask {\n        void execute();\n    }\n\n    static class CloudJob implements ComputeTask {\n        public void execute() {\n            System.out.println("Running serverless task on AWS Lambda...");\n        }\n    }\n\n    static class MlJob implements ComputeTask {\n        public void execute() {\n            System.out.println("Training Scikit-Learn classifier pipeline...");\n        }\n    }\n\n    public static void main(String[] args) {\n        ComputeTask[] tasks = { new CloudJob(), new MlJob() };\n        for (ComputeTask t : tasks) t.execute();\n    }\n}\n`,
          stdin: ''
        },
        {
          title: 'Collections (ArrayList, HashMap) & Exceptions',
          subtitle: 'Dynamic containers & try-catch',
          summary: 'java.util collections replace fixed arrays with resizable ArrayLists and O(1) HashMaps, while try-catch blocks guard programs against runtime failures.',
          points: [
            'Use generics like ArrayList<String> and HashMap<String, Integer> for type safety.',
            'try-catch-finally cleanly handles checked and unchecked exceptions.',
            'Map.getOrDefault() simplifies frequency counting in DSA problems.'
          ],
          code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> skills = new HashMap<>();\n        skills.put("Java", 95);\n        skills.put("Python", 92);\n        skills.put("C++", 88);\n\n        for (Map.Entry<String, Integer> e : skills.entrySet()) {\n            System.out.println(e.getKey() + " Mastery -> " + e.getValue() + "%");\n        }\n\n        try {\n            int x = 10 / 0;\n            System.out.println(x);\n        } catch (ArithmeticException ex) {\n            System.out.println("Handled exception safely: " + ex.getMessage());\n        }\n    }\n}\n`,
          stdin: ''
        }
      ]
    },

    python: {
      name: 'Python',
      badge: '🐍 Python',
      filename: 'main.py',
      mode: 'PYTHON 3.12',
      runtime: 'Python 3.12 WASM (In-Browser)',
      title: 'Python Programming Contents & IDE',
      subtitle: 'Interactive Python 3.12 WebAssembly studio — runs real Python right inside your browser.',
      topics: [
        {
          title: 'Syntax Basics, Print & Dynamic Variables',
          subtitle: 'Indentation, f-strings & types',
          summary: 'Python uses clean indentation instead of braces and binds variables dynamically at runtime without explicit type declarations.',
          points: [
            'Use f"Hello {name}" f-strings for crisp string interpolation.',
            'type(value) inspects any object class at runtime.',
            'Multiple assignment like a, b = 10, 20 works out of the box.'
          ],
          code: `name = "Pradyumna"\ncgpa = 9.43\nskills = ["Python", "Java", "Cloud"]\n\nprint(f"Student: {name} | CGPA: {cgpa}")\nprint("Core Skills:", ", ".join(skills))\nprint("Types:", type(name).__name__, type(cgpa).__name__)\n`,
          stdin: ''
        },
        {
          title: 'Strings, Formatting & Input Handling',
          subtitle: 'Slicing, input() & conversions',
          summary: 'Strings support negative indexing, slice steps [start:stop:step], and built-in methods like .strip(), .split(), and .title().',
          points: [
            's[::-1] reverses any string or sequence cleanly.',
            'input() reads one line from Custom Input (stdin) as a str.',
            'Always convert numeric input using int() or float().'
          ],
          code: `raw = input("Enter a word or phrase: ").strip() or "Mohan Babu University"\nprint("Original:", raw)\nprint("Uppercase:", raw.upper())\nprint("Word count:", len(raw.split()))\nprint("Reversed:", raw[::-1])\n`,
          stdin: 'Data Science Lab'
        },
        {
          title: 'Conditionals (if/elif/else) & Loops',
          subtitle: 'range(), enumerate() & while',
          summary: 'Control program logic with if/elif/else branches and iterate efficiently using range(), enumerate(), and zip().',
          points: [
            'enumerate(items, start=1) gives both index and value cleanly.',
            'range(start, stop, step) generates memory-efficient sequences.',
            'Python supports chained comparisons like 90 <= score <= 100.'
          ],
          code: `scores = [96, 89, 74, 93]\nfor idx, marks in enumerate(scores, start=1):\n    grade = "A+" if marks >= 90 else ("A" if marks >= 80 else "B")\n    print(f"Subject {idx}: {marks} -> Grade {grade}")\n`,
          stdin: ''
        },
        {
          title: 'Functions, *args/**kwargs & Lambdas',
          subtitle: 'Default params, recursion & lambda',
          summary: 'Define modular functions with def, flexible variadic arguments (*args, **kwargs), and concise inline lambda expressions.',
          points: [
            'Type hints (n: int) -> int document expected interfaces.',
            'sorted(data, key=lambda x: x[1]) enables custom multi-key sorting.',
            'Avoid mutable default arguments like def f(a=[]): use None instead.'
          ],
          code: `def factorial(n: int) -> int:\n    return 1 if n <= 1 else n * factorial(n - 1)\n\nprojects = [("Agni Drishti", 98), ("n8n Bot", 94), ("Cloud Lab", 96)]\nranked = sorted(projects, key=lambda item: item[1], reverse=True)\n\nprint("6! =", factorial(6))\nprint("Ranked Projects:", ranked)\n`,
          stdin: ''
        },
        {
          title: 'Lists, Tuples, Sets & Comprehensions',
          subtitle: 'Pythonic sequence operations',
          summary: 'Master Python built-in collections: mutable lists, immutable tuples, O(1) lookup sets, and one-line comprehensions.',
          points: [
            '[x * x for x in range(1, 6) if x % 2 == 1] filters and transforms in one pass.',
            'Sets automatically deduplicate items and support union | / intersection &.',
            'Tuples are hashable and can act as dictionary keys or immutable records.'
          ],
          code: `nums = [4, 2, 7, 2, 9, 4, 11]\nunique_sorted = sorted(set(nums))\neven_squares = [n ** 2 for n in unique_sorted if n % 2 == 0]\n\nprint("Unique Sorted:", unique_sorted)\nprint("Even Squares:", even_squares)\n`,
          stdin: ''
        },
        {
          title: 'Dictionaries & Frequency Analysis',
          subtitle: 'Key-value maps & .get()',
          summary: 'Dictionaries provide O(1) average lookup by hashable key, making them indispensable for JSON modeling, caching, and DSA counters.',
          points: [
            'dict.get(key, default) avoids KeyError cleanly.',
            'Iterate keys, values, or pairs with .items().',
            'Collections.Counter counts hashable frequencies in one line.'
          ],
          code: `from collections import Counter\n\ntech_stack = ["python", "java", "python", "aws", "c++", "python", "java"]\nfreq = Counter(tech_stack)\n\nfor lang, count in freq.most_common():\n    print(f"{lang:8s} -> {count}x")\n`,
          stdin: ''
        },
        {
          title: 'Object-Oriented Programming (Classes)',
          subtitle: '__init__, methods & inheritance',
          summary: 'Model domain entities cleanly with Python classes, constructor __init__, dunder __repr__, and subclass inheritance.',
          points: [
            'self refers explicitly to the current object instance.',
            'super().__init__(...) delegates base initialization to the parent class.',
            '__repr__ provides developer-friendly printed representations.'
          ],
          code: `class PortalUser:\n    def __init__(self, name, roll_no):\n        self.name = name\n        self.roll_no = roll_no\n\n    def summary(self):\n        return f"{self.name} ({self.roll_no})"\n\nclass LabStudent(PortalUser):\n    def __init__(self, name, roll_no, track):\n        super().__init__(name, roll_no)\n        self.track = track\n\n    def summary(self):\n        return f"{super().summary()} | Track: {self.track}"\n\nu = LabStudent("Pradyumna Devi", "24102A030078", "CSE - Data Science")\nprint(u.summary())\n`,
          stdin: ''
        },
        {
          title: 'Exceptions & Binary Search Algorithm',
          subtitle: 'try/except/finally & O(log n) search',
          summary: 'Combine defensive try/except blocks with classic algorithmic problem solving like Binary Search on sorted arrays.',
          points: [
            'Catch specific exceptions (ValueError, ZeroDivisionError) before generic Exception.',
            'Binary search halves the search space each iteration -> O(log n) time.',
            'Integer midpoint mid = (low + high) // 2 stays exact in Python.'
          ],
          code: `def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\ndata = [3, 8, 14, 21, 34, 55, 89]\nprint("Index of 34:", binary_search(data, 34))\n\ntry:\n    print(int("not_a_number"))\nexcept ValueError as err:\n    print("Caught ValueError:", err)\n`,
          stdin: ''
        }
      ]
    },

    c: {
      name: 'C',
      badge: '⚙️ C',
      filename: 'main.c',
      mode: 'C17 (GCC)',
      runtime: 'GCC C / Browser C Engine',
      title: 'C Programming Contents & IDE',
      subtitle: 'Master procedural C fundamentals: pointers, arrays, structures, and low-level memory.',
      topics: [
        {
          title: 'C Program Structure & Preprocessor',
          subtitle: '#include <stdio.h> & main()',
          summary: 'C programs include standard library headers via #include and begin execution inside int main(void), returning 0 to indicate success.',
          points: [
            '#include <stdio.h> provides printf() and scanf().',
            '#define constants substitute values at preprocess time with zero runtime overhead.',
            'Every statement terminates with a semicolon ;.'
          ],
          code: `#include <stdio.h>\n#define UNIVERSITY "Mohan Babu University"\n\nint main() {\n    printf("Hello from C IDE!\\n");\n    printf("Portal: %s\\n", UNIVERSITY);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Data Types, Format Specifiers & Operators',
          subtitle: '%d, %f, %c, %s & sizeof',
          summary: 'Use explicit types (int, float, double, char) paired with matching printf/scanf format specifiers and bitwise/arithmetic operators.',
          points: [
            'int uses %d, float/double use %f or %.2f, char uses %c, strings use %s.',
            'sizeof(type) returns size in bytes at compile time.',
            'scanf requires memory addresses using &var.'
          ],
          code: `#include <stdio.h>\n\nint main() {\n    int a = 15, b = 4;\n    double ratio = (double)a / b;\n    printf("Sum: %d, Remainder: %d\\n", a + b, a % b);\n    printf("Exact ratio: %.2f\\n", ratio);\n    printf("Size of int: %lu bytes\\n", sizeof(int));\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Decision Control & Loops',
          subtitle: 'if-else, switch, for, while',
          summary: 'Control execution flow in C using relational/logical expressions and compact iteration loops.',
          points: [
            'Non-zero integers evaluate to true; 0 evaluates to false.',
            'Remember break after every switch case to avoid fall-through.',
            'do-while guarantees the loop body executes at least once.'
          ],
          code: `#include <stdio.h>\n\nint main() {\n    int n = 6, sum = 0;\n    for (int i = 1; i <= n; i++) {\n        sum += i;\n        printf("Step %d -> running sum = %d\\n", i, sum);\n    }\n    printf("Formula check n*(n+1)/2 = %d\\n", n * (n + 1) / 2);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Functions, Scope & Recursion',
          subtitle: 'Prototypes & call stack',
          summary: 'Declare reusable C functions before main (or via prototypes) to split algorithms cleanly into small testable blocks.',
          points: [
            'C passes arguments by value unless pointers are passed explicitly.',
            'Static local variables preserve their values across function calls.',
            'Recursion builds stack frames until the base condition terminates.'
          ],
          code: `#include <stdio.h>\n\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint main() {\n    printf("GCD(48, 18) = %d\\n", gcd(48, 18));\n    printf("GCD(105, 45) = %d\\n", gcd(105, 45));\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Arrays & C Strings (<string.h>)',
          subtitle: 'Contiguous memory & null terminator',
          summary: 'C arrays occupy contiguous memory blocks, and C strings are char arrays ending with the null character \\0.',
          points: [
            'Always reserve +1 byte for the trailing \\0 character in strings.',
            'strlen(), strcpy(), strcmp() live in <string.h>.',
            'Compute array element count via sizeof(arr) / sizeof(arr[0]).'
          ],
          code: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    int arr[] = {12, 45, 23, 67, 34};\n    int n = 5, total = 0;\n    for (int i = 0; i < n; i++) total += arr[i];\n\n    char lang[20] = "C Programming";\n    printf("Array Sum = %d\\n", total);\n    printf("String '%s' length = %lu\\n", lang, strlen(lang));\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Pointers & Call by Reference',
          subtitle: '*dereference, &address-of & swaps',
          summary: 'Pointers store memory addresses, unlocking in-place mutation across function calls, array traversal, and dynamic memory structures.',
          points: [
            'int *p = &x stores the address of x; *p accesses or updates x.',
            'Passing &a, &b lets functions swap caller variables directly.',
            'Array names decay cleanly to pointers to their first element.'
          ],
          code: `#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int temp = *x;\n    *x = *y;\n    *y = temp;\n}\n\nint main() {\n    int a = 10, b = 99;\n    printf("Before swap: a=%d, b=%d\\n", a, b);\n    swap(&a, &b);\n    printf("After swap : a=%d, b=%d\\n", a, b);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Structures (struct) & typedef',
          subtitle: 'Custom composite data records',
          summary: 'Structures group heterogeneous fields into a single custom record, laying the foundation for linked lists, trees, and OS buffers.',
          points: [
            'Access fields with dot (.) for values and arrow (->) for struct pointers.',
            'typedef creates concise aliases for struct types.',
            'Structs can contain arrays, primitives, and pointers.'
          ],
          code: `#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    int id;\n    char name[32];\n    float cgpa;\n} Student;\n\nint main() {\n    Student s;\n    s.id = 78;\n    strcpy(s.name, "Pradyumna");\n    s.cgpa = 9.43f;\n    printf("Roll #%d | %s | CGPA: %.2f\\n", s.id, s.name, s.cgpa);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Dynamic Memory (malloc & free)',
          subtitle: 'Heap allocation in <stdlib.h>',
          summary: 'Allocate resizable buffers on the heap with malloc/calloc when array sizes depend on runtime input, and always release with free().',
          points: [
            'Always verify pointer != NULL after calling malloc().',
            'Allocate n * sizeof(int) bytes cleanly.',
            'Call free(ptr) and set ptr = NULL to prevent memory leaks.'
          ],
          code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 5;\n    int *nums = (int *)malloc(n * sizeof(int));\n    if (nums == NULL) return 1;\n\n    for (int i = 0; i < n; i++) nums[i] = (i + 1) * 10;\n    for (int i = 0; i < n; i++) printf("%d ", nums[i]);\n    printf("\\nDynamic buffer freed cleanly.\\n");\n    free(nums);\n    return 0;\n}\n`,
          stdin: ''
        }
      ]
    },

    cpp: {
      name: 'C++',
      badge: '⚡ C++',
      filename: 'main.cpp',
      mode: 'C++17 (GCC)',
      runtime: 'GCC C++17 / Browser C++ Engine',
      title: 'C++ Programming Contents & IDE',
      subtitle: 'Learn modern C++17: classes, references, OOP polymorphism, and Standard Template Library (STL).',
      topics: [
        {
          title: 'C++ I/O (cin, cout) & Namespaces',
          subtitle: '<iostream>, std:: & formatting',
          summary: 'C++ upgrades C stdio with type-safe streams (cin, cout), namespaces to organize symbols, and std::string.',
          points: [
            'cout << value chains outputs cleanly without format specifiers.',
            'using namespace std; avoids repeating std:: inside small programs.',
            'Use \\n instead of endl in competitive loops for faster flushing.'
          ],
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string track = "Data Science & Cloud";\n    int credits = 24;\n    cout << "Welcome to C++17 IDE!" << endl;\n    cout << "Track: " << track << " | Credits: " << credits << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'References, Control Flow & Inline Functions',
          subtitle: 'int& aliases & range-for',
          summary: 'C++ references provide safe, non-null aliases for variables alongside clean range-based for loops and function overloading.',
          points: [
            'Pass large objects by const T& to avoid unnecessary copies.',
            'References must bind to an object upon declaration.',
            'Range-for (auto x : arr) simplifies container iteration.'
          ],
          code: `#include <iostream>\nusing namespace std;\n\nvoid addBonus(int &score, int bonus) {\n    score += bonus;\n}\n\nint main() {\n    int marks = 88;\n    addBonus(marks, 7);\n    cout << "Updated Marks = " << marks << endl;\n\n    int arr[] = {10, 20, 30, 40};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += arr[i];\n    cout << "Array Total = " << sum << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Arrays, Strings & Dynamic Vectors',
          subtitle: 'std::vector & string slicing',
          summary: 'std::vector gives contiguous array speed with dynamic .push_back() resizing and .size() bounds tracking.',
          points: [
            'Prefer std::vector<T> over raw C-style arrays for safety.',
            'std::string supports +, .substr(), and .length() directly.',
            'vec.reserve(n) pre-allocates capacity to eliminate reallocations.'
          ],
          code: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 10, 15};\n    nums.push_back(20);\n    nums.push_back(25);\n\n    cout << "Vector size: " << nums.size() << "\\nElements: ";\n    for (size_t i = 0; i < nums.size(); i++) {\n        cout << nums[i] << " ";\n    }\n    cout << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'OOP: Classes, Constructors & Encapsulation',
          subtitle: 'Access specifiers & member init',
          summary: 'C++ classes bundle private data and public methods, initialized efficiently via member initializer lists.',
          points: [
            'Members in a class default to private unless declared under public:.',
            'Member initializer lists (: field(val)) construct fields directly.',
            'Destructors (~ClassName) release deterministic RAII resources.'
          ],
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Course {\nprivate:\n    string code;\n    string name;\npublic:\n    Course(string c, string n) : code(c), name(n) {}\n    void printInfo() {\n        cout << code << " -> " << name << endl;\n    }\n};\n\nint main() {\n    Course cc("22IT102003", "Cloud Computing");\n    cc.printInfo();\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Inheritance & Virtual Polymorphism',
          subtitle: 'virtual methods & override',
          summary: 'Declare base methods virtual so base class pointers or references invoke the derived implementation dynamically at runtime.',
          points: [
            'Always pair virtual with override in derived classes.',
            'Pure virtual functions (= 0) create abstract interface classes.',
            'Virtual destructors ensure complete cleanup through base pointers.'
          ],
          code: `#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual int area() { return 0; }\n};\n\nclass Rectangle : public Shape {\n    int w, h;\npublic:\n    Rectangle(int width, int height) : w(width), h(height) {}\n    int area() override { return w * h; }\n};\n\nint main() {\n    Rectangle r(6, 9);\n    Shape *s = &r;\n    cout << "Polymorphic Area = " << s->area() << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'STL Containers (map, set, stack)',
          subtitle: 'Ordered maps & LIFO stacks',
          summary: 'The C++ Standard Template Library provides balanced binary-tree containers (map, set), hash maps (unordered_map), and adapters like stack & queue.',
          points: [
            'std::map keeps keys sorted automatically with O(log n) lookup.',
            'std::unordered_map achieves O(1) average lookup via hashing.',
            'std::stack offers push(), top(), and pop() in O(1) time.'
          ],
          code: `#include <iostream>\n#include <map>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    map<string, int> ranks;\n    ranks["C++"] = 1;\n    ranks["Python"] = 2;\n    ranks["Java"] = 3;\n\n    for (const auto &entry : ranks) {\n        cout << entry.first << " -> Rank #" << entry.second << "\\n";\n    }\n\n    stack<int> st;\n    st.push(10); st.push(20);\n    cout << "Stack top = " << st.top() << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'STL Algorithms (sort, binary_search)',
          subtitle: '<algorithm> & iterators',
          summary: 'Reuse battle-tested algorithms in <algorithm> such as std::sort, std::reverse, and std::binary_search over begin()/end() iterator ranges.',
          points: [
            'std::sort runs in O(n log n) guaranteed worst-case (Introsort).',
            'Iterators unify pointer-like traversal across vectors, lists, and sets.',
            'Use greater<int>() or lambdas for custom descending order.'
          ],
          code: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {42, 11, 89, 23, 5};\n    sort(v.begin(), v.end());\n    cout << "Sorted: ";\n    for (int x : v) cout << x << " ";\n    cout << "\\nHas 23? " << (binary_search(v.begin(), v.end(), 23) ? "Yes" : "No") << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          title: 'Templates & Exception Handling',
          subtitle: 'Generic functions & try/catch',
          summary: 'Write type-independent generic functions and classes with template<typename T> while catching runtime errors cleanly using try/catch.',
          points: [
            'Templates generate specialized fast code at compile time with zero virtual overhead.',
            'Throw std::runtime_error or domain exceptions rather than magic error ints.',
            'Catch exceptions by const reference (const exception &e).'
          ],
          code: `#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\ntemplate <typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    cout << "Max int: " << getMax(14, 29) << endl;\n    cout << "Max double: " << getMax(9.43, 8.95) << endl;\n    try {\n        throw runtime_error("Sample handled error");\n    } catch (const exception &e) {\n        cout << "Caught safely: " << e.what() << endl;\n    }\n    return 0;\n}\n`,
          stdin: ''
        }
      ]
    }
  };

  let activeLang = null;
  let activeTopicIdx = 0;
  let pyodidePromise = null;
  let jscppPromise = null;

  const langCards = document.querySelectorAll('.lang-card[data-lang]');
  const workspaceEl = document.getElementById('langWorkspace');
  const wsBadgeEl = document.getElementById('langWsBadge');
  const wsTitleEl = document.getElementById('langWsTitle');
  const wsSubtitleEl = document.getElementById('langWsSubtitle');
  const runtimeBadgeEl = document.getElementById('langRuntimeBadge');
  const closeWsBtn = document.getElementById('closeLangWorkspaceBtn');

  const topicListEl = document.getElementById('langTopicList');
  const topicsCountEl = document.getElementById('langTopicsCount');
  const lessonBadgeEl = document.getElementById('lessonTopicBadge');
  const lessonLangTagEl = document.getElementById('lessonLangTag');
  const lessonTitleEl = document.getElementById('lessonTopicTitle');
  const lessonSummaryEl = document.getElementById('lessonTopicSummary');
  const lessonPointsEl = document.getElementById('lessonKeyPoints');

  const ideFilenameEl = document.getElementById('ideFilename');
  const ideModeChipEl = document.getElementById('ideModeChip');
  const ideEditorEl = document.getElementById('ideCodeEditor');
  const ideLinesEl = document.getElementById('ideLineNumbers');
  const ideStdinEl = document.getElementById('ideStdin');
  const ideOutputEl = document.getElementById('ideOutput');
  const ideExecStatusEl = document.getElementById('ideExecStatus');

  const ideResetBtn = document.getElementById('ideResetBtn');
  const ideCopyBtn = document.getElementById('ideCopyBtn');
  const ideRunBtn = document.getElementById('ideRunBtn');
  const ideClearOutputBtn = document.getElementById('ideClearOutputBtn');

  if (!workspaceEl || !ideEditorEl) return;

  function syncLineNumbers() {
    const count = (ideEditorEl.value.match(/\n/g) || []).length + 1;
    const nums = [];
    for (let i = 1; i <= count; i += 1) nums.push(i);
    ideLinesEl.textContent = nums.join('\n');
    ideLinesEl.scrollTop = ideEditorEl.scrollTop;
  }

  function setExecStatus(state, label) {
    ideExecStatusEl.className = 'ide-exec-status';
    if (state) ideExecStatusEl.classList.add(state);
    ideExecStatusEl.textContent = label;
  }

  function setOutput(text, isError = false) {
    ideOutputEl.textContent = text;
    ideOutputEl.classList.toggle('is-error', Boolean(isError));
  }

  function selectTopic(idx) {
    if (!activeLang) return;
    const langCfg = CURRICULUM[activeLang];
    const topic = langCfg.topics[idx] || langCfg.topics[0];
    activeTopicIdx = idx;

    topicListEl.querySelectorAll('.lang-topic-btn').forEach((btn, bIdx) => {
      btn.classList.toggle('active', bIdx === idx);
    });

    lessonBadgeEl.textContent = `Topic ${idx + 1} of ${langCfg.topics.length}`;
    lessonLangTagEl.textContent = `${langCfg.name} • ${langCfg.filename}`;
    lessonTitleEl.textContent = topic.title;
    lessonSummaryEl.textContent = topic.summary;

    lessonPointsEl.innerHTML = '';
    topic.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      lessonPointsEl.appendChild(li);
    });

    ideEditorEl.value = topic.code;
    ideStdinEl.value = topic.defaultStdin || topic.stdin || '';
    syncLineNumbers();
    setExecStatus('', 'Ready');
    setOutput(`Loaded Topic ${idx + 1}: ${topic.title}\nClick "▶ Run Code" (or press Ctrl+Enter) to execute.`);
  }

  function renderTopicList(langKey) {
    const langCfg = CURRICULUM[langKey];
    topicListEl.innerHTML = '';
    topicsCountEl.textContent = `${langCfg.topics.length} Topics`;

    langCfg.topics.forEach((topic, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-topic-btn';
      btn.innerHTML = `<span class="topic-num">${idx + 1}</span><div class="topic-meta"><strong></strong><small></small></div>`;
      btn.querySelector('strong').textContent = topic.title;
      btn.querySelector('small').textContent = topic.subtitle;
      btn.addEventListener('click', () => selectTopic(idx));
      topicListEl.appendChild(btn);
    });
  }

  function openLanguage(langKey) {
    const langCfg = CURRICULUM[langKey];
    if (!langCfg) return;
    activeLang = langKey;

    langCards.forEach((card) => {
      const isSelected = card.dataset.lang === langKey;
      card.classList.toggle('active', isSelected);
      card.setAttribute('aria-selected', String(isSelected));
    });

    wsBadgeEl.textContent = langCfg.badge;
    wsTitleEl.textContent = langCfg.title;
    wsSubtitleEl.textContent = langCfg.subtitle;
    runtimeBadgeEl.textContent = langCfg.runtime;
    ideFilenameEl.textContent = langCfg.filename;
    ideModeChipEl.textContent = langCfg.mode;

    renderTopicList(langKey);
    selectTopic(0);

    workspaceEl.hidden = false;
    workspaceEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function closeWorkspace() {
    activeLang = null;
    workspaceEl.hidden = true;
    langCards.forEach((card) => {
      card.classList.remove('active');
      card.setAttribute('aria-selected', 'false');
    });
  }

  async function ensurePyodide() {
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = (async () => {
      if (typeof window.loadPyodide !== 'function') {
        await new Promise((resolve, reject) => {
          const existing = document.querySelector('script[src*="pyodide"]');
          if (existing) {
            existing.addEventListener('load', resolve, { once: true });
            existing.addEventListener('error', () => reject(new Error('Pyodide load failed')), { once: true });
            return;
          }
          const script = document.createElement('script');
          script.src = PYODIDE_CDN;
          script.onload = resolve;
          script.onerror = () => reject(new Error('Could not reach Pyodide WebAssembly CDN.'));
          document.head.appendChild(script);
        });
      }
      if (typeof window.loadPyodide !== 'function') {
        throw new Error('Pyodide initializer unavailable.');
      }
      return window.loadPyodide({ indexURL: PYODIDE_INDEX });
    })();
    return pyodidePromise;
  }

  async function runPythonInBrowser(code, stdinText) {
    setExecStatus('running', 'Loading Python WASM...');
    setOutput('Initializing Python 3.12 WebAssembly kernel (first run takes a few seconds)...');
    const py = await ensurePyodide();

    let outBuf = '';
    let errBuf = '';
    py.setStdout({ batched: (line) => { outBuf += line + '\n'; } });
    py.setStderr({ batched: (line) => { errBuf += line + '\n'; } });

    const lines = stdinText.replace(/\r/g, '').split('\n');
    let lineIdx = 0;
    py.globals.set('__ide_input_fn__', (promptText = '') => {
      if (promptText) outBuf += String(promptText);
      const val = lineIdx < lines.length ? lines[lineIdx++] : '';
      return val;
    });

    await py.runPythonAsync(`import builtins\nbuiltins.input = __ide_input_fn__`);

    const t0 = performance.now();
    try {
      await py.runPythonAsync(code);
      const ms = Math.round(performance.now() - t0);
      if (errBuf.trim()) {
        setExecStatus('err', `Warning / Error (${ms} ms)`);
        setOutput((outBuf + '\n' + errBuf).trim(), true);
      } else {
        setExecStatus('ok', `Python WASM • ${ms} ms`);
        setOutput(outBuf.trim() || '(Program finished with no console output.)', false);
      }
    } catch (err) {
      const ms = Math.round(performance.now() - t0);
      setExecStatus('err', `Runtime Error (${ms} ms)`);
      setOutput((outBuf ? outBuf + '\n' : '') + (err.message || String(err)), true);
    }
  }

  async function ensureJSCPP() {
    if (jscppPromise) return jscppPromise;
    jscppPromise = import(JSCPP_ESM_CDN).then((mod) => mod.default || mod.JSCPP || mod);
    return jscppPromise;
  }

  async function tryRemoteCompiler(lang, code, stdinText) {
    if (window.location.protocol === 'file:') return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 14000);
    try {
      const resp = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: lang, code, stdin: stdinText }),
        signal: ctrl.signal
      });
      if (!resp.ok) return null;
      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return null;
      return await resp.json();
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function runCompiledLanguage(lang, code, stdinText) {
    setExecStatus('running', 'Compiling & Running...');
    setOutput(`Compiling ${CURRICULUM[lang].filename}...`);
    const t0 = performance.now();

    // 1. Prefer live serverless compiler API (/api/compile) when deployed
    const remote = await tryRemoteCompiler(lang, code, stdinText);
    if (remote && (remote.stdout !== undefined || remote.stderr !== undefined || remote.compileError !== undefined)) {
      const ms = Math.round(performance.now() - t0);
      const errText = [remote.compileError, remote.stderr].filter(Boolean).join('\n').trim();
      const outText = (remote.stdout || '').trim();
      if (remote.ok === false || (errText && !outText)) {
        setExecStatus('err', `${remote.engine || 'Compiler'} Error (${ms} ms)`);
        setOutput(errText || outText || 'Compilation failed.', true);
      } else {
        setExecStatus('ok', `${remote.engine || CURRICULUM[lang].runtime} • ${ms} ms`);
        const combined = outText + (errText ? `\n[stderr]\n${errText}` : '');
        setOutput(combined || '(Program exited cleanly with no output.)', false);
      }
      return;
    }

    // 2. Client-side JSCPP fallback for C and C++ when /api/compile is unavailable locally
    if (lang === 'c' || lang === 'cpp') {
      try {
        setExecStatus('running', 'Loading Browser C/C++ Engine...');
        const JSCPP = await ensureJSCPP();
        let buffer = '';
        const exitCode = JSCPP.run(code, stdinText, {
          stdio: {
            write(chunk) {
              buffer += chunk;
            }
          }
        });
        const ms = Math.round(performance.now() - t0);
        setExecStatus('ok', `Browser C/C++ Engine • exit ${exitCode} (${ms} ms)`);
        setOutput(buffer.trim() || `(Program exited with code ${exitCode}.)`, false);
        return;
      } catch (err) {
        const ms = Math.round(performance.now() - t0);
        setExecStatus('err', `Browser Engine Notice (${ms} ms)`);
        setOutput(
          `In-browser C/C++ interpreter notice:\n${err.message || err}\n\n` +
          `Tip: Advanced C++ STL headers (<vector>, <map>, <algorithm>) compile automatically on the live Vercel portal (/api/compile).`,
          true
        );
        return;
      }
    }

    // 3. Java local static server notice (OpenJDK requires serverless /api/compile)
    const ms = Math.round(performance.now() - t0);
    setExecStatus('err', `JDK Server Needed (${ms} ms)`);
    setOutput(
      `OpenJDK compilation requires the live Vercel serverless endpoint (/api/compile).\n` +
      `When running locally on a static server, Python 3.12 (WASM) and standard C/C++ run directly in-browser, while full Java OpenJDK 22 runs on the live deployed portal.`,
      true
    );
  }

  async function handleRun() {
    if (!activeLang) return;
    const code = ideEditorEl.value;
    const stdinText = ideStdinEl.value;
    ideRunBtn.disabled = true;

    try {
      if (activeLang === 'python') {
        await runPythonInBrowser(code, stdinText);
      } else {
        await runCompiledLanguage(activeLang, code, stdinText);
      }
    } catch (err) {
      setExecStatus('err', 'Execution Failed');
      setOutput(err.message || String(err), true);
    } finally {
      ideRunBtn.disabled = false;
    }
  }

  langCards.forEach((card) => {
    card.addEventListener('click', () => openLanguage(card.dataset.lang));
  });

  closeWsBtn?.addEventListener('click', closeWorkspace);

  ideResetBtn?.addEventListener('click', () => {
    if (!activeLang) return;
    selectTopic(activeTopicIdx);
  });

  ideCopyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ideEditorEl.value);
      const prev = ideCopyBtn.textContent;
      ideCopyBtn.textContent = '✓ Copied';
      setTimeout(() => { ideCopyBtn.textContent = prev; }, 1400);
    } catch {
      ideEditorEl.select();
    }
  });

  ideClearOutputBtn?.addEventListener('click', () => {
    setExecStatus('', 'Ready');
    setOutput('Console cleared.');
  });

  ideRunBtn?.addEventListener('click', handleRun);

  ideEditorEl.addEventListener('input', syncLineNumbers);
  ideEditorEl.addEventListener('scroll', () => {
    ideLinesEl.scrollTop = ideEditorEl.scrollTop;
  });

  ideEditorEl.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = ideEditorEl.selectionStart;
      const end = ideEditorEl.selectionEnd;
      ideEditorEl.value = ideEditorEl.value.slice(0, start) + '    ' + ideEditorEl.value.slice(end);
      ideEditorEl.selectionStart = ideEditorEl.selectionEnd = start + 4;
      syncLineNumbers();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
  });
})();
