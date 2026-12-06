export const collectionsPaper = {
  id: "collections-paper",
  day: "Day 7",
  title: "Collections Master (List • Set • Map • Queue)",
  subtitle: "Continuous Evaluation 2 (L16–L25) • 25 MCQs + 15 Java Coding Quests",
  totalMarks: 115,
  passingMarks: 46,
  examDate: "CE-2 Prep: L16–L25",
  instructions: [
    "Contains 40 Questions: 25 Rapid MCQs (1 Mark each) + 15 Java Coding Problems (5 & 10 Marks).",
    "Covers List (ArrayList, LinkedList), Set (HashSet, LinkedHashSet, TreeSet), Map (HashMap, LinkedHashMap, TreeMap).",
    "Includes Queue, Deque, PriorityQueue, Iterator/ListIterator, Comparable/Comparator & Collections utility methods.",
    "All Java coding test cases are 100% visible and executed in parallel."
  ],
  questions: [
    // ==================== SECTION A: 25 MCQs (1 Mark each) ====================
    {
      id: 1001,
      paperId: "collections-paper",
      number: "Q1",
      type: "mcq",
      title: "ArrayList vs LinkedList Access",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 1,
      tagline: "Choosing between ArrayList and LinkedList for random index reads.",
      concept: "Time complexity of get(index) in List implementations",
      statement: "An application stores 100,000 student records and performs frequent random lookups using list.get(index) with very rare insertions in the middle. Which collection is most appropriate and what is its get(index) complexity?",
      options: [
        "ArrayList — O(1) random access",
        "LinkedList — O(1) random access",
        "ArrayList — O(n) random access",
        "LinkedList — O(log n) random access"
      ],
      correctAnswer: "ArrayList — O(1) random access",
      explanation: "ArrayList is backed by a contiguous dynamic array, giving O(1) index access, whereas LinkedList must traverse nodes in O(n)."
    },
    {
      id: 1002,
      paperId: "collections-paper",
      number: "Q2",
      type: "mcq",
      title: "LinkedList Interfaces",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 1,
      tagline: "Interfaces implemented by java.util.LinkedList.",
      concept: "List and Deque dual implementation",
      statement: "Which pair of core Collection interfaces does java.util.LinkedList implement directly?",
      options: [
        "List and Deque",
        "List and Set",
        "Set and Queue",
        "SortedSet and List"
      ],
      correctAnswer: "List and Deque",
      explanation: "LinkedList implements both List<E> and Deque<E> (which extends Queue<E>), supporting both indexed operations and double-ended queue operations."
    },
    {
      id: 1003,
      paperId: "collections-paper",
      number: "Q3",
      type: "mcq",
      title: "List.remove() Overload Trap",
      category: "ArrayList & LinkedList",
      difficulty: "Medium",
      marks: 1,
      tagline: "Classic Java exam trap with ArrayList<Integer>.remove().",
      concept: "remove(int index) vs remove(Object o)",
      statement: "What is the output of the following Java code?",
      codeSnippet: `List<Integer> list = new ArrayList<>(Arrays.asList(10, 20, 30, 40));
list.remove(2);
System.out.println(list);`,
      options: [
        "[10, 20, 40]",
        "[10, 30, 40]",
        "[10, 20, 30]",
        "IndexOutOfBoundsException"
      ],
      correctAnswer: "[10, 20, 40]",
      explanation: "Passing primitive int 2 calls remove(int index), removing the element at index 2 (which is 30). To remove value 2, use Integer.valueOf(2)."
    },
    {
      id: 1004,
      paperId: "collections-paper",
      number: "Q4",
      type: "mcq",
      title: "ArrayList vs LinkedList Insertions",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 1,
      tagline: "When LinkedList outperforms ArrayList.",
      concept: "Head/tail insertion and deletion without array shifting",
      statement: "Which operation is O(1) in LinkedList (using addFirst/removeFirst) but O(n) in ArrayList?",
      options: [
        "Inserting or deleting at index 0",
        "Accessing an element at index n/2",
        "Appending at the end when capacity is available",
        "Checking size() of the list"
      ],
      correctAnswer: "Inserting or deleting at index 0",
      explanation: "ArrayList shifts all subsequent elements right/left on index 0 insertion/removal (O(n)), while LinkedList only updates head pointers (O(1))."
    },
    {
      id: 1005,
      paperId: "collections-paper",
      number: "Q5",
      type: "mcq",
      title: "HashSet Contract",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 1,
      tagline: "How HashSet detects duplicate objects.",
      concept: "hashCode() and equals() contract in HashSet",
      statement: "Which two methods of an object does HashSet rely on to prevent duplicate elements?",
      options: [
        "hashCode() and equals()",
        "compareTo() and toString()",
        "compare() and clone()",
        "equals() and compareTo()"
      ],
      correctAnswer: "hashCode() and equals()",
      explanation: "HashSet is backed by a HashMap. It uses hashCode() to find the bucket and equals() to check equality inside the bucket."
    },
    {
      id: 1006,
      paperId: "collections-paper",
      number: "Q6",
      type: "mcq",
      title: "Choosing the Right Set",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 1,
      tagline: "Use-case selection among HashSet, LinkedHashSet, and TreeSet.",
      concept: "Insertion-order preservation with uniqueness",
      statement: "You need to store unique user login IDs in the exact order they first logged in, with O(1) lookup time. Which Set should you choose?",
      options: [
        "LinkedHashSet",
        "HashSet",
        "TreeSet",
        "ArrayList"
      ],
      correctAnswer: "LinkedHashSet",
      explanation: "LinkedHashSet combines a hash table (O(1) lookup, unique elements) with a doubly-linked list to preserve insertion order."
    },
    {
      id: 1007,
      paperId: "collections-paper",
      number: "Q7",
      type: "mcq",
      title: "TreeSet Null Trap",
      category: "TreeSet",
      difficulty: "Medium",
      marks: 1,
      tagline: "Behavior of null insertion in TreeSet vs HashSet.",
      concept: "TreeSet comparison requirement and NullPointerException",
      statement: "What happens when you execute the following snippet?",
      codeSnippet: `Set<String> set = new TreeSet<>();
set.add("Java");
set.add(null);
System.out.println(set);`,
      options: [
        "Throws NullPointerException at runtime",
        "Prints [null, Java]",
        "Prints [Java, null]",
        "Compile-time error"
      ],
      correctAnswer: "Throws NullPointerException at runtime",
      explanation: "TreeSet compares elements using compareTo()/Comparator during insertion. Comparing null throws NullPointerException."
    },
    {
      id: 1008,
      paperId: "collections-paper",
      number: "Q8",
      type: "mcq",
      title: "TreeSet Navigable Methods",
      category: "TreeSet",
      difficulty: "Medium",
      marks: 1,
      tagline: "Using ceiling() and higher() on TreeSet.",
      concept: "NavigableSet ceiling vs higher",
      statement: "Given TreeSet<Integer> ts = new TreeSet<>(Arrays.asList(10, 20, 30, 40)); what does ts.ceiling(20) + \" \" + ts.higher(20) print?",
      options: [
        "20 30",
        "30 30",
        "20 20",
        "10 30"
      ],
      correctAnswer: "20 30",
      explanation: "ceiling(x) returns the least element >= x (20), while higher(x) returns the least element strictly > x (30)."
    },
    {
      id: 1009,
      paperId: "collections-paper",
      number: "Q9",
      type: "mcq",
      title: "HashSet Duplicate Return Value",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 1,
      tagline: "Return type and value of Set.add().",
      concept: "Boolean return value of Set.add()",
      statement: "What does the following code print?",
      codeSnippet: `Set<String> s = new HashSet<>();
System.out.print(s.add("A") + " ");
System.out.print(s.add("B") + " ");
System.out.print(s.add("A"));`,
      options: [
        "true true false",
        "true true true",
        "true false true",
        "Throws IllegalArgumentException"
      ],
      correctAnswer: "true true false",
      explanation: "Set.add() returns true if the element was not already present, and false if it was a duplicate."
    },
    {
      id: 1010,
      paperId: "collections-paper",
      number: "Q10",
      type: "mcq",
      title: "HashMap put() Return Value",
      category: "HashMap & LinkedHashMap",
      difficulty: "Medium",
      marks: 1,
      tagline: "What map.put(k, v) returns when key already exists.",
      concept: "HashMap put semantics",
      statement: "What is printed by the following code?",
      codeSnippet: `Map<String, Integer> map = new HashMap<>();
System.out.print(map.put("K", 10) + " ");
System.out.print(map.put("K", 25));`,
      options: [
        "null 10",
        "10 25",
        "null 25",
        "true false"
      ],
      correctAnswer: "null 10",
      explanation: "Map.put() returns the previous value associated with the key, or null if there was no mapping before."
    },
    {
      id: 1011,
      paperId: "collections-paper",
      number: "Q11",
      type: "mcq",
      title: "HashMap Null Keys & Values",
      category: "HashMap & LinkedHashMap",
      difficulty: "Easy",
      marks: 1,
      tagline: "Null support in HashMap vs TreeMap.",
      concept: "Null allowances across Map implementations",
      statement: "Which statement is TRUE regarding null keys in Java Map implementations?",
      options: [
        "HashMap and LinkedHashMap allow 1 null key; TreeMap throws NullPointerException",
        "HashMap allows multiple null keys; TreeMap allows 1 null key",
        "None of HashMap, LinkedHashMap, or TreeMap allow null keys",
        "TreeMap allows 1 null key if it is the first entry"
      ],
      correctAnswer: "HashMap and LinkedHashMap allow 1 null key; TreeMap throws NullPointerException",
      explanation: "HashMap and LinkedHashMap permit one null key and multiple null values. TreeMap forbids null keys in natural ordering."
    },
    {
      id: 1012,
      paperId: "collections-paper",
      number: "Q12",
      type: "mcq",
      title: "LinkedHashMap Access Order",
      category: "HashMap & LinkedHashMap",
      difficulty: "Hard",
      marks: 1,
      tagline: "How LinkedHashMap supports LRU caches.",
      concept: "LinkedHashMap(capacity, loadFactor, accessOrder)",
      statement: "What does the following code output?",
      codeSnippet: `Map<Integer, String> m = new LinkedHashMap<>(16, 0.75f, true);
m.put(1, "A");
m.put(2, "B");
m.put(3, "C");
m.get(1);
System.out.println(m.keySet());`,
      options: [
        "[2, 3, 1]",
        "[1, 2, 3]",
        "[3, 2, 1]",
        "[1, 3, 2]"
      ],
      correctAnswer: "[2, 3, 1]",
      explanation: "Passing accessOrder=true makes LinkedHashMap move any accessed key (via get or put) to the end (most recently used position)."
    },
    {
      id: 1013,
      paperId: "collections-paper",
      number: "Q13",
      type: "mcq",
      title: "TreeMap Key Ordering",
      category: "TreeMap",
      difficulty: "Easy",
      marks: 1,
      tagline: "How entries are ordered inside a TreeMap.",
      concept: "TreeMap Red-Black Tree sorting by keys",
      statement: "A TreeMap stores entries sorted by:",
      options: [
        "Keys in ascending natural order (or custom Comparator)",
        "Values in ascending order",
        "Insertion order of keys",
        "Hash code of keys"
      ],
      correctAnswer: "Keys in ascending natural order (or custom Comparator)",
      explanation: "TreeMap implements NavigableMap/SortedMap and always keeps keys sorted in O(log n) using a Red-Black Tree."
    },
    {
      id: 1014,
      paperId: "collections-paper",
      number: "Q14",
      type: "mcq",
      title: "Map getOrDefault & merge",
      category: "HashMap & LinkedHashMap",
      difficulty: "Medium",
      marks: 1,
      tagline: "Clean frequency counting with Map methods.",
      concept: "Map.merge() and getOrDefault()",
      statement: "What is the output of this code?",
      codeSnippet: `Map<String, Integer> freq = new TreeMap<>();
for (String s : new String[]{"b", "a", "b", "c", "a"}) {
    freq.merge(s, 1, Integer::sum);
}
System.out.println(freq);`,
      options: [
        "{a=2, b=2, c=1}",
        "{b=2, a=2, c=1}",
        "{a=1, b=1, c=1}",
        "{c=1, b=2, a=2}"
      ],
      correctAnswer: "{a=2, b=2, c=1}",
      explanation: "merge(k, 1, Integer::sum) initializes missing keys to 1 and sums existing counts. TreeMap sorts keys alphabetically: a, b, c."
    },
    {
      id: 1015,
      paperId: "collections-paper",
      number: "Q15",
      type: "mcq",
      title: "Queue Safe vs Exception Methods",
      category: "Queue & PriorityQueue",
      difficulty: "Easy",
      marks: 1,
      tagline: "poll() vs remove() and peek() vs element() on empty Queue.",
      concept: "Queue interface return-null vs throw-exception pairs",
      statement: "On an empty Queue<Integer> q, what do q.poll() and q.remove() do respectively?",
      options: [
        "poll() returns null; remove() throws NoSuchElementException",
        "Both return null",
        "poll() throws NoSuchElementException; remove() returns null",
        "Both throw NullPointerException"
      ],
      correctAnswer: "poll() returns null; remove() throws NoSuchElementException",
      explanation: "In Queue, offer/poll/peek return special values (false/null) on failure, while add/remove/element throw exceptions."
    },
    {
      id: 1016,
      paperId: "collections-paper",
      number: "Q16",
      type: "mcq",
      title: "PriorityQueue Heap Order",
      category: "Queue & PriorityQueue",
      difficulty: "Medium",
      marks: 1,
      tagline: "Default PriorityQueue ordering in Java.",
      concept: "Min-Heap behavior of PriorityQueue",
      statement: "What is the output of the following code?",
      codeSnippet: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(30); pq.add(10); pq.add(20); pq.add(5);
while (!pq.isEmpty()) {
    System.out.print(pq.poll() + " ");
}`,
      options: [
        "5 10 20 30",
        "30 20 10 5",
        "30 10 20 5",
        "5 20 10 30"
      ],
      correctAnswer: "5 10 20 30",
      explanation: "Java's PriorityQueue is a Min-Heap by default, so poll() always removes and returns the smallest element first."
    },
    {
      id: 1017,
      paperId: "collections-paper",
      number: "Q17",
      type: "mcq",
      title: "ArrayDeque Null & Stack Use",
      category: "Queue & PriorityQueue",
      difficulty: "Medium",
      marks: 1,
      tagline: "Why ArrayDeque is preferred over java.util.Stack.",
      concept: "ArrayDeque properties and null restriction",
      statement: "Which statement about ArrayDeque is FALSE?",
      options: [
        "ArrayDeque allows null elements to be inserted",
        "ArrayDeque is faster than Stack when used as a LIFO stack",
        "ArrayDeque is faster than LinkedList when used as a FIFO queue",
        "ArrayDeque can insert and remove from both ends in amortized O(1)"
      ],
      correctAnswer: "ArrayDeque allows null elements to be inserted",
      explanation: "ArrayDeque strictly prohibits null elements (throws NullPointerException) because null is used as a sentinel return value by poll()/peek()."
    },
    {
      id: 1018,
      paperId: "collections-paper",
      number: "Q18",
      type: "mcq",
      title: "Iterator vs ListIterator",
      category: "Iterator & ListIterator",
      difficulty: "Easy",
      marks: 1,
      tagline: "Capabilities of ListIterator over Iterator.",
      concept: "Bidirectional traversal and modification",
      statement: "Which capability is available in ListIterator but NOT in Iterator?",
      options: [
        "Traversing backward (hasPrevious/previous) and modifying elements with set()/add()",
        "Removing the current element during traversal with remove()",
        "Checking if another element exists with hasNext()",
        "Iterating over a HashSet"
      ],
      correctAnswer: "Traversing backward (hasPrevious/previous) and modifying elements with set()/add()",
      explanation: "Iterator supports forward traversal + remove() across any Collection. ListIterator only works on Lists and adds backward traversal, indices, set(), and add()."
    },
    {
      id: 1019,
      paperId: "collections-paper",
      number: "Q19",
      type: "mcq",
      title: "ConcurrentModificationException Trap",
      category: "Iterator & ListIterator",
      difficulty: "Medium",
      marks: 1,
      tagline: "Modifying a collection inside a for-each loop.",
      concept: "Fail-fast iterators vs Iterator.remove()",
      statement: "What happens when this code runs?",
      codeSnippet: `List<Integer> nums = new ArrayList<>(Arrays.asList(1, 2, 3, 4));
for (Integer n : nums) {
    if (n % 2 == 0) nums.remove(n);
}`,
      options: [
        "Throws ConcurrentModificationException",
        "Prints nothing and leaves [1, 3]",
        "Leaves [1, 2, 3]",
        "Compile-time error"
      ],
      correctAnswer: "Throws ConcurrentModificationException",
      explanation: "Calling list.remove() directly inside an enhanced for-loop modifies modCount without updating the iterator's expectedModCount, triggering ConcurrentModificationException. Use Iterator.remove() or removeIf()."
    },
    {
      id: 1020,
      paperId: "collections-paper",
      number: "Q20",
      type: "mcq",
      title: "Comparable vs Comparator",
      category: "Comparable & Comparator",
      difficulty: "Easy",
      marks: 1,
      tagline: "Package, method name, and purpose difference.",
      concept: "Natural ordering vs custom external ordering",
      statement: "Which difference between Comparable and Comparator is CORRECT?",
      options: [
        "Comparable defines compareTo(T o) inside the class; Comparator defines compare(T a, T b) externally",
        "Comparable is in java.util; Comparator is in java.lang",
        "Comparable allows multiple sorting sequences; Comparator allows only one",
        "Comparator modifies the original entity class source code"
      ],
      correctAnswer: "Comparable defines compareTo(T o) inside the class; Comparator defines compare(T a, T b) externally",
      explanation: "Comparable (java.lang) provides single natural ordering via compareTo(T). Comparator (java.util) provides multiple external sort strategies via compare(T, T)."
    },
    {
      id: 1021,
      paperId: "collections-paper",
      number: "Q21",
      type: "mcq",
      title: "Comparator Return Convention",
      category: "Comparable & Comparator",
      difficulty: "Medium",
      marks: 1,
      tagline: "Sorting descending without overflow bugs.",
      concept: "Comparator.compare(a, b) sign convention",
      statement: "To sort a List<Student> in DESCENDING order of marks using Comparator, which expression is correct and safe?",
      options: [
        "(a, b) -> Integer.compare(b.marks, a.marks)",
        "(a, b) -> Integer.compare(a.marks, b.marks)",
        "(a, b) -> a.marks == b.marks",
        "(a, b) -> a.marks > b.marks ? 1 : -1"
      ],
      correctAnswer: "(a, b) -> Integer.compare(b.marks, a.marks)",
      explanation: "Returning negative when b < a (i.e. a > b) places larger marks first. Using Integer.compare(b.marks, a.marks) also avoids integer overflow."
    },
    {
      id: 1022,
      paperId: "collections-paper",
      number: "Q22",
      type: "mcq",
      title: "Collections.binarySearch Prerequisite",
      category: "Collections Utilities",
      difficulty: "Medium",
      marks: 1,
      tagline: "Critical precondition before calling binarySearch.",
      concept: "Collections.binarySearch behavior and negative insertion point",
      statement: "Given sorted list [10, 20, 30, 40], what does Collections.binarySearch(list, 25) return?",
      options: [
        "-3",
        "-2",
        "2",
        "-1"
      ],
      correctAnswer: "-3",
      explanation: "When not found, binarySearch returns (-(insertion point) - 1). 25 would be inserted at index 2, so it returns -(2) - 1 = -3."
    },
    {
      id: 1023,
      paperId: "collections-paper",
      number: "Q23",
      type: "mcq",
      title: "Collections.frequency & disjoint",
      category: "Collections Utilities",
      difficulty: "Easy",
      marks: 1,
      tagline: "Built-in utility methods in java.util.Collections.",
      concept: "Collections.disjoint() semantics",
      statement: "What does Collections.disjoint(c1, c2) return?",
      options: [
        "true if c1 and c2 have NO elements in common",
        "true if c1 and c2 have at least one element in common",
        "A new List containing elements present in c1 but not c2",
        "The number of distinct elements across c1 and c2"
      ],
      correctAnswer: "true if c1 and c2 have NO elements in common",
      explanation: "Collections.disjoint(c1, c2) returns true if the two specified collections have no elements in common."
    },
    {
      id: 1024,
      paperId: "collections-paper",
      number: "Q24",
      type: "mcq",
      title: "Collections.unmodifiableList Trap",
      category: "Collections Utilities",
      difficulty: "Medium",
      marks: 1,
      tagline: "Read-only wrapper view vs copy behavior.",
      concept: "UnsupportedOperationException & backing list reflection",
      statement: "What happens when you run this code?",
      codeSnippet: `List<String> base = new ArrayList<>(Arrays.asList("A", "B"));
List<String> ro = Collections.unmodifiableList(base);
base.add("C");
System.out.println(ro.size());`,
      options: [
        "3 (changes to base reflect in the unmodifiable view)",
        "2 (unmodifiableList creates an independent copy)",
        "Throws UnsupportedOperationException on base.add(\"C\")",
        "Throws ConcurrentModificationException on ro.size()"
      ],
      correctAnswer: "3 (changes to base reflect in the unmodifiable view)",
      explanation: "Collections.unmodifiableList(base) returns a read-only wrapper view over base, not a copy. Mutating ro throws UnsupportedOperationException, but mutating base is visible through ro."
    },
    {
      id: 1025,
      paperId: "collections-paper",
      number: "Q25",
      type: "mcq",
      title: "TreeSet Custom Object Sorting",
      category: "Comparable & Comparator",
      difficulty: "Medium",
      marks: 1,
      tagline: "Inserting a user-defined class into TreeSet without Comparable/Comparator.",
      concept: "ClassCastException in TreeSet/TreeMap",
      statement: "Suppose class Book { int id; } does NOT implement Comparable. What happens when you add two Book objects to new TreeSet<Book>() without passing a Comparator?",
      options: [
        "Throws ClassCastException at runtime",
        "Sorts automatically by memory address",
        "Maintains insertion order",
        "Compile-time error on new TreeSet<Book>()"
      ],
      correctAnswer: "Throws ClassCastException at runtime",
      explanation: "TreeSet attempts to cast keys to Comparable at runtime when no Comparator is provided, throwing ClassCastException."
    },

    // ==================== SECTION B: 15 CODING PROBLEMS ====================
    {
      id: 1026,
      paperId: "collections-paper",
      number: "Q26",
      type: "coding",
      title: "ArrayList Filter & Deduplicate",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: filterAndUnique(ArrayList<Integer> list, int minVal) complete karna.",
      concept: "ArrayList traversal, filtering >= minVal, preserving first-seen order without duplicates",
      statement: "Given an `ArrayList<Integer>` and an integer `minVal`, build and return a new `ArrayList<Integer>` containing only elements `>= minVal`, with duplicates removed while preserving the order of their first appearance.\n\nIf no element qualifies, return an empty list `[]`.",
      sampleInput: "7\n5 12 8 12 3 20 8\n8",
      sampleOutput: "[12, 8, 20]",
      constraints: "1 <= N <= 10^5",
      methodSignature: "static ArrayList<Integer> filterAndUnique(ArrayList<Integer> list, int minVal)",
      prefixCode: `import java.util.*;

public class Main {
    static ArrayList<Integer> filterAndUnique(ArrayList<Integer> list, int minVal) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        ArrayList<Integer> res = new ArrayList<>();
        return res;`,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        int minVal = sc.nextInt();
        System.out.println(filterAndUnique(list, minVal));
    }
}`,
      referenceSolution: `        ArrayList<Integer> res = new ArrayList<>();
        Set<Integer> seen = new HashSet<>();
        for (int val : list) {
            if (val >= minVal && seen.add(val)) {
                res.add(val);
            }
        }
        return res;`,
      testcases: [
        { id: 1, input: "7\n5 12 8 12 3 20 8\n8", expectedOutput: "[12, 8, 20]", isHidden: false, explanation: "Keeps >= 8 in first-seen order" },
        { id: 2, input: "5\n1 2 3 4 5\n10", expectedOutput: "[]", isHidden: false, explanation: "No element >= 10" },
        { id: 3, input: "6\n-5 -2 -5 0 -2 4\n-2", expectedOutput: "[-2, 0, 4]", isHidden: false, explanation: "Handles negative thresholds" }
      ]
    },
    {
      id: 1027,
      paperId: "collections-paper",
      number: "Q27",
      type: "coding",
      title: "LinkedList Front-Back Ops",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: LinkedList mein ADD_FIRST, ADD_LAST, REM_FIRST, REM_LAST commands execute karna.",
      concept: "LinkedList deque operations (addFirst, addLast, pollFirst, pollLast)",
      statement: "Simulate a task buffer using `LinkedList<String>` given `Q` operations:\n- `AF <item>` : add `<item>` to the front\n- `AL <item>` : add `<item>` to the end\n- `RF` : remove from the front (ignore if empty)\n- `RL` : remove from the end (ignore if empty)\n\nPrint the final `LinkedList` (using `System.out.println(list)`).",
      sampleInput: "6\nAL A\nAF B\nAL C\nAF D\nRF\nRL",
      sampleOutput: "[B, A]",
      constraints: "1 <= Q <= 10^4",
      methodSignature: "static void processCommands(Scanner sc, int q)",
      prefixCode: `import java.util.*;

public class Main {
    static void processCommands(Scanner sc, int q) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        LinkedList<String> list = new LinkedList<>();
        System.out.println(list);`,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int q = sc.nextInt();
        processCommands(sc, q);
    }
}`,
      referenceSolution: `        LinkedList<String> list = new LinkedList<>();
        for (int i = 0; i < q; i++) {
            String cmd = sc.next();
            if (cmd.equals("AF")) list.addFirst(sc.next());
            else if (cmd.equals("AL")) list.addLast(sc.next());
            else if (cmd.equals("RF")) list.pollFirst();
            else if (cmd.equals("RL")) list.pollLast();
        }
        System.out.println(list);`,
      testcases: [
        { id: 1, input: "6\nAL A\nAF B\nAL C\nAF D\nRF\nRL", expectedOutput: "[B, A]", isHidden: false, explanation: "Standard front/back sequence" },
        { id: 2, input: "4\nRF\nRL\nAF X\nAL Y", expectedOutput: "[X, Y]", isHidden: false, explanation: "Removing from empty list is safely ignored" },
        { id: 3, input: "3\nAL 1\nRF\nRL", expectedOutput: "[]", isHidden: false, explanation: "Ends empty" }
      ]
    },
    {
      id: 1028,
      paperId: "collections-paper",
      number: "Q28",
      type: "coding",
      title: "HashSet Common & Only-First",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Do arrays ka sorted intersection aur difference (A - B) print karna.",
      concept: "HashSet intersection (retainAll) and difference (removeAll) + TreeSet sorting",
      statement: "Given two integer arrays `A` (size `n`) and `B` (size `m`), print two lines:\n1. `Common: ` followed by sorted unique elements present in both `A` and `B` (or `None` if empty).\n2. `OnlyA: ` followed by sorted unique elements present in `A` but NOT in `B` (or `None` if empty).",
      sampleInput: "5\n4 2 7 2 9\n4\n9 5 2 8",
      sampleOutput: "Common: 2 9\nOnlyA: 4 7",
      constraints: "1 <= n, m <= 10^5",
      methodSignature: "static void analyzeSets(int[] a, int[] b)",
      prefixCode: `import java.util.*;

public class Main {
    static void analyzeSets(int[] a, int[] b) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        analyzeSets(a, b);
    }
}`,
      referenceSolution: `        Set<Integer> setB = new HashSet<>();
        for (int x : b) setB.add(x);
        TreeSet<Integer> common = new TreeSet<>();
        TreeSet<Integer> onlyA = new TreeSet<>();
        for (int x : a) {
            if (setB.contains(x)) common.add(x);
            else onlyA.add(x);
        }
        System.out.print("Common:");
        if (common.isEmpty()) System.out.println(" None");
        else {
            for (int x : common) System.out.print(" " + x);
            System.out.println();
        }
        System.out.print("OnlyA:");
        if (onlyA.isEmpty()) System.out.println(" None");
        else {
            for (int x : onlyA) System.out.print(" " + x);
            System.out.println();
        }`,
      testcases: [
        { id: 1, input: "5\n4 2 7 2 9\n4\n9 5 2 8", expectedOutput: "Common: 2 9\nOnlyA: 4 7", isHidden: false, explanation: "Standard overlap" },
        { id: 2, input: "3\n1 2 3\n3\n4 5 6", expectedOutput: "Common: None\nOnlyA: 1 2 3", isHidden: false, explanation: "Disjoint sets" },
        { id: 3, input: "3\n5 5 1\n2\n1 5", expectedOutput: "Common: 1 5\nOnlyA: None", isHidden: false, explanation: "All of A is inside B" }
      ]
    },
    {
      id: 1029,
      paperId: "collections-paper",
      number: "Q29",
      type: "coding",
      title: "LinkedHashSet Unique Logs",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Duplicate log IDs hatao par original order maintain rakho.",
      concept: "LinkedHashSet for insertion-ordered deduplication",
      statement: "A server logs user IDs (`String` tokens) as requests arrive. Given `N` tokens, remove all duplicate IDs while preserving the exact first-seen order using `LinkedHashSet`.\n\nPrint the unique count on line 1, and space-separated unique IDs on line 2.",
      sampleInput: "6\nU2 U1 U2 U3 U1 U4",
      sampleOutput: "4\nU2 U1 U3 U4",
      constraints: "1 <= N <= 10^5",
      methodSignature: "static void deduplicateLogs(String[] ids)",
      prefixCode: `import java.util.*;

public class Main {
    static void deduplicateLogs(String[] ids) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        String[] ids = new String[n];
        for (int i = 0; i < n; i++) ids[i] = sc.next();
        deduplicateLogs(ids);
    }
}`,
      referenceSolution: `        LinkedHashSet<String> set = new LinkedHashSet<>(Arrays.asList(ids));
        System.out.println(set.size());
        System.out.println(String.join(" ", set));`,
      testcases: [
        { id: 1, input: "6\nU2 U1 U2 U3 U1 U4", expectedOutput: "4\nU2 U1 U3 U4", isHidden: false, explanation: "Preserves insertion order" },
        { id: 2, input: "4\nA A A A", expectedOutput: "1\nA", isHidden: false, explanation: "All identical" },
        { id: 3, input: "3\nZ M A", expectedOutput: "3\nZ M A", isHidden: false, explanation: "Does NOT sort alphabetically" }
      ]
    },
    {
      id: 1030,
      paperId: "collections-paper",
      number: "Q30",
      type: "coding",
      title: "TreeSet Score Bounds & Range",
      category: "TreeSet",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: TreeSet ka ceiling(), floor(), aur subSet(L, true, R, true) use karna.",
      concept: "TreeSet NavigableSet queries (floor, ceiling, subSet)",
      statement: "Given `N` student scores (possibly with duplicates), store them in a `TreeSet<Integer>`.\nThen given target `T` and range `[L, R]`, print:\n- Line 1: `Floor: <floor(T)>` (print `None` if null)\n- Line 2: `Ceiling: <ceiling(T)>` (print `None` if null)\n- Line 3: `Range: <space-separated scores in [L, R] inclusive>` (print `None` if empty)",
      sampleInput: "6\n45 10 85 30 85 60\n50\n25 70",
      sampleOutput: "Floor: 45\nCeiling: 60\nRange: 30 45 60",
      constraints: "1 <= N <= 10^5, L <= R",
      methodSignature: "static void queryScores(int[] scores, int t, int l, int r)",
      prefixCode: `import java.util.*;

