export const collectionsPaper = {
  id: "collections-paper",
  day: "Day 7",
  title: "Collections Master (List • Set • Map • Queue)",
  subtitle: "100% Pure Java Coding • 32 Real TestPad Quests (L16–L25)",
  totalMarks: 190,
  passingMarks: 76,
  examDate: "CE-2 Prep: L16–L25",
  instructions: [
    "Contains 32 Pure Java Coding Questions (Q1–Q26: 5 Marks each, Q27–Q32: 10 Marks each = 190 Marks).",
    "Covers ArrayList, LinkedList, HashSet, LinkedHashSet, TreeSet, HashMap, LinkedHashMap, TreeMap.",
    "Includes Queue, ArrayDeque, PriorityQueue, Iterator/ListIterator, Comparable/Comparator & Collections utilities.",
    "All test cases are 100% visible and compiled/executed via the fast server runner."
  ],
  questions: [
    {
      id: 1001,
      paperId: "collections-paper",
      number: "Q1",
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
      id: 1002,
      paperId: "collections-paper",
      number: "Q2",
      type: "coding",
      title: "ArrayList Merge & Remove Multiples",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Do ArrayLists ko merge karke K ke multiples remove karna aur sort karna.",
      concept: "ArrayList.addAll(), removeIf(), Collections.sort()",
      statement: "Given two `ArrayList<Integer>` objects `a` and `b`, and an integer `k`:\n1. Combine all elements of `a` and `b` into one `ArrayList<Integer>`.\n2. Remove every number divisible by `k` (`x % k == 0`).\n3. Sort the remaining elements in ascending order and return the list.",
      sampleInput: "4\n3 6 5 10\n3\n9 2 15\n3",
      sampleOutput: "[2, 5, 10]",
      constraints: "1 <= N, M <= 10^4, k >= 1",
      methodSignature: "static ArrayList<Integer> mergeAndClean(ArrayList<Integer> a, ArrayList<Integer> b, int k)",
      prefixCode: `import java.util.*;

public class Main {
    static ArrayList<Integer> mergeAndClean(ArrayList<Integer> a, ArrayList<Integer> b, int k) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        ArrayList<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        int m = sc.nextInt();
        ArrayList<Integer> b = new ArrayList<>();
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        int k = sc.nextInt();
        System.out.println(mergeAndClean(a, b, k));
    }
}`,
      referenceSolution: `        ArrayList<Integer> res = new ArrayList<>(a);
        res.addAll(b);
        res.removeIf(x -> x % k == 0);
        Collections.sort(res);
        return res;`,
      testcases: [
        { id: 1, input: "4\n3 6 5 10\n3\n9 2 15\n3", expectedOutput: "[2, 5, 10]", isHidden: false, explanation: "Removes multiples of 3 and sorts" },
        { id: 2, input: "2\n4 8\n2\n12 16\n4", expectedOutput: "[]", isHidden: false, explanation: "All elements removed" },
        { id: 3, input: "3\n7 1 5\n2\n3 5\n2", expectedOutput: "[1, 3, 5, 5, 7]", isHidden: false, explanation: "Keeps duplicates of odd numbers" }
      ]
    },
    {
      id: 1003,
      paperId: "collections-paper",
      number: "Q3",
      type: "coding",
      title: "Second Distinct Largest in ArrayList",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: ArrayList mein se second distinct largest element find karna (ya -1).",
      concept: "Single-pass tracking or TreeSet on ArrayList with negatives",
      statement: "Given an `ArrayList<Integer>`, find and return the **second distinct largest** value.\nIf fewer than 2 distinct values exist, return `-1`.",
      sampleInput: "6\n10 50 50 20 35 15",
      sampleOutput: "35",
      constraints: "1 <= N <= 10^5",
      methodSignature: "static int secondLargest(ArrayList<Integer> list)",
      prefixCode: `import java.util.*;

public class Main {
    static int secondLargest(ArrayList<Integer> list) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        return -1;`,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        System.out.println(secondLargest(list));
    }
}`,
      referenceSolution: `        Integer first = null, second = null;
        for (int x : list) {
            if (first == null || x > first) {
                if (first != null && x != first) second = first;
                first = x;
            } else if (x < first && (second == null || x > second)) {
                second = x;
            }
        }
        return second == null ? -1 : second;`,
      testcases: [
        { id: 1, input: "6\n10 50 50 20 35 15", expectedOutput: "35", isHidden: false, explanation: "Ignores duplicate 50" },
        { id: 2, input: "4\n7 7 7 7", expectedOutput: "-1", isHidden: false, explanation: "Only 1 distinct value" },
        { id: 3, input: "4\n-10 -2 -5 -2", expectedOutput: "-5", isHidden: false, explanation: "Works with negative integers" }
      ]
    },
    {
      id: 1004,
      paperId: "collections-paper",
      number: "Q4",
      type: "coding",
      title: "LinkedList Front-Back Ops",
      category: "ArrayList & LinkedList",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: LinkedList mein AF, AL, RF, RL commands execute karna.",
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
        { id: 2, input: "4\nRF\nRL\nAF X\nAL Y", expectedOutput: "[X, Y]", isHidden: false, explanation: "Removing from empty list is ignored" },
        { id: 3, input: "3\nAL 1\nRF\nRL", expectedOutput: "[]", isHidden: false, explanation: "Ends empty" }
      ]
    },
    {
      id: 1005,
      paperId: "collections-paper",
      number: "Q5",
      type: "coding",
      title: "LinkedList Browser History",
      category: "ArrayList & LinkedList",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: LinkedList / Deque se VISIT, BACK, FORWARD, aur CURRENT simulate karna.",
      concept: "Dual LinkedList/Stack navigation state",
      statement: "Simulate browser navigation starting on `home`:\n- `VISIT <url>` : move to `<url>`, clearing forward history\n- `BACK` : go back 1 page if possible\n- `FORWARD` : go forward 1 page if possible\n- `CURRENT` : print the current URL\n\nProcess `Q` commands and print output for every `CURRENT` command.",
      sampleInput: "7\nVISIT google.com\nVISIT github.com\nBACK\nCURRENT\nFORWARD\nVISIT docs.dev\nCURRENT",
      sampleOutput: "google.com\ndocs.dev",
      constraints: "1 <= Q <= 10^4",
      methodSignature: "static void simulateBrowser(Scanner sc, int q)",
      prefixCode: `import java.util.*;

public class Main {
    static void simulateBrowser(Scanner sc, int q) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int q = sc.nextInt();
        simulateBrowser(sc, q);
    }
}`,
      referenceSolution: `        LinkedList<String> backStack = new LinkedList<>();
        LinkedList<String> fwdStack = new LinkedList<>();
        String current = "home";
        for (int i = 0; i < q; i++) {
            String cmd = sc.next();
            if (cmd.equals("VISIT")) {
                backStack.push(current);
                current = sc.next();
                fwdStack.clear();
            } else if (cmd.equals("BACK")) {
                if (!backStack.isEmpty()) {
                    fwdStack.push(current);
                    current = backStack.pop();
                }
            } else if (cmd.equals("FORWARD")) {
                if (!fwdStack.isEmpty()) {
                    backStack.push(current);
                    current = fwdStack.pop();
                }
            } else if (cmd.equals("CURRENT")) {
                System.out.println(current);
            }
        }`,
      testcases: [
        { id: 1, input: "7\nVISIT google.com\nVISIT github.com\nBACK\nCURRENT\nFORWARD\nVISIT docs.dev\nCURRENT", expectedOutput: "google.com\ndocs.dev", isHidden: false, explanation: "Standard browser back/forward/visit" },
        { id: 2, input: "4\nBACK\nCURRENT\nFORWARD\nCURRENT", expectedOutput: "home\nhome", isHidden: false, explanation: "Back/Forward at boundaries stays at home" },
        { id: 3, input: "6\nVISIT a.com\nVISIT b.com\nBACK\nVISIT c.com\nFORWARD\nCURRENT", expectedOutput: "c.com", isHidden: false, explanation: "VISIT clears forward stack" }
      ]
    },
    {
      id: 1006,
      paperId: "collections-paper",
      number: "Q6",
      type: "coding",
      title: "HashSet Common & Only-First",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Do arrays ka sorted intersection aur difference (A - B) print karna.",
      concept: "HashSet lookup + TreeSet sorted intersection & difference",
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
        { id: 3, input: "3\n5 5 1\n2\n1 5", expectedOutput: "Common: 1 5\nOnlyA: None", isHidden: false, explanation: "All of A inside B" }
      ]
    },
    {
      id: 1007,
      paperId: "collections-paper",
      number: "Q7",
      type: "coding",
      title: "HashSet Symmetric Difference",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: A aur B mein se sirf ek mein present elements ko sorted print karna.",
      concept: "Set symmetric difference (A union B) - (A intersect B)",
      statement: "Given two integer arrays `A` and `B`, print all unique elements that appear in **exactly one** of `A` or `B` (not both), sorted in ascending order.\nIf none exist, print `None`.",
      sampleInput: "4\n1 2 3 4\n4\n3 4 5 6",
      sampleOutput: "1 2 5 6",
      constraints: "1 <= N, M <= 10^5",
      methodSignature: "static void symmetricDiff(int[] a, int[] b)",
      prefixCode: `import java.util.*;

