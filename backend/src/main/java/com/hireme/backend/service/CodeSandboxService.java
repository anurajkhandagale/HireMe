package com.hireme.backend.service;

import org.springframework.stereotype.Service;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.*;
import java.nio.file.*;
import java.util.*;

@Service
public class CodeSandboxService {

    private static class TestCase {
        public List<Object> args;
        public Object expected;
        public boolean hidden;

        public TestCase(List<Object> args, Object expected, boolean hidden) {
            this.args = args;
            this.expected = expected;
            this.hidden = hidden;
        }
    }

    private static class QuestionConfig {
        public String functionName;
        public List<TestCase> testCases;

        public QuestionConfig(String functionName, List<TestCase> testCases) {
            this.functionName = functionName;
            this.testCases = testCases;
        }
    }

    private static final Map<String, QuestionConfig> questionRegistry = new HashMap<>();

    static {
        // Arrays & Hashing
        questionRegistry.put("twoSum", new QuestionConfig("twoSum", List.of(
            new TestCase(List.of(List.of(2, 7, 11, 15), 9), List.of(0, 1), false),
            new TestCase(List.of(List.of(3, 2, 4), 6), List.of(1, 2), false),
            new TestCase(List.of(List.of(3, 3), 6), List.of(0, 1), false),
            new TestCase(List.of(List.of(-1, -2, -3, -4, -5), -8), List.of(2, 4), true),
            new TestCase(List.of(List.of(1, 5, 8, 3), 100), null, true)
        )));

        questionRegistry.put("groupAnagrams", new QuestionConfig("groupAnagrams", List.of(
            new TestCase(List.of(List.of("eat", "tea", "tan", "ate", "nat", "bat")), List.of(List.of("bat"), List.of("nat", "tan"), List.of("ate", "eat", "tea")), false),
            new TestCase(List.of(List.of("")), List.of(List.of("")), false),
            new TestCase(List.of(List.of("a")), List.of(List.of("a")), false),
            new TestCase(List.of(List.of("ab", "ba", "abc", "cba", "bca")), List.of(List.of("ab", "ba"), List.of("abc", "bca", "cba")), true)
        )));

        questionRegistry.put("firstMissingPositive", new QuestionConfig("firstMissingPositive", List.of(
            new TestCase(List.of(List.of(1, 2, 0)), 3, false),
            new TestCase(List.of(List.of(3, 4, -1, 1)), 2, false),
            new TestCase(List.of(List.of(7, 8, 9, 11, 12)), 1, false),
            new TestCase(List.of(List.of(1)), 2, true),
            new TestCase(List.of(List.of(2, 1)), 3, true)
        )));

        // Two Pointers
        questionRegistry.put("validPalindrome", new QuestionConfig("validPalindrome", List.of(
            new TestCase(List.of("A man, a plan, a canal: Panama"), true, false),
            new TestCase(List.of("race a car"), false, false),
            new TestCase(List.of(" "), true, false),
            new TestCase(List.of("0P"), false, true)
        )));

        questionRegistry.put("threeSum", new QuestionConfig("threeSum", List.of(
            new TestCase(List.of(List.of(-1, 0, 1, 2, -1, -4)), List.of(List.of(-1, -1, 2), List.of(-1, 0, 1)), false),
            new TestCase(List.of(List.of(0, 1, 1)), List.of(), false),
            new TestCase(List.of(List.of(0, 0, 0)), List.of(List.of(0, 0, 0)), false),
            new TestCase(List.of(List.of(-2, 0, 1, 1, 2)), List.of(List.of(-2, 0, 2), List.of(-2, 1, 1)), true)
        )));

        questionRegistry.put("trappingRainWater", new QuestionConfig("trap", List.of(
            new TestCase(List.of(List.of(0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1)), 6, false),
            new TestCase(List.of(List.of(4, 2, 0, 3, 2, 5)), 9, false),
            new TestCase(List.of(List.of(1, 1, 1)), 0, true)
        )));

        // Sliding Window
        questionRegistry.put("bestTimeToBuyStock", new QuestionConfig("maxProfit", List.of(
            new TestCase(List.of(List.of(7, 1, 5, 3, 6, 4)), 5, false),
            new TestCase(List.of(List.of(7, 6, 4, 3, 1)), 0, false),
            new TestCase(List.of(List.of(1, 2)), 1, true)
        )));

        questionRegistry.put("longestSubstring", new QuestionConfig("lengthOfLongestSubstring", List.of(
            new TestCase(List.of("abcabcbb"), 3, false),
            new TestCase(List.of("bbbbb"), 1, false),
            new TestCase(List.of("pwwkew"), 3, false),
            new TestCase(List.of(""), 0, true),
            new TestCase(List.of("dvdf"), 3, true)
        )));

        questionRegistry.put("minWindowSubstring", new QuestionConfig("minWindow", List.of(
            new TestCase(List.of("ADOBECODEBANC", "ABC"), "BANC", false),
            new TestCase(List.of("a", "a"), "a", false),
            new TestCase(List.of("a", "aa"), "", false),
            new TestCase(List.of("ab", "b"), "b", true)
        )));

        // Stacks & Queues
        questionRegistry.put("validParentheses", new QuestionConfig("isValid", List.of(
            new TestCase(List.of("()"), true, false),
            new TestCase(List.of("()[]{}"), true, false),
            new TestCase(List.of("(]"), false, false),
            new TestCase(List.of("([])"), true, true),
            new TestCase(List.of("("), false, true)
        )));

        questionRegistry.put("evalRPN", new QuestionConfig("evalRPN", List.of(
            new TestCase(List.of(List.of("2", "1", "+", "3", "*")), 9, false),
            new TestCase(List.of(List.of("4", "13", "5", "/", "+")), 6, false),
            new TestCase(List.of(List.of("10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+")), 22, true)
        )));

        questionRegistry.put("largestRectangle", new QuestionConfig("largestRectangleArea", List.of(
            new TestCase(List.of(List.of(2, 1, 5, 6, 2, 3)), 10, false),
            new TestCase(List.of(List.of(2, 4)), 4, false),
            new TestCase(List.of(List.of(1, 1, 1, 1)), 4, true)
        )));

        // Binary Search
        questionRegistry.put("binarySearch", new QuestionConfig("search", List.of(
            new TestCase(List.of(List.of(-1, 0, 3, 5, 9, 12), 9), 4, false),
            new TestCase(List.of(List.of(-1, 0, 3, 5, 9, 12), 2), -1, false),
            new TestCase(List.of(List.of(5), 5), 0, true)
        )));

        questionRegistry.put("searchRotated", new QuestionConfig("search", List.of(
            new TestCase(List.of(List.of(4, 5, 6, 7, 0, 1, 2), 0), 4, false),
            new TestCase(List.of(List.of(4, 5, 6, 7, 0, 1, 2), 3), -1, false),
            new TestCase(List.of(List.of(1), 0), -1, false),
            new TestCase(List.of(List.of(3, 1), 1), 1, true)
        )));

        questionRegistry.put("findMedianSortedArrays", new QuestionConfig("findMedianSortedArrays", List.of(
            new TestCase(List.of(List.of(1, 3), List.of(2)), 2.0, false),
            new TestCase(List.of(List.of(1, 2), List.of(3, 4)), 2.5, false),
            new TestCase(List.of(List.of(), List.of(1)), 1.0, true)
        )));

        // Trees & Graphs
        questionRegistry.put("invertTree", new QuestionConfig("invertTree", List.of(
            new TestCase(List.of(Map.of("val", 4, "left", Map.of("val", 2), "right", Map.of("val", 7))), Map.of("val", 4, "left", Map.of("val", 7), "right", Map.of("val", 2)), false),
            new TestCase(List.of(Map.of("val", 2, "left", Map.of("val", 1), "right", Map.of("val", 3))), Map.of("val", 2, "left", Map.of("val", 3), "right", Map.of("val", 1)), false),
            new TestCase(List.of(), null, true)
        )));

        questionRegistry.put("isValidBST", new QuestionConfig("isValidBST", List.of(
            new TestCase(List.of(Map.of("val", 2, "left", Map.of("val", 1), "right", Map.of("val", 3))), true, false),
            new TestCase(List.of(Map.of("val", 5, "left", Map.of("val", 1), "right", Map.of("val", 4, "left", Map.of("val", 3), "right", Map.of("val", 6)))), false, false),
            new TestCase(List.of(), true, true)
        )));

        questionRegistry.put("shortestPathMatrix", new QuestionConfig("shortestPathBinaryMatrix", List.of(
            new TestCase(List.of(List.of(List.of(0, 1), List.of(1, 0))), 2, false),
            new TestCase(List.of(List.of(List.of(0, 0, 0), List.of(1, 1, 0), List.of(1, 1, 0))), 4, false),
            new TestCase(List.of(List.of(List.of(1, 0, 0), List.of(1, 1, 0), List.of(1, 1, 0))), -1, true)
        )));

        // Dynamic Programming
        questionRegistry.put("climbStairs", new QuestionConfig("climbStairs", List.of(
            new TestCase(List.of(2), 2, false),
            new TestCase(List.of(3), 3, false),
            new TestCase(List.of(5), 8, true),
            new TestCase(List.of(1), 1, true)
        )));

        questionRegistry.put("longestCommonSubsequence", new QuestionConfig("longestCommonSubsequence", List.of(
            new TestCase(List.of("abcde", "ace"), 3, false),
            new TestCase(List.of("abc", "abc"), 3, false),
            new TestCase(List.of("abc", "def"), 0, false),
            new TestCase(List.of("ezupkr", "ubmrapg"), 2, true)
        )));

        questionRegistry.put("minDistance", new QuestionConfig("minDistance", List.of(
            new TestCase(List.of("horse", "ros"), 3, false),
            new TestCase(List.of("intention", "execution"), 5, false),
            new TestCase(List.of("", "a"), 1, true)
        )));

        // Pathfinding
        questionRegistry.put("findShortestPath", new QuestionConfig("findShortestPath", List.of(
            new TestCase(List.of(Map.of("val", 1, "left", Map.of("val", 2), "right", Map.of("val", 3)), 2), 1, false),
            new TestCase(List.of(Map.of("val", 1, "left", Map.of("val", 2, "left", Map.of("val", 4)), "right", Map.of("val", 3)), 4), 2, false),
            new TestCase(List.of(Map.of("val", 1, "left", Map.of("val", 2), "right", Map.of("val", 3)), 5), -1, true)
        )));

        // Default "interview" mapping
        questionRegistry.put("interview", new QuestionConfig("findMedianSortedArrays", List.of(
            new TestCase(List.of(List.of(1, 3), List.of(2)), 2.0, false),
            new TestCase(List.of(List.of(1, 2), List.of(3, 4)), 2.5, false)
        )));
    }

