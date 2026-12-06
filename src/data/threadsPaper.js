export const threadsPaper = {
  id: "ce2-threads-paper",
  day: "Day 8",
  title: "Multithreading & Sync (L26–L31)",
  subtitle: "Continuous Evaluation 2 • Thread, Runnable, Lifecycle States & Synchronization",
  totalMarks: 85,
  passingMarks: 34,
  examDate: "CE-2 Prep: L26–L31",
  instructions: [
    "Contains 35 Questions: 25 Rapid MCQs (1 Mark each) + 10 Java Multithreading Coding Quests (5 & 10 Marks).",
    "Covers Multiprogramming vs Multithreading, Concurrency vs Parallelism, Thread & Runnable.",
    "Covers Thread Lifecycle (NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED), Daemon, Priorities, Race Conditions, and synchronized locks.",
    "All Java coding test cases are deterministic and 100% visible."
  ],
  questions: [
    // ==================== SECTION A: 25 MCQs (1 Mark each) ====================
    {
      id: 1101,
      paperId: "ce2-threads-paper",
      number: "Q1",
      type: "mcq",
      title: "Program vs Process vs Thread",
      category: "Concurrency Basics",
      difficulty: "Easy",
      marks: 1,
      tagline: "Memory isolation between processes vs threads.",
      concept: "Process address space vs shared thread heap",
      statement: "Which memory regions do multiple threads within the SAME process share?",
      options: [
        "Heap and Method Area (static/global data), while each thread has its own Call Stack & PC",
        "Each thread gets its own separate Heap and Method Area",
        "Threads share the Call Stack and Program Counter, but have separate Heaps",
        "Threads share nothing with each other"
      ],
      correctAnswer: "Heap and Method Area (static/global data), while each thread has its own Call Stack & PC",
      explanation: "Threads inside one process share the Heap and Method Area (enabling fast communication, but requiring synchronization), while maintaining private stacks and program counters."
    },
    {
      id: 1102,
      paperId: "ce2-threads-paper",
      number: "Q2",
      type: "mcq",
      title: "Concurrency vs Parallelism",
      category: "Concurrency Basics",
      difficulty: "Easy",
      marks: 1,
      tagline: "Single-core time-slicing vs multi-core simultaneous execution.",
      concept: "Interleaved execution (concurrency) vs simultaneous execution (parallelism)",
      statement: "Which statement accurately distinguishes Concurrency from Parallelism?",
      options: [
        "Concurrency is dealing with multiple tasks via interleaved progress (possible on 1 core); Parallelism is executing multiple tasks literally at the same instant on multiple cores",
        "Concurrency requires multiple CPU cores; Parallelism works on 1 CPU core",
        "Concurrency and Parallelism mean the exact same thing in Java",
        "Parallelism only applies to processes, never threads"
      ],
      correctAnswer: "Concurrency is dealing with multiple tasks via interleaved progress (possible on 1 core); Parallelism is executing multiple tasks literally at the same instant on multiple cores",
      explanation: "Concurrency is about structure/interleaving (1+ cores); parallelism is simultaneous hardware execution (2+ cores)."
    },
    {
      id: 1103,
      paperId: "ce2-threads-paper",
      number: "Q3",
      type: "mcq",
      title: "Multiprogramming vs Multithreading",
      category: "Concurrency Basics",
      difficulty: "Easy",
      marks: 1,
      tagline: "OS-level process switching vs thread-level execution.",
      concept: "Context switch overhead & CPU utilization",
      statement: "Why is context switching between threads of the same process faster than switching between two separate processes?",
      options: [
        "Threads share the same virtual address space / page tables, so no full memory-map switch is needed",
        "Threads do not have any registers or call stacks",
        "The JVM disables OS scheduling for threads",
        "Processes cannot be paused by the OS scheduler"
      ],
      correctAnswer: "Threads share the same virtual address space / page tables, so no full memory-map switch is needed",
      explanation: "Process switching requires flushing/switching memory mappings (TLB/page tables), whereas threads share the same process address space."
    },
    {
      id: 1104,
      paperId: "ce2-threads-paper",
      number: "Q4",
      type: "mcq",
      title: "start() vs run() Trap",
      category: "Thread & Runnable",
      difficulty: "Easy",
      marks: 1,
      tagline: "Most common Java multithreading exam question.",
      concept: "Calling t.run() directly executes on the caller thread",
      statement: "What happens if you call t.run() directly instead of t.start() on a Thread object t?",
      options: [
        "No new thread is created; run() executes synchronously on the current (caller) thread",
        "A new background thread is created and started immediately",
        "Throws IllegalThreadStateException",
        "Compile-time error"
      ],
      correctAnswer: "No new thread is created; run() executes synchronously on the current (caller) thread",
      explanation: "Only start() registers the thread with the OS/JVM scheduler and invokes run() on a brand-new call stack."
    },
    {
      id: 1105,
      paperId: "ce2-threads-paper",
      number: "Q5",
      type: "mcq",
      title: "Calling start() Twice",
      category: "Thread & Runnable",
      difficulty: "Medium",
      marks: 1,
      tagline: "Re-starting a thread that has already been started or terminated.",
      concept: "IllegalThreadStateException on double start()",
      statement: "What happens when the following code runs?",
      codeSnippet: `Thread t = new Thread(() -> System.out.print("Hi"));
t.start();
t.start();`,
      options: [
        "Throws IllegalThreadStateException on the second t.start()",
        "Prints HiHi",
        "Ignores the second start() silently",
        "Compile-time error"
      ],
      correctAnswer: "Throws IllegalThreadStateException on the second t.start()",
      explanation: "A Java Thread can only be started once in its lifetime. Calling start() again throws IllegalThreadStateException."
    },
    {
      id: 1106,
      paperId: "ce2-threads-paper",
      number: "Q6",
      type: "mcq",
      title: "Runnable vs Extending Thread",
      category: "Thread & Runnable",
      difficulty: "Easy",
      marks: 1,
      tagline: "Why implementing Runnable is preferred over extending Thread.",
      concept: "Java single inheritance & separation of task from runner",
      statement: "Why is implementing Runnable generally preferred over extending Thread?",
      options: [
        "Java allows a class to implement Runnable while still extending another parent class, and separates task logic from thread management",
        "Runnable automatically synchronizes all methods",
        "Extending Thread does not allow overriding run()",
        "Runnable creates daemon threads by default"
      ],
      correctAnswer: "Java allows a class to implement Runnable while still extending another parent class, and separates task logic from thread management",
      explanation: "Java supports single class inheritance only. Implementing Runnable preserves inheritance freedom and works cleanly with Executors/lambdas."
    },
    {
      id: 1107,
      paperId: "ce2-threads-paper",
      number: "Q7",
      type: "mcq",
      title: "Thread.sleep() Lock Behavior",
      category: "Thread & Runnable",
      difficulty: "Medium",
      marks: 1,
      tagline: "Does sleep() release the synchronized intrinsic lock?",
      concept: "sleep() keeps locks; wait() releases locks",
      statement: "If a thread calls Thread.sleep(1000) while inside a synchronized block, what happens to the monitor lock it holds?",
      options: [
        "The thread KEEPS holding the lock while sleeping (TIMED_WAITING)",
        "The thread immediately releases the lock",
        "Throws IllegalMonitorStateException",
        "The JVM transfers the lock to the highest-priority thread"
      ],
      correctAnswer: "The thread KEEPS holding the lock while sleeping (TIMED_WAITING)",
      explanation: "Thread.sleep() pauses execution without releasing any monitor locks, unlike Object.wait() which releases the lock."
    },
    {
      id: 1108,
      paperId: "ce2-threads-paper",
      number: "Q8",
      type: "mcq",
      title: "join() Method Behavior",
      category: "Thread & Runnable",
      difficulty: "Easy",
      marks: 1,
      tagline: "Coordinating thread completion order with join().",
      concept: "Caller thread enters WAITING until target thread finishes",
      statement: "When the main thread executes worker.join(), what happens?",
      options: [
        "The main thread pauses in WAITING state until worker finishes (TERMINATED)",
        "The worker thread pauses until main finishes",
        "Both threads terminate immediately",
        "worker is converted into a daemon thread"
      ],
      correctAnswer: "The main thread pauses in WAITING state until worker finishes (TERMINATED)",
      explanation: "Calling t.join() causes the current calling thread to wait until thread t completes its execution."
    },
    {
      id: 1109,
      paperId: "ce2-threads-paper",
      number: "Q9",
      type: "mcq",
      title: "interrupt() & Interrupted Flag",
      category: "Thread & Runnable",
      difficulty: "Hard",
      marks: 1,
      tagline: "What interrupt() does when a thread is sleeping vs running.",
      concept: "InterruptedException clears the interrupt status flag",
      statement: "A thread is blocked inside Thread.sleep(5000). Another thread calls t.interrupt(). Inside t's catch (InterruptedException e) block, what does Thread.currentThread().isInterrupted() return?",
      options: [
        "false (throwing InterruptedException clears the interrupt flag)",
        "true (the flag stays true permanently)",
        "Throws SecurityException",
        "Returns null"
      ],
      correctAnswer: "false (throwing InterruptedException clears the interrupt flag)",
      explanation: "When sleep()/wait()/join() throws InterruptedException, the JVM clears the interrupted flag back to false (which is why best practice is to call Thread.currentThread().interrupt() again if re-propagating)."
    },
    {
      id: 1110,
      paperId: "ce2-threads-paper",
      number: "Q10",
      type: "mcq",
      title: "Thread.State Enum Values",
      category: "Thread Lifecycle",
      difficulty: "Easy",
      marks: 1,
      tagline: "The 6 official states in java.lang.Thread.State.",
      concept: "All 6 Java Thread.State enum constants",
      statement: "Which list contains ALL 6 official thread states in Java's Thread.State enum?",
      options: [
        "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED",
        "NEW, READY, RUNNING, SLEEPING, WAITING, DEAD",
        "CREATED, RUNNABLE, SUSPENDED, BLOCKED, SLEEPING, STOPPED",
        "NEW, ACTIVE, WAITING, LOCKED, FINISHED, KILLED"
      ],
      correctAnswer: "NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED",
      explanation: "Java combines OS 'Ready' and 'Running' into a single RUNNABLE state. The 6 states are NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED."
    },
    {
      id: 1111,
      paperId: "ce2-threads-paper",
      number: "Q11",
      type: "mcq",
      title: "BLOCKED vs WAITING State",
      category: "Thread Lifecycle",
      difficulty: "Medium",
      marks: 1,
      tagline: "Distinguishing monitor lock contention from wait()/join().",
      concept: "BLOCKED (waiting to acquire monitor lock) vs WAITING (wait/join)",
      statement: "When does a thread enter the Thread.State.BLOCKED state in Java?",
      options: [
        "When it tries to enter a synchronized block/method whose intrinsic lock is currently held by another thread",
        "When it calls Thread.sleep(500)",
        "When it calls otherThread.join() without timeout",
        "Immediately after new Thread() before start() is called"
      ],
      correctAnswer: "When it tries to enter a synchronized block/method whose intrinsic lock is currently held by another thread",
      explanation: "A thread is BLOCKED specifically while waiting to acquire an intrinsic monitor lock. join() without timeout puts it in WAITING; sleep(500) puts it in TIMED_WAITING."
    },
    {
      id: 1112,
      paperId: "ce2-threads-paper",
      number: "Q12",
      type: "mcq",
      title: "TIMED_WAITING Triggers",
      category: "Thread Lifecycle",
      difficulty: "Easy",
      marks: 1,
      tagline: "Which calls put a thread into TIMED_WAITING.",
      concept: "Timed blocking methods",
      statement: "Which of the following puts the current thread into TIMED_WAITING?",
      options: [
        "Thread.sleep(1000), t.join(500), or lockObj.wait(500)",
        "t.join() with no arguments",
        "lockObj.wait() with no arguments",
        "Waiting to acquire a synchronized lock"
      ],
      correctAnswer: "Thread.sleep(1000), t.join(500), or lockObj.wait(500)",
      explanation: "Any sleep() or timed wait(ms)/join(ms) transitions the thread into TIMED_WAITING."
    },
    {
      id: 1113,
      paperId: "ce2-threads-paper",
      number: "Q13",
      type: "mcq",
      title: "Daemon Thread Lifecycle Rule",
      category: "Thread Lifecycle",
      difficulty: "Medium",
      marks: 1,
      tagline: "JVM shutdown behavior & when setDaemon() must be called.",
      concept: "setDaemon(true) before start() + JVM exit when only daemons remain",
      statement: "What happens if you call t.setDaemon(true) AFTER calling t.start()?",
      options: [
        "Throws IllegalThreadStateException",
        "Converts the running thread into a daemon thread cleanly",
        "Only takes effect after t.sleep()",
        "Is silently ignored"
      ],
      correctAnswer: "Throws IllegalThreadStateException",
      explanation: "setDaemon(true) MUST be called before start(). Calling it on a live/started thread throws IllegalThreadStateException. Also, the JVM exits as soon as all non-daemon (user) threads finish."
    },
    {
      id: 1114,
      paperId: "ce2-threads-paper",
      number: "Q14",
      type: "mcq",
      title: "Thread Priority Constants",
      category: "Thread Lifecycle",
      difficulty: "Easy",
      marks: 1,
      tagline: "Default, min, and max thread priority values in Java.",
      concept: "MIN_PRIORITY=1, NORM_PRIORITY=5, MAX_PRIORITY=10",
      statement: "What are the values of Thread.MIN_PRIORITY, Thread.NORM_PRIORITY, and Thread.MAX_PRIORITY respectively?",
      options: [
        "1, 5, 10",
        "0, 5, 10",
        "1, 4, 8",
        "0, 50, 100"
      ],
      correctAnswer: "1, 5, 10",
      explanation: "Java thread priorities range from 1 (MIN_PRIORITY) to 10 (MAX_PRIORITY), with default 5 (NORM_PRIORITY). Note: priorities are scheduling hints, not strict guarantees."
    },
    {
      id: 1115,
      paperId: "ce2-threads-paper",
      number: "Q15",
      type: "mcq",
      title: "Execution Trace: State Before & After",
      category: "Thread Lifecycle",
      difficulty: "Medium",
      marks: 1,
      tagline: "Tracing t.getState() across thread lifecycle.",
      concept: "NEW -> RUNNABLE -> TERMINATED",
      statement: "What does this snippet guarantee to print for the FIRST and LAST lines?",
      codeSnippet: `Thread t = new Thread(() -> {});
System.out.println(t.getState());
t.start();
t.join();
System.out.println(t.getState());`,
      options: [
        "NEW then TERMINATED",
        "RUNNABLE then TERMINATED",
        "NEW then WAITING",
        "NEW then RUNNABLE"
      ],
      correctAnswer: "NEW then TERMINATED",
      explanation: "Before start(), a Thread is always NEW. After start() and join() returns, the thread has finished and is always TERMINATED."
    },
    {
      id: 1116,
      paperId: "ce2-threads-paper",
      number: "Q16",
      type: "mcq",
      title: "What Causes a Race Condition?",
      category: "Synchronization & Locks",
      difficulty: "Easy",
      marks: 1,
      tagline: "Shared mutable state without mutual exclusion.",
      concept: "Race condition definition & critical section",
      statement: "Which combination of conditions creates a race condition?",
      options: [
        "Multiple threads concurrently accessing shared mutable data where at least one thread writes without synchronization",
        "Multiple threads reading an immutable final String simultaneously",
        "Each thread modifying only its own local variables inside run()",
        "A single thread incrementing a static counter 1,000,000 times"
      ],
      correctAnswer: "Multiple threads concurrently accessing shared mutable data where at least one thread writes without synchronization",
      explanation: "Race conditions occur when outcome depends on unpredictable thread interleaving over shared mutable state (a critical section) without synchronization."
    },
    {
      id: 1117,
      paperId: "ce2-threads-paper",
      number: "Q17",
      type: "mcq",
      title: "Why count++ Is NOT Atomic",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 1,
      tagline: "Three CPU/bytecode steps behind count++.",
      concept: "Read-Modify-Write non-atomicity",
      statement: "Two threads each run count++ 10,000 times on a shared int count = 0 without synchronization. Why is the final value often LESS than 20,000?",
      options: [
        "count++ is 3 steps (read, increment, write), so two threads can read the same old value and overwrite each other's update",
        "Java's + operator randomly skips iterations under multithreading",
        "int overflows at 10,000 in multi-threaded mode",
        "The garbage collector resets shared ints between threads"
      ],
      correctAnswer: "count++ is 3 steps (read, increment, write), so two threads can read the same old value and overwrite each other's update",
      explanation: "Read-modify-write is not atomic; lost updates occur when threads interleave between reading count and writing count + 1."
    },
    {
      id: 1118,
      paperId: "ce2-threads-paper",
      number: "Q18",
      type: "mcq",
      title: "Intrinsic Lock (Monitor) Object",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 1,
      tagline: "Which object's lock is acquired by instance vs static synchronized methods.",
      concept: "Instance lock (this) vs Class lock (ClassName.class)",
      statement: "If a class Counter has a `public synchronized void inc()` method and a `public static synchronized void reset()` method, can Thread A execute inc() while Thread B executes reset() at the same time?",
      options: [
        "Yes — inc() locks the instance (this), while static reset() locks Counter.class (two different locks)",
        "No — both acquire the exact same lock",
        "No — static synchronized blocks all instance methods in the JVM",
        "Compile-time error"
      ],
      correctAnswer: "Yes — inc() locks the instance (this), while static reset() locks Counter.class (two different locks)",
      explanation: "Instance synchronized methods acquire the monitor of `this`; static synchronized methods acquire the monitor of `Counter.class`. They are independent locks."
    },
    {
      id: 1119,
      paperId: "ce2-threads-paper",
      number: "Q19",
      type: "mcq",
      title: "Synchronized Block Advantage",
      category: "Synchronization & Locks",
      difficulty: "Easy",
      marks: 1,
      tagline: "Why synchronized(lock) blocks can outperform synchronized methods.",
      concept: "Fine-grained critical section locking",
      statement: "Why is a synchronized(this) block around only 3 lines often preferred over making an entire 50-line method synchronized?",
      options: [
        "It narrows the critical section, reducing lock contention and letting non-shared work run concurrently",
        "A synchronized block does not acquire any intrinsic lock",
        "A synchronized method cannot access instance fields",
        "Synchronized blocks automatically prevent deadlocks in all programs"
      ],
      correctAnswer: "It narrows the critical section, reducing lock contention and letting non-shared work run concurrently",
      explanation: "Locking only the minimal critical section improves throughput and scalability while still protecting shared state."
    },
    {
      id: 1120,
      paperId: "ce2-threads-paper",
      number: "Q20",
      type: "mcq",
      title: "volatile Visibility vs Atomicity",
      category: "Synchronization & Locks",
      difficulty: "Hard",
      marks: 1,
      tagline: "Classic exam trap: does volatile make count++ thread-safe?",
      concept: "Memory visibility (volatile) vs compound atomicity (synchronized/AtomicInteger)",
      statement: "If you declare `volatile int count = 0;` and two threads execute `count++` concurrently without synchronized, is `count` guaranteed to be accurate?",
      options: [
        "No — volatile guarantees visibility across threads, NOT atomicity of read-modify-write (count++)",
        "Yes — volatile makes every operation atomic",
        "Yes — volatile acquires the object's intrinsic lock",
        "Compile-time error because volatile cannot be used on int"
      ],
      correctAnswer: "No — volatile guarantees visibility across threads, NOT atomicity of read-modify-write (count++)",
      explanation: "volatile ensures reads/writes go directly to main memory (fixing visibility), but compound actions like count++ still suffer lost updates without synchronized or AtomicInteger."
    },
    {
      id: 1121,
      paperId: "ce2-threads-paper",
      number: "Q21",
      type: "mcq",
      title: "Reentrant Intrinsic Locks",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 1,
      tagline: "Calling a synchronized method from another synchronized method on the same object.",
      concept: "Reentrancy of Java intrinsic locks",
      statement: "Suppose `synchronized void outer()` calls `synchronized void inner()` on the SAME object. What happens?",
      options: [
        "It succeeds immediately because Java intrinsic locks are reentrant for the owning thread",
        "The thread deadlocks on itself permanently",
        "Throws IllegalMonitorStateException",
        "inner() runs without holding any lock"
      ],
      correctAnswer: "It succeeds immediately because Java intrinsic locks are reentrant for the owning thread",
      explanation: "Monitor locks in Java are reentrant: a thread already holding an object's lock can re-enter any synchronized block/method guarded by that same lock."
    },
    {
      id: 1122,
      paperId: "ce2-threads-paper",
      number: "Q22",
      type: "mcq",
      title: "Daemon Thread Shutdown Trap",
      category: "Thread Lifecycle",
      difficulty: "Medium",
      marks: 1,
      tagline: "What happens to a sleeping daemon thread when main exits.",
      concept: "JVM exits when all user threads terminate",
      statement: "A program spawns a daemon thread that loops forever printing \"Tick\" every 1s, and then main() finishes immediately. What happens?",
      options: [
        "The JVM exits once main finishes, abruptly stopping the daemon thread",
        "The JVM stays alive forever until the daemon thread stops",
        "The daemon thread throws InterruptedException and keeps running",
        "Main waits automatically for daemon threads to finish"
      ],
      correctAnswer: "The JVM exits once main finishes, abruptly stopping the daemon thread",
      explanation: "Daemon threads are background service threads. When no non-daemon (user) threads remain, the JVM terminates without waiting for daemons."
    },
    {
      id: 1123,
      paperId: "ce2-threads-paper",
      number: "Q23",
      type: "mcq",
      title: "Code Trace: Main Thread Name",
      category: "Thread & Runnable",
      difficulty: "Easy",
      marks: 1,
      tagline: "Which thread runs run() when called directly vs via start().",
      concept: "Thread.currentThread().getName() execution trace",
      statement: "What does this code print?",
      codeSnippet: `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()), "Worker");
t.run();`,
      options: [
        "main",
        "Worker",
        "Thread-0",
        "null"
      ],
      correctAnswer: "main",
      explanation: "Because t.run() was called instead of t.start(), the lambda executes on the caller thread, whose name is \"main\"."
    },
    {
      id: 1124,
      paperId: "ce2-threads-paper",
      number: "Q24",
      type: "mcq",
      title: "Deadlock Condition",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 1,
      tagline: "Circular lock acquisition order between two threads.",
      concept: "Consistent lock ordering prevents deadlock",
      statement: "Thread 1 acquires lockA then waits for lockB. Thread 2 acquires lockB then waits for lockA. What is this situation and how do you fix it?",
      options: [
        "Deadlock — fix by making both threads acquire lockA before lockB (consistent lock ordering)",
        "Race condition — fix by adding volatile to lockA",
        "Starvation — fix by setting Thread 1 priority to MAX_PRIORITY",
        "Livelock — fix by calling t.run()"
      ],
      correctAnswer: "Deadlock — fix by making both threads acquire lockA before lockB (consistent lock ordering)",
      explanation: "Circular wait causes deadlock. Enforcing a global lock acquisition order breaks the circular wait condition."
    },
    {
      id: 1125,
      paperId: "ce2-threads-paper",
      number: "Q25",
      type: "mcq",
      title: "Synchronized vs Happens-Before Visibility",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 1,
      tagline: "Synchronized provides BOTH mutual exclusion AND memory visibility.",
      concept: "Monitor unlock happens-before subsequent lock",
      statement: "Which statement about the `synchronized` keyword is TRUE?",
      options: [
        "synchronized guarantees both atomicity (mutual exclusion) of the critical section and memory visibility upon lock release/acquire",
        "synchronized only provides mutual exclusion; variables inside still must be volatile for visibility",
        "synchronized can be applied directly to instance fields (e.g., synchronized int x;)",
        "synchronized prevents two threads from reading local variables inside a method"
      ],
      correctAnswer: "synchronized guarantees both atomicity (mutual exclusion) of the critical section and memory visibility upon lock release/acquire",
      explanation: "Exiting a synchronized block flushes changes to main memory, and entering it invalidates stale CPU caches — providing both mutual exclusion and visibility."
    },

    // ==================== SECTION B: 10 CODING PROBLEMS ====================
    {
      id: 1126,
      paperId: "ce2-threads-paper",
      number: "Q26",
      type: "coding",
      title: "Runnable Sum Worker with join()",
      category: "Thread & Runnable",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Runnable task banao jo array half sum calculate kare aur join() ke baad total print kare.",
      concept: "Implementing Runnable, starting Threads, and joining before reading results",
      statement: "Given an integer array of size `N`, create two `Runnable` worker tasks:\n- Worker 1 computes the sum of indices `[0, N/2)`.\n- Worker 2 computes the sum of indices `[N/2, N)`.\n\nRun both on separate `Thread` objects, wait for both using `join()`, and print:\n`Half1: <sum1>`\n`Half2: <sum2>`\n`Total: <sum1 + sum2>`",
      sampleInput: "6\n1 2 3 4 5 6",
      sampleOutput: "Half1: 6\nHalf2: 15\nTotal: 21",
      constraints: "1 <= N <= 10^5",
      methodSignature: "static void parallelSum(int[] arr) throws InterruptedException",
      prefixCode: `import java.util.*;

public class Main {
    static void parallelSum(int[] arr) throws InterruptedException {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        parallelSum(arr);
    }
}`,
      referenceSolution: `        int mid = arr.length / 2;
        final long[] res = new long[2];
        Thread t1 = new Thread(() -> {
            long s = 0;
            for (int i = 0; i < mid; i++) s += arr[i];
            res[0] = s;
        });
        Thread t2 = new Thread(() -> {
            long s = 0;
            for (int i = mid; i < arr.length; i++) s += arr[i];
            res[1] = s;
        });
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("Half1: " + res[0]);
        System.out.println("Half2: " + res[1]);
        System.out.println("Total: " + (res[0] + res[1]));`,
      testcases: [
        { id: 1, input: "6\n1 2 3 4 5 6", expectedOutput: "Half1: 6\nHalf2: 15\nTotal: 21", isHidden: false, explanation: "Even split 3 and 3" },
        { id: 2, input: "5\n10 20 30 40 50", expectedOutput: "Half1: 30\nHalf2: 120\nTotal: 150", isHidden: false, explanation: "Odd split 2 and 3" },
        { id: 3, input: "1\n99", expectedOutput: "Half1: 0\nHalf2: 99\nTotal: 99", isHidden: false, explanation: "Single element" }
      ]
    },
    {
      id: 1127,
      paperId: "ce2-threads-paper",
      number: "Q27",
      type: "coding",
      title: "Sequential Ordered Thread Chain",
      category: "Thread & Runnable",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: N threads create karke join() se exact 1 -> N order mein print karwana.",
      concept: "Deterministic thread chaining via Thread.join()",
      statement: "Given `N` task names, spawn one `Thread` per task. Even though threads run concurrently if uncoordinated, use `join()` so each task prints strictly in input order:\n`Executed: <taskName>`",
      sampleInput: "3\nInit Load Start",
      sampleOutput: "Executed: Init\nExecuted: Load\nExecuted: Start",
      constraints: "1 <= N <= 50",
      methodSignature: "static void runSequentialChain(String[] tasks) throws InterruptedException",
      prefixCode: `import java.util.*;

public class Main {
    static void runSequentialChain(String[] tasks) throws InterruptedException {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        String[] tasks = new String[n];
        for (int i = 0; i < n; i++) tasks[i] = sc.next();
        runSequentialChain(tasks);
    }
}`,
      referenceSolution: `        for (String task : tasks) {
            Thread t = new Thread(() -> System.out.println("Executed: " + task));
            t.start();
            t.join();
        }`,
      testcases: [
        { id: 1, input: "3\nInit Load Start", expectedOutput: "Executed: Init\nExecuted: Load\nExecuted: Start", isHidden: false, explanation: "Deterministic order with join()" },
        { id: 2, input: "2\nAlpha Beta", expectedOutput: "Executed: Alpha\nExecuted: Beta", isHidden: false, explanation: "Two tasks" },
        { id: 3, input: "1\nSolo", expectedOutput: "Executed: Solo", isHidden: false, explanation: "Single task" }
      ]
    },
    {
      id: 1128,
      paperId: "ce2-threads-paper",
      number: "Q28",
      type: "coding",
      title: "Thread Lifecycle State Inspector",
      category: "Thread Lifecycle",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: Thread ki NEW, TIMED_WAITING, aur TERMINATED states capture karke print karna.",
      concept: "Observing Thread.State transitions (NEW -> TIMED_WAITING -> TERMINATED)",
      statement: "Create a `Thread` named with the given `name` that sleeps for `120` milliseconds.\nCapture and print:\n1. `Before Start: <t.getState()>`\n2. After `t.start()` and `Thread.sleep(30)` on main: `While Sleeping: <t.getState()>`\n3. After `t.join()`: `After Join: <t.getState()>`",
      sampleInput: "Worker-1",
      sampleOutput: "Name: Worker-1\nBefore Start: NEW\nWhile Sleeping: TIMED_WAITING\nAfter Join: TERMINATED",
      constraints: "Valid non-empty thread name",
      methodSignature: "static void inspectLifecycle(String name) throws InterruptedException",
      prefixCode: `import java.util.*;

public class Main {
    static void inspectLifecycle(String name) throws InterruptedException {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        inspectLifecycle(sc.next());
    }
}`,
      referenceSolution: `        Thread t = new Thread(() -> {
            try {
                Thread.sleep(120);
            } catch (InterruptedException ignored) {}
        }, name);
        System.out.println("Name: " + t.getName());
        System.out.println("Before Start: " + t.getState());
        t.start();
        Thread.sleep(30);
        System.out.println("While Sleeping: " + t.getState());
        t.join();
        System.out.println("After Join: " + t.getState());`,
      testcases: [
        { id: 1, input: "Worker-1", expectedOutput: "Name: Worker-1\nBefore Start: NEW\nWhile Sleeping: TIMED_WAITING\nAfter Join: TERMINATED", isHidden: false, explanation: "Captures NEW, TIMED_WAITING, TERMINATED" },
        { id: 2, input: "Loader", expectedOutput: "Name: Loader\nBefore Start: NEW\nWhile Sleeping: TIMED_WAITING\nAfter Join: TERMINATED", isHidden: false, explanation: "Named thread lifecycle" }
      ]
    },
    {
      id: 1129,
      paperId: "ce2-threads-paper",
      number: "Q29",
      type: "coding",
      title: "Daemon & Priority Configurator",
      category: "Thread Lifecycle",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Daemon flag aur thread priority safely set aur validate karna.",
      concept: "setDaemon(), setPriority() clamping [1..10], and running thread check",
      statement: "Given `name`, `priority` (an int), and `isDaemon` (`true`/`false`), create a `Thread`:\n- Clamp `priority` into valid range `[1, 10]` (if `< 1` use `1`, if `> 10` use `10`).\n- Set `setName(name)`, `setPriority(clampedPriority)`, and `setDaemon(isDaemon)` **before** starting.\n- Inside `run()`, print: `Running <name> | Priority=<p> | Daemon=<d>`.\n- Start and `join()` the thread (also if `isDaemon` is true, `join()` waits for it to finish printing before main exits!).",
      sampleInput: "Cleanup 15 true",
      sampleOutput: "Running Cleanup | Priority=10 | Daemon=true",
      constraints: "-100 <= priority <= 100",
      methodSignature: "static void configureAndRun(String name, int priority, boolean isDaemon) throws InterruptedException",
      prefixCode: `import java.util.*;

public class Main {
    static void configureAndRun(String name, int priority, boolean isDaemon) throws InterruptedException {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        configureAndRun(sc.next(), sc.nextInt(), sc.nextBoolean());
    }
}`,
      referenceSolution: `        int p = Math.max(Thread.MIN_PRIORITY, Math.min(Thread.MAX_PRIORITY, priority));
        Thread t = new Thread(() -> {
            Thread cur = Thread.currentThread();
            System.out.println("Running " + cur.getName() + " | Priority=" + cur.getPriority() + " | Daemon=" + cur.isDaemon());
        });
        t.setName(name);
        t.setPriority(p);
        t.setDaemon(isDaemon);
        t.start();
        t.join();`,
      testcases: [
        { id: 1, input: "Cleanup 15 true", expectedOutput: "Running Cleanup | Priority=10 | Daemon=true", isHidden: false, explanation: "Clamped to MAX_PRIORITY 10" },
        { id: 2, input: "Worker -3 false", expectedOutput: "Running Worker | Priority=1 | Daemon=false", isHidden: false, explanation: "Clamped to MIN_PRIORITY 1" },
        { id: 3, input: "Sync 7 false", expectedOutput: "Running Sync | Priority=7 | Daemon=false", isHidden: false, explanation: "Normal priority in range" }
      ]
    },
    {
      id: 1130,
      paperId: "ce2-threads-paper",
      number: "Q30",
      type: "coding",
      title: "Graceful Thread Interruption",
      category: "Thread & Runnable",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: Worker thread mein InterruptedException handle karke clean shutdown message print karna.",
      concept: "Cooperative cancellation using interrupt() and InterruptedException",
      statement: "Start a worker thread that prints `Started`, then sleeps for `5000` ms.\nIn `main` (inside `testInterrupt`): wait `30` ms (`Thread.sleep(30)`), call `worker.interrupt()`, and `worker.join()`.\nInside the worker's `catch (InterruptedException e)` block, print `Interrupted Cleanly`.",
      sampleInput: "1",
      sampleOutput: "Started\nInterrupted Cleanly",
      constraints: "Deterministic interrupt test",
      methodSignature: "static void testInterrupt() throws InterruptedException",
      prefixCode: `import java.util.*;

public class Main {
    static void testInterrupt() throws InterruptedException {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (sc.hasNextInt()) sc.nextInt();
        testInterrupt();
    }
}`,
      referenceSolution: `        Thread worker = new Thread(() -> {
            System.out.println("Started");
            try {
                Thread.sleep(5000);
            } catch (InterruptedException e) {
                System.out.println("Interrupted Cleanly");
            }
        });
        worker.start();
        Thread.sleep(30);
        worker.interrupt();
        worker.join();`,
      testcases: [
        { id: 1, input: "1", expectedOutput: "Started\nInterrupted Cleanly", isHidden: false, explanation: "Worker wakes immediately on interrupt and exits cleanly" }
      ]
    },
    {
      id: 1131,
      paperId: "ce2-threads-paper",
      number: "Q31",
      type: "coding",
      title: "Thread-Safe Synchronized Counter",
      category: "Synchronization & Locks",
      difficulty: "Easy",
      marks: 5,
      tagline: "Tera kaam: Race condition hatane ke liye SafeCounter mein synchronized increment() likhna.",
      concept: "Eliminating lost updates using synchronized critical section",
      statement: "Complete class `SafeCounter` with a private `int count = 0`, a `synchronized void increment()` method, and `synchronized int getCount()` method.\n`main()` spawns `T` threads, each calling `increment()` `K` times, joins all threads, and prints the final count (must equal `T * K` with zero race conditions!).",
      sampleInput: "4 10000",
      sampleOutput: "40000",
      constraints: "1 <= T <= 20, 1 <= K <= 50000",
      methodSignature: "class SafeCounter { synchronized void increment() ... }",
      prefixCode: `import java.util.*;`,
      starterUserCode: `class SafeCounter {
    private int count = 0;

    public synchronized void increment() {
        // YOUR CODE
    }

    public synchronized int getCount() {
        // YOUR CODE
        return 0;
    }
}

public class Main {`,
      suffixCode: `    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int tCount = sc.nextInt();
        int k = sc.nextInt();
        SafeCounter counter = new SafeCounter();
        Thread[] threads = new Thread[tCount];
        for (int i = 0; i < tCount; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < k; j++) counter.increment();
            });
            threads[i].start();
        }
        for (Thread t : threads) t.join();
        System.out.println(counter.getCount());
    }
}`,
      referenceSolution: `class SafeCounter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }
}

public class Main {`,
      testcases: [
        { id: 1, input: "4 10000", expectedOutput: "40000", isHidden: false, explanation: "4 threads * 10000 = 40000" },
        { id: 2, input: "10 5000", expectedOutput: "50000", isHidden: false, explanation: "High contention 10 threads" },
        { id: 3, input: "2 25000", expectedOutput: "50000", isHidden: false, explanation: "2 heavy threads" }
      ]
    },
    {
      id: 1132,
      paperId: "ce2-threads-paper",
      number: "Q32",
      type: "coding",
      title: "Synchronized Bank Account Guard",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: Synchronized deposit aur withdraw implement karna jisse balance negative na ho.",
      concept: "Atomic balance check-then-act inside synchronized methods",
      statement: "Implement `BankAccount` initialized with `initialBalance`.\n- `public synchronized void deposit(int amt)` adds `amt`.\n- `public synchronized boolean withdraw(int amt)` subtracts `amt` ONLY if `balance >= amt` (returning `true`), else leaves balance unchanged and returns `false`.\n- `public synchronized int getBalance()` returns current balance.\n\n`main()` runs concurrent withdraw threads and prints final balance.",
      sampleInput: "1000\n4\n300 400 500 200",
      sampleOutput: "Remaining Balance: 100",
      constraints: "Valid positive amounts",
      methodSignature: "class BankAccount { ... }",
      prefixCode: `import java.util.*;`,
      starterUserCode: `class BankAccount {
    private int balance;

    public BankAccount(int initial) {
        this.balance = initial;
    }

    public synchronized void deposit(int amt) {
        // YOUR CODE
    }

    public synchronized boolean withdraw(int amt) {
        // YOUR CODE
        return false;
    }

    public synchronized int getBalance() {
        return balance;
    }
}

public class Main {`,
      suffixCode: `    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int init = sc.nextInt();
        int n = sc.nextInt();
        int[] amts = new int[n];
        for (int i = 0; i < n; i++) amts[i] = sc.nextInt();
        BankAccount acc = new BankAccount(init);
        for (int a : amts) {
            Thread t = new Thread(() -> acc.withdraw(a));
            t.start();
            t.join();
        }
        System.out.println("Remaining Balance: " + acc.getBalance());
    }
}`,
      referenceSolution: `class BankAccount {
    private int balance;

    public BankAccount(int initial) {
        this.balance = initial;
    }

    public synchronized void deposit(int amt) {
        if (amt > 0) balance += amt;
    }

    public synchronized boolean withdraw(int amt) {
        if (amt > 0 && balance >= amt) {
            balance -= amt;
            return true;
        }
        return false;
    }

    public synchronized int getBalance() {
        return balance;
    }
}

public class Main {`,
      testcases: [
        { id: 1, input: "1000\n4\n300 400 500 200", expectedOutput: "Remaining Balance: 100", isHidden: false, explanation: "300 succeeds (700), 400 succeeds (300), 500 fails, 200 succeeds (100)" },
        { id: 2, input: "500\n2\n600 500", expectedOutput: "Remaining Balance: 0", isHidden: false, explanation: "600 fails, 500 succeeds" },
        { id: 3, input: "200\n2\n50 50", expectedOutput: "Remaining Balance: 100", isHidden: false, explanation: "Both succeed" }
      ]
    },
    {
      id: 1133,
      paperId: "ce2-threads-paper",
      number: "Q33",
      type: "coding",
      title: "Synchronized Block Fine-Grained Lock",
      category: "Synchronization & Locks",
      difficulty: "Medium",
      marks: 5,
      tagline: "Tera kaam: Private lock object use karke do independent counters ko synchronize karna.",
      concept: "Separate intrinsic lock objects (lockA, lockB) for reduced contention",
      statement: "Implement `DualMetrics` with two independent private lock objects `lockA` and `lockB`:\n- `incA()` increments `a` inside `synchronized (lockA)`\n- `incB()` increments `b` inside `synchronized (lockB)`\n- `getA()` and `getB()` return `a` and `b`.\n\n`main()` spawns `T` threads incrementing both `a` and `b` `K` times.",
      sampleInput: "5 2000",
      sampleOutput: "A=10000 B=10000",
      constraints: "1 <= T <= 20, 1 <= K <= 20000",
      methodSignature: "class DualMetrics { ... }",
      prefixCode: `import java.util.*;`,
      starterUserCode: `class DualMetrics {
    private int a = 0;
    private int b = 0;
    private final Object lockA = new Object();
    private final Object lockB = new Object();

    public void incA() {
        // YOUR CODE
    }

    public void incB() {
        // YOUR CODE
    }

    public int getA() { synchronized (lockA) { return a; } }
    public int getB() { synchronized (lockB) { return b; } }
}

public class Main {`,
      suffixCode: `    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int tCount = sc.nextInt();
        int k = sc.nextInt();
        DualMetrics m = new DualMetrics();
        Thread[] threads = new Thread[tCount];
        for (int i = 0; i < tCount; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < k; j++) {
                    m.incA();
                    m.incB();
                }
            });
            threads[i].start();
        }
        for (Thread t : threads) t.join();
        System.out.println("A=" + m.getA() + " B=" + m.getB());
    }
}`,
      referenceSolution: `class DualMetrics {
    private int a = 0;
    private int b = 0;
    private final Object lockA = new Object();
    private final Object lockB = new Object();

    public void incA() {
        synchronized (lockA) {
            a++;
        }
    }

    public void incB() {
        synchronized (lockB) {
            b++;
        }
    }

    public int getA() { synchronized (lockA) { return a; } }
    public int getB() { synchronized (lockB) { return b; } }
}

public class Main {`,
      testcases: [
        { id: 1, input: "5 2000", expectedOutput: "A=10000 B=10000", isHidden: false, explanation: "No lost updates on either metric" },
        { id: 2, input: "8 5000", expectedOutput: "A=40000 B=40000", isHidden: false, explanation: "8 concurrent threads" }
      ]
    },
    {
      id: 1134,
      paperId: "ce2-threads-paper",
      number: "Q34",
      type: "coding",
      title: "Alternating Odd-Even Printer (wait/notify)",
      category: "Synchronization & Locks",
      difficulty: "Hard",
      marks: 10,
      tagline: "Tera kaam: Do threads se 1 to N alternating Odd & Even print karwana using synchronized + wait/notifyAll.",
      concept: "Inter-thread coordination using wait() and notifyAll() on shared monitor lock",
      statement: "Given `N`, use TWO threads (`OddThread` and `EvenThread`) sharing a lock so that numbers from `1` to `N` are printed strictly in sequence:\n`Odd: 1`\n`Even: 2`\n`Odd: 3`\n...\n\nUse `synchronized`, `wait()`, and `notifyAll()` inside a `while` condition loop to prevent spurious wakeups and guarantee exact order.",
      sampleInput: "5",
      sampleOutput: "Odd: 1\nEven: 2\nOdd: 3\nEven: 4\nOdd: 5",
      constraints: "1 <= N <= 100",
      methodSignature: "static void printOddEven(int n) throws InterruptedException",
      prefixCode: `import java.util.*;

public class Main {
    static void printOddEven(int n) throws InterruptedException {
        // 👇 YOUR CODE STARTS HERE`,
      starterUserCode: `        `,
      suffixCode: `        // 👆 YOUR CODE ENDS HERE
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        printOddEven(sc.nextInt());
    }
}`,
      referenceSolution: `        final int[] curr = {1};
        final Object lock = new Object();

        Thread odd = new Thread(() -> {
            while (true) {
                synchronized (lock) {
                    while (curr[0] <= n && curr[0] % 2 == 0) {
                        try { lock.wait(); } catch (InterruptedException ignored) {}
                    }
                    if (curr[0] > n) {
                        lock.notifyAll();
                        break;
                    }
                    System.out.println("Odd: " + curr[0]++);
                    lock.notifyAll();
                }
            }
        });

        Thread even = new Thread(() -> {
            while (true) {
                synchronized (lock) {
                    while (curr[0] <= n && curr[0] % 2 != 0) {
                        try { lock.wait(); } catch (InterruptedException ignored) {}
                    }
                    if (curr[0] > n) {
                        lock.notifyAll();
                        break;
                    }
                    System.out.println("Even: " + curr[0]++);
                    lock.notifyAll();
                }
            }
        });

        odd.start();
        even.start();
        odd.join();
        even.join();`,
      testcases: [
        { id: 1, input: "5", expectedOutput: "Odd: 1\nEven: 2\nOdd: 3\nEven: 4\nOdd: 5", isHidden: false, explanation: "Odd finishes on 5" },
        { id: 2, input: "4", expectedOutput: "Odd: 1\nEven: 2\nOdd: 3\nEven: 4", isHidden: false, explanation: "Even finishes on 4" },
        { id: 3, input: "1", expectedOutput: "Odd: 1", isHidden: false, explanation: "Single number" }
      ]
    },
    {
      id: 1135,
      paperId: "ce2-threads-paper",
      number: "Q35",
      type: "coding",
      title: "Thread-Safe Bounded Log Buffer",
      category: "Synchronization & Locks",
      difficulty: "Hard",
      marks: 10,
      tagline: "Tera kaam: Synchronized + Collection (TreeMap/ArrayList) se thread-safe log aggregator banana.",
      concept: "Combining Collections + Synchronization across multiple worker threads",
      statement: "Build a thread-safe `LogCollector` class that aggregates log levels (`INFO`, `WARN`, `ERROR`) concurrently from multiple threads:\n- `public synchronized void record(String level)`: increments count for `level` in a `TreeMap<String, Integer>`.\n- `public synchronized void printSummary()`: prints each level in alphabetical order as `LEVEL: count`, followed by `Total: <totalCount>`.\n\n`main()` spawns `T` threads each recording a batch of log events, joins all threads, and calls `printSummary()`.",
      sampleInput: "3\n2 INFO ERROR\n2 WARN INFO\n2 ERROR INFO",
      sampleOutput: "ERROR: 2\nINFO: 3\nWARN: 1\nTotal: 6",
      constraints: "1 <= T <= 20",
      methodSignature: "class LogCollector { synchronized void record(String level) ... }",
      prefixCode: `import java.util.*;`,
      starterUserCode: `class LogCollector {
    private final TreeMap<String, Integer> counts = new TreeMap<>();
    private int total = 0;

    public synchronized void record(String level) {
        // YOUR CODE
    }

    public synchronized void printSummary() {
        // YOUR CODE
    }
}

public class Main {`,
      suffixCode: `    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int tCount = sc.nextInt();
        List<List<String>> batches = new ArrayList<>();
        for (int i = 0; i < tCount; i++) {
            int k = sc.nextInt();
            List<String> b = new ArrayList<>();
            for (int j = 0; j < k; j++) b.add(sc.next());
            batches.add(b);
        }
        LogCollector collector = new LogCollector();
        Thread[] threads = new Thread[tCount];
        for (int i = 0; i < tCount; i++) {
            List<String> batch = batches.get(i);
            threads[i] = new Thread(() -> {
                for (String lvl : batch) collector.record(lvl);
            });
            threads[i].start();
        }
        for (Thread t : threads) t.join();
        collector.printSummary();
    }
}`,
      referenceSolution: `class LogCollector {
    private final TreeMap<String, Integer> counts = new TreeMap<>();
    private int total = 0;

    public synchronized void record(String level) {
        counts.put(level, counts.getOrDefault(level, 0) + 1);
        total++;
    }

    public synchronized void printSummary() {
        for (Map.Entry<String, Integer> e : counts.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
        System.out.println("Total: " + total);
    }
}

public class Main {`,
      testcases: [
        { id: 1, input: "3\n2 INFO ERROR\n2 WARN INFO\n2 ERROR INFO", expectedOutput: "ERROR: 2\nINFO: 3\nWARN: 1\nTotal: 6", isHidden: false, explanation: "Alphabetical TreeMap summary across 3 threads" },
        { id: 2, input: "2\n3 INFO INFO INFO\n2 WARN WARN", expectedOutput: "INFO: 3\nWARN: 2\nTotal: 5", isHidden: false, explanation: "2 threads" }
      ]
    }
  ]
};