public class Main {
    static void symmetricDiff(int[] a, int[] b) {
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
        symmetricDiff(a, b);
    }
}`,
      referenceSolution: `        Set<Integer> sa = new HashSet<>();
        Set<Integer> sb = new HashSet<>();
        for (int x : a) sa.add(x);
        for (int x : b) sb.add(x);
        TreeSet<Integer> res = new TreeSet<>();
        for (int x : sa) if (!sb.contains(x)) res.add(x);
        for (int x : sb) if (!sa.contains(x)) res.add(x);
        if (res.isEmpty()) System.out.println("None");
        else {
            StringBuilder out = new StringBuilder();
            for (int x : res) {
                if (out.length() > 0) out.append(" ");
                out.append(x);
            }
            System.out.println(out.toString());
        }`,
      testcases: [
        { id: 1, input: "4\n1 2 3 4\n4\n3 4 5 6", expectedOutput: "1 2 5 6", isHidden: false, explanation: "3 and 4 are in both, removed" },
        { id: 2, input: "3\n1 2 2\n2\n2 1", expectedOutput: "None", isHidden: false, explanation: "Identical unique sets" },
        { id: 3, input: "2\n10 20\n2\n5 15", expectedOutput: "5 10 15 20", isHidden: false, explanation: "Disjoint sets" }
      ]
    },
    {
      id: 1008,
      paperId: "collections-paper",
      number: "Q8",
      type: "coding",
      title: "HashSet Missing Roll Numbers",
      category: "HashSet & LinkedHashSet",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: 1 se N tak ke missing roll numbers HashSet use karke print karna.",
      concept: "O(1) HashSet membership check across range [1..N]",
      statement: "A class has roll numbers `1` through `N`. Given `M` present student roll numbers (possibly with duplicates), use a `HashSet<Integer>` to print all missing roll numbers in ascending order.\nIf everyone is present, print `All Present`.",
      sampleInput: "6\n5\n4 2 6 2 1",
      sampleOutput: "3 5",
      constraints: "1 <= N <= 10^5",
      methodSignature: "static void findMissing(int n, int[] present)",
      prefixCode: `import java.util.*;

