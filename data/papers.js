window.PAPERS = [
 {
  "id": "ex0",
  "title": "前四章小测试",
  "year": "练习",
  "term": "章节练习",
  "kind": "练习题",
  "duration": 30,
  "tags": [
   "标识符",
   "数据类型",
   "枚举",
   "函数",
   "类"
  ],
  "note": "原卷自带答案与部分解析，适合开刷前热身（依赖代码截图的题未收录）",
  "source": "c++前四章测试.pdf",
  "sections": [
   {
    "title": "一、选择与判断",
    "type": "single",
    "score": 1,
    "questions": [
     {
      "stem": "下列字符串可以用作 C++ 标识符的是（多选）。",
      "options": [
       "_123",
       "2009var",
       "goto",
       "test - 2009",
       "Good",
       "3St"
      ],
      "answer": "AE",
      "analysis": "标识符是字母、下划线和数字的排列：① 必须用字母或下划线开头，所以 `2009var`、`3St` 错；② 不能出现其他符号，`test - 2009` 错；③ 不能是关键字，`goto` 错。剩下 `_123`、`Good`。",
      "id": "ex0.0.1"
     },
     {
      "stem": "以下属于 C++ 基本数据类型的有（多选）。",
      "options": [
       "wide",
       "float",
       "bool",
       "int",
       "str"
      ],
      "answer": "BCD",
      "analysis": "基本类型是 `int / float / double / char / bool` 这一类；`wide`、`str` 不是 C++ 关键字或基本类型（`string` 是标准库类型）。",
      "id": "ex0.0.2"
     },
     {
      "stem": "有关 C++ 常量、变量，以下定义语句中正确的是（ ）。",
      "options": [
       "char a='A' b='B';",
       "float a=b=10.0;",
       "#define PRICE 30;",
       "const float PI=3.1415926;"
      ],
      "answer": "D",
      "analysis": "A 中 b 前少了逗号；B 中 b 未定义就使用；C 的宏定义末尾不能加分号（否则分号会被一起替换）。",
      "id": "ex0.0.3"
     },
     {
      "stem": "已知枚举类型声明语句为 `enum COLOR{WHITE, YELLOW, GREEN=5, RED, BLACK=10};`，则下列说法中错误的是（ ）。",
      "options": [
       "枚举常量 YELLOW 的值为 1",
       "枚举常量 RED 的值为 6",
       "枚举常量 BLACK 的值为 10",
       "枚举常量 WHITE 的值为 1"
      ],
      "answer": "D",
      "analysis": "枚举元素从 0 开始依次编号：WHITE=0、YELLOW=1、GREEN=5（显式赋值）、RED=6、BLACK=10（显式赋值）。所以 WHITE 是 0 不是 1。",
      "id": "ex0.0.4"
     },
     {
      "stem": "在函数声明中，下面哪项不是必要的？",
      "options": [
       "函数参数的类型和参数名",
       "函数名",
       "函数的类型",
       "函数体"
      ],
      "answer": "D",
      "analysis": "声明只需要「函数名 + 返回类型 + 参数类型」，函数体是定义才有的东西。形参名在声明里也可以省略。",
      "id": "ex0.0.5"
     },
     {
      "stem": "如果一个函数无返回值，定义时它的函数类型应是（ ）。",
      "options": [
       "任意",
       "int",
       "void",
       "无"
      ],
      "answer": "C",
      "analysis": "无返回值必须写 `void`；不写返回类型在 C++ 里是非法的（C 语言里默认 int，但那是老 C 的规矩）。",
      "id": "ex0.0.6"
     },
     {
      "stem": "在 C++ 语言中，对函数参数默认值描述正确的是（ ）。",
      "options": [
       "函数参数的默认值只能设定一个",
       "一个函数的参数若有多个，则参数默认值的设定可以不连续",
       "函数参数必须设定默认值",
       "在设定了参数的默认值后，该参数后面定义的所有参数都必须设定默认值"
      ],
      "answer": "D",
      "analysis": "默认值必须「从右往左」连续给：一旦某个参数有默认值，它右边的所有参数都必须有默认值。否则调用时无法确定省略的是哪一个。",
      "id": "ex0.0.7"
     },
     {
      "stem": "若有下面的函数调用 `fun(a+b, 3, max(n-1, b));`，其中实参的个数是（ ）。",
      "options": [
       "3",
       "4",
       "5",
       "6"
      ],
      "answer": "A",
      "analysis": "实参以逗号分隔，且括号内的逗号属于 `max(...)` 的实参，不参与外层分割。三个实参：`a+b`、`3`、`max(n-1,b)`。",
      "id": "ex0.0.8"
     },
     {
      "stem": "下列对函数 `double add(int a, int b)` 进行重载，正确的是（多选）。",
      "options": [
       "int add(int a, int b, int c)",
       "int add(double a, double b)",
       "double add(double a, double b)",
       "int add(int a, int b)"
      ],
      "answer": "ABC",
      "analysis": "重载只看参数列表（个数 / 类型 / 顺序）。A 参数个数不同、B 和 C 参数类型不同，都构成重载；D 参数列表完全相同、仅返回类型不同，属于重复定义。",
      "id": "ex0.0.9"
     },
     {
      "stem": "以下不属于面向对象程序设计的特征的是（ ）。",
      "options": [
       "抽象",
       "封装",
       "派生",
       "多态"
      ],
      "answer": "C",
      "analysis": "三大特征是封装、继承、多态（抽象也常被并列）。「派生」是实现继承的手段，不是并列的特征。",
      "id": "ex0.0.10"
     },
     {
      "stem": "下列有关类的说法不正确的是（ ）。",
      "options": [
       "对象是类的一个实例",
       "任何一个对象只能属于一个具体的类",
       "一个类只能有一个对象",
       "类与对象的关系和数据类型与变量的关系相似"
      ],
      "answer": "C",
      "analysis": "一个类可以创建任意多个对象，就像一种数据类型可以定义任意多个变量。",
      "id": "ex0.0.11"
     },
     {
      "stem": "关于内联函数正确的是（ ）。",
      "options": [
       "类的私有成员函数不能作为内联函数",
       "在所有类说明中内部定义的成员函数都是内联函数",
       "类的保护成员函数不能作为内联函数",
       "使用内联函数的地方会在运行阶段用内联函数体替换掉"
      ],
      "answer": "B",
      "analysis": "类内直接定义的成员函数隐式内联，与访问权限无关（A、C 错）；内联展开发生在**编译**阶段，不是运行阶段（D 错）。",
      "id": "ex0.0.12"
     },
     {
      "stem": "下面图形标识在 UML 中是对什么关系的表示？（原卷为图示：空心菱形连线）",
      "options": [
       "依赖关系",
       "作用关系",
       "包含关系",
       "继承关系"
      ],
      "answer": "B",
      "analysis": "按原卷答案选 B。补充：UML 中空心菱形是聚合、实心菱形是组合、空心三角箭头是继承、虚线箭头是依赖——考场上先认准这三种。",
      "id": "ex0.0.13"
     },
     {
      "stem": "下列关于 C++ 中结构体的说法错误的是（ ）。",
      "options": [
       "结构体是由用户自定义的一种数据类型",
       "结构体中可设定若干个不同数据类型的成员",
       "结构体中成员的数据类型可以是另一个已定义的结构体",
       "结构体没有构造函数"
      ],
      "answer": "D",
      "analysis": "C++ 的 `struct` 与 `class` 只差默认访问权限，同样可以有构造函数、析构函数、成员函数，甚至虚函数。",
      "id": "ex0.0.14"
     }
    ]
   }
  ],
  "count": 14,
  "totalScore": 14
 },
 {
  "id": "ex1",
  "title": "练习二 · 指针与类基础",
  "year": "练习",
  "term": "章节练习",
  "kind": "练习题",
  "duration": 15,
  "tags": [
   "指针",
   "引用",
   "类",
   "继承"
  ],
  "note": "判断题专项，10 分钟一轮，适合查漏",
  "source": "练习2.doc / 练习2_参考答案.doc",
  "sections": [
   {
    "title": "一、判断题",
    "type": "judge",
    "score": 1,
    "questions": [
     {
      "stem": "C++ 表达式 `4/8.0+4/5` 的值为 double 型，值为 1.3。",
      "answer": "F",
      "analysis": "`4/8.0 = 0.5`，`4/5 = 0`（整数除法），结果是 0.5 不是 1.3。",
      "id": "ex1.0.1"
     },
     {
      "stem": "p 为一指针变量，则表达式 `(*p)++` 和 `*(p++)` 两个表达式的值是一样的，都是指向下一个单元的值。",
      "answer": "F",
      "analysis": "`(*p)++` 是「p 所指的**内容**自增」，指针不动；`*(p++)` 是「先取 p 当前指向的内容，再让 **p 后移**」。两者语义完全不同。",
      "id": "ex1.0.2"
     },
     {
      "stem": "所谓私有成员是指只有类中所提供的成员函数才能直接使用它们，任何类以外的函数对它们的访问都是非法的。",
      "answer": "T",
      "analysis": "按课程口径：私有成员只对本类成员函数可见。严格说友元函数/友元类也被显式授权可访问，那是「例外」，判断题按基本规则判对。",
      "id": "ex1.0.3"
     },
     {
      "stem": "在传值调用中，要求实参和形参的类型完全一致并且个数相等。",
      "answer": "F",
      "analysis": "类型只需「能隐式转换」即可（如 int → double），个数要相等但类型不要求完全一致。",
      "id": "ex1.0.4"
     },
     {
      "stem": "引用是用来给某个变量以别名的变量。对引用的操作就是对被引用的变量的操作。",
      "answer": "T",
      "analysis": "引用就是别名，不占独立存储（编译器实现上通常是指针），读写引用即读写原变量。",
      "id": "ex1.0.5"
     },
     {
      "stem": "break 语句也可以用于 if 体内，它可退出 if 语句。",
      "answer": "F",
      "analysis": "break 只能出现在循环或 switch 里，作用是跳出**最近一层**循环/switch；写在 if 里（而 if 不在循环中）是语法错误。",
      "id": "ex1.0.6"
     },
     {
      "stem": "类中所提供的成员函数可以直接访问私有成员。",
      "answer": "T",
      "analysis": "封装是「对外不可见」，不是「对自己不可见」：本类的成员函数当然能直接访问自己的私有成员。",
      "id": "ex1.0.7"
     },
     {
      "stem": "私有继承中，基类中所有成员对派生类的对象都是不可见的。",
      "answer": "T",
      "analysis": "private 继承把基类的 public/protected 成员在派生类中降为 private，基类的 private 成员本来就不可见，所以派生类对象一个都访问不到。",
      "id": "ex1.0.8"
     },
     {
      "stem": "父类中只有一个带参数的构造函数，则子类构造函数必须给父类提供构造函数所需参数。",
      "answer": "T",
      "analysis": "基类没有默认构造函数时，派生类必须在初始化列表里显式调用基类构造函数并传参，否则编译失败。",
      "id": "ex1.0.9"
     }
    ]
   }
  ],
  "count": 9,
  "totalScore": 9
 },
 {
  "id": "ex2",
  "title": "练习四 · 继承与多态",
  "year": "练习",
  "term": "章节练习",
  "kind": "练习题",
  "duration": 15,
  "tags": [
   "继承",
   "虚函数",
   "构造顺序",
   "const"
  ],
  "note": "判断题专项，专治「看起来都对」的细节",
  "source": "练习4.doc / 练习4_参考答案.doc",
  "sections": [
   {
    "title": "一、判断题",
    "type": "judge",
    "score": 1,
    "questions": [
     {
      "stem": "不可以声明 void 类型的变量，但可以声明 void * 类型的变量。",
      "answer": "T",
      "analysis": "void 是「无类型」，无法确定大小，所以 `void v;` 非法；但 `void*` 是万能指针，大小固定，合法（解引用前必须转回具体类型）。",
      "id": "ex2.0.1"
     },
     {
      "stem": "一个函数中只能有一个 return 语句。",
      "answer": "F",
      "analysis": "可以有多个 return（分支里各返回一次），但执行到其中一个就结束函数。",
      "id": "ex2.0.2"
     },
     {
      "stem": "一个类的友元函数也是该类的成员函数。",
      "answer": "F",
      "analysis": "友元是「被授权的外部函数」，不属于类，没有 this 指针，定义时也不写 `类名::`。",
      "id": "ex2.0.3"
     },
     {
      "stem": "int A[10]={2}; 数组 A 第一个元素数值为 2，其余元素的数值为 0。",
      "answer": "T",
      "analysis": "初始化列表没写到的元素会被值初始化为 0（局部数组显式给了初值表时如此）。",
      "id": "ex2.0.4"
     },
     {
      "stem": "int i(0); float f(1.0F); 则 10 + i + f 的运算结果是 double 型。",
      "answer": "F",
      "analysis": "`int + float` 先提升为 float，再加 float，结果仍是 **float**。只有混入 double 才会提升到 double。",
      "id": "ex2.0.5"
     },
     {
      "stem": "CA 为一个类，则 `CA A0(3), A1[3], A2, *A3;` 将调用 5 次构造函数。",
      "answer": "T",
      "analysis": "A0 一次、A1[3] 三次、A2 一次，共 5 次；`A3` 只是指针，不构造对象。",
      "id": "ex2.0.6"
     },
     {
      "stem": "const char * p; p 是指针常量。",
      "answer": "F",
      "analysis": "`const char*` 是「指向常量的指针」——内容不能改，指针本身可以改指向。指针常量要写成 `char* const p`。口诀：const 在 `*` 左边管内容，在右边管指针。",
      "id": "ex2.0.7"
     },
     {
      "stem": "一个类可以有多个析构函数。",
      "answer": "F",
      "analysis": "析构函数不能重载（没有参数），一个类只能有一个；构造函数才可以重载。",
      "id": "ex2.0.8"
     },
     {
      "stem": "通过对象的指针和对象的引用方式调用虚函数，都是动态绑定。",
      "answer": "T",
      "analysis": "指针/引用调用虚函数走虚表，运行时按实际对象类型决定调用哪个版本；用**对象本身**调用则是静态绑定。",
      "id": "ex2.0.9"
     },
     {
      "stem": "父类中只有一个带参数的构造函数，则子类必须给父类提供构造函数所需参数。",
      "answer": "T",
      "analysis": "派生类构造时先构造基类，基类没有默认构造就必须在初始化列表里显式传参。",
      "id": "ex2.0.10"
     }
    ]
   }
  ],
  "count": 10,
  "totalScore": 10
 },
 {
  "id": "p2627mid2",
  "title": "2026–2027 期中 · 第二套",
  "year": "2026–2027",
  "term": "期中",
  "kind": "期中真题",
  "duration": 90,
  "tags": [
   "语法基础",
   "指针",
   "数组",
   "函数"
  ],
  "note": "全卷带解析，最适合第一遍精读",
  "source": "26-27_第二套_高级语言程序设计A(C++)期中试卷参考答案.pdf",
  "sections": [
   {
    "title": "一、判断题",
    "type": "judge",
    "score": 1,
    "questions": [
     {
      "stem": "执行完代码片段 `bool x = true, y = false; int z = 5; x || y && (z = 10);` 后，z 的值为 10。",
      "answer": "F",
      "analysis": "x 为 true，`||` 发生短路，右侧整体不执行，z 仍为 5。",
      "id": "p2627mid2.0.1"
     },
     {
      "stem": "函数重载的依据是函数的返回类型不同。",
      "answer": "F",
      "analysis": "重载靠参数个数、类型或顺序区分，不能只靠返回类型。返回值不同、参数完全相同，编译器会报「重定义」。",
      "id": "p2627mid2.0.2"
     },
     {
      "stem": "在 switch 语句中，case 后面的常量表达式可以是整型、字符型或浮点型。",
      "answer": "F",
      "analysis": "switch 的条件须为整型、枚举或可转换为整型的类型；case 不能用浮点常量。",
      "id": "p2627mid2.0.3"
     },
     {
      "stem": "if 语句中的条件表达式必须是布尔类型，或者能转换为布尔类型的表达式。",
      "answer": "T",
      "analysis": "条件按布尔值判断，整数 0 为假、非 0 为真，所以 `if (n)` 合法。",
      "id": "p2627mid2.0.4"
     },
     {
      "stem": "符号常量使用 const 定义后，在程序运行过程中可以被重新赋值。",
      "answer": "F",
      "analysis": "const 对象初始化后不能再通过普通赋值改变，否则编译报错。",
      "id": "p2627mid2.0.5"
     },
     {
      "stem": "范围 for 循环可以遍历数组和容器。",
      "answer": "T",
      "analysis": "范围 for 依赖 `begin()/end()`，内置数组和标准容器都支持。",
      "id": "p2627mid2.0.6"
     },
     {
      "stem": "函数参数传递时，使用引用传递可以避免拷贝大的对象。",
      "answer": "T",
      "analysis": "引用参数是原对象的别名，不产生副本；再配合 `const` 既避免拷贝又防止误改。",
      "id": "p2627mid2.0.7"
     },
     {
      "stem": "逻辑运算符 `&&` 的优先级高于 `||`，这与数学中的\"与\"和\"或\"关系一致。",
      "answer": "T",
      "analysis": "`x || y && z` 按 `x || (y && z)` 结合，和数学里先「与」后「或」一致。",
      "id": "p2627mid2.0.8"
     },
     {
      "stem": "用字符数组和 string 类都可以表示字符串，它们的数据类型是一致的，它们定义的变量之间可以相互赋值。",
      "answer": "F",
      "analysis": "两者类型不同：`char[]` 不能整体用 `=` 赋值，`string` 可以接受字符数组的内容。",
      "id": "p2627mid2.0.9"
     },
     {
      "stem": "一个变量可以同时被多个引用变量所指向。",
      "answer": "T",
      "analysis": "同一变量可以有多个引用别名，通过任意一个引用修改都会影响原变量。",
      "id": "p2627mid2.0.10"
     }
    ]
   },
   {
    "title": "二、单项选择题",
    "type": "single",
    "score": 1.5,
    "questions": [
     {
      "stem": "若有下面的程序片段，则正确的 sort 函数头部是（ ）。",
      "code": "void main() {\n    int n;\n    char a[10][8];\n    ……\n    sort(a, n);\n    ……\n}",
      "options": [
       "void sort(char p[][], int x);",
       "void sort(char p[][8], int x);",
       "void sort(char p[10][], int x);",
       "void sort(char **p, int x);"
      ],
      "answer": "B",
      "analysis": "二维数组做实参时退化为「指向一行的指针」，每行 8 个 char，所以形参写成 `char p[][8]` 或 `char (*p)[8]`。`char**` 与它不是同一种类型。",
      "id": "p2627mid2.1.1"
     },
     {
      "stem": "已知 `int a[9]; int *p = &a[2];` 为了访问 a 数组的下标为 3 的元素，以下写法**错误**的是（ ）。",
      "options": [
       "a[3]",
       "*(a + 3)",
       "p[1]",
       "*(p + 4)"
      ],
      "answer": "D",
      "analysis": "p 指向 a[2]，`p[1]` 即 `*(p+1)` 即 a[3]；`*(p+4)` 是 a[6]，所以选 D。",
      "id": "p2627mid2.1.2"
     },
     {
      "stem": "下列程序的作用是为了（ ）。",
      "code": "#include <iostream>\nusing namespace std;",
      "options": [
       "使用 cin 和 cout 进行输入、输出",
       "使用程序员自定义的数据类型",
       "提高程序编译的速度",
       "提高程序执行的效率"
      ],
      "answer": "A",
      "analysis": "`<iostream>` 提供标准输入输出流的声明，`using namespace std;` 让 cin、cout 等名称可以省略 `std::`。",
      "id": "p2627mid2.1.3"
     },
     {
      "stem": "关于函数调用，以下说法**错误**的是（ ）。",
      "options": [
       "如果函数声明了某个参数的默认值，那么调用时就不允许给这个参数赋值了",
       "如果函数有返回值，那么这个函数的调用可以作为某个表达式（如算术表达式）的一部分",
       "每个函数的定义必须是独立、平行的，但函数之间可以互相调用",
       "调用函数前，须确保该函数要么已被定义，要么被声明过"
      ],
      "answer": "A",
      "analysis": "默认参数只是「省略实参时」提供默认值，调用时仍然可以显式传值。",
      "id": "p2627mid2.1.4"
     },
     {
      "stem": "当文件包含预处理命令 `#include` 后面的文件名用尖括号（`<>`）括起来时，寻找被包含文件的方式是（ ）。",
      "options": [
       "先在源程序所在目录中搜索，然后按系统设定的标准方式搜索",
       "只在当前目录搜索",
       "只按系统设定的标准方式搜索",
       "只在源文件所在目录中搜索"
      ],
      "answer": "C",
      "analysis": "尖括号走系统头文件搜索路径；双引号才先在当前目录找，找不到再走系统路径。",
      "id": "p2627mid2.1.5"
     },
     {
      "stem": "下列哪个表达式的结果**不是**左值？",
      "options": [
       "x + y",
       "a[i]",
       "*p",
       "func()"
      ],
      "answer": "A",
      "analysis": "`x+y` 产生临时计算结果，是纯右值。`a[i]`、`*p` 是左值；`func()` 取决于返回类型，返回 `T&` 时才是左值，本题按预期答案选 A。",
      "id": "p2627mid2.1.6"
     },
     {
      "stem": "在 C++ 语言程序中，以下正确的描述是（ ）。",
      "options": [
       "函数的定义可以嵌套，函数的调用不可以嵌套",
       "函数的定义不可以嵌套，但函数的调用可以嵌套",
       "函数的定义和函数的调用均不可以嵌套",
       "函数的定义和函数的调用均可以嵌套"
      ],
      "answer": "B",
      "analysis": "具名函数的定义必须相互独立，但函数体里可以调用别的函数，也可以写 `f(g(x))`。",
      "id": "p2627mid2.1.7"
     },
     {
      "stem": "执行以下程序段后，变量 a、b、c 的值分别为（ ）。",
      "code": "int x = 10, y = 9;\nint a, b, c;\na = (--x == y++) ? --x : ++y;\nb = x++;\nc = y;",
      "options": [
       "a = 9, b = 9, c = 9",
       "a = 8, b = 8, c = 10",
       "a = 9, b = 10, c = 9",
       "a = 9, b = 10, c = 11"
      ],
      "answer": "B",
      "analysis": "`--x` 先使 x=9，`y++` 以 9 参与比较后 y=10；条件成立，再 `--x` 使 x=8、a=8；`b=x++` 得 8 后 x=9；c=y=10。",
      "id": "p2627mid2.1.8"
     },
     {
      "stem": "关于数据类型转换，以下说法正确的是（ ）。",
      "options": [
       "隐式类型转换总是安全的，不会丢失数据",
       "显式类型转换也称为强制类型转换，使用 (type)value 或 static_cast 等方式",
       "将浮点数转换为整数时，会自动四舍五入",
       "在表达式中，char 类型不会自动转换为 int 类型"
      ],
      "answer": "B",
      "analysis": "浮点转整数是截断（丢掉小数），隐式转换可能丢精度，char 参与运算时会整型提升。",
      "id": "p2627mid2.1.9"
     },
     {
      "stem": "以下正确的描述是（ ）。",
      "options": [
       "continue 语句的作用是结束整个循环的执行",
       "只能在循环体内和 switch 语句体内使用 break 语句",
       "在循环体内使用 break 语句或 continue 语句的作用相同",
       "从多层循环嵌套中退出时，只能使用 goto 语句"
      ],
      "answer": "B",
      "analysis": "break 只能出现在循环或 switch 中；continue 只跳过本轮；多层循环也能用标志变量或 return 退出。",
      "id": "p2627mid2.1.10"
     },
     {
      "stem": "以下写法**错误**的是（ ）。",
      "options": [
       "int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};",
       "int b[3][4] = {new int[4]{1,2,3,4}, new int[4]{5,6,7,8}, new int[4]{9,10,11,12}};",
       "int c0[] = {1,2,3,4}; int c1[] = {5,6,7,8}; int c2[] = {9,10,11,12}; int *c[3] = {c0,c1,c2};",
       "int *d[3] = {new int[4]{1,2,3,4}, new int[4]{5,6,7,8}, new int[4]{9,10,11,12}};"
      ],
      "answer": "B",
      "analysis": "`new int[4]{...}` 的结果是 `int*`，不能拿来初始化 `int b[3][4]` 的 int 元素。C、D 是指针数组，C++11 起合法。",
      "id": "p2627mid2.1.11"
     },
     {
      "stem": "以下代码的输出结果是（ ）。",
      "code": "int x = 5, y = 10;\nint z = x > y ? x++ : y++;\ncout << x << \",\" << y << \",\" << z;",
      "options": [
       "5, 11, 10",
       "5, 10, 10",
       "5, 11, 11",
       "6, 10, 10"
      ],
      "answer": "A",
      "analysis": "x>y 为假，取 `y++` 的旧值 10 赋给 z，然后 y 变 11，x 不变。",
      "id": "p2627mid2.1.12"
     },
     {
      "stem": "执行以下程序段，输出为（ ）。",
      "code": "int a = 6, b = 21, m = 0;\nswitch (a % 3 + b % 2) {\n    case 0: m++; break;\n    case 1: m++;\n        switch (b % 2) {\n            default: m++;\n            case 0: m++; break;\n        }\n}\ncout << m << endl;",
      "options": [
       "1",
       "2",
       "3",
       "4"
      ],
      "answer": "C",
      "analysis": "`a%3+b%2 = 0+1 = 1`，进外层 case 1，m=1；内层 `b%2=1` 无匹配 case，进 default 使 m=2，再顺序贯穿 case 0 使 m=3。",
      "id": "p2627mid2.1.13"
     },
     {
      "stem": "关于选择结构和多重选择结构，以下代码的输出是什么？",
      "code": "int a = 2, b = 3, c = 4;\nif (a++ > 2 && b++ > 2) {\n    c = 5;\n}\nswitch (c) {\n    case 4: cout << \"A\";\n    case 5: cout << \"B\"; break;\n    default: cout << \"C\";\n}",
      "options": [
       "输出：A",
       "输出：B",
       "输出：AB",
       "输出：C"
      ],
      "answer": "C",
      "analysis": "`a++` 的旧值 2 不大于 2，但 a 仍自增为 3；`&&` 短路使 b 不自增，c 保持 4。case 4 没有 break，贯穿输出 A、B。",
      "id": "p2627mid2.1.14"
     },
     {
      "stem": "以下各组选项中，均能正确定义二维数组 a 的选项是（ ）。",
      "options": [
       "int a[][4];    int a[2][];",
       "int a[2][3] = {{0}, {0}};    int a[][3];",
       "int a[3][4] = {{0}, {0}};    int a[][4] = {{0}, {0}, {0}};",
       "int a[3][4];    int a[][4];"
      ],
      "answer": "C",
      "analysis": "C 中两条声明都合法：第二条能由初始化列表推断行数。其余各组都含有「缺维数且无法推断」的定义。",
      "id": "p2627mid2.1.15"
     },
     {
      "stem": "以下正确的函数声明形式是（ ）。",
      "options": [
       "double fun(int x, int y)",
       "double fun(int x; int y)",
       "double fun(int x, int y);",
       "double fun(int x, y);"
      ],
      "answer": "C",
      "analysis": "声明结尾要有分号；参数之间用逗号分隔，且每个参数都要写出类型。",
      "id": "p2627mid2.1.16"
     },
     {
      "stem": "以下**不正确**的语句是（ ）。",
      "options": [
       "if (x > y);",
       "if (x = y) && (x != 0) x += y;",
       "if (x != y) scanf(\"%d\", &x); else scanf(\"%d\", &y);",
       "if (x < y) {x++; y++;}"
      ],
      "answer": "B",
      "analysis": "B 把 `&&` 写在了 if 条件的右括号外面，语法错误，应为 `if ((x=y) && (x!=0)) x+=y;`。A 的分号构成空语句，语法合法。",
      "id": "p2627mid2.1.17"
     },
     {
      "stem": "对 `for（表达式 1；；表达式 3）` 可理解为（ ）。",
      "options": [
       "for（表达式 1；0；表达式 3）",
       "for（表达式 1；1；表达式 3）",
       "for（表达式 1；表达式 1；表达式 3）",
       "for（表达式 1；表达式 3；表达式 3）"
      ],
      "answer": "B",
      "analysis": "第二个表达式省略时按「恒真」处理，等价于写 1，靠 break / return 离开循环。",
      "id": "p2627mid2.1.18"
     },
     {
      "stem": "对于如下定义，执行后 a 的值是（ ）。",
      "code": "int a = 5;\nint &r = a;\nr = 10;",
      "options": [
       "5",
       "10",
       "编译错误",
       "不确定"
      ],
      "answer": "B",
      "analysis": "r 是 a 的引用别名，`r = 10` 就是在给 a 赋值。",
      "id": "p2627mid2.1.19"
     },
     {
      "stem": "有关 C++ 预编译指令，以下叙述正确的是（ ）。",
      "options": [
       "C++ 每行可以写多条预编译指令",
       "#include 指令中的文件名可含有路径信息",
       "C++ 的预编译指令可以以 # 或 // 开始",
       "C++ 中不管 #if 后的常量表达式是否为真，该部分都需要编译"
      ],
      "answer": "B",
      "analysis": "`#include \"sub/a.h\"` 这类带路径的写法是允许的。预处理指令必须以 # 开头，一行一条；#if 为假时分支不参与编译。",
      "id": "p2627mid2.1.20"
     }
    ]
   },
   {
    "title": "三、填空题",
    "type": "fill",
    "score": 2,
    "questions": [
     {
      "stem": "已知 `int a = 8;`，则运算 `a += a -= a / a` 后 a 的值为 ______；接着运算 `a += a %= 2 + a / a` 后 a 的值为 ______。",
      "answer": "14；4",
      "analysis": "先算右侧复合赋值：`a/a=1`，`a-=1` 得 7，外层 `a+=7` 得 14。第二式 `2+a/a=3`，`a%=3` 得 2，外层 `a+=2` 得 4。这类「同一表达式里多次修改同一对象」的写法在旧标准下是未定义行为，实际工程中不要这么写。",
      "id": "p2627mid2.2.1"
     },
     {
      "stem": "以下递归函数用于计算数组元素的累加和，请补全空缺部分。",
      "code": "int sumArray(int arr[], int n) {\n    if (n <= 0) return 0;\n    return ______;   // 补全这一行\n}",
      "answer": "return sumArray(arr, n - 1) + arr[n - 1];",
      "analysis": "递归求前 n-1 项之和，再加第 n 项 `arr[n-1]`（下标从 0 开始）。传参写数组名 arr，不能写 `arr[]`。",
      "id": "p2627mid2.2.2"
     },
     {
      "stem": "下列程序的功能是计算 1 到 10 的累加和（1 + 2 + … + 10），但运行结果不正确。请找出程序中有错误的行数。第一个错误在第 ______ 行，第二个错误在第 ______ 行。",
      "code": "1   #include <iostream>\n2   using namespace std;\n3\n4   int main()\n5   {\n6       int sum = 0, i;\n7       for (i = 1; i < 10; i++) {\n8           sum += i\n9       }\n10      cout << \"累加和为：\" << sum << endl;\n11\n12      return 0;\n13  }",
      "answer": "第 7 行；第 8 行",
      "analysis": "第 7 行 `i < 10` 漏掉了 10，应为 `i <= 10`；第 8 行缺分号，应为 `sum += i;`。改完后结果是 55。",
      "id": "p2627mid2.2.3"
     },
     {
      "stem": "当执行下列程序段时，输出结果是 ______。",
      "code": "#include <iostream>\nusing namespace std;\n\nint func(int n) {\n    if (n <= 1) return 1;\n    else return (2 + n * func(n - 1));\n}\n\nint main() {\n    int x = 4;\n    cout << func(x) << endl;\n    return 0;\n}",
      "answer": "58",
      "analysis": "func(1)=1；func(2)=2+2×1=4；func(3)=2+3×4=14；func(4)=2+4×14=58。",
      "id": "p2627mid2.2.4"
     },
     {
      "stem": "下面程序段的执行结果是 ______。",
      "code": "#include <iostream>\nusing namespace std;\n\nint f1() {\n    static int x = 1;\n    return ++x;\n}\n\nint f2(int x) {\n    static int y = 3;\n    x += y++;\n    return x;\n}\n\nint main() {\n    int x = 10;\n    cout << f1() << \",\";\n    cout << f2(x) << \",\";\n    cout << f1() << endl;\n    return 0;\n}",
      "answer": "2,13,3",
      "analysis": "静态局部变量只初始化一次：第一次 f1 把 x 从 1 改为 2 并返回 2；f2(10) 用 y 的旧值 3，返回 13，之后 y=4；第二次 f1 把保留的 x 从 2 改为 3 并返回 3。",
      "id": "p2627mid2.2.5"
     }
    ]
   },
   {
    "title": "四、程序补全题",
    "type": "code",
    "score": 8,
    "questions": [
     {
      "stem": "**生成斐波那契数列**\n\n编写函数 `fibArray`，生成斐波那契数列的前 n 项存入数组。递推定义：F(0)=0，F(1)=1，F(n)=F(n-1)+F(n-2)。\n\n输入：一个整数 n（1 ≤ n ≤ 40）\n输出：前 n 项斐波那契数，空格分隔，从 0、1 开始。\n样例输入 `5` → 样例输出 `0 1 1 2 3`",
      "answer": "void fibArray(int a[], int n) {\n    if (n <= 0) return;\n    a[0] = 0;\n    if (n == 1) return;\n    a[1] = 1;\n    for (int i = 2; i < n; ++i) {\n        a[i] = a[i - 1] + a[i - 2];\n    }\n}",
      "analysis": "先处理 n=1 的边界，再给 a[0]、a[1] 赋初值；从下标 2 开始每项为前两项之和。循环条件 `i<n` 保证最后写入 n-1。O(n)。",
      "id": "p2627mid2.3.1"
     },
     {
      "stem": "**统计高于平均值的个数**\n\n编写函数 `countAboveAverage`，统计数组中严格大于平均值的元素个数。\n\n输入：第一行 n（1≤n≤100），第二行 n 个整数。\n样例：`6` / `1 2 3 4 5 6` → 输出 `3`",
      "answer": "#include <iostream>\nusing namespace std;\n\nint countAboveAverage(int a[], int n) {\n    if (n <= 0) return 0;\n    long long sum = 0;\n    for (int i = 0; i < n; ++i) sum += a[i];\n    int count = 0;\n    for (int i = 0; i < n; ++i)\n        if (1LL * a[i] * n > sum) ++count;   // 交叉相乘，避免整数除法截断\n    return count;\n}\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    cout << countAboveAverage(a, n) << endl;\n    return 0;\n}",
      "analysis": "`a[i] > sum/n` 等价于 `a[i]*n > sum`，用整数交叉相乘既避开截断也避开浮点误差。`1LL` 让乘法按 long long 计算。注意是严格大于，不能写 `>=`。O(n)。",
      "id": "p2627mid2.3.2"
     },
     {
      "stem": "**正数求和**\n\n编写函数 `sumPositive`，统计数组中所有正数的和并返回。\n\n输入：第一行 n（1≤n≤100），第二行 n 个整数。\n样例：`5` / `-3 5 -1 2 -4` → 输出 `7`",
      "answer": "#include <iostream>\nusing namespace std;\n\nlong long sumPositive(int a[], int n) {\n    long long sum = 0;\n    for (int i = 0; i < n; ++i)\n        if (a[i] > 0) sum += a[i];\n    return sum;\n}\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    cout << sumPositive(a, n) << endl;\n    return 0;\n}",
      "analysis": "累加器从 0 开始，只累加 `a[i] > 0` 的元素；全为非正数时返回 0。用 long long 降低多个 int 相加溢出的风险。O(n)。",
      "id": "p2627mid2.3.3"
     }
    ]
   },
   {
    "title": "五、编程题",
    "type": "code",
    "score": 12,
    "questions": [
     {
      "stem": "**天平组合称重**\n\n给定 N 个砝码及质量，每个砝码最多用一次，砝码可以放天平两边，也可以不放。统计能称出的不同正整数质量的种数。\n\n输入：第一行 N（N≤500），随后 N 行每行一个不超过 200 的正整数；质量总和不超过 20000。\n样例输入 `3 / 1 / 3 / 9` → 样例输出 `13`",
      "answer": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, total = 0;\n    cin >> n;\n    vector<int> w(n);\n    for (int &x : w) { cin >> x; total += x; }\n\n    vector<char> dp(total + 1, 0), next(total + 1, 0);\n    dp[0] = 1;\n    int used = 0;\n    for (int x : w) {\n        next = dp;\n        for (int s = 0; s <= used; ++s) {\n            if (!dp[s]) continue;\n            next[s + x] = 1;                      // 放在轻的一边\n            int diff = (s >= x ? s - x : x - s);  // 放在重的一边\n            next[diff] = 1;\n        }\n        used += x;\n        dp.swap(next);\n    }\n\n    int count = 0;\n    for (int s = 1; s <= total; ++s)\n        if (dp[s]) ++count;\n    cout << count << endl;\n    return 0;\n}",
      "analysis": "`dp[s]` 表示已处理的砝码能否形成绝对质量差 s。加入质量 x 后有「不用 / s+x / |s-x|」三种转移，天平两边可互换所以只存绝对差。每轮先复制到 next 再只从旧 dp 转移，防止同一砝码用两次。不能只做普通子集和：1 和 3 还能相减称出 2。O(NS)。",
      "id": "p2627mid2.4.1"
     },
     {
      "stem": "**倍逆序式数**\n\n读入正整数 n，把十进制数字倒序得到 m。若 m 是 n 的整数倍 k，输出 `n*k=m`；否则输出 n 和 m。\n\n样例：输入 `1089` → 输出 `1089*9=9801`",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long x = n, m = 0;\n    while (x > 0) {\n        m = m * 10 + x % 10;\n        x /= 10;\n    }\n    if (m % n == 0)\n        cout << n << \"*\" << m / n << \"=\" << m << endl;\n    else\n        cout << n << \" \" << m << endl;\n    return 0;\n}",
      "analysis": "`x%10` 取末位，`m=m*10+x%10` 接到逆序数末尾，再 `x/=10` 删末位。不要直接改 n，否则无法再判断倍数。逆序数可能超出 int，用 long long。末尾的 0 倒序后成为前导 0，自然消失。",
      "id": "p2627mid2.4.2"
     },
     {
      "stem": "**cmd 图形化输出**\n\n根据 choice 绘制图形：`a` 三角形、`b` 矩形、`c` 平行四边形，用 `*` 绘制，多个图形按输入顺序连续输出。\n\n输入：第一行 T；之后 T 行，每行 `choice h w`（三角形的 w 不使用，以 0 占位）。\n规则：a → 第 i 行 h-i 个前导空格 + 2i-1 个星号；b → h 行、每行 w 个星号；c → 第 i 行 h-i 个前导空格 + w 个星号。\n样例输入 `3 / a 5 0 / b 5 7 / c 5 7`",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int T;\n    cin >> T;\n    while (T--) {\n        char choice;\n        int h, w;\n        cin >> choice >> h >> w;\n        for (int i = 1; i <= h; ++i) {\n            if (choice == 'a') {\n                for (int j = 0; j < h - i; ++j) cout << ' ';\n                for (int j = 0; j < 2 * i - 1; ++j) cout << '*';\n            } else if (choice == 'b') {\n                for (int j = 0; j < w; ++j) cout << '*';\n            } else {\n                for (int j = 0; j < h - i; ++j) cout << ' ';\n                for (int j = 0; j < w; ++j) cout << '*';\n            }\n            cout << endl;\n        }\n    }\n    return 0;\n}",
      "analysis": "逐行输出，关键是「前导空格数 = h-i」。三角形第 i 行是 2i-1 个星号；矩形没有缩进；平行四边形每行都缩进 h-i。只输出前导空格、不输出行尾空格。",
      "id": "p2627mid2.4.3"
     }
    ]
   }
  ],
  "count": 41,
  "totalScore": 110.0
 },
 {
  "id": "p2526mid1",
  "title": "2025–2026 期中 · 第一套",
  "year": "2025–2026",
  "term": "期中",
  "kind": "期中真题",
  "duration": 90,
  "tags": [
   "类与对象",
   "函数",
   "数组",
   "字符串"
  ],
  "note": "机考题型：判断 + 单选 + 程序片段补全 + 编程",
  "source": "25-26_高级语言程序设计A(C++)期中试卷.pdf",
  "sections": [
   {
    "title": "一、判断题",
    "type": "judge",
    "score": 1,
    "questions": [
     {
      "stem": "函数参数传递时，使用引用传递可以避免拷贝大的对象。",
      "answer": "T",
      "analysis": "引用是别名，形参不产生副本；再配合 const 既省拷贝又防误改。",
      "id": "p2526mid1.0.1"
     },
     {
      "stem": "类的成员初始化列表必须在构造函数体执行前完成初始化。",
      "answer": "T",
      "analysis": "初始化列表先于函数体执行，这也是 const 成员、引用成员只能在这里初始化的原因。",
      "id": "p2526mid1.0.2"
     },
     {
      "stem": "结构体不能继承其他类或结构体。",
      "answer": "F",
      "analysis": "C++ 中 struct 与 class 只差默认访问权限，struct 同样可以继承，也能有成员函数、虚函数。",
      "id": "p2526mid1.0.3"
     },
     {
      "stem": "类的友元函数是类的成员函数。",
      "answer": "F",
      "analysis": "友元函数是「有特权的外部函数」，不是成员函数，没有 this 指针。",
      "id": "p2526mid1.0.4"
     },
     {
      "stem": "函数内定义的静态局部变量只在第一次调用时初始化。",
      "answer": "T",
      "analysis": "静态局部变量存放在静态区，程序运行期间只初始化一次，之后跨调用保持值。",
      "id": "p2526mid1.0.5"
     },
     {
      "stem": "switch 语句中的 default 段，只能放在 switch 语句的末尾，不能放在开头或中间。",
      "answer": "F",
      "analysis": "default 可以放在任意位置，只是匹配时会跳过去执行；放在中间时注意 fallthrough。",
      "id": "p2526mid1.0.6"
     },
     {
      "stem": "函数原型声明时可以省略形参名，只保留参数类型。",
      "answer": "T",
      "analysis": "`double fun(int, double);` 合法，声明只需类型，定义才需要形参名。",
      "id": "p2526mid1.0.7"
     },
     {
      "stem": "默认形参只能出现在函数定义中，并且有默认参数的形参必须位于参数列表的最后。",
      "answer": "F",
      "analysis": "前半句错：默认形参通常写在声明里（同一作用域只能给一次默认值）；后半句对，带默认值的参数必须在右侧。",
      "id": "p2526mid1.0.8"
     },
     {
      "stem": "移位运算在移位操作中，所移出的空位需要补 0。",
      "answer": "F",
      "analysis": "无符号数左移补 0；右移补什么取决于实现/符号位，有符号负数右移一般是算术右移（补符号位）。说「都需要补 0」是错的。",
      "id": "p2526mid1.0.9"
     },
     {
      "stem": "类的 const 对象只能调用 const 成员函数。",
      "answer": "T",
      "analysis": "常对象的 this 是 `const T*`，非 const 成员函数无法绑定，所以只能调常成员函数。",
      "id": "p2526mid1.0.10"
     }
    ]
   },
   {
    "title": "二、单选题",
    "type": "single",
    "score": 1.5,
    "questions": [
     {
      "stem": "若有如下定义，以下哪项描述是正确的？",
      "code": "char str[] = \"hello\";\nstring s(str);",
      "options": [
       "s 和 str 共享内存",
       "修改 str 会影响 s",
       "s 是动态分配的字符串对象",
       "s 的内容不可变"
      ],
      "answer": "C",
      "analysis": "`string s(str)` 是按字符数组内容构造一个新的 string 对象，内部自行管理内存，与 str 不共享。",
      "id": "p2526mid1.1.1"
     },
     {
      "stem": "前向引用声明主要用于解决什么问题？",
      "options": [
       "循环依赖",
       "内存泄漏",
       "名称冲突",
       "函数重载"
      ],
      "answer": "A",
      "analysis": "两个类互相引用（A 里有 B*，B 里有 A*）时，先声明 `class B;` 打破循环依赖。",
      "id": "p2526mid1.1.2"
     },
     {
      "stem": "执行以下程序段后，变量 a，b，c 的值分别为？",
      "code": "int x = 10, y = 9;\nint a, b, c;\na = (--x == y++) ? --x : ++y;\nb = x++;\nc = y;",
      "options": [
       "a = 9, b = 9, c = 9",
       "a = 8, b = 8, c = 10",
       "a = 9, b = 10, c = 9",
       "a = 9, b = 10, c = 11"
      ],
      "answer": "B",
      "analysis": "`--x`→9，`y++` 以 9 比较后 y=10，条件成立；再 `--x`→8 赋给 a；`b=x++` 得 8、x 变 9；c=10。",
      "id": "p2526mid1.1.3"
     },
     {
      "stem": "若定义 `string str;`，当执行 `cin >> str;` 时，从键盘输入 `C++ is my favorite language!`，则 str = ？",
      "options": [
       "C++ is my favorite language!",
       "C++",
       "C++ is",
       "C++ is my favorite language"
      ],
      "answer": "B",
      "analysis": "`cin >>` 以空白（空格、制表、换行）为分隔，只读第一个单词。要读整行用 `getline(cin, str)`。",
      "id": "p2526mid1.1.4"
     },
     {
      "stem": "为了避免在嵌套的条件语句 if-else 中产生二义性，C++ 语言规定：else 子句总是与（ ）配对。",
      "options": [
       "缩排位置相同的 if",
       "同一行上的 if",
       "其之后最近的 if",
       "其之前最近的 if"
      ],
      "answer": "D",
      "analysis": "悬挂 else 问题：else 与它之前最近的、尚未配对的 if 结合。",
      "id": "p2526mid1.1.5"
     },
     {
      "stem": "执行以下代码后，输出结果正确的是？",
      "code": "int a = 2, b = 3;\nprintf(a > b ? \"**&&a=%d\" : \"##++b=%d\", a, b);",
      "options": [
       "输出格式不正确",
       "输出为：**&&a=2",
       "输出为：##++b=2",
       "输出为：##++b=3"
      ],
      "answer": "C",
      "analysis": "条件为假取 `\"##++b=%d\"` 作格式串，`%d` 对应第一个可变参数 a=2，所以输出 `##++b=2`；b 并没有自增，只是字符串里有 `++` 字样。",
      "id": "p2526mid1.1.6"
     },
     {
      "stem": "以下程序的输出结果是？",
      "code": "#include <iostream>\nusing namespace std;\nint i;\nint main()\n{\n    i = 4;\n    {\n        int i;\n        i = 3;\n        cout << i << \"\\t\";\n    }\n    cout << i << endl;\n    return 0;\n}",
      "options": [
       "3 3",
       "3 4",
       "4 3",
       "4 4"
      ],
      "answer": "B",
      "analysis": "内层花括号里定义的是局部 i，遮蔽了全局 i；出块后 `cout << i` 又用回全局的 4。",
      "id": "p2526mid1.1.7"
     },
     {
      "stem": "以下正确的函数声明形式是？",
      "options": [
       "double fun(int x, int y)",
       "double fun(int x; int y)",
       "double fun(int x, int y);",
       "double fun(int x, y);"
      ],
      "answer": "C",
      "analysis": "声明要有分号、参数用逗号分隔、每个参数都要写类型。",
      "id": "p2526mid1.1.8"
     },
     {
      "stem": "下列哪个标识符是合法的？",
      "options": [
       "3to4",
       "COUT",
       "PI_3.14",
       "const"
      ],
      "answer": "B",
      "analysis": "标识符只能由字母、数字、下划线组成且不以数字开头，不能是关键字。`COUT` 大小写与 cout 不同，是合法标识符。",
      "id": "p2526mid1.1.9"
     },
     {
      "stem": "程序如下，fun 函数的返回值类型和 x 的值分别是？",
      "code": "int fun() {\n    ......\n    return 3.14;\n}\nint main() {\n    double x = fun();\n    ......\n}",
      "options": [
       "int，3.14",
       "int，3",
       "double，3.14",
       "double，3"
      ],
      "answer": "B",
      "analysis": "函数返回类型是 int，`return 3.14` 会先截断成 3，再赋值给 double 的 x，得到 3。",
      "id": "p2526mid1.1.10"
     },
     {
      "stem": "注释是程序的重要组成部分，关于 C++ 的注释方式，正确的是？",
      "options": [
       "使用 \" ' \" 开始注释",
       "使用 \" <!--……--> \" 进行注释",
       "\" /*……*/ \" 的有效范围只有一行，\" // \" 的有效范围可以跨越多行",
       "\" // \" 的有效范围只有一行，\" /*……*/ \" 的有效范围可以跨越多行"
      ],
      "answer": "D",
      "analysis": "`//` 到行末；`/* */` 可跨行（但不能嵌套）。",
      "id": "p2526mid1.1.11"
     },
     {
      "stem": "假设有如下的定义 `int m=n=a=b=4;`，则执行表达式 `(m=a>b)&&(n=a>=b)` 后，m、n 的值分别为？",
      "options": [
       "0 1",
       "0 4",
       "4 0",
       "4 4"
      ],
      "answer": "B",
      "analysis": "`a>b` 为假，m=0；`&&` 左侧为假发生短路，右侧不执行，n 保持 4。",
      "id": "p2526mid1.1.12"
     },
     {
      "stem": "若定义 `const int N = 10;`，下列哪项操作是合法的？",
      "options": [
       "int arr[N];",
       "N = 20;",
       "cin >> N;",
       "cin >> &N;"
      ],
      "answer": "A",
      "analysis": "const 常量可作数组长度；B、C 试图修改常量，D 也非法（不能取常量的地址去读入）。",
      "id": "p2526mid1.1.13"
     },
     {
      "stem": "下列语句不正确的是？",
      "options": [
       "const int buffer = 256;",
       "const int temp;",
       "const double *point;",
       "double* const pt = new double(5.5);"
      ],
      "answer": "B",
      "analysis": "const 变量定义时必须初始化，B 缺初值。",
      "id": "p2526mid1.1.14"
     },
     {
      "stem": "下列哪个表达式的结果不是左值？",
      "options": [
       "x + y",
       "a[i]",
       "*p",
       "func()"
      ],
      "answer": "A",
      "analysis": "`x+y` 是临时值；`a[i]`、`*p` 是左值；`func()` 返回引用时才是左值。",
      "id": "p2526mid1.1.15"
     },
     {
      "stem": "若要从字符串读取内容，应使用哪个类？",
      "options": [
       "istringstream",
       "ostringstream",
       "stringstream",
       "以上 A 和 C"
      ],
      "answer": "D",
      "analysis": "`istringstream` 专做输入；`stringstream` 既能读也能写，所以 A 和 C 都可以。",
      "id": "p2526mid1.1.16"
     },
     {
      "stem": "关于 switch 语句的描述，错误的是？",
      "options": [
       "表达式类型可以是 char",
       "每个 case 标签必须唯一",
       "必须包含 default 分支",
       "可以嵌套使用 if-else"
      ],
      "answer": "C",
      "analysis": "default 分支可以省略。",
      "id": "p2526mid1.1.17"
     },
     {
      "stem": "下列关于全局变量的描述错误的是？",
      "options": [
       "默认初始化为 0",
       "生命周期从声明开始贯穿整个程序",
       "可以通过 extern 跨文件访问",
       "全局变量的数据存储在堆区"
      ],
      "answer": "D",
      "analysis": "全局变量在静态存储区（数据段/BSS 段），不在堆区。",
      "id": "p2526mid1.1.18"
     },
     {
      "stem": "函数重载时，编译器区分对应函数的依据，不包括以下哪项？",
      "options": [
       "参数数量不同",
       "参数类型不同",
       "参数顺序不同",
       "返回类型不同"
      ],
      "answer": "D",
      "analysis": "返回类型不参与重载决议。",
      "id": "p2526mid1.1.19"
     },
     {
      "stem": "假设有如下的定义，则执行以下语句 `y = x++` 后，变量 x 和 y 的值分别为？",
      "code": "int x = 8;\nint y = 9;",
      "options": [
       "8 8",
       "8 9",
       "9 8",
       "9 9"
      ],
      "answer": "C",
      "analysis": "后置自增先把旧值 8 赋给 y，再让 x 变成 9。",
      "id": "p2526mid1.1.20"
     }
    ]
   },
   {
    "title": "三、程序片段编程题",
    "type": "code",
    "score": 5,
    "questions": [
     {
      "stem": "**二维数组转置并求主对角线之和**\n\n补全下面程序中的空白：`transposeAndSumDiagonal()` 把 matrix 行列转置后存入 result，并返回主对角线元素之和。\n\n样例输出：\n```\nTransposed Matrix:\n1 4 7\n2 5 8\n3 6 9\nDiagonal Sum: 15\n```",
      "code": "int transposeAndSumDiagonal(int matrix[][3], int result[][3], int size) {\n    int sum = 0;\n    for (int i = 0; i < size; ++i)\n        for (int j = 0; j < size; ++j) {\n            result[j][i]=matrix[i][j];      // 空1\n        if (i == j)\n            sum+=matrix[i][j];              // 空2\n        }\n    return sum;                             // 空3\n}\n\nbool validateSize(int size) {\n    if (size <= 0 || size > 10) {\n        cout << \"Invalid matrix size\" << endl;\n        return false;                       // 空4\n    }\n    return true;                            // 空5\n}",
      "answer": "空1：result[j][i] = matrix[i][j];\n空2：sum += matrix[i][j];\n空3：return sum;\n空4：return false;\n空5：return true;",
      "analysis": "转置就是行列下标互换；主对角线是 `i == j` 的位置。注意空2 在外层 for 的 `if (i==j)` 里只累加一次对角线元素。",
      "id": "p2526mid1.2.1"
     },
     {
      "stem": "**字符串流处理 + 单词统计**\n\n用 `istringstream` 分割单词，统计单词总数与最长单词长度；把除字母和空格外的字符替换成下划线。\n\n样例：输入 `Good luck to all classmates!` → `Total words: 5`、`Max length: 11`",
      "code": "void countWords(const string& text, int& total, long unsigned int& maxLength)\n{\n    istringstream iss(text);\n    string word;\n    total = 0;\n    maxLength = 0;\n    while (iss >> word)\n    {\n        if (!isAlphaWord(word))\n        {\n            word=processText(word);         // 空1\n        }\n        ++total;\n        if (word.length() > maxLength)\n            maxLength=word.length();        // 空2\n    }\n}\n\nbool isAlphaWord(const string& word)\n{\n    for (char c : word)\n        if (!isalpha(c))\n            return false;                   // 空3\n    return true;\n}\n\nstring processText(const string& input)\n{\n    string cleaned;\n    for (char c : input)\n        if ((isalnum(c) || c == ' ') && !isdigit(c))\n            cleaned+=c;                     // 空4\n        else\n            cleaned+='_';                   // 空5\n    cout << \"Cleaned Text: \" << cleaned << endl;\n    return cleaned;\n}",
      "answer": "空1：word = processText(word);\n空2：maxLength = word.length();\n空3：return false;\n空4：cleaned += c;\n空5：cleaned += '_';",
      "analysis": "`iss >> word` 按空白切词；`isAlphaWord` 全字母返回 true，否则 false；清洗时保留字母，其它（含数字、标点）一律换成 `_`。注意 maxLength 要用 `word.length()` 而不是 word 本身。",
      "id": "p2526mid1.2.2"
     }
    ]
   },
   {
    "title": "四、编程题",
    "type": "code",
    "score": 10,
    "questions": [
     {
      "stem": "**设计日期类 Date**\n\n数据成员 `year`、`month`、`day`；构造函数接收年月日；`toText()` 返回 `\"2024-11-14\"` 形式的字符串；`nextDay()` 返回后一天的 Date；`prevDay()` 返回前一天的 Date。\n\n样例：输入 `1979 1 16` → `Date:1979-1-16,Next Day:1979-1-17,Prev Day:1979-1-15`\n闰年规则：四年一闰，百年不闰，四百年又闰。",
      "answer": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Date {\n    int year, month, day;\n    static bool isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }\n    static int daysIn(int y, int m) {\n        static const int d[] = {0,31,28,31,30,31,30,31,31,30,31,30,31};\n        return (m == 2 && isLeap(y)) ? 29 : d[m];\n    }\npublic:\n    Date(int y = 0, int m = 1, int d = 1) : year(y), month(m), day(d) {}\n    string toText() const {\n        return to_string(year) + \"-\" + to_string(month) + \"-\" + to_string(day);\n    }\n    Date nextDay() const {\n        Date t = *this;\n        if (++t.day > daysIn(t.year, t.month)) {\n            t.day = 1;\n            if (++t.month > 12) { t.month = 1; ++t.year; }\n        }\n        return t;\n    }\n    Date prevDay() const {\n        Date t = *this;\n        if (--t.day == 0) {\n            if (--t.month == 0) { t.month = 12; --t.year; }\n            t.day = daysIn(t.year, t.month);\n        }\n        return t;\n    }\n};",
      "analysis": "关键是把「每月天数」抽成函数，闰年只在 2 月生效。nextDay 先加天后判断进位；prevDay 先减天，减到 0 就退到上个月的最后一天（注意上个月天数要用退位后的年月算）。",
      "id": "p2526mid1.3.1"
     },
     {
      "stem": "**使用栈检测括号是否匹配**\n\n检查字符数组中的 `()`、`[]`、`{}` 是否成对且嵌套正确，输出 `Balanced` 或 `Not Balanced`。\n\n样例：输入 `{()}[]` → 输出 `Balanced`",
      "answer": "#include <iostream>\n#include <stack>\n#include <cstring>\nusing namespace std;\n\nbool isBalanced(char expr[]) {\n    stack<char> st;\n    for (int i = 0; expr[i] != '\\0'; ++i) {\n        char c = expr[i];\n        if (c == '(' || c == '[' || c == '{') st.push(c);\n        else if (c == ')' || c == ']' || c == '}') {\n            if (st.empty()) return false;\n            char t = st.top(); st.pop();\n            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{'))\n                return false;\n        }\n    }\n    return st.empty();\n}",
      "analysis": "左括号入栈；右括号出栈时检查类型是否配对；最后栈必须为空。三个易错点：右括号来时栈已空、类型不匹配、扫完后栈里还有残留。",
      "id": "p2526mid1.3.2"
     },
     {
      "stem": "**接雨水**\n\n给定 12 个非负整数表示柱子高度（宽度 1），计算下雨后能接住多少雨水。\n样例：`0 1 0 2 1 0 1 3 2 1 2 1` → `6`",
      "answer": "#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int h[12];\n    for (int i = 0; i < 12; ++i) cin >> h[i];\n    int water = 0;\n    for (int i = 1; i < 11; ++i) {\n        int left = *max_element(h, h + i);        // 左边最高\n        int right = *max_element(h + i + 1, h + 12); // 右边最高\n        int level = min(left, right);\n        if (level > h[i]) water += level - h[i];\n    }\n    cout << water << endl;\n    return 0;\n}",
      "analysis": "每个位置能存的水 = `min(左边最高, 右边最高) - 自身高度`（为负则 0）。双指针可优化到 O(n)：维护 leftMax/rightMax，谁小移动谁。",
      "id": "p2526mid1.3.3"
     },
     {
      "stem": "**大数乘法**\n\n计算两个最长十位的十进制正整数的乘积并输出。\n样例：`1234567890 9876543210` → `12193263111263526900`",
      "answer": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string a, b;\n    cin >> a >> b;\n    vector<int> r(a.size() + b.size(), 0);\n    for (int i = (int)a.size() - 1; i >= 0; --i)\n        for (int j = (int)b.size() - 1; j >= 0; --j)\n            r[i + j + 1] += (a[i] - '0') * (b[j] - '0');\n    for (int k = (int)r.size() - 1; k > 0; --k) {\n        r[k - 1] += r[k] / 10;\n        r[k] %= 10;\n    }\n    int p = 0;\n    while (p < (int)r.size() - 1 && r[p] == 0) ++p;\n    for (; p < (int)r.size(); ++p) cout << r[p];\n    cout << endl;\n    return 0;\n}",
      "analysis": "竖式乘法：`r[i+j+1] += a[i]*b[j]`，再从后往前统一进位，最后跳过前导 0。十位数相乘会超过 long long 的 19 位安全范围吗？——两个 10 位数乘积最多 20 位，long long 装不下，所以必须用字符串/数组。",
      "id": "p2526mid1.3.4"
     },
     {
      "stem": "**删除重复字符**\n\n实现 `int DeleteSame(char *oldstr, char *newstr);`：删除 oldstr 中重复出现的字符，只保留首次出现的，结果存入 newstr，返回被删除的字符个数（字符串最长 49）。\n\n样例：`helloC++` → 输出 `heloC+`，删除 2 个",
      "answer": "#include <iostream>\nusing namespace std;\n\nint DeleteSame(char *oldstr, char *newstr) {\n    bool seen[256] = {false};\n    int k = 0, removed = 0;\n    for (int i = 0; oldstr[i] != '\\0'; ++i) {\n        unsigned char c = (unsigned char)oldstr[i];\n        if (!seen[c]) { seen[c] = true; newstr[k++] = oldstr[i]; }\n        else ++removed;\n    }\n    newstr[k] = '\\0';\n    return removed;\n}",
      "analysis": "用 256 个桶标记「这个字符出现过没有」，一次遍历即可；`unsigned char` 避免负下标。注意 newstr 要手动补 `'\\0'`。",
      "id": "p2526mid1.3.5"
     }
    ]
   }
  ],
  "count": 37,
  "totalScore": 100.0
 },
 {
  "id": "p2526mock1",
  "title": "2025–2026 期末 · 模拟卷一",
  "year": "2025–2026",
  "term": "期末",
  "kind": "模拟卷",
  "duration": 120,
  "tags": [
   "综合",
   "继承多态",
   "运算符重载",
   "文件"
  ],
  "note": "判断 / 单选 / 多选 / 程序填空 / 编程，覆盖面最广",
  "source": "25-26第一套模拟卷_高级语言程序设计A(C++).pdf",
  "sections": [
   {
    "title": "一、判断题",
    "type": "judge",
    "score": 2,
    "questions": [
     {
      "stem": "在多重继承中，如果两个基类都有一个同名的虚函数，派生类必须重写（覆盖）这个函数，否则会产生二义性错误。",
      "answer": "F",
      "analysis": "两个基类有同名虚函数时，派生类不重写只是产生「二义性」的调用歧义（需用 `A::f()` 限定），并不会编译错误，也不是「必须」重写。若确实要统一接口，才用 `using A::f;` 或重写。",
      "id": "p2526mock1.0.1"
     },
     {
      "stem": "对于 `std::string` 类型的变量 s，执行 `s.substr(1, 3)` 后，返回的是从下标为 1 的字符开始，长度为 3 的子串。",
      "answer": "T",
      "analysis": "`substr(pos, count)` 的第二个参数是长度不是结束下标。",
      "id": "p2526mock1.0.2"
     },
     {
      "stem": "如果派生类的析构函数是虚函数，那么基类的析构函数也必须是虚函数，否则会导致编译错误。",
      "answer": "F",
      "analysis": "不构成编译错误。正确说法是：基类析构函数应为虚函数，否则通过基类指针 delete 派生类对象时行为未定义。",
      "id": "p2526mock1.0.3"
     },
     {
      "stem": "在 C++ 中，`NULL` 和 `nullptr` 是完全等价的，可以随意互换使用，且 `nullptr` 的类型是 `void*`。",
      "answer": "F",
      "analysis": "`nullptr` 的类型是 `std::nullptr_t`，不是 `void*`；`NULL` 通常是整数 0 的宏，重载决议时可能选中 `int` 版本，二者不等价。",
      "id": "p2526mock1.0.4"
     },
     {
      "stem": "在 C++ 中，表达式 `5 / 2` 的结果是 2.5。",
      "answer": "F",
      "analysis": "两个操作数都是 int，做整数除法得 2。要 2.5 需写 `5 / 2.0`。",
      "id": "p2526mock1.0.5"
     }
    ]
   },
   {
    "title": "二、单选题",
    "type": "single",
    "score": 2,
    "questions": [
     {
      "stem": "以下关于函数声明和定义的说法，错误的是（ ）。",
      "options": [
       "函数声明通常放在头文件或主函数之前，用于告诉编译器函数的名字、返回类型和参数列表。",
       "函数定义包含了函数的具体实现（函数体）。",
       "如果函数定义写在主函数 main 之前，可以省略函数声明。",
       "函数声明和函数定义的参数列表可以不一致，编译器会自动匹配。"
      ],
      "answer": "D",
      "analysis": "声明与定义的参数列表必须一致（默认参数除外），否则视为不同函数或直接报错。",
      "id": "p2526mock1.1.1"
     },
     {
      "stem": "关于函数的返回值，下列描述正确的是（ ）。",
      "options": [
       "一个函数可以有多个 return 语句，但只能返回一个值（除非使用结构体或引用等特殊手段）。",
       "如果函数的返回类型是 void，则函数体内不能出现 return 语句。",
       "函数返回值的类型由 return 语句中表达式的类型决定，与函数定义的返回类型无关。",
       "函数执行完所有语句后，如果不写 return，默认返回 0。"
      ],
      "answer": "A",
      "analysis": "void 函数可以写 `return;`（不带值）；返回类型由声明决定，return 表达式会被转换；非 void 函数不写 return 是未定义行为，不是「默认 0」。",
      "id": "p2526mock1.1.2"
     },
     {
      "stem": "若希望在函数内部修改实参的值，应使用哪种参数传递方式？（ ）",
      "options": [
       "值传递",
       "指针传递",
       "引用传递",
       "B 和 C 都可以"
      ],
      "answer": "D",
      "analysis": "指针和引用都能让函数改到实参，区别只是语法与是否可为空。",
      "id": "p2526mock1.1.3"
     },
     {
      "stem": "关于「值传递」，下列说法正确的是（ ）。",
      "options": [
       "形参是实参的别名，对形参的操作就是对实参的操作。",
       "形参是实参的拷贝，修改形参不会影响实参的值。",
       "形参是指向实参地址的指针。",
       "值传递比引用传递效率更高，因为不需要创建副本。"
      ],
      "answer": "B",
      "analysis": "值传递要构造副本，大对象时代价高，所以常用 `const T&`。",
      "id": "p2526mock1.1.4"
     },
     {
      "stem": "关于函数重载的描述，下列错误的是（ ）。",
      "options": [
       "重载函数的函数名必须相同。",
       "重载函数的参数列表（参数个数、类型或顺序）必须不同。",
       "重载函数的返回类型必须不同。",
       "函数重载允许使用相同的函数名来处理不同类型或数量的数据。"
      ],
      "answer": "C",
      "analysis": "仅返回类型不同不构成重载，会报「重定义」。",
      "id": "p2526mock1.1.5"
     }
    ]
   },
   {
    "title": "三、多选题",
    "type": "multi",
    "score": 2,
    "questions": [
     {
      "stem": "下列关于抽象类和接口的描述，正确的是？",
      "options": [
       "包含纯虚函数的类是抽象类，不能直接实例化对象。",
       "抽象类的派生类如果不实现所有的纯虚函数，该派生类仍然是抽象类。",
       "通过定义只包含纯虚函数的类来实现类似「接口」的机制。",
       "纯虚函数的定义形式是 virtual void func() {}。"
      ],
      "answer": "ABC",
      "analysis": "纯虚函数写法是 `virtual void func() = 0;`，D 给的是空实现的普通虚函数，所以 D 错。",
      "id": "p2526mock1.2.1"
     },
     {
      "stem": "下列哪些情况会导致编译器合成默认的构造函数？",
      "options": [
       "类中包含一个 const 数据成员。",
       "类中包含一个没有默认构造函数的类类型成员。",
       "类的基类没有默认构造函数。",
       "类中定义了析构函数。"
      ],
      "answer": "BC",
      "analysis": "B、C 时编译器需要合成默认构造却无法完成初始化，于是报错（更准确地说：需要合成但被定义为 delete）。有 const 成员只要在初始化列表里给值就行；定义析构函数不影响默认构造的合成。",
      "id": "p2526mock1.2.2"
     },
     {
      "stem": "关于静态成员（static），下列叙述正确的是？",
      "options": [
       "静态数据成员必须在类外进行定义和初始化。",
       "静态成员函数可以直接访问类中的非静态数据成员。",
       "静态成员函数没有 this 指针。",
       "静态数据成员不属于某个具体的对象，而是属于整个类。"
      ],
      "answer": "ACD",
      "analysis": "静态成员函数没有 this，因此不能直接访问非静态成员，B 错。C++17 起可用 `inline static int x = 0;` 在类内定义。",
      "id": "p2526mock1.2.3"
     },
     {
      "stem": "下列关于常量（const）和引用的叙述中，正确的是？",
      "options": [
       "const 数据成员只能通过构造函数的初始化列表进行初始化。",
       "常对象只能调用常成员函数，不能调用普通的成员函数。",
       "引用在定义时必须初始化，且一旦绑定就不能再指向其他变量。",
       "指针常量（如 int* const p）定义后，其指向的地址可以改变，但指向的内容不能改变。"
      ],
      "answer": "ABC",
      "analysis": "`int* const p` 是「指针本身是常量」：地址不能改，内容可以改，D 说反了。",
      "id": "p2526mock1.2.4"
     },
     {
      "stem": "下列关于运算符重载的叙述中，错误的是？",
      "options": [
       "运算符重载可以改变运算符的优先级和结合性。",
       "可以通过友元函数重载赋值运算符 =。",
       "下标运算符 [] 只能作为类的成员函数重载。",
       "重载的运算符必须至少有一个操作数是用户自定义类型（类类型）。"
      ],
      "answer": "AB",
      "analysis": "优先级和结合性固定不变；`=`、`[]`、`()`、`->` 必须是成员函数，不能用友元重载。",
      "id": "p2526mock1.2.5"
     }
    ]
   },
   {
    "title": "四、程序填空题",
    "type": "code",
    "score": 4,
    "questions": [
     {
      "stem": "**main.cpp：形状选择与计算**\n\n基于类的继承实现矩形、圆形的周长面积计算：键盘输入选择子类、判断输入是否合法、计算并输出、询问是否继续。请补齐注释提示的代码。",
      "code": "int main() {\n    char continueChar;\n    do {\n        Shape*shape=0;                      // 空1\n        char shapeType;\n        std::cout << \"请选择形状类型 (R for Rectangle, C for Circle): \";\n        std::cin >> shapeType;\n        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');\n        if (shapeType == 'R' || shapeType == 'r') {\n            double width, height;\n            while(true)                     // 空2\n            {\n                std::cout << \"请输入矩形的长: \";\n                std::cin>>height;           // 空3\n                std::cout << \"请输入矩形的宽: \";\n                std::cin>>width;            // 空4\n                if (width > height) { /* 提示重输 */ }\n                else {\n                    shape=new Rectangle(width,height);  // 空5\n                    break;\n                }\n            }\n        } else if (shapeType == 'C' || shapeType == 'c') {\n            double radius;\n            std::cout << \"请输入圆形的半径: \";\n            std::cin >> radius;\n            shape=new Circle(radius);       // 空6\n        } else { continue; }\n        if (shape) {\n            shape->display();\n            delete shape;                   // 空7\n        }\n        std::cout<<\"是否继续?(y for yes, n for no):\"   // 空8\n        std::cin >> continueChar;\n        std::cin.ignore(std::numeric_limits<std::streamsize>::max(),'\\n');  // 空9\n    } while (continueChar == 'y' || continueChar == 'Y');\n    return 0;\n}",
      "answer": "空1：Shape* shape = 0;\n空2：while (true)（或 while (1)）\n空3：std::cin >> height;\n空4：std::cin >> width;\n空5：shape = new Rectangle(width, height);\n空6：shape = new Circle(radius);\n空7：delete shape;\n空8：std::cout << \"是否继续? (y for yes, n for no): \";\n空9：std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');",
      "analysis": "基类指针指向派生类对象（多态）；new 出来的对象必须 delete，否则内存泄漏。`cin.ignore(..., '\\n')` 用来清掉输入缓冲区里残留的换行，否则下一次 `cin >> shapeType` 会直接读到换行。",
      "id": "p2526mock1.3.1"
     },
     {
      "stem": "**Shape.h：抽象类与两个派生类**\n\n实现抽象类 Shape 及子类 Rectangle、Circle 对 Shape 的继承，并声明面积、周长的计算接口。",
      "code": "class Shape {\npublic:\n    // 纯虚函数：计算面积和周长\n        virtual double getArea()=0;         // 空1\n        virtual double getPerim()=0;        // 空2\n    virtual void display() const = 0;\n        virtual ~Shape(){}                  // 空3\n};\n\nclass Rectangle: public Shape             // 空4\n{\nprivate:\n    double width, height;\npublic:\n          Rectangle();                  // 空5\n          Rectangle(double w,double h); // 空6\n          ~Rectangle(){}                // 空7\n    double getWidth() const;\n    double getHeight() const;\n    void setWidth(double w);\n    void setHeight(double h);\n    double getArea()override;           // 空8\n    double getPerim()override;          // 空9\n    void display() const override;\n};\n\nclass Circle:public Shape               // 空10\n{\nprivate:\n    double radius;\npublic:\n          Circle();                     // 空11\n          Circle(double r);             // 空12\n          ~Circle(){}                   // 空13\n    double getRadius() const;\n    void setRadius(double r);\n        double getArea()override;       // 空14\n        double getPerim()override;      // 空15\n    void display() const override;\n};",
      "answer": "空1：virtual double getArea() const = 0;\n空2：virtual double getPerim() const = 0;\n空3：virtual ~Shape() {}\n空4：class Rectangle : public Shape\n空5：Rectangle();\n空6：Rectangle(double w, double h);\n空7：virtual ~Rectangle() {}\n空8：double getArea() const override;\n空9：double getPerim() const override;\n空10：class Circle : public Shape\n空11：Circle();\n空12：Circle(double r);\n空13：virtual ~Circle() {}\n空14：double getArea() const override;\n空15：double getPerim() const override;",
      "analysis": "要点：① 纯虚函数 `= 0`；② 基类析构必须 virtual，派生类析构跟着写 virtual；③ 派生类用 `: public Shape` 公有继承；④ 重写时 `const` 必须与基类一致，否则是「隐藏」不是「重写」；⑤ 加 `override` 让编译器帮你检查签名。",
      "id": "p2526mock1.3.2"
     }
    ]
   },
   {
    "title": "五、编程题",
    "type": "code",
    "score": 15,
    "questions": [
     {
      "stem": "**cmd 图形化输出**\n\n第一行 T 组测试；每组一行 `choice h w`，a 三角形 / b 矩形 / c 平行四边形，w 对三角形不用（0 占位）。\n\n样例输入 `3 / a 5 0 / b 5 7 / c 5 7`，输出依次为 5 行三角形、5 行 7 星矩形、5 行 7 星平行四边形（每行左移一格）。",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int T; cin >> T;\n    while (T--) {\n        char ch; int h, w;\n        cin >> ch >> h >> w;\n        for (int i = 1; i <= h; ++i) {\n            if (ch == 'a') {\n                for (int j = 0; j < h - i; ++j) cout << ' ';\n                for (int j = 0; j < 2 * i - 1; ++j) cout << '*';\n            } else if (ch == 'b') {\n                for (int j = 0; j < w; ++j) cout << '*';\n            } else {\n                for (int j = 0; j < h - i; ++j) cout << ' ';\n                for (int j = 0; j < w; ++j) cout << '*';\n            }\n            cout << '\\n';\n        }\n    }\n    return 0;\n}",
      "analysis": "前导空格 = h-i，是这三种图形的共同规律；三角形星号数 = 2i-1。注意不要输出行尾空格。",
      "id": "p2526mock1.4.1"
     },
     {
      "stem": "**文件加密**\n\n用一个字母串作密钥：先去重，再把字母表中其余字母反序追加，形成 26 个字母的替换表。\n\n例：密钥 `feather` → 去重 `feathr` → 追加 `zyxwvusqponmlkjigdcb` → 得到\n\n```\nabcdefghijklmnopqrstuvwxyz\nfeathrzyxwvusqponmlkjigdcb\n```\n\n从标准输入读密钥，从 `encrypt.txt` 读内容（全小写），加密后写到 `output.txt`，非字母不处理。\n\n样例：密钥 `feather`，文件内容 `c language is wonderful.` → `a ufqzjfzh xl gpqthmrju.`",
      "answer": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string key;\n    cin >> key;\n\n    bool used[26] = {false};\n    string tab;\n    for (char c : key)\n        if (!used[c - 'a']) { used[c - 'a'] = true; tab += c; }\n    for (char c = 'z'; c >= 'a'; --c)\n        if (!used[c - 'a']) tab += c;\n\n    ifstream in(\"encrypt.txt\");\n    ofstream out(\"output.txt\");\n    char ch;\n    while (in.get(ch)) {\n        if (ch >= 'a' && ch <= 'z') out << tab[ch - 'a'];\n        else out << ch;\n    }\n    return 0;\n}",
      "analysis": "用 `used[26]` 去重；剩余字母按 z→a 反序追加，正好凑满 26 个。加密时只替换 a–z，其它字符原样输出。`in.get(ch)` 能读到空格和换行，`>>` 不行。",
      "id": "p2526mock1.4.2"
     },
     {
      "stem": "**求两组整数的异或集**\n\n读入两组整数（每组一行，元素不重复），合并后去掉两组都出现的元素，按从大到小输出。\n\n样例：`5 1 4 32 8 7 9 -6` / `5 2 87 10 1` → `87 32 10 9 8 7 4 2 -6`",
      "answer": "#include <iostream>\n#include <set>\n#include <sstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    set<int> A, B;\n    string line;\n    for (int k = 0; k < 2; ++k) {\n        getline(cin, line);\n        istringstream iss(line);\n        int x;\n        while (iss >> x) (k == 0 ? A : B).insert(x);\n    }\n    set<int> res;\n    for (int x : A) if (!B.count(x)) res.insert(x);\n    for (int x : B) if (!A.count(x)) res.insert(x);\n    bool first = true;\n    for (auto it = res.rbegin(); it != res.rend(); ++it) {\n        if (!first) cout << ' ';\n        cout << *it; first = false;\n    }\n    cout << endl;\n    return 0;\n}",
      "analysis": "本质是集合对称差。用 `set` 自动有序去重，输出时用反向迭代器从大到小。读整行再 `istringstream` 切分，可以避免「不知道一行有几个数」的问题。",
      "id": "p2526mock1.4.3"
     },
     {
      "stem": "**字符位置统计**\n\n输入字符串 str（≤30）和字符 ch，用指针查找 ch 出现的所有位置（区分大小写），位置之间空格分隔；不存在输出 `NULL`。\n\n样例：`Shanghaijiaotongdaxue h` → `1 5`；`Helloworld @` → `NULL`",
      "answer": "#include <iostream>\n#include <cstring>\nusing namespace std;\n\nint main() {\n    char str[64], ch;\n    cin >> str >> ch;\n    bool found = false;\n    for (const char* p = str; *p; ++p) {\n        if (*p == ch) {\n            if (found) cout << ' ';\n            cout << (p - str);      // 指针相减得到下标\n            found = true;\n        }\n    }\n    if (!found) cout << \"NULL\";\n    return 0;\n}",
      "analysis": "题目要求「用指针」，核心是指针相减 `p - str` 得到下标。注意最后不要多输出换行（原题明确「输出后面无换行符」）。",
      "id": "p2526mock1.4.4"
     },
     {
      "stem": "**时间类 Time**\n\n三个属性 hour、minute、second；用运算符重载实现 `>>`、`<<`、`+=`、`-=`、前置/后置 `++`、`--`（进位/借位到 24 小时制）。\n\n依次输出：`time1 += (time2++)`、`time1 -= time2`、`++time2`、`time2 += (time1--)`、`--time1`、`time2 -= time1`\n\n样例输入 `21 10 35` / `10 15 25` → 输出 `07:26:00` `21:10:34` `10:15:27` `07:26:01` `21:10:32` `10:15:29`",
      "answer": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nclass Time {\n    int h, m, s;\npublic:\n    Time(int hh = 0, int mm = 0, int ss = 0) : h(hh), m(mm), s(ss) {}\n    void norm() {                      // 归一化到 0~23:59:59\n        int total = ((h * 60 + m) * 60 + s) % 86400;\n        if (total < 0) total += 86400;\n        h = total / 3600; m = total % 3600 / 60; s = total % 60;\n    }\n    int secs() const { return (h * 60 + m) * 60 + s; }\n\n    friend istream& operator>>(istream& in, Time& t) { return in >> t.h >> t.m >> t.s; }\n    friend ostream& operator<<(ostream& os, const Time& t) {\n        os << setfill('0') << setw(2) << t.h << ':' << setw(2) << t.m << ':' << setw(2) << t.s;\n        return os;\n    }\n    Time& operator+=(const Time& o) { int t = secs() + o.secs(); h = t / 3600; m = t % 3600 / 60; s = t % 60; norm(); return *this; }\n    Time& operator-=(const Time& o) { int t = secs() - o.secs(); h = t / 3600; m = t % 3600 / 60; s = t % 60; norm(); return *this; }\n    Time& operator++() { *this += Time(0, 0, 1); return *this; }        // 前置\n    Time  operator++(int) { Time t = *this; ++*this; return t; }       // 后置\n    Time& operator--() { *this -= Time(0, 0, 1); return *this; }\n    Time  operator--(int) { Time t = *this; --*this; return t; }\n};\n\nint main() {\n    Time time1, time2;\n    cin >> time1 >> time2;\n    time1 += (time2++);  cout << time1 << endl;\n    time1 -= time2;      cout << time1 << endl;\n    ++time2;             cout << time2 << endl;\n    time2 += (time1--);  cout << time2 << endl;\n    --time1;             cout << time1 << endl;\n    time2 -= time1;      cout << time2 << endl;\n    return 0;\n}",
      "analysis": "最省事的做法：内部换算成「当天第几秒」，加减后 `% 86400` 再拆回时分秒，负数要先 `+86400`。后置 `++` 必须返回旧值的副本（参数带一个 `int` 占位以区分前置）。输出用 `setfill('0') << setw(2)` 补前导 0。",
      "id": "p2526mock1.4.5"
     },
     {
      "stem": "**单词排序（命令行参数）**\n\n源文件名和目标文件名由命令行参数给出，如 `sort sort.in sort.out`。从源文件读单词（空格/换行分隔），排序、去重后写入目标文件。\n\n样例：`sort.in` 内容 `rrr sss aaa bbb ccc ddf aaa dd` → `sort.out` 内容 `aaa bbb ccc dd ddf rrr sss`",
      "answer": "#include <iostream>\n#include <fstream>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main(int argc, char* argv[]) {\n    if (argc < 3) { cerr << \"usage: sort in out\" << endl; return 1; }\n    ifstream in(argv[1]);\n    ofstream out(argv[2]);\n    set<string> words;\n    string w;\n    while (in >> w) words.insert(w);\n    bool first = true;\n    for (const string& s : words) {\n        if (!first) out << ' ';\n        out << s; first = false;\n    }\n    out << '\\n';\n    return 0;\n}",
      "analysis": "`main(int argc, char* argv[])` 接收命令行参数，`argv[1]`、`argv[2]` 分别是源/目标文件名。`set<string>` 一步完成排序 + 去重。注意 `>>` 读单词会自动跳过空白。",
      "id": "p2526mock1.4.6"
     }
    ]
   }
  ],
  "count": 23,
  "totalScore": 128
 },
 {
  "id": "p2526mock2",
  "title": "2025–2026 期末 · 模拟卷二",
  "year": "2025–2026",
  "term": "期末",
  "kind": "模拟卷",
  "duration": 120,
  "tags": [
   "模板",
   "运算符重载",
   "const",
   "内存管理"
  ],
  "note": "偏模板与面向对象细节，填空为工程文件补全（原卷另有程序片段与编程题）",
  "source": "25-26第二套模拟卷_高级语言程序设计A(C++).pdf",
  "sections": [
   {
    "title": "一、单选题",
    "type": "single",
    "score": 2,
    "questions": [
     {
      "stem": "在模板参数列表中，typename 和 class 关键字的描述，错误的是（ ）。",
      "options": [
       "在声明模板类型参数时，typename 和 class 在大多数情况下可以互换",
       "当需要表达「T 是一个类类型」且涉及嵌套依赖类型时，必须使用 typename",
       "模板模板参数（Template Template Parameter）中，必须使用 class 关键字",
       "typename 更符合「泛型」的语义，建议优先使用"
      ],
      "answer": "B",
      "analysis": "嵌套依赖类型前必须写 `typename` 是为了告诉编译器「这是个类型」，与「T 是不是类类型」无关。模板模板参数用 class 或 typename 都可以（C++17 起），C 的说法也不严谨，但本题按「错误项」取 B。",
      "id": "p2526mock2.0.1"
     },
     {
      "stem": "关于 const 在函数参数中的作用，下列说法错误的是（ ）。",
      "options": [
       "void func(const int* p) 表示不能在函数内通过指针 p 修改其所指向的值。",
       "void func(int* const p) 表示指针 p 本身不能被重新赋值指向其他地址。",
       "void func(const int& x) 通常用于传递大对象且不希望在函数内修改原值，同时避免拷贝开销。",
       "如果函数参数是 const 的，那么传入的实参也必须是 const 类型的变量。"
      ],
      "answer": "D",
      "analysis": "`const` 限定的是「函数内部不许改」，实参可以是非 const 变量（权限只会收紧不会放宽）。反过来把非 const 引用绑到 const 对象才不行。",
      "id": "p2526mock2.0.2"
     },
     {
      "stem": "关于递归函数，下列说法错误的是（ ）。",
      "options": [
       "递归函数是指在函数体内调用自身的函数。",
       "递归必须有一个明确的结束条件（基准情况），否则会导致无限递归。",
       "递归函数通常比迭代（循环）解决方案占用更少的内存空间。",
       "递归可以简化某些问题的解决（如阶乘、斐波那契数列）。"
      ],
      "answer": "C",
      "analysis": "每次递归都要压栈保存现场，空间开销通常比迭代更大（栈深度 O(n)），且函数调用有额外时间开销。",
      "id": "p2526mock2.0.3"
     },
     {
      "stem": "关于 dynamic_cast，下列说法错误的是（ ）。",
      "options": [
       "用于运行时类型识别",
       "可以用于向下转型",
       "转换失败返回 NULL",
       "转换失败抛出异常"
      ],
      "answer": "D",
      "analysis": "对指针做 `dynamic_cast` 失败返回 `nullptr`，对引用失败抛 `bad_cast`。所以「转换失败抛异常」不是普遍情况。",
      "id": "p2526mock2.0.4"
     },
     {
      "stem": "关于空类（Empty Class）的大小，以下说法正确的是（ ）。",
      "options": [
       "空类的大小为 0 字节",
       "空类的大小为 1 字节，用于占位以区分不同对象",
       "空类的大小取决于编译器，可能为 0 或 1",
       "只有包含虚函数的空类大小才为 1 字节"
      ],
      "answer": "B",
      "analysis": "`sizeof(Empty)` 为 1：每个对象必须有唯一地址，编译器插入 1 字节占位。若有虚函数则还要加一个 vptr。",
      "id": "p2526mock2.0.5"
     },
     {
      "stem": "关于模板中的友元函数（Friend Function），下列说法正确的是（ ）。",
      "options": [
       "类模板中的友元函数自动成为函数模板",
       "如果想让一个非模板函数成为所有模板实例的友元，必须在类外单独声明",
       "可以在类模板内部定义友元函数，使其针对每个模板实例生成对应的版本",
       "模板类不能拥有友元函数"
      ],
      "answer": "C",
      "analysis": "在类模板内直接定义友元函数，每个实例化都会生成一个独立版本（常用于 `operator<<`）。",
      "id": "p2526mock2.0.6"
     },
     {
      "stem": "关于函数模板的实例化（Instantiation），下列说法正确的是（ ）。",
      "options": [
       "函数模板在编译时就会为所有可能的类型生成代码",
       "函数模板在链接时根据调用处生成具体代码",
       "函数模板在编译时，仅在遇到具体调用时才会生成对应类型的实例代码",
       "函数模板的代码生成发生在运行时"
      ],
      "answer": "C",
      "analysis": "模板是「按需实例化」：编译器看到具体调用（或显式实例化）才生成对应类型的函数。这也是模板通常要定义在头文件里的原因。",
      "id": "p2526mock2.0.7"
     },
     {
      "stem": "关于 new 与 malloc 的区别，以下说法错误的是（ ）。",
      "options": [
       "new 是操作符，malloc 是函数",
       "new 分配内存后会自动调用构造函数，malloc 仅分配原始内存",
       "new 分配失败时返回 NULL，malloc 抛出 bad_alloc 异常",
       "new 不需要强制类型转换，malloc 返回 void* 需要强制转换"
      ],
      "answer": "C",
      "analysis": "说反了：`new` 失败抛 `std::bad_alloc`（除非用 `nothrow` 版本），`malloc` 失败返回 NULL。",
      "id": "p2526mock2.0.8"
     }
    ]
   },
   {
    "title": "二、填空题",
    "type": "code",
    "score": 5,
    "questions": [
     {
      "stem": "给出下述程序的执行结果。",
      "code": "#include <stdio.h>\nlong fib(int x)\n{\n    switch(x)\n    {\n        case 0: return 0;\n        case 1:\n        case 2:  return 1;\n    }\n    return (fib(x-1) + fib(x-2));\n}\nmain()\n{\n    int x = 6;\n    printf(\"%d\\n\", fib(x));\n}",
      "answer": "8",
      "analysis": "数列为 0,1,1,2,3,5,8…，fib(6)=8。注意 `case 1` 没有 return，会「贯穿」到 `case 2` 一起返回 1。",
      "id": "p2526mock2.1.1"
     },
     {
      "stem": "补齐下列 main.cpp 工程中的代码，完成注释要求的功能：通过键盘选择加法/减法，用运算符重载实现前缀、后缀自增自减，并循环询问是否继续。",
      "code": "#include <iostream>\n    #include\"point.h\"                 // 空1\nint main() {\n        Point p;                        // 空2\n    char operation;\n    char continueChar;\n    do {\n        std::cout << \"请选择操作 (a for add, s for subtract): \";\n        std::cin >> operation;\n        if (operation == 'a') {\n            std::cout << \"初始值: \";\n            p.display();\n                ++p;                    // 空3\n            std::cout << \"前缀自增后: \";\n            p.display();\n                p++;                    // 空4\n            std::cout << \"后缀自增后: \";\n            p.display();\n        } else if (operation == 's') {\n            std::cout << \"初始值: \";\n            p.display();\n                --p;                    // 空5\n            std::cout << \"前缀自减后: \";\n            p.display();\n                p--;                    // 空6\n            std::cout << \"后缀自减后: \";\n            p.display();\n        } else {\n                std::cout<<\"无效的操作!\"<<std::endl;   // 空7\n        }\n        std::cout << \"是否继续? (y for yes, n for no): \";\n        std::cin >> continueChar;\n    }    while(continueChar=='y'||continueChar=='Y');   // 空8\n    return 0;\n}",
      "answer": "空1：#include \"point.h\"\n空2：Point p;\n空3：++p;\n空4：p++;\n空5：--p;\n空6：p--;\n空7：std::cout << \"无效的操作!\" << std::endl;\n空8：while (continueChar == 'y' || continueChar == 'Y');",
      "analysis": "自定义头文件用双引号；`do-while` 的 while 后面必须带分号。前缀 `++p` 返回引用（可继续赋值），后缀 `p++` 返回旧值副本。",
      "id": "p2526mock2.1.2"
     },
     {
      "stem": "补齐 point.h 声明文件的缺失代码：类声明、构造函数、虚析构、运算符重载与输入输出友元。",
      "code": "#ifndef POINT_H                       // 空1\n#define POINT_H\n#include <iostream>\nclass Point {\nprivate:\n    int value;\n    static int initialValue;\npublic:\n    Point();\n    Point(int val);\n        virtual ~Point(){}               // 空2\n    int getValue() const;\n    void setValue(int val);\n\n        Point& operator++();             // 空3\n        Point operator++(int);           // 空4\n        Point& operator--();             // 空5\n        Point operator--(int);           // 空6\n\n    void display() const;\n\n        friend std::ostream& operator<<(std::ostream& os, const Point&p);   // 空7\n        friend std::istream& operator>>(std::istream& is, Point& p);        // 空8\n};\n#endif // POINT_H",
      "answer": "空1：#ifndef POINT_H\n空2：virtual ~Point() {}\n空3：Point& operator++();\n空4：Point operator++(int);\n空5：Point& operator--();\n空6：Point operator--(int);\n空7：friend std::ostream& operator<<(std::ostream& os, const Point& p);\n空8：friend std::istream& operator>>(std::istream& is, Point& p);",
      "analysis": "头文件守卫 `#ifndef/#define/#endif` 防重复包含；基类析构要 virtual；前缀重载返回 `Point&`，后缀重载返回 `Point` 并带一个 int 形参作标志；`<<`、`>>` 必须用友元（左操作数是流对象，无法写成成员）。",
      "id": "p2526mock2.1.3"
     }
    ]
   }
  ],
  "count": 11,
  "totalScore": 31
 },
 {
  "id": "p2425mock",
  "title": "2024–2025 期末 · 上机模拟卷",
  "year": "2024–2025",
  "term": "期末",
  "kind": "模拟卷",
  "duration": 120,
  "tags": [
   "面向对象",
   "指针",
   "继承",
   "STL"
  ],
  "note": "A 班整理的上机模拟卷，客观题 29 道（程序片段与编程题需配合原 PDF 阅读）",
  "source": "24-25C++期末模拟卷答案(上机考试a班整理版).pdf",
  "sections": [
   {
    "title": "一、判断题",
    "type": "judge",
    "score": 1,
    "questions": [
     {
      "stem": "对指针变量进行算术运算是没有意义的。",
      "answer": "F",
      "analysis": "指针加减整数表示按元素步长移动（`p+1` 指向下一个元素），指针相减得到元素个数，都是有意义的。",
      "id": "p2425mock.0.1"
     },
     {
      "stem": "switch 语句中必须有 break 语句，否则无法退出 switch 语句。",
      "answer": "F",
      "analysis": "没有 break 会「贯穿」继续执行后面的 case，但执行到 switch 末尾同样会退出。",
      "id": "p2425mock.0.2"
     },
     {
      "stem": "A 类中的友元类 B 的所有成员函数可以存取或修改 A 类中的私有成员。",
      "answer": "T",
      "analysis": "友元是「单向、不传递、不继承」的授权，友元类的成员函数可以访问 A 的私有成员。",
      "id": "p2425mock.0.3"
     },
     {
      "stem": "类的多个实例对象可共享本类的虚拟表。",
      "answer": "T",
      "analysis": "虚函数表属于类（每个多态类一张），同类的所有对象通过各自的 vptr 指向同一张表。",
      "id": "p2425mock.0.4"
     },
     {
      "stem": "可以在一个类的构造函数中初始化这个类的静态数据成员。",
      "answer": "F",
      "analysis": "静态数据成员属于类、不属于对象，必须在类外定义并初始化（C++17 可用 inline static 在类内定义）。",
      "id": "p2425mock.0.5"
     },
     {
      "stem": "在基类中定义了虚析构函数后，则可以通过基类指针销毁其派生类对象。",
      "answer": "T",
      "analysis": "虚析构保证 `delete pBase` 时先调用派生类析构再调用基类析构，避免资源泄漏。",
      "id": "p2425mock.0.6"
     },
     {
      "stem": "通过派生类的对象不能访问基类的私有成员。",
      "answer": "T",
      "analysis": "private 成员只在基类内部可见，派生类无论哪种继承方式都访问不到。",
      "id": "p2425mock.0.7"
     },
     {
      "stem": "当派生类的构造函数需要初始化从基类继承而来的成员时，可以使用基类的默认的构造函数。",
      "answer": "F",
      "analysis": "继承成员的初始化要靠「调用基类构造函数」，写在初始化列表里显式指定；依赖默认构造往往初始化不到想要的值，且基类没有默认构造时会直接编译失败。",
      "id": "p2425mock.0.8"
     },
     {
      "stem": "避免二义性的方法只有虚继承。",
      "answer": "F",
      "analysis": "还有作用域限定 `A::x`、`using` 声明、重写同名函数等。虚继承只解决菱形继承的重复基类问题。",
      "id": "p2425mock.0.9"
     },
     {
      "stem": "do-while 循环可以写成 while 循环的格式。",
      "answer": "T",
      "analysis": "`do{body}while(cond);` 等价于 `body; while(cond){body;}`，区别只是循环体至少执行一次。",
      "id": "p2425mock.0.10"
     }
    ]
   },
   {
    "title": "二、单选题",
    "type": "single",
    "score": 2,
    "questions": [
     {
      "stem": "若 a=2, b=3, c=4，式 `a&b|c` 的结果为？",
      "options": [
       "2",
       "4",
       "6",
       "8"
      ],
      "answer": "C",
      "analysis": "`&` 优先级高于 `|`：`a&b = 2&3 = 2`（010 & 011 = 010），`2|c = 2|4 = 6`（010 | 100 = 110）。",
      "id": "p2425mock.1.1"
     },
     {
      "stem": "现需要开发一个大型软件，需要存储大量键值对，键唯一且可快速查找；要求频繁插入和删除，但不要求数据有序；插入、删除、查询速度必须尽可能快，即 O(1)；允许对相同键覆盖更新。请选择最适合的容器类型：",
      "options": [
       "std::vector<std::pair<Key, Value>>",
       "std::map<Key, Value>",
       "std::unordered_map<Key, Value>",
       "std::set<std::pair<Key, Value>>"
      ],
      "answer": "C",
      "analysis": "哈希表平均 O(1)；`map`/`set` 是红黑树，O(log n) 且有序；vector 查找 O(n)。",
      "id": "p2425mock.1.2"
     },
     {
      "stem": "关于 `ifstream myFile(\"filename\", ios_base::in | ios_base::binary)`，以下说法错误的是？",
      "options": [
       "访问文件前首先要打开文件，myFile 在其构造函数中打开了文件",
       "ios_base::in 和 ios_base::binary 是 ios_base 类中定义的常量",
       "| 操作符表示「或」，意味着 myFile 的工作模式将满足 ios_base::in 或 ios_base::binary 其中之一",
       "ios_base::binary 表示以二进制方式访问文件，如果没有该参数，则将以文本方式访问"
      ],
      "answer": "C",
      "analysis": "按位或组合的是「模式位」，两种模式会同时生效，是「并且」不是「其中之一」。",
      "id": "p2425mock.1.3"
     },
     {
      "stem": "若有以下定义，则能够正确表示数组元素 `x[2][2]` 的表达式是？",
      "code": "int x[4][3] = {4,2,3,8,5,6,7,11,19,23,12,14};\nint(*p)[3] = x;",
      "options": [
       "*((*p + 1)[2])",
       "*(*p + 2)+2",
       "*(*(p + 8))",
       "*(*(p + 2) + 2)"
      ],
      "answer": "D",
      "analysis": "p 是「指向含 3 个 int 的数组」的指针：`p+2` 指向第 2 行，`*(p+2)` 退化为该行首地址，`*(p+2)+2` 指向 `x[2][2]`，再解引用即可。",
      "id": "p2425mock.1.4"
     },
     {
      "stem": "对于指针运算，下列说法错误的是？",
      "options": [
       "可以用一个空指针赋值给某个指针",
       "在一定条件下一个指针可以加上一个整数",
       "在一定条件下两个指针可以进行加法运算",
       "两个指针在一定条件下，可以进行相等或不相等的运算"
      ],
      "answer": "C",
      "analysis": "指针只能相减（同数组内，得到元素个数），不能相加——两个地址相加没有意义。",
      "id": "p2425mock.1.5"
     },
     {
      "stem": "以下关于 C++ 异常处理的描述中，错误的是？",
      "options": [
       "异常处理可以使得程序在出现错误时能够进行合理的控制流程转移，避免程序崩溃。",
       "异常抛出可以是任何数据类型，包括基本数据类型和自定义类型。",
       "当 try 块中的代码抛出异常后，程序会立即跳转到 catch 块中进行处理，不会再执行 try 块中剩余的代码。",
       "在一个函数中抛出异常后，如果没有相应的 catch 块捕获该异常，程序会自动忽略该异常，继续执行下一条语句。"
      ],
      "answer": "D",
      "analysis": "没人捕获时调用 `std::terminate` 终止程序，不会「忽略后继续执行」。",
      "id": "p2425mock.1.6"
     },
     {
      "stem": "假设有如下的定义，请指出表达式 `p2 - p1` 的值是？",
      "code": "char s[50] = \"The Object-Oriented Programming Language!\";\nshort *p1 = (short*)(s + 1), *p2 = (short*)(s + 17);",
      "options": [
       "16",
       "8",
       "4",
       "15"
      ],
      "answer": "B",
      "analysis": "地址差 16 字节，short 占 2 字节，`p2-p1` 按元素个数算 = 16/2 = 8。",
      "id": "p2425mock.1.7"
     },
     {
      "stem": "设变量 int m,n,a,b 的值均为 0，则执行表达式 `(m=a>=b)||(n=a>=b)` 后，m、n 的值分别为？",
      "options": [
       "0 0",
       "0 1",
       "1 0",
       "1 1"
      ],
      "answer": "C",
      "analysis": "`a>=b` 为真（0>=0），m=1；`||` 左侧已为真，短路，n 保持 0。",
      "id": "p2425mock.1.8"
     },
     {
      "stem": "add 函数有三个重载如下，以下对 add 的调用不会引起歧义的是？",
      "code": "int add(int a, int b, int c = 0);\nint add(int a, int b);\ndouble add(double a, double b);",
      "options": [
       "add(3.14, 5);",
       "add(3, 5.6);",
       "add(3, 5);",
       "add(3.14, 5, 2.3);"
      ],
      "answer": "D",
      "analysis": "三个参数只能匹配第一个版本（其余版本参数个数不符）。A、B 需要 double→int 或 int→double 的转换，两个版本都可匹配，产生二义性；C 同时匹配前两个版本（第二个用了默认参数），也二义。",
      "id": "p2425mock.1.9"
     }
    ]
   },
   {
    "title": "三、多选题",
    "type": "multi",
    "score": 2,
    "questions": [
     {
      "stem": "已知 f1 和 f2 是同一类中的两个成员函数，若 f1 的函数体内不能调用 f2，则可能的情况是？",
      "options": [
       "f1 和 f2 都是静态成员函数",
       "f1 是静态成员函数，f2 不是",
       "f2 是静态成员函数，f1 不是",
       "f1 和 f2 都不是静态成员函数"
      ],
      "answer": "BD",
      "analysis": "静态成员函数没有 this，不能直接调用非静态成员函数（除非有对象）。A、C 方向反了：静态函数可以调静态函数；非静态函数可以调静态函数。",
      "id": "p2425mock.2.1"
     },
     {
      "stem": "下面关于运算符重载的描述，正确的是？",
      "options": [
       "运算符重载函数可以采用类的非成员函数的形式实现。",
       "C++ 原有的运算符不满足新运算功能时，可以通过自定义的运算符重载函数，增加新的运算符",
       "C++ 中有一些特定的运算符不允许定义运算符重载函数",
       "运算符 [] 和 （） 的运算符重载可以采用友元函数的形式"
      ],
      "answer": "AC",
      "analysis": "不能凭空造新运算符（B 错）；`[]`、`()`、`=`、`->` 必须是成员函数（D 错）。",
      "id": "p2425mock.2.2"
     },
     {
      "stem": "下列关于友元的叙述中，正确的是？",
      "options": [
       "如果类 A 是类 B 的友元，则类 B 也是类 A 的友元",
       "如果函数 fun() 被说明为类 A 的友元，那么在 fun() 中可以访问类 A 的私有成员",
       "友元关系不能被继承",
       "如果类 A 是类 B 的友元，那么类 A 的所有成员函数都是类 B 的友元"
      ],
      "answer": "BCD",
      "analysis": "友元是单向的（A 错）、不传递、不继承。",
      "id": "p2425mock.2.3"
     },
     {
      "stem": "对于 `class B : protected A {}`，在 main 函数中不可以进行哪些操作？",
      "options": [
       "通过 A 的对象访问 A 中的 protected 成员",
       "通过 B 的对象访问 A 中的 public 成员",
       "通过 B 的对象访问 A 中的 protected 成员",
       "通过 B 的对象访问 B 中的 public 成员"
      ],
      "answer": "ABC",
      "analysis": "protected 继承把基类 public/protected 成员在派生类中都降为 protected，类外都访问不到；B 自己的 public 成员不受影响。",
      "id": "p2425mock.2.4"
     },
     {
      "stem": "当用 virtual 关键词实现虚继承且具有内嵌对象时，构造函数的调用顺序是？",
      "options": [
       "按照派生类的构造函数中显式调用的基类顺序进行调用",
       "优先调用基类的构造函数，再调用派生类的构造函数",
       "按照派生类继承列表的顺序进行调用",
       "先按照内嵌对象的定义顺序进行初始化，再调用基类的构造函数。"
      ],
      "answer": "BC",
      "analysis": "实际顺序是：虚基类 → 非虚基类（按继承列表顺序）→ 内嵌对象成员（按声明顺序）→ 派生类自身函数体。所以 B、C 正确，D 说反了。",
      "id": "p2425mock.2.5"
     },
     {
      "stem": "C++ 类以下成员变量中，可以通过构造函数的初始化列表进行初始化的有？",
      "options": [
       "常成员变量",
       "引用型成员变量",
       "静态成员变量",
       "非上述三种类型的普通成员变量"
      ],
      "answer": "ABD",
      "analysis": "静态成员属于类，不能在构造函数初始化列表里初始化。const 和引用成员则**必须**用初始化列表。",
      "id": "p2425mock.2.6"
     },
     {
      "stem": "类 A 中有成员函数 f，且 f 是公有的静态或非静态成员函数，如果对于类 A 的一个对象 a，执行语句 `a.f(100);` 成功，那么 f 的函数原型可以是？",
      "options": [
       "A& f(int, int=50);",
       "void f(int&);",
       "const A* f(const int);",
       "A f(const int&);"
      ],
      "answer": "ACD",
      "analysis": "B 的参数是非 const 引用，而实参 100 是右值常量，无法绑定，编译失败。A 用默认参数补齐第二个实参；C、D 的 `const int` / `const int&` 都能接右值。",
      "id": "p2425mock.2.7"
     },
     {
      "stem": "关于命名空间的叙述中，正确的是？",
      "options": [
       "一个命名空间对应多个命名作用域",
       "一个命名空间中的标识符命名作用域相同",
       "一个命名空间中可以集合很多不同的标识符",
       "命名空间的引入让程序员可以在不同的模块中使用相同名字表示不同事物"
      ],
      "answer": "BCD",
      "analysis": "同一命名空间可以在多个文件中多次打开（分段定义），它们属于同一个作用域，A 错。",
      "id": "p2425mock.2.8"
     },
     {
      "stem": "下列关于静态数据成员的特性的叙述中，正确的是？",
      "options": [
       "声明静态数据成员时前边要加修饰符 static",
       "静态数据成员要在类体外进行初始化",
       "静态数据成员是该类所有对象所共有的",
       "初始化静态数据成员时，要在其名称前加类名和作用域运算符"
      ],
      "answer": "ABCD",
      "analysis": "经典四条。补充：C++17 起可用 `inline static int x = 0;` 直接在类内定义。",
      "id": "p2425mock.2.9"
     },
     {
      "stem": "关于继承，下列做法正确的是？",
      "options": [
       "构造函数和析构函数不能被继承",
       "当以 protected 方式继承时，通过派生类的对象不能直接访问基类中的任何成员",
       "基类的所有成员变量都可以被派生类继承",
       "派生类不能声明和基类成员函数同名的成员函数"
      ],
      "answer": "ABC",
      "analysis": "派生类可以声明同名函数，那叫「隐藏」；要重写虚函数则签名一致并加 override。所以 D 错。",
      "id": "p2425mock.2.10"
     }
    ]
   }
  ],
  "count": 29,
  "totalScore": 48
 },
 {
  "id": "p2324mid",
  "title": "2023–2024 期中 · 程序设计 D",
  "year": "2023–2024",
  "term": "期中",
  "kind": "期中真题",
  "duration": 90,
  "tags": [
   "函数重载",
   "内联",
   "常量",
   "构造顺序"
  ],
  "note": "多选 + 填空，答案按大题给出（原卷另有 3 道 20 分编程题）",
  "source": "23-24C++程序设计期中试卷及参考答案.pdf",
  "sections": [
   {
    "title": "一、多选题",
    "type": "multi",
    "score": 4,
    "questions": [
     {
      "stem": "下面哪个函数重载的代码是正确的？",
      "options": [
       "int print(int x);\nint print(int y);",
       "int print(int x, int y);\ndouble print(int x, int y)",
       "int print(int x);\ndouble print(double x);\nint print(int x, int y);",
       "int print(int x);\nint print(int x, double y);"
      ],
      "answer": "CD",
      "analysis": "A 两个声明参数类型完全相同，只是形参名不同，属于重复声明；B 参数相同、仅返回类型不同，不构成重载；C、D 的参数列表（类型或个数）互不相同，合法。",
      "id": "p2324mid.0.1"
     },
     {
      "stem": "以下哪些标识符是不合法的？",
      "options": [
       "ssh.d",
       "78uf",
       "_2rr",
       "re re"
      ],
      "answer": "ABD",
      "analysis": "标识符只能含字母、数字、下划线且不能以数字开头：`ssh.d` 有小数点、`78uf` 数字开头、`re re` 含空格，都不合法。`_2rr` 以下划线开头，合法。",
      "id": "p2324mid.0.2"
     },
     {
      "stem": "设变量 int m1,m2,n1,n2,a,b 的值均为 0，则执行表达式 `(m1=a>b)&&(n1=a>=b)` 及表达式 `(m2=a>=b)||(n2=a>=b)` 后，以下哪几个变量的值为 0？",
      "options": [
       "m1",
       "n1",
       "m2",
       "n2"
      ],
      "answer": "ABD",
      "analysis": "a=b=0：`a>b` 为假 → m1=0，`&&` 短路，n1 保持 0；`a>=b` 为真 → m2=1，`||` 短路，n2 保持 0。所以为 0 的是 m1、n1、n2。",
      "id": "p2324mid.0.3"
     },
     {
      "stem": "以下选项中，哪个选项中的 printName 函数是内联函数？",
      "options": [
       "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  void printName(){ cout << Name << endl; }\nprivate:\n  string Name;\n};",
       "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  inline void printName();\nprivate:\n  string Name;\n};\nvoid Person::printName(){ cout << Name << endl; }",
       "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  void printName();\nprivate:\n  string Name;\n};\ninline void Person::printName(){ cout << Name << endl; }",
       "class Person{\npublic:\n  Person(const string &name){ Name = name; }\n  void printName();\nprivate:\n  string Name;\n};\nvoid Person::printName(){ cout << Name << endl; }"
      ],
      "answer": "ABC",
      "analysis": "① 类内直接定义的成员函数隐式内联（A）；② 声明处写 `inline`（B）；③ 类外定义处写 `inline`（C）；④ 都没有 `inline` 关键字，就是普通函数（D 不是）。",
      "id": "p2324mid.0.4"
     }
    ]
   },
   {
    "title": "二、填空题",
    "type": "fill",
    "score": 4,
    "questions": [
     {
      "stem": "`float a = 100/3;` 这条语句的执行将导致 a = ______。`int a = 100/3;` 这条语句的执行将导致 a = ______。",
      "answer": "33.0；33",
      "analysis": "`100/3` 两边都是 int，先做整数除法得 33，再赋给 float 就是 33.0；赋给 int 仍是 33。想要小数必须写 `100.0/3`。",
      "id": "p2324mid.1.1"
     },
     {
      "stem": "函数定义如下，那么该函数的返回值是 ______ 类型。",
      "code": "double fun(){\n    int n;\n    ……\n    return n;\n}",
      "answer": "double",
      "analysis": "返回类型由函数声明决定，`return n` 会把 int 自动转换成 double。注意这里 n 未初始化，返回的是不确定值——这是另一个坑。",
      "id": "p2324mid.1.2"
     },
     {
      "stem": "程序如下，编译时报错，原因是 ______。",
      "code": "void f() { ... }\nvoid f(int x = 5, int y = 7) { ... }\n\nint main() {\n    ...\n    f();\n    ...\n}",
      "answer": "有默认形参的函数重载，调用时发生二义性",
      "analysis": "`f()` 既能精确匹配无参版本，也能靠默认参数匹配第二个版本，编译器无法决定调用哪个，报 ambiguous。",
      "id": "p2324mid.1.3"
     },
     {
      "stem": "程序如下。如果把 fun() 函数的参数改写为 `const Student &s`，该函数的执行效率变得更高，这是因为 ______。",
      "code": "struct Student {\n    ... //一个较大的结构体，包含学号、姓名、性别、出生日期等各种信息\n};\nvoid fun(const Student s) {\n    ... //对 s 进行处理、输出等\n}",
      "answer": "引用传参不复制实参副本，省去大结构体拷贝的时间和空间；const 又保证函数内不修改实参",
      "analysis": "值传递要构造一份完整的 Student 副本（大对象代价高）；`const T&` 只传地址，同时用 const 锁住写权限。",
      "id": "p2324mid.1.4"
     },
     {
      "stem": "程序如下，程序输出 ______。",
      "code": "#include <iostream>\nclass C {\npublic:\n    C() : x(2) { x = 4; }\n    int getX() { return x; }\nprivate:\n    int x = 0;\n};\nint main() {\n    C obj;\n    std::cout << obj.getX();\n    return 0;\n}",
      "answer": "4",
      "analysis": "初始化顺序：先按声明顺序做默认成员初始化 `x = 0`，再执行初始化列表 `x(2)`，最后进构造函数体 `x = 4`。最终是 4。注意初始化列表的书写顺序不影响实际顺序。",
      "id": "p2324mid.1.5"
     }
    ]
   }
  ],
  "count": 9,
  "totalScore": 36
 },
 {
  "id": "p0809",
  "title": "2008–2009 期末 · A卷",
  "year": "2008–2009",
  "term": "期末",
  "kind": "期末真题",
  "duration": 120,
  "tags": [
   "宏",
   "指针",
   "位运算",
   "字符串"
  ],
  "note": "老卷但选择题质量很高，专治语法细节（原卷另有程序阅读与编程题）",
  "source": "08-09高程期末试卷A卷答案.pdf",
  "sections": [
   {
    "title": "一、单项选择题",
    "type": "single",
    "score": 1,
    "questions": [
     {
      "stem": "以下说法错误的是（ ）。",
      "options": [
       "三种基本结构的共同点是「单入口单出口」。",
       "goto 语句可以在程序中自由跳转。",
       "结构化程序设计设计三种基本结构的目的是增加程序的可读性和可维护性。",
       "结构化程序设计中划分模块的原则是模块「相对独立，功能单一」。"
      ],
      "answer": "B",
      "analysis": "goto 只能在同一个函数内跳转，不能跨函数；而且它破坏结构化控制流，正是结构化程序设计要避免的。",
      "id": "p0809.0.1"
     },
     {
      "stem": "在 C 语言中，形参的缺省存储类是（ ）。",
      "options": [
       "static",
       "register",
       "extern",
       "auto"
      ],
      "answer": "D",
      "analysis": "形参和函数内的局部变量默认都是 auto（自动存储期，栈上分配，函数返回即销毁）。",
      "id": "p0809.0.2"
     },
     {
      "stem": "设有如下宏定义，则表达式 `test(2)*test(5)` 的值为（ ）。",
      "code": "#define test(t)  t-4%t",
      "options": [
       "-12",
       "-2",
       "2",
       "0"
      ],
      "answer": "B",
      "analysis": "宏是纯文本替换：`test(2)*test(5)` 展开成 `2-4%2*5-4%5`。按优先级先算 `4%2*5 = 0`、`4%5 = 4`，得 `2-0-4 = -2`。要避免这种坑，宏参数必须加括号：`#define test(t) ((t)-4%(t))`。",
      "id": "p0809.0.3"
     },
     {
      "stem": "执行语句 `b=(a=2*10,a=a=4,(a=3*5,a*4),a+5);` 后，a 和 b 的值分别是（ ）。",
      "options": [
       "24,29",
       "20,25",
       "15,25",
       "15,20"
      ],
      "answer": "D",
      "analysis": "逗号表达式从左到右依次求值，整个表达式的值是最后一个子表达式的值。a=20 → a=4 → (a=15, a*4=60) → a+5=20，所以 a=15、b=20。",
      "id": "p0809.0.4"
     },
     {
      "stem": "设有变量定义 `int p=4; char k='a';`，则执行表达式 `((k+=2)>='c') || ((p*=3)<10)` 后，变量 k 和 p 的值分别为（ ）。",
      "options": [
       "a 和 4",
       "a 和 12",
       "c 和 4",
       "c 和 12"
      ],
      "answer": "C",
      "analysis": "`k += 2` 得 'c'，`'c' >= 'c'` 为真，`||` 短路，右侧 `p *= 3` 不执行，p 保持 4。",
      "id": "p0809.0.5"
     },
     {
      "stem": "表达式 `076432 & ~01777` 的结果是（ ）。",
      "options": [
       "432",
       "0432",
       "76000",
       "076000"
      ],
      "answer": "D",
      "analysis": "前导 0 表示八进制。`01777` 取反后低位清零，高位全 1，与 `076432` 相与相当于把后 10 位清掉，保留高位 `076000`。",
      "id": "p0809.0.6"
     },
     {
      "stem": "执行以下程序段后，变量 m 的值为（ ）。",
      "code": "int a[8]={ {4,3,2,1},{7,6,5,4} };\nint m,*p;\np = &a[0];\nm = ( *p + 1) + ( p[ 2 ] ) * ( p[ 7 ] );",
      "options": [
       "13",
       "11",
       "16",
       "19"
      ],
      "answer": "A",
      "analysis": "二维初始化的花括号在这里只是分组，元素仍按行铺开：a = 4,3,2,1,7,6,5,4。所以 `*p=4`、`p[2]=2`、`p[7]=4`，m = 5 + 2×4 = 13。",
      "id": "p0809.0.7"
     },
     {
      "stem": "设有变量定义 `char a[30]; long int *p = (long int *)(a+3);` 则以下与表达式 `p+4` 等价的是（ ）。",
      "options": [
       "&a[7]",
       "a+16",
       "a+19",
       "a+28"
      ],
      "answer": "C",
      "analysis": "指针加法按「所指类型的大小」步进。long 占 4 字节，`p+4` 前进 16 字节；p 本身指向 a+3，所以是 a+19。",
      "id": "p0809.0.8"
     },
     {
      "stem": "对于以下字符串，`strlen(s)` 的值依次为（ ）。",
      "code": "(1)  char s1[] = \"\\t\\\"\\\\\\\\\\0abc\\n\";\n(2)  char s2[] = \"\\x69\\33\\n\";\n(3)  char s3[] = \"\\t\\082\\n\";",
      "options": [
       "4、3 和 1",
       "4、3 和 3",
       "16、3 和 3",
       "16、3 和 10"
      ],
      "answer": "A",
      "analysis": "strlen 数到第一个 `\\0` 为止。(1) `\\t`、`\"`、`\\\\`、`\\\\` 四个字符后遇 `\\0`，得 4；(2) `\\x69`='i'、`\\33`（八进制 27）、`\\n` 共 3 个；(3) `\\t` 之后是 `\\0`（八进制 0），得 1。注意 `\\082` 中 `\\0` 是转义，8 不是八进制数字。",
      "id": "p0809.0.9"
     },
     {
      "stem": "表达式 `2.5+7%2-5/2*2` 的结果为（ ）。",
      "options": [
       "3.5",
       "1.5",
       "-0.5",
       "-1.5"
      ],
      "answer": "C",
      "analysis": "`7%2=1`；`5/2=2`（整数除法），`2*2=4`；所以 `2.5+1-4 = -0.5`。",
      "id": "p0809.0.10"
     }
    ]
   }
  ],
  "count": 10,
  "totalScore": 10
 }
];
