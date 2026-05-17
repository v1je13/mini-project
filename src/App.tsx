import { useState } from 'react';

import {
  Sparkles,
  Type,
  Maximize2,
  MousePointerClick,
  PenTool,
  Zap,
  ChevronDown,
  Cpu
} from 'lucide-react';

interface DemoCardProps {
  title: string;
  problem: string;
  solution: string;
  icon: React.ComponentType<{ size?: number }>;
  children: React.ReactNode;
  code: string;
}

function DemoCard({ title, problem, solution, icon: Icon, children, code }: DemoCardProps) {
  return (
      <section className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-md">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl">
              <Icon size={22} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1">
                  Как было раньше:
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">{problem}</p>
              </div>

              <div>
                <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">
                  Как стало теперь:
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">{solution}</p>
              </div>

              <div>
                <p className="text-xs font-mono text-gray-400 mb-1.5 uppercase">CSS:</p>
                <div className="bg-gray-900 p-3 rounded-xl overflow-x-auto">
                  <code className="text-indigo-300 text-xs whitespace-pre">{code}</code>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 flex flex-col justify-center min-h-[180px] in-view">
              {children}
            </div>
          </div>
        </div>
      </section>
  );
}

export default function App() {
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
      <div className="min-h-screen bg-gray-50 text-gray-900 pb-24">
        <header className="py-20 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-5 text-gray-900">
              <p className="text-black">Новый CSS: Прощай, JavaScript?</p>
            </h1>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 md:px-6 space-y-8">
          <DemoCard
              title="01. Textarea, которая растёт сама"
              icon={Type}
              problem="Текстовые поля (textarea) были фиксированного размера. Когда текста становилось много, появлялась неудобная прокрутка внутри поля."
              solution="Теперь одно свойство field-sizing: content делает поле 'резиновым' — оно само растягивается под количество текста, как настоящий лист бумаги!"
              code={".field-content {\n  field-sizing: content;\n}"}
          >
          <textarea
              placeholder="Начни писать... нажми Enter несколько раз и посмотри что будет!"
              className="field-content w-full min-h-[60px] p-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 focus:outline-none transition-all resize-none text-sm"
          />
          </DemoCard>

          <DemoCard
              title="02. Плавное открытие до высоты 'auto'"
              icon={Maximize2}
              problem="Классическая боль CSS: нельзя плавно анимировать блок от height: 0 до height: auto. Либо прыжок, либо нужен JavaScript для измерения высоты."
              solution="Свойство interpolate-size: allow-keywords учит браузер считать 'auto' как конкретное число пикселей. Теперь transition работает как надо!"
              code={"html {\n  interpolate-size: allow-keywords;\n}\n\n.demo-animate-auto {\n  overflow: hidden;\n  transition: height 0.45s ease-in-out;\n}"}
          >
            <button
                onClick={() => setAccordionOpen(!accordionOpen)}
                className="w-full flex items-center justify-between p-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
            >
              <span>{accordionOpen ? 'Закрыть' : 'Открыть плавно'}</span>
              <ChevronDown
                  className={`transition-transform duration-400 ${accordionOpen ? 'rotate-180' : ''}`}
                  size={20}
              />
            </button>

            <div
                style={{ height: accordionOpen ? 'auto' : '0px' }}
                className="demo-animate-auto"
            >
              <div className="pt-3">
                <div className="p-4 bg-white border border-gray-100 rounded-xl text-gray-500 text-sm leading-relaxed">
                  Плавно открылось!
                </div>
              </div>
            </div>
          </DemoCard>

          <DemoCard
              title="03. Якорное позиционирование"
              icon={MousePointerClick}
              problem="Привязать тултип к кнопке было сложно — при прокрутке страницы тултипы 'улетали' или перекрывали другие элементы. Нужен был JS-код для отслеживания позиции."
              solution="Теперь мы объявляем кнопку 'якорем', а тултипу говорим: 'держись за этот якорь'. CSS сам всё посчитает. Никакого JS!"
              code={".anchor-target {\n  anchor-name: --my-anchor;\n}\n\n.anchored-popup {\n  position: absolute;\n  bottom: 100%;\n  left: 50%;\n  translate: -50% -10px;\n  position-anchor: --my-anchor;\n}\n\n@supports (bottom: anchor(top)) {\n  .anchored-popup {\n    bottom: anchor(top);\n    left: anchor(center);\n  }\n}"}
          >
            <div className="h-28 flex items-center justify-center">
              <div className="relative inline-block group">
                <button className="anchor-target px-6 py-2.5 bg-gray-800 text-white rounded-full font-bold hover:bg-black transition-colors text-sm">
                  Кнопка-якорь
                </button>
                <div className="anchored-popup opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 pointer-events-none bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-lg shadow-lg font-semibold whitespace-nowrap">
                  Я привязан к кнопке!
                </div>
              </div>
            </div>
          </DemoCard>

          <DemoCard
              title="04. Собственные функции в CSS (@function)"
              icon={Cpu}
              problem="В CSS не было функций. Для расчёта 'золотого сечения' шрифтов приходилось вручную считать цифры или везде копировать одинаковые calc()."
              solution="Теперь в CSS есть @function — можно написать функцию один раз, а потом использовать её как calc() или var(). Как в настоящем программировании!"
              code={"@function --golden-ratio(--size) {\n  result: calc(--size * 1.618);\n}\n\n.title {\n  font-size: --golden-ratio(16px);\n}"}
          >
            <div className="flex items-center justify-around p-4 bg-white border border-gray-100 rounded-xl">
              <div className="text-center">
                <p className="text-xs text-gray-400 mb-1">Базовый (16px)</p>
                <span className="text-base font-medium text-gray-700">Текст</span>
              </div>
              <span className="text-2xl text-gray-300">→</span>
              <div className="text-center">
                <p className="text-xs text-indigo-400 mb-1 font-bold">× 1.618 </p>
                <span className="text-2xl font-black text-indigo-600">Заголовок</span>
              </div>
            </div>

          </DemoCard>

          <DemoCard
              title="05. Условия в CSS — функция if()"
              icon={Zap}
              problem="Чтобы покрасить элемент в красный 'если ошибка' или зелёный 'если всё ок' — нужно было добавлять/убирать классы через JavaScript."
              solution="Теперь прямо в CSS можно написать: if(--статус == error, red, green). Логика прямо в стилях — без лишнего JS!"
              code={".status {\n  color: if(\n    style(--status: error): red,\n    green\n  );\n}"}
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3.5 bg-white border border-gray-200 rounded-xl">
                <div className="w-3.5 h-3.5 rounded-full bg-green-500 flex-shrink-0" />
                <span className="text-sm text-gray-700">Статус: <strong>OK</strong> — CSS рисует зелёный</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 bg-white border border-gray-200 rounded-xl">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500 flex-shrink-0" />
                <span className="text-sm text-gray-700">Статус: <strong>ERROR</strong> — CSS рисует красный</span>
              </div>
            </div>
          </DemoCard>

          <DemoCard
              title="06. Кастомные кривые анимации — linear()"
              icon={Zap}
              problem="Стандартных ease/ease-in/ease-out было мало. Для эффекта 'пружины' или 'мячика' нужны были JS-библиотеки типа Framer Motion."
              solution="Функция linear() принимает список точек и строит кривую скорости любой формы. Теперь можно сделать bounce/spring прямо в CSS!"
              code={".linear-demo {\n  transition: transform 0.8s\n    linear(0, 0.1, 0.4, 1, 0.8, 1);\n}\n\n.linear-demo:hover {\n  transform: translateX(30px);\n}"}
          >
            <div className="space-y-3">
              <div className="linear-demo group w-full h-12 bg-white border border-gray-200 rounded-full flex items-center px-4 cursor-pointer select-none">
                <div className="w-4 h-4 bg-indigo-600 rounded-full group-hover:scale-125 transition-all" />
                <span className="ml-3 text-xs font-semibold text-gray-500">Наведи курсор — увидишь отскок!</span>
              </div>
            </div>
          </DemoCard>

          <DemoCard
              title="07. Рисуем фигуры в CSS — shape()"
              icon={PenTool}
              problem="Для скошенных краёв или кривых форм приходилось использовать SVG-файлы или псевдоэлементы с transform. Было неудобно и тяжело поддерживать."
              solution="Функция shape() работает как виртуальные ножницы прямо в CSS. Указываешь точки и кривые — браузер сам вырезает нужную форму через clip-path!"
              code={".shape-demo {\n  clip-path: shape(\n    from 0% 0%,\n    line to 100% 0%,\n    curve to 50% 100%\n      with 80% 20%,\n    close\n  );\n}"}
          >
            <div className="shape-demo w-full h-36 bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center rounded-xl overflow-hidden">
              <span className="text-white font-black text-lg drop-shadow-md">CSS ФИГУРА</span>
            </div>
          </DemoCard>

          <DemoCard
              title="08. Красивые выпадающие списки (base-select)"
              icon={ChevronDown}
              problem="Тег select нельзя было нормально стилизовать — он везде выглядел по-разному и почти не поддавался кастомизации через CSS."
              solution="Свойство appearance: base-select открывает внутреннюю структуру списка. Теперь можно покрасить каждый пункт, заменить стрелочку — полный контроль!"
              code={".modern-select {\n  appearance: none;\n  border: 2px solid #6366f1;\n}\n\n@supports (appearance: base-select) {\n  .modern-select {\n    appearance: base-select;\n  }\n}\n\n.modern-select::picker-icon {\n  content: \"▾\";\n  color: #6366f1;\n}"}
          >
            <div className="space-y-3">
              <select className="modern-select w-full p-3.5 rounded-xl cursor-pointer focus:outline-none font-semibold text-indigo-600 text-sm">
                <option>Стилизованный select</option>
                <option>Полный контроль дизайна</option>
                <option>Никакого JavaScript</option>
                <option>Кастомная стрелочка!</option>
              </select>

            </div>
          </DemoCard>

          <DemoCard
              title="09. Красивые заголовки — text-wrap: balance"
              icon={Type}
              problem="В заголовках часто появлялось одно 'висячее' слово на последней строке. Это выглядело некрасиво, и приходилось вручную вставлять неразрывные пробелы."
              solution="Одно свойство text-wrap: balance — и браузер сам выравнивает длину строк! Никакого ручного подбора переносов."
              code={".text-balance {\n  text-wrap: balance;\n}"}
          >
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-xs text-red-400 mb-1.5 font-bold uppercase tracking-wide">Без balance</p>
                <h3 className="text-base font-bold leading-tight text-gray-800">
                  Этот заголовок может закончиться одним коротким словом
                </h3>
              </div>
              <div className="p-4 bg-white border-2 border-indigo-200 rounded-lg">
                <p className="text-xs text-green-500 mb-1.5 font-bold uppercase tracking-wide">С balance</p>
                <h3 className="text-balance text-base font-bold leading-tight text-gray-800">
                  Этот заголовок будет аккуратно разбит на строки одинаковой длины
                </h3>
              </div>
            </div>
          </DemoCard>

          <DemoCard
              title="10. Умная задержка тултипов — interest-delay"
              icon={Sparkles}
              problem="Тултипы всплывали мгновенно при каждом случайном движении мыши. Это раздражало пользователей, но добавить задержку через CSS было нельзя."
              solution="Свойство interest-delay говорит браузеру: 'подожди, убедись что пользователь действительно задержался'. Подсказка появится только при осознанном наведении."
              code={".hover-box {\n  interest-delay: 2s;\n  transition: background-color 0.4s ease,\n              border-color 0.4s ease;\n  transition-delay: 2s;\n}\n\n.hover-box:hover {\n  background-color: #e0e7ff;\n  border-color: #818cf8;\n}"}
          >
            <div className="hover-box p-6 rounded-xl border-2 border-dashed border-gray-200 text-center bg-white cursor-default">
              <p className="font-bold text-gray-400 text-sm">Наведи курсор и подожди 2 секунды...</p>
              <div className="mt-3 flex justify-center">
                <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
              </div>
            </div>
          </DemoCard>


        </main>
      </div>
  );
}