public class Main {
    static void findMissing(int n, int[] present) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int m = sc.nextInt();
        int[] arr = new int[m];
        for (int i = 0; i < m; i++) arr[i] = sc.nextInt();
        findMissing(n, arr);
    }
}`,
      referenceSolution: `        Set<Integer> seen = new HashSet<>();
        for (int x : present) seen.add(x);
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (!seen.contains(i)) {
                if (sb.length() > 0) sb.append(" ");
                sb.append(i);
            }
        }
        System.out.println(sb.length() == 0 ? "All Present" : sb.toString());`,
      testcases: [
        { id: 1, input: "6\n5\n4 2 6 2 1", expectedOutput: "3 5", isHidden: false, explanation: "Missing 3 and 5" },
        { id: 2, input: "3\n4\n1 2 3 2", expectedOutput: "All Present", isHidden: false, explanation: "All 1..3 present" },
        { id: 3, input: "4\n1\n4", expectedOutput: "1 2 3", isHidden: false, explanation: "First 3 missing" }
      ]
    },
    {
      id: 1009,
      paperId: "collections-paper",
      number: "Q9",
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
        { id: 3, input: "3\nZ M A", expectedOutput: "3\nZ M A", isHidden: false, explanation: "Does not sort alphabetically" }
      ]
    },
    {
      id: 1010,
      paperId: "collections-paper",
      number: "Q10",
      type: "coding",
      title: "LinkedHashSet Case-Insensitive Dedupe",
      category: "HashSet & LinkedHashSet",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: Words ko case-insensitive unique rakhna (first seen casing preserve karke).",
      concept: "HashSet lowercase check + LinkedHashSet original-case retention",
      statement: "Given `N` words, remove duplicate words treating uppercase/lowercase as the same word (e.g., `Java` and `java` are duplicates). Keep the **first occurrence's exact casing** and order.\nPrint the resulting words space-separated.",
      sampleInput: "6\nJava python JAVA Go Python go",
      sampleOutput: "Java python Go",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void dedupeIgnoreCase(String[] words)",
      prefixCode: `import java.util.*;

public class Main {
    static void dedupeIgnoreCase(String[] words) {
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
        dedupeIgnoreCase(words);
    }
}`,
      referenceSolution: `        Set<String> seenLower = new HashSet<>();
        LinkedHashSet<String> result = new LinkedHashSet<>();
        for (String w : words) {
            if (seenLower.add(w.toLowerCase())) {
                result.add(w);
            }
        }
        System.out.println(String.join(" ", result));`,
      testcases: [
        { id: 1, input: "6\nJava python JAVA Go Python go", expectedOutput: "Java python Go", isHidden: false, explanation: "First casing preserved" },
        { id: 2, input: "3\nABC abc AbC", expectedOutput: "ABC", isHidden: false, explanation: "All same ignoring case" },
        { id: 3, input: "3\nOne Two Three", expectedOutput: "One Two Three", isHidden: false, explanation: "All distinct" }
      ]
    },
    {
      id: 1011,
      paperId: "collections-paper",
      number: "Q11",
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
        { id: 3, input: "4\n10 20 30 40\n30\n10 40", expectedOutput: "Floor: 30\nCeiling: 30\nRange: 10 20 30 40", isHidden: false, explanation: "Exact match" }
      ]
    },
    {
      id: 1012,
      paperId: "collections-paper",
      number: "Q12",
      type: "coding",
      title: "TreeSet Strictly Lower & Higher",
      category: "TreeSet",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: TreeSet mein lower(X), higher(X), aur descendingSet() print karna.",
      concept: "TreeSet lower(), higher(), descendingSet()",
      statement: "Given `N` integers and target `X`, insert them into a `TreeSet<Integer>` and print:\n- `Lower: <ts.lower(X)>` (or `None`)\n- `Higher: <ts.higher(X)>` (or `None`)\n- `Desc: <all unique elements in descending order>`",
      sampleInput: "5\n15 5 25 15 10\n15",
      sampleOutput: "Lower: 10\nHigher: 25\nDesc: 25 15 10 5",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void inspectTreeSet(int[] arr, int x)",
      prefixCode: `import java.util.*;

