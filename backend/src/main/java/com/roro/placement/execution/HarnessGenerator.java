package com.roro.placement.execution;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.model.Problem;
import com.roro.placement.model.TestCase;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Component
public class HarnessGenerator {

    private final ObjectMapper objectMapper;

    public HarnessGenerator(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public String buildTestsJson(Problem problem, List<TestCase> testCases) {
        try {
            Map<String, Object> root = new LinkedHashMap<>();
            root.put("problemId", problem.getId());
            root.put("fnName", problem.getFnName() != null ? problem.getFnName() : "solution");
            root.put("isClassSimulation", problem.isClassSimulation());
            root.put("isLinkedList", problem.isLinkedList());
            root.put("isLinkedListMulti", problem.isLinkedListMulti());
            root.put("isTree", problem.isTree());
            root.put("returnTree", problem.isReturnTree());
            root.put("returnDirect", problem.isReturnDirect());
            root.put("isIntersectionList", problem.isIntersectionList());

            List<Map<String, Object>> cases = new ArrayList<>();
            for (TestCase tc : testCases) {
                Map<String, Object> m = new LinkedHashMap<>();
                m.put("caseOrder", tc.getCaseOrder());
                m.put("hidden", tc.isHidden());
                m.put("input", parseJson(tc.getInputJson()));
                m.put("expected", parseJson(tc.getExpectedJson()));
                m.put("operations", parseJson(tc.getOperationsJson()));
                m.put("args", parseJson(tc.getArgsJson()));
                m.put("extraMeta", parseJson(tc.getExtraMetaJson()));
                m.put("desc", tc.getDescription());
                cases.add(m);
            }
            root.put("cases", cases);
            return objectMapper.writeValueAsString(root);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to serialize test suite", e);
        }
    }

    private Object parseJson(String raw) {
        if (raw == null || raw.isBlank()) return null;
        try {
            return objectMapper.readValue(raw, Object.class);
        } catch (Exception e) {
            return null;
        }
    }

    public String generateJsHarness(String userCode, String testsJson) {
        String safeTestsB64 = Base64.getEncoder().encodeToString(testsJson.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return """
                const fs = require('fs');
                class ListNode { constructor(val=0, next=null){ this.val=val; this.next=next; } }
                class TreeNode { constructor(val=0, left=null, right=null){ this.val=val; this.left=left; this.right=right; } }
                class Node { constructor(val=0, next=null, random=null, left=null, right=null){ this.val=val; this.next=next; this.random=random; this.left=left; this.right=right; this.neighbors=[]; } }
                function arrayToList(arr){ if(!arr||!arr.length)return null; const d=new ListNode(0); let c=d; for(const v of arr){ c.next=new ListNode(v); c=c.next; } return d.next; }
                function listToArray(h){ const r=[]; let c=h, cnt=0; while(c && cnt<2000){ r.push(c.val); c=c.next; cnt++; } return r; }
                function createIntersectingLists(listA, listB, common){
                  const cn=(common||[]).map(v=>new ListNode(v));
                  for(let i=0;i<cn.length-1;i++) cn[i].next=cn[i+1];
                  const ch=cn.length?cn[0]:null;
                  const na=(listA||[]).map(v=>new ListNode(v));
                  for(let i=0;i<na.length-1;i++) na[i].next=na[i+1];
                  if(na.length) na[na.length-1].next=ch;
                  const nb=(listB||[]).map(v=>new ListNode(v));
                  for(let i=0;i<nb.length-1;i++) nb[i].next=nb[i+1];
                  if(nb.length) nb[nb.length-1].next=ch;
                  return [na.length?na[0]:ch, nb.length?nb[0]:ch];
                }
                function arrayToTree(arr){
                  if(!arr||!arr.length||arr[0]===null) return null;
                  const root=new TreeNode(arr[0]); const q=[root]; let i=1;
                  while(q.length && i<arr.length){
                    const n=q.shift();
                    if(i<arr.length && arr[i]!==null && arr[i]!==undefined){ n.left=new TreeNode(arr[i]); q.push(n.left); } i++;
                    if(i<arr.length && arr[i]!==null && arr[i]!==undefined){ n.right=new TreeNode(arr[i]); q.push(n.right); } i++;
                  }
                  return root;
                }
                function treeToArray(root){
                  if(!root) return [];
                  const res=[], q=[root];
                  while(q.length){
                    const n=q.shift();
                    if(n){ res.push(n.val); q.push(n.left); q.push(n.right); }
                    else res.push(null);
                  }
                  while(res.length && res[res.length-1]===null) res.pop();
                  return res;
                }
                function deepEqual(a,b){
                  if(a===b) return true;
                  if(a===null||b===null||a===undefined||b===undefined) return a===b;
                  if(typeof a==='number' && typeof b==='number') return Math.abs(a-b)<1e-5;
                  if((typeof a==='number' && typeof b==='string')||(typeof a==='string' && typeof b==='number')) return String(a).trim()===String(b).trim();
                  if(typeof a==='boolean' && typeof b==='string') return String(a)===b.toLowerCase();
                  if(typeof a==='string' && typeof b==='boolean') return a.toLowerCase()===String(b);
                  if(Array.isArray(a) && Array.isArray(b)){
                    if(a.length!==b.length) return false;
                    let match=true;
                    for(let i=0;i<a.length;i++) if(!deepEqual(a[i],b[i])){ match=false; break; }
                    if(match) return true;
                    try{
                      const sk=x=>Array.isArray(x)?JSON.stringify([...x].sort()):JSON.stringify(x);
                      const sa=a.map(sk).sort(), sb=b.map(sk).sort();
                      return sa.every((v,i)=>v===sb[i]);
                    }catch(e){ return false; }
                  }
                  if(typeof a==='object' && typeof b==='object'){
                    const ka=Object.keys(a), kb=Object.keys(b);
                    if(ka.length!==kb.length) return false;
                    return ka.every(k=>kb.includes(k) && deepEqual(a[k],b[k]));
                  }
                  return false;
                }
                function fmt(v){ if(v===undefined)return 'undefined'; if(v===null)return 'null'; if(typeof v==='string')return '"'+v+'"'; try{return JSON.stringify(v);}catch(e){return String(v);} }

                const suite = JSON.parse(Buffer.from('__TESTS_B64__', 'base64').toString('utf8'));
                const __userModule = (function(){
                  const __logs = [];
                  const console = {
                    log: (...a) => __logs.push(a.map(fmt).join(' ')),
                    info: (...a) => __logs.push('[INFO] ' + a.map(fmt).join(' ')),
                    warn: (...a) => __logs.push('[WARN] ' + a.map(fmt).join(' ')),
                    error: (...a) => __logs.push('[ERR] ' + a.map(fmt).join(' '))
                  };
                __USER_CODE__

                  const target = (typeof __FN_NAME__ !== 'undefined') ? __FN_NAME__ : null;
                  return { target, __logs };
                })();

                const out = [];
                for (let idx = 0; idx < suite.cases.length; idx++) {
                  const tc = suite.cases[idx];
                  const t0 = performance.now();
                  const logStart = __userModule.__logs.length;
                  try {
                    const fn = __userModule.target;
                    if (!fn) throw new Error('Symbol "' + suite.fnName + '" is not defined');
                    let actual;
                    let inputStr = '';
                    const meta = tc.extraMeta || {};
                    if (meta.specialType === 'lca') {
                      const arr = suite.problemId === 'tree_16'
                        ? [6,2,8,0,4,7,9,null,null,3,5]
                        : [3,5,1,6,2,0,8,null,null,7,4];
                      const root = arrayToTree(arr);
                      const res = fn(root, root.left, root.right);
                      actual = res ? res.val : null;
                      inputStr = tc.desc || 'LCA Tree';
                    } else if (meta.specialType === 'mergeKLists') {
                      const src = tc.expected && tc.expected.length === 0 ? [] : [[1,4,5],[1,3,4],[2,6]];
                      const lists = src.map(arrayToList);
                      actual = listToArray(fn(lists));
                      inputStr = JSON.stringify(src);
                    } else if (meta.specialType === 'topoSort') {
                      const V = tc.caseOrder === 1 ? 6 : 4;
                      const adj = tc.caseOrder === 1 ? [[],[],[3],[1],[0,1],[0,2]] : [[],[0],[0],[0]];
                      const res = fn(V, adj);
                      let ok = Array.isArray(res) && res.length === V;
                      if (ok) {
                        const pos = {}; res.forEach((n,i)=>pos[n]=i);
                        for(let u=0;u<V;u++) for(const v of adj[u]) if(pos[u]>pos[v]) ok=false;
                      }
                      actual = ok;
                      inputStr = 'V=' + V;
                    } else if (meta.specialType === 'solveSudoku') {
                      const board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]];
                      fn(board);
                      let ok = true;
                      for(let r=0;r<9;r++) for(let c=0;c<9;c++) if(board[r][c]==='.'||board[r][c]<'1'||board[r][c]>'9') ok=false;
                      actual = ok;
                      inputStr = '9x9 Sudoku';
                    } else if (suite.isClassSimulation) {
                      let inst = null;
                      actual = [];
                      for (let i=0;i<tc.operations.length;i++) {
                        const op = tc.operations[i];
                        const args = tc.args[i] || [];
                        if (op === suite.fnName) { inst = new fn(...args); actual.push(null); }
                        else {
                          if (!inst || typeof inst[op] !== 'function') throw new Error('Method ' + op + ' not found');
                          const r = inst[op](...args);
                          actual.push(r !== undefined ? r : null);
                        }
                      }
                      inputStr = 'Operations: [' + tc.operations.join(', ') + ']';
                    } else {
                      let preparedArgs;
                      if (suite.isIntersectionList) {
                        preparedArgs = createIntersectingLists(meta.listA, meta.listB, meta.common);
                        inputStr = 'listA=' + JSON.stringify(meta.listA) + ', listB=' + JSON.stringify(meta.listB);
                      } else {
                        preparedArgs = (tc.input || []).map(arg => {
                          if (suite.isLinkedListMulti && Array.isArray(arg) && Array.isArray(arg[0])) return arg.map(arrayToList);
                          if ((suite.isLinkedList || suite.isLinkedListMulti) && Array.isArray(arg)) {
                            if (meta.cyclePos !== null && meta.cyclePos !== undefined && meta.cyclePos !== -1) {
                              if (!arg.length) return null;
                              const nodes = arg.map(v=>new ListNode(v));
                              for(let i=0;i<nodes.length-1;i++) nodes[i].next=nodes[i+1];
                              if(meta.cyclePos>=0 && meta.cyclePos<nodes.length) nodes[nodes.length-1].next=nodes[meta.cyclePos];
                              return nodes[0];
                            }
                            return arrayToList(arg);
                          }
                          if (suite.isTree && Array.isArray(arg)) return arrayToTree(arg);
                          return structuredClone(arg);
                        });
                        inputStr = (tc.input || []).map(fmt).join(', ');
                      }
                      let raw = fn(...preparedArgs);
                      actual = raw;
                      if (meta.isBSTCheck) {
                        const vals = [];
                        (function inO(n){ if(!n)return; inO(n.left); vals.push(n.val); inO(n.right); })(raw);
                        function chk(n){ if(!n)return 0; const l=chk(n.left),r=chk(n.right); if(l===-1||r===-1||Math.abs(l-r)>1)return -1; return Math.max(l,r)+1; }
                        actual = deepEqual(vals, tc.input[0]) && chk(raw) !== -1;
                      } else if (suite.isIntersectionList) {
                        actual = (raw instanceof ListNode) ? raw.val : raw;
                      } else if ((suite.isLinkedList || suite.isLinkedListMulti) && !suite.returnDirect) {
                        if (raw instanceof ListNode) actual = listToArray(raw);
                        else if (raw === null && Array.isArray(tc.expected) && tc.expected.length === 0) actual = [];
                      } else if (suite.returnTree || (suite.isTree && raw instanceof TreeNode)) {
                        if (raw instanceof TreeNode) actual = treeToArray(raw);
                      }
                      if ((actual === undefined || typeof actual === 'number') && preparedArgs.length > 0 && Array.isArray(preparedArgs[0])) {
                        if (typeof actual === 'number' && Array.isArray(tc.expected) && tc.expected.length === actual) {
                          actual = preparedArgs[0].slice(0, actual);
                        } else if (deepEqual(preparedArgs[0], tc.expected)) {
                          actual = preparedArgs[0];
                        }
                      }
                    }
                    const dt = +(performance.now() - t0).toFixed(2);
                    const passed = deepEqual(actual, tc.expected);
                    out.push({
                      caseNum: idx + 1,
                      hidden: !!tc.hidden,
                      passed,
                      runtimeMs: dt,
                      input: inputStr,
                      expected: fmt(tc.expected),
                      actual: fmt(actual),
                      logs: __userModule.__logs.slice(logStart),
                      error: null
                    });
                  } catch (err) {
                    const dt = +(performance.now() - t0).toFixed(2);
                    out.push({
                      caseNum: idx + 1,
                      hidden: !!tc.hidden,
                      passed: false,
                      runtimeMs: dt,
                      input: (tc.input || []).map(fmt).join(', '),
                      expected: fmt(tc.expected),
                      actual: 'Error: ' + err.message,
                      logs: __userModule.__logs.slice(logStart),
                      error: err.message
                    });
                  }
                }
                process.stdout.write('\\n__RORO_JSON__' + JSON.stringify(out) + '\\n');
                """
                .replace("__TESTS_B64__", safeTestsB64)
                .replace("__USER_CODE__", userCode)
                .replace("__FN_NAME__", sanitizeIdentifier(testsJson));
    }

    public String generatePythonHarness(String userCode, String testsJson) {
        String safeTestsB64 = Base64.getEncoder().encodeToString(testsJson.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return """
                import base64, copy, io, json, math, time, contextlib
                from collections import deque, defaultdict, Counter
                import heapq

                class ListNode:
                    def __init__(self, val=0, next=None):
                        self.val = val
                        self.next = next

                class TreeNode:
                    def __init__(self, val=0, left=None, right=None):
                        self.val = val
                        self.left = left
                        self.right = right

                class Node:
                    def __init__(self, val=0, next=None, random=None, left=None, right=None):
                        self.val = val
                        self.next = next
                        self.random = random
                        self.left = left
                        self.right = right
                        self.neighbors = []

                def array_to_list(arr):
                    if not arr: return None
                    d = ListNode(0)
                    c = d
                    for v in arr:
                        c.next = ListNode(v)
                        c = c.next
                    return d.next

                def list_to_array(head):
                    res, c, cnt = [], head, 0
                    while c is not None and cnt < 2000:
                        res.append(c.val)
                        c = c.next
                        cnt += 1
                    return res

                def array_to_tree(arr):
                    if not arr or arr[0] is None: return None
                    root = TreeNode(arr[0])
                    q = deque([root])
                    i = 1
                    while q and i < len(arr):
                        n = q.popleft()
                        if i < len(arr) and arr[i] is not None:
                            n.left = TreeNode(arr[i])
                            q.append(n.left)
                        i += 1
                        if i < len(arr) and arr[i] is not None:
                            n.right = TreeNode(arr[i])
                            q.append(n.right)
                        i += 1
                    return root

                def tree_to_array(root):
                    if not root: return []
                    res, q = [], deque([root])
                    while q:
                        n = q.popleft()
                        if n:
                            res.append(n.val)
                            q.append(n.left)
                            q.append(n.right)
                        else:
                            res.append(None)
                    while res and res[-1] is None:
                        res.pop()
                    return res

                def deep_equal(a, b):
                    if type(a) is bool or type(b) is bool:
                        return a == b and type(a) is type(b)
                    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
                        return abs(a - b) < 1e-5
                    if isinstance(a, list) and isinstance(b, list):
                        if len(a) != len(b): return False
                        if all(deep_equal(x, y) for x, y in zip(a, b)): return True
                        try:
                            sa = sorted(json.dumps(sorted(x) if isinstance(x, list) else x, sort_keys=True) for x in a)
                            sb = sorted(json.dumps(sorted(x) if isinstance(x, list) else x, sort_keys=True) for x in b)
                            return sa == sb
                        except Exception:
                            return False
                    return a == b

                # --- USER CODE ---
                __USER_CODE__
                # --- END USER CODE ---

                suite = json.loads(base64.b64decode('__TESTS_B64__').decode('utf-8'))
                fn_name = suite.get('fnName', 'solution')
                target = globals().get(fn_name)
                if target is None and 'Solution' in globals():
                    sol_inst = globals()['Solution']()
                    target = getattr(sol_inst, fn_name, None)

                results = []
                for idx, tc in enumerate(suite.get('cases', [])):
                    t0 = time.perf_counter()
                    buf = io.StringIO()
                    try:
                        if target is None:
                            raise RuntimeError(f"Function or class '{fn_name}' is not defined")
                        meta = tc.get('extraMeta') or {}
                        with contextlib.redirect_stdout(buf):
                            if suite.get('isClassSimulation'):
                                inst = None
                                actual = []
                                ops = tc.get('operations') or []
                                args_list = tc.get('args') or []
                                for op, op_args in zip(ops, args_list):
                                    if op == fn_name:
                                        inst = target(*op_args)
                                        actual.append(None)
                                    else:
                                        m = getattr(inst, op)
                                        res = m(*op_args)
                                        actual.append(res)
                                input_str = f"Operations: {ops}"
                            else:
                                raw_inputs = tc.get('input') or []
                                prepared = []
                                for arg in raw_inputs:
                                    if suite.get('isLinkedList') or suite.get('isLinkedListMulti'):
                                        if isinstance(arg, list) and arg and isinstance(arg[0], list):
                                            prepared.append([array_to_list(x) for x in arg])
                                        elif isinstance(arg, list):
                                            prepared.append(array_to_list(arg))
                                        else:
                                            prepared.append(arg)
                                    elif suite.get('isTree') and isinstance(arg, list):
                                        prepared.append(array_to_tree(arg))
                                    else:
                                        prepared.append(copy.deepcopy(arg))
                                actual = target(*prepared)
                                if (suite.get('isLinkedList') or suite.get('isLinkedListMulti')) and not suite.get('returnDirect'):
                                    if isinstance(actual, ListNode):
                                        actual = list_to_array(actual)
                                    elif actual is None and isinstance(tc.get('expected'), list) and len(tc.get('expected')) == 0:
                                        actual = []
                                elif suite.get('returnTree') or (suite.get('isTree') and isinstance(actual, TreeNode)):
                                    if isinstance(actual, TreeNode):
                                        actual = tree_to_array(actual)
                                if actual is None and prepared and isinstance(prepared[0], list):
                                    if deep_equal(prepared[0], tc.get('expected')):
                                        actual = prepared[0]
                                input_str = ", ".join(json.dumps(x) for x in raw_inputs)
                        dt = round((time.perf_counter() - t0) * 1000.0, 2)
                        passed = deep_equal(actual, tc.get('expected'))
                        logs = [line for line in buf.getvalue().splitlines() if line.strip()]
                        results.append({
                            "caseNum": idx + 1,
                            "hidden": bool(tc.get('hidden')),
                            "passed": passed,
                            "runtimeMs": dt,
                            "input": input_str,
                            "expected": json.dumps(tc.get('expected')),
                            "actual": json.dumps(actual),
                            "logs": logs,
                            "error": None
                        })
                    except Exception as ex:
                        dt = round((time.perf_counter() - t0) * 1000.0, 2)
                        logs = [line for line in buf.getvalue().splitlines() if line.strip()]
                        results.append({
                            "caseNum": idx + 1,
                            "hidden": bool(tc.get('hidden')),
                            "passed": False,
                            "runtimeMs": dt,
                            "input": json.dumps(tc.get('input')),
                            "expected": json.dumps(tc.get('expected')),
                            "actual": f"Error: {ex}",
                            "logs": logs,
                            "error": str(ex)
                        })

                print("\\n__RORO_JSON__" + json.dumps(results))
                """
                .replace("__TESTS_B64__", safeTestsB64)
                .replace("__USER_CODE__", userCode);
    }

    public String generateJavaHarness(Problem problem, String userCode, List<TestCase> cases) {
        // Strip package statements, hoist any user import statements, and normalize public class Solution -> class Solution
        StringBuilder userImports = new StringBuilder();
        Matcher impMatcher = Pattern.compile("(?m)^\\s*import\\s+[^;]+;").matcher(userCode);
        while (impMatcher.find()) {
            userImports.append(impMatcher.group().trim()).append("\n");
        }
        String sanitizedUser = userCode
                .replaceAll("(?m)^\\s*package\\s+[^;]+;", "")
                .replaceAll("(?m)^\\s*import\\s+[^;]+;", "")
                .replaceAll("\\bpublic\\s+class\\s+", "class ");

        StringBuilder casesRunner = new StringBuilder();
        String fnName = problem.getFnName() != null ? problem.getFnName() : "solution";

        for (int i = 0; i < cases.size(); i++) {
            TestCase tc = cases.get(i);
            String expectedJson = tc.getExpectedJson() != null ? tc.getExpectedJson() : "null";
            String inputJson = tc.getInputJson() != null ? tc.getInputJson() : "[]";
            casesRunner.append(String.format("""
                    {
                        long t0 = System.nanoTime();
                        ByteArrayOutputStream baos = new ByteArrayOutputStream();
                        PrintStream oldOut = System.out;
                        System.setOut(new PrintStream(baos));
                        boolean passed = false;
                        String actualStr = "null";
                        String errMsg = null;
                        String inputStr = %s;
                        String expectedStr = %s;
                        try {
                            Solution sol = new Solution();
                            Object rawRes = invokeMethod(sol, %s, %s, %s, %s, %s);
                            Object normalized = normalizeResult(rawRes, %s, %s, %s);
                            actualStr = toJson(normalized);
                            Object expectedObj = parseSimpleJson(expectedStr);
                            passed = deepEq(normalized, expectedObj);
                        } catch (Throwable ex) {
                            Throwable cause = ex.getCause() != null ? ex.getCause() : ex;
                            errMsg = cause.getMessage() != null ? cause.getMessage() : cause.getClass().getSimpleName();
                            actualStr = "Error: " + errMsg;
                        } finally {
                            System.setOut(oldOut);
                        }
                        double dt = Math.round(((System.nanoTime() - t0) / 1_000_000.0) * 100.0) / 100.0;
                        results.add(buildCaseResult(%d, %s, passed, dt, inputStr, expectedStr, actualStr, baos.toString(), errMsg));
                    }
                    """,
                    javaLiteral(inputJson),
                    javaLiteral(expectedJson),
                    javaLiteral(fnName),
                    javaLiteral(inputJson),
                    problem.isLinkedList(),
                    problem.isTree(),
                    problem.isLinkedListMulti(),
                    problem.isLinkedList(),
                    problem.isTree(),
                    problem.isReturnDirect(),
                    i + 1,
                    tc.isHidden()
            ));
        }

        return """
                import java.io.*;
                import java.lang.reflect.*;
                import java.util.*;
                __USER_IMPORTS__

                class ListNode {
                    int val;
                    ListNode next;
                    ListNode() {}
                    ListNode(int val) { this.val = val; }
                    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
                }

                class TreeNode {
                    int val;
                    TreeNode left, right;
                    TreeNode() {}
                    TreeNode(int val) { this.val = val; }
                    TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
                }

                __SAN_USER__

                public class Main {
                    public static void main(String[] args) {
                        List<String> results = new ArrayList<>();
                __CASES_RUNNER__
                        System.out.println("\\n__RORO_JSON__[" + String.join(",", results) + "]");
                    }

                    static Object invokeMethod(Object target, String fnName, String inputJson,
                                               boolean isLL, boolean isTree, boolean isLLMulti) throws Exception {
                        Object parsed = parseSimpleJson(inputJson);
                        List<?> rawArgs = (parsed instanceof List<?> l) ? l : List.of();
                        Method candidate = null;
                        for (Method m : target.getClass().getDeclaredMethods()) {
                            if (m.getName().equals(fnName) && m.getParameterCount() == rawArgs.size()) {
                                candidate = m;
                                break;
                            }
                        }
                        if (candidate == null) {
                            for (Method m : target.getClass().getDeclaredMethods()) {
                                if (m.getParameterCount() == rawArgs.size() && Modifier.isPublic(m.getModifiers())) {
                                    candidate = m;
                                    break;
                                }
                            }
                        }
                        if (candidate == null) throw new NoSuchMethodException("Method " + fnName + " not found on Solution");
                        candidate.setAccessible(true);
                        Class<?>[] paramTypes = candidate.getParameterTypes();
                        Object[] converted = new Object[paramTypes.length];
                        for (int i = 0; i < paramTypes.length; i++) {
                            converted[i] = convertArg(rawArgs.get(i), paramTypes[i], isLL, isTree);
                        }
                        Object res = candidate.invoke(target, converted);
                        if (candidate.getReturnType() == void.class && converted.length > 0) {
                            return converted[0];
                        }
                        return res;
                    }

                    static Object convertArg(Object val, Class<?> type, boolean isLL, boolean isTree) {
                        if (val == null) return null;
                        if (type == int.class || type == Integer.class) return ((Number) val).intValue();
                        if (type == long.class || type == Long.class) return ((Number) val).longValue();
                        if (type == double.class || type == Double.class) return ((Number) val).doubleValue();
                        if (type == boolean.class || type == Boolean.class) return Boolean.valueOf(val.toString());
                        if (type == String.class) return val.toString();
                        if (type == int[].class && val instanceof List<?> l) {
                            int[] a = new int[l.size()];
                            for (int i = 0; i < l.size(); i++) a[i] = ((Number) l.get(i)).intValue();
                            return a;
                        }
                        if (type == int[][].class && val instanceof List<?> l) {
                            int[][] a = new int[l.size()][];
                            for (int i = 0; i < l.size(); i++) {
                                List<?> row = (List<?>) l.get(i);
                                a[i] = new int[row.size()];
                                for (int j = 0; j < row.size(); j++) a[i][j] = ((Number) row.get(j)).intValue();
                            }
                            return a;
                        }
                        if (type == String[].class && val instanceof List<?> l) {
                            String[] a = new String[l.size()];
                            for (int i = 0; i < l.size(); i++) a[i] = String.valueOf(l.get(i));
                            return a;
                        }
                        if (type == char[].class && val instanceof List<?> l) {
                            char[] a = new char[l.size()];
                            for (int i = 0; i < l.size(); i++) a[i] = String.valueOf(l.get(i)).charAt(0);
                            return a;
                        }
                        if (type == List.class && val instanceof List<?> l) {
                            return l;
                        }
                        if (type == ListNode.class && val instanceof List<?> l) {
                            ListNode d = new ListNode(0), c = d;
                            for (Object o : l) { c.next = new ListNode(((Number) o).intValue()); c = c.next; }
                            return d.next;
                        }
                        if (type == TreeNode.class && val instanceof List<?> l) {
                            if (l.isEmpty() || l.get(0) == null) return null;
                            TreeNode root = new TreeNode(((Number) l.get(0)).intValue());
                            Queue<TreeNode> q = new ArrayDeque<>();
                            q.add(root);
                            int i = 1;
                            while (!q.isEmpty() && i < l.size()) {
                                TreeNode n = q.poll();
                                if (i < l.size() && l.get(i) != null) { n.left = new TreeNode(((Number) l.get(i)).intValue()); q.add(n.left); }
                                i++;
                                if (i < l.size() && l.get(i) != null) { n.right = new TreeNode(((Number) l.get(i)).intValue()); q.add(n.right); }
                                i++;
                            }
                            return root;
                        }
                        return val;
                    }

                    static Object normalizeResult(Object raw, boolean isLL, boolean isTree, boolean returnDirect) {
                        if (raw == null) return isLL && !returnDirect ? List.of() : null;
                        if (raw instanceof int[] a) {
                            List<Integer> l = new ArrayList<>();
                            for (int x : a) l.add(x);
                            return l;
                        }
                        if (raw instanceof int[][] a) {
                            List<List<Integer>> l = new ArrayList<>();
                            for (int[] row : a) {
                                List<Integer> r = new ArrayList<>();
                                for (int x : row) r.add(x);
                                l.add(r);
                            }
                            return l;
                        }
                        if (raw instanceof ListNode head && !returnDirect) {
                            List<Integer> l = new ArrayList<>();
                            int guard = 0;
                            while (head != null && guard++ < 2000) { l.add(head.val); head = head.next; }
                            return l;
                        }
                        if (raw instanceof TreeNode root) {
                            List<Integer> l = new ArrayList<>();
                            Queue<TreeNode> q = new LinkedList<>();
                            q.add(root);
                            while (!q.isEmpty()) {
                                TreeNode n = q.poll();
                                if (n != null) { l.add(n.val); q.add(n.left); q.add(n.right); }
                                else l.add(null);
                            }
                            while (!l.isEmpty() && l.get(l.size() - 1) == null) l.remove(l.size() - 1);
                            return l;
                        }
                        return raw;
                    }

                    static boolean deepEq(Object a, Object b) {
                        if (Objects.equals(a, b)) return true;
                        if (a instanceof Number na && b instanceof Number nb) {
                            return Math.abs(na.doubleValue() - nb.doubleValue()) < 1e-5;
                        }
                        if (a instanceof List<?> la && b instanceof List<?> lb) {
                            if (la.size() != lb.size()) return false;
                            for (int i = 0; i < la.size(); i++) {
                                if (!deepEq(la.get(i), lb.get(i))) return false;
                            }
                            return true;
                        }
                        return String.valueOf(a).equals(String.valueOf(b));
                    }

                    static String buildCaseResult(int num, boolean hidden, boolean passed, double dt,
                                                  String input, String expected, String actual, String stdout, String err) {
                        List<String> logs = new ArrayList<>();
                        if (stdout != null && !stdout.isBlank()) {
                            for (String line : stdout.split("\\\\R")) {
                                if (!line.isBlank()) logs.add(toJson(line));
                            }
                        }
                        return "{" +
                                "\\"caseNum\\":" + num +
                                ",\\"hidden\\":" + hidden +
                                ",\\"passed\\":" + passed +
                                ",\\"runtimeMs\\":" + dt +
                                ",\\"input\\":" + toJson(input) +
                                ",\\"expected\\":" + toJson(expected) +
                                ",\\"actual\\":" + toJson(actual) +
                                ",\\"logs\\":[" + String.join(",", logs) + "]" +
                                ",\\"error\\":" + (err == null ? "null" : toJson(err)) +
                                "}";
                    }

                    static String toJson(Object obj) {
                        if (obj == null) return "null";
                        if (obj instanceof Boolean || obj instanceof Number) return obj.toString();
                        if (obj instanceof List<?> l) {
                            List<String> items = new ArrayList<>();
                            for (Object o : l) items.add(toJson(o));
                            return "[" + String.join(",", items) + "]";
                        }
                        String s = obj.toString()
                                .replace("\\\\", "\\\\\\\\")
                                .replace("\\"", "\\\\\\"")
                                .replace("\\n", "\\\\n")
                                .replace("\\r", "\\\\r");
                        return "\\"" + s + "\\"";
                    }

                    static Object parseSimpleJson(String json) {
                        if (json == null) return null;
                        return new JsonParser(json.trim()).parse();
                    }

                    static class JsonParser {
                        final String s; int i = 0;
                        JsonParser(String s) { this.s = s; }
                        void skip() { while (i < s.length() && Character.isWhitespace(s.charAt(i))) i++; }
                        Object parse() {
                            skip();
                            if (i >= s.length()) return null;
                            char c = s.charAt(i);
                            if (c == '[') {
                                i++;
                                List<Object> list = new ArrayList<>();
                                skip();
                                if (i < s.length() && s.charAt(i) == ']') { i++; return list; }
                                while (i < s.length()) {
                                    list.add(parse());
                                    skip();
                                    if (i < s.length() && s.charAt(i) == ',') i++;
                                    else { if (i < s.length() && s.charAt(i) == ']') i++; break; }
                                }
                                return list;
                            }
                            if (c == '"') {
                                i++;
                                StringBuilder sb = new StringBuilder();
                                while (i < s.length()) {
                                    char ch = s.charAt(i++);
                                    if (ch == '\\\\' && i < s.length()) sb.append(s.charAt(i++));
                                    else if (ch == '"') break;
                                    else sb.append(ch);
                                }
                                return sb.toString();
                            }
                            if (s.startsWith("true", i)) { i += 4; return Boolean.TRUE; }
                            if (s.startsWith("false", i)) { i += 5; return Boolean.FALSE; }
                            if (s.startsWith("null", i)) { i += 4; return null; }
                            int start = i;
                            while (i < s.length() && (Character.isDigit(s.charAt(i)) || s.charAt(i) == '-' || s.charAt(i) == '.' || s.charAt(i) == 'e' || s.charAt(i) == 'E')) i++;
                            String num = s.substring(start, i);
                            if (num.contains(".")) return Double.parseDouble(num);
                            try { return Integer.parseInt(num); } catch (Exception e) { return Long.parseLong(num); }
                        }
                    }
                }
                """
                .replace("__USER_IMPORTS__", userImports.toString())
                .replace("__SAN_USER__", sanitizedUser)
                .replace("__CASES_RUNNER__", casesRunner.toString());
    }

    public String generateCppHarness(Problem problem, String userCode, List<TestCase> cases) {
        String fnName = problem.getFnName() != null ? problem.getFnName() : "solution";
        // For C++, compile & run user's function against the test cases using typed C++17 adapters
        String refCpp = "";
        try {
            if (problem.getSolutionsJson() != null) {
                JsonNode sols = objectMapper.readTree(problem.getSolutionsJson());
                refCpp = sols.path("cpp").asText("");
            }
        } catch (Exception ignored) {}

        StringBuilder sigHelper = new StringBuilder();
        sigHelper.append("""
                #include <bits/stdc++.h>
                using namespace std;

                struct ListNode {
                    int val; ListNode* next;
                    ListNode(int x=0, ListNode* n=nullptr): val(x), next(n) {}
                };
                struct TreeNode {
                    int val; TreeNode *left, *right;
                    TreeNode(int x=0, TreeNode* l=nullptr, TreeNode* r=nullptr): val(x), left(l), right(r) {}
                };

                """);
        sigHelper.append(userCode).append("\n\n");

        // Infer basic signature from reference or user code
        String sigSrc = !userCode.isBlank() ? userCode : refCpp;
        Pattern p = Pattern.compile("([A-Za-z0-9_<>\\*&:\\s]+)\\s+" + Pattern.quote(fnName) + "\\s*\\(([^)]*)\\)");
        Matcher m = p.matcher(sigSrc);
        String retType = "int";
        List<String> paramTypes = new ArrayList<>();
        if (m.find()) {
            retType = m.group(1).trim();
            String params = m.group(2).trim();
            if (!params.isEmpty()) {
                for (String part : params.split(",")) {
                    String trimmed = part.trim().replaceAll("\\s+[A-Za-z0-9_]+$", "");
                    paramTypes.add(trimmed);
                }
            }
        }

        sigHelper.append("""
                static string escJson(const string& s) {
                    string r = "\\"";
                    for (char c : s) {
                        if (c == '\\\\') r += "\\\\\\\\";
                        else if (c == '\\"') r += "\\\\\\"";
                        else if (c == '\\n') r += "\\\\n";
                        else r += c;
                    }
                    return r + "\\"";
                }
                template<typename T> string toOut(const T& v) { ostringstream os; os << v; return os.str(); }
                string toOut(bool v) { return v ? "true" : "false"; }
                string toOut(const string& v) { return escJson(v); }
                string toOut(const vector<int>& v) {
                    string s = "[";
                    for (size_t i=0;i<v.size();i++) { if(i)s+=","; s+=to_string(v[i]); }
                    return s + "]";
                }
                string toOut(const vector<vector<int>>& v) {
                    string s = "[";
                    for (size_t i=0;i<v.size();i++) { if(i)s+=","; s+=toOut(v[i]); }
                    return s + "]";
                }
                string toOut(ListNode* h) {
                    string s = "["; int g=0;
                    while(h && g++<2000){ if(g>1)s+=","; s+=to_string(h->val); h=h->next; }
                    return s + "]";
                }
                int main() {
                    vector<string> results;
                """);

        for (int i = 0; i < cases.size(); i++) {
            TestCase tc = cases.get(i);
            String expected = tc.getExpectedJson() != null ? tc.getExpectedJson().trim() : "null";
            List<?> inputs = List.of();
            try {
                if (tc.getInputJson() != null) {
                    inputs = objectMapper.readValue(tc.getInputJson(), List.class);
                }
            } catch (Exception ignored) {}

            sigHelper.append("    {\n");
            sigHelper.append("        auto t0 = chrono::steady_clock::now();\n");
            List<String> argNames = new ArrayList<>();
            boolean supported = inputs.size() == paramTypes.size() && !problem.isClassSimulation();
            if (supported) {
                for (int j = 0; j < paramTypes.size(); j++) {
                    String pt = paramTypes.get(j).replace("&", "").replace("const ", "").trim();
                    String varName = "arg" + j;
                    argNames.add(varName);
                    String valLiteral = toCppLiteral(inputs.get(j), pt);
                    if (valLiteral == null) {
                        supported = false;
                        break;
                    }
                    sigHelper.append("        ").append(pt).append(" ").append(varName).append(" = ").append(valLiteral).append(";\n");
                }
            }

            if (supported) {
                if ("void".equals(retType)) {
                    sigHelper.append("        ").append(fnName).append("(").append(String.join(", ", argNames)).append(");\n");
                    sigHelper.append("        string act = toOut(").append(argNames.isEmpty() ? "0" : argNames.get(0)).append(");\n");
                } else {
                    sigHelper.append("        auto res = ").append(fnName).append("(").append(String.join(", ", argNames)).append(");\n");
                    sigHelper.append("        string act = toOut(res);\n");
                }
                String normExp = expected.replaceAll("\\s+", "");
                sigHelper.append("        string exp = ").append(cppStringLiteral(normExp)).append(";\n");
                sigHelper.append("        string normAct = act; normAct.erase(remove_if(normAct.begin(), normAct.end(), ::isspace), normAct.end());\n");
                sigHelper.append("        bool ok = (normAct == exp);\n");
            } else {
                sigHelper.append("        string act = \"Unsupported complex signature for C++ auto-harness\";\n");
                sigHelper.append("        string exp = ").append(cppStringLiteral(expected)).append(";\n");
                sigHelper.append("        bool ok = false;\n");
            }

            sigHelper.append("        double dt = chrono::duration<double, milli>(chrono::steady_clock::now() - t0).count();\n");
            sigHelper.append("        results.push_back(string(\"{\\\"caseNum\\\":")
                    .append(i + 1)
                    .append(",\\\"hidden\\\":")
                    .append(tc.isHidden())
                    .append(",\\\"passed\\\":\") + (ok ? \"true\" : \"false\") + string(\",\\\"runtimeMs\\\":\") + to_string(dt) + string(\",\\\"input\\\":\") + ")
                    .append("escJson(").append(cppStringLiteral(tc.getInputJson() != null ? tc.getInputJson() : "[]")).append(")")
                    .append(" + string(\",\\\"expected\\\":\") + escJson(exp) + string(\",\\\"actual\\\":\") + escJson(act) + string(\",\\\"logs\\\":[],\\\"error\\\":null}\"));\n");
            sigHelper.append("    }\n");
        }

        sigHelper.append("""
                    cout << "\\n__RORO_JSON__[";
                    for (size_t i = 0; i < results.size(); i++) {
                        if (i) cout << ",";
                        cout << results[i];
                    }
                    cout << "]\\n";
                    return 0;
                }
                """);
        return sigHelper.toString();
    }

    private String toCppLiteral(Object val, String cppType) {
        if (val == null) return "nullptr";
        if (cppType.equals("int") || cppType.equals("long") || cppType.equals("long long") || cppType.equals("double")) {
            return String.valueOf(val);
        }
        if (cppType.equals("bool")) {
            return Boolean.parseBoolean(String.valueOf(val)) ? "true" : "false";
        }
        if (cppType.equals("string") || cppType.equals("std::string")) {
            return cppStringLiteral(String.valueOf(val));
        }
        if (cppType.contains("vector<vector<int>>") && val instanceof List<?> outer) {
            List<String> rows = new ArrayList<>();
            for (Object r : outer) {
                rows.add(toCppLiteral(r, "vector<int>"));
            }
            return "{" + String.join(",", rows) + "}";
        }
        if (cppType.contains("vector<int>") && val instanceof List<?> list) {
            List<String> items = new ArrayList<>();
            for (Object item : list) items.add(String.valueOf(item));
            return "{" + String.join(",", items) + "}";
        }
        if (cppType.contains("vector<string>") && val instanceof List<?> list) {
            List<String> items = new ArrayList<>();
            for (Object item : list) items.add(cppStringLiteral(String.valueOf(item)));
            return "{" + String.join(",", items) + "}";
        }
        return null;
    }

    private String cppStringLiteral(String s) {
        if (s == null) return "\"\"";
        return "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n") + "\"";
    }

    private String javaLiteral(String s) {
        if (s == null) return "null";
        return "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n").replace("\r", "") + "\"";
    }

    private String sanitizeIdentifier(String testsJson) {
        try {
            JsonNode n = objectMapper.readTree(testsJson);
            String fn = n.path("fnName").asText("solution").replaceAll("[^a-zA-Z0-9_$]", "");
            return fn.isBlank() ? "solution" : fn;
        } catch (Exception e) {
            return "solution";
        }
    }
}
