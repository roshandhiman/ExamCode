// Question contracts and visible cases for the featured collections paper.
function question({ cases, main, solution, ...details }) {
  const [[sampleInput, sampleOutput, sampleExplanation]] = cases;
  return {
    ...details,
    type: 'coding',
    sampleInput,
    sampleOutput,
    sampleExplanation,
    prefixCode: `import java.util.*;

public class Main {
    ${details.methodSignature} {`,
    starterUserCode: '        // Write your code here\n        ',
    suffixCode: `    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
${main}
    }

    private static int[] readInts(Scanner sc, int count) {
        int[] values = new int[count];
        for (int i = 0; i < count; i++) values[i] = sc.nextInt();
        return values;
    }

    private static void printValues(Collection<Integer> values) {
        if (values.isEmpty()) {
            System.out.println("EMPTY");
            return;
        }
        StringJoiner line = new StringJoiner(" ");
        for (int value : values) line.add(Integer.toString(value));
        System.out.println(line);
    }
}`,
    referenceSolution: solution,
    testcases: cases.map(([input, expectedOutput, explanation], index) => ({
      id: index + 1, input, expectedOutput, explanation, isHidden: false
    }))
  };
}

const intListInput = 'The first line contains N. The next line contains N space-separated integers.';
const spaceSeparated = 'Print the returned values on one line separated by spaces. Print EMPTY if the result has no values.';
const readList = (type, variable, method) => `        int n = sc.nextInt();
        ${type}<Integer> ${variable} = new ${type}<>();
        for (int i = 0; i < n; i++) ${variable}.add(sc.nextInt());
        printValues(${method}(${variable}));`;