public class Main {
    static void inspectTreeSet(int[] arr, int x) {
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
        int x = sc.nextInt();
        inspectTreeSet(arr, x);
    }
}`,
      referenceSolution: `        TreeSet<Integer> ts = new TreeSet<>();
        for (int v : arr) ts.add(v);
        Integer lo = ts.lower(x);
        Integer hi = ts.higher(x);
        System.out.println("Lower: " + (lo == null ? "None" : lo));
        System.out.println("Higher: " + (hi == null ? "None" : hi));
        System.out.print("Desc:");
        for (int v : ts.descendingSet()) System.out.print(" " + v);
        System.out.println();`,
      testcases: [
        { id: 1, input: "5\n15 5 25 15 10\n15", expectedOutput: "Lower: 10\nHigher: 25\nDesc: 25 15 10 5", isHidden: false, explanation: "Strictly < 15 is 10, strictly > 15 is 25" },
        { id: 2, input: "3\n10 20 30\n30", expectedOutput: "Lower: 20\nHigher: None\nDesc: 30 20 10", isHidden: false, explanation: "No higher than max" },
        { id: 3, input: "2\n5 5\n5", expectedOutput: "Lower: None\nHigher: None\nDesc: 5", isHidden: false, explanation: "Single unique value" }
      ]
    },
    {
      id: 1013,
      paperId: "collections-paper",
      number: "Q13",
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
        { id: 1, input: "6\napple banana apple orange banana mango", expectedOutput: "Unique: 4\nTop: apple 2", isHidden: false, explanation: "Tie resolved alphabetically" },
        { id: 2, input: "5\ncat dog cat cat dog", expectedOutput: "Unique: 2\nTop: cat 3", isHidden: false, explanation: "Clear majority" },
        { id: 3, input: "3\nzebra alpha beta", expectedOutput: "Unique: 3\nTop: alpha 1", isHidden: false, explanation: "All freq 1 -> alpha wins" }
      ]
    },
    {
      id: 1014,
      paperId: "collections-paper",
      number: "Q14",
      type: "coding",
      title: "HashMap Two-Sum Pair Indices",
      category: "HashMap & LinkedHashMap",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: HashMap use karke O(n) mein target sum ke 2 indices find karna.",
      concept: "HashMap complement lookup in O(n)",
      statement: "Given an integer array of size `N` and a `target`, use a `HashMap<Integer, Integer>` to find the **first** pair of indices `(i, j)` with `i < j` such that `arr[i] + arr[j] == target` (minimizing `j`, then `i`).\nPrint `i j` if found, otherwise print `-1`.",
      sampleInput: "5\n2 11 7 15 3\n9",
      sampleOutput: "0 2",
      constraints: "2 <= N <= 10^5",
      methodSignature: "static void twoSum(int[] arr, int target)",
      prefixCode: `import java.util.*;

public class Main {
    static void twoSum(int[] arr, int target) {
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
        int target = sc.nextInt();
        twoSum(arr, target);
    }
}`,
      referenceSolution: `        HashMap<Integer, Integer> map = new HashMap<>();
        for (int j = 0; j < arr.length; j++) {
            int need = target - arr[j];
            if (map.containsKey(need)) {
                System.out.println(map.get(need) + " " + j);
                return;
            }
            map.putIfAbsent(arr[j], j);
        }
        System.out.println("-1");`,
      testcases: [
        { id: 1, input: "5\n2 11 7 15 3\n9", expectedOutput: "0 2", isHidden: false, explanation: "arr[0] + arr[2] = 2 + 7 = 9" },
        { id: 2, input: "4\n3 3 4 5\n6", expectedOutput: "0 1", isHidden: false, explanation: "Same value at different indices" },
        { id: 3, input: "3\n1 2 3\n10", expectedOutput: "-1", isHidden: false, explanation: "No pair exists" }
      ]
    },
    {
      id: 1015,
      paperId: "collections-paper",
      number: "Q15",
      type: "coding",
      title: "HashMap Group Anagrams Sorted",
      category: "HashMap & LinkedHashMap",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: HashMap<String, List<String>> se anagram groups banana.",
      concept: "Canonical sorted key grouping in HashMap",
      statement: "Given `N` lowercase words, group anagrams together using a `HashMap<String, TreeSet<String>>` (or sorted list).\nSort each group alphabetically, and print all groups sorted by their first word (`[w1, w2]` format, one group per line).",
      sampleInput: "6\neat tea tan ate nat bat",
      sampleOutput: "[ate, eat, tea]\n[bat]\n[nat, tan]",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void groupAnagrams(String[] words)",
      prefixCode: `import java.util.*;

public class Main {
    static void groupAnagrams(String[] words) {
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
        groupAnagrams(words);
    }
}`,
      referenceSolution: `        Map<String, List<String>> map = new HashMap<>();
        for (String w : words) {
            char[] ch = w.toCharArray();
            Arrays.sort(ch);
            String key = new String(ch);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
        }
        List<List<String>> groups = new ArrayList<>();
        for (List<String> g : map.values()) {
            Collections.sort(g);
            groups.add(g);
        }
        groups.sort((a, b) -> a.get(0).compareTo(b.get(0)));
        for (List<String> g : groups) {
            System.out.println(g);
        }`,
      testcases: [
        { id: 1, input: "6\neat tea tan ate nat bat", expectedOutput: "[ate, eat, tea]\n[bat]\n[nat, tan]", isHidden: false, explanation: "Standard anagram groups" },
        { id: 2, input: "3\nabc bca cab", expectedOutput: "[abc, bca, cab]", isHidden: false, explanation: "All anagrams" },
        { id: 3, input: "3\ndog cat bird", expectedOutput: "[bird]\n[cat]\n[dog]", isHidden: false, explanation: "No anagrams" }
      ]
    },
    {
      id: 1016,
      paperId: "collections-paper",
      number: "Q16",
      type: "coding",
      title: "Merge Two Warehouse Stock Maps",
      category: "HashMap & LinkedHashMap",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Do Maps ko merge() use karke combine aur sorted print karna.",
      concept: "Map.merge(k, v, Integer::sum) + TreeMap sorted display",
      statement: "Two warehouses store item quantities (`item qty`).\nGiven `N` entries for Warehouse 1 and `M` entries for Warehouse 2, merge both into a combined inventory summing quantities for shared items.\nPrint each item in alphabetical order as `item=totalQty`.",
      sampleInput: "3\nApple 10\nBanana 5\nMilk 8\n3\nBanana 7\nBread 4\nApple 2",
      sampleOutput: "Apple=12\nBanana=12\nBread=4\nMilk=8",
      constraints: "1 <= N, M <= 10^4",
      methodSignature: "static void mergeInventory(Map<String, Integer> w1, Map<String, Integer> w2)",
      prefixCode: `import java.util.*;

