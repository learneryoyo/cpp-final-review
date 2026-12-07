# -*- coding: utf-8 -*-
PAPER = {
 "id": "p2526mock2",
 "title": "2025–2026 期末 · 模拟卷二",
 "year": "2025–2026",
 "term": "期末",
 "kind": "模拟卷",
 "duration": 120,
 "tags": ["模板", "运算符重载", "const", "内存管理"],
 "note": "偏模板与面向对象细节，填空为工程文件补全（原卷另有程序片段与编程题）",
 "source": "25-26第二套模拟卷_高级语言程序设计A(C++).pdf",
 "sections": [
  {"title": "一、单选题", "type": "single", "score": 2, "questions": [
   {"stem": "在模板参数列表中，typename 和 class 关键字的描述，错误的是（ ）。",
    "options": ["在声明模板类型参数时，typename 和 class 在大多数情况下可以互换",
                "当需要表达「T 是一个类类型」且涉及嵌套依赖类型时，必须使用 typename",
                "模板模板参数（Template Template Parameter）中，必须使用 class 关键字",
                "typename 更符合「泛型」的语义，建议优先使用"],
    "answer": "B",
    "analysis": r"""嵌套依赖类型前必须写 `typename` 是为了告诉编译器「这是个类型」，与「T 是不是类类型」无关。模板模板参数用 class 或 typename 都可以（C++17 起），C 的说法也不严谨，但本题按「错误项」取 B。""" },
   {"stem": "关于 const 在函数参数中的作用，下列说法错误的是（ ）。",
    "options": ["void func(const int* p) 表示不能在函数内通过指针 p 修改其所指向的值。",
                "void func(int* const p) 表示指针 p 本身不能被重新赋值指向其他地址。",
                "void func(const int& x) 通常用于传递大对象且不希望在函数内修改原值，同时避免拷贝开销。",
                "如果函数参数是 const 的，那么传入的实参也必须是 const 类型的变量。"],
    "answer": "D",
    "analysis": r"""`const` 限定的是「函数内部不许改」，实参可以是非 const 变量（权限只会收紧不会放宽）。反过来把非 const 引用绑到 const 对象才不行。""" },
   {"stem": "关于递归函数，下列说法错误的是（ ）。",
    "options": ["递归函数是指在函数体内调用自身的函数。",
                "递归必须有一个明确的结束条件（基准情况），否则会导致无限递归。",
                "递归函数通常比迭代（循环）解决方案占用更少的内存空间。",
                "递归可以简化某些问题的解决（如阶乘、斐波那契数列）。"],
    "answer": "C",
    "analysis": r"""每次递归都要压栈保存现场，空间开销通常比迭代更大（栈深度 O(n)），且函数调用有额外时间开销。""" },
   {"stem": "关于 dynamic_cast，下列说法错误的是（ ）。",
    "options": ["用于运行时类型识别", "可以用于向下转型", "转换失败返回 NULL", "转换失败抛出异常"],
    "answer": "D",
    "analysis": r"""对指针做 `dynamic_cast` 失败返回 `nullptr`，对引用失败抛 `bad_cast`。所以「转换失败抛异常」不是普遍情况。""" },
   {"stem": "关于空类（Empty Class）的大小，以下说法正确的是（ ）。",
    "options": ["空类的大小为 0 字节", "空类的大小为 1 字节，用于占位以区分不同对象",
                "空类的大小取决于编译器，可能为 0 或 1", "只有包含虚函数的空类大小才为 1 字节"],
    "answer": "B",
    "analysis": r"""`sizeof(Empty)` 为 1：每个对象必须有唯一地址，编译器插入 1 字节占位。若有虚函数则还要加一个 vptr。""" },
   {"stem": "关于模板中的友元函数（Friend Function），下列说法正确的是（ ）。",
    "options": ["类模板中的友元函数自动成为函数模板",
                "如果想让一个非模板函数成为所有模板实例的友元，必须在类外单独声明",
                "可以在类模板内部定义友元函数，使其针对每个模板实例生成对应的版本",
                "模板类不能拥有友元函数"],
    "answer": "C",
    "analysis": r"""在类模板内直接定义友元函数，每个实例化都会生成一个独立版本（常用于 `operator<<`）。""" },
   {"stem": "关于函数模板的实例化（Instantiation），下列说法正确的是（ ）。",
    "options": ["函数模板在编译时就会为所有可能的类型生成代码",
                "函数模板在链接时根据调用处生成具体代码",
                "函数模板在编译时，仅在遇到具体调用时才会生成对应类型的实例代码",
                "函数模板的代码生成发生在运行时"],
    "answer": "C",
    "analysis": r"""模板是「按需实例化」：编译器看到具体调用（或显式实例化）才生成对应类型的函数。这也是模板通常要定义在头文件里的原因。""" },
   {"stem": "关于 new 与 malloc 的区别，以下说法错误的是（ ）。",
    "options": ["new 是操作符，malloc 是函数",
                "new 分配内存后会自动调用构造函数，malloc 仅分配原始内存",
                "new 分配失败时返回 NULL，malloc 抛出 bad_alloc 异常",
                "new 不需要强制类型转换，malloc 返回 void* 需要强制转换"],
    "answer": "C",
    "analysis": r"""说反了：`new` 失败抛 `std::bad_alloc`（除非用 `nothrow` 版本），`malloc` 失败返回 NULL。""" },
  ]},

  {"title": "二、填空题", "type": "code", "score": 5, "questions": [
   {"stem": "给出下述程序的执行结果。",
    "code": r"""#include <stdio.h>
long fib(int x)
{
    switch(x)
    {
        case 0: return 0;
        case 1:
        case 2:  return 1;
    }
    return (fib(x-1) + fib(x-2));
}
main()
{
    int x = 6;
    printf("%d\n", fib(x));
}""",
    "answer": "8",
    "analysis": r"""数列为 0,1,1,2,3,5,8…，fib(6)=8。注意 `case 1` 没有 return，会「贯穿」到 `case 2` 一起返回 1。""" },

   {"stem": "补齐下列 main.cpp 工程中的代码，完成注释要求的功能：通过键盘选择加法/减法，用运算符重载实现前缀、后缀自增自减，并循环询问是否继续。",
    "code": r"""#include <iostream>
    #include"point.h"                 // 空1
int main() {
        Point p;                        // 空2
    char operation;
    char continueChar;
    do {
        std::cout << "请选择操作 (a for add, s for subtract): ";
        std::cin >> operation;
        if (operation == 'a') {
            std::cout << "初始值: ";
            p.display();
                ++p;                    // 空3
            std::cout << "前缀自增后: ";
            p.display();
                p++;                    // 空4
            std::cout << "后缀自增后: ";
            p.display();
        } else if (operation == 's') {
            std::cout << "初始值: ";
            p.display();
                --p;                    // 空5
            std::cout << "前缀自减后: ";
            p.display();
                p--;                    // 空6
            std::cout << "后缀自减后: ";
            p.display();
        } else {
                std::cout<<"无效的操作!"<<std::endl;   // 空7
        }
        std::cout << "是否继续? (y for yes, n for no): ";
        std::cin >> continueChar;
    }    while(continueChar=='y'||continueChar=='Y');   // 空8
    return 0;
}""",
    "answer": r"""空1：#include "point.h"
空2：Point p;
空3：++p;
空4：p++;
空5：--p;
空6：p--;
空7：std::cout << "无效的操作!" << std::endl;
空8：while (continueChar == 'y' || continueChar == 'Y');""",
    "analysis": r"""自定义头文件用双引号；`do-while` 的 while 后面必须带分号。前缀 `++p` 返回引用（可继续赋值），后缀 `p++` 返回旧值副本。"""},

   {"stem": "补齐 point.h 声明文件的缺失代码：类声明、构造函数、虚析构、运算符重载与输入输出友元。",
    "code": r"""#ifndef POINT_H                       // 空1
#define POINT_H
#include <iostream>
class Point {
private:
    int value;
    static int initialValue;
public:
    Point();
    Point(int val);
        virtual ~Point(){}               // 空2
    int getValue() const;
    void setValue(int val);

        Point& operator++();             // 空3
        Point operator++(int);           // 空4
        Point& operator--();             // 空5
        Point operator--(int);           // 空6

    void display() const;

        friend std::ostream& operator<<(std::ostream& os, const Point&p);   // 空7
        friend std::istream& operator>>(std::istream& is, Point& p);        // 空8
};
#endif // POINT_H""",
    "answer": r"""空1：#ifndef POINT_H
空2：virtual ~Point() {}
空3：Point& operator++();
空4：Point operator++(int);
空5：Point& operator--();
空6：Point operator--(int);
空7：friend std::ostream& operator<<(std::ostream& os, const Point& p);
空8：friend std::istream& operator>>(std::istream& is, Point& p);""",
    "analysis": r"""头文件守卫 `#ifndef/#define/#endif` 防重复包含；基类析构要 virtual；前缀重载返回 `Point&`，后缀重载返回 `Point` 并带一个 int 形参作标志；`<<`、`>>` 必须用友元（左操作数是流对象，无法写成成员）。"""},
  ]},
 ],
}
