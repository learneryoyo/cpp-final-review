# -*- coding: utf-8 -*-
PAPER = {
 "id": "p2526mid1",
 "title": "2025–2026 期中 · 第一套",
 "year": "2025–2026",
 "term": "期中",
 "kind": "期中真题",
 "duration": 90,
 "tags": ["类与对象", "函数", "数组", "字符串"],
 "note": "机考题型：判断 + 单选 + 程序片段补全 + 编程",
 "source": "25-26_高级语言程序设计A(C++)期中试卷.pdf",
 "sections": [
  {"title": "一、判断题", "type": "judge", "score": 1, "questions": [
   {"stem": "函数参数传递时，使用引用传递可以避免拷贝大的对象。", "answer": "T",
    "analysis": r"""引用是别名，形参不产生副本；再配合 const 既省拷贝又防误改。""" },
   {"stem": "类的成员初始化列表必须在构造函数体执行前完成初始化。", "answer": "T",
    "analysis": r"""初始化列表先于函数体执行，这也是 const 成员、引用成员只能在这里初始化的原因。""" },
   {"stem": "结构体不能继承其他类或结构体。", "answer": "F",
    "analysis": r"""C++ 中 struct 与 class 只差默认访问权限，struct 同样可以继承，也能有成员函数、虚函数。""" },
   {"stem": "类的友元函数是类的成员函数。", "answer": "F",
    "analysis": r"""友元函数是「有特权的外部函数」，不是成员函数，没有 this 指针。""" },
   {"stem": "函数内定义的静态局部变量只在第一次调用时初始化。", "answer": "T",
    "analysis": r"""静态局部变量存放在静态区，程序运行期间只初始化一次，之后跨调用保持值。""" },
   {"stem": "switch 语句中的 default 段，只能放在 switch 语句的末尾，不能放在开头或中间。", "answer": "F",
    "analysis": r"""default 可以放在任意位置，只是匹配时会跳过去执行；放在中间时注意 fallthrough。""" },
   {"stem": "函数原型声明时可以省略形参名，只保留参数类型。", "answer": "T",
    "analysis": r"""`double fun(int, double);` 合法，声明只需类型，定义才需要形参名。""" },
   {"stem": "默认形参只能出现在函数定义中，并且有默认参数的形参必须位于参数列表的最后。", "answer": "F",
    "analysis": r"""前半句错：默认形参通常写在声明里（同一作用域只能给一次默认值）；后半句对，带默认值的参数必须在右侧。""" },
   {"stem": "移位运算在移位操作中，所移出的空位需要补 0。", "answer": "F",
    "analysis": r"""无符号数左移补 0；右移补什么取决于实现/符号位，有符号负数右移一般是算术右移（补符号位）。说「都需要补 0」是错的。""" },
   {"stem": "类的 const 对象只能调用 const 成员函数。", "answer": "T",
    "analysis": r"""常对象的 this 是 `const T*`，非 const 成员函数无法绑定，所以只能调常成员函数。""" },
  ]},

  {"title": "二、单选题", "type": "single", "score": 1.5, "questions": [
   {"stem": "若有如下定义，以下哪项描述是正确的？",
    "code": r"""char str[] = "hello";
string s(str);""",
    "options": ["s 和 str 共享内存", "修改 str 会影响 s", "s 是动态分配的字符串对象", "s 的内容不可变"],
    "answer": "C",
    "analysis": r"""`string s(str)` 是按字符数组内容构造一个新的 string 对象，内部自行管理内存，与 str 不共享。""" },
   {"stem": "前向引用声明主要用于解决什么问题？",
    "options": ["循环依赖", "内存泄漏", "名称冲突", "函数重载"],
    "answer": "A",
    "analysis": r"""两个类互相引用（A 里有 B*，B 里有 A*）时，先声明 `class B;` 打破循环依赖。""" },
   {"stem": "执行以下程序段后，变量 a，b，c 的值分别为？",
    "code": r"""int x = 10, y = 9;
int a, b, c;
a = (--x == y++) ? --x : ++y;
b = x++;
c = y;""",
    "options": ["a = 9, b = 9, c = 9", "a = 8, b = 8, c = 10", "a = 9, b = 10, c = 9", "a = 9, b = 10, c = 11"],
    "answer": "B",
    "analysis": r"""`--x`→9，`y++` 以 9 比较后 y=10，条件成立；再 `--x`→8 赋给 a；`b=x++` 得 8、x 变 9；c=10。""" },
   {"stem": r"""若定义 `string str;`，当执行 `cin >> str;` 时，从键盘输入 `C++ is my favorite language!`，则 str = ？""",
    "options": ["C++ is my favorite language!", "C++", "C++ is", "C++ is my favorite language"],
    "answer": "B",
    "analysis": r"""`cin >>` 以空白（空格、制表、换行）为分隔，只读第一个单词。要读整行用 `getline(cin, str)`。""" },
   {"stem": "为了避免在嵌套的条件语句 if-else 中产生二义性，C++ 语言规定：else 子句总是与（ ）配对。",
    "options": ["缩排位置相同的 if", "同一行上的 if", "其之后最近的 if", "其之前最近的 if"],
    "answer": "D",
    "analysis": r"""悬挂 else 问题：else 与它之前最近的、尚未配对的 if 结合。""" },
   {"stem": "执行以下代码后，输出结果正确的是？",
    "code": r"""int a = 2, b = 3;
printf(a > b ? "**&&a=%d" : "##++b=%d", a, b);""",
    "options": ["输出格式不正确", "输出为：**&&a=2", "输出为：##++b=2", "输出为：##++b=3"],
    "answer": "C",
    "analysis": r"""条件为假取 `"##++b=%d"` 作格式串，`%d` 对应第一个可变参数 a=2，所以输出 `##++b=2`；b 并没有自增，只是字符串里有 `++` 字样。""" },
   {"stem": "以下程序的输出结果是？",
    "code": r"""#include <iostream>
using namespace std;
int i;
int main()
{
    i = 4;
    {
        int i;
        i = 3;
        cout << i << "\t";
    }
    cout << i << endl;
    return 0;
}""",
    "options": ["3 3", "3 4", "4 3", "4 4"],
    "answer": "B",
    "analysis": r"""内层花括号里定义的是局部 i，遮蔽了全局 i；出块后 `cout << i` 又用回全局的 4。""" },
   {"stem": "以下正确的函数声明形式是？",
    "options": ["double fun(int x, int y)", "double fun(int x; int y)", "double fun(int x, int y);", "double fun(int x, y);"],
    "answer": "C",
    "analysis": r"""声明要有分号、参数用逗号分隔、每个参数都要写类型。""" },
   {"stem": "下列哪个标识符是合法的？",
    "options": ["3to4", "COUT", "PI_3.14", "const"],
    "answer": "B",
    "analysis": r"""标识符只能由字母、数字、下划线组成且不以数字开头，不能是关键字。`COUT` 大小写与 cout 不同，是合法标识符。""" },
   {"stem": "程序如下，fun 函数的返回值类型和 x 的值分别是？",
    "code": r"""int fun() {
    ......
    return 3.14;
}
int main() {
    double x = fun();
    ......
}""",
    "options": ["int，3.14", "int，3", "double，3.14", "double，3"],
    "answer": "B",
    "analysis": r"""函数返回类型是 int，`return 3.14` 会先截断成 3，再赋值给 double 的 x，得到 3。""" },
   {"stem": "注释是程序的重要组成部分，关于 C++ 的注释方式，正确的是？",
    "options": ["使用 \" ' \" 开始注释", "使用 \" <!--……--> \" 进行注释",
                "\" /*……*/ \" 的有效范围只有一行，\" // \" 的有效范围可以跨越多行",
                "\" // \" 的有效范围只有一行，\" /*……*/ \" 的有效范围可以跨越多行"],
    "answer": "D",
    "analysis": r"""`//` 到行末；`/* */` 可跨行（但不能嵌套）。""" },
   {"stem": r"""假设有如下的定义 `int m=n=a=b=4;`，则执行表达式 `(m=a>b)&&(n=a>=b)` 后，m、n 的值分别为？""",
    "options": ["0 1", "0 4", "4 0", "4 4"],
    "answer": "B",
    "analysis": r"""`a>b` 为假，m=0；`&&` 左侧为假发生短路，右侧不执行，n 保持 4。""" },
   {"stem": r"""若定义 `const int N = 10;`，下列哪项操作是合法的？""",
    "options": ["int arr[N];", "N = 20;", "cin >> N;", "cin >> &N;"],
    "answer": "A",
    "analysis": r"""const 常量可作数组长度；B、C 试图修改常量，D 也非法（不能取常量的地址去读入）。""" },
   {"stem": "下列语句不正确的是？",
    "options": ["const int buffer = 256;", "const int temp;", "const double *point;", "double* const pt = new double(5.5);"],
    "answer": "B",
    "analysis": r"""const 变量定义时必须初始化，B 缺初值。""" },
   {"stem": "下列哪个表达式的结果不是左值？",
    "options": ["x + y", "a[i]", "*p", "func()"],
    "answer": "A",
    "analysis": r"""`x+y` 是临时值；`a[i]`、`*p` 是左值；`func()` 返回引用时才是左值。""" },
   {"stem": "若要从字符串读取内容，应使用哪个类？",
    "options": ["istringstream", "ostringstream", "stringstream", "以上 A 和 C"],
    "answer": "D",
    "analysis": r"""`istringstream` 专做输入；`stringstream` 既能读也能写，所以 A 和 C 都可以。""" },
   {"stem": "关于 switch 语句的描述，错误的是？",
    "options": ["表达式类型可以是 char", "每个 case 标签必须唯一", "必须包含 default 分支", "可以嵌套使用 if-else"],
    "answer": "C",
    "analysis": r"""default 分支可以省略。""" },
   {"stem": "下列关于全局变量的描述错误的是？",
    "options": ["默认初始化为 0", "生命周期从声明开始贯穿整个程序", "可以通过 extern 跨文件访问", "全局变量的数据存储在堆区"],
    "answer": "D",
    "analysis": r"""全局变量在静态存储区（数据段/BSS 段），不在堆区。""" },
   {"stem": "函数重载时，编译器区分对应函数的依据，不包括以下哪项？",
    "options": ["参数数量不同", "参数类型不同", "参数顺序不同", "返回类型不同"],
    "answer": "D",
    "analysis": r"""返回类型不参与重载决议。""" },
   {"stem": "假设有如下的定义，则执行以下语句 `y = x++` 后，变量 x 和 y 的值分别为？",
    "code": r"""int x = 8;
int y = 9;""",
    "options": ["8 8", "8 9", "9 8", "9 9"],
    "answer": "C",
    "analysis": r"""后置自增先把旧值 8 赋给 y，再让 x 变成 9。""" },
  ]},

  {"title": "三、程序片段编程题", "type": "code", "score": 5, "questions": [
   {"stem": r"""**二维数组转置并求主对角线之和**

补全下面程序中的空白：`transposeAndSumDiagonal()` 把 matrix 行列转置后存入 result，并返回主对角线元素之和。

样例输出：
```
Transposed Matrix:
1 4 7
2 5 8
3 6 9
Diagonal Sum: 15
```""",
    "code": r"""int transposeAndSumDiagonal(int matrix[][3], int result[][3], int size) {
    int sum = 0;
    for (int i = 0; i < size; ++i)
        for (int j = 0; j < size; ++j) {
            result[j][i]=matrix[i][j];      // 空1
        if (i == j)
            sum+=matrix[i][j];              // 空2
        }
    return sum;                             // 空3
}

bool validateSize(int size) {
    if (size <= 0 || size > 10) {
        cout << "Invalid matrix size" << endl;
        return false;                       // 空4
    }
    return true;                            // 空5
}""",
    "answer": r"""空1：result[j][i] = matrix[i][j];
空2：sum += matrix[i][j];
空3：return sum;
空4：return false;
空5：return true;""",
    "analysis": r"""转置就是行列下标互换；主对角线是 `i == j` 的位置。注意空2 在外层 for 的 `if (i==j)` 里只累加一次对角线元素。"""},

   {"stem": r"""**字符串流处理 + 单词统计**

用 `istringstream` 分割单词，统计单词总数与最长单词长度；把除字母和空格外的字符替换成下划线。

样例：输入 `Good luck to all classmates!` → `Total words: 5`、`Max length: 11`""",
    "code": r"""void countWords(const string& text, int& total, long unsigned int& maxLength)
{
    istringstream iss(text);
    string word;
    total = 0;
    maxLength = 0;
    while (iss >> word)
    {
        if (!isAlphaWord(word))
        {
            word=processText(word);         // 空1
        }
        ++total;
        if (word.length() > maxLength)
            maxLength=word.length();        // 空2
    }
}

bool isAlphaWord(const string& word)
{
    for (char c : word)
        if (!isalpha(c))
            return false;                   // 空3
    return true;
}

string processText(const string& input)
{
    string cleaned;
    for (char c : input)
        if ((isalnum(c) || c == ' ') && !isdigit(c))
            cleaned+=c;                     // 空4
        else
            cleaned+='_';                   // 空5
    cout << "Cleaned Text: " << cleaned << endl;
    return cleaned;
}""",
    "answer": r"""空1：word = processText(word);
空2：maxLength = word.length();
空3：return false;
空4：cleaned += c;
空5：cleaned += '_';""",
    "analysis": r"""`iss >> word` 按空白切词；`isAlphaWord` 全字母返回 true，否则 false；清洗时保留字母，其它（含数字、标点）一律换成 `_`。注意 maxLength 要用 `word.length()` 而不是 word 本身。"""},
  ]},

  {"title": "四、编程题", "type": "code", "score": 10, "questions": [
   {"stem": r"""**设计日期类 Date**

数据成员 `year`、`month`、`day`；构造函数接收年月日；`toText()` 返回 `"2024-11-14"` 形式的字符串；`nextDay()` 返回后一天的 Date；`prevDay()` 返回前一天的 Date。

样例：输入 `1979 1 16` → `Date:1979-1-16,Next Day:1979-1-17,Prev Day:1979-1-15`
闰年规则：四年一闰，百年不闰，四百年又闰。""",
    "answer": r"""#include <iostream>
#include <string>
using namespace std;

class Date {
    int year, month, day;
    static bool isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }
    static int daysIn(int y, int m) {
        static const int d[] = {0,31,28,31,30,31,30,31,31,30,31,30,31};
        return (m == 2 && isLeap(y)) ? 29 : d[m];
    }
public:
    Date(int y = 0, int m = 1, int d = 1) : year(y), month(m), day(d) {}
    string toText() const {
        return to_string(year) + "-" + to_string(month) + "-" + to_string(day);
    }
    Date nextDay() const {
        Date t = *this;
        if (++t.day > daysIn(t.year, t.month)) {
            t.day = 1;
            if (++t.month > 12) { t.month = 1; ++t.year; }
        }
        return t;
    }
    Date prevDay() const {
        Date t = *this;
        if (--t.day == 0) {
            if (--t.month == 0) { t.month = 12; --t.year; }
            t.day = daysIn(t.year, t.month);
        }
        return t;
    }
};""",
    "analysis": r"""关键是把「每月天数」抽成函数，闰年只在 2 月生效。nextDay 先加天后判断进位；prevDay 先减天，减到 0 就退到上个月的最后一天（注意上个月天数要用退位后的年月算）。"""},

   {"stem": r"""**使用栈检测括号是否匹配**

检查字符数组中的 `()`、`[]`、`{}` 是否成对且嵌套正确，输出 `Balanced` 或 `Not Balanced`。

样例：输入 `{()}[]` → 输出 `Balanced`""",
    "answer": r"""#include <iostream>
#include <stack>
#include <cstring>
using namespace std;

bool isBalanced(char expr[]) {
    stack<char> st;
    for (int i = 0; expr[i] != '\0'; ++i) {
        char c = expr[i];
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else if (c == ')' || c == ']' || c == '}') {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{'))
                return false;
        }
    }
    return st.empty();
}""",
    "analysis": r"""左括号入栈；右括号出栈时检查类型是否配对；最后栈必须为空。三个易错点：右括号来时栈已空、类型不匹配、扫完后栈里还有残留。"""},

   {"stem": r"""**接雨水**

给定 12 个非负整数表示柱子高度（宽度 1），计算下雨后能接住多少雨水。
样例：`0 1 0 2 1 0 1 3 2 1 2 1` → `6`""",
    "answer": r"""#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int h[12];
    for (int i = 0; i < 12; ++i) cin >> h[i];
    int water = 0;
    for (int i = 1; i < 11; ++i) {
        int left = *max_element(h, h + i);        // 左边最高
        int right = *max_element(h + i + 1, h + 12); // 右边最高
        int level = min(left, right);
        if (level > h[i]) water += level - h[i];
    }
    cout << water << endl;
    return 0;
}""",
    "analysis": r"""每个位置能存的水 = `min(左边最高, 右边最高) - 自身高度`（为负则 0）。双指针可优化到 O(n)：维护 leftMax/rightMax，谁小移动谁。"""},

   {"stem": r"""**大数乘法**

计算两个最长十位的十进制正整数的乘积并输出。
样例：`1234567890 9876543210` → `12193263111263526900`""",
    "answer": r"""#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    vector<int> r(a.size() + b.size(), 0);
    for (int i = (int)a.size() - 1; i >= 0; --i)
        for (int j = (int)b.size() - 1; j >= 0; --j)
            r[i + j + 1] += (a[i] - '0') * (b[j] - '0');
    for (int k = (int)r.size() - 1; k > 0; --k) {
        r[k - 1] += r[k] / 10;
        r[k] %= 10;
    }
    int p = 0;
    while (p < (int)r.size() - 1 && r[p] == 0) ++p;
    for (; p < (int)r.size(); ++p) cout << r[p];
    cout << endl;
    return 0;
}""",
    "analysis": r"""竖式乘法：`r[i+j+1] += a[i]*b[j]`，再从后往前统一进位，最后跳过前导 0。十位数相乘会超过 long long 的 19 位安全范围吗？——两个 10 位数乘积最多 20 位，long long 装不下，所以必须用字符串/数组。"""},

   {"stem": r"""**删除重复字符**

实现 `int DeleteSame(char *oldstr, char *newstr);`：删除 oldstr 中重复出现的字符，只保留首次出现的，结果存入 newstr，返回被删除的字符个数（字符串最长 49）。

样例：`helloC++` → 输出 `heloC+`，删除 2 个""",
    "answer": r"""#include <iostream>
using namespace std;

int DeleteSame(char *oldstr, char *newstr) {
    bool seen[256] = {false};
    int k = 0, removed = 0;
    for (int i = 0; oldstr[i] != '\0'; ++i) {
        unsigned char c = (unsigned char)oldstr[i];
        if (!seen[c]) { seen[c] = true; newstr[k++] = oldstr[i]; }
        else ++removed;
    }
    newstr[k] = '\0';
    return removed;
}""",
    "analysis": r"""用 256 个桶标记「这个字符出现过没有」，一次遍历即可；`unsigned char` 避免负下标。注意 newstr 要手动补 `'\0'`。"""},
  ]},
 ],
}