export const listExamQuestions = [
  question({
    id: 3101, title: 'Cloud Server Health Monitoring', marks: 5, difficulty: 'Easy',
    concept: 'ArrayList traversal and filtering',
    statement: 'A cloud provider stores CPU usage percentages in an ArrayList. Return a new list containing the readings at or above 80%. Keep the original order and keep repeated readings. Return an empty list when no server is overloaded.',
    methodSignature: 'public static ArrayList<Integer> findOverloadedServers(ArrayList<Integer> cpuUsage)',
    inputFormat: intListInput,
    outputFormat: spaceSeparated,
    constraints: '1 <= N <= 100,000\n0 <= CPU usage <= 100',
    main: readList('ArrayList', 'cpuUsage', 'findOverloadedServers'),
    solution: `        ArrayList<Integer> overloaded = new ArrayList<>();
        for (int usage : cpuUsage) {
            if (usage >= 80) overloaded.add(usage);
        }
        return overloaded;`,
    cases: [
      ['6\n65 80 92 79 80 100', '80 92 80 100', 'Exactly 80 qualifies, and both occurrences are retained.'],
      ['3\n0 79 60', 'EMPTY', 'None reaches 80.'],
      ['1\n80', '80', 'A single reading at the threshold qualifies.'],
      ['3\n100 99 90', '100 99 90', 'All readings qualify in their original order.']
    ]
  }),
  question({
    id: 3102, title: 'Stock Trading - Price Trend Analyzer', marks: 5, difficulty: 'Easy',
    concept: 'LinkedList traversal and adjacent comparisons',
    statement: 'Closing prices are stored in a LinkedList in session order. Return a new LinkedList containing every price strictly greater than the one immediately before it. Skip the first price, skip ties, and keep the order of all increases.',
    methodSignature: 'public static LinkedList<Integer> findIncreasingPrices(LinkedList<Integer> prices)',
    inputFormat: intListInput,
    outputFormat: spaceSeparated,
    constraints: '1 <= N <= 100,000\n1 <= price <= 1,000,000,000',
    main: readList('LinkedList', 'prices', 'findIncreasingPrices'),
    solution: `        LinkedList<Integer> increases = new LinkedList<>();
        int previous = 0;
        boolean first = true;
        for (int price : prices) {
            if (!first && price > previous) increases.add(price);
            previous = price;
            first = false;
        }
        return increases;`,
    cases: [
      ['7\n100 105 105 98 104 103 110', '105 104 110', '104 qualifies because it follows 98, even though an earlier price was higher.'],
      ['1\n60', 'EMPTY', 'The only session has no predecessor.'],
      ['4\n80 70 70 10', 'EMPTY', 'Decreases and ties are skipped.'],
      ['5\n1 3 2 3 4', '3 3 4', 'Equal qualifying values from different sessions are both retained.']
    ]
  }),
  question({
    id: 3103, title: 'Move All Zeros to the End', marks: 5, difficulty: 'Easy',
    concept: 'Stable in-place updates with ArrayList.get and set',
    statement: 'A sensor stores readings in an ArrayList. Move all zero readings to the end of the same list, keeping all nonzero readings in their original relative order. Return the updated list. Use constant extra space.',
    methodSignature: 'public static ArrayList<Integer> moveZeros(ArrayList<Integer> readings)',
    inputFormat: intListInput,
    outputFormat: spaceSeparated,
    constraints: '1 <= N <= 100,000\nEach reading is a signed 32-bit integer.',
    main: readList('ArrayList', 'readings', 'moveZeros'),
    solution: `        int write = 0;
        for (int value : readings) {
            if (value != 0) readings.set(write++, value);
        }
        while (write < readings.size()) readings.set(write++, 0);
        return readings;`,
    cases: [
      ['8\n0 5 0 3 12 0 7 0', '5 3 12 7 0 0 0 0', 'The nonzero readings retain their order.'],
      ['3\n0 0 0', '0 0 0', 'All readings are zero.'],
      ['4\n3 -2 3 7', '3 -2 3 7', 'A list with no zeros stays in the same order.'],
      ['4\n0 -3 0 -1', '-3 -1 0 0', 'Negative readings count as nonzero.']
    ]
  }),
  question({
    id: 3104, title: 'Library Book Inventory', marks: 5, difficulty: 'Medium',
    concept: 'ArrayList append and membership checks',
    statement: 'A library receives a shipment of book IDs. Append each incoming ID only if it is absent from the current inventory, including IDs already added from this shipment. Preserve the order of existing books and process the new IDs in shipment order.',
    methodSignature: 'public static ArrayList<Integer> updateInventory(ArrayList<Integer> books, int[] newBooks)',
    inputFormat: 'Read N and the N existing IDs, then M and the M shipment IDs. A group of zero IDs has no entries.',
    outputFormat: spaceSeparated,
    constraints: '0 <= N, M <= 100,000\n1 <= book ID <= 1,000,000,000\nExisting IDs are distinct.',
    main: `        ArrayList<Integer> books = new ArrayList<>();
        for (int id : readInts(sc, sc.nextInt())) books.add(id);
        int[] newBooks = readInts(sc, sc.nextInt());
        printValues(updateInventory(books, newBooks));`,
    solution: `        Set<Integer> present = new HashSet<>(books);
        for (int id : newBooks) {
            if (present.add(id)) books.add(id);
        }
        return books;`,
    cases: [
      ['3\n101 102 103\n5\n102 104 105 101 106', '101 102 103 104 105 106', 'Only 104, 105 and 106 are new.'],
      ['0\n4\n9 7 9 7', '9 7', 'An empty library accepts the first instance of each incoming ID.'],
      ['2\n5 1\n0', '5 1', 'No shipment leaves the existing order intact.'],
      ['0\n0', 'EMPTY', 'There are no books in either group.']
    ]
  }),
  question({
    id: 3105, title: 'College Club Membership Management', marks: 10, difficulty: 'Medium',
    concept: 'ArrayList removal, membership and ordered updates',
    statement: 'The Programming Club updates its member list at the start of a semester. First remove every ID listed as graduated. Then process the new applications in order, appending each ID only when it is absent from the current list. A removed ID that appears among the applications is eligible to join again. Keep all remaining members in their original relative order.',
    methodSignature: 'public static ArrayList<Integer> updateMembers(ArrayList<Integer> members, int[] graduated, int[] newMembers)',
    inputFormat: 'Read three groups in order: N and N current member IDs, G and G graduated IDs, then M and M applicant IDs. Zero means the group has no IDs.',
    outputFormat: spaceSeparated,
    constraints: '0 <= N, G, M <= 100,000\n1 <= ID <= 1,000,000,000\nThe initial member list has distinct IDs.',
    main: `        ArrayList<Integer> members = new ArrayList<>();
        for (int id : readInts(sc, sc.nextInt())) members.add(id);
        int[] graduated = readInts(sc, sc.nextInt());
        int[] newMembers = readInts(sc, sc.nextInt());
        printValues(updateMembers(members, graduated, newMembers));`,
    solution: `        Set<Integer> removed = new HashSet<>();
        for (int id : graduated) removed.add(id);
        members.removeIf(removed::contains);

        Set<Integer> present = new HashSet<>(members);
        for (int id : newMembers) {
            if (present.add(id)) members.add(id);
        }
        return members;`,
    cases: [
      ['4\n101 102 103 104\n2\n102 104\n5\n103 105 105 106 102', '101 103 105 106 102', '103 stays in place and 102 can rejoin at the end.'],
      ['2\n4 9\n3\n4 8 9\n0', 'EMPTY', 'An unknown graduated ID has no effect, and all current members leave.'],
      ['0\n0\n4\n3 3 5 2', '3 5 2', 'Repeated applications only add one member.'],
      ['3\n2 3 4\n0\n3\n2 4 3', '2 3 4', 'Applications from current members leave their positions unchanged.']
    ]
  }),
  question({
    id: 3106, title: 'Web Browser Tab History Analyzer', marks: 10, difficulty: 'Hard',
    concept: 'LinkedList traversal, frequency counting and first occurrence',
    statement: 'A browser stores website visits as IDs in a LinkedList. Return a new LinkedList with the IDs visited more than once. Include each qualifying ID once, in order of its first visit. Leave the supplied history unchanged. Return an empty list if nothing repeats.',
    methodSignature: 'public static LinkedList<Integer> findFrequentSites(LinkedList<Integer> history)',
    inputFormat: intListInput,
    outputFormat: spaceSeparated,
    constraints: '1 <= N <= 100,000\n1 <= website ID <= 1,000,000,000',
    main: readList('LinkedList', 'history', 'findFrequentSites'),
    solution: `        Map<Integer, Integer> visits = new LinkedHashMap<>();
        for (int id : history) visits.merge(id, 1, Integer::sum);

        LinkedList<Integer> result = new LinkedList<>();
        for (Map.Entry<Integer, Integer> site : visits.entrySet()) {
            if (site.getValue() > 1) result.add(site.getKey());
        }
        return result;`,
    cases: [
      ['10\n101 205 310 101 450 205 101 520 310 600', '101 205 310', '101, 205 and 310 repeat. Their first visits determine the order.'],
      ['6\n20 10 10 99 20 10', '20 10', '10 repeats first, but 20 was visited first.'],
      ['4\n1 2 3 4', 'EMPTY', 'No site repeats.'],
      ['4\n50 50 50 50', '50', 'The repeated ID appears only once.'],
      ['1\n1000000000', 'EMPTY', 'One visit to a large ID is still just one visit.']
    ]
  })
];

