/* 知识框架 · 第 4 部分：泛型与工程 + 考前速查 */
window.KNOW.chapters.push(
  {
    id: 'k9', group: 'g4', title: '模板与 STL', level: '常考',
    tags: ['函数模板', '类模板', '容器选型', '迭代器失效', '算法'],
    question: "整数和小数能共用一个求两倍的函数吗？",
      summary: "先写出相同的计算步骤，再把会变化的类型留给模板参数。调用时，编译器可以根据实参推导类型。",
      example: {"code": "template<class T>\nT twice(T x) { return x + x; }\n\n// 在 main 中调用\nstd::cout << twice(3) << ' ' << twice(1.25);", "output": "6 2.5", "why": "第一次调用推导出 int，第二次推导出 double。两个版本都执行 x + x。"},
    sections: [
      {
        t: '9.1 函数模板',
        b: [
          { code: `template <typename T>
T myMax(T a, T b) { return a > b ? a : b; }

cout << myMax(3, 5);        // T 推导为 int
cout << myMax(2.5, 1.5);    // T 推导为 double
cout << myMax<int>(3, 5);   // 显式指定 T`, cap: '实例：一个模板三种调用' },
          { tip: '模板的定义要写在**头文件**里。因为模板是在编译期按需实例化的，编译器必须看到完整定义才能生成代码——不能像普通函数那样声明放 .h、定义放 .cpp。' },
          { p: '`myMax(3, 2.5)` 会报错：两个实参推导出的 T 不一致（一个 int 一个 double）。要么都转成 double，要么显式写 `myMax<double>(3, 2.5)`。' }
        ]
      },
      {
        t: '9.2 类模板',
        b: [
          { code: `template <typename T>
class Stack {
    vector<T> v;
public:
    void push(const T& x) { v.push_back(x); }
    void pop()            { v.pop_back(); }
    T&   top()            { return v.back(); }
    bool empty() const    { return v.empty(); }
};

Stack<int> s;      // 使用时必须显式给出 T
s.push(1);`, cap: '实例：用模板写一个栈' }
        ]
      },
      {
        t: '9.3 容器选型',
        b: [
          { tb: { h: ['容器', '底层', '特点', '什么时候用'], r: [
            ['`vector`', '连续数组', '随机访问快，尾部增删快', '**默认首选**'],
            ['`deque`', '分段连续', '两端增删都快', '需要双端操作'],
            ['`list`', '双向链表', '任意位置插入快，不能随机访问', '频繁中间插入'],
            ['`map` / `set`', '红黑树', '有序，查找 O(log n)', '按 key 查找、去重排序'],
            ['`unordered_map`', '哈希表', '平均 O(1)，无序', '只查不排序'],
            ['`stack` / `queue`', '适配器', '只暴露栈/队列语义', '括号匹配、BFS']
          ] } },
          { key: '不确定选什么就用 `vector`。它的连续内存对缓存友好，实际跑起来经常比 `list` 还快。' }
        ]
      },
      {
        t: '9.4 迭代器与失效',
        b: [
          { code: `vector<int> v = {1, 2, 3};
for (auto it = v.begin(); it != v.end(); ++it) cout << *it;

// 边遍历边删除：erase 会让后面的迭代器失效
for (auto it = v.begin(); it != v.end(); ) {
    if (*it % 2 == 0) it = v.erase(it);   // erase 返回下一个有效位置
    else              ++it;
}`, cap: '实例：边遍历边删的正确写法' },
          { tb: { h: ['操作', '失效范围'], r: [
            ['`vector` 扩容（push_back 超 capacity）', '**全部**迭代器、指针、引用'],
            ['`vector` 中间插入/删除', '插入点之后全部'],
            ['`map` / `set` 插入', '不失效'],
            ['`map` / `set` 删除', '只失效被删的那个']
          ] } },
          { tip: '`for (auto x : v) v.erase(...)` 是错的——范围 for 内部用的迭代器已经失效，行为未定义。要删就用上面的 while 写法。' }
        ]
      },
      {
        t: '9.5 常用算法',
        b: [
          { tb: { h: ['算法', '作用', '头文件'], r: [
            ['`sort(b, e)`', '升序排序', '`<algorithm>`'],
            ['`sort(b, e, greater<int>())`', '降序排序', '`<functional>`'],
            ['`reverse(b, e)`', '反转', '`<algorithm>`'],
            ['`find(b, e, x)`', '查找，返回迭代器', '`<algorithm>`'],
            ['`count(b, e, x)`', '计数', '`<algorithm>`'],
            ['`max_element / min_element`', '最值，返回迭代器', '`<algorithm>`'],
            ['`accumulate(b, e, 0)`', '求和', '`<numeric>`'],
            ['`unique(b, e)`', '去重（要先排序）', '`<algorithm>`']
          ] } },
          { code: `vector<int> v = {3, 1, 2};
sort(v.begin(), v.end());                  // 1 2 3
sort(v.begin(), v.end(), greater<int>());  // 3 2 1
int s = accumulate(v.begin(), v.end(), 0); // 6`, cap: '实例：三个最常用' },
          { tip: '`sort` 需要**随机访问迭代器**，所以 `list` 不能用，得调成员函数 `lst.sort()`。这是常考的一道判断题。' }
        ]
      },
      {
        t: '9.6 lambda（C++11）',
        b: [
          { code: `sort(v.begin(), v.end(), [](int a, int b) { return a > b; });

int sum = 0;
for_each(v.begin(), v.end(), [&](int x) { sum += x; });   // [&] 按引用捕获`, cap: '实例：排序与累加' },
          { p: '捕获列表：`[]` 不捕获、`[&]` 全部按引用、`[=]` 全部按值、`[&sum]` 只按引用捕获 sum。写算法题时 `[&]` 最常用。' }
        ]
      }
    ]
  },
  {
    id: 'k10', group: 'g4', title: '异常、文件与预处理', level: '常考',
    tags: ['try/catch', 'fstream', '宏陷阱', '头文件保护'],
    question: "读一串整数时，循环应该在哪里停？",
      summary: "把读取操作放进循环条件。只有成功取得一个整数，才进入循环体处理它；文件输入也可以使用同样的写法。",
      example: {"code": "// 输入：2 3 x\nint value, sum = 0;\nwhile (std::cin >> value) {\n    sum += value;\n}\nstd::cout << sum;", "output": "5", "why": "前两次读取成功，sum 依次变为 2 和 5。读到 x 时整数提取失败，循环随即结束。"},
    sections: [
      {
        t: '10.1 异常',
        b: [
          { code: `try {
    if (n < 0) throw runtime_error("n 不能为负");
    cout << 100 / n;
} catch (const runtime_error& e) {      // 按引用捕获
    cout << "出错：" << e.what();
} catch (...) {                          // 兜底，捕获所有
    cout << "未知异常";
}`, cap: '实例：try / throw / catch' },
          { ul: [
            '`throw` 抛出，`catch` 按类型匹配，`catch(...)` 兜底',
            '**栈展开**：抛出后，沿途的局部对象会正常析构（这就是为什么要有 RAII）',
            '按 `const T&` 捕获，避免拷贝，也避免对象切片',
            '不要用异常控制正常流程（慢，而且难读）'
          ] },
          { tip: '`catch (Exception e)` 按值捕获会发生**切片**：派生类异常被当成基类处理，`what()` 返回基类版本。必须写 `catch (const Exception& e)`。' }
        ]
      },
      {
        t: '10.2 文件读写',
        b: [
          { code: `#include <fstream>

ofstream fout("data.txt");            // 默认覆盖（trunc）
fout << "hello" << endl;
fout.close();

ofstream app("data.txt", ios::app);   // 追加

ifstream fin("data.txt");
if (!fin) { cerr << "打开失败"; }      // 一定要判断

string line;
while (getline(fin, line)) cout << line << endl;`, cap: '实例：读写的标准骨架' },
          { tb: { h: ['模式', '含义'], r: [
            ['`ios::in`', '读（ifstream 默认）'],
            ['`ios::out`', '写（ofstream 默认，会清空）'],
            ['`ios::app`', '追加到末尾'],
            ['`ios::binary`', '二进制模式'],
            ['`ios::trunc`', '打开时清空']
          ] } },
          { tip: '**不要写 `while (!fin.eof())`**。`eof` 标志要等读失败之后才置位，所以循环会多跑一次，最后一行被处理两遍。正确写法是 `while (fin >> x)` 或 `while (getline(fin, line))`。' }
        ]
      },
      {
        t: '10.3 宏与预处理',
        b: [
          { code: `#define MAX(a, b) ((a) > (b) ? (a) : (b))   // 参数和整体都加括号

#define SQ(x) x * x
cout << SQ(1 + 2);      // 1 + 2 * 1 + 2 = 5，不是 9`, cap: '实例：带参宏的经典陷阱' },
          { key: '带参宏是**纯文本替换**，不是函数调用。所有参数和整体都必须加括号。C++ 里优先用 `inline` 函数或 `constexpr`，有类型检查。' },
          { p: '`#define N 100` 定义常量；`#undef N` 取消。宏没有类型、没有作用域、调试时看不到——这三点就是它被现代 C++ 抛弃的原因。' }
        ]
      },
      {
        t: '10.4 头文件与命名空间',
        b: [
          { code: `// 方式一：头文件保护（标准做法）
#ifndef MY_H
#define MY_H
// ... 声明
#endif

// 方式二：非标准但所有主流编译器都支持
#pragma once`, cap: '实例：防止头文件重复包含' },
          { code: `namespace math {
    int add(int a, int b) { return a + b; }
}
math::add(1, 2);          // 用 :: 访问

using namespace std;      // 只建议写在 .cpp 里`, cap: '实例：命名空间' },
          { tip: '`#include <...>` 先找系统目录；`#include "..."` 先找当前目录。自己写的头文件用双引号，标准库用尖括号。' },
          { tip: '**绝对不要在头文件里写 `using namespace std;`**。任何 include 了它的文件都会被污染，很容易和别人的 `count`、`distance` 撞名。' }
        ]
      }
    ]
  },
  {
    id: 'k11', group: 'g5', title: '高频陷阱速查', level: '考前必看',
    tags: ['判断题', '单选', '改错'],
    question: "字符串里有几个字符，又占几个字节？",
      summary: "先遮住答案，自己算一遍。遇到拿不准的地方，再按下面的小节找到对应规则。",
      example: {"code": "char word[] = \"cat\";\nstd::cout << sizeof(word) << ' ' << std::strlen(word);", "output": "4 3", "why": "数组还要存放结尾的空字符，所以占 4 字节。strlen 数到空字符就停止，得到 3；使用 std::strlen 需要包含 <cstring>。"},
    sections: [
      {
        t: '11.1 语法与类型（8 条）',
        b: [
          { tb: { h: ['写法', '结果', '为什么'], r: [
            ['`sizeof(\'a\')`', 'C 里 4，C++ 里 1', 'C 的字符常量是 int'],
            ['`-1 > 0u`', '**真**', '有符号被转成无符号'],
            ['`1 / 2`', '0', '整数除法截断'],
            ['`-7 % 3`', '-1', '取模符号跟被除数'],
            ['`if (a = b)`', '能编译', '赋值表达式有值'],
            ['`a[5] = 1`（a 长度 5）', '能编译', '数组不检查越界'],
            ['`sizeof(a)` 在函数内', '指针大小', '数组退化成指针'],
            ['`char s[]="abc"`', 'strlen 3 / sizeof 4', '末尾有 `\\0`']
          ] } }
        ]
      },
      {
        t: '11.2 指针与内存（6 条）',
        b: [
          { tb: { h: ['写法', '结果', '为什么'], r: [
            ['`const int* p`', '内容不可改，指针可改', 'const 在 `*` 左边'],
            ['`int* const p`', '指针不可改，内容可改', 'const 在 `*` 右边'],
            ['`int& r;`', '**编译错误**', '引用必须初始化'],
            ['`new int[10]` 配 `delete`', 'UB', '必须 `delete[]`'],
            ['`delete p` 两次', 'UB', '同一块内存不能释放两次'],
            ['`p + 1`（int*）', '地址 +4', '按元素大小移动']
          ] } }
        ]
      },
      {
        t: '11.3 类与继承（8 条）',
        b: [
          { tb: { h: ['写法', '结果', '为什么'], r: [
            ['成员初始化顺序', '按**声明**顺序', '不是初始化列表顺序'],
            ['构造顺序', '基类 → 成员 → 自身', '析构完全相反'],
            ['基类析构非 virtual', '派生部分不析构', '资源泄漏'],
            ['派生类同名函数', '隐藏基类所有重载', '要 `using Base::f;`'],
            ['动态绑定条件', '指针/引用 + virtual', '缺一不可'],
            ['构造/析构中调虚函数', '不多态', '对象还没构造完'],
            ['按值传基类对象', '对象切片', '派生部分丢失'],
            ['`operator<<`', '必须非成员', '左操作数是 ostream']
          ] } }
        ]
      },
      {
        t: '11.4 STL 与工程（6 条）',
        b: [
          { tb: { h: ['写法', '结果', '为什么'], r: [
            ['`for (auto x : v) v.erase(...)`', 'UB', '迭代器已失效'],
            ['`list` 用 `sort(v.begin(), v.end())`', '编译错误', '需要随机访问迭代器'],
            ['`map["new"]` 查不存在的 key', '**插入**默认值', '查找要用 `find`/`count`'],
            ['`#define SQ(x) x*x` 传 `1+2`', '5', '文本替换，缺括号'],
            ['`while (!fin.eof())`', '多处理一次', 'eof 在读失败后才置位'],
            ['`s.find(x) < 0`', '**永远为假**', '返回值是无符号数，不可能小于 0']
          ] } }
        ]
      },
      {
        t: '11.5 最后三句提醒',
        b: [
          { key: '**看到 `sizeof` 先想「是不是在函数里」。** 数组一进函数就退化成指针，这个坑每年都有人踩。' },
          { key: '**看到 `virtual` 先想「是不是通过指针/引用调用」。** 不是的话，多态不成立，答案就是静态绑定。' },
          { key: '**看到「输出结果」题，先在纸上把构造/析构顺序写一遍。** 别在脑子里模拟，一定会漏。' }
        ]
      }
    ]
  }
);