public class Main {
    static void mergeInventory(Map<String, Integer> w1, Map<String, Integer> w2) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<String, Integer> w1 = new HashMap<>();
        for (int i = 0; i < n; i++) w1.merge(sc.next(), sc.nextInt(), Integer::sum);
        int m = sc.nextInt();
        Map<String, Integer> w2 = new HashMap<>();
        for (int i = 0; i < m; i++) w2.merge(sc.next(), sc.nextInt(), Integer::sum);
        mergeInventory(w1, w2);
    }
}`,
      referenceSolution: `        TreeMap<String, Integer> merged = new TreeMap<>(w1);
        for (Map.Entry<String, Integer> e : w2.entrySet()) {
            merged.merge(e.getKey(), e.getValue(), Integer::sum);
        }
        for (Map.Entry<String, Integer> e : merged.entrySet()) {
            System.out.println(e.getKey() + "=" + e.getValue());
        }`,
      testcases: [
        { id: 1, input: "3\nApple 10\nBanana 5\nMilk 8\n3\nBanana 7\nBread 4\nApple 2", expectedOutput: "Apple=12\nBanana=12\nBread=4\nMilk=8", isHidden: false, explanation: "Sums shared items and sorts keys" },
        { id: 2, input: "1\nPen 5\n1\nBook 3", expectedOutput: "Book=3\nPen=5", isHidden: false, explanation: "Disjoint maps" }
      ]
    },
    {
      id: 1017,
      paperId: "collections-paper",
      number: "Q17",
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
        { id: 3, input: "programming", expectedOutput: "p", isHidden: false, explanation: "First char unique" }
      ]
    },
    {
      id: 1018,
      paperId: "collections-paper",
      number: "Q18",
      type: "coding",
      title: "LinkedHashMap LRU Cache",
      category: "HashMap & LinkedHashMap",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: LinkedHashMap(cap, 0.75f, true) se LRU Cache PUT/GET implement karna.",
      concept: "LinkedHashMap accessOrder + removeEldestEntry",
      statement: "Implement an LRU Cache of capacity `C` using `LinkedHashMap` (`accessOrder = true`) and process `Q` operations:\n- `PUT k v` : insert/update key `k` with value `v` (evict least-recently-used key if size exceeds `C`)\n- `GET k` : print value of `k` if present (and mark it recently used), else print `-1`\n\nAt the end, print `Keys: <space-separated keys from least to most recently used>`.",
      sampleInput: "2 6\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3",
      sampleOutput: "10\n-1\n30\nKeys: 1 3",
      constraints: "1 <= C <= 1000, 1 <= Q <= 10^4",
      methodSignature: "static void runLru(int cap, Scanner sc, int q)",
      prefixCode: `import java.util.*;

public class Main {
    static void runLru(int cap, Scanner sc, int q) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int cap = sc.nextInt();
        int q = sc.nextInt();
        runLru(cap, sc, q);
    }
}`,
      referenceSolution: `        LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(cap, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
                return size() > cap;
            }
        };
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            if (op.equals("PUT")) {
                cache.put(sc.nextInt(), sc.nextInt());
            } else if (op.equals("GET")) {
                int k = sc.nextInt();
                Integer val = cache.get(k);
                System.out.println(val == null ? -1 : val);
            }
        }
        System.out.print("Keys:");
        for (int k : cache.keySet()) System.out.print(" " + k);
        System.out.println();`,
      testcases: [
        { id: 1, input: "2 6\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3", expectedOutput: "10\n-1\n30\nKeys: 1 3", isHidden: false, explanation: "GET 1 promotes 1; PUT 3 evicts 2" },
        { id: 2, input: "2 4\nPUT 1 5\nPUT 1 9\nGET 1\nPUT 2 8", expectedOutput: "9\nKeys: 1 2", isHidden: false, explanation: "Updating existing key doesn't evict" }
      ]
    },
    {
      id: 1019,
      paperId: "collections-paper",
      number: "Q19",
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
        { id: 2, input: "2\nPen 20\nBook 150", expectedOutput: "Book:150\nPen:20\nFirst: Book, Last: Pen", isHidden: false, explanation: "Two distinct entries" }
      ]
    },
    {
      id: 1020,
      paperId: "collections-paper",
      number: "Q20",
      type: "coding",
      title: "TreeMap Floor & Ceiling Slab Lookup",
      category: "TreeMap",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: TreeMap floorEntry aur ceilingEntry se slab discount rate find karna.",
      concept: "TreeMap.floorEntry() & TreeMap.ceilingEntry()",
      statement: "Given `N` `(minSpend discountPercent)` pairs stored in a `TreeMap<Integer, Integer>`, and a customer's `spend` amount:\n- Print `Floor: <key>-><val>` for `floorEntry(spend)` (or `Floor: None`)\n- Print `Ceiling: <key>-><val>` for `ceilingEntry(spend)` (or `Ceiling: None`)",
      sampleInput: "3\n500 5\n1000 10\n2500 20\n1200",
      sampleOutput: "Floor: 1000->10\nCeiling: 2500->20",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void findSlabs(TreeMap<Integer, Integer> map, int spend)",
      prefixCode: `import java.util.*;

