// const mongoose = require('mongoose');
// require('dotenv').config();
// const ProgrammingQuestion = require('../model/programmingQuestion');

// async function seed() {
//   try {
//   const mongoUrl = process.env.MONGO_URI || 'mongodb://localhost:27017/project1';
//   await mongoose.connect(mongoUrl);
//   console.log('Connected to MongoDB for seeding (using):', mongoUrl);

//     const data = [
//       {
//         title: 'Reverse a String',
//         description: 'Given a string, return the string reversed. Handle unicode and common edge cases.',
//         starters: {
//           javascript: "function reverseString(str) {\n  // write code here\n}",
//           python: "def reverse_string(s):\n    # write code here\n    pass",
//           cpp: "#include <iostream>\nusing namespace std;\nstring reverseString(string s) {\n    // write code here\n}\n",
//           java: "public class Main {\n  static String reverseString(String s) {\n    // write code here\n    return s;\n  }\n}"
//         }
//       },
//       {
//         title: 'Check if a Number is Prime',
//         description: 'Determine whether a given integer greater than 1 is a prime number.',
//         starters: {
//           javascript: "function isPrime(n) {\n  // write code here\n}",
//           python: "def is_prime(n):\n    # write code here\n    pass",
//           cpp: "#include <iostream>\nusing namespace std;\nbool isPrime(int n) {\n    // write code here\n}\n",
//           java: "public class Main {\n  static boolean isPrime(int n) {\n    // write code here\n    return false;\n  }\n}"
//         }
//       },
//       {
//         title: 'Find Factorial of a Number',
//         description: 'Compute the factorial of a non-negative integer n (n!).',
//         starters: {
//           javascript: "function factorial(n) {\n  // write code here\n}",
//           python: "def factorial(n):\n    # write code here\n    pass",
//           cpp: "#include <iostream>\nusing namespace std;\nint factorial(int n) {\n    // write code here\n}\n",
//           java: "public class Main {\n  static int factorial(int n) {\n    // write code here\n    return 0;\n  }\n}"
//         }
//       }
//     ];

//     await ProgrammingQuestion.deleteMany();
//     await ProgrammingQuestion.insertMany(data);
//     console.log('✅ Questions seeded successfully!');
//     mongoose.disconnect();
//   } catch (err) {
//     console.error('❌ Seed Error:', err);
//     process.exit(1);
//   }
// }

// seed();

// /backend/scripts/seed-programming.js
const mongoose = require('mongoose');
require('dotenv').config();
const ProgrammingQuestion = require('../model/programmingQuestion');