export const listScenarioQuestions = [
  question({
    id: 3107, title: 'Factory Machine Temperature Monitoring', marks: 5, difficulty: 'Easy',
    concept: 'ArrayList traversal and consecutive readings',
    statement: 'A factory samples machine temperatures once per minute. Return the indices where an overheating streak starts. A streak consists of one or more consecutive readings at or above 90°C. Use zero-based indices.',
    methodSignature: 'public static ArrayList<Integer> findOverheatStarts(ArrayList<Integer> readings)',
    inputFormat: intListInput, outputFormat: spaceSeparated,
    constraints: '1 <= N <= 100,000\n-40 <= temperature <= 200',
    main: readList('ArrayList', 'readings', 'findOverheatStarts'),
    solution: `        ArrayList<Integer> starts = new ArrayList<>();
        boolean overheating = false;
        for (int i = 0; i < readings.size(); i++) {
            boolean hot = readings.get(i) >= 90;
            if (hot && !overheating) starts.add(i);
            overheating = hot;
        }
        return starts;`,
    cases: [
      ['7\n89 90 110 70 99 95 90', '1 4', 'Only the first reading of each streak is reported.'],
      ['4\n90 91 90 100', '0', 'The streak starts at the first reading.'],
      ['2\n-40 89', 'EMPTY', 'There is no overheating streak.'],
      ['5\n90 80 90 80 90', '0 2 4', 'One reading below 90 separates streaks.']
    ]
  }),
  question({
    id: 3108, title: 'Hospital Patient Record Management', marks: 10, difficulty: 'Hard',
    concept: 'LinkedList editing with ListIterator',
    statement: 'A hospital keeps patient IDs in admission order. Discharged patients leave the list. Each transfer has an anchor ID and an incoming ID. In transfer order, insert the incoming ID immediately after the anchor if the anchor exists and the incoming ID is absent. An inserted patient can anchor a later transfer.',
    methodSignature: 'public static LinkedList<Integer> updatePatients(LinkedList<Integer> patients, int[] discharged, int[][] transfers)',
    inputFormat: 'Read N and N current patient IDs, D and D discharged IDs, then T and T pairs of anchor ID and incoming ID.',
    outputFormat: spaceSeparated,
    constraints: '0 <= N, D, T <= 1,000\n1 <= ID <= 1,000,000,000\nInitial patient IDs are distinct.',
    main: `        LinkedList<Integer> patients = new LinkedList<>();
        for (int id : readInts(sc, sc.nextInt())) patients.add(id);
        int[] discharged = readInts(sc, sc.nextInt());
        int[][] transfers = new int[sc.nextInt()][2];
        for (int[] transfer : transfers) {
            transfer[0] = sc.nextInt();
            transfer[1] = sc.nextInt();
        }
        printValues(updatePatients(patients, discharged, transfers));`,
    solution: `        Set<Integer> removed = new HashSet<>();
        for (int id : discharged) removed.add(id);
        patients.removeIf(removed::contains);
        Set<Integer> present = new HashSet<>(patients);
        for (int[] transfer : transfers) {
            int anchor = transfer[0], incoming = transfer[1];
            if (!present.contains(anchor) || !present.add(incoming)) continue;
            ListIterator<Integer> iterator = patients.listIterator();
            while (iterator.next() != anchor) {
                // Seek the anchor before inserting immediately after it.
            }
            iterator.add(incoming);
        }
        return patients;`,
    cases: [
      ['4\n11 12 13 14\n1\n12\n4\n11 15\n12 16\n15 17\n13 14', '11 15 17 13 14', 'A transferred patient can anchor another transfer.'],
      ['1\n9\n1\n9\n1\n9 10', 'EMPTY', 'A discharged anchor cannot receive a transfer.'],
      ['1\n1\n0\n2\n1 2\n1 3', '1 3 2', 'The second insert goes immediately after the same anchor.'],
      ['2\n8 4\n0\n0', '8 4', 'No updates preserve admission order.']
    ]
  }),
  question({
    id: 3109, title: 'Restaurant Table Booking System', marks: 10, difficulty: 'Hard',
    concept: 'ArrayList indexed updates and smallest eligible table',
    statement: 'Tables are numbered from 1 in input order. Process BOOK size by assigning the available table with the smallest capacity that fits; break capacity ties by the smallest table number. Print its number, or -1 if none fits. CANCEL number makes that table available again, including a table already free. Cancelling produces no output.',
    methodSignature: 'public static void processBookings(ArrayList<Integer> capacities, Scanner sc, int q)',
    inputFormat: 'Read N and the N table capacities, then Q and Q commands. Each command is BOOK size or CANCEL tableNumber.',
    outputFormat: 'Print one answer per BOOK command, each on its own line.',
    constraints: '1 <= N, Q <= 2,000\n1 <= capacity, group size <= 100\nCANCEL always names an existing table.',
    main: `        ArrayList<Integer> capacities = new ArrayList<>();
        for (int size : readInts(sc, sc.nextInt())) capacities.add(size);
        processBookings(capacities, sc, sc.nextInt());`,
    solution: `        boolean[] taken = new boolean[capacities.size()];
        for (int i = 0; i < q; i++) {
            String action = sc.next();
            int value = sc.nextInt();
            if (action.equals("CANCEL")) {
                taken[value - 1] = false;
                continue;
            }
            int best = -1;
            for (int table = 0; table < capacities.size(); table++) {
                int capacity = capacities.get(table);
                if (!taken[table] && capacity >= value
                        && (best == -1 || capacity < capacities.get(best))) best = table;
            }
            if (best != -1) taken[best] = true;
            System.out.println(best == -1 ? -1 : best + 1);
        }`,
    cases: [
      ['4\n6 2 4 4\n6\nBOOK 3\nBOOK 4\nBOOK 3\nBOOK 3\nCANCEL 3\nBOOK 4', '3\n4\n1\n-1\n3', 'Equal capacities use table number, and cancellations free the table.'],
      ['1\n2\n4\nCANCEL 1\nBOOK 3\nBOOK 2\nBOOK 1', '-1\n1\n-1', 'Cancelling a free table is harmless.'],
      ['2\n8 4\n2\nBOOK 3\nBOOK 7', '2\n1', 'The smallest adequate capacity takes priority over table number.'],
      ['1\n5\n1\nCANCEL 1', '', 'A batch with no bookings produces no output.']
    ]
  })
];

