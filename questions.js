/*
  ================================================================
  🐍 파이썬 퀴즈 문제 은행
  ================================================================
  선생님이 직접 문제를 추가/수정할 수 있어요!

  ▶ 객관식 문제 형식
    {
      type: "mc",
      q: "문제 내용",
      code: `파이썬 코드 (없으면 이 줄 삭제)`,
      choices: ["보기1", "보기2", "보기3", "보기4"],
      answer: 0,               // 정답 보기의 번호 (0부터 시작! 첫 번째 보기 = 0)
      mono: true,              // (선택) 보기를 코드 글꼴로 보여주기
      hint: "힌트 (선택)",
      explain: "해설"
    }

  ▶ 주관식 문제 형식 (실행 결과를 직접 입력)
    {
      type: "short",
      q: "문제 내용",
      code: `파이썬 코드`,
      answer: ["정답", "다른 정답도 인정하려면 추가"],
      hint: "힌트 (선택)",
      explain: "해설"
    }

  ※ 주관식은 앞뒤 공백과 여러 칸 공백은 무시하고 채점해요.
  ※ 대/소문자는 구분해요. (파이썬에서 True 와 true 는 다르니까요!)
  ================================================================
*/

const QUIZ_DATA = [
  /* ------------------------------------------------------------ */
  {
    id: "basic",
    title: "변수 · 자료형 · 입출력 · 문자열",
    emoji: "📦",
    color: "#ff7a59",
    questions: [
      {
        type: "mc",
        q: "다음 중 파이썬에서 변수 이름으로 사용할 수 없는 것은?",
        choices: ["my_score", "score2", "2score", "_name"],
        answer: 2,
        mono: true,
        hint: "변수 이름의 첫 글자를 잘 살펴보세요.",
        explain: "변수 이름은 숫자로 시작할 수 없어요. 영문자나 밑줄(_)로 시작해야 해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `x = 10
x = x + 5
print(x)`,
        answer: ["15"],
        hint: "x에 원래 값 10을 넣고, 그 값에 5를 더해 다시 x에 저장해요.",
        explain: "x = x + 5 는 'x의 현재 값에 5를 더해서 다시 x에 넣어라'라는 뜻이에요. 10 + 5 = 15"
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `print(type(3.14))`,
        choices: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
        answer: 1,
        mono: true,
        hint: "소수점이 있는 숫자는 어떤 자료형일까요?",
        explain: "소수점이 있는 숫자는 실수(float), 소수점이 없는 숫자는 정수(int)예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = "3"
b = "4"
print(a + b)`,
        answer: ["34"],
        hint: "따옴표로 감싼 \"3\"은 숫자일까요, 문자열일까요?",
        explain: "\"3\"과 \"4\"는 문자열이에요. 문자열끼리 + 하면 이어 붙이기가 되어 34가 돼요. (7이 아니에요!)"
      },
      {
        type: "mc",
        q: "input() 함수로 입력받은 값은 어떤 자료형일까요?",
        choices: ["int (정수)", "float (실수)", "str (문자열)", "입력한 값에 따라 자동으로 바뀐다"],
        answer: 2,
        hint: "숫자 12를 입력해도 계산하려면 int()가 필요했죠?",
        explain: "input()은 무엇을 입력하든 항상 문자열(str)로 돌려줘요. 그래서 계산하려면 int()나 float()로 바꿔야 해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `age = int("12")
print(age + 1)`,
        answer: ["13"],
        hint: "int()는 문자열을 정수로 바꿔줘요.",
        explain: "int(\"12\")로 문자열 \"12\"가 정수 12로 바뀌었기 때문에 12 + 1 = 13이 돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `word = "python"
print(word[0])`,
        answer: ["p"],
        hint: "파이썬에서 순서(인덱스)는 0부터 시작해요.",
        explain: "인덱스는 0부터 시작하므로 word[0]은 첫 번째 글자 'p'예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `word = "python"
print(len(word))`,
        answer: ["6"],
        hint: "len()은 길이(글자 수)를 알려줘요.",
        explain: "p, y, t, h, o, n → 모두 6글자이므로 6이 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print("하" * 3)`,
        answer: ["하하하"],
        hint: "문자열에 숫자를 곱하면 반복돼요.",
        explain: "문자열 * 숫자 는 문자열을 그 횟수만큼 반복해요. \"하\" * 3 → 하하하"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `s = "Hello"
print(s[-1])`,
        answer: ["o"],
        hint: "음수 인덱스 -1은 뒤에서부터 세요.",
        explain: "인덱스 -1은 맨 마지막 글자를 뜻해요. \"Hello\"의 마지막 글자는 'o'예요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `name = "민수"
print(f"안녕, {name}!")`,
        choices: ["안녕, {name}!", "안녕, 민수!", "안녕, name!", "오류가 난다"],
        answer: 1,
        hint: "따옴표 앞의 f는 특별한 의미가 있어요.",
        explain: "f-문자열(f\"...\")에서는 { } 안에 쓴 변수의 값이 그 자리에 들어가요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요. (두 값 사이는 한 칸 띄어 쓰세요)",
        code: `print(7 // 2, 7 % 2)`,
        answer: ["3 1"],
        hint: "// 는 몫, % 는 나머지예요.",
        explain: "7 ÷ 2 = 몫 3, 나머지 1. print에 쉼표로 여러 값을 주면 한 칸 띄워서 출력해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = 3
b = a
a = 5
print(b)`,
        answer: ["3"],
        hint: "b = a 를 실행한 순간 b에 어떤 값이 들어갔을까요?",
        explain: "b = a 를 실행할 때 b에는 a의 값 3이 저장돼요. 나중에 a를 5로 바꿔도 b는 그대로 3이에요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(2 ** 3)`,
        answer: ["8"],
        hint: "** 는 거듭제곱이에요.",
        explain: "2 ** 3 은 2를 3번 곱한 값, 2 × 2 × 2 = 8이에요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(10 / 4)`,
        answer: ["2.5"],
        hint: "/ 는 몫이 아니라 '진짜 나눗셈'이에요.",
        explain: "/ 는 소수점까지 계산하는 나눗셈이라 10 / 4 = 2.5예요. 몫만 구하려면 // 를 써요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `print(type("10"))`,
        choices: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'bool'>"],
        answer: 1,
        mono: true,
        hint: "숫자처럼 보여도 따옴표가 있어요!",
        explain: "따옴표로 감싼 \"10\"은 숫자가 아니라 문자열(str)이에요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print("abc".upper())`,
        answer: ["ABC"],
        hint: "upper는 '위', 즉 대문자를 뜻해요.",
        explain: "upper()는 문자열을 모두 대문자로 바꿔요. 반대로 lower()는 소문자로 바꿔요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `s = "python"
print(s[1:4])`,
        answer: ["yth"],
        hint: "p=0, y=1, t=2, h=3 ... 끝 번호 4는 포함하지 않아요.",
        explain: "s[1:4]는 인덱스 1, 2, 3의 글자 → y, t, h → yth"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(int(3.9))`,
        answer: ["3"],
        hint: "int()는 반올림을 할까요, 소수점을 버릴까요?",
        explain: "int()는 반올림하지 않고 소수점 아래를 버려요. 그래서 3.9 → 3"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(str(5) + "학년")`,
        answer: ["5학년"],
        hint: "str()은 숫자를 문자열로 바꿔요.",
        explain: "str(5)는 문자열 \"5\"가 되고, \"학년\"과 이어 붙여 5학년이 돼요."
      },
      {
        type: "mc",
        q: "파이썬에서 한 줄 주석(실행되지 않는 메모)을 쓸 때 사용하는 기호는?",
        choices: ["#", "//", "--", "/*"],
        answer: 0,
        mono: true,
        hint: "샵 기호를 떠올려 보세요.",
        explain: "파이썬은 # 뒤에 쓴 내용을 주석으로 처리해서 실행하지 않아요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print("A", "B", sep="-")`,
        answer: ["A-B"],
        hint: "sep은 값과 값 사이에 넣을 글자예요.",
        explain: "sep=\"-\"로 정하면 띄어쓰기 대신 - 를 넣어서 A-B가 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `x = 10
x += 3
x *= 2
print(x)`,
        answer: ["26"],
        hint: "x += 3 은 x = x + 3 과 같아요.",
        explain: "x는 10 → 13 → 26이 돼요."
      },
      {
        type: "mc",
        q: "다음 코드를 실행하면 어떻게 될까요?",
        code: `print(3 + "4")`,
        choices: ["7", "34", "오류가 난다", "3 4"],
        answer: 2,
        hint: "숫자와 문자열을 더할 수 있을까요?",
        explain: "숫자(int)와 문자열(str)은 + 로 더할 수 없어서 TypeError 오류가 나요. str(3) + \"4\" 처럼 자료형을 맞춰야 해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `s = "Hello World"
print(s.replace("World", "Python"))`,
        answer: ["Hello Python"],
        hint: "replace(A, B)는 A를 B로 바꿔요.",
        explain: "\"World\"가 \"Python\"으로 바뀌어 Hello Python이 출력돼요."
      }
    ]
  },

  /* ------------------------------------------------------------ */
  {
    id: "collection",
    title: "리스트 · 딕셔너리",
    emoji: "🗂️",
    color: "#3fa7f5",
    questions: [
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `fruits = ["사과", "바나나", "포도"]
print(fruits[1])`,
        answer: ["바나나"],
        hint: "인덱스는 0부터 시작해요!",
        explain: "fruits[0]은 사과, fruits[1]은 바나나, fruits[2]는 포도예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `nums = [1, 2, 3]
nums.append(4)
print(len(nums))`,
        answer: ["4"],
        hint: "append()는 리스트 맨 뒤에 요소를 추가해요.",
        explain: "append(4)로 [1, 2, 3, 4]가 되었으니 길이는 4예요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `nums = [10, 20, 30, 40, 50]
print(nums[1:3])`,
        choices: ["[10, 20, 30]", "[20, 30]", "[20, 30, 40]", "[10, 20]"],
        answer: 1,
        mono: true,
        hint: "[시작:끝] 에서 끝 번호는 포함하지 않아요.",
        explain: "슬라이싱 nums[1:3]은 인덱스 1부터 2까지(3은 포함 X) → [20, 30]"
      },
      {
        type: "mc",
        q: "리스트 a의 맨 마지막 요소를 가져오는 방법으로 알맞은 것은?",
        choices: ["a[0]", "a[last]", "a[-1]", "a[end]"],
        answer: 2,
        mono: true,
        hint: "문자열에서 배운 음수 인덱스를 떠올려 보세요.",
        explain: "a[-1]은 리스트의 맨 마지막 요소, a[-2]는 뒤에서 두 번째 요소예요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `a = [3, 1, 2]
a.sort()
print(a)`,
        choices: ["[3, 1, 2]", "[1, 2, 3]", "[3, 2, 1]", "[2, 1, 3]"],
        answer: 1,
        mono: true,
        hint: "sort()는 정렬하는 함수예요.",
        explain: "sort()는 리스트를 작은 수부터 큰 수 순서(오름차순)로 정렬해요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `a = [1, 2, 3]
a[0] = 100
print(a)`,
        choices: ["[1, 2, 3]", "[100, 2, 3]", "[1, 100, 3]", "[100, 1, 2, 3]"],
        answer: 1,
        mono: true,
        hint: "a[0] = 100 은 0번 자리의 값을 바꾸는 거예요.",
        explain: "리스트는 값을 바꿀 수 있어요. 0번 자리의 1이 100으로 바뀌어요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = [5, 3, 8]
print(max(a) + min(a))`,
        answer: ["11"],
        hint: "max는 가장 큰 값, min은 가장 작은 값!",
        explain: "가장 큰 값 8 + 가장 작은 값 3 = 11"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print("포도" in ["사과", "포도", "귤"])`,
        answer: ["True"],
        hint: "in은 '안에 들어 있니?'를 물어봐요. 답은 True 또는 False!",
        explain: "\"포도\"가 리스트 안에 있으므로 True가 출력돼요. (첫 글자는 대문자 T!)"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `student = {"이름": "지우", "나이": 12}
print(student["나이"])`,
        answer: ["12"],
        hint: "딕셔너리는 [키]로 값을 꺼내요.",
        explain: "딕셔너리에서 키 \"나이\"에 연결된 값은 12예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `scores = {"국어": 90}
scores["수학"] = 85
print(len(scores))`,
        answer: ["2"],
        hint: "없는 키에 값을 넣으면 새로 추가돼요.",
        explain: "\"수학\": 85 가 새로 추가되어 딕셔너리에 2쌍이 들어 있어요."
      },
      {
        type: "mc",
        q: "아래 딕셔너리에서 '키(key)'에 해당하는 것은?",
        code: `d = {"apple": "사과"}`,
        choices: ["\"apple\"", "\"사과\"", "d", "{ }"],
        answer: 0,
        mono: true,
        hint: "{키: 값} 순서로 써요.",
        explain: "딕셔너리는 {키: 값} 형태예요. \"apple\"이 키, \"사과\"가 값이에요."
      },
      {
        type: "mc",
        q: "리스트와 딕셔너리에 대한 설명으로 옳은 것은?",
        choices: [
          "리스트는 { } 로, 딕셔너리는 [ ] 로 만든다.",
          "리스트는 번호(인덱스)로, 딕셔너리는 키로 값을 찾는다.",
          "딕셔너리에는 숫자를 저장할 수 없다.",
          "리스트는 한 번 만들면 값을 바꿀 수 없다."
        ],
        answer: 1,
        hint: "fruits[1] 과 student[\"나이\"]를 비교해 보세요.",
        explain: "리스트는 [ ]로 만들고 0, 1, 2... 번호로, 딕셔너리는 { }로 만들고 키로 값을 찾아요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = [1, 2, 3]
a.insert(0, 9)
print(a[0])`,
        answer: ["9"],
        hint: "insert(위치, 값)은 원하는 위치에 값을 끼워 넣어요.",
        explain: "insert(0, 9)로 0번 자리에 9가 들어가 [9, 1, 2, 3]이 돼요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `a = [1, 2, 3, 2]
a.remove(2)
print(a)`,
        choices: ["[1, 3, 2]", "[1, 3]", "[1, 2, 3]", "[1, 2, 2]"],
        answer: 0,
        mono: true,
        hint: "remove()는 같은 값이 여러 개면 몇 개를 지울까요?",
        explain: "remove(값)은 앞에서부터 찾아 처음 나오는 값 하나만 지워요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = [4, 5, 6]
x = a.pop()
print(x)`,
        answer: ["6"],
        hint: "pop()은 맨 뒤의 요소를 꺼내요.",
        explain: "pop()은 마지막 요소 6을 리스트에서 빼서 돌려줘요. a는 [4, 5]가 돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = [1, 2, 2, 3, 2]
print(a.count(2))`,
        answer: ["3"],
        hint: "count()는 개수를 세요.",
        explain: "리스트 안에 2가 3번 들어 있어요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = [[1, 2], [3, 4]]
print(a[1][0])`,
        answer: ["3"],
        hint: "a[1]이 먼저! 그 안에서 [0]을 찾아요.",
        explain: "a[1]은 [3, 4], 그 안의 [0]은 3이에요. 리스트 안에 리스트를 넣을 수 있어요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(sum([10, 20, 30]))`,
        answer: ["60"],
        hint: "sum은 합계예요.",
        explain: "sum()은 리스트 안의 숫자를 모두 더해요. 10 + 20 + 30 = 60"
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `print([1, 2] + [3])`,
        choices: ["[1, 2, 3]", "[4, 5]", "[1, 2, [3]]", "오류가 난다"],
        answer: 0,
        mono: true,
        hint: "문자열끼리 + 하면 이어 붙었죠? 리스트도 비슷해요.",
        explain: "리스트끼리 + 하면 두 리스트가 이어 붙어 하나의 리스트가 돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = ["가", "나", "다"]
print(a.index("다"))`,
        answer: ["2"],
        hint: "index()는 그 값이 몇 번 자리에 있는지 알려줘요.",
        explain: "\"다\"는 0, 1, 2 중 2번 자리에 있어요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `d = {"a": 1, "b": 2}
print(d.get("c", 0))`,
        answer: ["0"],
        hint: "get(키, 기본값)은 키가 없으면 기본값을 돌려줘요.",
        explain: "딕셔너리에 \"c\" 키가 없으므로 기본값 0을 돌려줘요. d[\"c\"]로 쓰면 오류가 나요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `d = {"사과": 3, "배": 5}
print(list(d.keys()))`,
        choices: ["['사과', '배']", "[3, 5]", "['사과', 3, '배', 5]", "{'사과', '배'}"],
        answer: 0,
        mono: true,
        hint: "keys는 '키'들만 모아요.",
        explain: "keys()는 키만, values()는 값만 모아 줘요. list()로 감싸면 리스트가 돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `d = {"x": 1}
d["x"] = 10
print(d["x"])`,
        answer: ["10"],
        hint: "이미 있는 키에 값을 넣으면?",
        explain: "이미 있는 키에 값을 넣으면 새로 추가되지 않고 값이 바뀌어요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `d = {"a": 1, "b": 2, "c": 3}
del d["b"]
print(len(d))`,
        answer: ["2"],
        hint: "del은 삭제(delete)예요.",
        explain: "del d[\"b\"]로 \"b\": 2 한 쌍이 지워져서 2쌍이 남아요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `prices = {"연필": 500, "지우개": 300}
total = 0
for k in prices:
    total = total + prices[k]
print(total)`,
        answer: ["800"],
        hint: "딕셔너리를 for문으로 돌리면 키가 하나씩 나와요.",
        explain: "k에 \"연필\", \"지우개\"가 차례로 들어가서 500 + 300 = 800이에요."
      }
    ]
  },

  /* ------------------------------------------------------------ */
  {
    id: "control",
    title: "판단(조건문) · 반복(반복문)",
    emoji: "🔁",
    color: "#2ec27e",
    questions: [
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `x = 7
if x > 5:
    print("크다")
else:
    print("작다")`,
        answer: ["크다"],
        hint: "7은 5보다 큰가요?",
        explain: "x > 5 가 참(True)이므로 if 아래의 \"크다\"가 출력돼요."
      },
      {
        type: "mc",
        q: "두 값이 '같은지' 비교하는 연산자는?",
        choices: ["=", "==", "!=", "=>"],
        answer: 1,
        mono: true,
        hint: "= 하나는 변수에 값을 '저장'할 때 써요.",
        explain: "== 는 같은지 비교, = 는 값 저장, != 는 다른지 비교하는 연산자예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `score = 85
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")`,
        answer: ["B"],
        hint: "위에서부터 차례대로 조건을 확인해요.",
        explain: "85 >= 90 은 거짓, 85 >= 80 은 참이므로 \"B\"가 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드를 실행하면 \"안녕\"이 몇 번 출력될까요? (숫자만 쓰세요)",
        code: `for i in range(3):
    print("안녕")`,
        answer: ["3", "3번"],
        hint: "range(3)은 0, 1, 2 를 만들어요.",
        explain: "range(3)은 0, 1, 2 세 개의 숫자를 만드니까 3번 반복해요."
      },
      {
        type: "mc",
        q: "다음 코드의 실행 결과는?",
        code: `print(list(range(1, 5)))`,
        choices: ["[1, 2, 3, 4, 5]", "[1, 2, 3, 4]", "[0, 1, 2, 3, 4]", "[2, 3, 4, 5]"],
        answer: 1,
        mono: true,
        hint: "range(시작, 끝)에서 끝 숫자는 포함하지 않아요.",
        explain: "range(1, 5)는 1부터 4까지! 끝 숫자 5는 포함하지 않아요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `total = 0
for i in range(1, 6):
    total = total + i
print(total)`,
        answer: ["15"],
        hint: "1부터 5까지 더해요.",
        explain: "1 + 2 + 3 + 4 + 5 = 15"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `n = 0
while n < 3:
    n = n + 1
print(n)`,
        answer: ["3"],
        hint: "n이 3이 되는 순간 n < 3 은 거짓이 돼요.",
        explain: "n이 1, 2, 3으로 커지다가 3 < 3 이 거짓이 되어 반복이 끝나요. print는 반복 밖에 있어서 3이 한 번 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드에서 마지막으로 출력되는 숫자는?",
        code: `for i in range(10):
    if i == 4:
        break
    print(i)`,
        answer: ["3"],
        hint: "break는 반복을 즉시 멈춰요. print보다 먼저 있다는 걸 기억하세요!",
        explain: "0, 1, 2, 3을 출력한 뒤 i가 4일 때 break로 반복을 빠져나가요. 4는 출력되지 않아요."
      },
      {
        type: "mc",
        q: "다음 코드를 실행했을 때 출력되는 숫자들은?",
        code: `for i in range(5):
    if i % 2 == 0:
        continue
    print(i)`,
        choices: ["0 2 4", "1 3", "0 1 2 3 4", "1 3 5"],
        answer: 1,
        hint: "continue는 아래 코드를 건너뛰고 다음 반복으로 가요.",
        explain: "i가 짝수(0, 2, 4)일 때는 continue로 print를 건너뛰어요. 그래서 홀수 1, 3만 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(True and False)`,
        answer: ["False"],
        hint: "and는 둘 다 참이어야 참이에요.",
        explain: "and는 양쪽이 모두 True일 때만 True예요. 하나라도 False면 False!"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `a = 10
print(a > 5 or a < 3)`,
        answer: ["True"],
        hint: "or는 둘 중 하나만 참이어도 참이에요.",
        explain: "a > 5 는 True, a < 3 은 False. or는 하나라도 True면 True예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `count = 0
for ch in "banana":
    if ch == "a":
        count = count + 1
print(count)`,
        answer: ["3"],
        hint: "문자열도 for문으로 한 글자씩 꺼낼 수 있어요.",
        explain: "b-a-n-a-n-a 중 'a'는 3개! 그래서 count는 3이에요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `x = 3
if x % 2 == 1:
    print("홀수")
else:
    print("짝수")`,
        answer: ["홀수"],
        hint: "3을 2로 나눈 나머지는?",
        explain: "3 % 2 는 1이므로 조건이 참이 되어 \"홀수\"가 출력돼요."
      },
      {
        type: "mc",
        q: "두 값이 '다른지' 비교하는 연산자는?",
        choices: ["<>", "!=", "=!", "not="],
        answer: 1,
        mono: true,
        hint: "! 는 '아니다'라는 뜻이에요.",
        explain: "!= 는 두 값이 다르면 True, 같으면 False예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요. (숫자 사이는 한 칸 띄어 쓰세요)",
        code: `for i in range(0, 10, 3):
    print(i, end=" ")`,
        answer: ["0 3 6 9"],
        hint: "range(시작, 끝, 간격) → 0부터 3씩 커져요.",
        explain: "range(0, 10, 3)은 0, 3, 6, 9를 만들어요. 12는 10보다 크니까 멈춰요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `n = 10
while n > 0:
    n = n - 3
print(n)`,
        answer: ["-2"],
        hint: "10 → 7 → 4 → 1 → ? 언제 멈출까요?",
        explain: "n은 10, 7, 4, 1, -2로 줄어들어요. -2 > 0 이 거짓이 되어 반복이 끝나고 -2가 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요. (숫자 사이는 한 칸 띄어 쓰세요)",
        code: `for i in range(1, 4):
    print(i * i, end=" ")`,
        answer: ["1 4 9"],
        hint: "i는 1, 2, 3이에요.",
        explain: "1×1=1, 2×2=4, 3×3=9가 차례로 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `print(not True)`,
        answer: ["False"],
        hint: "not은 참과 거짓을 뒤집어요.",
        explain: "not True는 False, not False는 True예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `count = 0
for i in range(3):
    for j in range(2):
        count = count + 1
print(count)`,
        answer: ["6"],
        hint: "바깥 반복 3번 × 안쪽 반복 2번",
        explain: "반복문 안에 반복문(중첩 반복)이 있어서 3 × 2 = 6번 실행돼요."
      },
      {
        type: "mc",
        q: "다음 코드를 실행하면 어떻게 될까요?",
        code: `n = 1
while n < 5:
    print(n)`,
        choices: ["1 2 3 4가 출력된다.", "1이 끝없이 출력된다.", "아무것도 출력되지 않는다.", "1 2 3 4 5가 출력된다."],
        answer: 1,
        hint: "반복문 안에서 n이 바뀌나요?",
        explain: "n을 늘리는 코드가 없어서 n < 5 가 계속 참이에요. 이런 걸 '무한 반복'이라고 해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `age = 12
if age >= 13:
    print("중학생")
elif age >= 8:
    print("초등학생")
else:
    print("유아")`,
        answer: ["초등학생"],
        hint: "12는 13 이상인가요? 8 이상인가요?",
        explain: "12 >= 13 은 거짓, 12 >= 8 은 참이므로 \"초등학생\"이 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `x = 5
print(1 < x < 10)`,
        answer: ["True"],
        hint: "수학 시간처럼 x가 1과 10 사이에 있는지 확인해요.",
        explain: "파이썬은 1 < x < 10 처럼 비교를 이어서 쓸 수 있어요. 5는 1과 10 사이이므로 True!"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `result = 1
for i in range(1, 5):
    result = result * i
print(result)`,
        answer: ["24"],
        hint: "1부터 4까지 곱해요.",
        explain: "1 × 1 × 2 × 3 × 4 = 24"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `nums = [3, 8, 1, 9, 4]
big = 0
for n in nums:
    if n > 5:
        big = big + 1
print(big)`,
        answer: ["2"],
        hint: "5보다 큰 수는 몇 개일까요?",
        explain: "5보다 큰 수는 8과 9, 두 개예요."
      },
      {
        type: "short",
        q: "🔥 도전 문제! 다음 코드의 실행 결과를 쓰세요.",
        code: `s = ""
for ch in "abc":
    s = ch + s
print(s)`,
        answer: ["cba"],
        hint: "새 글자를 s의 앞에 붙이고 있어요.",
        explain: "s는 \"a\" → \"ba\" → \"cba\"로 바뀌어요. 글자를 앞에 붙이면 문자열이 뒤집혀요."
      }
    ]
  },

  /* ------------------------------------------------------------ */
  {
    id: "function",
    title: "함수",
    emoji: "🧩",
    color: "#a66cff",
    questions: [
      {
        type: "mc",
        q: "파이썬에서 함수를 만들(정의할) 때 쓰는 키워드는?",
        choices: ["func", "function", "def", "make"],
        answer: 2,
        mono: true,
        hint: "define(정의하다)의 줄임말이에요.",
        explain: "def 함수이름(매개변수): 형태로 함수를 정의해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def add(a, b):
    return a + b

print(add(3, 4))`,
        answer: ["7"],
        hint: "a에는 3, b에는 4가 들어가요.",
        explain: "add(3, 4)는 3 + 4 를 돌려주므로(return) 7이 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def hello(name):
    print("안녕", name)

hello("코딩")`,
        answer: ["안녕 코딩"],
        hint: "print에 쉼표로 값을 주면 한 칸 띄어서 출력해요.",
        explain: "name에 \"코딩\"이 들어가고, print(\"안녕\", name)은 '안녕 코딩'을 출력해요."
      },
      {
        type: "mc",
        q: "함수 안에서 return의 역할로 알맞은 것은?",
        choices: [
          "화면에 값을 출력한다.",
          "함수를 처음부터 다시 실행한다.",
          "함수를 호출한 곳으로 결과값을 돌려준다.",
          "변수를 삭제한다."
        ],
        answer: 2,
        hint: "return은 '돌려주다'라는 뜻이에요.",
        explain: "return은 결과값을 함수를 부른 곳으로 돌려주고, 함수를 끝내요. 출력은 print의 역할이에요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def square(x):
    return x * x

print(square(square(2)))`,
        answer: ["16"],
        hint: "안쪽 괄호부터 계산해요.",
        explain: "square(2) = 4, 그다음 square(4) = 16이에요."
      },
      {
        type: "mc",
        q: "다음 코드를 실행하면 어떻게 될까요?",
        code: `def say():
    print("A")`,
        choices: ["A가 출력된다.", "A가 두 번 출력된다.", "아무것도 출력되지 않는다.", "오류가 난다."],
        answer: 2,
        hint: "함수를 '만들기'만 했어요. '부르기(호출)'도 했나요?",
        explain: "함수는 정의만 해서는 실행되지 않아요. say() 처럼 호출해야 실행돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def greet(name="친구"):
    return name + "야 안녕"

print(greet())`,
        answer: ["친구야 안녕"],
        hint: "값을 안 넣고 호출하면 기본값이 사용돼요.",
        explain: "greet()처럼 값을 넣지 않으면 매개변수의 기본값 \"친구\"가 사용돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def is_even(n):
    return n % 2 == 0

print(is_even(7))`,
        answer: ["False"],
        hint: "7을 2로 나눈 나머지는?",
        explain: "7 % 2 는 1이므로 1 == 0 은 False예요. 7은 짝수가 아니에요."
      },
      {
        type: "mc",
        q: "다음 중 파이썬에 원래 들어 있는 함수(내장 함수)가 아닌 것은?",
        choices: ["print()", "len()", "input()", "hello()"],
        answer: 3,
        mono: true,
        hint: "우리가 직접 만들어야 쓸 수 있는 함수는?",
        explain: "print, len, input은 내장 함수예요. hello()는 def로 직접 만들어야 쓸 수 있어요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def calc(a, b):
    return a + b, a * b

s, m = calc(2, 5)
print(m)`,
        answer: ["10"],
        hint: "return으로 두 개의 값을 돌려줄 수 있어요. s와 m에 차례로 들어가요.",
        explain: "calc(2, 5)는 (7, 10)을 돌려줘요. s = 7, m = 10 이므로 10이 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요. (숫자 사이는 한 칸 띄어 쓰세요)",
        code: `def countdown(n):
    for i in range(n, 0, -1):
        print(i, end=" ")

countdown(3)`,
        answer: ["3 2 1"],
        hint: "range(3, 0, -1)은 3부터 1씩 줄어들어요. 0은 포함하지 않아요.",
        explain: "range(3, 0, -1)은 3, 2, 1을 만들어요. end=\" \"로 줄을 바꾸지 않고 한 칸씩 띄워 출력해요."
      },
      {
        type: "short",
        q: "🔥 도전 문제! 다음 코드의 실행 결과를 쓰세요.",
        code: `def plus_one(x):
    x = x + 1
    return x

a = 5
plus_one(a)
print(a)`,
        answer: ["5"],
        hint: "함수가 돌려준 값을 어디에 저장했나요?",
        explain: "plus_one(a)는 6을 돌려주지만 그 값을 아무 변수에도 저장하지 않았어요. 함수 안의 x는 a와 별개라서 a는 그대로 5예요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def double(n):
    return n * 2

print(double(5) + 1)`,
        answer: ["11"],
        hint: "double(5)가 먼저 계산돼요.",
        explain: "double(5)는 10을 돌려주고, 10 + 1 = 11이에요."
      },
      {
        type: "mc",
        q: "아래 코드에서 a와 b처럼 함수가 전달받는 값을 담는 변수를 무엇이라고 할까요?",
        code: `def add(a, b):
    return a + b`,
        choices: ["매개변수", "반환값", "키", "인덱스"],
        answer: 0,
        hint: "함수와 바깥을 '매개(연결)'해 주는 변수예요.",
        explain: "a, b처럼 함수 정의의 괄호 안에 있는 변수를 매개변수라고 해요. 호출할 때 넣는 3, 4 같은 값은 인자(인수)라고 해요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def f():
    return 3

print("결과:", f())`,
        answer: ["결과: 3"],
        hint: "print에 쉼표로 값을 주면 한 칸 띄어서 출력해요.",
        explain: "f()는 3을 돌려주므로 print(\"결과:\", 3) → 결과: 3"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def check(x):
    if x > 0:
        return "양수"
    return "음수 또는 0"

print(check(-2))`,
        answer: ["음수 또는 0"],
        hint: "-2 > 0 은 참일까요?",
        explain: "-2 > 0 이 거짓이라 첫 번째 return을 건너뛰고 \"음수 또는 0\"을 돌려줘요."
      },
      {
        type: "short",
        q: "다음 코드에서 마지막 줄에 출력되는 것은?",
        code: `def hi():
    print("안녕")

result = hi()
print(result)`,
        answer: ["None"],
        hint: "hi() 함수에는 return이 있나요?",
        explain: "return이 없는 함수는 None(아무것도 없음)을 돌려줘요. 그래서 '안녕' 다음 줄에 None이 출력돼요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def area(w, h):
    return w * h

print(area(h=2, w=5))`,
        answer: ["10"],
        hint: "이름을 붙여서 값을 넘기면 순서가 바뀌어도 괜찮아요.",
        explain: "h=2, w=5처럼 이름을 붙여 넘기면 순서와 상관없이 들어가요. 5 × 2 = 10"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def total(nums):
    s = 0
    for n in nums:
        s = s + n
    return s

print(total([1, 2, 3, 4]))`,
        answer: ["10"],
        hint: "리스트도 함수에 넘길 수 있어요.",
        explain: "리스트의 숫자를 모두 더해 돌려줘요. 1 + 2 + 3 + 4 = 10"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def f(a, b=10):
    return a + b

print(f(1, 2))`,
        answer: ["3"],
        hint: "값을 직접 넣으면 기본값은 어떻게 될까요?",
        explain: "b에 2를 직접 넣었으므로 기본값 10 대신 2가 사용돼요. 1 + 2 = 3"
      },
      {
        type: "mc",
        q: "함수를 사용하면 좋은 점으로 알맞지 않은 것은?",
        choices: [
          "같은 코드를 여러 번 쓰지 않아도 된다.",
          "프로그램을 읽고 이해하기 쉬워진다.",
          "고칠 부분이 생기면 함수 한 곳만 고치면 된다.",
          "함수를 쓰면 오류가 절대 생기지 않는다."
        ],
        answer: 3,
        hint: "'절대'라는 말을 조심하세요.",
        explain: "함수는 코드를 재사용하고 정리하는 데 좋지만, 함수 안에도 실수가 있으면 오류가 생겨요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def f(n):
    return n + 1

print(f(f(f(0))))`,
        answer: ["3"],
        hint: "가장 안쪽 f(0)부터 계산해요.",
        explain: "f(0)=1, f(1)=2, f(2)=3이에요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def first(word):
    return word[0]

print(first("코딩") + first("파이썬"))`,
        answer: ["코파"],
        hint: "각 단어의 첫 글자를 이어 붙여요.",
        explain: "first(\"코딩\")은 \"코\", first(\"파이썬\")은 \"파\" → 코파"
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def bigger(a, b):
    if a > b:
        return a
    else:
        return b

print(bigger(7, 12))`,
        answer: ["12"],
        hint: "7 > 12 는 참일까요?",
        explain: "7 > 12 가 거짓이므로 else의 return b → 12를 돌려줘요."
      },
      {
        type: "short",
        q: "다음 코드의 실행 결과를 쓰세요.",
        code: `def stars(n):
    return "*" * n

print(stars(3) + stars(2))`,
        answer: ["*****"],
        hint: "\"*\" * 3 은 ***",
        explain: "stars(3)은 \"***\", stars(2)는 \"**\" → 이어 붙이면 ***** (별 5개)"
      }
    ]
  }
];