async function seed() {
  try {
    const mongoUrl = process.env.MONGO_URI || 'mongodb://localhost:27017/project1';
    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB for seeding (using):', mongoUrl);

    const data = [
      // -------------------------
      // EASY (30)
      // -------------------------
      {
        title: 'Reverse a String',
        description: 'Given a string, return the string reversed. Handle unicode characters and empty string edge cases.',
        starters: {
          javascript: `function reverseString(str) {
  // write code here
}`,
          python: `def reverse_string(s):
    # write code here
    pass`,
          cpp: `#include <string>
using namespace std;

string reverseString(string s) {
    // write code here
}`,
          java: `public class Main {
  static String reverseString(String s) {
    // write code here
    return s;
  }
}`
        },
        language: 'any',
        sample_input: `"hello"`,
        sample_output: `"olleh"`,
        difficulty: 'easy',
        tags: ['strings', 'basic']
      },
      {
        title: 'Palindrome Check',
        description: 'Check if a given string is a palindrome (ignoring non-alphanumeric characters and case).',
        starters: {
          javascript: `function isPalindrome(s) {
  // write code here
}`,
          python: `def is_palindrome(s):
    # write code here
    pass`,
          cpp: `#include <string>
using namespace std;

bool isPalindrome(string s) {
    // write code here
}`,
          java: `public class Main {
  static boolean isPalindrome(String s) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `"A man, a plan, a canal: Panama"`,
        sample_output: `true`,
        difficulty: 'easy',
        tags: ['strings', 'two-pointers']
      },
      {
        title: 'Two Sum (Easy)',
        description: 'Given an array of integers and a target, return indices of two numbers that add up to target. Assume one solution exists.',
        starters: {
          javascript: `function twoSum(nums, target) {
  // write code here
}`,
          python: `def two_sum(nums, target):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // write code here
}`,
          java: `public class Main {
  static int[] twoSum(int[] nums, int target) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `nums = [2,7,11,15], target = 9`,
        sample_output: `[0,1]`,
        difficulty: 'easy',
        tags: ['array', 'hashmap']
      },
      {
        title: 'Find Maximum in Array',
        description: 'Return the maximum element from a non-empty integer array.',
        starters: {
          javascript: `function findMax(arr) {
  // write code here
}`,
          python: `def find_max(arr):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

int findMax(vector<int>& arr) {
    // write code here
}`,
          java: `public class Main {
  static int findMax(int[] arr) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[3, 5, 1, 9, 2]`,
        sample_output: `9`,
        difficulty: 'easy',
        tags: ['array', 'iteration']
      },
      {
        title: 'Remove Duplicates from Sorted Array',
        description: 'Given a sorted array, remove duplicates in-place and return the new length.',
        starters: {
          javascript: `function removeDuplicates(nums) {
  // write code here
}`,
          python: `def remove_duplicates(nums):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

int removeDuplicates(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int removeDuplicates(int[] nums) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[1,1,2]`,
        sample_output: `2 (array becomes [1,2,...])`,
        difficulty: 'easy',
        tags: ['array', 'two-pointers']
      },
      {
        title: 'Merge Two Sorted Lists',
        description: 'Merge two sorted linked lists and return it as a sorted list.',
        starters: {
          javascript: `// Assume ListNode { val, next }
function mergeTwoLists(l1, l2) {
  // write code here
}`,
          python: `# Assume ListNode class is defined
def merge_two_lists(l1, l2):
    # write code here
    pass`,
          cpp: `// Assume ListNode struct is defined
ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    // write code here
}`,
          java: `// Assume ListNode class is defined
public class Main {
  static ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `l1 = [1,2,4], l2 = [1,3,4]`,
        sample_output: `[1,1,2,3,4,4]`,
        difficulty: 'easy',
        tags: ['linked-list', 'merge']
      },
      {
        title: 'Valid Parentheses',
        description: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
        starters: {
          javascript: `function isValid(s) {
  // write code here
}`,
          python: `def is_valid(s):
    # write code here
    pass`,
          cpp: `#include <string>
using namespace std;

bool isValid(string s) {
    // write code here
}`,
          java: `public class Main {
  static boolean isValid(String s) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `"()[]{}"`,
        sample_output: `true`,
        difficulty: 'easy',
        tags: ['stack', 'string']
      },
      {
        title: 'Maximum Subarray (Kadane’s Algorithm)',
        description: 'Find the contiguous subarray with the largest sum and return its sum.',
        starters: {
          javascript: `function maxSubArray(nums) {
  // write code here
}`,
          python: `def max_sub_array(nums):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

int maxSubArray(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int maxSubArray(int[] nums) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[-2,1,-3,4,-1,2,1,-5,4]`,
        sample_output: `6`,
        difficulty: 'easy',
        tags: ['array', 'dp']
      },
      {
        title: 'Climb Stairs (DP - Fibonacci)',
        description: 'You are climbing stairs. Each time you can climb 1 or 2 steps. How many distinct ways to reach the top (n steps)?',
        starters: {
          javascript: `function climbStairs(n) {
  // write code here
}`,
          python: `def climb_stairs(n):
    # write code here
    pass`,
          cpp: `int climbStairs(int n) {
    // write code here
}`,
          java: `public class Main {
  static int climbStairs(int n) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `n = 3`,
        sample_output: `3`,
        difficulty: 'easy',
        tags: ['dp', 'math']
      },
      {
        title: 'Merge Sorted Array (In-place)',
        description: 'Given two sorted integer arrays nums1 and nums2, merge nums2 into nums1 as one sorted array (nums1 has enough space).',
        starters: {
          javascript: `function merge(nums1, m, nums2, n) {
  // write code here
}`,
          python: `def merge(nums1, m, nums2, n):
    # write code here
    pass`,
          cpp: `void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
    // write code here
}`,
          java: `public class Main {
  static void merge(int[] nums1, int m, int[] nums2, int n) {
    // write code here
  }
}`
        },
        language: 'any',
        sample_input: `nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3`,
        sample_output: `[1,2,2,3,5,6]`,
        difficulty: 'easy',
        tags: ['array', 'two-pointers']
      },
      {
        title: 'Move Zeroes',
        description: 'Given an integer array, move all 0\'s to the end while maintaining the relative order of non-zero elements.',
        starters: {
          javascript: `function moveZeroes(nums) {
  // write code here
}`,
          python: `def move_zeroes(nums):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

void moveZeroes(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static void moveZeroes(int[] nums) {
    // write code here
  }
}`
        },
        language: 'any',
        sample_input: `[0,1,0,3,12]`,
        sample_output: `[1,3,12,0,0]`,
        difficulty: 'easy',
        tags: ['array', 'two-pointers']
      },
      {
        title: 'Intersection of Two Arrays II',
        description: 'Given two arrays, return their intersection including duplicate elements.',
        starters: {
          javascript: `function intersect(nums1, nums2) {
  // write code here
}`,
          python: `def intersect(nums1, nums2):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

vector<int> intersect(vector<int>& nums1, vector<int>& nums2) {
    // write code here
}`,
          java: `public class Main {
  static int[] intersect(int[] nums1, int[] nums2) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `nums1 = [1,2,2,1], nums2 = [2,2]`,
        sample_output: `[2,2]`,
        difficulty: 'easy',
        tags: ['array', 'hashmap']
      },
      {
        title: 'First Unique Character in a String',
        description: 'Given a string, find the first non-repeating character and return its index. If it doesn’t exist, return -1.',
        starters: {
          javascript: `function firstUniqChar(s) {
  // write code here
}`,
          python: `def first_uniq_char(s):
    # write code here
    pass`,
          cpp: `#include <string>
using namespace std;

int firstUniqChar(string s) {
    // write code here
}`,
          java: `public class Main {
  static int firstUniqChar(String s) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `"leetcode"`,
        sample_output: `0`,
        difficulty: 'easy',
        tags: ['string', 'hashmap']
      },
      {
        title: 'Implement strStr()',
        description: 'Return the index of the first occurrence of needle in haystack, or -1 if not found. (Simple substring search)',
        starters: {
          javascript: `function strStr(haystack, needle) {
  // write code here
}`,
          python: `def str_str(haystack, needle):
    # write code here
    pass`,
          cpp: `#include <string>
using namespace std;

int strStr(string haystack, string needle) {
    // write code here
}`,
          java: `public class Main {
  static int strStr(String haystack, String needle) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `haystack = "hello", needle = "ll"`,
        sample_output: `2`,
        difficulty: 'easy',
        tags: ['string', 'search']
      },
      {
        title: 'Plus One',
        description: 'Given a non-empty array of digits representing a non-negative integer, plus one to the integer and return resulting array of digits.',
        starters: {
          javascript: `function plusOne(digits) {
  // write code here
}`,
          python: `def plus_one(digits):
    # write code here
    pass`,
          cpp: `#include <vector>
using namespace std;

vector<int> plusOne(vector<int>& digits) {
    // write code here
}`,
          java: `public class Main {
  static int[] plusOne(int[] digits) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `[1,2,3]`,
        sample_output: `[1,2,4]`,
        difficulty: 'easy',
        tags: ['array', 'math']
      },
      {
        title: 'Power of Two',
        description: 'Given an integer, determine if it is a power of two.',
        starters: {
          javascript: `function isPowerOfTwo(n) {
  // write code here
}`,
          python: `def is_power_of_two(n):
    # write code here
    pass`,
          cpp: `bool isPowerOfTwo(int n) {
    // write code here
}`,
          java: `public class Main {
  static boolean isPowerOfTwo(int n) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `n = 16`,
        sample_output: `true`,
        difficulty: 'easy',
        tags: ['bit-manipulation', 'math']
      },
      {
        title: 'Implement Queue using Stacks',
        description: 'Implement a queue using two stacks. Support push, pop, peek, and empty.',
        starters: {
          javascript: `class MyQueue {
  constructor() {
    // write code here
  }
  push(x) {}
  pop() {}
  peek() {}
  empty() {}
}`,
          python: `class MyQueue:
    def __init__(self):
        # write code here
        pass
    def push(self, x): pass
    def pop(self): pass
    def peek(self): pass
    def empty(self): pass`,
          cpp: `class MyQueue {
public:
    MyQueue() {
        // write code here
    }
    void push(int x) {}
    int pop() {}
    int peek() {}
    bool empty() {}
};`,
          java: `class MyQueue {
  public MyQueue() {
    // write code here
  }
  public void push(int x) {}
  public int pop() {}
  public int peek() {}
  public boolean empty() {}
}`
        },
        language: 'any',
        sample_input: `operations: ["push","push","peek","pop","empty"]`,
        sample_output: `Returns values per operation.`,
        difficulty: 'easy',
        tags: ['stack', 'design']
      },
      {
        title: 'Design HashMap (Simple)',
        description: 'Design a simple hash map without using built-in hash table libraries. Implement put, get, remove.',
        starters: {
          javascript: `class MyHashMap {
  constructor() {
    // write code here
  }
  put(key, value) {}
  get(key) {}
  remove(key) {}
}`,
          python: `class MyHashMap:
    def __init__(self):
        # write code here
        pass
    def put(self, key, value): pass
    def get(self, key): pass
    def remove(self, key): pass`,
          cpp: `class MyHashMap {
public:
    MyHashMap() {
        // write code here
    }
    void put(int key, int value) {}
    int get(int key) {}
    void remove(int key) {}
};`,
          java: `class MyHashMap {
  public MyHashMap() {
    // write code here
  }
  public void put(int key, int value) {}
  public int get(int key) {}
  public void remove(int key) {}
}`
        },
        language: 'any',
        sample_input: `["put","get","remove"]`,
        sample_output: `Depends on operations`,
        difficulty: 'easy',
        tags: ['design', 'hashmap']
      },
      {
        title: 'Balanced Binary Tree Check',
        description: 'Given a binary tree, determine if it is height-balanced (difference of heights of left and right subtrees at every node <= 1).',
        starters: {
          javascript: `// Assume TreeNode { val, left, right }
function isBalanced(root) {
  // write code here
}`,
          python: `# Assume TreeNode class
def is_balanced(root):
    # write code here
    pass`,
          cpp: `// Assume TreeNode struct
bool isBalanced(TreeNode* root) {
    // write code here
}`,
          java: `// Assume TreeNode class
public class Main {
  static boolean isBalanced(TreeNode root) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `[3,9,20,null,null,15,7]`,
        sample_output: `true`,
        difficulty: 'easy',
        tags: ['tree', 'dfs']
      },
      {
        title: 'Binary Tree Level Order Traversal',
        description: 'Return the level order traversal (breadth-first) of a binary tree.',
        starters: {
          javascript: `// Assume TreeNode
function levelOrder(root) {
  // write code here
}`,
          python: `def level_order(root):
    # write code here
    pass`,
          cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    // write code here
}`,
          java: `public class Main {
  static List<List<Integer>> levelOrder(TreeNode root) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `[3,9,20, null, null, 15, 7]`,
        sample_output: `[[3],[9,20],[15,7]]`,
        difficulty: 'easy',
        tags: ['tree', 'bfs']
      },
      {
        title: 'Diameter of Binary Tree (Simple)',
        description: 'Find the diameter (longest path between any two nodes) of a binary tree in terms of number of nodes on the path.',
        starters: {
          javascript: `// Assume TreeNode
function diameterOfBinaryTree(root) {
  // write code here
}`,
          python: `def diameter_of_binary_tree(root):
    # write code here
    pass`,
          cpp: `int diameterOfBinaryTree(TreeNode* root) {
    // write code here
}`,
          java: `public class Main {
  static int diameterOfBinaryTree(TreeNode root) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[1,2,3,4,5]`,
        sample_output: `3`,
        difficulty: 'easy',
        tags: ['tree', 'dfs']
      },
      {
        title: 'Convert Sorted Array to Binary Search Tree',
        description: 'Given a sorted (ascending) array, convert it to a height-balanced BST.',
        starters: {
          javascript: `function sortedArrayToBST(nums) {
  // write code here
}`,
          python: `def sorted_array_to_bst(nums):
    # write code here
    pass`,
          cpp: `TreeNode* sortedArrayToBST(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static TreeNode sortedArrayToBST(int[] nums) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `[-10,-3,0,5,9]`,
        sample_output: `[0,-3,9,-10,null,5] (one valid balanced BST)`,
        difficulty: 'easy',
        tags: ['tree', 'divide-and-conquer']
      },
      {
        title: 'Detect Capital',
        description: 'Given a word, return true if the usage of capitals is right (all letters capital, none capital, or only first capital).',
        starters: {
          javascript: `function detectCapitalUse(word) {
  // write code here
}`,
          python: `def detect_capital_use(word):
    # write code here
    pass`,
          cpp: `bool detectCapitalUse(string word) {
    // write code here
}`,
          java: `public class Main {
  static boolean detectCapitalUse(String word) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `"USA"`,
        sample_output: `true`,
        difficulty: 'easy',
        tags: ['string']
      },
      {
        title: 'Count Primes (Sieve - basic)',
        description: 'Count number of prime numbers less than a non-negative number n (simple sieve approach).',
        starters: {
          javascript: `function countPrimes(n) {
  // write code here
}`,
          python: `def count_primes(n):
    # write code here
    pass`,
          cpp: `int countPrimes(int n) {
    // write code here
}`,
          java: `public class Main {
  static int countPrimes(int n) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `n = 10`,
        sample_output: `4`,
        difficulty: 'easy',
        tags: ['math', 'sieve']
      },
      {
        title: 'Fizz Buzz',
        description: 'Classic FizzBuzz problem: For n, return list with numbers or "Fizz"/"Buzz"/"FizzBuzz".',
        starters: {
          javascript: `function fizzBuzz(n) {
  // write code here
}`,
          python: `def fizz_buzz(n):
    # write code here
    pass`,
          cpp: `vector<string> fizzBuzz(int n) {
    // write code here
}`,
          java: `public class Main {
  static List<String> fizzBuzz(int n) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `n = 5`,
        sample_output: `[ "1", "2", "Fizz", "4", "Buzz" ]`,
        difficulty: 'easy',
        tags: ['implementation']
      },
      {
        title: 'Valid Anagram',
        description: 'Check if two strings are anagrams of each other (case-sensitive).',
        starters: {
          javascript: `function isAnagram(s, t) {
  // write code here
}`,
          python: `def is_anagram(s, t):
    # write code here
    pass`,
          cpp: `bool isAnagram(string s, string t) {
    // write code here
}`,
          java: `public class Main {
  static boolean isAnagram(String s, String t) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `s = "anagram", t = "nagaram"`,
        sample_output: `true`,
        difficulty: 'easy',
        tags: ['string', 'hashmap']
      },
      {
        title: 'Degree of an Array (small)',
        description: 'Return the smallest length of a (contiguous) subarray of which the degree is the same as the whole array.',
        starters: {
          javascript: `function findShortestSubArray(nums) {
  // write code here
}`,
          python: `def find_shortest_subarray(nums):
    # write code here
    pass`,
          cpp: `int findShortestSubArray(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int findShortestSubArray(int[] nums) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[1,2,2,3,1]`,
        sample_output: `2`,
        difficulty: 'easy',
        tags: ['array', 'hashmap']
      },
      {
        title: 'Squares of a Sorted Array',
        description: 'Given a sorted array, return an array of the squares of each number also sorted.',
        starters: {
          javascript: `function sortedSquares(nums) {
  // write code here
}`,
          python: `def sorted_squares(nums):
    # write code here
    pass`,
          cpp: `vector<int> sortedSquares(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int[] sortedSquares(int[] nums) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `[-4,-1,0,3,10]`,
        sample_output: `[0,1,9,16,100]`,
        difficulty: 'easy',
        tags: ['array', 'two-pointers']
      },
      {
        title: 'Find Pivot Index',
        description: 'Return the pivot index where the sum of the numbers to the left is equal to the sum to the right.',
        starters: {
          javascript: `function pivotIndex(nums) {
  // write code here
}`,
          python: `def pivot_index(nums):
    # write code here
    pass`,
          cpp: `int pivotIndex(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int pivotIndex(int[] nums) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `[1,7,3,6,5,6]`,
        sample_output: `3`,
        difficulty: 'easy',
        tags: ['array', 'prefix-sum']
      },
      {
        title: 'Count and Say (basic)',
        description: 'Generate the nth term of the count-and-say sequence.',
        starters: {
          javascript: `function countAndSay(n) {
  // write code here
}`,
          python: `def count_and_say(n):
    # write code here
    pass`,
          cpp: `string countAndSay(int n) {
    // write code here
}`,
          java: `public class Main {
  static String countAndSay(int n) {
    // write code here
    return "";
  }
}`
        },
        language: 'any',
        sample_input: `n = 4`,
        sample_output: `"1211"`,
        difficulty: 'easy',
        tags: ['string', 'simulation']
      },
      {
        title: 'Find All Numbers Disappeared in an Array',
        description: 'Given an array of n integers where 1 ≤ a[i] ≤ n, find all numbers in [1, n] that do not appear in the array.',
        starters: {
          javascript: `function findDisappearedNumbers(nums) {
  // write code here
}`,
          python: `def find_disappeared_numbers(nums):
    # write code here
    pass`,
          cpp: `vector<int> findDisappearedNumbers(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static List<Integer> findDisappearedNumbers(int[] nums) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `[4,3,2,7,8,2,3,1]`,
        sample_output: `[5,6]`,
        difficulty: 'easy',
        tags: ['array', 'indexing']
      },
      {
        title: 'Find Duplicate Number (basic)',
        description: 'Given an array of n + 1 integers between 1 and n, find the duplicate number (basic approach).',
        starters: {
          javascript: `function findDuplicate(nums) {
  // write code here
}`,
          python: `def find_duplicate(nums):
    # write code here
    pass`,
          cpp: `int findDuplicate(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int findDuplicate(int[] nums) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `[1,3,4,2,2]`,
        sample_output: `2`,
        difficulty: 'easy',
        tags: ['array', 'hashmap']
      },

      // -------------------------
      // MEDIUM (30)
      // -------------------------
      {
        title: 'Add Two Numbers (Linked List)',
        description: 'You are given two non-empty linked lists representing two non-negative integers. Add the two numbers and return the sum as a linked list.',
        starters: {
          javascript: `// Assume ListNode { val, next }
function addTwoNumbers(l1, l2) {
  // write code here
}`,
          python: `# Assume ListNode
def add_two_numbers(l1, l2):
    # write code here
    pass`,
          cpp: `ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
    // write code here
}`,
          java: `public class Main {
  static ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `l1 = [2,4,3], l2 = [5,6,4]`,
        sample_output: `[7,0,8]`,
        difficulty: 'medium',
        tags: ['linked-list', 'math']
      },
      {
        title: 'Longest Substring Without Repeating Characters',
        description: 'Find the length of the longest substring without repeating characters in a given string.',
        starters: {
          javascript: `function lengthOfLongestSubstring(s) {
  // write code here
}`,
          python: `def length_of_longest_substring(s):
    # write code here
    pass`,
          cpp: `int lengthOfLongestSubstring(string s) {
    // write code here
}`,
          java: `public class Main {
  static int lengthOfLongestSubstring(String s) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `"abcabcbb"`,
        sample_output: `3`,
        difficulty: 'medium',
        tags: ['string', 'sliding-window']
      },
      {
        title: 'Container With Most Water',
        description: 'Given n non-negative integers representing heights, find two lines that together with the x-axis form a container such that the container contains the most water.',
        starters: {
          javascript: `function maxArea(height) {
  // write code here
}`,
          python: `def max_area(height):
    # write code here
    pass`,
          cpp: `int maxArea(vector<int>& height) {
    // write code here
}`,
          java: `public class Main {
  static int maxArea(int[] height) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[1,8,6,2,5,4,8,3,7]`,
        sample_output: `49`,
        difficulty: 'medium',
        tags: ['two-pointers', 'array']
      },
      {
        title: 'Search in Rotated Sorted Array',
        description: 'Search target in a rotated sorted array in O(log n) time.',
        starters: {
          javascript: `function search(nums, target) {
  // write code here
}`,
          python: `def search(nums, target):
    # write code here
    pass`,
          cpp: `int search(vector<int>& nums, int target) {
    // write code here
}`,
          java: `public class Main {
  static int search(int[] nums, int target) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `nums = [4,5,6,7,0,1,2], target = 0`,
        sample_output: `4`,
        difficulty: 'medium',
        tags: ['binary-search', 'array']
      },
      {
        title: 'Product of Array Except Self',
        description: 'Given an array nums, return an array answer where answer[i] is product of all elements except nums[i] without using division and in O(n).',
        starters: {
          javascript: `function productExceptSelf(nums) {
  // write code here
}`,
          python: `def product_except_self(nums):
    # write code here
    pass`,
          cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int[] productExceptSelf(int[] nums) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `[1,2,3,4]`,
        sample_output: `[24,12,8,6]`,
        difficulty: 'medium',
        tags: ['array', 'prefix-suffix']
      },
      {
        title: 'Construct Binary Tree from Preorder and Inorder',
        description: 'Given preorder and inorder traversal arrays, reconstruct the binary tree.',
        starters: {
          javascript: `function buildTree(preorder, inorder) {
  // write code here
}`,
          python: `def build_tree(preorder, inorder):
    # write code here
    pass`,
          cpp: `TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
    // write code here
}`,
          java: `public class Main {
  static TreeNode buildTree(int[] preorder, int[] inorder) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]`,
        sample_output: `Tree root (3,...)`,
        difficulty: 'medium',
        tags: ['tree', 'divide-and-conquer']
      },
      {
        title: 'Lowest Common Ancestor of Binary Tree',
        description: 'Find the lowest common ancestor (LCA) of two nodes in a binary tree.',
        starters: {
          javascript: `function lowestCommonAncestor(root, p, q) {
  // write code here
}`,
          python: `def lowest_common_ancestor(root, p, q):
    # write code here
    pass`,
          cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    // write code here
}`,
          java: `public class Main {
  static TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `root, p=5, q=1`,
        sample_output: `3`,
        difficulty: 'medium',
        tags: ['tree', 'dfs']
      },
      {
        title: 'Word Break',
        description: 'Given a string s and a dictionary of words, determine if s can be segmented into a sequence of dictionary words.',
        starters: {
          javascript: `function wordBreak(s, wordDict) {
  // write code here
}`,
          python: `def word_break(s, word_dict):
    # write code here
    pass`,
          cpp: `bool wordBreak(string s, vector<string>& wordDict) {
    // write code here
}`,
          java: `public class Main {
  static boolean wordBreak(String s, List<String> wordDict) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `s = "leetcode", wordDict = ["leet","code"]`,
        sample_output: `true`,
        difficulty: 'medium',
        tags: ['dp', 'string']
      },
      {
        title: 'Subarray Sum Equals K',
        description: 'Given an array and a target k, find total number of continuous subarrays whose sum equals k.',
        starters: {
          javascript: `function subarraySum(nums, k) {
  // write code here
}`,
          python: `def subarray_sum(nums, k):
    # write code here
    pass`,
          cpp: `int subarraySum(vector<int>& nums, int k) {
    // write code here
}`,
          java: `public class Main {
  static int subarraySum(int[] nums, int k) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `nums = [1,1,1], k = 2`,
        sample_output: `2`,
        difficulty: 'medium',
        tags: ['array', 'hashmap']
      },
      {
        title: 'Top K Frequent Elements',
        description: 'Return the k most frequent elements from an array.',
        starters: {
          javascript: `function topKFrequent(nums, k) {
  // write code here
}`,
          python: `def top_k_frequent(nums, k):
    # write code here
    pass`,
          cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    // write code here
}`,
          java: `public class Main {
  static int[] topKFrequent(int[] nums, int k) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `nums = [1,1,1,2,2,3], k = 2`,
        sample_output: `[1,2]`,
        difficulty: 'medium',
        tags: ['heap', 'hashmap']
      },
      {
        title: 'Rotate Image',
        description: 'Rotate an n x n 2D matrix representing an image by 90 degrees (clockwise) in-place.',
        starters: {
          javascript: `function rotate(matrix) {
  // write code here
}`,
          python: `def rotate(matrix):
    # write code here
    pass`,
          cpp: `void rotate(vector<vector<int>>& matrix) {
    // write code here
}`,
          java: `public class Main {
  static void rotate(int[][] matrix) {
    // write code here
  }
}`
        },
        language: 'any',
        sample_input: `[[1,2,3],[4,5,6],[7,8,9]]`,
        sample_output: `[[7,4,1],[8,5,2],[9,6,3]]`,
        difficulty: 'medium',
        tags: ['matrix', 'in-place']
      },
      {
        title: 'Course Schedule (Graph - DFS/BFS)',
        description: 'Given number of courses and prerequisites, determine if it\'s possible to finish all courses (cycle detection).',
        starters: {
          javascript: `function canFinish(numCourses, prerequisites) {
  // write code here
}`,
          python: `def can_finish(num_courses, prerequisites):
    # write code here
    pass`,
          cpp: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    // write code here
}`,
          java: `public class Main {
  static boolean canFinish(int numCourses, int[][] prerequisites) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `numCourses = 2, prerequisites = [[1,0]]`,
        sample_output: `true`,
        difficulty: 'medium',
        tags: ['graph', 'topological-sort']
      },
      {
        title: 'Number of Islands',
        description: 'Given a 2D grid map of 1s (land) and 0s (water), count number of islands using DFS/BFS.',
        starters: {
          javascript: `function numIslands(grid) {
  // write code here
}`,
          python: `def num_islands(grid):
    # write code here
    pass`,
          cpp: `int numIslands(vector<vector<char>>& grid) {
    // write code here
}`,
          java: `public class Main {
  static int numIslands(char[][] grid) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[[\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]`,
        sample_output: `2`,
        difficulty: 'medium',
        tags: ['graph', 'dfs', 'bfs']
      },
      {
        title: 'Word Ladder (simple)',
        description: 'Given beginWord, endWord and wordList, return length of shortest transformation sequence from beginWord to endWord.',
        starters: {
          javascript: `function ladderLength(beginWord, endWord, wordList) {
  // write code here
}`,
          python: `def ladder_length(begin_word, end_word, word_list):
    # write code here
    pass`,
          cpp: `int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
    // write code here
}`,
          java: `public class Main {
  static int ladderLength(String beginWord, String endWord, List<String> wordList) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]`,
        sample_output: `5`,
        difficulty: 'medium',
        tags: ['bfs', 'string']
      },
      {
        title: 'Binary Search Tree Iterator',
        description: 'Implement an iterator over a binary search tree (BST) with next() and hasNext().',
        starters: {
          javascript: `// Assume TreeNode
class BSTIterator {
  constructor(root) {
    // write code here
  }
  next() {}
  hasNext() {}
}`,
          python: `# Assume TreeNode
class BSTIterator:
    def __init__(self, root):
        # write code here
        pass
    def next(self): pass
    def hasNext(self): pass`,
          cpp: `class BSTIterator {
public:
    BSTIterator(TreeNode* root) {
        // write code here
    }
    int next() {}
    bool hasNext() {}
};`,
          java: `class BSTIterator {
  public BSTIterator(TreeNode root) {
    // write code here
  }
  public int next() {}
  public boolean hasNext() {}
}`
        },
        language: 'any',
        sample_input: `Iterator over BST [7,3,15,null,null,9,20]`,
        sample_output: `next() returns 3, hasNext true ...`,
        difficulty: 'medium',
        tags: ['bst', 'design']
      },
      {
        title: 'Longest Palindromic Substring',
        description: 'Given a string s, return the longest palindromic substring in s.',
        starters: {
          javascript: `function longestPalindrome(s) {
  // write code here
}`,
          python: `def longest_palindrome(s):
    # write code here
    pass`,
          cpp: `string longestPalindrome(string s) {
    // write code here
}`,
          java: `public class Main {
  static String longestPalindrome(String s) {
    // write code here
    return "";
  }
}`
        },
        language: 'any',
        sample_input: `"babad"`,
        sample_output: `"bab" or "aba"`,
        difficulty: 'medium',
        tags: ['string', 'dp']
      },
      {
        title: 'Combination Sum',
        description: 'Given a set of candidate numbers and a target, return all unique combinations where candidates sum to target.',
        starters: {
          javascript: `function combinationSum(candidates, target) {
  // write code here
}`,
          python: `def combination_sum(candidates, target):
    # write code here
    pass`,
          cpp: `vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    // write code here
}`,
          java: `public class Main {
  static List<List<Integer>> combinationSum(int[] candidates, int target) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `candidates = [2,3,6,7], target = 7`,
        sample_output: `[[7],[2,2,3]]`,
        difficulty: 'medium',
        tags: ['backtracking']
      },
      {
        title: 'Pow(x, n)',
        description: 'Implement pow(x, n) which calculates x raised to the power n (fast exponentiation).',
        starters: {
          javascript: `function myPow(x, n) {
  // write code here
}`,
          python: `def my_pow(x, n):
    # write code here
    pass`,
          cpp: `double myPow(double x, int n) {
    // write code here
}`,
          java: `public class Main {
  static double myPow(double x, int n) {
    // write code here
    return 0.0;
  }
}`
        },
        language: 'any',
        sample_input: `x = 2.0, n = 10`,
        sample_output: `1024.0`,
        difficulty: 'medium',
        tags: ['math', 'binary-exponentiation']
      },
      {
        title: 'Maximum Product Subarray',
        description: 'Find the contiguous subarray within an array (containing at least one number) which has the largest product.',
        starters: {
          javascript: `function maxProduct(nums) {
  // write code here
}`,
          python: `def max_product(nums):
    # write code here
    pass`,
          cpp: `int maxProduct(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int maxProduct(int[] nums) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[2,3,-2,4]`,
        sample_output: `6`,
        difficulty: 'medium',
        tags: ['array', 'dp']
      },
      {
        title: 'House Robber',
        description: 'Given an integer array representing amount of money of each house, determine maximum amount you can rob without robbing adjacent houses.',
        starters: {
          javascript: `function rob(nums) {
  // write code here
}`,
          python: `def rob(nums):
    # write code here
    pass`,
          cpp: `int rob(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int rob(int[] nums) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[1,2,3,1]`,
        sample_output: `4`,
        difficulty: 'medium',
        tags: ['dp']
      },
      {
        title: 'House Robber II (circle)',
        description: 'Houses are arranged in a circle. Similar to House Robber but first and last are adjacent.',
        starters: {
          javascript: `function rob(nums) {
  // write code here
}`,
          python: `def rob(nums):
    # write code here
    pass`,
          cpp: `int rob(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static int rob(int[] nums) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[2,3,2]`,
        sample_output: `3`,
        difficulty: 'medium',
        tags: ['dp']
      },
      {
        title: 'Coin Change (DP)',
        description: 'Given coins and amount, return fewest number of coins needed to make up that amount. If not possible return -1.',
        starters: {
          javascript: `function coinChange(coins, amount) {
  // write code here
}`,
          python: `def coin_change(coins, amount):
    # write code here
    pass`,
          cpp: `int coinChange(vector<int>& coins, int amount) {
    // write code here
}`,
          java: `public class Main {
  static int coinChange(int[] coins, int amount) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `coins = [1,2,5], amount = 11`,
        sample_output: `3`,
        difficulty: 'medium',
        tags: ['dp']
      },
      {
        title: 'Kth Smallest Element in a BST',
        description: 'Find the kth smallest element in a BST.',
        starters: {
          javascript: `function kthSmallest(root, k) {
  // write code here
}`,
          python: `def kth_smallest(root, k):
    # write code here
    pass`,
          cpp: `int kthSmallest(TreeNode* root, int k) {
    // write code here
}`,
          java: `public class Main {
  static int kthSmallest(TreeNode root, int k) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `root = [3,1,4,null,2], k = 1`,
        sample_output: `1`,
        difficulty: 'medium',
        tags: ['bst', 'dfs']
      },
      {
        title: 'Linked List Cycle II',
        description: 'Given a linked list, return the node where the cycle begins. If there is no cycle, return null.',
        starters: {
          javascript: `function detectCycle(head) {
  // write code here
}`,
          python: `def detect_cycle(head):
    # write code here
    pass`,
          cpp: `ListNode* detectCycle(ListNode* head) {
    // write code here
}`,
          java: `public class Main {
  static ListNode detectCycle(ListNode head) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `head = [3,2,0,-4], pos = 1`,
        sample_output: `node at index 1`,
        difficulty: 'medium',
        tags: ['linked-list', 'two-pointers']
      },
      {
        title: 'Sort Colors',
        description: 'Sort an array with values 0,1,2 in-place (Dutch National Flag problem).',
        starters: {
          javascript: `function sortColors(nums) {
  // write code here
}`,
          python: `def sort_colors(nums):
    # write code here
    pass`,
          cpp: `void sortColors(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static void sortColors(int[] nums) {
    // write code here
  }
}`
        },
        language: 'any',
        sample_input: `[2,0,2,1,1,0]`,
        sample_output: `[0,0,1,1,2,2]`,
        difficulty: 'medium',
        tags: ['two-pointers', 'array']
      },
      {
        title: 'Reverse Linked List II',
        description: 'Reverse a linked list from position m to n. Do it in one-pass.',
        starters: {
          javascript: `function reverseBetween(head, m, n) {
  // write code here
}`,
          python: `def reverse_between(head, m, n):
    # write code here
    pass`,
          cpp: `ListNode* reverseBetween(ListNode* head, int m, int n) {
    // write code here
}`,
          java: `public class Main {
  static ListNode reverseBetween(ListNode head, int m, int n) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `head = [1,2,3,4,5], m = 2, n = 4`,
        sample_output: `[1,4,3,2,5]`,
        difficulty: 'medium',
        tags: ['linked-list']
      },
      {
        title: 'Group Anagrams',
        description: 'Given an array of strings, group anagrams together.',
        starters: {
          javascript: `function groupAnagrams(strs) {
  // write code here
}`,
          python: `def group_anagrams(strs):
    # write code here
    pass`,
          cpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    // write code here
}`,
          java: `public class Main {
  static List<List<String>> groupAnagrams(String[] strs) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `["eat","tea","tan","ate","nat","bat"]`,
        sample_output: `[["eat","tea","ate"],["tan","nat"],["bat"]]`,
        difficulty: 'medium',
        tags: ['hashmap', 'string']
      },
      {
        title: 'Minimum Window Substring',
        description: 'Given strings s and t, return the minimum window in s which will contain all characters in t in complexity O(n).',
        starters: {
          javascript: `function minWindow(s, t) {
  // write code here
}`,
          python: `def min_window(s, t):
    # write code here
    pass`,
          cpp: `string minWindow(string s, string t) {
    // write code here
}`,
          java: `public class Main {
  static String minWindow(String s, String t) {
    // write code here
    return "";
  }
}`
        },
        language: 'any',
        sample_input: `s = "ADOBECODEBANC", t = "ABC"`,
        sample_output: `"BANC"`,
        difficulty: 'medium',
        tags: ['sliding-window', 'two-pointers']
      },
      {
        title: 'Evaluate Reverse Polish Notation',
        description: 'Evaluate the value of an arithmetic expression in Reverse Polish Notation.',
        starters: {
          javascript: `function evalRPN(tokens) {
  // write code here
}`,
          python: `def eval_rpn(tokens):
    # write code here
    pass`,
          cpp: `int evalRPN(vector<string>& tokens) {
    // write code here
}`,
          java: `public class Main {
  static int evalRPN(String[] tokens) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `["2","1","+","3","*"]`,
        sample_output: `9`,
        difficulty: 'medium',
        tags: ['stack']
      },

      // -------------------------
      // HARD (20)
      // -------------------------
      {
        title: 'Median of Two Sorted Arrays',
        description: 'Find median of two sorted arrays in O(log (m+n)) time.',
        starters: {
          javascript: `function findMedianSortedArrays(nums1, nums2) {
  // write code here
}`,
          python: `def find_median_sorted_arrays(nums1, nums2):
    # write code here
    pass`,
          cpp: `double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
    // write code here
}`,
          java: `public class Main {
  static double findMedianSortedArrays(int[] nums1, int[] nums2) {
    // write code here
    return 0.0;
  }
}`
        },
        language: 'any',
        sample_input: `nums1 = [1,3], nums2 = [2]`,
        sample_output: `2.0`,
        difficulty: 'hard',
        tags: ['binary-search', 'divide-and-conquer']
      },
      {
        title: 'Merge k Sorted Lists',
        description: 'Merge k sorted linked lists and return it as one sorted list. Optimize for time using heap.',
        starters: {
          javascript: `function mergeKLists(lists) {
  // write code here
}`,
          python: `def merge_k_lists(lists):
    # write code here
    pass`,
          cpp: `ListNode* mergeKLists(vector<ListNode*>& lists) {
    // write code here
}`,
          java: `public class Main {
  static ListNode mergeKLists(ListNode[] lists) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `lists = [[1,4,5],[1,3,4],[2,6]]`,
        sample_output: `[1,1,2,3,4,4,5,6]`,
        difficulty: 'hard',
        tags: ['heap', 'linked-list']
      },
      {
        title: 'Trapping Rain Water',
        description: 'Given n non-negative integers representing elevation map, compute how much water it can trap after raining.',
        starters: {
          javascript: `function trap(height) {
  // write code here
}`,
          python: `def trap(height):
    # write code here
    pass`,
          cpp: `int trap(vector<int>& height) {
    // write code here
}`,
          java: `public class Main {
  static int trap(int[] height) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[0,1,0,2,1,0,1,3,2,1,2,1]`,
        sample_output: `6`,
        difficulty: 'hard',
        tags: ['two-pointers', 'stack']
      },
      {
        title: 'Word Ladder II',
        description: 'Find all shortest transformation sequences from beginWord to endWord (hard version).',
        starters: {
          javascript: `function findLadders(beginWord, endWord, wordList) {
  // write code here
}`,
          python: `def find_ladders(begin_word, end_word, word_list):
    # write code here
    pass`,
          cpp: `vector<vector<string>> findLadders(string beginWord, string endWord, vector<string>& wordList) {
    // write code here
}`,
          java: `public class Main {
  static List<List<String>> findLadders(String beginWord, String endWord, List<String> wordList) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]`,
        sample_output: `[[hit,hot,dot,dog,cog],[hit,hot,lot,log,cog]]`,
        difficulty: 'hard',
        tags: ['bfs', 'graph']
      },
      {
        title: 'LRU Cache',
        description: 'Design and implement a LRU (Least Recently Used) cache with get and put in O(1).',
        starters: {
          javascript: `class LRUCache {
  constructor(capacity) {
    // write code here
  }
  get(key) {}
  put(key, value) {}
}`,
          python: `class LRUCache:
    def __init__(self, capacity: int):
        # write code here
        pass
    def get(self, key: int) -> int: pass
    def put(self, key: int, value: int) -> None: pass`,
          cpp: `class LRUCache {
public:
    LRUCache(int capacity) {
        // write code here
    }
    int get(int key) {}
    void put(int key, int value) {}
};`,
          java: `class LRUCache {
  public LRUCache(int capacity) {
    // write code here
  }
  public int get(int key) {}
  public void put(int key, int value) {}
}`
        },
        language: 'any',
        sample_input: `["LRUCache","put","put","get","put","get","get"]`,
        sample_output: `varies`,
        difficulty: 'hard',
        tags: ['design', 'hashmap', 'dll']
      },
      {
        title: 'Regular Expression Matching',
        description: 'Implement regular expression matching with support for \'.\' and \'*\' where * means zero or more of preceding element.',
        starters: {
          javascript: `function isMatch(s, p) {
  // write code here
}`,
          python: `def is_match(s, p):
    # write code here
    pass`,
          cpp: `bool isMatch(string s, string p) {
    // write code here
}`,
          java: `public class Main {
  static boolean isMatch(String s, String p) {
    // write code here
    return false;
  }
}`
        },
        language: 'any',
        sample_input: `s = "aa", p = "a*"`,
        sample_output: `true`,
        difficulty: 'hard',
        tags: ['dp', 'recursion']
      },
      {
        title: 'N-Queens',
        description: 'Return all distinct solutions to the n-queens puzzle.',
        starters: {
          javascript: `function solveNQueens(n) {
  // write code here
}`,
          python: `def solve_n_queens(n):
    # write code here
    pass`,
          cpp: `vector<vector<string>> solveNQueens(int n) {
    // write code here
}`,
          java: `public class Main {
  static List<List<String>> solveNQueens(int n) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `n = 4`,
        sample_output: `[[.Q.., ...Q, Q..., ..Q.], [...Q, Q..., ...Q, .Q..]]`,
        difficulty: 'hard',
        tags: ['backtracking']
      },
      {
        title: 'Sudoku Solver',
        description: 'Write a program to solve a Sudoku puzzle by filling the empty cells.',
        starters: {
          javascript: `function solveSudoku(board) {
  // write code here
}`,
          python: `def solve_sudoku(board):
    # write code here
    pass`,
          cpp: `void solveSudoku(vector<vector<char>>& board) {
    // write code here
}`,
          java: `public class Main {
  static void solveSudoku(char[][] board) {
    // write code here
  }
}`
        },
        language: 'any',
        sample_input: `partially filled 9x9 board`,
        sample_output: `solved board`,
        difficulty: 'hard',
        tags: ['backtracking']
      },
      {
        title: 'Sliding Window Maximum',
        description: 'Given an array and sliding window size k, return max for each sliding window (use deque).',
        starters: {
          javascript: `function maxSlidingWindow(nums, k) {
  // write code here
}`,
          python: `def max_sliding_window(nums, k):
    # write code here
    pass`,
          cpp: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    // write code here
}`,
          java: `public class Main {
  static int[] maxSlidingWindow(int[] nums, int k) {
    // write code here
    return new int[]{};
  }
}`
        },
        language: 'any',
        sample_input: `nums = [1,3,-1,-3,5,3,6,7], k = 3`,
        sample_output: `[3,3,5,5,6,7]`,
        difficulty: 'hard',
        tags: ['deque', 'sliding-window']
      },
      {
        title: 'Shortest Path in Grid with Obstacles Elimination',
        description: 'Find shortest path from top-left to bottom-right with ability to eliminate up to k obstacles.',
        starters: {
          javascript: `function shortestPath(grid, k) {
  // write code here
}`,
          python: `def shortest_path(grid, k):
    # write code here
    pass`,
          cpp: `int shortestPath(vector<vector<int>>& grid, int k) {
    // write code here
}`,
          java: `public class Main {
  static int shortestPath(int[][] grid, int k) {
    // write code here
    return -1;
  }
}`
        },
        language: 'any',
        sample_input: `grid small`, 
        sample_output: `length or -1`,
        difficulty: 'hard',
        tags: ['bfs', 'grid']
      },
      {
        title: 'Maximal Rectangle',
        description: 'Given a 2D binary matrix filled with 0s and 1s, find the largest rectangle containing only 1s and return its area.',
        starters: {
          javascript: `function maximalRectangle(matrix) {
  // write code here
}`,
          python: `def maximal_rectangle(matrix):
    # write code here
    pass`,
          cpp: `int maximalRectangle(vector<vector<char>>& matrix) {
    // write code here
}`,
          java: `public class Main {
  static int maximalRectangle(char[][] matrix) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `matrix small`,
        sample_output: `area number`,
        difficulty: 'hard',
        tags: ['stack', 'histogram']
      },
      {
        title: 'Binary Tree Maximum Path Sum',
        description: 'Given a non-empty binary tree, find the maximum path sum (path may start and end at any node).',
        starters: {
          javascript: `function maxPathSum(root) {
  // write code here
}`,
          python: `def max_path_sum(root):
    # write code here
    pass`,
          cpp: `int maxPathSum(TreeNode* root) {
    // write code here
}`,
          java: `public class Main {
  static int maxPathSum(TreeNode root) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[1,2,3]`,
        sample_output: `6`,
        difficulty: 'hard',
        tags: ['tree', 'dfs']
      },
      {
        title: 'Serialize and Deserialize Binary Tree',
        description: 'Design an algorithm to serialize and deserialize a binary tree. Ensure no ambiguity.',
        starters: {
          javascript: `class Codec {
  serialize(root) {
    // write code here
  }
  deserialize(data) {
    // write code here
  }
}`,
          python: `class Codec:
    def serialize(self, root):
        # write code here
        pass
    def deserialize(self, data):
        # write code here
        pass`,
          cpp: `class Codec {
public:
    string serialize(TreeNode* root) {
        // write code here
    }
    TreeNode* deserialize(string data) {
        // write code here
    }
};`,
          java: `class Codec {
  public String serialize(TreeNode root) {
    // write code here
    return "";
  }
  public TreeNode deserialize(String data) {
    // write code here
    return null;
  }
}`
        },
        language: 'any',
        sample_input: `tree`,
        sample_output: `serialized string`,
        difficulty: 'hard',
        tags: ['tree', 'design']
      },
      {
        title: 'Alien Dictionary (topological sort)',
        description: 'Given a sorted list of words in alien language, derive order of characters (if possible).',
        starters: {
          javascript: `function alienOrder(words) {
  // write code here
}`,
          python: `def alien_order(words):
    # write code here
    pass`,
          cpp: `string alienOrder(vector<string>& words) {
    // write code here
}`,
          java: `public class Main {
  static String alienOrder(String[] words) {
    // write code here
    return "";
  }
}`
        },
        language: 'any',
        sample_input: `["wrt","wrf","er","ett","rftt"]`,
        sample_output: `"wertf"`,
        difficulty: 'hard',
        tags: ['graph', 'topological-sort']
      },
      {
        title: 'Minimum Window Subsequence (hard)',
        description: 'Find minimum window in S which has T as a subsequence (hard version).',
        starters: {
          javascript: `function minWindowSubsequence(S, T) {
  // write code here
}`,
          python: `def min_window_subsequence(S, T):
    # write code here
    pass`,
          cpp: `string minWindowSubsequence(string S, string T) {
    // write code here
}`,
          java: `public class Main {
  static String minWindowSubsequence(String S, String T) {
    // write code here
    return "";
  }
}`
        },
        language: 'any',
        sample_input: `S = "abcdebdde", T = "bde"`,
        sample_output: `"bcde"`,
        difficulty: 'hard',
        tags: ['dp', 'two-pointers']
      },
      {
        title: 'Palindrome Pairs',
        description: 'Given a list of unique words, find all pairs of distinct indices (i, j) such that concatenation is a palindrome.',
        starters: {
          javascript: `function palindromePairs(words) {
  // write code here
}`,
          python: `def palindrome_pairs(words):
    # write code here
    pass`,
          cpp: `vector<vector<int>> palindromePairs(vector<string>& words) {
    // write code here
}`,
          java: `public class Main {
  static List<List<Integer>> palindromePairs(String[] words) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `["abcd","dcba","lls","s","sssll"]`,
        sample_output: `[[0,1],[1,0],[3,2],[2,4]]`,
        difficulty: 'hard',
        tags: ['trie', 'string']
      },
      {
        title: 'Word Search II',
        description: 'Given a 2D board and a list of words, find all words that exist in the board (use trie + backtracking).',
        starters: {
          javascript: `function findWords(board, words) {
  // write code here
}`,
          python: `def find_words(board, words):
    # write code here
    pass`,
          cpp: `vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
    // write code here
}`,
          java: `public class Main {
  static List<String> findWords(char[][] board, String[] words) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `board and words`,
        sample_output: `list of found words`,
        difficulty: 'hard',
        tags: ['trie', 'backtracking']
      },
      {
        title: 'Count of Smaller Numbers After Self',
        description: 'For each element, count number of smaller elements to its right (use BST/fenwick/merge sort).',
        starters: {
          javascript: `function countSmaller(nums) {
  // write code here
}`,
          python: `def count_smaller(nums):
    # write code here
    pass`,
          cpp: `vector<int> countSmaller(vector<int>& nums) {
    // write code here
}`,
          java: `public class Main {
  static List<Integer> countSmaller(int[] nums) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `[5,2,6,1]`,
        sample_output: `[2,1,1,0]`,
        difficulty: 'hard',
        tags: ['divide-and-conquer', 'fenwick']
      },
      {
        title: 'Expression Add Operators',
        description: 'Given a string that contains only digits and a target value, return all possibilities to add binary operators (+, -, or *) between digits so they evaluate to target.',
        starters: {
          javascript: `function addOperators(num, target) {
  // write code here
}`,
          python: `def add_operators(num, target):
    # write code here
    pass`,
          cpp: `vector<string> addOperators(string num, int target) {
    // write code here
}`,
          java: `public class Main {
  static List<String> addOperators(String num, int target) {
    // write code here
    return new ArrayList<>();
  }
}`
        },
        language: 'any',
        sample_input: `num = "123", target = 6`,
        sample_output: `["1+2+3","1*2*3"]`,
        difficulty: 'hard',
        tags: ['backtracking', 'math']
      },
      {
        title: 'Max Points on a Line',
        description: 'Given n points in the plane, find the maximum number of points that lie on the same straight line.',
        starters: {
          javascript: `function maxPoints(points) {
  // write code here
}`,
          python: `def max_points(points):
    # write code here
    pass`,
          cpp: `int maxPoints(vector<vector<int>>& points) {
    // write code here
}`,
          java: `public class Main {
  static int maxPoints(int[][] points) {
    // write code here
    return 0;
  }
}`
        },
        language: 'any',
        sample_input: `[[1,1],[2,2],[3,3]]`,
        sample_output: `3`,
        difficulty: 'hard',
        tags: ['geometry', 'hashmap']
      }

      // Total: 30 easy + 30 medium + 20 hard = 80 questions
    ];

    // Clear existing and insert
    await ProgrammingQuestion.deleteMany({});
    await ProgrammingQuestion.insertMany(data);
    console.log('✅ All questions seeded successfully! (80 items)');
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  } catch (err) {
    console.error('❌ Seed Error:', err);
    process.exit(1);
  }
}

seed();
