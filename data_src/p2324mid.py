# -*- coding: utf-8 -*-
PAPER = {
 "id": "p2324mid",
 "title": "2023–2024 期中 · 程序设计 D",
 "year": "2023–2024",
 "term": "期中",
 "kind": "期中真题",
 "duration": 90,
 "tags": ["函数重载", "内联", "常量", "构造顺序"],
 "note": "多选 + 填空，答案按大题给出（原卷另有 3 道 20 分编程题）",
 "source": "23-24C++程序设计期中试卷及参考答案.pdf",
 "sections": [
  {"title": "一、多选题", "type": "multi", "score": 4, "questions": [
   {"stem": "下面哪个函数重载的代码是正确的？",
    "options": [
      "int print(int x);\nint print(int y);",
      "int print(int x, int y);\ndouble print(int x, int y)",
      "int print(int x);\ndouble print(double x);\nint print(int x, int y);",
      "int print(int x);\nint print(int x, double y);"],
    "answer": "CD",
    "analysis": r"""A 两个声明参数类型完全相同，只是形参名不同，属于重复声明；B 参数相同、仅返回类型不同，不构成重载；C、D 的参数列表（类型或个数）互不相同，合法。""" },
   {"stem": "以下哪些标识符是不合法的？",
    "options": ["ssh.d", "78uf", "_2rr", "re re"],
    "answer": "ABD",
    "analysis": r"""标识符只能含字母、数字、下划线且不能以数字开头：`ssh.d` 有小数点、`78uf` 数字开头、`re re` 含空格，都不合法。`_2rr` 以下划线开头，合法。""" },
   {"stem": "设变量 int m1,m2,n1,n2,a,b 的值均为 0，则执行表达式 `(m1=a>b)&&(n1=a>=b)` 及表达式 `(m2=a>=b)||(n2=a>=b)` 后，以下哪几个变量的值为 0？",
    "options": ["m1", "n1", "m2", "n2"],
    "answer": "ABD",
    "analysis": r"""a=b=0：`a>b` 为假 → m1=0，`&&` 短路，n1 保持 0；`a>=b` 为真 → m2=1，`||` 短路，n2 保持 0。所以为 0 的是 m1、n1、n2。""" },
   {"stem": "以下选项中，哪个选项中的 printName 函数是内联函数？",
    "options": [
      "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  void printName(){ cout << Name << endl; }\nprivate:\n  string Name;\n};",
      "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  inline void printName();\nprivate:\n  string Name;\n};\nvoid Person::printName(){ cout << Name << endl; }",
      "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  void printName();\nprivate:\n  string Name;\n};\ninline void Person::printName(){ cout << Name << endl; }",
      "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  void printName();\nprivate:\n  string Name;\n};\nvoid Person::printName(){ cout << Name << endl; }"],
    "answer": "ABC",
    "analysis": r"""① 类内直接定义的成员函数隐式内联（A）；② 声明处写 `inline`（B）；③ 类外定义处写 `inline`（C）；④ 都没有 `inline` 关键字，就是普通函数（D 不是）。""" },
  ]},

  {"title": "二、填空题", "type": "fill", "score": 4, "questions": [
   {"stem": r"""`float a = 100/3;` 这条语句的执行将导致 a = ______。`int a = 100/3;` 这条语句的执行将导致 a = ______。""",
    "answer": "33.0；33",
    "analysis": r"""`100/3` 两边都是 int，先做整数除法得 33，再赋给 float 就是 33.0；赋给 int 仍是 33。想要小数必须写 `100.0/3`。""" },
   {"stem": "函数定义如下，那么该函数的返回值是 ______ 类型。",
    "code": r"""double fun(){
    int n;
    ……
    return n;
}""",
    "answer": "double",
    "analysis": r"""返回类型由函数声明决定，`return n` 会把 int 自动转换成 double。注意这里 n 未初始化，返回的是不确定值——这是另一个坑。""" },
   {"stem": "程序如下，编译时报错，原因是 ______。",
    "code": r"""void f() { ... }
void f(int x = 5, int y = 7) { ... }

int main() {
    ...
    f();
    ...
}""",
    "answer": "有默认形参的函数重载，调用时发生二义性",
    "analysis": r"""`f()` 既能精确匹配无参版本，也能靠默认参数匹配第二个版本，编译器无法决定调用哪个，报 ambiguous。""" },
   {"stem": "程序如下。如果把 fun() 函数的参数改写为 `const Student &s`，该函数的执行效率变得更高，这是因为 ______。",
    "code": r"""struct Student {
    ... //一个较大的结构体，包含学号、姓名、性别、出生日期等各种信息
};
void fun(const Student s) {
    ... //对 s 进行处理、输出等
}""",
    "answer": "引用传参不复制实参副本，省去大结构体拷贝的时间和空间；const 又保证函数内不修改实参",
    "analysis": r"""值传递要构造一份完整的 Student 副本（大对象代价高）；`const T&` 只传地址，同时用 const 锁住写权限。""" },
   {"stem": "程序如下，程序输出 ______。",
    "code": r"""#include <iostream>
class C {
public:
    C() : x(2) { x = 4; }
    int getX() { return x; }
private:
    int x = 0;
};
int main() {
    C obj;
    std::cout << obj.getX();
    return 0;
}""",
    "answer": "4",
    "analysis": r"""初始化顺序：先按声明顺序做默认成员初始化 `x = 0`，再执行初始化列表 `x(2)`，最后进构造函数体 `x = 4`。最终是 4。注意初始化列表的书写顺序不影响实际顺序。""" },
  ]},
 ],
}