public class Main {
    static void queryScores(int[] scores, int t, int l, int r) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = sc.nextInt();
        int t = sc.nextInt();
        int l = sc.nextInt();
        int r = sc.nextInt();
        queryScores(scores, t, l, r);
    }
}`,
      referenceSolution: `        TreeSet<Integer> ts = new TreeSet<>();
        for (int s : scores) ts.add(s);
        Integer fl = ts.floor(t);
        Integer cl = ts.ceiling(t);
        System.out.println("Floor: " + (fl == null ? "None" : fl));
        System.out.println("Ceiling: " + (cl == null ? "None" : cl));
        NavigableSet<Integer> sub = ts.subSet(l, true, r, true);
        System.out.print("Range:");
        if (sub.isEmpty()) System.out.println(" None");
        else {
            for (int x : sub) System.out.print(" " + x);
            System.out.println();
        }`,
      testcases: [
        { id: 1, input: "6\n45 10 85 30 85 60\n50\n25 70", expectedOutput: "Floor: 45\nCeiling: 60\nRange: 30 45 60", isHidden: false, explanation: "Standard floor, ceiling, and inclusive subSet" },
        { id: 2, input: "3\n20 40 60\n10\n70 90", expectedOutput: "Floor: None\nCeiling: 20\nRange: None", isHidden: false, explanation: "Null floor and empty range" },
        { id: 3, input: "4\n10 20 30 40\n30\n10 40", expectedOutput: "Floor: 30\nCeiling: 30\nRange: 10 20 30 40", isHidden: false, explanation: "Exact match for floor and ceiling" }
      ]
    },
    {
      id: 1031,
      paperId: "collections-paper",
      number: "Q31",
      type: "coding",
      title: "HashMap Top Word Frequency",
      category: "HashMap & LinkedHashMap",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: HashMap se word counts nikalkar max frequency word print karna.",
      concept: "HashMap frequency map and lexicographical tie-breaking",
      statement: "Given `N` lowercase words, count each word's frequency using a `HashMap<String, Integer>`.\nPrint:\n- Line 1: `Unique: <count>`\n- Line 2: `Top: <word> <freq>` (if multiple words tie for highest frequency, choose the lexicographically smallest word).",
      sampleInput: "6\napple banana apple orange banana mango",
      sampleOutput: "Unique: 4\nTop: apple 2",
      constraints: "1 <= N <= 10^5",
      methodSignature: "static void wordStats(String[] words)",
      prefixCode: `import java.util.*;