public class Main {
    static void findSlabs(TreeMap<Integer, Integer> map, int spend) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        TreeMap<Integer, Integer> map = new TreeMap<>();
        for (int i = 0; i < n; i++) map.put(sc.nextInt(), sc.nextInt());
        int spend = sc.nextInt();
        findSlabs(map, spend);
    }
}`,
      referenceSolution: `        Map.Entry<Integer, Integer> fl = map.floorEntry(spend);
        Map.Entry<Integer, Integer> cl = map.ceilingEntry(spend);
        System.out.println("Floor: " + (fl == null ? "None" : fl.getKey() + "->" + fl.getValue()));
        System.out.println("Ceiling: " + (cl == null ? "None" : cl.getKey() + "->" + cl.getValue()));`,
      testcases: [
        { id: 1, input: "3\n500 5\n1000 10\n2500 20\n1200", expectedOutput: "Floor: 1000->10\nCeiling: 2500->20", isHidden: false, explanation: "Between 1000 and 2500" },
        { id: 2, input: "2\n500 5\n1000 10\n200", expectedOutput: "Floor: None\nCeiling: 500->5", isHidden: false, explanation: "Below lowest key" }
      ]
    },
    {
      id: 1021,
      paperId: "collections-paper",
      number: "Q21",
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
        { id: 3, input: "(((", expectedOutput: "Not Balanced", isHidden: false, explanation: "Unclosed brackets" }
      ]
    },
    {
      id: 1022,
      paperId: "collections-paper",
      number: "Q22",
      type: "coding",
      title: "Palindrome Check via Deque",
      category: "Queue & PriorityQueue",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: ArrayDeque ke pollFirst() aur pollLast() se palindrome check karna.",
      concept: "Double-ended Queue character comparison",
      statement: "Given a string `s` (alphanumeric, ignore case), load its lowercase characters into an `ArrayDeque<Character>` and compare ends using `pollFirst()` and `pollLast()`.\nPrint `Palindrome` if it reads the same forward and backward, else `Not Palindrome`.",
      sampleInput: "RaceCar",
      sampleOutput: "Palindrome",
      constraints: "1 <= s.length() <= 10^5",
      methodSignature: "static void isPalindromeDeque(String s)",
      prefixCode: `import java.util.*;

public class Main {
    static void isPalindromeDeque(String s) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        isPalindromeDeque(sc.next());
    }
}`,
      referenceSolution: `        Deque<Character> dq = new ArrayDeque<>();
        for (char c : s.toLowerCase().toCharArray()) dq.offerLast(c);
        while (dq.size() > 1) {
            if (!dq.pollFirst().equals(dq.pollLast())) {
                System.out.println("Not Palindrome");
                return;
            }
        }
        System.out.println("Palindrome");`,
      testcases: [
        { id: 1, input: "RaceCar", expectedOutput: "Palindrome", isHidden: false, explanation: "Case-insensitive palindrome" },
        { id: 2, input: "hello", expectedOutput: "Not Palindrome", isHidden: false, explanation: "Not palindrome" },
        { id: 3, input: "a", expectedOutput: "Palindrome", isHidden: false, explanation: "Single char" }
      ]
    },
    {
      id: 1023,
      paperId: "collections-paper",
      number: "Q23",
      type: "coding",
      title: "PriorityQueue K Largest Elements",
      category: "Queue & PriorityQueue",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: PriorityQueue se top K largest elements descending order mein print karna.",
      concept: "PriorityQueue with Collections.reverseOrder()",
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
      id: 1024,
      paperId: "collections-paper",
      number: "Q24",
      type: "coding",
      title: "PriorityQueue Custom Task Queue",
      category: "Queue & PriorityQueue",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: PriorityQueue<Task> banana jisme higher priority pehle aur tie pe name ascending ho.",
      concept: "PriorityQueue with custom Comparator on Task objects",
      statement: "Given `N` tasks (`taskName priority`), insert them into a `PriorityQueue<Task>` ordered by:\n1. Higher `priority` first.\n2. If `priority` is equal, alphabetical `taskName` first.\n\nPoll and print each task as `taskName(priority)` space-separated.",
      sampleInput: "4\nEmail 2\nCrashFix 5\nDeploy 5\nLog 1",
      sampleOutput: "CrashFix(5) Deploy(5) Email(2) Log(1)",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void scheduleTasks(Scanner sc, int n)",
      prefixCode: `import java.util.*;

class Task {
    String name;
    int priority;
    Task(String name, int priority) {
        this.name = name;
        this.priority = priority;
    }
}