export const mapExamQuestions = [
  question({
    id: 3201, title: 'Online Voting Fraud Detection', marks: 5, difficulty: 'Medium',
    concept: 'LinkedHashMap counting and first-occurrence order',
    statement: 'The platform records one voter ID for every ballot. Return each ID that occurs more than once, once per ID and in order of first appearance. If no ID repeats, return an empty list.',
    methodSignature: 'public static ArrayList<Integer> detectDuplicateVotes(ArrayList<Integer> voterIds)',
    inputFormat: intListInput, outputFormat: spaceSeparated,
    constraints: '1 <= N <= 1,000\n100 <= voter ID <= 999',
    main: readList('ArrayList', 'voterIds', 'detectDuplicateVotes'),
    solution: `        Map<Integer, Integer> votes = new LinkedHashMap<>();
        for (int id : voterIds) votes.merge(id, 1, Integer::sum);
        ArrayList<Integer> suspicious = new ArrayList<>();
        for (Map.Entry<Integer, Integer> entry : votes.entrySet()) {
            if (entry.getValue() > 1) suspicious.add(entry.getKey());
        }
        return suspicious;`,
    cases: [
      ['8\n111 222 333 222 444 111 333 555', '111 222 333', '222 repeats first, but 111 appears first.'],
      ['3\n100 700 999', 'EMPTY', 'No ID repeats.'],
      ['6\n999 100 100 999 999 100', '999 100', 'Each ID appears once in the report.'],
      ['1\n100', 'EMPTY', 'One ballot cannot be a duplicate.']
    ]
  }),
  question({
    id: 3202, title: 'Warehouse Stock Reconciliation', marks: 10, difficulty: 'Hard',
    concept: 'TreeMap aggregation, missing keys and ordered reporting',
    statement: 'A warehouse begins with zero stock. Apply signed changes in chronological order. A change that would make stock negative is rejected and leaves the current stock intact. Print the count of rejected changes, then a report of products with positive stock sorted by product code.',
    methodSignature: 'public static void reconcileStock(Scanner sc, int n)',
    inputFormat: 'Read N followed by N pairs of productCode and signed change.',
    outputFormat: 'Print Rejected: X, then one line per product as code quantity. Print EMPTY on the second line when every balance is zero.',
    constraints: '1 <= N <= 100,000\nProduct codes contain 1–12 uppercase ASCII letters.\n-1,000,000,000 <= change <= 1,000,000,000\nTotals may exceed a signed 32-bit integer.',
    main: '        reconcileStock(sc, sc.nextInt());',
    solution: `        Map<String, Long> quantities = new TreeMap<>();
        int rejected = 0;
        for (int i = 0; i < n; i++) {
            String product = sc.next();
            long next = quantities.getOrDefault(product, 0L) + sc.nextLong();
            if (next < 0) rejected++;
            else if (next == 0) quantities.remove(product);
            else quantities.put(product, next);
        }
        System.out.println("Rejected: " + rejected);
        if (quantities.isEmpty()) System.out.println("EMPTY");
        for (Map.Entry<String, Long> entry : quantities.entrySet()) {
            System.out.println(entry.getKey() + " " + entry.getValue());
        }`,
    cases: [
      ['6\nTEA 5\nRICE -1\nTEA -5\nOIL 7\nOIL -8\nRICE 3', 'Rejected: 2\nOIL 7\nRICE 3', 'Rejected updates leave stock intact, and zero stock is omitted.'],
      ['3\nA -1\nA 2\nA -2', 'Rejected: 1\nEMPTY', 'Stock returns to zero.'],
      ['3\nB 1000000000\nB 1000000000\nB 1000000000', 'Rejected: 0\nB 3000000000', 'Accumulated stock requires long.'],
      ['3\nZ 1\nA 2\nZ 0', 'Rejected: 0\nA 2\nZ 1', 'The report follows key order.']
    ]
  })
];