public class Main {
    static void wordStats(String[] words) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        wordStats(words);
    }
}`,
      referenceSolution: `        HashMap<String, Integer> map = new HashMap<>();
        for (String w : words) {
            map.put(w, map.getOrDefault(w, 0) + 1);
        }
        String bestWord = "";
        int bestFreq = -1;
        for (Map.Entry<String, Integer> e : map.entrySet()) {
            String w = e.getKey();
            int f = e.getValue();
            if (f > bestFreq || (f == bestFreq && w.compareTo(bestWord) < 0)) {
                bestFreq = f;
                bestWord = w;
            }
        }
        System.out.println("Unique: " + map.size());
        System.out.println("Top: " + bestWord + " " + bestFreq);`,
      testcases: [
        { id: 1, input: "6\napple banana apple orange banana mango", expectedOutput: "Unique: 4\nTop: apple 2", isHidden: false, explanation: "Tie between apple and banana -> apple wins alphabetically" },
        { id: 2, input: "5\ncat dog cat cat dog", expectedOutput: "Unique: 2\nTop: cat 3", isHidden: false, explanation: "Clear majority" },
        { id: 3, input: "3\nzebra alpha beta", expectedOutput: "Unique: 3\nTop: alpha 1", isHidden: false, explanation: "All freq 1 -> alpha wins" }
      ]
    },
    {
      id: 1032,
      paperId: "collections-paper",
      number: "Q32",
      type: "coding",
      title: "First Non-Repeating via LinkedHashMap",
      category: "HashMap & LinkedHashMap",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: LinkedHashMap use karke first unique character find karna.",
      concept: "LinkedHashMap order-preserving frequency map",
      statement: "Given a string `s` (no spaces), use a `LinkedHashMap<Character, Integer>` to find the first character that appears **exactly once**.\nIf found, print that character; otherwise print `-1`.",
      sampleInput: "swiss",
      sampleOutput: "w",
      constraints: "1 <= s.length() <= 10^5",
      methodSignature: "static void firstUniqueChar(String s)",
      prefixCode: `import java.util.*;