    public Map<String, Object> executeCode(String sessionType, String codeContent) {
        Map<String, Object> result = new HashMap<>();
        
        QuestionConfig config = questionRegistry.get(sessionType);
        if (config == null) {
            config = questionRegistry.get("interview");
        }
        
        ObjectMapper mapper = new ObjectMapper();
        String testCasesJson = "[]";
        try {
            testCasesJson = mapper.writeValueAsString(config.testCases);
        } catch (Exception e) {
            // ignore
        }
        
        StringBuilder script = new StringBuilder();
        script.append(codeContent).append("\n");
        script.append("""
            function deepEqual(a, b) {
              if (a === b) return true;
              if (typeof a === 'number' && typeof b === 'number') {
                return Math.abs(a - b) < 1e-5;
              }
              if (a == null || b == null) return false;
              if (typeof a !== typeof b) return false;
              if (Array.isArray(a)) {
                if (!Array.isArray(b) || a.length !== b.length) return false;
                for (let i = 0; i < a.length; i++) {
                  if (!deepEqual(a[i], b[i])) return false;
                }
                return true;
              }
              if (typeof a === 'object') {
                const keysA = Object.keys(a);
                const keysB = Object.keys(b);
                if (keysA.length !== keysB.length) return false;
                for (let k of keysA) {
                  if (!deepEqual(a[k], b[k])) return false;
                }
                return true;
              }
              return false;
            }

            function normalize(val, functionName) {
              if (val == null) return val;
              if (functionName === "groupAnagrams") {
                if (Array.isArray(val)) {
                  return val.map(arr => Array.isArray(arr) ? [...arr].sort() : arr)
                            .sort((a, b) => {
                              const strA = Array.isArray(a) ? a.join(',') : String(a);
                              const strB = Array.isArray(b) ? b.join(',') : String(b);
                              return strA.localeCompare(strB);
                            });
                }
              }
              if (functionName === "threeSum") {
                if (Array.isArray(val)) {
                  return val.map(arr => Array.isArray(arr) ? [...arr].sort((x, y) => x - y) : arr)
                            .sort((a, b) => {
                              const strA = Array.isArray(a) ? a.join(',') : String(a);
                              const strB = Array.isArray(b) ? b.join(',') : String(b);
                              return strA.localeCompare(strB);
                            });
                }
              }
              return val;
            }

            const results = [];
            let consoleLogs = [];
            const originalLog = console.log;
            console.log = (...args) => {
              consoleLogs.push(args.map(x => typeof x === 'object' ? JSON.stringify(x) : x).join(' '));
            };

            const testCases = """);
        script.append(testCasesJson).append(";\n");
        script.append("const functionName = \"").append(config.functionName).append("\";\n");
        script.append("""
            let passedCount = 0;
            for (let i = 0; i < testCases.length; i++) {
              const tc = testCases[i];
              consoleLogs = [];
              let output = null;
              let status = "passed";
              let error = null;
              try {
                if (typeof globalThis[functionName] !== 'function') {
                  throw new Error(functionName + " is not defined as a function");
                }
                output = globalThis[functionName](...tc.args);
                
                const normOutput = normalize(output, functionName);
                const normExpected = normalize(tc.expected, functionName);
                
                if (!deepEqual(normOutput, normExpected)) {
                  status = "failed";
                } else {
                  passedCount++;
                }
              } catch (e) {
                status = "failed";
                error = e.stack || e.message;
              }
              results.push({
                index: i + 1,
                input: JSON.stringify(tc.args),
                expected: JSON.stringify(tc.expected),
                output: JSON.stringify(output),
                status: status,
                error: error,
                logs: consoleLogs.join('\\n'),
                hidden: tc.hidden || false
              });
            }

            console.log = originalLog;
            console.log("SANDBOX_RESULTS:" + JSON.stringify({
              passedCount: passedCount,
              totalCount: testCases.length,
              results: results
            }));
            """);

        try {
            // Write to a temporary file
            Path tempDir = Paths.get("E:\\HIREME\\backend\\tmp");
            Files.createDirectories(tempDir);
            Path tempFile = Files.createTempFile(tempDir, "sandbox_", ".js");
            Files.writeString(tempFile, script.toString());

            // Run process
            long startTime = System.currentTimeMillis();
            ProcessBuilder pb = new ProcessBuilder("node", tempFile.toString());
            pb.redirectErrorStream(true);
            Process process = pb.start();

            // Read output
            BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
            StringBuilder output = new StringBuilder();
            String line;
            String status = "error";
            String duration = "0ms";
            String errorMessage = "";

            while ((line = reader.readLine()) != null) {
                output.append(line).append("\n");
                if (line.startsWith("SANDBOX_RESULTS:")) {
                    String resultsJson = line.substring("SANDBOX_RESULTS:".length());
                    try {
                        Map<String, Object> parsedResults = mapper.readValue(resultsJson, Map.class);
                        result.put("passedCount", parsedResults.get("passedCount"));
                        result.put("totalCount", parsedResults.get("totalCount"));
                        result.put("results", parsedResults.get("results"));
                        
                        int passed = (int) parsedResults.get("passedCount");
                        int total = (int) parsedResults.get("totalCount");
                        if (passed == total) {
                            status = "success";
                        } else {
                            status = "fail";
                        }
                    } catch (Exception e) {
                        status = "error";
                        errorMessage = "JSON parsing error: " + e.getMessage();
                    }
                }
            }

            process.waitFor();
            Files.deleteIfExists(tempFile);

            long totalTime = System.currentTimeMillis() - startTime;
            result.put("status", status);
            result.put("stdout", output.toString());
            result.put("duration", status.equals("success") || status.equals("fail") ? totalTime + "ms" : "0ms");
            if (!errorMessage.isEmpty()) {
                result.put("error", errorMessage);
            } else if ("error".equals(status)) {
                result.put("error", output.toString());
            }
            
        } catch (Exception e) {
            result.put("status", "error");
            result.put("error", "Sandbox Execution Error: " + e.getMessage());
            result.put("stdout", "");
            result.put("duration", "0ms");
        }

        return result;
    }
}
