(() => {
  const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
  const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const JSCPP_ESM_CDN = 'https://esm.sh/JSCPP@2.0.9';
  const PROGRESS_STORAGE_KEY = 'mbu_skill_progress_v2';

  const TRACKS = {
    java: {
      skillGroup: 'langs',
      name: 'Java',
      badge: '☕ Java',
      filename: 'Main.java',
      mode: 'JAVA',
      execLang: 'java',
      runtime: 'OpenJDK 22',
      title: 'Java Programming Contents & IDE',
      subtitle: 'Master Core Java syntax, OOP design, Collections Framework, and exception handling.',
      topics: [
        {
          id: 'java-1',
          title: 'Introduction, JVM & First Program',
          subtitle: 'Class structure & println()',
          summary: 'Every Java application starts inside a class with a public static void main(String[] args) entry point executed by the Java Virtual Machine (JVM).',
          points: [
            'Class name matches the source filename (Main.java -> Main).',
            'System.out.println() prints output and advances to a new line.',
            'Java compiles to platform-independent bytecode (.class) before running on the JVM.'
          ],
          code: `public class Main {\n    public static void main(String[] args) {\n        String student = "Pradyumna";\n        int year = 2026;\n        System.out.println("Welcome to Java IDE, " + student + "!");\n        System.out.println("B.Tech CSE (Data Science) | Batch " + year);\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'java-2',
          title: 'Variables, Data Types & Scanner Input',
          subtitle: 'Primitives & java.util.Scanner',
          summary: 'Java enforces static typing across primitive types (int, double, boolean, char) and reference types like String, with Scanner reading console input.',
          points: [
            'Primitives store raw values directly in memory (int: 4 bytes, double: 8 bytes).',
            'Import java.util.Scanner and wrap System.in to read console tokens.',
            'Use type casting like (double) sum / count to avoid integer truncation.'
          ],
          code: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.hasNextInt() ? sc.nextInt() : 18;\n        int b = sc.hasNextInt() ? sc.nextInt() : 7;\n        double avg = (a + b) / 2.0;\n        System.out.println("Numbers: " + a + " & " + b);\n        System.out.println("Sum = " + (a + b) + ", Average = " + avg);\n        sc.close();\n    }\n}\n`,
          stdin: '25\n15'
        },
        {
          id: 'java-3',
          title: 'Control Flow: If-Else, Switch & Loops',
          subtitle: 'Branching & iteration logic',
          summary: 'Combine conditional branches with for, while, and enhanced for-each loops to build clean problem-solving logic.',
          points: [
            'Use if / else-if / else for range comparisons and boolean logic.',
            'Use for loops when count is known; while loops when condition-driven.',
            'break exits a loop early; continue skips to the next iteration.'
          ],
          code: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Fibonacci Sequence (First 8 terms):");\n        int n1 = 0, n2 = 1;\n        for (int i = 1; i <= 8; i++) {\n            System.out.print(n1 + (i < 8 ? ", " : "\\n"));\n            int next = n1 + n2;\n            n1 = n2;\n            n2 = next;\n        }\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'java-4',
          title: 'Methods, Recursion & Overloading',
          subtitle: 'Modular functions & base cases',
          summary: 'Methods organize reusable logic. Java allows multiple methods with identical names but distinct parameter signatures (method overloading), plus recursion.',
          points: [
            'Static methods belong to the class and can be called directly from main.',
            'Every recursive method needs a base case to avoid StackOverflowError.',
            'Overloading improves API readability across parameter types.'
          ],
          code: `public class Main {\n    static long factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n\n    static int area(int side) { return side * side; }\n    static int area(int w, int h) { return w * h; }\n\n    public static void main(String[] args) {\n        System.out.println("5! = " + factorial(5));\n        System.out.println("Square area(6) = " + area(6));\n        System.out.println("Rect area(4, 9) = " + area(4, 9));\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'java-5',
          title: 'Arrays & Strings Manipulation',
          subtitle: '1D arrays, StringBuilder & traversal',
          summary: 'Java arrays store fixed-length sequences while Strings are immutable character objects paired with StringBuilder for fast mutable operations.',
          points: [
            'Compare String values with .equals(), never ==.',
            'Arrays index from 0 to arr.length - 1.',
            'Use StringBuilder.reverse() for O(n) palindrome checks and reversals.'
          ],
          code: `public class Main {\n    public static void main(String[] args) {\n        int[] scores = {88, 94, 79, 97, 91};\n        int max = scores[0];\n        for (int s : scores) {\n            if (s > max) max = s;\n        }\n        String topic = "DataScience";\n        String reversed = new StringBuilder(topic).reverse().toString();\n        System.out.println("Highest Score: " + max);\n        System.out.println(topic + " reversed -> " + reversed);\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'java-6',
          title: 'OOP: Classes, Objects & Constructors',
          subtitle: 'Encapsulation & this keyword',
          summary: 'Classes act as blueprints bundling fields (state) and methods (behavior). Constructors initialize objects upon creation with new.',
          points: [
            'Keep fields private and expose controlled getters/setters.',
            'Use this.field to distinguish instance fields from constructor parameters.',
            'Encapsulation protects object state across growing codebases.'
          ],
          code: `public class Main {\n    static class Student {\n        private String name;\n        private double cgpa;\n\n        Student(String name, double cgpa) {\n            this.name = name;\n            this.cgpa = cgpa;\n        }\n\n        void display() {\n            System.out.println("Student: " + name + " | CGPA: " + cgpa);\n        }\n    }\n\n    public static void main(String[] args) {\n        Student s1 = new Student("Pradyumna", 9.43);\n        s1.display();\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'java-7',
          title: 'Inheritance, Polymorphism & Interfaces',
          subtitle: 'extends, @Override & contracts',
          summary: 'Subclasses inherit reusable members via extends and customize behavior via @Override, enabling dynamic dispatch through parent or interface types.',
          points: [
            'Use @Override so javac verifies matching method signatures.',
            'Interfaces define capability contracts implemented with implements.',
            'A base reference holding child objects dispatches cleanly at runtime.'
          ],
          code: `public class Main {\n    interface ComputeTask {\n        void execute();\n    }\n\n    static class CloudJob implements ComputeTask {\n        public void execute() {\n            System.out.println("Running serverless task on AWS Lambda...");\n        }\n    }\n\n    static class MlJob implements ComputeTask {\n        public void execute() {\n            System.out.println("Training Scikit-Learn classifier pipeline...");\n        }\n    }\n\n    public static void main(String[] args) {\n        ComputeTask[] tasks = { new CloudJob(), new MlJob() };\n        for (ComputeTask t : tasks) t.execute();\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'java-8',
          title: 'Collections (ArrayList, HashMap) & Exceptions',
          subtitle: 'Dynamic containers & try-catch',
          summary: 'java.util collections offer resizable ArrayLists and O(1) HashMaps, while try-catch guards programs from runtime exceptions.',
          points: [
            'Use generics like HashMap<String, Integer> for compile-time type safety.',
            'try-catch-finally handles runtime exceptions gracefully.',
            'Map.getOrDefault() simplifies frequency counting in DSA.'
          ],
          code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> skills = new HashMap<>();\n        skills.put("Java", 95);\n        skills.put("Python", 92);\n        skills.put("C++", 88);\n\n        for (Map.Entry<String, Integer> e : skills.entrySet()) {\n            System.out.println(e.getKey() + " Mastery -> " + e.getValue() + "%");\n        }\n\n        try {\n            int x = 10 / 0;\n            System.out.println(x);\n        } catch (ArithmeticException ex) {\n            System.out.println("Handled exception safely: " + ex.getMessage());\n        }\n    }\n}\n`,
          stdin: ''
        }
      ]
    },

    python: {
      skillGroup: 'langs',
      name: 'Python',
      badge: '🐍 Python',
      filename: 'main.py',
      mode: 'PYTHON 3.12',
      execLang: 'python',
      runtime: 'Python 3.12 WASM (In-Browser)',
      title: 'Python Programming Contents & IDE',
      subtitle: 'Interactive Python 3.12 WebAssembly studio — runs real CPython directly inside your browser.',
      topics: [
        {
          id: 'py-1',
          title: 'Syntax Basics, Print & Dynamic Variables',
          subtitle: 'Indentation, f-strings & types',
          summary: 'Python relies on clean indentation and dynamic runtime binding without boilerplate type declarations.',
          points: [
            'Use f"Hello {name}" f-strings for crisp string formatting.',
            'type(value) inspects any object class dynamically.',
            'Tuple unpacking like a, b = 10, 20 swaps or assigns variables cleanly.'
          ],
          code: `name = "Pradyumna"\ncgpa = 9.43\nskills = ["Python", "Java", "Cloud"]\n\nprint(f"Student: {name} | CGPA: {cgpa}")\nprint("Core Skills:", ", ".join(skills))\nprint("Types:", type(name).__name__, type(cgpa).__name__)\n`,
          stdin: ''
        },
        {
          id: 'py-2',
          title: 'Strings, Formatting & Input Handling',
          subtitle: 'Slicing, input() & conversions',
          summary: 'Strings support negative indexing, slice steps [start:stop:step], and rich text helpers like .strip(), .split(), and .title().',
          points: [
            's[::-1] reverses any string or sequence in Python.',
            'input() reads one line from Custom Input (stdin) as str.',
            'Convert numeric user input explicitly using int() or float().'
          ],
          code: `raw = input("Enter a word or phrase: ").strip() or "Mohan Babu University"\nprint("Original:", raw)\nprint("Uppercase:", raw.upper())\nprint("Word count:", len(raw.split()))\nprint("Reversed:", raw[::-1])\n`,
          stdin: 'Data Science Lab'
        },
        {
          id: 'py-3',
          title: 'Conditionals (if/elif/else) & Loops',
          subtitle: 'range(), enumerate() & while',
          summary: 'Branch logic using if/elif/else and iterate cleanly using range(), enumerate(), and zip().',
          points: [
            'enumerate(items, start=1) yields index + item cleanly.',
            'range(start, stop, step) produces lazy integer sequences.',
            'Chained comparisons like 90 <= score <= 100 are native Python.'
          ],
          code: `scores = [96, 89, 74, 93]\nfor idx, marks in enumerate(scores, start=1):\n    grade = "A+" if marks >= 90 else ("A" if marks >= 80 else "B")\n    print(f"Subject {idx}: {marks} -> Grade {grade}")\n`,
          stdin: ''
        },
        {
          id: 'py-4',
          title: 'Functions, *args/**kwargs & Lambdas',
          subtitle: 'Default params, recursion & lambda',
          summary: 'Build modular functions with def, flexible variadic arguments (*args, **kwargs), and concise inline lambda functions.',
          points: [
            'Type annotations like (n: int) -> int improve clarity.',
            'sorted(data, key=lambda x: x[1]) enables custom key sorting.',
            'Avoid mutable defaults (use None instead of []).'
          ],
          code: `def factorial(n: int) -> int:\n    return 1 if n <= 1 else n * factorial(n - 1)\n\nprojects = [("Agni Drishti", 98), ("n8n Bot", 94), ("Cloud Lab", 96)]\nranked = sorted(projects, key=lambda item: item[1], reverse=True)\n\nprint("6! =", factorial(6))\nprint("Ranked Projects:", ranked)\n`,
          stdin: ''
        },
        {
          id: 'py-5',
          title: 'Lists, Tuples, Sets & Comprehensions',
          subtitle: 'Pythonic sequence operations',
          summary: 'Work with mutable lists, immutable tuples, O(1) lookup sets, and readable one-line comprehensions.',
          points: [
            '[x * x for x in range(1, 6) if x % 2 == 1] filters & maps cleanly.',
            'Sets automatically remove duplicates and support | / & set operations.',
            'Tuples can serve as dictionary keys or immutable rows.'
          ],
          code: `nums = [4, 2, 7, 2, 9, 4, 11]\nunique_sorted = sorted(set(nums))\neven_squares = [n ** 2 for n in unique_sorted if n % 2 == 0]\n\nprint("Unique Sorted:", unique_sorted)\nprint("Even Squares:", even_squares)\n`,
          stdin: ''
        },
        {
          id: 'py-6',
          title: 'Dictionaries & Frequency Analysis',
          subtitle: 'Key-value maps & Counter',
          summary: 'Dictionaries give O(1) average key lookup for configuration maps, JSON records, and frequency tables.',
          points: [
            'dict.get(key, default) safely reads missing keys.',
            'Iterate keys and values together with .items().',
            'collections.Counter summarizes counts cleanly.'
          ],
          code: `from collections import Counter\n\ntech_stack = ["python", "java", "python", "aws", "c++", "python", "java"]\nfreq = Counter(tech_stack)\n\nfor lang, count in freq.most_common():\n    print(f"{lang:8s} -> {count}x")\n`,
          stdin: ''
        },
        {
          id: 'py-7',
          title: 'Object-Oriented Programming (Classes)',
          subtitle: '__init__, methods & super()',
          summary: 'Model domain entities cleanly with Python classes, __init__ constructors, methods, and inheritance.',
          points: [
            'self points explicitly to the current object instance.',
            'super().__init__(...) delegates base initialization to the parent class.',
            'Overriding methods customizes subclass behavior cleanly.'
          ],
          code: `class PortalUser:\n    def __init__(self, name, roll_no):\n        self.name = name\n        self.roll_no = roll_no\n\n    def summary(self):\n        return f"{self.name} ({self.roll_no})"\n\nclass LabStudent(PortalUser):\n    def __init__(self, name, roll_no, track):\n        super().__init__(name, roll_no)\n        self.track = track\n\n    def summary(self):\n        return f"{super().summary()} | Track: {self.track}"\n\nu = LabStudent("Pradyumna Devi", "24102A030078", "CSE - Data Science")\nprint(u.summary())\n`,
          stdin: ''
        },
        {
          id: 'py-8',
          title: 'Exceptions & Binary Search Algorithm',
          subtitle: 'try/except & O(log n) search',
          summary: 'Pair defensive error handling via try/except with classic algorithmic problem solving like Binary Search.',
          points: [
            'Catch specific exception types like ValueError before generic Exception.',
            'Binary search halves the remaining search space -> O(log n).',
            'Integer floor division // computes exact array indices.'
          ],
          code: `def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\ndata = [3, 8, 14, 21, 34, 55, 89]\nprint("Index of 34:", binary_search(data, 34))\n\ntry:\n    print(int("not_a_number"))\nexcept ValueError as err:\n    print("Caught ValueError:", err)\n`,
          stdin: ''
        }
      ]
    },

    c: {
      skillGroup: 'langs',
      name: 'C',
      badge: '⚙️ C',
      filename: 'main.c',
      mode: 'C17 (GCC)',
      execLang: 'c',
      runtime: 'GCC 13.2 (C)',
      title: 'C Programming Contents & IDE',
      subtitle: 'Master procedural C fundamentals: pointers, arrays, structures, and low-level memory.',
      topics: [
        {
          id: 'c-1',
          title: 'C Program Structure & Preprocessor',
          subtitle: '#include <stdio.h> & main()',
          summary: 'C programs include standard library headers via #include and start executing from int main(), returning 0 for success.',
          points: [
            '#include <stdio.h> provides printf() and scanf().',
            '#define substitutes compile-time constants with zero overhead.',
            'Every C statement terminates with a semicolon ;.'
          ],
          code: `#include <stdio.h>\n#define UNIVERSITY "Mohan Babu University"\n\nint main() {\n    printf("Hello from C IDE!\\n");\n    printf("Portal: %s\\n", UNIVERSITY);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-2',
          title: 'Data Types, Format Specifiers & Operators',
          subtitle: '%d, %f, %c, %s & sizeof',
          summary: 'Pair explicit C types (int, float, double, char) with exact printf/scanf format specifiers.',
          points: [
            'int -> %d, double -> %.2f, char -> %c, string -> %s.',
            'sizeof(type) computes byte footprint cleanly.',
            'Cast operands ((double)a / b) for floating-point division.'
          ],
          code: `#include <stdio.h>\n\nint main() {\n    int a = 15, b = 4;\n    double ratio = (double)a / b;\n    printf("Sum: %d, Remainder: %d\\n", a + b, a % b);\n    printf("Exact ratio: %.2f\\n", ratio);\n    printf("Size of int: %lu bytes\\n", sizeof(int));\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-3',
          title: 'Decision Control & Loops',
          subtitle: 'if-else, switch, for, while',
          summary: 'Control execution flow in C using relational/logical conditions and fast numeric loops.',
          points: [
            'Non-zero integers evaluate true; 0 evaluates false.',
            'Add break after every switch case to prevent fall-through.',
            'do-while guarantees at least one iteration.'
          ],
          code: `#include <stdio.h>\n\nint main() {\n    int n = 6, sum = 0;\n    for (int i = 1; i <= n; i++) {\n        sum += i;\n        printf("Step %d -> running sum = %d\\n", i, sum);\n    }\n    printf("Formula check n*(n+1)/2 = %d\\n", n * (n + 1) / 2);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-4',
          title: 'Functions, Scope & Recursion',
          subtitle: 'Prototypes & call stack',
          summary: 'Split algorithms into focused C functions using value parameters and base-case recursion.',
          points: [
            'Arguments pass by value unless addresses (&) are passed.',
            'Euclidean GCD illustrates clean recursive termination.',
            'Static local variables keep state across calls.'
          ],
          code: `#include <stdio.h>\n\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint main() {\n    printf("GCD(48, 18) = %d\\n", gcd(48, 18));\n    printf("GCD(105, 45) = %d\\n", gcd(105, 45));\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-5',
          title: 'Arrays & C Strings (<string.h>)',
          subtitle: 'Contiguous memory & null terminator',
          summary: 'C arrays occupy contiguous memory blocks, and C strings end with the null terminator character \\0.',
          points: [
            'Reserve +1 byte in char buffers for \\0.',
            'strlen(), strcpy(), strcmp() come from <string.h>.',
            'Compute array count via sizeof(arr) / sizeof(arr[0]).'
          ],
          code: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    int arr[] = {12, 45, 23, 67, 34};\n    int n = 5, total = 0;\n    for (int i = 0; i < n; i++) total += arr[i];\n\n    char lang[20] = "C Programming";\n    printf("Array Sum = %d\\n", total);\n    printf("String '%s' length = %lu\\n", lang, strlen(lang));\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-6',
          title: 'Pointers & Call by Reference',
          subtitle: '*dereference, &address-of & swaps',
          summary: 'Pointers hold memory addresses, unlocking in-place updates inside helper functions.',
          points: [
            'int *p = &x stores address of x; *p accesses its value.',
            'Passing &a, &b lets functions mutate caller variables.',
            'Arrays decay cleanly into pointers to index 0.'
          ],
          code: `#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int temp = *x;\n    *x = *y;\n    *y = temp;\n}\n\nint main() {\n    int a = 10, b = 99;\n    printf("Before swap: a=%d, b=%d\\n", a, b);\n    swap(&a, &b);\n    printf("After swap : a=%d, b=%d\\n", a, b);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-7',
          title: 'Structures (struct) & typedef',
          subtitle: 'Custom composite records',
          summary: 'Group related fields into custom composite records for students, trees, linked nodes, and system buffers.',
          points: [
            'Use dot (.) for value members and arrow (->) for struct pointers.',
            'typedef creates clean short names for struct definitions.',
            'Copy strings into char fields with strcpy().'
          ],
          code: `#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    int id;\n    char name[32];\n    float cgpa;\n} Student;\n\nint main() {\n    Student s;\n    s.id = 78;\n    strcpy(s.name, "Pradyumna");\n    s.cgpa = 9.43f;\n    printf("Roll #%d | %s | CGPA: %.2f\\n", s.id, s.name, s.cgpa);\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'c-8',
          title: 'Dynamic Memory (malloc & free)',
          subtitle: 'Heap allocation in <stdlib.h>',
          summary: 'Allocate flexible buffers on the heap with malloc/calloc when sizes vary at runtime, then release via free().',
          points: [
            'Check pointer != NULL immediately after malloc().',
            'Request n * sizeof(type) bytes cleanly.',
            'Call free(ptr) to prevent memory leaks.'
          ],
          code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 5;\n    int *nums = (int *)malloc(n * sizeof(int));\n    if (nums == NULL) return 1;\n\n    for (int i = 0; i < n; i++) nums[i] = (i + 1) * 10;\n    for (int i = 0; i < n; i++) printf("%d ", nums[i]);\n    printf("\\nDynamic buffer freed cleanly.\\n");\n    free(nums);\n    return 0;\n}\n`,
          stdin: ''
        }
      ]
    },

    cpp: {
      skillGroup: 'langs',
      name: 'C++',
      badge: '⚡ C++',
      filename: 'main.cpp',
      mode: 'C++17 (GCC)',
      execLang: 'cpp',
      runtime: 'GCC 13.2 (C++17)',
      title: 'C++ Programming Contents & IDE',
      subtitle: 'Learn modern C++17: classes, references, OOP polymorphism, and STL containers.',
      topics: [
        {
          id: 'cpp-1',
          title: 'C++ I/O (cin, cout) & Namespaces',
          subtitle: '<iostream>, std:: & strings',
          summary: 'C++ replaces format specifiers with type-safe streams (cin, cout) and std::string.',
          points: [
            'cout << chains values without %d/%s guesswork.',
            'Use \\n instead of endl in tight competitive loops for speed.',
            'using namespace std; shortens small practice snippets.'
          ],
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string track = "Data Science & Cloud";\n    int credits = 24;\n    cout << "Welcome to C++17 IDE!" << endl;\n    cout << "Track: " << track << " | Credits: " << credits << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-2',
          title: 'References & Pass by Reference',
          subtitle: 'int& aliases & clean updates',
          summary: 'References act as safe non-null aliases for existing variables without pointer syntax overhead.',
          points: [
            'Pass large containers by const T& to prevent unnecessary copies.',
            'References always stay bound to their initialized target.',
            'Simple loops keep array aggregations crystal clear.'
          ],
          code: `#include <iostream>\nusing namespace std;\n\nvoid addBonus(int &score, int bonus) {\n    score += bonus;\n}\n\nint main() {\n    int marks = 88;\n    addBonus(marks, 7);\n    cout << "Updated Marks = " << marks << endl;\n\n    int arr[] = {10, 20, 30, 40};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += arr[i];\n    cout << "Array Total = " << sum << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-3',
          title: 'Arrays, Strings & Dynamic Vectors',
          subtitle: 'std::vector & .push_back()',
          summary: 'std::vector offers contiguous array speed alongside dynamic .push_back() growth and .size() bounds tracking.',
          points: [
            'Prefer vector<T> over raw C-style heap allocations.',
            'std::string supports +, .substr(), and .length() natively.',
            'vec.reserve(n) avoids repeated buffer reallocations.'
          ],
          code: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 10, 15};\n    nums.push_back(20);\n    nums.push_back(25);\n\n    cout << "Vector size: " << nums.size() << "\\nElements: ";\n    for (size_t i = 0; i < nums.size(); i++) {\n        cout << nums[i] << " ";\n    }\n    cout << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-4',
          title: 'OOP: Classes, Constructors & Encapsulation',
          subtitle: 'Access specifiers & member init',
          summary: 'C++ classes bundle private state with public interfaces initialized cleanly via member initializer lists.',
          points: [
            'Members default to private inside a class.',
            'Member initializer lists (: field(val)) construct fields directly.',
            'Destructors release deterministic RAII resources automatically.'
          ],
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Course {\nprivate:\n    string code;\n    string name;\npublic:\n    Course(string c, string n) : code(c), name(n) {}\n    void printInfo() {\n        cout << code << " -> " << name << endl;\n    }\n};\n\nint main() {\n    Course cc("22IT102003", "Cloud Computing");\n    cc.printInfo();\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-5',
          title: 'Inheritance & Virtual Polymorphism',
          subtitle: 'virtual methods & override',
          summary: 'Marking base methods virtual allows base pointers or references to invoke derived overrides dynamically.',
          points: [
            'Pair virtual in base with override in derived classes.',
            'Pure virtual methods (= 0) define abstract interfaces.',
            'Polymorphism cleanly decouples algorithms from concrete subclasses.'
          ],
          code: `#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual int area() { return 0; }\n};\n\nclass Rectangle : public Shape {\n    int w, h;\npublic:\n    Rectangle(int width, int height) : w(width), h(height) {}\n    int area() override { return w * h; }\n};\n\nint main() {\n    Rectangle r(6, 9);\n    Shape *s = &r;\n    cout << "Polymorphic Area = " << s->area() << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-6',
          title: 'STL Containers (map, set, stack)',
          subtitle: 'Ordered maps & LIFO stacks',
          summary: 'STL supplies balanced tree maps/sets (O(log n)) and fast adapters like stack and queue.',
          points: [
            'std::map stores keys in sorted order automatically.',
            'std::unordered_map gives O(1) average hashed lookups.',
            'std::stack supports push(), top(), pop() in O(1).'
          ],
          code: `#include <iostream>\n#include <map>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    map<string, int> ranks;\n    ranks["C++"] = 1;\n    ranks["Python"] = 2;\n    ranks["Java"] = 3;\n\n    for (const auto &entry : ranks) {\n        cout << entry.first << " -> Rank #" << entry.second << "\\n";\n    }\n\n    stack<int> st;\n    st.push(10); st.push(20);\n    cout << "Stack top = " << st.top() << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-7',
          title: 'STL Algorithms (sort, binary_search)',
          subtitle: '<algorithm> & iterators',
          summary: 'Reuse std::sort, std::reverse, and std::binary_search over [begin(), end()) iterator ranges.',
          points: [
            'std::sort delivers guaranteed O(n log n) Introsort performance.',
            'binary_search requires the range to already be sorted.',
            'Iterators generalize traversal across every STL container.'
          ],
          code: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {42, 11, 89, 23, 5};\n    sort(v.begin(), v.end());\n    cout << "Sorted: ";\n    for (int x : v) cout << x << " ";\n    cout << "\\nHas 23? " << (binary_search(v.begin(), v.end(), 23) ? "Yes" : "No") << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'cpp-8',
          title: 'Templates & Exception Handling',
          subtitle: 'Generic functions & try/catch',
          summary: 'Author reusable generic code using template<typename T> paired with try/catch exception handling.',
          points: [
            'Templates instantiate zero-overhead typed code at compile time.',
            'Throw std::runtime_error objects instead of error code ints.',
            'Catch exceptions by const reference (const exception &e).'
          ],
          code: `#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\ntemplate <typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    cout << "Max int: " << getMax(14, 29) << endl;\n    cout << "Max double: " << getMax(9.43, 8.95) << endl;\n    try {\n        throw runtime_error("Sample handled error");\n    } catch (const exception &e) {\n        cout << "Caught safely: " << e.what() << endl;\n    }\n    return 0;\n}\n`,
          stdin: ''
        }
      ]
    },

    dsa: {
      skillGroup: 'dsa',
      name: 'Data Structures & Algorithms',
      badge: '🧠 DSA',
      filename: 'dsa_solution.py',
      mode: 'DSA STUDIO',
      execLang: 'python',
      runtime: 'Python 3.12 / C++ / Java',
      title: 'Data Structures & Algorithms Contents & IDE',
      subtitle: 'Master coding interview patterns: Two Pointers, Stacks, Trees, Graphs, and Dynamic Programming.',
      topics: [
        {
          id: 'dsa-1',
          title: 'Arrays, Prefix Sums & Two Pointers',
          subtitle: 'O(n) subarray & pair problems',
          summary: 'Solve Two Sum on sorted arrays and subarray sum queries in O(n) linear time instead of O(n^2) nested loops.',
          points: [
            'Two pointers shrink search bounds inward from both ends of sorted arrays.',
            'Prefix sums answer any [L..R] range sum query in O(1) time.',
            'Sliding windows handle contiguous subarray optimization cleanly.'
          ],
          execLang: 'python',
          filename: 'two_pointers.py',
          code: `def two_sum_sorted(nums, target):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        s = nums[l] + nums[r]\n        if s == target:\n            return (l, r, nums[l], nums[r])\n        if s < target:\n            l += 1\n        else:\n            r -= 1\n    return None\n\narr = [2, 5, 8, 12, 16, 23]\nprint("Two-Sum for 20:", two_sum_sorted(arr, 20))\n\n# Prefix sum check\nprefix = [0]\nfor x in arr: prefix.append(prefix[-1] + x)\nprint("Range sum [1..4]:", prefix[5] - prefix[1])\n`,
          stdin: ''
        },
        {
          id: 'dsa-2',
          title: 'Stacks, Queues & Valid Parentheses',
          subtitle: 'LIFO matching & Monotonic Stack',
          summary: 'Use a stack to validate nested expressions, convert infix expressions, and find Next Greater Elements in O(n).',
          points: [
            'Push opening brackets onto stack; verify matching closing pair on pop.',
            'collections.deque provides O(1) FIFO queue operations.',
            'An empty stack at the end confirms balanced nesting.'
          ],
          execLang: 'python',
          filename: 'valid_parens.py',
          code: `def is_balanced(expr: str) -> bool:\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in expr:\n        if ch in '([{':\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack\n\nfor test in ["{[()]}", "{[(])}", "((a+b)*[c])"]:\n    print(f"{test:14s} -> Valid? {is_balanced(test)}")\n`,
          stdin: ''
        },
        {
          id: 'dsa-3',
          title: 'Linked Lists & Cycle Detection (C++)',
          subtitle: 'Pointer reversal & Floyd cycle check',
          summary: 'Traverse and reverse singly linked nodes cleanly by rewiring next pointers without allocating extra arrays.',
          points: [
            'Track prev, curr, and next pointers during in-place reversal.',
            'Fast/slow pointers find middle nodes and cycles in O(1) space.',
            'Dummy head nodes eliminate special-case empty list bugs.'
          ],
          execLang: 'cpp',
          filename: 'linked_list.cpp',
          code: `#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int val;\n    Node *next;\n    Node(int v) : val(v), next(nullptr) {}\n};\n\nNode* reverseList(Node* head) {\n    Node *prev = nullptr, *curr = head;\n    while (curr != nullptr) {\n        Node *nxt = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    return prev;\n}\n\nint main() {\n    Node a(10), b(20), c(30);\n    a.next = &b; b.next = &c;\n    Node *rev = reverseList(&a);\n    cout << "Reversed List: ";\n    while (rev) { cout << rev->val << " "; rev = rev->next; }\n    cout << endl;\n    return 0;\n}\n`,
          stdin: ''
        },
        {
          id: 'dsa-4',
          title: 'Binary Search Trees & Traversals (Java)',
          subtitle: 'Inorder sorted traversal & lookup',
          summary: 'Binary Search Trees maintain left < root < right invariants so inorder traversal outputs values in sorted order.',
          points: [
            'Inorder (Left-Root-Right) visits BST nodes sorted ascending.',
            'Average BST lookup/insert height is O(log n).',
            'BFS uses a Queue for level-by-level traversal.'
          ],
          execLang: 'java',
          filename: 'BstDemo.java',
          code: `public class Main {\n    static class Node {\n        int key;\n        Node left, right;\n        Node(int k) { key = k; }\n    }\n\n    static Node insert(Node root, int k) {\n        if (root == null) return new Node(k);\n        if (k < root.key) root.left = insert(root.left, k);\n        else root.right = insert(root.right, k);\n        return root;\n    }\n\n    static void inorder(Node root) {\n        if (root == null) return;\n        inorder(root.left);\n        System.out.print(root.key + " ");\n        inorder(root.right);\n    }\n\n    public static void main(String[] args) {\n        int[] vals = {50, 30, 70, 20, 40, 60, 80};\n        Node root = null;\n        for (int v : vals) root = insert(root, v);\n        System.out.print("BST Inorder (Sorted): ");\n        inorder(root);\n        System.out.println();\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'dsa-5',
          title: 'Graphs: BFS Shortest Path & DFS',
          subtitle: 'Adjacency lists & visited sets',
          summary: 'Represent sparse graphs with adjacency lists and explore connected components via DFS or shortest unweighted paths via BFS.',
          points: [
            'Always record nodes in a visited set before pushing onto the queue.',
            'BFS guarantees minimum hop distance on unweighted graphs.',
            'Time complexity is O(V + E).'
          ],
          execLang: 'python',
          filename: 'graph_bfs.py',
          code: `from collections import deque\n\ngraph = {\n    'A': ['B', 'C'],\n    'B': ['A', 'D', 'E'],\n    'C': ['A', 'F'],\n    'D': ['B'],\n    'E': ['B', 'F'],\n    'F': ['C', 'E']\n}\n\ndef bfs_shortest_path(start):\n    dist = {start: 0}\n    q = deque([start])\n    order = []\n    while q:\n        u = q.popleft()\n        order.append(u)\n        for v in graph[u]:\n            if v not in dist:\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return order, dist\n\norder, dist = bfs_shortest_path('A')\nprint("BFS Order:", " -> ".join(order))\nprint("Distances from A:", dist)\n`,
          stdin: ''
        },
        {
          id: 'dsa-6',
          title: 'Dynamic Programming (0/1 Knapsack)',
          subtitle: 'Optimal substructure & tabulation',
          summary: 'Eliminate overlapping recursive subproblems by storing intermediate sub-solutions inside DP state tables.',
          points: [
            'Identify recurrence relation (include vs exclude current item).',
            'Bottom-up 1D DP reduces space from O(N*W) to O(W).',
            'LeetCode classics: Climbing Stairs, Coin Change, LIS, Knapsack.'
          ],
          execLang: 'python',
          filename: 'knapsack_dp.py',
          code: `def knapsack(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for w, val in zip(weights, values):\n        for cap in range(capacity, w - 1, -1):\n            dp[cap] = max(dp[cap], dp[cap - w] + val)\n    return dp[capacity]\n\nweights = [2, 3, 4, 5]\nvalues = [3, 4, 5, 8]\nprint("Max Value for capacity 7:", knapsack(weights, values, 7))\n`,
          stdin: ''
        }
      ]
    },

    cloud: {
      skillGroup: 'cloud',
      name: 'Cloud Computing Foundations',
      badge: '☁️ Cloud',
      filename: 'cloud_lab.py',
      mode: 'CLOUD LAB',
      execLang: 'python',
      runtime: 'Python 3.12 Cloud Simulator',
      title: 'Cloud Computing Foundations Contents & IDE',
      subtitle: 'Hands-on cloud models, VPC CIDR subnetting, IAM policies, S3 storage, and AWS Lambda serverless patterns.',
      topics: [
        {
          id: 'cloud-1',
          title: 'IaaS, PaaS, SaaS & Virtualization',
          subtitle: 'Shared responsibility & hypervisors',
          summary: 'Understand cloud delivery models and Type-1 vs Type-2 hypervisors alongside container isolation tradeoffs.',
          points: [
            'IaaS (EC2, Compute Engine) gives OS/VM control; PaaS (Elastic Beanstalk) abstracts servers.',
            'Shared Responsibility splits security OF the cloud vs security IN the cloud.',
            'Vertical scaling resizes instances; horizontal scaling adds nodes cleanly.'
          ],
          execLang: 'python',
          filename: 'service_models.py',
          code: `cloud_layers = {\n    "IaaS": ["AWS EC2", "VirtualBox / KVM Hypervisor", "Customer manages OS & App"],\n    "PaaS": ["AWS Elastic Beanstalk", "Vercel Serverless", "Customer manages App Code"],\n    "SaaS": ["Google Workspace", "Cloud Dashboard", "Provider manages Full Stack"]\n}\nfor model, specs in cloud_layers.items():\n    print(f"[{model}] -> " + " | ".join(specs))\n`,
          stdin: ''
        },
        {
          id: 'cloud-2',
          title: 'AWS VPC & CIDR Subnet Calculator',
          subtitle: 'ipaddress networking & reserved IPs',
          summary: 'Design isolated VPCs with non-overlapping CIDR subnets, reserving 5 AWS IPs per subnet.',
          points: [
            'Public subnets attach an Internet Gateway route (0.0.0.0/0 -> IGW).',
            'Private subnets isolate RDS/app tiers behind a NAT Gateway.',
            'AWS reserves first 4 and last 1 IPs in every VPC subnet.'
          ],
          execLang: 'python',
          filename: 'vpc_cidr.py',
          code: `import ipaddress\n\nvpc = ipaddress.ip_network("10.0.0.0/16")\nsubnets = list(vpc.subnets(new_prefix=24))[:4]\n\nprint(f"VPC Block: {vpc} ({vpc.num_addresses} total IPs)")\nfor idx, sub in enumerate(subnets):\n    usable_aws = sub.num_addresses - 5\n    print(f"Subnet {idx+1}: {sub} -> {usable_aws} AWS usable hosts")\n`,
          stdin: ''
        },
        {
          id: 'cloud-3',
          title: 'IAM Least-Privilege & S3 Bucket Logic',
          subtitle: 'Allow/Deny evaluation & versioning',
          summary: 'Cloud IAM evaluates explicit Deny first, then explicit Allow; missing grants default to implicit Deny.',
          points: [
            'Always enforce explicit Deny precedence over Allow rules.',
            'S3 static hosting pairs cleanly with bucket versioning and lifecycle rules.',
            'Attach IAM Roles to EC2/Lambda instead of embedding static access keys.'
          ],
          execLang: 'python',
          filename: 'iam_policy.py',
          code: `def evaluate_iam(policies, action):\n    has_allow = False\n    for p in policies:\n        if action in p["actions"] or "*" in p["actions"]:\n            if p["effect"] == "Deny":\n                return "EXPLICIT DENY"\n            if p["effect"] == "Allow":\n                has_allow = True\n    return "ALLOW" if has_allow else "IMPLICIT DENY"\n\nrules = [\n    {"effect": "Allow", "actions": ["s3:GetObject", "s3:PutObject"]},\n    {"effect": "Deny", "actions": ["s3:DeleteBucket"]}\n]\nfor act in ["s3:GetObject", "s3:DeleteBucket", "ec2:TerminateInstances"]:\n    print(f"{act:24s} -> {evaluate_iam(rules, act)}")\n`,
          stdin: ''
        },
        {
          id: 'cloud-4',
          title: 'Serverless AWS Lambda Event Handler',
          subtitle: 'FaaS event payload & cold starts',
          summary: 'Write stateless serverless functions triggered by API Gateway HTTP requests or S3 object uploads.',
          points: [
            'Lambda bills per millisecond of compute + request count.',
            'Reuse DB/client connections outside handler() across warm invocations.',
            'Return structured JSON {statusCode, body} to API Gateway.'
          ],
          execLang: 'python',
          filename: 'lambda_handler.py',
          code: `import json\n\ndef lambda_handler(event, context):\n    bucket = event.get("bucket", "mbu-lab-uploads")\n    key = event.get("key", "datasets/weather.csv")\n    size_kb = event.get("size_kb", 142)\n    response = {\n        "statusCode": 200,\n        "body": {\n            "processed": True,\n            "s3_uri": f"s3://{bucket}/{key}",\n            "estimated_cost": "$0.000001"\n        }\n    }\n    return response\n\nsample_event = {"bucket": "mbu-bookstore", "key": "catalogue.json", "size_kb": 64}\nprint(json.dumps(lambda_handler(sample_event, {}), indent=2))\n`,
          stdin: ''
        },
        {
          id: 'cloud-5',
          title: 'DynamoDB NoSQL & RDS Partitioning',
          subtitle: 'Partition keys, GSIs & CAP theorem',
          summary: 'Choose DynamoDB key-value/document partitions for single-digit ms scale vs RDS relational ACID joins.',
          points: [
            'Pick high-cardinality Partition Keys to prevent hot partitions.',
            'ACID transactions excel in MySQL/RDS; horizontal auto-sharding shines in DynamoDB.',
            'Read Replicas offload heavy SELECT analytics traffic cleanly.'
          ],
          execLang: 'python',
          filename: 'dynamodb_model.py',
          code: `table = {}\n\ndef put_item(pk, sk, data):\n    table[(pk, sk)] = data\n\ndef query_pk(pk):\n    return {sk: v for (p, sk), v in table.items() if p == pk}\n\nput_item("STUDENT#24102A030078", "COURSE#CC", {"grade": "A+", "credits": 4})\nput_item("STUDENT#24102A030078", "COURSE#DS", {"grade": "A+", "credits": 4})\nprint("DynamoDB Query Results:", query_pk("STUDENT#24102A030078"))\n`,
          stdin: ''
        },
        {
          id: 'cloud-6',
          title: 'Load Balancing & Auto-Scaling Policy',
          subtitle: 'Health checks & target CPU scaling',
          summary: 'Distribute traffic cleanly across Availability Zones and trigger automatic instance scaling based on CPU metrics.',
          points: [
            'Target-tracking auto scaling adds instances above 70% CPU.',
            'Health checks drain unhealthy targets gracefully before replacement.',
            'Multi-AZ deployments eliminate single-datacenter downtime.'
          ],
          execLang: 'python',
          filename: 'autoscaling.py',
          code: `cpu_metrics = [35, 58, 76, 84, 62, 28]\ninstances = 2\n\nfor minute, cpu in enumerate(cpu_metrics, 1):\n    if cpu > 70 and instances < 6:\n        instances += 1\n        action = "SCALE OUT (+1)"\n    elif cpu < 35 and instances > 1:\n        instances -= 1\n        action = "SCALE IN (-1)"\n    else:\n        action = "STEADY"\n    print(f"Min {minute}: CPU={cpu}% | Instances={instances} | {action}")\n`,
          stdin: ''
        }
      ]
    },

    data: {
      skillGroup: 'data',
      name: 'Data Science & Databases',
      badge: '📊 Data & SQL',
      filename: 'data_lab.py',
      mode: 'DATA LAB (WASM)',
      execLang: 'python',
      runtime: 'Python 3.12 + SQLite3 WASM',
      title: 'Data Science & Databases Contents & IDE',
      subtitle: 'Run real Python statistics, data cleaning, built-in SQLite3 SQL queries, regression math, and NLP sentiment.',
      topics: [
        {
          id: 'data-1',
          title: 'Descriptive Statistics & Distributions',
          subtitle: 'Mean, median, variance & std dev',
          summary: 'Compute central tendency and spread using Python statistics to spot skewed values and outliers.',
          points: [
            'Median resists extreme outliers better than arithmetic mean.',
            'Standard deviation quantifies spread around the mean.',
            'IQR (Q3 - Q1) powers robust outlier detection.'
          ],
          execLang: 'python',
          filename: 'stats_summary.py',
          code: `import statistics as stats\n\nsamples = [82, 85, 88, 91, 93, 95, 97, 99]\nprint("Count  :", len(samples))\nprint("Mean   :", round(stats.mean(samples), 2))\nprint("Median :", stats.median(samples))\nprint("StdDev :", round(stats.stdev(samples), 2))\n`,
          stdin: ''
        },
        {
          id: 'data-2',
          title: 'Data Wrangling & Missing Value Imputation',
          subtitle: 'Cleaning nulls & normalizing scales',
          summary: 'Handle dirty real-world datasets cleanly by imputing missing entries and applying min-max scaling.',
          points: [
            'Never leak test-set statistics into train-set imputation.',
            'Min-Max scaling maps numeric features smoothly into [0.0, 1.0].',
            'Strip whitespace and normalize casing before grouping text categories.'
          ],
          execLang: 'python',
          filename: 'wrangling.py',
          code: `raw_temps = [31.2, None, 33.5, 29.8, None, 34.0]\nvalid = [t for t in raw_temps if t is not None]\nmean_temp = round(sum(valid) / len(valid), 2)\ncleaned = [t if t is not None else mean_temp for t in raw_temps]\n\nlow, high = min(cleaned), max(cleaned)\nnormalized = [round((t - low) / (high - low), 3) for t in cleaned]\n\nprint("Cleaned (Imputed):", cleaned)\nprint("Min-Max Scaled   :", normalized)\n`,
          stdin: ''
        },
        {
          id: 'data-3',
          title: 'Relational SQLite: SELECT, JOIN & GROUP BY',
          subtitle: 'Real SQL queries in-browser',
          summary: 'Execute relational DDL & SQL queries natively in Python sqlite3: table joins, aggregations, and ORDER BY filtering.',
          points: [
            'INNER JOIN links matching foreign keys across normalized tables.',
            'GROUP BY + AVG()/COUNT() summarizes metrics per department.',
            'HAVING filters aggregated groups after GROUP BY.'
          ],
          execLang: 'python',
          filename: 'sql_queries.py',
          code: `import sqlite3\n\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE students (id INT, name TEXT, dept TEXT, cgpa REAL)")\ncur.executemany("INSERT INTO students VALUES (?, ?, ?, ?)", [\n    (1, "Pradyumna", "CSE-DS", 9.43),\n    (2, "Ananya", "CSE-DS", 9.10),\n    (3, "Rohan", "CSE-AI", 8.85)\n])\n\nprint("Top CSE-DS Students:")\nfor row in cur.execute("SELECT name, cgpa FROM students WHERE dept='CSE-DS' ORDER BY cgpa DESC"):\n    print(" ", row)\n\nprint("Dept Average:")\nfor row in cur.execute("SELECT dept, ROUND(AVG(cgpa), 2) FROM students GROUP BY dept"):\n    print(" ", row)\n`,
          stdin: ''
        },
        {
          id: 'data-4',
          title: 'Simple Linear Regression & R-Squared',
          subtitle: 'Least-squares slope & prediction',
          summary: 'Fit y = mx + b analytically using Ordinary Least Squares and evaluate fit quality using R^2.',
          points: [
            'Slope m = sum((x - x_bar)(y - y_bar)) / sum((x - x_bar)^2).',
            'Intercept b = y_bar - m * x_bar guarantees line passes through centroid.',
            'Check residuals to verify linear assumptions.'
          ],
          execLang: 'python',
          filename: 'linear_reg.py',
          code: `hours = [1, 2, 3, 4, 5]\nscores = [52, 60, 68, 76, 85]\n\nmx = sum(hours) / len(hours)\nmy = sum(scores) / len(scores)\nslope = sum((x - mx) * (y - my) for x, y in zip(hours, scores)) / sum((x - mx) ** 2 for x in hours)\nintercept = my - slope * mx\n\nprint(f"Fitted Line: y = {slope:.2f}x + {intercept:.2f}")\nprint(f"Predicted score for 6.5 hrs study: {slope * 6.5 + intercept:.2f}")\n`,
          stdin: ''
        },
        {
          id: 'data-5',
          title: 'NLP Tokenization & Lexicon Sentiment',
          subtitle: 'Text preprocessing & polarity score',
          summary: 'Clean text tokens, filter stop words, and compute lightweight sentiment polarity scores.',
          points: [
            'Lowercasing and punctuation stripping standardize tokens cleanly.',
            'Word frequency dictionaries mirror Bag-of-Words feature vectors.',
            'Compare positive vs negative lexicon matches to classify mood.'
          ],
          execLang: 'python',
          filename: 'nlp_sentiment.py',
          code: `import re\n\npos = {"great", "clean", "fast", "excellent", "love", "helpful"}\nneg = {"slow", "broken", "error", "confusing", "bad"}\n\nreviews = [\n    "This portal is fast, clean and helpful!",\n    "UI was slow and confusing at first."\n]\nfor text in reviews:\n    tokens = re.findall(r"[a-z]+", text.lower())\n    score = sum((1 if t in pos else (-1 if t in neg else 0)) for t in tokens)\n    label = "Positive" if score > 0 else ("Negative" if score < 0 else "Neutral")\n    print(f"[{label:8s} | score={score:+d}] {text}")\n`,
          stdin: ''
        },
        {
          id: 'data-6',
          title: 'Time-Series Moving Average & Anomaly Check',
          subtitle: 'Rolling window smoothing',
          summary: 'Smooth noisy time-series sensor streams (such as thermal hotspot counts) using K-period moving averages.',
          points: [
            'Rolling windows suppress high-frequency noise spikes.',
            'Large deviation from rolling average highlights candidate anomalies.',
            'Window size K trades lag responsiveness for smoothness.'
          ],
          execLang: 'python',
          filename: 'time_series.py',
          code: `series = [18, 20, 19, 21, 46, 22, 21]\nk = 3\nfor i in range(k - 1, len(series)):\n    window = series[i - k + 1 : i + 1]\n    ma = round(sum(window) / k, 2)\n    spike = " <-- ANOMALY!" if series[i] > ma * 1.4 else ""\n    print(f"Day {i+1}: val={series[i]:2d} | MA({k})={ma:5.2f}{spike}")\n`,
          stdin: ''
        }
      ]
    },

    tools: {
      skillGroup: 'tools',
      name: 'Developer Tools & Web Stacks',
      badge: '🛠️ Tools & Web',
      filename: 'web_stack.js',
      mode: 'JS / WEB',
      execLang: 'javascript',
      runtime: 'Browser JS Engine / Python',
      title: 'Developer Tools & Web Stacks Contents & IDE',
      subtitle: 'Practice Git branching logic, ES6 JavaScript, Node/Express middleware, React state updates, and Flask APIs.',
      topics: [
        {
          id: 'tools-1',
          title: 'JavaScript ES6+, Destructuring & Array Maps',
          subtitle: 'map, filter, reduce & spread',
          summary: 'Master modern ES6+ data transformations powering React components, Node APIs, and n8n scripts.',
          points: [
            'Use .filter() + .map() + .reduce() immutably instead of mutating arrays.',
            'Spread syntax { ...obj, updated: true } preserves prior properties.',
            'Template literals simplify dynamic string construction cleanly.'
          ],
          execLang: 'javascript',
          filename: 'es6_arrays.js',
          code: `const courses = [\n  { code: "CC", name: "Cloud Computing", credits: 4 },\n  { code: "DS", name: "Data Science", credits: 4 },\n  { code: "DSA", name: "Algorithms", credits: 3 }\n];\n\nconst fourCredit = courses.filter((c) => c.credits >= 4).map((c) => c.name);\nconst totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);\n\nconsole.log("4-Credit Subjects:", fourCredit.join(", "));\nconsole.log("Total Credits:", totalCredits);\n`,
          stdin: ''
        },
        {
          id: 'tools-2',
          title: 'Git Workflow & Commit History Simulator',
          subtitle: 'branch, stage, commit & merge',
          summary: 'Trace how Git creates branches as lightweight pointers over commits without losing work.',
          points: [
            'git checkout -b feature/ide isolates experiments cleanly from main.',
            'Atomic small commits keep git bisect and code review fast.',
            'Always check git status and run tests before pushing.'
          ],
          execLang: 'python',
          filename: 'git_sim.py',
          code: `branches = {"main": ["init", "add-profile"]}\nhead = "main"\n\n# Create feature branch\nbranches["feature/ide"] = list(branches["main"])\nhead = "feature/ide"\nbranches[head].append("add-skill-ide")\n\n# Merge back cleanly\nbranches["main"].extend([c for c in branches["feature/ide"] if c not in branches["main"]])\nprint("main commits:", branches["main"])\nprint("HEAD branch :", head)\n`,
          stdin: ''
        },
        {
          id: 'tools-3',
          title: 'Node.js / Express Middleware Pipeline',
          subtitle: 'Request -> Logger -> Auth -> Handler',
          summary: 'Simulate how Express.js chains middleware functions (req, res, next) to authenticate and handle API routes.',
          points: [
            'Every middleware inspects req and calls next() or short-circuits response.',
            'Centralized error middleware avoids repeating try/catch logic.',
            'Separate route validation from business logic.'
          ],
          execLang: 'javascript',
          filename: 'express_middleware.js',
          code: `function runPipeline(req, middlewares) {\n  let idx = 0;\n  const res = { status: 200, body: null };\n  function next() {\n    const fn = middlewares[idx++];\n    if (fn) fn(req, res, next);\n  }\n  next();\n  return res;\n}\n\nconst stack = [\n  (req, res, next) => { console.log("[LOG]", req.method, req.url); next(); },\n  (req, res, next) => { if (!req.token) { res.status = 401; res.body = "Unauthorized"; } else next(); },\n  (req, res) => { res.body = { ok: true, user: "Pradyumna" }; }\n];\n\nconsole.log("Result:", JSON.stringify(runPipeline({ method: "GET", url: "/api/profile", token: "valid" }, stack)));\n`,
          stdin: ''
        },
        {
          id: 'tools-4',
          title: 'React State & Immutable Reducer Pattern',
          subtitle: 'Action dispatch & pure state transitions',
          summary: 'Model predictable React UI updates using pure reducer functions (state, action) => newState.',
          points: [
            'Reducers must never mutate input state in place.',
            'Switch cleanly on action.type to handle ADD / TOGGLE / RESET actions.',
            'Predictable pure state makes components trivial to unit test.'
          ],
          execLang: 'javascript',
          filename: 'react_reducer.js',
          code: `function todoReducer(state, action) {\n  switch (action.type) {\n    case "ADD":\n      return [...state, { id: action.id, text: action.text, done: false }];\n    case "TOGGLE":\n      return state.map((item) => (item.id === action.id ? { ...item, done: !item.done } : item));\n    default:\n      return state;\n  }\n}\n\nlet state = [];\nstate = todoReducer(state, { type: "ADD", id: 1, text: "Deploy Vercel IDE" });\nstate = todoReducer(state, { type: "TOGGLE", id: 1 });\nconsole.log("Updated React State:", JSON.stringify(state));\n`,
          stdin: ''
        },
        {
          id: 'tools-5',
          title: 'Python Flask REST API Router Logic',
          subtitle: 'Route mapping & JSON responses',
          summary: 'Build clean REST endpoints returning HTTP status codes and validated JSON payloads in Python Flask.',
          points: [
            'Return 200 OK for reads, 201 Created for writes, and 400/404 for client errors.',
            'Validate incoming request fields before touching persistence.',
            'Keep endpoints idempotent where possible.'
          ],
          execLang: 'python',
          filename: 'flask_router.py',
          code: `import json\n\nroutes = {}\ndef route(path):\n    def decorator(fn):\n        routes[path] = fn\n        return fn\n    return decorator\n\n@route("/api/health")\ndef health():\n    return 200, {"status": "healthy", "service": "MBU Portal"}\n\nstatus, payload = routes["/api/health"]()\nprint(f"HTTP {status} ->", json.dumps(payload))\n`,
          stdin: ''
        },
        {
          id: 'tools-6',
          title: 'Webhook & JSON Payload Validation (n8n Style)',
          subtitle: 'Conditional routing for Telegram bot',
          summary: 'Inspect incoming webhook messages, parse commands cleanly, and route replies like the n8n Telegram bot project.',
          points: [
            'Always validate unknown payloads safely with optional chaining (?.).',
            'Dispatch command switches (/help, /status, fallback) cleanly.',
            'Log minimal diagnostic metadata without leaking tokens.'
          ],
          execLang: 'javascript',
          filename: 'webhook_router.js',
          code: `function routeTelegramWebhook(update) {\n  const text = (update?.message?.text || "").trim();\n  const user = update?.message?.from || "Student";\n  if (text === "/subjects") return \`Hi \${user}, open Cloud Computing or Data Science!\`;\n  if (text === "/profile") return \`Hi \${user}, Roll No: 24102A030078 | CGPA: 9.43\`;\n  return \`Hi \${user}, send /subjects or /profile.\`;\n}\n\nconsole.log(routeTelegramWebhook({ message: { from: "Pradyumna", text: "/subjects" } }));\nconsole.log(routeTelegramWebhook({ message: { from: "Pradyumna", text: "/profile" } }));\n`,
          stdin: ''
        }
      ]
    },

    certs: {
      skillGroup: 'certs',
      name: 'Industry Specializations & Content Creation',
      badge: '🏅 Mastery',
      filename: 'challenge.py',
      mode: 'PRACTICE SPRINT',
      execLang: 'python',
      runtime: 'Python 3.12 / Java / JS',
      title: 'Specializations & Content Creation Contents & IDE',
      subtitle: 'Practice challenges from Microsoft Python, Google Data Analytics, TechEd Telugu lessons, and hackathon engineering.',
      topics: [
        {
          id: 'cert-1',
          title: 'Microsoft Python: Decorators & Generators',
          subtitle: 'Memory-efficient lazy iteration',
          summary: 'Use Python yield generators to process streams lazily without buffering huge arrays into RAM.',
          points: [
            'Generators pause cleanly on yield and resume on next().',
            'Ideal for reading multi-gigabyte log or satellite CSV files.',
            'Generator expressions (x for x in seq) keep code crisp.'
          ],
          execLang: 'python',
          filename: 'generators.py',
          code: `def fibonacci_gen(limit):\n    a, b = 0, 1\n    for _ in range(limit):\n        yield a\n        a, b = b, a + b\n\nprint("Generated 10 Fibonacci terms:", list(fibonacci_gen(10)))\n`,
          stdin: ''
        },
        {
          id: 'cert-2',
          title: 'Google Data Analytics: KPI & Conversion Funnel',
          subtitle: 'Metric aggregation & conversion rate',
          summary: 'Turn raw event metrics into clean funnel conversion rates and actionable retention summaries.',
          points: [
            'Keep numerator and denominator units strictly aligned.',
            'Round presentation percentages consistently (2 decimal places).',
            'Guard against zero division on empty segments.'
          ],
          execLang: 'python',
          filename: 'funnel_kpi.py',
          code: `funnel = [("Visited Portal", 1200), ("Opened Skill Learn", 840), ("Ran IDE Code", 525), ("Completed Track", 210)]\n\nfor i, (stage, count) in enumerate(funnel):\n    conv = (count / funnel[0][1]) * 100\n    print(f"{i+1}. {stage:20s}: {count:4d} ({conv:5.1f}% of top)")\n`,
          stdin: ''
        },
        {
          id: 'cert-3',
          title: 'TechEd Telugu Lesson: Java Bubble vs Binary Search',
          subtitle: 'Visual teaching demo in Java',
          summary: 'Clean, teachable Java demonstration comparing linear scan steps vs O(log n) binary search halving.',
          points: [
            'Print step-by-step comparisons so learners can trace iterations.',
            'Binary search needs just ~10 steps for 1,000 items.',
            'Clarity beats clever one-liners in educational tutorials.'
          ],
          execLang: 'java',
          filename: 'TeachingSearch.java',
          code: `public class Main {\n    static int traceBinarySearch(int[] arr, int target) {\n        int low = 0, high = arr.length - 1, steps = 0;\n        while (low <= high) {\n            steps++;\n            int mid = low + (high - low) / 2;\n            System.out.println("Step " + steps + ": checking index " + mid + " (" + arr[mid] + ")");\n            if (arr[mid] == target) return mid;\n            if (arr[mid] < target) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {10, 22, 35, 48, 63, 77, 91};\n        int idx = traceBinarySearch(nums, 63);\n        System.out.println("Found 63 at index: " + idx);\n    }\n}\n`,
          stdin: ''
        },
        {
          id: 'cert-4',
          title: 'Agni Drishti ML Logic: Thermal Risk Classifier',
          subtitle: 'Decision threshold scoring prototype',
          summary: 'Model prototype rule scoring inspired by Agni Drishti thermal hotspot classification across industrial vs agricultural zones.',
          points: [
            'Combine brightness temperature, persistence, and OSM land-use tags.',
            'Multi-factor scoring gives explainable triage before heavy ML inference.',
            'Clear thresholds make alerts actionable for operators.'
          ],
          execLang: 'python',
          filename: 'agni_classifier.py',
          code: `hotspots = [\n    {"id": "HS-101", "temp_k": 378, "near_factory": True, "repeat_days": 4},\n    {"id": "HS-102", "temp_k": 318, "near_factory": False, "repeat_days": 1}\n]\n\nfor h in hotspots:\n    if h["near_factory"] and h["repeat_days"] >= 3:\n        cls = "Industrial Thermal Source (High Confidence)"\n    elif h["temp_k"] > 340:\n        cls = "Elevated Surface Anomaly"\n    else:\n        cls = "Transient / Agricultural Burn"\n    print(f"{h['id']}: {cls}")\n`,
          stdin: ''
        },
        {
          id: 'cert-5',
          title: 'GitHub Portfolio Quality & Clean Code Check',
          subtitle: 'Automated naming & doc lint check',
          summary: 'Verify codebase quality practices cleanly before publishing hackathon or portfolio repositories.',
          points: [
            'Include clear README setup steps, architecture overview, and screenshots.',
            'Keep functions small, focused, and free of unused dead variables.',
            'Test edge cases (empty lists, zero division, invalid inputs).'
          ],
          execLang: 'javascript',
          filename: 'repo_checklist.js',
          code: `const repoAudit = [\n  { item: "Clean README & Live Demo URL", pass: true },\n  { item: "No hardcoded API secrets", pass: true },\n  { item: "Consistent folder structure", pass: true },\n  { item: "Verified build passes cleanly", pass: true }\n];\n\nconst passed = repoAudit.filter((x) => x.pass).length;\nconst pct = Math.round((passed / repoAudit.length) * 100);\nconsole.log(\`Repository Readiness: \${pct}% (\${passed}/\${repoAudit.length} checks)\`);\n`,
          stdin: ''
        },
        {
          id: 'cert-6',
          title: 'Placement Sprint: Second Largest Element (O(n))',
          subtitle: 'Single-pass interview warmup in Python',
          summary: 'Classic placement coding problem solved in one O(n) pass with O(1) space and proper duplicate edge-case handling.',
          points: [
            'Handle arrays with fewer than 2 distinct elements cleanly.',
            'Avoid sorting O(n log n) when one linear pass suffices.',
            'Always dry-run duplicate max values like [9, 9, 5].'
          ],
          execLang: 'python',
          filename: 'second_largest.py',
          code: `def second_largest(nums):\n    first = second = float('-inf')\n    for n in nums:\n        if n > first:\n            second = first\n            first = n\n        elif first > n > second:\n            second = n\n    return None if second == float('-inf') else second\n\nfor case in [[12, 35, 1, 10, 34, 1], [9, 9, 5], [7, 7]]:\n    print(f"{case} -> Second Largest:", second_largest(case))\n`,
          stdin: ''
        }
      ]
    }
  };

  const SKILL_GROUP_TRACKS = {
    langs: ['java', 'python', 'c', 'cpp'],
    dsa: ['dsa'],
    cloud: ['cloud'],
    data: ['data'],
    tools: ['tools'],
    certs: ['certs']
  };

  let activeSkillGroup = 'langs';
  let activeTrackKey = null;
  let activeTopicIdx = 0;
  let lastLangKey = 'java';
  let pyodidePromise = null;
  let jscppPromise = null;
  let progressState = loadProgress();

  const skillTrackCards = document.querySelectorAll('.skill-track-card[data-skill-track]');
  const hoverMenuContainers = document.querySelectorAll('[data-hover-menu]');

  const overallPercentBadge = document.getElementById('overallPercentBadge');
  const overallProgressCount = document.getElementById('overallProgressCount');
  const overallProgressFill = document.getElementById('overallProgressFill');

  const workspaceEl = document.getElementById('langWorkspace');
  const wsBadgeEl = document.getElementById('langWsBadge');
  const wsTitleEl = document.getElementById('langWsTitle');
  const wsSubtitleEl = document.getElementById('langWsSubtitle');
  const wsPercentTextEl = document.getElementById('wsPercentText');
  const wsProgressFillEl = document.getElementById('wsProgressFill');
  const runtimeBadgeEl = document.getElementById('langRuntimeBadge');
  const closeWsBtn = document.getElementById('closeLangWorkspaceBtn');

  const topicListEl = document.getElementById('langTopicList');
  const topicsCountEl = document.getElementById('langTopicsCount');
  const wsMarkAllBtn = document.getElementById('wsMarkAllBtn');
  const wsResetProgressBtn = document.getElementById('wsResetProgressBtn');

  const lessonBadgeEl = document.getElementById('lessonTopicBadge');
  const lessonLangTagEl = document.getElementById('lessonLangTag');
  const lessonTitleEl = document.getElementById('lessonTopicTitle');
  const lessonSummaryEl = document.getElementById('lessonTopicSummary');
  const lessonPointsEl = document.getElementById('lessonKeyPoints');
  const markTopicCompleteBtn = document.getElementById('markTopicCompleteBtn');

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

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressState));
    } catch {
      // Ignore storage limits
    }
  }

  function countTrackStats(trackKey) {
    const track = TRACKS[trackKey];
    if (!track) return { done: 0, total: 0, pct: 0 };
    const total = track.topics.length;
    let done = 0;
    track.topics.forEach((t) => {
      if (progressState[t.id]) done += 1;
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function countSkillGroupStats(groupKey) {
    const keys = SKILL_GROUP_TRACKS[groupKey] || [];
    let done = 0;
    let total = 0;
    keys.forEach((k) => {
      const s = countTrackStats(k);
      done += s.done;
      total += s.total;
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function refreshAllProgressUI() {
    let grandDone = 0;
    let grandTotal = 0;

    // 1. Update each of the 6 Skill Group cards
    Object.keys(SKILL_GROUP_TRACKS).forEach((groupKey) => {
      const stats = countSkillGroupStats(groupKey);
      grandDone += stats.done;
      grandTotal += stats.total;

      const pill = document.querySelector(`[data-pct-skill="${groupKey}"]`);
      const bar = document.querySelector(`[data-bar-skill="${groupKey}"]`);
      const countEl = document.querySelector(`[data-count-skill="${groupKey}"]`);

      if (pill) {
        pill.textContent = `${stats.pct}%`;
        pill.classList.toggle('is-full', stats.pct === 100 && stats.total > 0);
      }
      if (bar) bar.style.width = `${stats.pct}%`;
      if (countEl) countEl.textContent = `${stats.done} / ${stats.total} completed`;
    });

    // 2. Update each Language sub-card & hover dropdown item (Java, Python, C, C++)
    ['java', 'python', 'c', 'cpp'].forEach((langKey) => {
      const stats = countTrackStats(langKey);
      document.querySelectorAll(`[data-pct-lang="${langKey}"]`).forEach((pill) => {
        pill.textContent = `${stats.pct}%`;
        pill.classList.toggle('is-full', stats.pct === 100 && stats.total > 0);
      });
      document.querySelectorAll(`[data-bar-lang="${langKey}"]`).forEach((bar) => {
        bar.style.width = `${stats.pct}%`;
      });
    });

    // 3. Update Overall Progress Banner
    const grandPct = grandTotal > 0 ? Math.round((grandDone / grandTotal) * 100) : 0;
    if (overallPercentBadge) overallPercentBadge.textContent = `${grandPct}%`;
    if (overallProgressCount) {
      overallProgressCount.textContent = `${grandDone} of ${grandTotal} lessons completed across 6 skills`;
    }
    if (overallProgressFill) overallProgressFill.style.width = `${grandPct}%`;

    // 4. Update Active Workspace Progress Bar + Mark Complete Button
    if (activeTrackKey && TRACKS[activeTrackKey]) {
      const wsStats = countTrackStats(activeTrackKey);
      if (wsPercentTextEl) {
        wsPercentTextEl.textContent = `${wsStats.pct}% (${wsStats.done}/${wsStats.total})`;
      }
      if (wsProgressFillEl) wsProgressFillEl.style.width = `${wsStats.pct}%`;

      const topic = TRACKS[activeTrackKey].topics[activeTopicIdx];
      if (topic && markTopicCompleteBtn) {
        const isDone = Boolean(progressState[topic.id]);
        markTopicCompleteBtn.classList.toggle('is-done', isDone);
        markTopicCompleteBtn.textContent = isDone ? '✓ Completed' : '○ Mark Complete';
      }
    }

    // 5. Re-render uniform hover menus with updated percentages & check badges
    renderHoverMenus();
  }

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

  function getActiveTopicRuntime(trackCfg, topic) {
    const execLang = topic.execLang || trackCfg.execLang;
    const filename = topic.filename || trackCfg.filename;
    const modeMap = {
      java: 'JAVA',
      python: 'PYTHON 3.12',
      c: 'C17 (GCC)',
      cpp: 'C++17 (GCC)',
      javascript: 'JAVASCRIPT'
    };
    return { execLang, filename, mode: modeMap[execLang] || trackCfg.mode };
  }

  function toggleTopicCompletion(topicId) {
    progressState[topicId] = !progressState[topicId];
    if (!progressState[topicId]) delete progressState[topicId];
    saveProgress();
    renderTopicList(activeTrackKey);
    highlightActiveTopicRow(activeTopicIdx);
    refreshAllProgressUI();
  }

  function highlightActiveTopicRow(idx) {
    topicListEl.querySelectorAll('.lang-topic-btn').forEach((btn, bIdx) => {
      btn.classList.toggle('active', bIdx === idx);
    });
  }

  function selectTopic(idx) {
    if (!activeTrackKey) return;
    const trackCfg = TRACKS[activeTrackKey];
    const topic = trackCfg.topics[idx] || trackCfg.topics[0];
    activeTopicIdx = idx;

    highlightActiveTopicRow(idx);

    const { filename, mode } = getActiveTopicRuntime(trackCfg, topic);
    lessonBadgeEl.textContent = `Topic ${idx + 1} of ${trackCfg.topics.length}`;
    lessonLangTagEl.textContent = `${trackCfg.name} • ${filename}`;
    lessonTitleEl.textContent = topic.title;
    lessonSummaryEl.textContent = topic.summary;

    lessonPointsEl.innerHTML = '';
    topic.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      lessonPointsEl.appendChild(li);
    });

    ideFilenameEl.textContent = filename;
    ideModeChipEl.textContent = mode;
    ideEditorEl.value = topic.code;
    ideStdinEl.value = topic.defaultStdin || topic.stdin || '';
    syncLineNumbers();
    refreshAllProgressUI();
    setExecStatus('', 'Ready');
    setOutput(`Loaded Topic ${idx + 1}: ${topic.title}\nClick "▶ Run Code" (or press Ctrl+Enter) to execute.`);
  }

  function renderTopicList(trackKey) {
    const trackCfg = TRACKS[trackKey];
    topicListEl.innerHTML = '';
    topicsCountEl.textContent = `${trackCfg.topics.length} Topics`;

    trackCfg.topics.forEach((topic, idx) => {
      const row = document.createElement('div');
      row.className = 'lang-topic-row';

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      const isChecked = Boolean(progressState[topic.id]);
      checkBtn.className = `topic-check-btn${isChecked ? ' checked' : ''}`;
      checkBtn.textContent = isChecked ? '✓' : '○';
      checkBtn.setAttribute('aria-label', `Mark ${topic.title} completed`);
      checkBtn.title = isChecked ? 'Completed (click to unmark)' : 'Mark topic completed';
      checkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleTopicCompletion(topic.id);
      });

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-topic-btn';
      btn.innerHTML = `<span class="topic-num">${idx + 1}</span><div class="topic-meta"><strong></strong><small></small></div>`;
      btn.querySelector('strong').textContent = topic.title;
      btn.querySelector('small').textContent = topic.subtitle;
      btn.addEventListener('click', () => selectTopic(idx));

      row.appendChild(checkBtn);
      row.appendChild(btn);
      topicListEl.appendChild(row);
    });
  }

  function renderHoverMenus() {
    hoverMenuContainers.forEach((container) => {
      const groupKey = container.dataset.hoverMenu;
      const inner = document.createElement('div');
      inner.className = 'lang-hover-menu-inner';

      const head = document.createElement('div');
      head.className = 'lang-hover-head';

      if (groupKey === 'langs') {
        head.textContent = 'Choose Language';
        inner.appendChild(head);

        ['java', 'python', 'c', 'cpp'].forEach((langKey) => {
          const cfg = TRACKS[langKey];
          const stats = countTrackStats(langKey);
          const item = document.createElement('button');
          item.type = 'button';
          item.className = `lang-hover-item${activeTrackKey === langKey ? ' active' : ''}`;
          item.setAttribute('role', 'menuitem');

          const iconEmoji = cfg.badge.split(' ')[0];
          item.innerHTML =
            `<span class="lang-hover-left"><span aria-hidden="true">${iconEmoji}</span><span><strong></strong><small></small></span></span>` +
            `<span class="pct-pill${stats.pct === 100 ? ' is-full' : ''}">${stats.pct}%</span>`;
          item.querySelector('strong').textContent = cfg.name;
          item.querySelector('small').textContent = `${cfg.filename} • ${cfg.topics.length} topics`;

          item.addEventListener('click', (e) => {
            e.stopPropagation();
            item.blur();
            openTrack(langKey, 0);
          });
          inner.appendChild(item);
        });
      } else {
        const cfg = TRACKS[groupKey];
        if (!cfg) return;
        head.textContent = `${cfg.name} Contents`;
        inner.appendChild(head);

        cfg.topics.forEach((topic, idx) => {
          const isDone = Boolean(progressState[topic.id]);
          const item = document.createElement('button');
          item.type = 'button';
          item.className = `lang-hover-item${activeTrackKey === groupKey && activeTopicIdx === idx ? ' active' : ''}`;
          item.setAttribute('role', 'menuitem');

          item.innerHTML =
            `<span class="lang-hover-left"><span class="hover-topic-num">${idx + 1}</span><span><strong></strong><small></small></span></span>` +
            `<span class="hover-done-badge${isDone ? ' is-done' : ''}">${isDone ? '✓ Done' : '○ Open'}</span>`;
          item.querySelector('strong').textContent = topic.title;
          item.querySelector('small').textContent = topic.subtitle;

          item.addEventListener('click', (e) => {
            e.stopPropagation();
            item.blur();
            openTrack(groupKey, idx);
          });
          inner.appendChild(item);
        });
      }

      container.innerHTML = '';
      container.appendChild(inner);
    });
  }

  function openTrack(trackKey, topicIdx = 0) {
    const trackCfg = TRACKS[trackKey];
    if (!trackCfg) return;
    activeTrackKey = trackKey;
    activeSkillGroup = trackCfg.skillGroup;
    if (['java', 'python', 'c', 'cpp'].includes(trackKey)) {
      lastLangKey = trackKey;
    }

    skillTrackCards.forEach((card) => {
      const isMatch = card.dataset.skillTrack === activeSkillGroup;
      card.classList.toggle('active', isMatch);
      card.setAttribute('aria-selected', String(isMatch));
    });

    wsBadgeEl.textContent = trackCfg.badge;
    wsTitleEl.textContent = trackCfg.title;
    wsSubtitleEl.textContent = trackCfg.subtitle;
    runtimeBadgeEl.textContent = trackCfg.runtime;

    renderTopicList(trackKey);
    selectTopic(topicIdx);

    workspaceEl.hidden = false;
    workspaceEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function selectSkillGroup(groupKey) {
    if (groupKey === 'langs') {
      openTrack(lastLangKey, 0);
      return;
    }
    openTrack(groupKey, 0);
  }

  function closeWorkspace() {
    activeTrackKey = null;
    workspaceEl.hidden = true;
    renderHoverMenus();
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

  function runJavaScriptInBrowser(code, stdinText) {
    const t0 = performance.now();
    const logs = [];
    const formatArg = (arg) => {
      if (typeof arg === 'string') return arg;
      try {
        return JSON.stringify(arg);
      } catch {
        return String(arg);
      }
    };
    const sandboxConsole = {
      log: (...args) => logs.push(args.map(formatArg).join(' ')),
      warn: (...args) => logs.push('[warn] ' + args.map(formatArg).join(' ')),
      error: (...args) => logs.push('[error] ' + args.map(formatArg).join(' '))
    };

    try {
      const fn = new Function('console', 'stdin', code);
      fn(sandboxConsole, stdinText);
      const ms = Math.max(1, Math.round(performance.now() - t0));
      setExecStatus('ok', `JS Engine • ${ms} ms`);
      setOutput(logs.join('\n') || '(Script executed cleanly with no console output.)', false);
    } catch (err) {
      const ms = Math.max(1, Math.round(performance.now() - t0));
      setExecStatus('err', `JS Error (${ms} ms)`);
      setOutput((logs.length ? logs.join('\n') + '\n' : '') + (err.message || String(err)), true);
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

  async function runCompiledLanguage(execLang, filename, runtimeLabel, code, stdinText) {
    setExecStatus('running', 'Compiling & Running...');
    setOutput(`Compiling ${filename}...`);
    const t0 = performance.now();

    const remote = await tryRemoteCompiler(execLang, code, stdinText);
    if (remote && (remote.stdout !== undefined || remote.stderr !== undefined || remote.compileError !== undefined)) {
      const ms = Math.round(performance.now() - t0);
      const errText = [remote.compileError, remote.stderr].filter(Boolean).join('\n').trim();
      const outText = (remote.stdout || '').trim();
      if (remote.ok === false || (errText && !outText)) {
        setExecStatus('err', `${remote.engine || 'Compiler'} Error (${ms} ms)`);
        setOutput(errText || outText || 'Compilation failed.', true);
      } else {
        setExecStatus('ok', `${remote.engine || runtimeLabel} • ${ms} ms`);
        const combined = outText + (errText ? `\n[stderr]\n${errText}` : '');
        setOutput(combined || '(Program exited cleanly with no output.)', false);
      }
      return;
    }

    if (execLang === 'c' || execLang === 'cpp') {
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
          `Tip: Full GCC C++17 STL headers compile automatically on the live Vercel portal (/api/compile).`,
          true
        );
        return;
      }
    }

    const ms = Math.round(performance.now() - t0);
    setExecStatus('err', `JDK Server Needed (${ms} ms)`);
    setOutput(
      `OpenJDK compilation runs via the live Vercel serverless endpoint (/api/compile).\n` +
      `On a local static server, Python 3.12 (WASM), JavaScript, and basic C/C++ run directly in-browser.`,
      true
    );
  }

  async function handleRun() {
    if (!activeTrackKey) return;
    const trackCfg = TRACKS[activeTrackKey];
    const topic = trackCfg.topics[activeTopicIdx] || trackCfg.topics[0];
    const { execLang, filename } = getActiveTopicRuntime(trackCfg, topic);
    const code = ideEditorEl.value;
    const stdinText = ideStdinEl.value;
    ideRunBtn.disabled = true;

    try {
      if (execLang === 'python') {
        await runPythonInBrowser(code, stdinText);
      } else if (execLang === 'javascript') {
        runJavaScriptInBrowser(code, stdinText);
      } else {
        await runCompiledLanguage(execLang, filename, trackCfg.runtime, code, stdinText);
      }
    } catch (err) {
      setExecStatus('err', 'Execution Failed');
      setOutput(err.message || String(err), true);
    } finally {
      ideRunBtn.disabled = false;
    }
  }

  skillTrackCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.blur();
      selectSkillGroup(card.dataset.skillTrack);
    });
  });

  closeWsBtn?.addEventListener('click', closeWorkspace);

  markTopicCompleteBtn?.addEventListener('click', () => {
    if (!activeTrackKey) return;
    const topic = TRACKS[activeTrackKey].topics[activeTopicIdx];
    if (topic) toggleTopicCompletion(topic.id);
  });

  wsMarkAllBtn?.addEventListener('click', () => {
    if (!activeTrackKey) return;
    TRACKS[activeTrackKey].topics.forEach((t) => {
      progressState[t.id] = true;
    });
    saveProgress();
    renderTopicList(activeTrackKey);
    highlightActiveTopicRow(activeTopicIdx);
    refreshAllProgressUI();
  });

  wsResetProgressBtn?.addEventListener('click', () => {
    if (!activeTrackKey) return;
    TRACKS[activeTrackKey].topics.forEach((t) => {
      delete progressState[t.id];
    });
    saveProgress();
    renderTopicList(activeTrackKey);
    highlightActiveTopicRow(activeTopicIdx);
    refreshAllProgressUI();
  });

  ideResetBtn?.addEventListener('click', () => {
    if (!activeTrackKey) return;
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

  refreshAllProgressUI();
})();
