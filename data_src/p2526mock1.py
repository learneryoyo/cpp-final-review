# -*- coding: utf-8 -*-
PAPER = {
 "id": "p2526mock1",
 "title": "2025–2026 期末 · 模拟卷一",
 "year": "2025–2026",
 "term": "期末",
 "kind": "模拟卷",
 "duration": 120,
 "tags": ["综合", "继承多态", "运算符重载", "文件"],
 "note": "判断 / 单选 / 多选 / 程序填空 / 编程，覆盖面最广",
 "source": "25-26第一套模拟卷_高级语言程序设计A(C++).pdf",
 "sections": [
  {"title": "一、判断题", "type": "judge", "score": 2, "questions": [
   {"stem": "在多重继承中，如果两个基类都有一个同名的虚函数，派生类必须重写（覆盖）这个函数，否则会产生二义性错误。",
    "answer": "F",
    "analysis": r"""两个基类有同名虚函数时，派生类不重写只是产生「二义性」的调用歧义（需用 `A::f()` 限定），并不会编译错误，也不是「必须」重写。若确实要统一接口，才用 `using A::f;` 或重写。""" },
   {"stem": r"""对于 `std::string` 类型的变量 s，执行 `s.substr(1, 3)` 后，返回的是从下标为 1 的字符开始，长度为 3 的子串。""",
    "answer": "T", "analysis": r"""`substr(pos, count)` 的第二个参数是长度不是结束下标。""" },
   {"stem": "如果派生类的析构函数是虚函数，那么基类的析构函数也必须是虚函数，否则会导致编译错误。",
    "answer": "F",
    "analysis": r"""不构成编译错误。正确说法是：基类析构函数应为虚函数，否则通过基类指针 delete 派生类对象时行为未定义。""" },
   {"stem": r"""在 C++ 中，`NULL` 和 `nullptr` 是完全等价的，可以随意互换使用，且 `nullptr` 的类型是 `void*`。""",
    "answer": "F",
    "analysis": r"""`nullptr` 的类型是 `std::nullptr_t`，不是 `void*`；`NULL` 通常是整数 0 的宏，重载决议时可能选中 `int` 版本，二者不等价。""" },
   {"stem": r"""在 C++ 中，表达式 `5 / 2` 的结果是 2.5。""",
    "answer": "F", "analysis": r"""两个操作数都是 int，做整数除法得 2。要 2.5 需写 `5 / 2.0`。""" },
  ]},

  {"title": "二、单选题", "type": "single", "score": 2, "questions": [
   {"stem": "以下关于函数声明和定义的说法，错误的是（ ）。",
    "options": ["函数声明通常放在头文件或主函数之前，用于告诉编译器函数的名字、返回类型和参数列表。",
                "函数定义包含了函数的具体实现（函数体）。",
                "如果函数定义写在主函数 main 之前，可以省略函数声明。",
                "函数声明和函数定义的参数列表可以不一致，编译器会自动匹配。"],
    "answer": "D",
    "analysis": r"""声明与定义的参数列表必须一致（默认参数除外），否则视为不同函数或直接报错。""" },
   {"stem": "关于函数的返回值，下列描述正确的是（ ）。",
    "options": ["一个函数可以有多个 return 语句，但只能返回一个值（除非使用结构体或引用等特殊手段）。",
                "如果函数的返回类型是 void，则函数体内不能出现 return 语句。",
                "函数返回值的类型由 return 语句中表达式的类型决定，与函数定义的返回类型无关。",
                "函数执行完所有语句后，如果不写 return，默认返回 0。"],
    "answer": "A",
    "analysis": r"""void 函数可以写 `return;`（不带值）；返回类型由声明决定，return 表达式会被转换；非 void 函数不写 return 是未定义行为，不是「默认 0」。""" },
   {"stem": "若希望在函数内部修改实参的值，应使用哪种参数传递方式？（ ）",
    "options": ["值传递", "指针传递", "引用传递", "B 和 C 都可以"],
    "answer": "D",
    "analysis": r"""指针和引用都能让函数改到实参，区别只是语法与是否可为空。""" },
   {"stem": "关于「值传递」，下列说法正确的是（ ）。",
    "options": ["形参是实参的别名，对形参的操作就是对实参的操作。",
                "形参是实参的拷贝，修改形参不会影响实参的值。",
                "形参是指向实参地址的指针。",
                "值传递比引用传递效率更高，因为不需要创建副本。"],
    "answer": "B",
    "analysis": r"""值传递要构造副本，大对象时代价高，所以常用 `const T&`。""" },
   {"stem": "关于函数重载的描述，下列错误的是（ ）。",
    "options": ["重载函数的函数名必须相同。",
                "重载函数的参数列表（参数个数、类型或顺序）必须不同。",
                "重载函数的返回类型必须不同。",
                "函数重载允许使用相同的函数名来处理不同类型或数量的数据。"],
    "answer": "C",
    "analysis": r"""仅返回类型不同不构成重载，会报「重定义」。""" },
  ]},

  {"title": "三、多选题", "type": "multi", "score": 2, "questions": [
   {"stem": "下列关于抽象类和接口的描述，正确的是？",
    "options": ["包含纯虚函数的类是抽象类，不能直接实例化对象。",
                "抽象类的派生类如果不实现所有的纯虚函数，该派生类仍然是抽象类。",
                "通过定义只包含纯虚函数的类来实现类似「接口」的机制。",
                "纯虚函数的定义形式是 virtual void func() {}。"],
    "answer": "ABC",
    "analysis": r"""纯虚函数写法是 `virtual void func() = 0;`，D 给的是空实现的普通虚函数，所以 D 错。""" },
   {"stem": "下列哪些情况会导致编译器合成默认的构造函数？",
    "options": ["类中包含一个 const 数据成员。",
                "类中包含一个没有默认构造函数的类类型成员。",
                "类的基类没有默认构造函数。",
                "类中定义了析构函数。"],
    "answer": "BC",
    "analysis": r"""B、C 时编译器需要合成默认构造却无法完成初始化，于是报错（更准确地说：需要合成但被定义为 delete）。有 const 成员只要在初始化列表里给值就行；定义析构函数不影响默认构造的合成。""" },
   {"stem": "关于静态成员（static），下列叙述正确的是？",
    "options": ["静态数据成员必须在类外进行定义和初始化。",
                "静态成员函数可以直接访问类中的非静态数据成员。",
                "静态成员函数没有 this 指针。",
                "静态数据成员不属于某个具体的对象，而是属于整个类。"],
    "answer": "ACD",
    "analysis": r"""静态成员函数没有 this，因此不能直接访问非静态成员，B 错。C++17 起可用 `inline static int x = 0;` 在类内定义。""" },
   {"stem": "下列关于常量（const）和引用的叙述中，正确的是？",
    "options": ["const 数据成员只能通过构造函数的初始化列表进行初始化。",
                "常对象只能调用常成员函数，不能调用普通的成员函数。",
                "引用在定义时必须初始化，且一旦绑定就不能再指向其他变量。",
                "指针常量（如 int* const p）定义后，其指向的地址可以改变，但指向的内容不能改变。"],
    "answer": "ABC",
    "analysis": r"""`int* const p` 是「指针本身是常量」：地址不能改，内容可以改，D 说反了。""" },
   {"stem": "下列关于运算符重载的叙述中，错误的是？",
    "options": ["运算符重载可以改变运算符的优先级和结合性。",
                "可以通过友元函数重载赋值运算符 =。",
                "下标运算符 [] 只能作为类的成员函数重载。",
                "重载的运算符必须至少有一个操作数是用户自定义类型（类类型）。"],
    "answer": "AB",
    "analysis": r"""优先级和结合性固定不变；`=`、`[]`、`()`、`->` 必须是成员函数，不能用友元重载。""" },
  ]},

  {"title": "四、程序填空题", "type": "code", "score": 4, "questions": [
   {"stem": r"""**main.cpp：形状选择与计算**

基于类的继承实现矩形、圆形的周长面积计算：键盘输入选择子类、判断输入是否合法、计算并输出、询问是否继续。请补齐注释提示的代码。""",
    "code": r"""int main() {
    char continueChar;
    do {
        Shape*shape=0;                      // 空1
        char shapeType;
        std::cout << "请选择形状类型 (R for Rectangle, C for Circle): ";
        std::cin >> shapeType;
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
        if (shapeType == 'R' || shapeType == 'r') {
            double width, height;
            while(true)                     // 空2
            {
                std::cout << "请输入矩形的长: ";
                std::cin>>height;           // 空3
                std::cout << "请输入矩形的宽: ";
                std::cin>>width;            // 空4
                if (width > height) { /* 提示重输 */ }
                else {
                    shape=new Rectangle(width,height);  // 空5
                    break;
                }
            }
        } else if (shapeType == 'C' || shapeType == 'c') {
            double radius;
            std::cout << "请输入圆形的半径: ";
            std::cin >> radius;
            shape=new Circle(radius);       // 空6
        } else { continue; }
        if (shape) {
            shape->display();
            delete shape;                   // 空7
        }
        std::cout<<"是否继续?(y for yes, n for no):"   // 空8
        std::cin >> continueChar;
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(),'\n');  // 空9
    } while (continueChar == 'y' || continueChar == 'Y');
    return 0;
}""",
    "answer": r"""空1：Shape* shape = 0;
空2：while (true)（或 while (1)）
空3：std::cin >> height;
空4：std::cin >> width;
空5：shape = new Rectangle(width, height);
空6：shape = new Circle(radius);
空7：delete shape;
空8：std::cout << "是否继续? (y for yes, n for no): ";
空9：std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');""",
    "analysis": r"""基类指针指向派生类对象（多态）；new 出来的对象必须 delete，否则内存泄漏。`cin.ignore(..., '\n')` 用来清掉输入缓冲区里残留的换行，否则下一次 `cin >> shapeType` 会直接读到换行。"""},

   {"stem": r"""**Shape.h：抽象类与两个派生类**

实现抽象类 Shape 及子类 Rectangle、Circle 对 Shape 的继承，并声明面积、周长的计算接口。""",
    "code": r"""class Shape {
public:
    // 纯虚函数：计算面积和周长
        virtual double getArea()=0;         // 空1
        virtual double getPerim()=0;        // 空2
    virtual void display() const = 0;
        virtual ~Shape(){}                  // 空3
};

class Rectangle: public Shape             // 空4
{
private:
    double width, height;
public:
          Rectangle();                  // 空5
          Rectangle(double w,double h); // 空6
          ~Rectangle(){}                // 空7
    double getWidth() const;
    double getHeight() const;
    void setWidth(double w);
    void setHeight(double h);
    double getArea()override;           // 空8
    double getPerim()override;          // 空9
    void display() const override;
};

class Circle:public Shape               // 空10
{
private:
    double radius;
public:
          Circle();                     // 空11
          Circle(double r);             // 空12
          ~Circle(){}                   // 空13
    double getRadius() const;
    void setRadius(double r);
        double getArea()override;       // 空14
        double getPerim()override;      // 空15
    void display() const override;
};""",
    "answer": r"""空1：virtual double getArea() const = 0;
空2：virtual double getPerim() const = 0;
空3：virtual ~Shape() {}
空4：class Rectangle : public Shape
空5：Rectangle();
空6：Rectangle(double w, double h);
空7：virtual ~Rectangle() {}
空8：double getArea() const override;
空9：double getPerim() const override;
空10：class Circle : public Shape
空11：Circle();
空12：Circle(double r);
空13：virtual ~Circle() {}
空14：double getArea() const override;
空15：double getPerim() const override;""",
    "analysis": r"""要点：① 纯虚函数 `= 0`；② 基类析构必须 virtual，派生类析构跟着写 virtual；③ 派生类用 `: public Shape` 公有继承；④ 重写时 `const` 必须与基类一致，否则是「隐藏」不是「重写」；⑤ 加 `override` 让编译器帮你检查签名。"""},
  ]},

  {"title": "五、编程题", "type": "code", "score": 15, "questions": [
   {"stem": r"""**cmd 图形化输出**

第一行 T 组测试；每组一行 `choice h w`，a 三角形 / b 矩形 / c 平行四边形，w 对三角形不用（0 占位）。

样例输入 `3 / a 5 0 / b 5 7 / c 5 7`，输出依次为 5 行三角形、5 行 7 星矩形、5 行 7 星平行四边形（每行左移一格）。""",
    "answer": r"""#include <iostream>
using namespace std;

int main() {
    int T; cin >> T;
    while (T--) {
        char ch; int h, w;
        cin >> ch >> h >> w;
        for (int i = 1; i <= h; ++i) {
            if (ch == 'a') {
                for (int j = 0; j < h - i; ++j) cout << ' ';
                for (int j = 0; j < 2 * i - 1; ++j) cout << '*';
            } else if (ch == 'b') {
                for (int j = 0; j < w; ++j) cout << '*';
            } else {
                for (int j = 0; j < h - i; ++j) cout << ' ';
                for (int j = 0; j < w; ++j) cout << '*';
            }
            cout << '\n';
        }
    }
    return 0;
}""",
    "analysis": r"""前导空格 = h-i，是这三种图形的共同规律；三角形星号数 = 2i-1。注意不要输出行尾空格。"""},

   {"stem": r"""**文件加密**

用一个字母串作密钥：先去重，再把字母表中其余字母反序追加，形成 26 个字母的替换表。

例：密钥 `feather` → 去重 `feathr` → 追加 `zyxwvusqponmlkjigdcb` → 得到

```
abcdefghijklmnopqrstuvwxyz
feathrzyxwvusqponmlkjigdcb
```

从标准输入读密钥，从 `encrypt.txt` 读内容（全小写），加密后写到 `output.txt`，非字母不处理。

样例：密钥 `feather`，文件内容 `c language is wonderful.` → `a ufqzjfzh xl gpqthmrju.`""",
    "answer": r"""#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string key;
    cin >> key;

    bool used[26] = {false};
    string tab;
    for (char c : key)
        if (!used[c - 'a']) { used[c - 'a'] = true; tab += c; }
    for (char c = 'z'; c >= 'a'; --c)
        if (!used[c - 'a']) tab += c;

    ifstream in("encrypt.txt");
    ofstream out("output.txt");
    char ch;
    while (in.get(ch)) {
        if (ch >= 'a' && ch <= 'z') out << tab[ch - 'a'];
        else out << ch;
    }
    return 0;
}""",
    "analysis": r"""用 `used[26]` 去重；剩余字母按 z→a 反序追加，正好凑满 26 个。加密时只替换 a–z，其它字符原样输出。`in.get(ch)` 能读到空格和换行，`>>` 不行。"""},

   {"stem": r"""**求两组整数的异或集**

读入两组整数（每组一行，元素不重复），合并后去掉两组都出现的元素，按从大到小输出。

样例：`5 1 4 32 8 7 9 -6` / `5 2 87 10 1` → `87 32 10 9 8 7 4 2 -6`""",
    "answer": r"""#include <iostream>
#include <set>
#include <sstream>
#include <string>
using namespace std;

int main() {
    set<int> A, B;
    string line;
    for (int k = 0; k < 2; ++k) {
        getline(cin, line);
        istringstream iss(line);
        int x;
        while (iss >> x) (k == 0 ? A : B).insert(x);
    }
    set<int> res;
    for (int x : A) if (!B.count(x)) res.insert(x);
    for (int x : B) if (!A.count(x)) res.insert(x);
    bool first = true;
    for (auto it = res.rbegin(); it != res.rend(); ++it) {
        if (!first) cout << ' ';
        cout << *it; first = false;
    }
    cout << endl;
    return 0;
}""",
    "analysis": r"""本质是集合对称差。用 `set` 自动有序去重，输出时用反向迭代器从大到小。读整行再 `istringstream` 切分，可以避免「不知道一行有几个数」的问题。"""},

   {"stem": r"""**字符位置统计**

输入字符串 str（≤30）和字符 ch，用指针查找 ch 出现的所有位置（区分大小写），位置之间空格分隔；不存在输出 `NULL`。

样例：`Shanghaijiaotongdaxue h` → `1 5`；`Helloworld @` → `NULL`""",
    "answer": r"""#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char str[64], ch;
    cin >> str >> ch;
    bool found = false;
    for (const char* p = str; *p; ++p) {
        if (*p == ch) {
            if (found) cout << ' ';
            cout << (p - str);      // 指针相减得到下标
            found = true;
        }
    }
    if (!found) cout << "NULL";
    return 0;
}""",
    "analysis": r"""题目要求「用指针」，核心是指针相减 `p - str` 得到下标。注意最后不要多输出换行（原题明确「输出后面无换行符」）。"""},

   {"stem": r"""**时间类 Time**

三个属性 hour、minute、second；用运算符重载实现 `>>`、`<<`、`+=`、`-=`、前置/后置 `++`、`--`（进位/借位到 24 小时制）。

依次输出：`time1 += (time2++)`、`time1 -= time2`、`++time2`、`time2 += (time1--)`、`--time1`、`time2 -= time1`

样例输入 `21 10 35` / `10 15 25` → 输出 `07:26:00` `21:10:34` `10:15:27` `07:26:01` `21:10:32` `10:15:29`""",
    "answer": r"""#include <iostream>
#include <iomanip>
using namespace std;

class Time {
    int h, m, s;
public:
    Time(int hh = 0, int mm = 0, int ss = 0) : h(hh), m(mm), s(ss) {}
    void norm() {                      // 归一化到 0~23:59:59
        int total = ((h * 60 + m) * 60 + s) % 86400;
        if (total < 0) total += 86400;
        h = total / 3600; m = total % 3600 / 60; s = total % 60;
    }
    int secs() const { return (h * 60 + m) * 60 + s; }

    friend istream& operator>>(istream& in, Time& t) { return in >> t.h >> t.m >> t.s; }
    friend ostream& operator<<(ostream& os, const Time& t) {
        os << setfill('0') << setw(2) << t.h << ':' << setw(2) << t.m << ':' << setw(2) << t.s;
        return os;
    }
    Time& operator+=(const Time& o) { int t = secs() + o.secs(); h = t / 3600; m = t % 3600 / 60; s = t % 60; norm(); return *this; }
    Time& operator-=(const Time& o) { int t = secs() - o.secs(); h = t / 3600; m = t % 3600 / 60; s = t % 60; norm(); return *this; }
    Time& operator++() { *this += Time(0, 0, 1); return *this; }        // 前置
    Time  operator++(int) { Time t = *this; ++*this; return t; }       // 后置
    Time& operator--() { *this -= Time(0, 0, 1); return *this; }
    Time  operator--(int) { Time t = *this; --*this; return t; }
};

int main() {
    Time time1, time2;
    cin >> time1 >> time2;
    time1 += (time2++);  cout << time1 << endl;
    time1 -= time2;      cout << time1 << endl;
    ++time2;             cout << time2 << endl;
    time2 += (time1--);  cout << time2 << endl;
    --time1;             cout << time1 << endl;
    time2 -= time1;      cout << time2 << endl;
    return 0;
}""",
    "analysis": r"""最省事的做法：内部换算成「当天第几秒」，加减后 `% 86400` 再拆回时分秒，负数要先 `+86400`。后置 `++` 必须返回旧值的副本（参数带一个 `int` 占位以区分前置）。输出用 `setfill('0') << setw(2)` 补前导 0。"""},

   {"stem": r"""**单词排序（命令行参数）**

源文件名和目标文件名由命令行参数给出，如 `sort sort.in sort.out`。从源文件读单词（空格/换行分隔），排序、去重后写入目标文件。

样例：`sort.in` 内容 `rrr sss aaa bbb ccc ddf aaa dd` → `sort.out` 内容 `aaa bbb ccc dd ddf rrr sss`""",
    "answer": r"""#include <iostream>
#include <fstream>
#include <set>
#include <string>
using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 3) { cerr << "usage: sort in out" << endl; return 1; }
    ifstream in(argv[1]);
    ofstream out(argv[2]);
    set<string> words;
    string w;
    while (in >> w) words.insert(w);
    bool first = true;
    for (const string& s : words) {
        if (!first) out << ' ';
        out << s; first = false;
    }
    out << '\n';
    return 0;
}""",
    "analysis": r"""`main(int argc, char* argv[])` 接收命令行参数，`argv[1]`、`argv[2]` 分别是源/目标文件名。`set<string>` 一步完成排序 + 去重。注意 `>>` 读单词会自动跳过空白。"""},
  ]},
 ],
}