public class Main {
    static void scheduleTasks(Scanner sc, int n) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        scheduleTasks(sc, n);
    }
}`,
      referenceSolution: `        PriorityQueue<Task> pq = new PriorityQueue<>((a, b) -> {
            if (b.priority != a.priority) return Integer.compare(b.priority, a.priority);
            return a.name.compareTo(b.name);
        });
        for (int i = 0; i < n; i++) {
            pq.offer(new Task(sc.next(), sc.nextInt()));
        }
        StringBuilder sb = new StringBuilder();
        while (!pq.isEmpty()) {
            if (sb.length() > 0) sb.append(" ");
            Task t = pq.poll();
            sb.append(t.name).append("(").append(t.priority).append(")");
        }
        System.out.println(sb.toString());`,
      testcases: [
        { id: 1, input: "4\nEmail 2\nCrashFix 5\nDeploy 5\nLog 1", expectedOutput: "CrashFix(5) Deploy(5) Email(2) Log(1)", isHidden: false, explanation: "Priority 5 tie broken alphabetically" },
        { id: 2, input: "2\nA 1\nB 10", expectedOutput: "B(10) A(1)", isHidden: false, explanation: "Highest priority first" }
      ]
    },
    {
      id: 1025,
      paperId: "collections-paper",
      number: "Q25",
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
        { id: 2, input: "3\n-1 -2 -3", expectedOutput: "[]\nEmpty", isHidden: false, explanation: "All elements removed" }
      ]
    },
    {
      id: 1026,
      paperId: "collections-paper",
      number: "Q26",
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
        { id: 2, input: "3\n10 20 30\n99 1", expectedOutput: "Min: 10, Max: 30, Freq: 0\nRotated: [30, 10, 20]\nSorted: [10, 20, 30]", isHidden: false, explanation: "Target absent (freq 0)" }
      ]
    },
    {
      id: 1027,
      paperId: "collections-paper",
      number: "Q27",
      type: "coding",
      title: "ListIterator In-Place Transform",
      category: "Iterator & ListIterator",
      difficulty: "Medium",
      marks: 10,
      tagline: "Tera kaam: ListIterator se even ko double, odd ke baad 0 add(), aur <10 ko remove() karna.",
      concept: "ListIterator set(), add(), and remove() in one pass",
      statement: "Given an `ArrayList<Integer>`, traverse it once using a `ListIterator<Integer>`:\n- If element `< 0`: `remove()` it.\n- Else if element is even (`val % 2 == 0`): replace it with `val / 2` using `set()`.\n- Else (positive odd): leave it unchanged and `add(0)` immediately after it.\n\nPrint the final modified list.",
      sampleInput: "5\n4 -2 3 8 5",
      sampleOutput: "[2, 3, 0, 4, 5, 0]",
      constraints: "1 <= N <= 10^4",
      methodSignature: "static void transformList(ArrayList<Integer> list)",
      prefixCode: `import java.util.*;

public class Main {
    static void transformList(ArrayList<Integer> list) {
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
        transformList(list);
    }
}`,
      referenceSolution: `        ListIterator<Integer> lit = list.listIterator();
        while (lit.hasNext()) {
            int val = lit.next();
            if (val < 0) {
                lit.remove();
            } else if (val % 2 == 0) {
                lit.set(val / 2);
            } else {
                lit.add(0);
            }
        }
        System.out.println(list);`,
      testcases: [
        { id: 1, input: "5\n4 -2 3 8 5", expectedOutput: "[2, 3, 0, 4, 5, 0]", isHidden: false, explanation: "Removes -2, halves 4 and 8, inserts 0 after 3 and 5" },
        { id: 2, input: "3\n-1 -5 6", expectedOutput: "[3]", isHidden: false, explanation: "Only 6 survives and becomes 3" }
      ]
    },
    {
      id: 1028,
      paperId: "collections-paper",
      number: "Q28",
      type: "coding",
      title: "Collections.binarySearch & Disjoint Check",
      category: "Collections Utilities",
      difficulty: "Medium",
      marks: 10,
      tagline: "Tera kaam: Collections.binarySearch aur Collections.disjoint use karke search + overlap report karna.",
      concept: "Collections.sort, Collections.binarySearch insertion point, Collections.disjoint",
      statement: "Given two integer lists `A` and `B` and a search target `T`:\n1. Sort `A` using `Collections.sort(A)`.\n2. Run `int idx = Collections.binarySearch(A, T)`.\n   - If `idx >= 0`, print `Found at index <idx>`\n   - Else print `Not Found, insert at <-(idx) - 1>`\n3. Print `Disjoint: <Collections.disjoint(A, B)>`",
      sampleInput: "4\n30 10 40 20\n3\n50 60 70\n25",
      sampleOutput: "Not Found, insert at 2\nDisjoint: true",
      constraints: "1 <= N, M <= 10^4",
      methodSignature: "static void checkCollections(List<Integer> a, List<Integer> b, int t)",
      prefixCode: `import java.util.*;