public class Main {
    static void firstUniqueChar(String s) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        firstUniqueChar(sc.next());
    }
}`,
      referenceSolution: `        LinkedHashMap<Character, Integer> map = new LinkedHashMap<>();
        for (char c : s.toCharArray()) {
            map.put(c, map.getOrDefault(c, 0) + 1);
        }
        for (Map.Entry<Character, Integer> e : map.entrySet()) {
            if (e.getValue() == 1) {
                System.out.println(e.getKey());
                return;
            }
        }
        System.out.println("-1");`,
      testcases: [
        { id: 1, input: "swiss", expectedOutput: "w", isHidden: false, explanation: "s repeats, w is first unique" },
        { id: 2, input: "aabbcc", expectedOutput: "-1", isHidden: false, explanation: "No unique character" },
        { id: 3, input: "programming", expectedOutput: "p", isHidden: false, explanation: "First char is unique" }
      ]
    },
    {
      id: 1033,
      paperId: "collections-paper",
      number: "Q33",
      type: "coding",
      title: "TreeMap Sorted Price Directory",
      category: "TreeMap",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: TreeMap<String, Integer> mein items store/update karke sorted print karna.",
      concept: "TreeMap sorted key traversal, firstKey, lastKey",
      statement: "Given `N` product updates (`name price`, where a later update for the same product overwrites its price), store them in a `TreeMap<String, Integer>`.\nPrint each entry in alphabetical order as `name:price` (one per line), followed by:\n`First: <firstKey>, Last: <lastKey>`",
      sampleInput: "4\nMouse 500\nLaptop 45000\nKeyboard 1200\nMouse 650",
      sampleOutput: "Keyboard:1200\nLaptop:45000\nMouse:650\nFirst: Keyboard, Last: Mouse",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void printDirectory(Scanner sc, int n)",
      prefixCode: `import java.util.*;