export const setExamQuestions = [
  question({
    id: 3301, title: 'Check Whether an Element Exists', marks: 5, difficulty: 'Easy',
    concept: 'HashSet construction and contains',
    statement: 'A dispatcher needs to check whether a package ID is present in a delivery batch. Build a set from the recorded IDs and return true if it contains the requested ID.',
    methodSignature: 'public static boolean containsId(int[] ids, int target)',
    inputFormat: 'Read N, the N IDs, and the target ID.',
    outputFormat: 'Print true or false.',
    constraints: '0 <= N <= 100,000\nIDs are signed 32-bit integers.',
    main: `        int[] ids = readInts(sc, sc.nextInt());
        System.out.println(containsId(ids, sc.nextInt()));`,
    solution: `        Set<Integer> present = new HashSet<>();
        for (int id : ids) present.add(id);
        return present.contains(target);`,
    cases: [
      ['5\n4 5 3 5 7\n5', 'true', 'An ID present multiple times is still present.'],
      ['3\n1 3 5\n2', 'false', 'The requested ID is missing.'],
      ['0\n0', 'false', 'An empty batch contains no IDs.'],
      ['2\n-2147483648 1\n-2147483648', 'true', 'The smallest signed integer is valid.']
    ]
  }),
  question({
    id: 3302, title: 'Count Unique Elements', marks: 5, difficulty: 'Easy',
    concept: 'HashSet size',
    statement: 'A scanner may record the same item code more than once. Return the number of distinct codes. A code seen several times contributes one to the count.',
    methodSignature: 'public static int countDistinct(int[] codes)',
    inputFormat: intListInput, outputFormat: 'Print the distinct count as one integer.',
    constraints: '0 <= N <= 100,000\nCodes are signed 32-bit integers.',
    main: '        System.out.println(countDistinct(readInts(sc, sc.nextInt())));',
    solution: `        Set<Integer> distinct = new HashSet<>();
        for (int code : codes) distinct.add(code);
        return distinct.size();`,
    cases: [
      ['7\n9 9 2 3 2 8 3', '4', '9, 2, 3 and 8 are the distinct codes.'],
      ['0', '0', 'No readings means zero distinct codes.'],
      ['5\n4 4 4 4 4', '1', 'One code accounts for all readings.'],
      ['4\n-10 0 10 20', '4', 'All readings are distinct.']
    ]
  }),
  question({
    id: 3303, title: 'Remove Duplicates from Array', marks: 5, difficulty: 'Easy',
    concept: 'LinkedHashSet and insertion order',
    statement: 'An import can repeat the same product ID. Return the distinct IDs in first-occurrence order. Leave the supplied array intact.',
    methodSignature: 'public static Set<Integer> removeDuplicates(int[] ids)',
    inputFormat: intListInput, outputFormat: spaceSeparated,
    constraints: '0 <= N <= 100,000\nIDs are signed 32-bit integers.',
    main: '        printValues(removeDuplicates(readInts(sc, sc.nextInt())));',
    solution: `        Set<Integer> unique = new LinkedHashSet<>();
        for (int id : ids) unique.add(id);
        return unique;`,
    cases: [
      ['7\n5 1 5 4 1 4 8', '5 1 4 8', 'The result follows the first encounter of each ID.'],
      ['0', 'EMPTY', 'The import contains no IDs.'],
      ['3\n9 9 9', '9', 'Repeated copies reduce to one.'],
      ['4\n8 -6 0 -6', '8 -6 0', 'Negative IDs and zero are handled like any other value.']
    ]
  }),
  question({
    id: 3304, title: 'Find Unique Characters in a String', marks: 5, difficulty: 'Medium',
    concept: 'LinkedHashSet and stable deduplication',
    statement: 'Return the distinct characters of a label in first-appearance order, even if a character occurs more than once. Compare characters case-sensitively.',
    methodSignature: 'public static String uniqueCharacters(String text)',
    inputFormat: 'Read one line containing an ASCII alphanumeric label. The line may be empty.',
    outputFormat: 'Print the characters on one line with no separators. Print EMPTY if the label is empty.',
    constraints: '0 <= label length <= 100,000\nCharacters are A–Z, a–z, or 0–9.',
    main: `        String result = uniqueCharacters(sc.hasNextLine() ? sc.nextLine() : "");
        System.out.println(result.isEmpty() ? "EMPTY" : result);`,
    solution: `        Set<Character> seen = new LinkedHashSet<>();
        for (int i = 0; i < text.length(); i++) seen.add(text.charAt(i));
        StringBuilder result = new StringBuilder();
        for (char ch : seen) result.append(ch);
        return result.toString();`,
    cases: [
      ['banana', 'ban', 'Repeated characters remain represented by their first appearance.'],
      ['AaA00a', 'Aa0', 'Uppercase and lowercase are distinct.'],
      ['aaaa', 'a', 'The result contains one character.'],
      ['', 'EMPTY', 'There are no characters.']
    ]
  }),
  question({
    id: 3305, title: 'Exam Topper', marks: 5, difficulty: 'Easy',
    concept: 'TreeSet and maximum value',
    statement: 'An examination board needs the highest mark among N students. Because wrong answers carry a penalty, the highest mark can be negative. Find the maximum using a TreeSet of marks.',
    methodSignature: 'static int maxMarks(int[] marks, int N)',
    inputFormat: intListInput, outputFormat: 'Print one integer, the highest mark.',
    constraints: '1 <= N <= 100,000\n-1,000 <= marks[i] <= 1,000',
    main: `        int n = sc.nextInt();
        System.out.println(maxMarks(readInts(sc, n), n));`,
    solution: `        TreeSet<Integer> distinctMarks = new TreeSet<>();
        for (int i = 0; i < N; i++) distinctMarks.add(marks[i]);
        return distinctMarks.last();`,
    cases: [
      ['7\n20 30 93 71 18 82 66', '93', '93 is the largest score.'],
      ['4\n-25 -8 -40 -10', '-8', 'All scores are negative.'],
      ['4\n2 9 9 3', '9', 'Two students share the highest mark.'],
      ['1\n-1000', '-1000', 'The lone mark is at the lower bound.'],
      ['4\n-1000 0 45 1000', '1000', 'The upper bound is a valid score.'],
      ['3\n-3 0 -8', '0', 'Zero can be the maximum.']
    ]
  }),
  question({
    id: 3306, title: 'Gym Membership Management', marks: 10, difficulty: 'Hard',
    concept: 'TreeSet updates, inclusive range queries and sorted output',
    statement: 'Maintain the active membership IDs. JOIN adds an ID, LEAVE removes it, and both are harmless if the requested state already holds. RANGE low high reports the active IDs in the inclusive interval in ascending order. Print the final active membership after all commands.',
    methodSignature: 'public static void manageMembership(int[] initial, Scanner sc, int q)',
    inputFormat: 'Read N and N initial IDs, followed by Q and Q commands: JOIN id, LEAVE id, or RANGE low high.',
    outputFormat: 'For each RANGE, print IDs separated by spaces or EMPTY. Then print the final membership on one additional line in the same format.',
    constraints: '0 <= N, Q <= 10,000\n1 <= ID, low, high <= 1,000,000,000\nlow <= high\nAcross all range reports, at most 100,000 IDs are printed.',
    main: '        int[] initial = readInts(sc, sc.nextInt());\n        manageMembership(initial, sc, sc.nextInt());',
    solution: `        TreeSet<Integer> active = new TreeSet<>();
        for (int id : initial) active.add(id);
        for (int i = 0; i < q; i++) {
            String action = sc.next();
            int first = sc.nextInt();
            switch (action) {
                case "JOIN": active.add(first); break;
                case "LEAVE": active.remove(first); break;
                case "RANGE": printValues(active.subSet(first, true, sc.nextInt(), true)); break;
            }
        }
        printValues(active);`,
    cases: [
      ['4\n8 2 4 4\n6\nRANGE 2 4\nLEAVE 4\nJOIN 3\nJOIN 8\nRANGE 3 8\nLEAVE 7', '2 4\n3 8\n2 3 8', 'Duplicates collapse and both endpoints are included.'],
      ['0\n2\nRANGE 1 9\nLEAVE 3', 'EMPTY\nEMPTY', 'An empty club remains empty.'],
      ['2\n4 7\n3\nRANGE 7 7\nLEAVE 7\nRANGE 7 7', '7\nEMPTY\n4', 'A single-point query reflects subsequent removals.'],
      ['3\n9 6 1\n0', '1 6 9', 'With no commands the final roster is still sorted.']
    ]
  })
];
