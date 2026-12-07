/* 知识框架 · 第 3 部分：面向对象 */
window.KNOW.chapters.push(
  {
    id: 'k6', group: 'g3', title: '类与对象', level: '必考',
    tags: ['构造/析构', '初始化列表', '拷贝构造', 'static', 'const 成员'],
    question: "同一个类创建的两个对象，会共用分数吗？",
      summary: "类描述每个对象有哪些成员。创建两个对象后，可以分别读取和修改它们各自的普通数据成员。",
      example: {"code": "struct Player { int score; };\nPlayer a{3}, b{3};\n++a.score;\nstd::cout << a.score << ' ' << b.score;", "output": "4 3", "why": "a 和 b 各自保存一份 score。修改 a.score 时，b.score 仍然是 3。"},
    sections: [
      {
        t: '6.1 class 与 struct',
        b: [
          { p: '唯一的区别是默认访问权限：`class` 默认 `private`，`struct` 默认 `public`。其余完全一样，struct 也能有构造函数和成员函数。' },
          { code: `class Point {
public:
    int x, y;
    void move(int dx, int dy) { x += dx; y += dy; }
};

Point p;        // 成员默认是私有的就访问不到，所以这里加了 public`, cap: '实例：最小可用的类' }
        ]
      },
      {
        t: '6.2 构造函数',
        b: [
          { ul: [
            '名字与类名相同，**没有返回值**（连 void 都不写）',
            '可以重载多个版本',
            '不写时编译器自动生成**默认构造**；但一旦你写了带参构造，默认构造就没了',
            '对象创建时自动调用，不能手动调用'
          ] },
          { code: `class Point {
public:
    Point() : x(0), y(0) {}              // 默认构造
    Point(int x, int y) : x(x), y(y) {}  // 带参构造
private:
    int x, y;
};

Point a;        // 调默认构造
Point b(1, 2);  // 调带参构造
Point c{1, 2};  // C++11 列表初始化，等价于上一行`, cap: '实例：两种构造' },
          { tip: '写了 `Point(int, int)` 之后 `Point a;` 会报错——默认构造被「覆盖」了。要两个都有，就显式写 `Point() = default;`。' }
        ]
      },
      {
        t: '6.3 初始化列表（重点坑）',
        b: [
          { key: '成员**真正的初始化顺序由声明顺序决定**，不是初始化列表里写的顺序。这是必考坑。' },
          { code: `class A {
    int b;      // 先初始化 b（按声明顺序）
    int a;      // 再初始化 a
public:
    A() : a(1), b(a) {}   // 看着像先给 a 赋值，其实 b 先初始化，用的是还没赋值的 a
};`, cap: '实例：初始化列表顺序 ≠ 声明顺序' },
          { p: '初始化列表和函数体赋值的区别：初始化列表是**真正初始化**，函数体里是**先默认初始化再赋值**。' },
          { tip: '`const` 成员和引用成员**只能**用初始化列表赋值，因为它们必须在创建时就有值。这也是初始化列表存在的根本原因。' }
        ]
      },
      {
        t: '6.4 析构函数',
        b: [
          { p: '`~类名()`，无参数、无返回值、不能重载。对象生命周期结束时自动调用，用来释放资源（`delete`、关闭文件）。' },
          { code: `class Buf {
    char* p;
public:
    Buf(int n)  { p = new char[n]; }
    ~Buf()      { delete[] p; }    // 必须自己释放，否则内存泄漏
};`, cap: '实例：析构里释放资源' },
          { tip: '基类的析构函数**要写成 virtual**，否则用基类指针 `delete` 派生对象时，派生类的析构不会被调用（第 8 章详述）。' }
        ]
      },
      {
        t: '6.5 拷贝构造与三法则',
        b: [
          { p: '不写拷贝构造时，编译器生成一个**逐成员复制**的版本——也就是**浅拷贝**。成员里有指针时，两个对象会指向同一块内存，析构时二次释放，直接崩。' },
          { code: `class Buf {
    char* p; int n;
public:
    Buf(int n) : n(n), p(new char[n]) {}

    Buf(const Buf& o) : n(o.n), p(new char[o.n]) {   // 深拷贝
        memcpy(p, o.p, n);
    }

    Buf& operator=(const Buf& o) {
        if (this == &o) return *this;    // ① 防自赋值
        delete[] p;                      // ② 释放旧资源
        n = o.n; p = new char[n];        // ③ 重新分配
        memcpy(p, o.p, n);
        return *this;                    // ④ 返回 *this
    }

    ~Buf() { delete[] p; }
};`, cap: '实例：深拷贝 + 赋值运算符' },
          { key: '**三法则**：只要需要自定义「析构函数、拷贝构造、赋值运算符」中的任意一个，通常三个都要写。' },
          { p: '拷贝构造的三个触发时机：`Buf b = a;`、按值传参 `f(a)`、按值返回 `return b;`（现代编译器可能用 RVO 优化掉，但语义上仍然需要）。' }
        ]
      },
      {
        t: '6.6 static 成员',
        b: [
          { ul: [
            '属于**类**不属于对象，所有对象共享同一份',
            '类内声明，**类外定义**（定义时不再写 static）',
            '静态成员函数没有 `this`，不能访问非静态成员'
          ] },
          { code: `class Counter {
public:
    Counter() { ++n; }
    static int get() { return n; }   // 静态成员函数
private:
    static int n;                    // 类内声明
};

int Counter::n = 0;                  // 类外定义，必须写

Counter a, b;
cout << Counter::get();              // 2`, cap: '实例：统计创建了多少个对象' }
        ]
      },
      {
        t: '6.7 const 成员函数',
        b: [
          { code: `class A {
    int v = 0;
public:
    int  get() const { return v; }   // const 成员函数：承诺不改成员
    void set(int x)  { v = x; }
};

const A a;
a.get();      // 合法
// a.set(1);  // 非法：const 对象只能调 const 成员函数`, cap: '实例：const 对象只能调 const 成员' },
          { key: '只读的成员函数都应该加 `const`。否则 `const A&` 参数、`const` 对象全都用不了它，编译报错。' }
        ]
      },
      {
        t: '6.8 友元',
        b: [
          { p: '`friend` 让外部函数或另一个类访问本类的私有成员。关系是**单向**的、不继承、不传递。' },
          { code: `class A {
    int v = 1;
    friend void show(const A&);   // 友元函数
    friend class B;               // 友元类
};

void show(const A& a) { cout << a.v; }`, cap: '实例：两种友元' },
          { tip: '友元会破坏封装，能不用就不用。常见且合理的场景只有一个：重载 `operator<<`（见 7.5）。' }
        ]
      }
    ]
  },
  {
    id: 'k7', group: 'g3', title: '运算符重载', level: '常考',
    tags: ['成员 vs 非成员', '++', 'operator<<', '赋值'],
    question: "两个自定义对象也能用 + 吗？",
      summary: "当加法对一种类型有明确含义时，可以用 operator+ 写出这条规则。下面把两段路程相加。",
      example: {"code": "struct Distance { int meters; };\nDistance operator+(Distance a, Distance b) {\n    return {a.meters + b.meters};\n}\n// 在 main 中调用\nstd::cout << (Distance{3} + Distance{4}).meters;", "output": "7", "why": "加号调用 operator+，它返回一个新的 Distance 对象，meters 成员保存两段路程之和。"},
    sections: [
      {
        t: '7.1 五条硬规则',
        b: [
          { ul: [
            '不能发明新运算符（不能定义 `**`）',
            '不能改变优先级和结合性',
            '不能改变操作数个数（`+` 永远双目）',
            '至少有一个操作数是自定义类型',
            '不能重载：`.` `::` `?:` `sizeof` `.*`'
          ] },
          { p: '这五条几乎每年都出一道判断或单选，尤其是「不能改变优先级」和「不能发明新运算符」这两条。' }
        ]
      },
      {
        t: '7.2 成员还是非成员',
        b: [
          { tb: { h: ['写法', '适用', '例子'], r: [
            ['成员函数', '左操作数必须是本类对象', '`a + b`、`a[i]`、`a++`、`a = b`'],
            ['非成员（常配 friend）', '左操作数不是本类', '`cout << a`、`2 * a`']
          ] } },
          { key: '`operator<<` 的左操作数是 `ostream`，不是你的类，所以**必须**写成非成员函数（通常再声明为 friend）。' }
        ]
      },
      {
        t: '7.3 常用写法',
        b: [
          { code: `class Vec {
    int x, y;
public:
    Vec(int x = 0, int y = 0) : x(x), y(y) {}

    Vec operator+(const Vec& o) const {     // 产生新值 → 返回值
        return Vec(x + o.x, y + o.y);
    }
    Vec& operator+=(const Vec& o) {         // 改自己 → 返回引用
        x += o.x; y += o.y; return *this;
    }
    bool operator==(const Vec& o) const { return x == o.x && y == o.y; }
    int& operator[](int i) { return i == 0 ? x : y; }   // 返回引用才能赋值
};`, cap: '实例：四个最常考的运算符' },
          { key: '返回**值**还是**引用**，看这个运算是不是产生新对象：`+` 产生新对象返回值；`+=`、`=`、`[]`、`<<` 修改已有对象返回引用。' }
        ]
      },
      {
        t: '7.4 前置 ++ 与后置 ++',
        b: [
          { code: `Vec& operator++() {        // 前置 ++a
    ++x; ++y;
    return *this;
}

Vec operator++(int) {      // 后置 a++：那个 int 是哑参数，只为区分
    Vec old = *this;
    ++(*this);
    return old;            // 返回旧值
}`, cap: '实例：用哑参数区分前置后置' },
          { tip: '后置版本多一次拷贝，循环里能用前置就用前置。这个「哑参数 int」是填空题的高频答案。' }
        ]
      },
      {
        t: '7.5 输出运算符',
        b: [
          { code: `class Vec {
    int x, y;
public:
    friend ostream& operator<<(ostream& os, const Vec& v) {
        return os << '(' << v.x << ',' << v.y << ')';
    }
};

Vec v(1, 2);
cout << v << endl;      // (1,2)`, cap: '实例：让自定义类型能 cout' },
          { p: '返回 `ostream&` 而不是 `void`，是为了支持链式：`cout << a << b << endl;` 会被解析成 `((cout << a) << b)`。' }
        ]
      },
      {
        t: '7.6 赋值运算符',
        b: [
          { p: '必须处理三件事：**防自赋值、释放旧资源、返回 `*this`**。第三件是为了支持 `a = b = c`。' },
          { code: `A& operator=(const A& o) {
    if (this == &o) return *this;   // 少这一句，a = a 时先把资源删了再读，崩
    // ... 释放旧资源、复制新资源
    return *this;
}`, cap: '实例：自赋值检查' },
          { tip: '`if (this == &o)` 判断的是地址，不是内容。写 `if (*this == o)` 会调 `operator==`，语义完全不同。' }
        ]
      }
    ]
  },
  {
    id: 'k8', group: 'g3', title: '继承与多态', level: '必考',
    tags: ['虚函数', '虚析构', '重载/重写/隐藏', '抽象类'],
    question: "通过基类引用调用函数，执行的是哪一版？",
      summary: "先认出引用的类型，再看它绑定的对象。如果调用的是虚函数，对象的实际类型决定执行哪个版本。",
      example: {"code": "struct Shape { virtual int sides() { return 0; } };\nstruct Triangle : Shape { int sides() override { return 3; } };\n// 在 main 中调用\nTriangle t;\nShape& shape = t;\nstd::cout << shape.sides();", "output": "3", "why": "shape 绑定的是 Triangle 对象。调用虚函数时，程序选中了 Triangle 重写的 sides。"},
    sections: [
      {
        t: '8.1 三种继承方式',
        b: [
          { tb: { h: ['基类成员', 'public 继承', 'protected 继承', 'private 继承'], r: [
            ['public', 'public', 'protected', 'private'],
            ['protected', 'protected', 'protected', 'private'],
            ['private', '不可访问', '不可访问', '不可访问']
          ] } },
          { key: '继承方式只会**降低**访问权限，不会提升。基类的 `private` 成员，派生类**永远**访问不到（只能通过基类的 public/protected 接口）。' }
        ]
      },
      {
        t: '8.2 构造与析构顺序',
        b: [
          { p: '构造：**基类 → 成员对象 → 派生类函数体**；析构：完全相反。' },
          { code: `class Base   { public: Base()   { cout << "B";  } ~Base()   { cout << "~B"; } };
class Member { public: Member() { cout << "M";  } ~Member() { cout << "~M"; } };

class Derived : public Base {
    Member m;
public:
    Derived()  { cout << "D";  }
    ~Derived() { cout << "~D"; }
};

Derived d;   // 输出：B M D ~D ~M ~B`, cap: '实例：输出顺序题' },
          { tip: '派生类要调基类的**带参**构造，只能写在初始化列表：`Derived(int x) : Base(x) {}`。写在函数体里就变成赋值了，而基类部分那时已经构造完了。' }
        ]
      },
      {
        t: '8.3 同名隐藏',
        b: [
          { p: '派生类里出现与基类**同名**的函数（不管参数是否相同），会**隐藏**基类的所有同名重载。' },
          { code: `class Base    { public: void f() {} void f(int) {} };
class Derived : public Base { public: void f() {} };

Derived d;
d.f();      // 调 Derived::f
// d.f(1);  // 报错：Base::f(int) 被隐藏了，不是重载也不是重写`, cap: '实例：隐藏的后果' },
          { key: '想在派生类里保留基类的重载，写一句 `using Base::f;`。' }
        ]
      },
      {
        t: '8.4 虚函数与动态绑定',
        b: [
          { p: '基类函数加 `virtual`，通过**指针或引用**调用时，才会在运行时根据实际对象类型选版本。这叫动态绑定（多态）。' },
          { code: `class Animal {
public:
    virtual void speak() { cout << "..."; }
};
class Dog : public Animal {
public:
    void speak() override { cout << "wang"; }   // override 让编译器帮你检查签名
};

Dog d;
Animal& r = d;    r.speak();   // wang  ← 动态绑定
Animal  a = d;    a.speak();   // ...   ← 对象切片，静态绑定
Animal* p = &d;   p->speak();  // wang`, cap: '实例：三种调用方式的结果' },
          { key: '动态绑定的两个条件，缺一不可：**① 通过指针或引用调用 ② 函数是虚函数**。' },
          { tip: '构造函数和析构函数里调用虚函数，**不体现多态**——此时派生类还没构造好（或已经析构），只能调到当前类自己的版本。' }
        ]
      },
      {
        t: '8.5 重载 / 重写 / 隐藏',
        b: [
          { tb: { h: ['概念', '发生位置', '条件', '绑定时机'], r: [
            ['重载 overload', '同一作用域', '同名、参数不同', '编译期'],
            ['重写 override', '基类与派生类', '同名、参数相同、基类是 virtual', '运行期'],
            ['隐藏 hide', '基类与派生类', '同名即可（参数可不同）', '编译期']
          ] } },
          { p: '这三者的区分几乎每年必考。判断方法：先看是不是同一个类里（同一类 → 重载），再看参数是否完全一致且基类有 virtual（是 → 重写，否 → 隐藏）。' }
        ]
      },
      {
        t: '8.6 虚析构',
        b: [
          { code: `class Base    { public: virtual ~Base() {} };
class Derived : public Base { public: ~Derived() { /* 释放自己的资源 */ } };

Base* p = new Derived;
delete p;      // 析构是 virtual → 先 ~Derived 再 ~Base，正确`, cap: '实例：为什么基类析构要 virtual' },
          { tip: '基类析构不是虚函数时，`delete p` 只调 `~Base`，派生类申请的资源全部泄漏。**只要类里有虚函数，析构就该是虚的。**' }
        ]
      },
      {
        t: '8.7 纯虚函数与抽象类',
        b: [
          { code: `class Shape {
public:
    virtual double area() const = 0;   // 纯虚函数，只声明不实现
    virtual ~Shape() {}
};

// Shape s;   // 报错：含纯虚函数的类是抽象类，不能实例化
class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) {}
    double area() const override { return 3.14159 * r * r; }
};`, cap: '实例：抽象类定义接口' },
          { p: '抽象类的作用是定义「接口」：告诉所有派生类「你必须实现 area()」。这是 C++ 里实现多态接口的标准做法。' }
        ]
      },
      {
        t: '8.8 对象切片',
        b: [
          { p: '派生类对象赋给基类对象（按值），派生类新增的部分会被「切掉」，多态也随之消失。' },
          { code: `void f(Animal a)  { a.speak(); }   // 按值 → 切片，永远调 Animal::speak
void g(Animal& a) { a.speak(); }   // 引用 → 保留多态`, cap: '实例：按值传参是多态杀手' },
          { key: '想用多态，参数一律用 `const 基类&` 或 `基类*`，绝不要按值传基类对象。' }
        ]
      }
    ]
  }
);