public class Main {
    static void printDirectory(Scanner sc, int n) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        printDirectory(sc, n);
    }
}`,
      referenceSolution: `        TreeMap<String, Integer> map = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            String item = sc.next();
            int price = sc.nextInt();
            map.put(item, price);
        }
        for (Map.Entry<String, Integer> e : map.entrySet()) {
            System.out.println(e.getKey() + ":" + e.getValue());
        }
        System.out.println("First: " + map.firstKey() + ", Last: " + map.lastKey());`,
      testcases: [
        { id: 1, input: "4\nMouse 500\nLaptop 45000\nKeyboard 1200\nMouse 650", expectedOutput: "Keyboard:1200\nLaptop:45000\nMouse:650\nFirst: Keyboard, Last: Mouse", isHidden: false, explanation: "Sorted keys with Mouse overwritten" },
        { id: 2, input: "2\nPen 20\nBook 150", expectedOutput: "Book:150\nPen:20\nFirst: Book, Last: Pen", isHidden: false, explanation: "Two distinct entries" },
        { id: 3, input: "2\nWatch 1000\nWatch 1500", expectedOutput: "Watch:1500\nFirst: Watch, Last: Watch", isHidden: false, explanation: "Single unique key" }
      ]
    },
    {
      id: 1034,
      paperId: "collections-paper",
      number: "Q34",
      type: "coding",
      title: "Valid Brackets with ArrayDeque",
      category: "Queue & PriorityQueue",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: ArrayDeque ko Stack bana kar balanced parentheses check karna.",
      concept: "ArrayDeque as LIFO Stack (push, pop, isEmpty)",
      statement: "Use `ArrayDeque<Character>` as a Stack to determine whether a given bracket string consisting of `(`, `)`, `{`, `}`, `[`, `]` is balanced.\nPrint `Balanced` if valid, otherwise print `Not Balanced`.",
      sampleInput: "{[()]}",
      sampleOutput: "Balanced",
      constraints: "1 <= length <= 10^5",
      methodSignature: "static void checkBrackets(String s)",
      prefixCode: `import java.util.*;

