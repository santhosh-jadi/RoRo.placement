const fs = require('fs');
const path = require('path');

const GREEDY_PROBLEMS = [
  {
    id: "gr_1",
    section: "greedy",
    order: 1,
    title: "Activity Selection Problem",
    difficulty: "Easy",
    priority: "★★",
    patterns: ["Greedy", "Interval Scheduling", "Sorting by Finish Time"],
    companies: ["Amazon", "Microsoft", "Morgan Stanley", "Flipkart"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1",
    videoUrl: "https://www.youtube.com/watch?v=II6ziNnub1Q",
    visualizationType: "array",
    description: "You are given `n` activities with their start and finish times. Select the maximum number of activities that can be performed by a single person, assuming that a person can only work on a single activity at a time.",
    examples: [
      {
        input: "start = [1, 3, 0, 5, 8, 5], finish = [2, 4, 6, 7, 9, 9]",
        output: "4",
        explanation: "Activities (1, 2), (3, 4), (5, 7), (8, 9) can be scheduled."
      },
      {
        input: "start = [10, 12, 20], finish = [20, 25, 30]",
        output: "2",
        explanation: "Activities (10, 20) and (20, 30) can be scheduled."
      }
    ],
    bruteForce: {
      approach: "Generate all 2^N subsets of activities and check if any overlap.",
      timeComplexity: "O(2^N)",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Sort all activities by their finish time ascending. Greedily pick the first activity. For each subsequent activity, if its start time >= finish time of the last picked activity, select it.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)"
    },
    solutions: {
      cpp: `int maxMeetings(int start[], int end[], int n) {
    vector<pair<int, int>> meetings(n);
    for (int i = 0; i < n; i++) meetings[i] = {end[i], start[i]};
    sort(meetings.begin(), meetings.end());
    int count = 1;
    int prevEnd = meetings[0].first;
    for (int i = 1; i < n; i++) {
        if (meetings[i].second > prevEnd) {
            count++;
            prevEnd = meetings[i].first;
        }
    }
    return count;
}`,
      java: `public int maxMeetings(int start[], int end[], int n) {
    int[][] meetings = new int[n][2];
    for (int i = 0; i < n; i++) {
        meetings[i][0] = end[i];
        meetings[i][1] = start[i];
    }
    Arrays.sort(meetings, (a, b) -> a[0] - b[0]);
    int count = 1;
    int prevEnd = meetings[0][0];
    for (int i = 1; i < n; i++) {
        if (meetings[i][1] > prevEnd) {
            count++;
            prevEnd = meetings[i][0];
        }
    }
    return count;
}`,
      python: `def maxMeetings(start, end, n):
    meetings = sorted(zip(end, start))
    count = 1
    prev_end = meetings[0][0]
    for end_time, start_time in meetings[1:]:
        if start_time > prev_end:
            count += 1
            prev_end = end_time
    return count`,
      javascript: `function maxMeetings(start, end, n) {
    const meetings = [];
    for (let i = 0; i < n; i++) meetings.push([end[i], start[i]]);
    meetings.sort((a, b) => a[0] - b[0]);
    let count = 1;
    let prevEnd = meetings[0][0];
    for (let i = 1; i < n; i++) {
        if (meetings[i][1] > prevEnd) {
            count++;
            prevEnd = meetings[i][0];
        }
    }
    return count;
}`
    },
    notes: "Crucial question: Why sort by finish time instead of start time? Because finishing as early as possible leaves maximum available time for remaining activities!"
  },
  {
    id: "gr_2",
    section: "greedy",
    order: 2,
    title: "Fractional Knapsack Problem",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Value per Weight Ratio", "Sorting"],
    companies: ["Amazon", "Microsoft", "Goldman Sachs"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
    videoUrl: "https://www.youtube.com/watch?v=F_DDzYnxO14",
    visualizationType: "bar",
    description: "Given weights and values of `n` items, we need to put these items in a knapsack of capacity `W` to get the maximum total value in the knapsack. Unlike 0/1 Knapsack, in Fractional Knapsack we can break items for maximizing total value of knapsack.",
    examples: [
      {
        input: "values = [60, 100, 120], weights = [10, 20, 30], W = 50",
        output: "240.00",
        explanation: "Take item 1 (val 60, wt 10) + item 2 (val 100, wt 20) + 2/3 of item 3 (val 80, wt 20). Total = 240."
      },
      {
        input: "values = [60, 100], weights = [10, 20], W = 50",
        output: "160.00",
        explanation: "Take both items completely since total weight 30 <= 50."
      }
    ],
    bruteForce: {
      approach: "Since fractions are continuous, brute force over infinite fraction combinations is not possible.",
      timeComplexity: "N/A",
      spaceComplexity: "N/A"
    },
    optimized: {
      approach: "Calculate value/weight ratio for each item. Sort items descending by this ratio. Greedily take whole items while capacity allows; when capacity is insufficient for whole item, take the fractional portion `remainingCapacity * ratio`.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)"
    },
    solutions: {
      cpp: `struct Item { int value, weight; };
double fractionalKnapsack(int W, Item arr[], int n) {
    sort(arr, arr + n, [](Item a, Item b) {
        double r1 = (double)a.value / a.weight;
        double r2 = (double)b.value / b.weight;
        return r1 > r2;
    });
    double totalVal = 0.0;
    int currWeight = 0;
    for (int i = 0; i < n; i++) {
        if (currWeight + arr[i].weight <= W) {
            currWeight += arr[i].weight;
            totalVal += arr[i].value;
        } else {
            int remain = W - currWeight;
            totalVal += arr[i].value * ((double)remain / arr[i].weight);
            break;
        }
    }
    return totalVal;
}`,
      java: `class Item { int value, weight; }
public double fractionalKnapsack(int W, Item arr[], int n) {
    Arrays.sort(arr, (a, b) -> Double.compare((double)b.value / b.weight, (double)a.value / a.weight));
    double totalVal = 0.0;
    int currWeight = 0;
    for (int i = 0; i < n; i++) {
        if (currWeight + arr[i].weight <= W) {
            currWeight += arr[i].weight;
            totalVal += arr[i].value;
        } else {
            int remain = W - currWeight;
            totalVal += arr[i].value * ((double)remain / arr[i].weight);
            break;
        }
    }
    return totalVal;
}`,
      python: `def fractionalKnapsack(W, items):
    # items: [(val, wt), ...]
    items.sort(key=lambda x: x[0] / x[1], reverse=True)
    total_val = 0.0
    for val, wt in items:
        if W >= wt:
            W -= wt
            total_val += val
        else:
            total_val += val * (W / wt)
            break
    return total_val`,
      javascript: `function fractionalKnapsack(W, values, weights) {
    const n = values.length;
    const items = [];
    for (let i = 0; i < n; i++) items.push({ v: values[i], w: weights[i], r: values[i] / weights[i] });
    items.sort((a, b) => b.r - a.r);
    let total = 0, rem = W;
    for (const item of items) {
        if (rem >= item.w) {
            rem -= item.w;
            total += item.v;
        } else {
            total += item.v * (rem / item.w);
            break;
        }
    }
    return total;
}`
    },
    notes: "Fractional knapsack works with Greedy, but 0/1 Knapsack FAILS with Greedy and requires Dynamic Programming!"
  },
  {
    id: "gr_3",
    section: "greedy",
    order: 3,
    title: "Job Sequencing Problem with Deadlines",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Deadlines", "Disjoint Set Union"],
    companies: ["Amazon", "Microsoft", "Goldman Sachs"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1",
    videoUrl: "https://www.youtube.com/watch?v=LjPx4wQaRIs",
    visualizationType: "array",
    description: "Given a set of `n` jobs where each job `i` has a deadline and profit associated with it. Each job takes 1 unit of time to complete and only one job can be scheduled at a time. We earn the profit associated with a job if and only if the job is completed by its deadline. Find the number of jobs done and the maximum profit earned.",
    examples: [
      {
        input: "Jobs = [(1,4,20), (2,1,10), (3,1,40), (4,1,30)] (id, deadline, profit)",
        output: "[2, 60]",
        explanation: "Job 3 (profit 40, deadline 1) and Job 1 (profit 20, deadline 4). Total profit = 60."
      },
      {
        input: "Jobs = [(1,2,100), (2,1,19), (3,2,27), (4,1,25), (5,1,15)]",
        output: "[2, 127]",
        explanation: "Jobs 1 and 3 yield 100 + 27 = 127."
      }
    ],
    bruteForce: {
      approach: "Try all subsets of jobs and check deadline feasibility.",
      timeComplexity: "O(2^N)",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Sort jobs by profit descending. Find maximum deadline `maxD`. Create a schedule slot array of size `maxD + 1` initialized to -1. For each job, schedule it at its latest possible free slot `<= deadline`.",
      timeComplexity: "O(N log N + N * maxD)",
      spaceComplexity: "O(maxD)"
    },
    solutions: {
      cpp: `struct Job { int id, dead, profit; };
vector<int> JobScheduling(Job arr[], int n) {
    sort(arr, arr + n, [](Job a, Job b) { return a.profit > b.profit; });
    int maxDead = 0;
    for (int i = 0; i < n; i++) maxDead = max(maxDead, arr[i].dead);
    vector<int> slot(maxDead + 1, -1);
    int count = 0, totalProfit = 0;
    for (int i = 0; i < n; i++) {
        for (int j = arr[i].dead; j > 0; j--) {
            if (slot[j] == -1) {
                slot[j] = arr[i].id;
                count++;
                totalProfit += arr[i].profit;
                break;
            }
        }
    }
    return {count, totalProfit};
}`,
      java: `class Job { int id, dead, profit; }
public int[] JobScheduling(Job arr[], int n) {
    Arrays.sort(arr, (a, b) -> b.profit - a.profit);
    int maxDead = 0;
    for (Job j : arr) maxDead = Math.max(maxDead, j.dead);
    int[] slot = new int[maxDead + 1];
    Arrays.fill(slot, -1);
    int count = 0, totalProfit = 0;
    for (Job j : arr) {
        for (int d = j.dead; d > 0; d--) {
            if (slot[d] == -1) {
                slot[d] = j.id;
                count++;
                totalProfit += j.profit;
                break;
            }
        }
    }
    return new int[]{count, totalProfit};
}`,
      python: `def jobScheduling(jobs, n):
    # jobs: [(id, dead, profit), ...]
    jobs.sort(key=lambda x: x[2], reverse=True)
    max_dead = max(j[1] for j in jobs)
    slot = [-1] * (max_dead + 1)
    count = 0
    total_profit = 0
    for j_id, dead, profit in jobs:
        for d in range(dead, 0, -1):
            if slot[d] == -1:
                slot[d] = j_id
                count += 1
                total_profit += profit
                break
    return [count, total_profit]`,
      javascript: `function jobScheduling(jobs) {
    jobs.sort((a, b) => b.profit - a.profit);
    const maxDead = Math.max(...jobs.map(j => j.dead));
    const slot = new Array(maxDead + 1).fill(-1);
    let count = 0, totalProfit = 0;
    for (const j of jobs) {
        for (let d = j.dead; d > 0; d--) {
            if (slot[d] === -1) {
                slot[d] = j.id;
                count++;
                totalProfit += j.profit;
                break;
            }
        }
    }
    return [count, totalProfit];
}`
    },
    notes: "Scheduling at the latest possible time (right on deadline) is optimal because it preserves earlier slots for jobs with tighter deadlines."
  },
  {
    id: "gr_4",
    section: "greedy",
    order: 4,
    title: "Minimum Platforms Required for Trains",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Two Pointers", "Line Sweep"],
    companies: ["Amazon", "Microsoft", "Paytm", "Goldman Sachs", "Cisco"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
    videoUrl: "https://www.youtube.com/watch?v=dxVcMDI7vyI",
    visualizationType: "array",
    description: "Given arrival and departure times of all trains that reach a railway station, find the minimum number of platforms required for the railway station so that no train is kept waiting. Train arrival and departure are given as two arrays `arr` and `dep`.",
    examples: [
      {
        input: "arr = [900, 940, 950, 1100, 1500, 1800], dep = [910, 1200, 1120, 1130, 1900, 2000]",
        output: "3",
        explanation: "Between 9:40 and 11:20, at most 3 trains overlap on the station."
      },
      {
        input: "arr = [900, 1100, 1235], dep = [1000, 1200, 1240]",
        output: "1",
        explanation: "No train intervals overlap. 1 platform is enough."
      }
    ],
    bruteForce: {
      approach: "For each train, count how many other trains have overlapping intervals.",
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(1)"
    },
    optimized: {
      approach: "Sort both arrival and departure arrays independently. Use two pointers `i = 0` (arrivals) and `j = 0` (departures). If `arr[i] <= dep[j]`, a train arrives before one leaves: increment `platforms++` and `i++`. Otherwise, a train leaves: decrement `platforms--` and `j++`. Track `max(maxPlatforms, platforms)`.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)"
    },
    solutions: {
      cpp: `int findPlatform(int arr[], int dep[], int n) {
    sort(arr, arr + n);
    sort(dep, dep + n);
    int platforms = 0, maxPlatforms = 0;
    int i = 0, j = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) {
            platforms++;
            i++;
        } else {
            platforms--;
            j++;
        }
        maxPlatforms = max(maxPlatforms, platforms);
    }
    return maxPlatforms;
}`,
      java: `public int findPlatform(int arr[], int dep[], int n) {
    Arrays.sort(arr);
    Arrays.sort(dep);
    int platforms = 0, maxPlatforms = 0;
    int i = 0, j = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) {
            platforms++;
            i++;
        } else {
            platforms--;
            j++;
        }
        maxPlatforms = Math.max(maxPlatforms, platforms);
    }
    return maxPlatforms;
}`,
      python: `def findPlatform(arr, dep, n):
    arr.sort()
    dep.sort()
    platforms = max_platforms = 0
    i = j = 0
    while i < n and j < n:
        if arr[i] <= dep[j]:
            platforms += 1
            i += 1
        else:
            platforms -= 1
            j += 1
        max_platforms = max(max_platforms, platforms)
    return max_platforms`,
      javascript: `function findPlatform(arr, dep, n) {
    arr.sort((a, b) => a - b);
    dep.sort((a, b) => a - b);
    let platforms = 0, maxPlatforms = 0;
    let i = 0, j = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) {
            platforms++;
            i++;
        } else {
            platforms--;
            j++;
        }
        maxPlatforms = Math.max(maxPlatforms, platforms);
    }
    return maxPlatforms;
}`
    },
    notes: "Why does sorting departure independently work? Because a platform doesn't care which specific train leaves, only that some platform becomes empty!"
  },
  {
    id: "gr_5",
    section: "greedy",
    order: 5,
    title: "Jump Game (Can reach end?)",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Max Reachable Index"],
    companies: ["Amazon", "Microsoft", "Meta", "Google", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/jump-game/",
    videoUrl: "https://www.youtube.com/watch?v=Yan0cv2cLy8",
    visualizationType: "array",
    description: "You are given an integer array `nums`. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return `true` if you can reach the last index, or `false` otherwise.",
    examples: [
      {
        input: "nums = [2,3,1,1,4]",
        output: "true",
        explanation: "Jump 1 step from index 0 to 1, then 3 steps to the last index."
      },
      {
        input: "nums = [3,2,1,0,4]",
        output: "false",
        explanation: "You will always arrive at index 3 where value is 0 and cannot jump further."
      }
    ],
    bruteForce: {
      approach: "Recursive backtracking trying all possible jump lengths from each index.",
      timeComplexity: "O(2^N)",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Greedy max reach: Maintain `maxReach = 0`. Iterate index `i` from 0 to `n - 1`. If `i > maxReach`, we cannot reach index `i`, return `false`. Update `maxReach = max(maxReach, i + nums[i])`. If `maxReach >= n - 1`, return `true`.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)"
    },
    solutions: {
      cpp: `bool canJump(vector<int>& nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.size(); i++) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
        if (maxReach >= nums.size() - 1) return true;
    }
    return true;
}`,
      java: `public boolean canJump(int[] nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
        if (maxReach >= nums.length - 1) return true;
    }
    return true;
}`,
      python: `def canJump(nums):
    max_reach = 0
    for i, jump in enumerate(nums):
        if i > max_reach: return False
        max_reach = max(max_reach, i + jump)
        if max_reach >= len(nums) - 1: return True
    return True`,
      javascript: `function canJump(nums) {
    let maxReach = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
        if (maxReach >= nums.length - 1) return true;
    }
    return true;
}`
    },
    notes: "Jump Game II asks for the MINIMUM number of jumps. That is solved by tracking current jump boundary `currEnd` and `farthest` in O(N)."
  },
  {
    id: "gr_6",
    section: "greedy",
    order: 6,
    title: "Gas Station (Circular tour)",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Prefix Sum", "Circular Array"],
    companies: ["Amazon", "Microsoft", "Google", "Goldman Sachs"],
    leetcodeUrl: "https://leetcode.com/problems/gas-station/",
    videoUrl: "https://www.youtube.com/watch?v=lJwbPZGo0GU",
    visualizationType: "array",
    description: "There are `n` gas stations along a circular route, where the amount of gas at the `i`th station is `gas[i]`. It costs `cost[i]` of gas to travel from the `i`th station to its next `(i + 1)`th station. You begin the journey with an empty tank at one of the gas stations. Return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1. If there exists a solution, it is guaranteed to be unique.",
    examples: [
      {
        input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        output: "3",
        explanation: "Start at station 3 (index 3). Tank fills to 4. Travel to station 4: tank = 4 - 1 + 5 = 8. Travel around successfully."
      },
      {
        input: "gas = [2,3,4], cost = [3,4,3]",
        output: "-1",
        explanation: "Total gas (9) < total cost (10), impossible to complete circuit."
      }
    ],
    bruteForce: {
      approach: "Simulate tour starting from each station `i` from 0 to `n - 1`.",
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(1)"
    },
    optimized: {
      approach: "Key observation 1: If `sum(gas) < sum(cost)`, circuit is impossible, return -1. Key observation 2: If we start at station `A` and run out of gas at station `B`, NO station between `A` and `B` can be the valid starting station! Reset start candidate to `B + 1` and tank to 0.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)"
    },
    solutions: {
      cpp: `int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    int totalGas = 0, totalCost = 0;
    for (int i = 0; i < gas.size(); i++) {
        totalGas += gas[i];
        totalCost += cost[i];
    }
    if (totalGas < totalCost) return -1;
    int tank = 0, start = 0;
    for (int i = 0; i < gas.size(); i++) {
        tank += gas[i] - cost[i];
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return start;
}`,
      java: `public int canCompleteCircuit(int[] gas, int[] cost) {
    int totalGas = 0, totalCost = 0;
    for (int i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
    }
    if (totalGas < totalCost) return -1;
    int tank = 0, start = 0;
    for (int i = 0; i < gas.length; i++) {
        tank += gas[i] - cost[i];
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return start;
}`,
      python: `def canCompleteCircuit(gas, cost):
    if sum(gas) < sum(cost): return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start = i + 1
            tank = 0
    return start`,
      javascript: `function canCompleteCircuit(gas, cost) {
    const totalGas = gas.reduce((a, b) => a + b, 0);
    const totalCost = cost.reduce((a, b) => a + b, 0);
    if (totalGas < totalCost) return -1;
    let tank = 0, start = 0;
    for (let i = 0; i < gas.length; i++) {
        tank += gas[i] - cost[i];
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return start;
}`
    },
    notes: "Proving why `start = i + 1` works without re-testing previously failed prefix is a favorite interview discussion point."
  },
  {
    id: "gr_7",
    section: "greedy",
    order: 7,
    title: "Merge Overlapping Intervals",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Sorting", "Intervals"],
    companies: ["Google", "Amazon", "Microsoft", "Meta", "Bloomberg", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/merge-intervals/",
    videoUrl: "https://www.youtube.com/watch?v=44H3cEC2fFM",
    visualizationType: "array",
    description: "Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    examples: [
      {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
        explanation: "Since [1,3] and [2,6] overlap, merge them into [1,6]."
      },
      {
        input: "intervals = [[1,4],[4,5]]",
        output: "[[1,5]]",
        explanation: "Intervals [1,4] and [4,5] overlap at 4."
      }
    ],
    bruteForce: {
      approach: "Compare every interval with every other interval repeatedly.",
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Sort intervals by start time ascending. Iterate through sorted intervals: if current interval overlaps with previous merged interval (`curr[0] <= prev[1]`), merge them by extending `prev[1] = max(prev[1], curr[1])`. Otherwise, push `curr` as a new interval.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged;
    merged.push_back(intervals[0]);
    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], intervals[i][1]);
        } else {
            merged.push_back(intervals[i]);
        }
    }
    return merged;
}`,
      java: `public int[][] merge(int[][] intervals) {
    if (intervals.length == 0) return new int[0][0];
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> merged = new ArrayList<>();
    merged.add(intervals[0]);
    for (int i = 1; i < intervals.length; i++) {
        int[] prev = merged.get(merged.size() - 1);
        if (intervals[i][0] <= prev[1]) {
            prev[1] = Math.max(prev[1], intervals[i][1]);
        } else {
            merged.add(intervals[i]);
        }
    }
    return merged.toArray(new int[merged.size()][]);
}`,
      python: `def merge(intervals):
    if not intervals: return []
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
      javascript: `function merge(intervals) {
    if (!intervals.length) return [];
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const prev = merged[merged.length - 1];
        if (intervals[i][0] <= prev[1]) {
            prev[1] = Math.max(prev[1], intervals[i][1]);
        } else {
            merged.push(intervals[i]);
        }
    }
    return merged;
}`
    },
    notes: "Sorting by start time guarantees that any potential overlap must occur with the most recently merged interval."
  },
  {
    id: "gr_8",
    section: "greedy",
    order: 8,
    title: "Huffman Coding (concept + tree construction)",
    difficulty: "Medium",
    priority: "★★",
    patterns: ["Greedy", "Min-Heap", "Lossless Data Compression", "Prefix Codes"],
    companies: ["Amazon", "Microsoft", "Google", "Cisco"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/huffman-encoding5505/1",
    videoUrl: "https://www.youtube.com/watch?v=co4_ahEDCho",
    visualizationType: "tree",
    description: "Given a string `S` of distinct characters and their frequencies `f`, construct the Huffman Tree and print all the Huffman codes for each character in pre-order traversal. Huffman coding is a lossless data compression algorithm assigning variable-length prefix codes based on character frequencies (most frequent character gets shortest code).",
    examples: [
      {
        input: "S = \"abcdef\", f = [5, 9, 12, 13, 16, 45]",
        output: "Prefix codes where most frequent 'f' (freq 45) receives '0' (1 bit), and rare characters receive longer codes.",
        explanation: "Huffman tree produces prefix codes such that no code is a prefix of any other."
      },
      {
        input: "S = \"ab\", f = [10, 20]",
        output: "['0', '1']",
        explanation: "Two codes of 1 bit each."
      }
    ],
    bruteForce: {
      approach: "Assign fixed-length binary codes (e.g. 8 bits per ASCII character). Does not achieve compression.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Create leaf nodes for each character and insert into Min-Heap. Repeatedly extract two nodes with minimum frequency, create a new internal node with frequency equal to their sum, attach the two as left/right children, and re-insert into min-heap until 1 root node remains.",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `struct Node {
    char ch;
    int freq;
    Node *left, *right;
    Node(char c, int f) : ch(c), freq(f), left(nullptr), right(nullptr) {}
};
struct Compare {
    bool operator()(Node* a, Node* b) { return a->freq > b->freq; }
};
void getCodes(Node* root, string code, vector<string>& res) {
    if (!root) return;
    if (!root->left && !root->right) {
        res.push_back(code);
        return;
    }
    getCodes(root->left, code + "0", res);
    getCodes(root->right, code + "1", res);
}
vector<string> huffmanCodes(string S, vector<int> f, int N) {
    priority_queue<Node*, vector<Node*>, Compare> pq;
    for (int i = 0; i < N; i++) pq.push(new Node(S[i], f[i]));
    while (pq.size() > 1) {
        Node* l = pq.top(); pq.pop();
        Node* r = pq.top(); pq.pop();
        Node* parent = new Node('$', l->freq + r->freq);
        parent->left = l;
        parent->right = r;
        pq.push(parent);
    }
    vector<string> res;
    getCodes(pq.top(), "", res);
    return res;
}`,
      java: `class Node {
    char ch; int freq; Node left, right;
    Node(char c, int f) { ch = c; freq = f; }
}
public class Huffman {
    private void getCodes(Node root, String code, ArrayList<String> res) {
        if (root == null) return;
        if (root.left == null && root.right == null) {
            res.add(code);
            return;
        }
        getCodes(root.left, code + "0", res);
        getCodes(root.right, code + "1", res);
    }
    public ArrayList<String> huffmanCodes(String S, int f[], int N) {
        PriorityQueue<Node> pq = new PriorityQueue<>((a, b) -> a.freq - b.freq);
        for (int i = 0; i < N; i++) pq.offer(new Node(S.charAt(i), f[i]));
        while (pq.size() > 1) {
            Node l = pq.poll();
            Node r = pq.poll();
            Node parent = new Node('$', l.freq + r.freq);
            parent.left = l; parent.right = r;
            pq.offer(parent);
        }
        ArrayList<String> res = new ArrayList<>();
        getCodes(pq.peek(), "", res);
        return res;
    }
}`,
      python: `import heapq

class Node:
    def __init__(self, ch, freq):
        self.ch = ch
        self.freq = freq
        self.left = None
        self.right = None
    def __lt__(self, other):
        return self.freq < other.freq

def huffmanCodes(S, f, N):
    pq = [Node(S[i], f[i]) for i in range(N)]
    heapq.heapify(pq)
    while len(pq) > 1:
        l = heapq.heappop(pq)
        r = heapq.heappop(pq)
        parent = Node('$', l.freq + r.freq)
        parent.left = l
        parent.right = r
        heapq.heappush(pq, parent)
        
    res = []
    def get_codes(root, code):
        if not root: return
        if not root.left and not root.right:
            res.append(code)
            return
        get_codes(root.left, code + "0")
        get_codes(root.right, code + "1")
    get_codes(pq[0], "")
    return res`,
      javascript: `function huffmanCodes(S, f, N) {
    const nodes = [];
    for (let i = 0; i < N; i++) nodes.push({ ch: S[i], freq: f[i], left: null, right: null });
    while (nodes.length > 1) {
        nodes.sort((a, b) => a.freq - b.freq);
        const l = nodes.shift();
        const r = nodes.shift();
        const parent = { ch: '$', freq: l.freq + r.freq, left: l, right: r };
        nodes.push(parent);
    }
    const res = [];
    function getCodes(root, code) {
        if (!root) return;
        if (!root.left && !root.right) {
            res.push(code);
            return;
        }
        getCodes(root.left, code + "0");
        getCodes(root.right, code + "1");
    }
    getCodes(nodes[0], "");
    return res;
}`
    },
    notes: "Prefix rule guarantee: In a binary tree, all characters are leaves, so no character's path can be a prefix of another character's path!"
  }
];

const fileContent = `/**
 * Placement Preparation - Greedy Algorithms (8 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const GREEDY_PROBLEMS = ${JSON.stringify(GREEDY_PROBLEMS, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GREEDY_PROBLEMS };
}
`;

fs.writeFileSync(path.join(__dirname, '../js/data-greedy.js'), fileContent, 'utf-8');
console.log('Successfully wrote js/data-greedy.js with 8 questions!');
