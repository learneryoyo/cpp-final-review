/* 知识框架 · 第 2 部分：函数、数组、指针 */
window.KNOW.chapters.push(
  {
    id: 'k3', group: 'g2', title: '函数', level: '必考',
    tags: ['参数传递', '默认参数', '重载', '递归', 'static'],
    question: "函数里加了 1，原来的数会变吗？",
      summary: "调用函数时，先看看形参怎样接收实参。传值会复制一份数据，引用则让形参指向调用者使用的同一个对象。",
      example: {"code": "void addOne(int n) { ++n; }\n\n// 在 main 中调用\nint score = 8;\naddOne(score);\nstd::cout << score;", "output": "8", "why": "增加的是形参 n 的值。把形参改为 int& n，再调用一次，score 就会从 8 变成 9。"},
    sections: [
      {
        t: '3.1 声明与定义',
        b: [
          { p: '声明告诉编译器「有这么个函数」，定义给出函数体。头文件放声明，源文件放定义——这是分文件写代码的基础。' },
          { code: `// add.h
int add(int a, int b);        // 声明，参数名可省：int add(int, int);

// add.cpp
#include "add.h"
int add(int a, int b) { return a + b; }   // 定义`, cap: '实例：声明与定义分离' },
          { tip: '同一个函数可以声明多次，但**只能定义一次**。两个 .cpp 都写了 `int add(...) {...}`，链接时会报「重复定义」。' }
        ]
      },
      {
        t: '3.2 三种参数传递',
        b: [
          { p: 'C++ 默认是**值传递**：函数拿到的是一份副本，改它不影响外面。想让函数改动实参，必须用引用或指针。' },
          { code: `void f1(int x)  { x = 100; }    // 值传递：改的是副本
void f2(int& x) { x = 100; }    // 引用：改的就是外面那个
void f3(int* p) { *p = 100; }   // 指针：改的是它指向的

int a = 1; f1(a); cout << a;    // 1
int b = 1; f2(b); cout << b;    // 100
int c = 1; f3(&c); cout << c;   // 100`, cap: '实例：三种传递方式的结果对比' },
          { key: '大对象（string、vector、自定义类）传参用 `const T&`：既避免拷贝开销，又保证函数改不动它。' },
          { tip: '`void swap(int a, int b)` 是最经典的错题——函数里换得再热闹，外面两个数一点没变。' }
        ]
      },
      {
        t: '3.3 默认参数',
        b: [
          { ul: [
            '必须**从右往左连续**给，中间不能空一个',
            '声明和定义只能有一处给默认值（通常写在声明里）',
            '调用时实参从左往右依次匹配'
          ] },
          { code: `void show(int a, int b = 2, int c = 3);   // 合法
// void bad(int a = 1, int b);             // 非法：右边的 b 没给默认值

show(1);        // a=1 b=2 c=3
show(1, 5);     // a=1 b=5 c=3`, cap: '实例：默认参数的匹配' },
          { tip: '默认值是在**编译期**填进去的，所以它不能是运行时才确定的东西（比如函数调用结果）。' }
        ]
      },
      {
        t: '3.4 函数重载',
        b: [
          { p: '同名函数，**参数列表**不同（个数 / 类型 / 顺序），就构成重载。返回值不同**不算**重载。' },
          { code: `int    max(int a, int b);
double max(double a, double b);    // 参数类型不同 → 构成重载

// int max(int a, int b);          // 只有返回值不同 → 重复定义，报错`, cap: '实例：什么才算重载' },
          { tip: '`f(1)` 同时能匹配 `f(int)` 和 `f(double)` 时，编译器选**最精确匹配**；如果两个都需要隐式转换，就报「二义性（ambiguous）」。' }
        ]
      },
      {
        t: '3.5 递归',
        b: [
          { p: '递归 = 终止条件 + 规模缩小。写递归先写终止条件，再写递推式，顺序别反。' },
          { code: `long long fact(int n) {
    if (n <= 1) return 1;        // 终止条件
    return n * fact(n - 1);      // 规模缩小
}

long long fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);   // 朴素递归 O(2^n)，n=40 就明显卡
}`, cap: '实例：阶乘与斐波那契' },
          { tip: '递归层数太深会**栈溢出**（stack overflow）。递归一百万层必崩，同样的循环不会。编程题里递归深度超过几万就要考虑改写成迭代。' }
        ]
      },
      {
        t: '3.6 作用域、生命周期与 static',
        b: [
          { tb: { h: ['变量', '存储位置', '生命周期', '作用域'], r: [
            ['局部变量', '栈', '函数调用期间', '所在的块'],
            ['static 局部', '静态区', '**整个程序**', '所在的块'],
            ['全局变量', '静态区', '整个程序', '整个程序（extern 可跨文件）'],
            ['static 全局', '静态区', '整个程序', '**仅本文件**']
          ] } },
          { code: `void counter() {
    static int n = 0;    // 只初始化一次，之后一直存在
    cout << ++n << ' ';
}
// 连续调用三次：1 2 3`, cap: '实例：static 局部变量记住状态' },
          { key: '`static` 局部变量第一次进入函数时初始化，函数返回后**不销毁**。这是「函数记住上次状态」的标准做法，也是常考的输出结果题。' }
        ]
      }
    ]
  },
  {
    id: 'k4', group: 'g2', title: '数组与字符串', level: '必考',
    tags: ['越界', '二维数组', 'strlen', 'string'],
    question: "三个成绩里，怎样取出第二个？",
      summary: "数组把同类型的元素按顺序存放。把下标理解成离开头有多远，就容易记住第一个元素的下标是 0。",
      example: {"code": "int scores[] = {72, 85, 91};\nstd::cout << scores[1];", "output": "85", "why": "从 scores[0] 往后走一个元素就到了 scores[1]。这个数组最后一个有效下标是 2。"},
    sections: [
      {
        t: '4.1 一维数组',
        b: [
          { code: `int a[5];              // 未初始化，值不确定
int b[5] = {1, 2};      // 前两个是 1、2，其余自动补 0
int c[]  = {1, 2, 3};   // 长度自动推导为 3
int d[5] = {0};         // 全 0 的常用写法

const int N = 5;
int e[N];               // 合法
// int n = 5; int f[n]; // 变长数组不是标准 C++，别用`, cap: '实例：五种初始化写法' },
          { key: '求长度只在**同一个作用域内**有效：`sizeof(a) / sizeof(a[0])`。一旦传进函数，这个方法就废了（见 4.3）。' },
          { tip: 'C++ 数组**不检查越界**。`a[5] = 1` 编译通过，运行时可能悄悄改坏旁边的变量，也可能直接段错误。这是 Segmentation fault 的头号来源。' }
        ]
      },
      {
        t: '4.2 二维数组',
        b: [
          { p: '二维数组在内存里是**一行接一行**连续存放的（行优先）。`a[i][j]` 的地址 = 首地址 + (i × 列数 + j) × sizeof(元素)。' },
          { code: `int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};

for (int i = 0; i < 3; i++)
    for (int j = 0; j < 4; j++)
        cout << a[i][j] << ' ';`, cap: '实例：二维数组遍历' },
          { p: '这个「行优先连续存放」的性质常考：给一个二维数组，问 `a[1][2]` 在内存里是第几个元素，答案就是 `1 × 列数 + 2`。' }
        ]
      },
      {
        t: '4.3 数组作参数会退化成指针',
        b: [
          { code: `void f(int a[10]) {
    cout << sizeof(a);        // 输出 4 或 8，不是 40！
}
// 完全等价于 void f(int* a)`, cap: '实例：sizeof 在函数里失效' },
          { key: '数组传参必须**另传长度**：`void f(int a[], int n)`。二维数组传参要写列数：`void f(int a[][4], int rows)`，因为编译器要靠列数算偏移。' }
        ]
      },
      {
        t: '4.4 C 风格字符串',
        b: [
          { code: `char s1[] = "abc";        // 4 个字节：a b c \\0
char s2[10] = "abc";      // 10 个字节，后 7 个是 0
const char* p = "abc";    // 指向字符串常量，不能改内容

strlen(s1);   // 3，不数 \\0
sizeof(s1);   // 4，数 \\0`, cap: '实例：strlen 与 sizeof' },
          { tb: { h: ['函数（<cstring>）', '作用', '注意'], r: [
            ['`strlen(s)`', '求长度', '不包含 `\\0`'],
            ['`strcpy(d, s)`', '复制', '**不检查目标空间**，会溢出'],
            ['`strcat(d, s)`', '拼接', '目标必须够大'],
            ['`strcmp(a, b)`', '比较', '返回 <0 / 0 / >0'],
            ['`strncpy/strncat/strncmp`', '带长度限制的版本', '相对安全，推荐']
          ] } },
          { tip: '`char s[] = "abc"` 时 `strlen(s) == 3`、`sizeof(s) == 4`。这一对数字是判断题和填空题的常客。' }
        ]
      },
      {
        t: '4.5 std::string',
        b: [
          { code: `#include <string>
string s = "abc";
s += "de";                    // 拼接
cout << s.size() << endl;     // 5
cout << s.substr(1, 3);       // "bcd"
cout << s.find("cd");         // 2，找不到返回 string::npos
s[0] = 'X';                   // 可以下标修改
cout << s.c_str();            // 转 const char*，给老函数用`, cap: '实例：string 的常用操作' },
          { key: '平时写题优先用 `string`：`+` 能拼接、`size()` 取长度、`at()` 越界会抛异常。只有题目明确要求「字符数组」时才用 C 风格。' },
          { tip: '`s.find(x) == -1` 能跑（`-1` 会被转成 `npos`），但会触发「有符号/无符号比较」警告，规范写法是 `== string::npos`。真正的坑是 `s.find(x) < 0`——返回值是无符号数，这个判断**永远为假**。' }
        ]
      }
    ]
  },
  {
    id: 'k5', group: 'g2', title: '指针与引用', level: '必考',
    tags: ['指针算术', 'const 指针', 'new/delete', '野指针'],
    question: "手里只有地址，能改掉原来的分数吗？",
      summary: "先画出变量，再从指针向它画一根箭头。读到 *p 时，沿箭头找到的就是这次读写的对象。",
      example: {"code": "int score = 8;\nint* p = &score;\n*p = 10;\nstd::cout << score;", "output": "10", "why": "&score 取出地址，*p 找回该地址上的整数。因此赋值直接改变了 score。"},
    sections: [
      {
        t: '5.1 指针是什么',
        b: [
          { p: '指针存的是**地址**。`&x` 取地址，`*p` 解引用（取地址里的值）。可以理解成「门牌号」和「房子」。' },
          { code: `int x = 10;
int* p = &x;          // p 里存的是 x 的地址

cout << p << endl;    // 例如 0x61fe14
cout << *p << endl;   // 10
*p = 20;              // 通过指针改 x
cout << x << endl;    // 20`, cap: '实例：取地址与解引用' }
        ]
      },
      {
        t: '5.2 指针算术与数组',
        b: [
          { p: '`p + 1` 不是加 1 个字节，而是**加一个元素的大小**。`int*` 加 1 走 4 字节，`char*` 加 1 走 1 字节。' },
          { code: `int a[5] = {10, 20, 30, 40, 50};
int* p = a;             // 数组名退化为首元素地址

cout << *(p + 2) << endl;   // 30
cout << a[2]     << endl;   // 30
cout << *(a + 2) << endl;   // 30
cout << (p + 1) - p << endl; // 1（按元素个数计，不是字节）`, cap: '实例：a[i] 的本质' },
          { key: '`a[i]` ≡ `*(a + i)` ≡ `*(i + a)`。最后这个形式还能写成 `i[a]`——能编译，但别写，会挨打。' }
        ]
      },
      {
        t: '5.3 const 与指针',
        b: [
          { tb: { h: ['写法', '指向的内容', '指针本身'], r: [
            ['`const int* p`', '不能改', '能改（可指向别处）'],
            ['`int* const p`', '能改', '不能改'],
            ['`const int* const p`', '不能改', '不能改']
          ] } },
          { p: '口诀：**const 在 `*` 左边管内容，在 `*` 右边管指针**。' },
          { code: `int a = 1, b = 2;
const int* p1 = &a;        // *p1 = 3 非法；p1 = &b 合法
int* const p2 = &a;        // *p2 = 3 合法；p2 = &b 非法
const int* const p3 = &a;  // 两个都不行`, cap: '实例：三种 const 指针' },
          { tip: '`const int* p` 最常用，作用是「只读参数」：`void print(const string& s)`。函数里改不动，调用者放心。' }
        ]
      },
      {
        t: '5.4 引用',
        b: [
          { ul: [
            '必须**定义时初始化**，之后不能改绑',
            '不存在「空引用」',
            '用法和普通变量一样，不用 `*`',
            '底层通常用指针实现，但语法上不是指针，也不能做算术'
          ] },
          { code: `int a = 1;
int& r = a;      // r 是 a 的别名
r = 5;
cout << a;       // 5

int& bad() {
    int x = 1;
    return x;    // 返回局部变量的引用 → 悬垂引用，UB
}`, cap: '实例：引用与悬垂引用' },
          { tip: '函数返回引用时，返回的对象必须**比函数活得长**：成员变量、static 变量、传入的引用参数。返回局部变量是典型的悬垂引用。' }
        ]
      },
      {
        t: '5.5 new 与 delete',
        b: [
          { code: `int* p    = new int(5);      // 单个，初始化为 5
int* arr  = new int[10];       // 数组，未初始化
int* arr2 = new int[10]();     // 数组，全 0

delete p;        // 单个
delete[] arr;    // 数组必须用 delete[]

p = nullptr;     // 删完置空，防止野指针`, cap: '实例：配对使用' },
          { tip: '`new[]` 配 `delete`（少了方括号）是未定义行为；同一块内存 `delete` 两次也是。C++11 起更推荐 `vector` 或 `unique_ptr`，现代 C++ 里几乎不需要手写 new。' }
        ]
      },
      {
        t: '5.6 四个高频错误',
        b: [
          { tb: { h: ['错误', '什么情况', '后果'], r: [
            ['野指针', '指针没初始化就解引用', '随机崩溃'],
            ['悬垂指针', '`delete` 之后继续用', 'UB，可能读到脏数据'],
            ['内存泄漏', '`new` 了没 `delete`', '长时间运行内存涨满'],
            ['越界', '下标超出数组范围', '改坏别的变量 / 段错误']
          ] } },
          { code: `int* p;          // 野指针
*p = 1;          // 崩

int* q = new int(1);
delete q;
*q = 2;          // 悬垂指针，UB`, cap: '实例：两种「看起来能跑」的错误' },
          { key: '`delete` 之后立刻置 `nullptr`，能把「悬垂」降级成「空指针」，至少崩溃位置明确、好查。' }
        ]
      }
    ]
  }
);