public class Main {
    static void checkBrackets(String s) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        checkBrackets(sc.next());
    }
}`,
      referenceSolution: `        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) {
                    System.out.println("Not Balanced");
                    return;
                }
                char top = stack.pop();
                if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) {
                    System.out.println("Not Balanced");
                    return;
                }
            }
        }
        System.out.println(stack.isEmpty() ? "Balanced" : "Not Balanced");`,
      testcases: [
        { id: 1, input: "{[()]}", expectedOutput: "Balanced", isHidden: false, explanation: "Properly nested brackets" },
        { id: 2, input: "([)]", expectedOutput: "Not Balanced", isHidden: false, explanation: "Mismatched nesting" },
        { id: 3, input: "(((", expectedOutput: "Not Balanced", isHidden: false, explanation: "Unclosed brackets left on stack" }
      ]
    },
    {
      id: 1035,
      paperId: "collections-paper",
      number: "Q35",
      type: "coding",
      title: "PriorityQueue K Largest Elements",
      category: "Queue & PriorityQueue",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: PriorityQueue se top K largest elements descending order mein print karna.",
      concept: "PriorityQueue with Collections.reverseOrder() / Min-Heap",
      statement: "Given `N` integers and an integer `K` (`1 <= K <= N`), use a `PriorityQueue<Integer>` to print the **K largest elements** in descending order, separated by spaces.",
      sampleInput: "6\n12 5 787 1 23 99\n3",
      sampleOutput: "787 99 23",
      constraints: "1 <= K <= N <= 10^5",
      methodSignature: "static void topK(int[] arr, int k)",
      prefixCode: `import java.util.*;

