# -*- coding: utf-8 -*-
PAPER = {
 "id": "p2627mid2",
 "title": "2026–2027 期中 · 第二套",
 "year": "2026–2027",
 "term": "期中",
 "kind": "期中真题",
 "duration": 90,
 "tags": ["语法基础", "指针", "数组", "函数"],
 "note": "全卷带解析，最适合第一遍精读",
 "source": "26-27_第二套_高级语言程序设计A(C++)期中试卷参考答案.pdf",
 "sections": [
  {"title": "一、判断题", "type": "judge", "score": 1, "questions": [
   {"stem": r"""执行完代码片段 `bool x = true, y = false; int z = 5; x || y && (z = 10);` 后，z 的值为 10。""",
    "answer": "F", "analysis": r"""x 为 true，`||` 发生短路，右侧整体不执行，z 仍为 5。""" },
   {"stem": "函数重载的依据是函数的返回类型不同。",
    "answer": "F", "analysis": r"""重载靠参数个数、类型或顺序区分，不能只靠返回类型。返回值不同、参数完全相同，编译器会报「重定义」。""" },
   {"stem": "在 switch 语句中，case 后面的常量表达式可以是整型、字符型或浮点型。",
    "answer": "F", "analysis": r"""switch 的条件须为整型、枚举或可转换为整型的类型；case 不能用浮点常量。""" },
   {"stem": "if 语句中的条件表达式必须是布尔类型，或者能转换为布尔类型的表达式。",
    "answer": "T", "analysis": r"""条件按布尔值判断，整数 0 为假、非 0 为真，所以 `if (n)` 合法。""" },
   {"stem": "符号常量使用 const 定义后，在程序运行过程中可以被重新赋值。",
    "answer": "F", "analysis": r"""const 对象初始化后不能再通过普通赋值改变，否则编译报错。""" },
   {"stem": "范围 for 循环可以遍历数组和容器。",
    "answer": "T", "analysis": r"""范围 for 依赖 `begin()/end()`，内置数组和标准容器都支持。""" },
   {"stem": "函数参数传递时，使用引用传递可以避免拷贝大的对象。",
    "answer": "T", "analysis": r"""引用参数是原对象的别名，不产生副本；再配合 `const` 既避免拷贝又防止误改。""" },
   {"stem": r"""逻辑运算符 `&&` 的优先级高于 `||`，这与数学中的"与"和"或"关系一致。""",
    "answer": "T", "analysis": r"""`x || y && z` 按 `x || (y && z)` 结合，和数学里先「与」后「或」一致。""" },
   {"stem": "用字符数组和 string 类都可以表示字符串，它们的数据类型是一致的，它们定义的变量之间可以相互赋值。",
    "answer": "F", "analysis": r"""两者类型不同：`char[]` 不能整体用 `=` 赋值，`string` 可以接受字符数组的内容。""" },
   {"stem": "一个变量可以同时被多个引用变量所指向。",
    "answer": "T", "analysis": r"""同一变量可以有多个引用别名，通过任意一个引用修改都会影响原变量。""" },
  ]},

  {"title": "二、单项选择题", "type": "single", "score": 1.5, "questions": [
   {"stem": "若有下面的程序片段，则正确的 sort 函数头部是（ ）。",
    "code": r"""void main() {
    int n;
    char a[10][8];
    ……
    sort(a, n);
    ……
}""",
    "options": ["void sort(char p[][], int x);",
                "void sort(char p[][8], int x);",
                "void sort(char p[10][], int x);",
                "void sort(char **p, int x);"],
    "answer": "B",
    "analysis": r"""二维数组做实参时退化为「指向一行的指针」，每行 8 个 char，所以形参写成 `char p[][8]` 或 `char (*p)[8]`。`char**` 与它不是同一种类型。""" },

   {"stem": r"""已知 `int a[9]; int *p = &a[2];` 为了访问 a 数组的下标为 3 的元素，以下写法**错误**的是（ ）。""",
    "options": ["a[3]", "*(a + 3)", "p[1]", "*(p + 4)"],
    "answer": "D",
    "analysis": r"""p 指向 a[2]，`p[1]` 即 `*(p+1)` 即 a[3]；`*(p+4)` 是 a[6]，所以选 D。""" },

   {"stem": "下列程序的作用是为了（ ）。",
    "code": r"""#include <iostream>
using namespace std;""",
    "options": ["使用 cin 和 cout 进行输入、输出", "使用程序员自定义的数据类型",
                "提高程序编译的速度", "提高程序执行的效率"],
    "answer": "A",
    "analysis": r"""`<iostream>` 提供标准输入输出流的声明，`using namespace std;` 让 cin、cout 等名称可以省略 `std::`。""" },

   {"stem": "关于函数调用，以下说法**错误**的是（ ）。",
    "options": ["如果函数声明了某个参数的默认值，那么调用时就不允许给这个参数赋值了",
                "如果函数有返回值，那么这个函数的调用可以作为某个表达式（如算术表达式）的一部分",
                "每个函数的定义必须是独立、平行的，但函数之间可以互相调用",
                "调用函数前，须确保该函数要么已被定义，要么被声明过"],
    "answer": "A",
    "analysis": r"""默认参数只是「省略实参时」提供默认值，调用时仍然可以显式传值。""" },

   {"stem": r"""当文件包含预处理命令 `#include` 后面的文件名用尖括号（`<>`）括起来时，寻找被包含文件的方式是（ ）。""",
    "options": ["先在源程序所在目录中搜索，然后按系统设定的标准方式搜索",
                "只在当前目录搜索",
                "只按系统设定的标准方式搜索",
                "只在源文件所在目录中搜索"],
    "answer": "C",
    "analysis": r"""尖括号走系统头文件搜索路径；双引号才先在当前目录找，找不到再走系统路径。""" },

   {"stem": "下列哪个表达式的结果**不是**左值？",
    "options": ["x + y", "a[i]", "*p", "func()"],
    "answer": "A",
    "analysis": r"""`x+y` 产生临时计算结果，是纯右值。`a[i]`、`*p` 是左值；`func()` 取决于返回类型，返回 `T&` 时才是左值，本题按预期答案选 A。""" },

   {"stem": "在 C++ 语言程序中，以下正确的描述是（ ）。",
    "options": ["函数的定义可以嵌套，函数的调用不可以嵌套",
                "函数的定义不可以嵌套，但函数的调用可以嵌套",
                "函数的定义和函数的调用均不可以嵌套",
                "函数的定义和函数的调用均可以嵌套"],
    "answer": "B",
    "analysis": r"""具名函数的定义必须相互独立，但函数体里可以调用别的函数，也可以写 `f(g(x))`。""" },

   {"stem": "执行以下程序段后，变量 a、b、c 的值分别为（ ）。",
    "code": r"""int x = 10, y = 9;
int a, b, c;
a = (--x == y++) ? --x : ++y;
b = x++;
c = y;""",
    "options": ["a = 9, b = 9, c = 9", "a = 8, b = 8, c = 10", "a = 9, b = 10, c = 9", "a = 9, b = 10, c = 11"],
    "answer": "B",
    "analysis": r"""`--x` 先使 x=9，`y++` 以 9 参与比较后 y=10；条件成立，再 `--x` 使 x=8、a=8；`b=x++` 得 8 后 x=9；c=y=10。""" },

   {"stem": "关于数据类型转换，以下说法正确的是（ ）。",
    "options": ["隐式类型转换总是安全的，不会丢失数据",
                "显式类型转换也称为强制类型转换，使用 (type)value 或 static_cast 等方式",
                "将浮点数转换为整数时，会自动四舍五入",
                "在表达式中，char 类型不会自动转换为 int 类型"],
    "answer": "B",
    "analysis": r"""浮点转整数是截断（丢掉小数），隐式转换可能丢精度，char 参与运算时会整型提升。""" },

   {"stem": "以下正确的描述是（ ）。",
    "options": ["continue 语句的作用是结束整个循环的执行",
                "只能在循环体内和 switch 语句体内使用 break 语句",
                "在循环体内使用 break 语句或 continue 语句的作用相同",
                "从多层循环嵌套中退出时，只能使用 goto 语句"],
    "answer": "B",
    "analysis": r"""break 只能出现在循环或 switch 中；continue 只跳过本轮；多层循环也能用标志变量或 return 退出。""" },

   {"stem": "以下写法**错误**的是（ ）。",
    "options": ["int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};",
                "int b[3][4] = {new int[4]{1,2,3,4}, new int[4]{5,6,7,8}, new int[4]{9,10,11,12}};",
                "int c0[] = {1,2,3,4}; int c1[] = {5,6,7,8}; int c2[] = {9,10,11,12}; int *c[3] = {c0,c1,c2};",
                "int *d[3] = {new int[4]{1,2,3,4}, new int[4]{5,6,7,8}, new int[4]{9,10,11,12}};"],
    "answer": "B",
    "analysis": r"""`new int[4]{...}` 的结果是 `int*`，不能拿来初始化 `int b[3][4]` 的 int 元素。C、D 是指针数组，C++11 起合法。""" },

   {"stem": "以下代码的输出结果是（ ）。",
    "code": r"""int x = 5, y = 10;
int z = x > y ? x++ : y++;
cout << x << "," << y << "," << z;""",
    "options": ["5, 11, 10", "5, 10, 10", "5, 11, 11", "6, 10, 10"],
    "answer": "A",
    "analysis": r"""x>y 为假，取 `y++` 的旧值 10 赋给 z，然后 y 变 11，x 不变。""" },

   {"stem": "执行以下程序段，输出为（ ）。",
    "code": r"""int a = 6, b = 21, m = 0;
switch (a % 3 + b % 2) {
    case 0: m++; break;
    case 1: m++;
        switch (b % 2) {
            default: m++;
            case 0: m++; break;
        }
}
cout << m << endl;""",
    "options": ["1", "2", "3", "4"],
    "answer": "C",
    "analysis": r"""`a%3+b%2 = 0+1 = 1`，进外层 case 1，m=1；内层 `b%2=1` 无匹配 case，进 default 使 m=2，再顺序贯穿 case 0 使 m=3。""" },

   {"stem": "关于选择结构和多重选择结构，以下代码的输出是什么？",
    "code": r"""int a = 2, b = 3, c = 4;
if (a++ > 2 && b++ > 2) {
    c = 5;
}
switch (c) {
    case 4: cout << "A";
    case 5: cout << "B"; break;
    default: cout << "C";
}""",
    "options": ["输出：A", "输出：B", "输出：AB", "输出：C"],
    "answer": "C",
    "analysis": r"""`a++` 的旧值 2 不大于 2，但 a 仍自增为 3；`&&` 短路使 b 不自增，c 保持 4。case 4 没有 break，贯穿输出 A、B。""" },

   {"stem": "以下各组选项中，均能正确定义二维数组 a 的选项是（ ）。",
    "options": ["int a[][4];    int a[2][];",
                "int a[2][3] = {{0}, {0}};    int a[][3];",
                "int a[3][4] = {{0}, {0}};    int a[][4] = {{0}, {0}, {0}};",
                "int a[3][4];    int a[][4];"],
    "answer": "C",
    "analysis": r"""C 中两条声明都合法：第二条能由初始化列表推断行数。其余各组都含有「缺维数且无法推断」的定义。""" },

   {"stem": "以下正确的函数声明形式是（ ）。",
    "options": ["double fun(int x, int y)", "double fun(int x; int y)", "double fun(int x, int y);", "double fun(int x, y);"],
    "answer": "C",
    "analysis": r"""声明结尾要有分号；参数之间用逗号分隔，且每个参数都要写出类型。""" },

   {"stem": "以下**不正确**的语句是（ ）。",
    "options": ["if (x > y);", "if (x = y) && (x != 0) x += y;",
                "if (x != y) scanf(\"%d\", &x); else scanf(\"%d\", &y);", "if (x < y) {x++; y++;}"],
    "answer": "B",
    "analysis": r"""B 把 `&&` 写在了 if 条件的右括号外面，语法错误，应为 `if ((x=y) && (x!=0)) x+=y;`。A 的分号构成空语句，语法合法。""" },

   {"stem": "对 `for（表达式 1；；表达式 3）` 可理解为（ ）。",
    "options": ["for（表达式 1；0；表达式 3）", "for（表达式 1；1；表达式 3）",
                "for（表达式 1；表达式 1；表达式 3）", "for（表达式 1；表达式 3；表达式 3）"],
    "answer": "B",
    "analysis": r"""第二个表达式省略时按「恒真」处理，等价于写 1，靠 break / return 离开循环。""" },

   {"stem": "对于如下定义，执行后 a 的值是（ ）。",
    "code": r"""int a = 5;
int &r = a;
r = 10;""",
    "options": ["5", "10", "编译错误", "不确定"],
    "answer": "B",
    "analysis": r"""r 是 a 的引用别名，`r = 10` 就是在给 a 赋值。""" },

   {"stem": "有关 C++ 预编译指令，以下叙述正确的是（ ）。",
    "options": ["C++ 每行可以写多条预编译指令",
                "#include 指令中的文件名可含有路径信息",
                "C++ 的预编译指令可以以 # 或 // 开始",
                "C++ 中不管 #if 后的常量表达式是否为真，该部分都需要编译"],
    "answer": "B",
    "analysis": r"""`#include "sub/a.h"` 这类带路径的写法是允许的。预处理指令必须以 # 开头，一行一条；#if 为假时分支不参与编译。""" },
  ]},

  {"title": "三、填空题", "type": "fill", "score": 2, "questions": [
   {"stem": r"""已知 `int a = 8;`，则运算 `a += a -= a / a` 后 a 的值为 ______；接着运算 `a += a %= 2 + a / a` 后 a 的值为 ______。""",
    "answer": "14；4",
    "analysis": r"""先算右侧复合赋值：`a/a=1`，`a-=1` 得 7，外层 `a+=7` 得 14。第二式 `2+a/a=3`，`a%=3` 得 2，外层 `a+=2` 得 4。这类「同一表达式里多次修改同一对象」的写法在旧标准下是未定义行为，实际工程中不要这么写。"""},
   {"stem": "以下递归函数用于计算数组元素的累加和，请补全空缺部分。",
    "code": r"""int sumArray(int arr[], int n) {
    if (n <= 0) return 0;
    return ______;   // 补全这一行
}""",
    "answer": "return sumArray(arr, n - 1) + arr[n - 1];",
    "analysis": r"""递归求前 n-1 项之和，再加第 n 项 `arr[n-1]`（下标从 0 开始）。传参写数组名 arr，不能写 `arr[]`。"""},
   {"stem": "下列程序的功能是计算 1 到 10 的累加和（1 + 2 + … + 10），但运行结果不正确。请找出程序中有错误的行数。第一个错误在第 ______ 行，第二个错误在第 ______ 行。",
    "code": r"""1   #include <iostream>
2   using namespace std;
3
4   int main()
5   {
6       int sum = 0, i;
7       for (i = 1; i < 10; i++) {
8           sum += i
9       }
10      cout << "累加和为：" << sum << endl;
11
12      return 0;
13  }""",
    "answer": "第 7 行；第 8 行",
    "analysis": r"""第 7 行 `i < 10` 漏掉了 10，应为 `i <= 10`；第 8 行缺分号，应为 `sum += i;`。改完后结果是 55。"""},
   {"stem": "当执行下列程序段时，输出结果是 ______。",
    "code": r"""#include <iostream>
using namespace std;

int func(int n) {
    if (n <= 1) return 1;
    else return (2 + n * func(n - 1));
}

int main() {
    int x = 4;
    cout << func(x) << endl;
    return 0;
}""",
    "answer": "58",
    "analysis": r"""func(1)=1；func(2)=2+2×1=4；func(3)=2+3×4=14；func(4)=2+4×14=58。"""},
   {"stem": "下面程序段的执行结果是 ______。",
    "code": r"""#include <iostream>
using namespace std;

int f1() {
    static int x = 1;
    return ++x;
}

int f2(int x) {
    static int y = 3;
    x += y++;
    return x;
}

int main() {
    int x = 10;
    cout << f1() << ",";
    cout << f2(x) << ",";
    cout << f1() << endl;
    return 0;
}""",
    "answer": "2,13,3",
    "analysis": r"""静态局部变量只初始化一次：第一次 f1 把 x 从 1 改为 2 并返回 2；f2(10) 用 y 的旧值 3，返回 13，之后 y=4；第二次 f1 把保留的 x 从 2 改为 3 并返回 3。""" },
  ]},

  {"title": "四、程序补全题", "type": "code", "score": 8, "questions": [
   {"stem": r"""**生成斐波那契数列**

编写函数 `fibArray`，生成斐波那契数列的前 n 项存入数组。递推定义：F(0)=0，F(1)=1，F(n)=F(n-1)+F(n-2)。

输入：一个整数 n（1 ≤ n ≤ 40）
输出：前 n 项斐波那契数，空格分隔，从 0、1 开始。
样例输入 `5` → 样例输出 `0 1 1 2 3`""",
    "answer": r"""void fibArray(int a[], int n) {
    if (n <= 0) return;
    a[0] = 0;
    if (n == 1) return;
    a[1] = 1;
    for (int i = 2; i < n; ++i) {
        a[i] = a[i - 1] + a[i - 2];
    }
}""",
    "analysis": r"""先处理 n=1 的边界，再给 a[0]、a[1] 赋初值；从下标 2 开始每项为前两项之和。循环条件 `i<n` 保证最后写入 n-1。O(n)。"""},

   {"stem": r"""**统计高于平均值的个数**

编写函数 `countAboveAverage`，统计数组中严格大于平均值的元素个数。

输入：第一行 n（1≤n≤100），第二行 n 个整数。
样例：`6` / `1 2 3 4 5 6` → 输出 `3`""",
    "answer": r"""#include <iostream>
using namespace std;

int countAboveAverage(int a[], int n) {
    if (n <= 0) return 0;
    long long sum = 0;
    for (int i = 0; i < n; ++i) sum += a[i];
    int count = 0;
    for (int i = 0; i < n; ++i)
        if (1LL * a[i] * n > sum) ++count;   // 交叉相乘，避免整数除法截断
    return count;
}

int main() {
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; ++i) cin >> a[i];
    cout << countAboveAverage(a, n) << endl;
    return 0;
}""",
    "analysis": r"""`a[i] > sum/n` 等价于 `a[i]*n > sum`，用整数交叉相乘既避开截断也避开浮点误差。`1LL` 让乘法按 long long 计算。注意是严格大于，不能写 `>=`。O(n)。"""},

   {"stem": r"""**正数求和**

编写函数 `sumPositive`，统计数组中所有正数的和并返回。

输入：第一行 n（1≤n≤100），第二行 n 个整数。
样例：`5` / `-3 5 -1 2 -4` → 输出 `7`""",
    "answer": r"""#include <iostream>
using namespace std;

long long sumPositive(int a[], int n) {
    long long sum = 0;
    for (int i = 0; i < n; ++i)
        if (a[i] > 0) sum += a[i];
    return sum;
}

int main() {
    int n, a[100];
    cin >> n;
    for (int i = 0; i < n; ++i) cin >> a[i];
    cout << sumPositive(a, n) << endl;
    return 0;
}""",
    "analysis": r"""累加器从 0 开始，只累加 `a[i] > 0` 的元素；全为非正数时返回 0。用 long long 降低多个 int 相加溢出的风险。O(n)。"""},
  ]},

  {"title": "五、编程题", "type": "code", "score": 12, "questions": [
   {"stem": r"""**天平组合称重**

给定 N 个砝码及质量，每个砝码最多用一次，砝码可以放天平两边，也可以不放。统计能称出的不同正整数质量的种数。

输入：第一行 N（N≤500），随后 N 行每行一个不超过 200 的正整数；质量总和不超过 20000。
样例输入 `3 / 1 / 3 / 9` → 样例输出 `13`""",
    "answer": r"""#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, total = 0;
    cin >> n;
    vector<int> w(n);
    for (int &x : w) { cin >> x; total += x; }

    vector<char> dp(total + 1, 0), next(total + 1, 0);
    dp[0] = 1;
    int used = 0;
    for (int x : w) {
        next = dp;
        for (int s = 0; s <= used; ++s) {
            if (!dp[s]) continue;
            next[s + x] = 1;                      // 放在轻的一边
            int diff = (s >= x ? s - x : x - s);  // 放在重的一边
            next[diff] = 1;
        }
        used += x;
        dp.swap(next);
    }

    int count = 0;
    for (int s = 1; s <= total; ++s)
        if (dp[s]) ++count;
    cout << count << endl;
    return 0;
}""",
    "analysis": r"""`dp[s]` 表示已处理的砝码能否形成绝对质量差 s。加入质量 x 后有「不用 / s+x / |s-x|」三种转移，天平两边可互换所以只存绝对差。每轮先复制到 next 再只从旧 dp 转移，防止同一砝码用两次。不能只做普通子集和：1 和 3 还能相减称出 2。O(NS)。"""},

   {"stem": r"""**倍逆序式数**

读入正整数 n，把十进制数字倒序得到 m。若 m 是 n 的整数倍 k，输出 `n*k=m`；否则输出 n 和 m。

样例：输入 `1089` → 输出 `1089*9=9801`""",
    "answer": r"""#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long x = n, m = 0;
    while (x > 0) {
        m = m * 10 + x % 10;
        x /= 10;
    }
    if (m % n == 0)
        cout << n << "*" << m / n << "=" << m << endl;
    else
        cout << n << " " << m << endl;
    return 0;
}""",
    "analysis": r"""`x%10` 取末位，`m=m*10+x%10` 接到逆序数末尾，再 `x/=10` 删末位。不要直接改 n，否则无法再判断倍数。逆序数可能超出 int，用 long long。末尾的 0 倒序后成为前导 0，自然消失。"""},

   {"stem": r"""**cmd 图形化输出**

根据 choice 绘制图形：`a` 三角形、`b` 矩形、`c` 平行四边形，用 `*` 绘制，多个图形按输入顺序连续输出。

输入：第一行 T；之后 T 行，每行 `choice h w`（三角形的 w 不使用，以 0 占位）。
规则：a → 第 i 行 h-i 个前导空格 + 2i-1 个星号；b → h 行、每行 w 个星号；c → 第 i 行 h-i 个前导空格 + w 个星号。
样例输入 `3 / a 5 0 / b 5 7 / c 5 7`""",
    "answer": r"""#include <iostream>
using namespace std;

int main() {
    int T;
    cin >> T;
    while (T--) {
        char choice;
        int h, w;
        cin >> choice >> h >> w;
        for (int i = 1; i <= h; ++i) {
            if (choice == 'a') {
                for (int j = 0; j < h - i; ++j) cout << ' ';
                for (int j = 0; j < 2 * i - 1; ++j) cout << '*';
            } else if (choice == 'b') {
                for (int j = 0; j < w; ++j) cout << '*';
            } else {
                for (int j = 0; j < h - i; ++j) cout << ' ';
                for (int j = 0; j < w; ++j) cout << '*';
            }
            cout << endl;
        }
    }
    return 0;
}""",
    "analysis": r"""逐行输出，关键是「前导空格数 = h-i」。三角形第 i 行是 2i-1 个星号；矩形没有缩进；平行四边形每行都缩进 h-i。只输出前导空格、不输出行尾空格。"""},
  ]},
 ],
}