public class Main {
    static void checkCollections(List<Integer> a, List<Integer> b, int t) {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        List<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        int m = sc.nextInt();
        List<Integer> b = new ArrayList<>();
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        int t = sc.nextInt();
        checkCollections(a, b, t);
    }
}`,
      referenceSolution: `        Collections.sort(a);
        int idx = Collections.binarySearch(a, t);
        if (idx >= 0) {
            System.out.println("Found at index " + idx);
        } else {
            System.out.println("Not Found, insert at " + (-(idx) - 1));
        }
        System.out.println("Disjoint: " + Collections.disjoint(a, b));`,
      testcases: [
        { id: 1, input: "4\n30 10 40 20\n3\n50 60 70\n25", expectedOutput: "Not Found, insert at 2\nDisjoint: true", isHidden: false, explanation: "Sorted [10,20,30,40]; 25 inserts at index 2" },
        { id: 2, input: "4\n30 10 40 20\n2\n20 99\n30", expectedOutput: "Found at index 2\nDisjoint: false", isHidden: false, explanation: "30 at index 2, 20 is shared" }
      ]
    },
    {
      id: 1029,
      paperId: "collections-paper",
      number: "Q29",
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
      methodSignature: "static void sortAndPrint(List<Student> students)",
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
        { id: 2, input: "3\n3 Zoya 50\n1 Alex 50\n2 Alex 50", expectedOutput: "1 Alex 50\n2 Alex 50\n3 Zoya 50", isHidden: false, explanation: "All marks equal" }
      ]
    },
    {
      id: 1030,
      paperId: "collections-paper",
      number: "Q30",
      type: "coding",
      title: "Employee Comparable + Dept Sort",
      category: "Comparable & Comparator",
      difficulty: "Hard",
      marks: 10,
      tagline: "Tera kaam: Employee mein Comparable<Employee> (by id) aur Comparator (by dept, salary desc) implement karna.",
      concept: "Implementing Comparable<T> alongside custom Comparator<T>",
      statement: "Complete `Employee implements Comparable<Employee>`:\n- Natural ordering (`compareTo`): ascending by `id`.\n\nThen in `sortRecords(List<Employee> list)`:\n1. Print `By ID:` followed by each employee's `id:name` sorted using `Collections.sort(list)`.\n2. Print `By Dept:` followed by each employee sorted by `dept` ascending, then `salary` descending, then `id` ascending.",
      sampleInput: "3\n102 Sara HR 60000\n101 Raj Tech 90000\n103 Amit Tech 95000",
      sampleOutput: "By ID:\n101:Raj\n102:Sara\n103:Amit\nBy Dept:\n102:HR:60000\n103:Tech:95000\n101:Tech:90000",
      constraints: "1 <= N <= 10^4",
      methodSignature: "class Employee implements Comparable<Employee> + sortRecords()",
      prefixCode: `import java.util.*;`,
      starterUserCode: `class Employee implements Comparable<Employee> {
    int id;
    String name;
    String dept;
    int salary;

    Employee(int id, String name, String dept, int salary) {
        this.id = id;
        this.name = name;
        this.dept = dept;
        this.salary = salary;
    }

    public int compareTo(Employee other) {
        // YOUR CODE
        return 0;
    }
}

public class Main {
    static void sortRecords(List<Employee> list) {
        // YOUR CODE
    }`,
      suffixCode: `    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        List<Employee> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(new Employee(sc.nextInt(), sc.next(), sc.next(), sc.nextInt()));
        }
        sortRecords(list);
    }
}`,
      referenceSolution: `class Employee implements Comparable<Employee> {
    int id;
    String name;
    String dept;
    int salary;

    Employee(int id, String name, String dept, int salary) {
        this.id = id;
        this.name = name;
        this.dept = dept;
        this.salary = salary;
    }

    public int compareTo(Employee other) {
        return Integer.compare(this.id, other.id);
    }
}

public class Main {
    static void sortRecords(List<Employee> list) {
        Collections.sort(list);
        System.out.println("By ID:");
        for (Employee e : list) System.out.println(e.id + ":" + e.name);

        list.sort((a, b) -> {
            int d = a.dept.compareTo(b.dept);
            if (d != 0) return d;
            int s = Integer.compare(b.salary, a.salary);
            if (s != 0) return s;
            return Integer.compare(a.id, b.id);
        });
        System.out.println("By Dept:");
        for (Employee e : list) System.out.println(e.id + ":" + e.dept + ":" + e.salary);
    }`,
      testcases: [
        { id: 1, input: "3\n102 Sara HR 60000\n101 Raj Tech 90000\n103 Amit Tech 95000", expectedOutput: "By ID:\n101:Raj\n102:Sara\n103:Amit\nBy Dept:\n102:HR:60000\n103:Tech:95000\n101:Tech:90000", isHidden: false, explanation: "Comparable natural ID sort + Comparator dept/salary sort" }
      ]
    },
    {
      id: 1031,
      paperId: "collections-paper",
      number: "Q31",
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
        { id: 2, input: "3\nCloud AWS\nCloud Docker\nCloud AWS", expectedOutput: "Cloud -> [AWS, Docker]", isHidden: false, explanation: "Single department with duplicate" }
      ]
    },
    {
      id: 1032,
      paperId: "collections-paper",
      number: "Q32",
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
        { id: 1, input: "6\nC2 Laptop 500\nC1 Mouse 100\nC2 Mouse 100\nC1 Keyboard 300\nC1 Mouse 200\nC3 Monitor 600", expectedOutput: "C1 600 2\nC2 600 2\nC3 600 1", isHidden: false, explanation: "C1 & C2 tie on 600 & 2 unique items, C1 wins alphabetically" },
        { id: 2, input: "3\nA Pen 10\nB Book 50\nA Pen 20", expectedOutput: "B 50 1\nA 30 1", isHidden: false, explanation: "Spend descending" }
      ]
    }
  ]
};