public class Main {
    static void topK(int[] arr, int k) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();
        topK(arr, k);
    }
}`,
      referenceSolution: `        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int x : arr) pq.offer(x);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) sb.append(" ");
            sb.append(pq.poll());
        }
        System.out.println(sb.toString());`,
      testcases: [
        { id: 1, input: "6\n12 5 787 1 23 99\n3", expectedOutput: "787 99 23", isHidden: false, explanation: "Top 3 descending" },
        { id: 2, input: "4\n10 10 5 20\n2", expectedOutput: "20 10", isHidden: false, explanation: "Handles duplicates" },
        { id: 3, input: "3\n-5 -1 -10\n2", expectedOutput: "-1 -5", isHidden: false, explanation: "Negative values" }
      ]
    },
    {
      id: 1036,
      paperId: "collections-paper",
      number: "Q36",
      type: "coding",
      title: "Iterator Remove & ListIterator Reverse",
      category: "Iterator & ListIterator",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: Iterator se negative values remove karke ListIterator se reverse print karna.",
      concept: "Safe removal with Iterator.remove() and backward traversal with ListIterator",
      statement: "Given an `ArrayList<Integer>`:\n1. Use an `Iterator<Integer>` to safely remove all negative numbers (`< 0`).\n2. Print the remaining list forward (using `System.out.println(list)`).\n3. Use a `ListIterator<Integer>` starting from `list.size()` to print the remaining elements in reverse order, space-separated (print `Empty` if the list became empty).",
      sampleInput: "6\n10 -3 25 -8 40 5",
      sampleOutput: "[10, 25, 40, 5]\n5 40 25 10",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void cleanAndReverse(ArrayList<Integer> list)",
      prefixCode: `import java.util.*;

public class Main {
    static void cleanAndReverse(ArrayList<Integer> list) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        cleanAndReverse(list);
    }
}`,
      referenceSolution: `        Iterator<Integer> it = list.iterator();
        while (it.hasNext()) {
            if (it.next() < 0) {
                it.remove();
            }
        }
        System.out.println(list);
        if (list.isEmpty()) {
            System.out.println("Empty");
            return;
        }
        ListIterator<Integer> lit = list.listIterator(list.size());
        StringBuilder sb = new StringBuilder();
        while (lit.hasPrevious()) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(lit.previous());
        }
        System.out.println(sb.toString());`,
      testcases: [
        { id: 1, input: "6\n10 -3 25 -8 40 5", expectedOutput: "[10, 25, 40, 5]\n5 40 25 10", isHidden: false, explanation: "Removes negatives safely and traverses backward" },
        { id: 2, input: "3\n-1 -2 -3", expectedOutput: "[]\nEmpty", isHidden: false, explanation: "All elements removed" },
        { id: 3, input: "3\n0 7 2", expectedOutput: "[0, 7, 2]\n2 7 0", isHidden: false, explanation: "0 is non-negative so kept" }
      ]
    },
    {
      id: 1037,
      paperId: "collections-paper",
      number: "Q37",
      type: "coding",
      title: "Collections Utility Toolkit",
      category: "Collections Utilities",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Collections.min, max, frequency, rotate, aur sort use karna.",
      concept: "java.util.Collections static helper methods",
      statement: "Given a list of `N` integers, a target `X`, and a rotation step `K`, perform these steps using `Collections` utility methods:\n1. Print `Min: <min>, Max: <max>, Freq: <frequency of X>`\n2. Rotate the list right by `K` (`Collections.rotate(list, K)`) and print `Rotated: <list>`\n3. Sort the list in ascending order (`Collections.sort(list)`) and print `Sorted: <list>`",
      sampleInput: "5\n4 2 4 1 3\n4 2",
      sampleOutput: "Min: 1, Max: 4, Freq: 2\nRotated: [1, 3, 4, 2, 4]\nSorted: [1, 2, 3, 4, 4]",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void runUtilities(ArrayList<Integer> list, int x, int k)",
      prefixCode: `import java.util.*;

public class Main {
    static void runUtilities(ArrayList<Integer> list, int x, int k) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        int x = sc.nextInt();
        int k = sc.nextInt();
        runUtilities(list, x, k);
    }
}`,
      referenceSolution: `        int min = Collections.min(list);
        int max = Collections.max(list);
        int freq = Collections.frequency(list, x);
        System.out.println("Min: " + min + ", Max: " + max + ", Freq: " + freq);
        Collections.rotate(list, k);
        System.out.println("Rotated: " + list);
        Collections.sort(list);
        System.out.println("Sorted: " + list);`,
      testcases: [
        { id: 1, input: "5\n4 2 4 1 3\n4 2", expectedOutput: "Min: 1, Max: 4, Freq: 2\nRotated: [1, 3, 4, 2, 4]\nSorted: [1, 2, 3, 4, 4]", isHidden: false, explanation: "Standard Collections utility sequence" },
        { id: 2, input: "3\n10 20 30\n99 1", expectedOutput: "Min: 10, Max: 30, Freq: 0\nRotated: [30, 10, 20]\nSorted: [10, 20, 30]", isHidden: false, explanation: "Target not present (freq 0)" },
        { id: 3, input: "4\n7 7 7 7\n7 3", expectedOutput: "Min: 7, Max: 7, Freq: 4\nRotated: [7, 7, 7, 7]\nSorted: [7, 7, 7, 7]", isHidden: false, explanation: "All identical elements" }
      ]
    },
    {
      id: 1038,
      paperId: "collections-paper",
      number: "Q38",
      type: "coding",
      title: "Student Record Multi-Criteria Sort",
      category: "Comparable & Comparator",
      difficulty: "Hard",
      marks: 10,
      tagline: "Tera kaam: Student records ko Marks (desc), Name (asc), aur Roll (asc) ke hisaab se sort karna.",
      concept: "Comparator chaining on custom POJO record class",
      statement: "Given `N` student records (`roll name marks`), store them in a `List<Student>` and sort them using a `Comparator` with these rules:\n1. Higher `marks` comes first (descending).\n2. If `marks` are equal, `name` in alphabetical order (ascending).\n3. If `name` is also equal, smaller `roll` comes first (ascending).\n\nPrint each sorted student as `roll name marks` on its own line.",
      sampleInput: "4\n103 Aman 85\n101 Riya 92\n102 Aman 85\n104 Kabir 92",
      sampleOutput: "104 Kabir 92\n101 Riya 92\n102 Aman 85\n103 Aman 85",
      constraints: "1 <= N <= 10^4",
      methodSignature: "class Student + sortStudents(List<Student> list)",
      prefixCode: `import java.util.*;

class Student {
    int roll;
    String name;
    int marks;
    Student(int roll, String name, int marks) {
        this.roll = roll;
        this.name = name;
        this.marks = marks;
    }
}

public class Main {
    static void sortAndPrint(List<Student> students) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        List<Student> students = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            students.add(new Student(sc.nextInt(), sc.next(), sc.nextInt()));
        }
        sortAndPrint(students);
    }
}`,
      referenceSolution: `        students.sort((a, b) -> {
            if (b.marks != a.marks) return Integer.compare(b.marks, a.marks);
            int nameCmp = a.name.compareTo(b.name);
            if (nameCmp != 0) return nameCmp;
            return Integer.compare(a.roll, b.roll);
        });
        for (Student s : students) {
            System.out.println(s.roll + " " + s.name + " " + s.marks);
        }`,
      testcases: [
        { id: 1, input: "4\n103 Aman 85\n101 Riya 92\n102 Aman 85\n104 Kabir 92", expectedOutput: "104 Kabir 92\n101 Riya 92\n102 Aman 85\n103 Aman 85", isHidden: false, explanation: "Tests marks desc, name asc, and roll asc tie-breakers" },
        { id: 2, input: "3\n3 Zoya 50\n1 Alex 50\n2 Alex 50", expectedOutput: "1 Alex 50\n2 Alex 50\n3 Zoya 50", isHidden: false, explanation: "All marks equal" },
        { id: 3, input: "2\n10 A 70\n20 B 90", expectedOutput: "20 B 90\n10 A 70", isHidden: false, explanation: "Distinct marks" }
      ]
    },
    {
      id: 1039,
      paperId: "collections-paper",
      number: "Q39",
      type: "coding",
      title: "Department Unique Skills Index",
      category: "TreeMap",
      difficulty: "Hard",
      marks: 10,
      tagline: "Tera kaam: TreeMap<String, TreeSet<String>> mein department-wise sorted unique skills group karna.",
      concept: "Nested Collections: TreeMap + TreeSet grouping",
      statement: "An HR system receives `N` skill entries formatted as `dept skill`.\nGroup unique skills per department using `TreeMap<String, TreeSet<String>>` so that both department names and their skills are sorted alphabetically.\n\nPrint each department on one line as:\n`dept -> [skill1, skill2, ...]`",
      sampleInput: "6\nBackend Java\nFrontend React\nBackend SQL\nBackend Java\nAI Python\nFrontend CSS",
      sampleOutput: "AI -> [Python]\nBackend -> [Java, SQL]\nFrontend -> [CSS, React]",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void buildSkillIndex(Scanner sc, int n)",
      prefixCode: `import java.util.*;

public class Main {
    static void buildSkillIndex(Scanner sc, int n) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        buildSkillIndex(sc, n);
    }
}`,
      referenceSolution: `        TreeMap<String, TreeSet<String>> map = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            String dept = sc.next();
            String skill = sc.next();
            map.computeIfAbsent(dept, k -> new TreeSet<>()).add(skill);
        }
        for (Map.Entry<String, TreeSet<String>> e : map.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }`,
      testcases: [
        { id: 1, input: "6\nBackend Java\nFrontend React\nBackend SQL\nBackend Java\nAI Python\nFrontend CSS", expectedOutput: "AI -> [Python]\nBackend -> [Java, SQL]\nFrontend -> [CSS, React]", isHidden: false, explanation: "Nested TreeMap + TreeSet sorting & deduplication" },
        { id: 2, input: "3\nCloud AWS\nCloud Docker\nCloud AWS", expectedOutput: "Cloud -> [AWS, Docker]", isHidden: false, explanation: "Single department with duplicate" },
        { id: 3, input: "2\nQA Selenium\nDevOps K8s", expectedOutput: "DevOps -> [K8s]\nQA -> [Selenium]", isHidden: false, explanation: "Alphabetical department order" }
      ]
    },
    {
      id: 1040,
      paperId: "collections-paper",
      number: "Q40",
      type: "coding",
      title: "E-Commerce Top Customer Analytics",
      category: "HashMap & LinkedHashMap",
      difficulty: "Hard",
      marks: 10,
      tagline: "Tera kaam: HashMap + HashSet + Comparator se customer total spend aur unique items rank karna.",
      concept: "Full Collections integration: HashMap + HashSet + List + Comparator",
      statement: "Given `N` purchase logs (`customerId item amount`), compute for each customer:\n- Total spend (`int` sum of `amount`)\n- Number of **unique** items bought (`HashSet<String>` size)\n\nSort customers by:\n1. Total spend **descending**\n2. If tied, unique item count **descending**\n3. If still tied, `customerId` **ascending** (alphabetical)\n\nPrint each customer as: `customerId totalSpend uniqueItems`",
      sampleInput: "6\nC2 Laptop 500\nC1 Mouse 100\nC2 Mouse 100\nC1 Keyboard 300\nC1 Mouse 200\nC3 Monitor 600",
      sampleOutput: "C1 600 2\nC2 600 2\nC3 600 1",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void analyzeOrders(Scanner sc, int n)",
      prefixCode: `import java.util.*;

public class Main {
    static void analyzeOrders(Scanner sc, int n) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        analyzeOrders(sc, n);
    }
}`,
      referenceSolution: `        Map<String, Integer> spend = new HashMap<>();
        Map<String, Set<String>> items = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String cid = sc.next();
            String item = sc.next();
            int amt = sc.nextInt();
            spend.put(cid, spend.getOrDefault(cid, 0) + amt);
            items.computeIfAbsent(cid, k -> new HashSet<>()).add(item);
        }
        List<String> customers = new ArrayList<>(spend.keySet());
        customers.sort((a, b) -> {
            int sCmp = Integer.compare(spend.get(b), spend.get(a));
            if (sCmp != 0) return sCmp;
            int iCmp = Integer.compare(items.get(b).size(), items.get(a).size());
            if (iCmp != 0) return iCmp;
            return a.compareTo(b);
        });
        for (String cid : customers) {
            System.out.println(cid + " " + spend.get(cid) + " " + items.get(cid).size());
        }`,
      testcases: [
        { id: 1, input: "6\nC2 Laptop 500\nC1 Mouse 100\nC2 Mouse 100\nC1 Keyboard 300\nC1 Mouse 200\nC3 Monitor 600", expectedOutput: "C1 600 2\nC2 600 2\nC3 600 1", isHidden: false, explanation: "All spend 600; C1 & C2 have 2 unique items, C1 wins tie alphabetically" },
        { id: 2, input: "3\nA Pen 10\nB Book 50\nA Pen 20", expectedOutput: "B 50 1\nA 30 1", isHidden: false, explanation: "Spend descending" },
        { id: 3, input: "4\nU2 X 100\nU1 X 100\nU1 Y 50\nU2 Y 50", expectedOutput: "U1 150 2\nU2 150 2", isHidden: false, explanation: "Full tie resolved alphabetically" }
      ]
    }
  ]
};
