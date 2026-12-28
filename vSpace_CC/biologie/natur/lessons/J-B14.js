/* J-B14 · Winterschlaf: Der Igel spart Energie / 冬眠：刺猬怎样节省能量 / Hibernation: the hedgehog saves energy */
Lab.lesson({
  id: 'J-B14',
  requires: [{ src: 'sims/winter3d.js', module: true }],
  sim: () => Sims.winter3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'vorrat', start: 700, stoer: false, woche: 0, reset: true, locked: ['start', 'stoer', 'woche'] },
      text: {
        de: 'Igel fressen Käfer, Larven und Regenwürmer. Im Winter gibt es davon fast nichts. Nach Süden fliegen können sie nicht, also **verschlafen** sie die kalte Zeit.\n\nIm November rollt sich der Igel in einem Laubhaufen zusammen. Bis März lebt er nur von seinem **Fett**.',
        zh: '刺猬吃甲虫、幼虫和蚯蚓。冬天几乎什么都找不到。它们又不能飞到南方去，于是就把寒冷的日子**睡过去**。\n\n十一月，刺猬在一堆落叶里蜷成一团。直到三月，它只靠自己的**脂肪**活着。',
        en: 'Hedgehogs eat beetles, larvae and earthworms. In winter there is almost nothing of these. They cannot fly south, so they **sleep through** the cold time.\n\nIn November the hedgehog curls up in a pile of leaves. Until March it lives only on its **fat**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'vorrat', start: 300, stoer: false, woche: 0, reset: true, locked: ['stoer'] },
      text: {
        de: 'Lass alle drei Igel **ungestört** schlafen: mit 300, 500 und 700 g. Wer erreicht **Woche 16**?',
        zh: '让三只刺猬（300、500、700 g）**不受打扰**地睡。谁能撑到**第 16 周**？',
        en: 'Let all three hedgehogs sleep **undisturbed**: with 300, 500 and 700 g. Which reach **week 16**?'
      },
      goal: s => s.seen.includes('m:500:0:16') && s.seen.includes('m:700:0:16') && s.seen.some(x => /^m:300:0:(6|7|8|9|1\d)$/.test(x)),
      done: {
        de: '500 g reichen, 300 g nicht: In unserem Modell ist der Vorrat nach 6 Wochen aufgebraucht. Tierschützer raten deshalb, sehr kleine Igel im Spätherbst von einer **Igelstation** ansehen zu lassen.',
        zh: '500 g 够用，300 g 不够：在我们的模型里，储备 6 周就用完了。所以动物保护人士建议，深秋遇到很小的刺猬，要送到**刺猬救助站**看看。',
        en: '500 g are enough, 300 g are not: in our model the reserves are used up after 6 weeks. That is why animal protectors advise having very small hedgehogs looked at by a **hedgehog rescue centre** in late autumn.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'puls', zustand: 'wach', hide: true, locked: ['zustand'] },
      text: {
        de: 'Bei einem wachen Igel schlägt das Herz etwa **180-mal** pro Minute. Wie oft wohl im Winterschlaf?',
        zh: '醒着的刺猬心跳每分钟约 **180 次**。冬眠时大概多少次？',
        en: 'In a hedgehog that is awake the heart beats about **180 times** a minute. How often probably in hibernation?'
      },
      options: [
        { de: 'etwa 150-mal', zh: '约 150 次', en: 'about 150 times' },
        { de: 'etwa 80-mal', zh: '约 80 次', en: 'about 80 times' },
        { de: 'etwa 10-mal', zh: '约 10 次', en: 'about 10 times' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'puls', zustand: 'wach', reset: true },
      text: {
        de: 'Vergleiche Herz, Atmung und Temperatur des Igels, **wach und im Winterschlaf**.',
        zh: '比较刺猬**醒着和冬眠时**的心跳、呼吸和体温。',
        en: 'Compare heart, breathing and temperature of the hedgehog, **awake and hibernating**.'
      },
      goal: s => s.seen.includes('p:wach') && s.seen.includes('p:schlaf'),
      done: {
        de: 'Nur **9 Herzschläge**, 3 Atemzüge und **5 °C** Körpertemperatur. Der Igel stellt seine Heizung fast ab. Das ist mehr als tiefer Schlaf: Wer nur schläft, bleibt warm.',
        zh: '只有 **9 次心跳**、3 次呼吸，体温 **5 °C**。刺猬几乎把“暖气”关掉了。这不只是睡得沉：普通睡觉时身体仍是暖的。',
        en: 'Only **9 heartbeats**, 3 breaths and a body temperature of **5 °C**. The hedgehog almost turns off its heating. This is more than deep sleep: whoever merely sleeps stays warm.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vorrat', start: 500, stoer: true, woche: 0, hide: true, locked: ['start', 'stoer', 'woche'] },
      text: {
        de: 'Jemand räumt im Winter immer wieder im Laubhaufen herum. Der Igel mit 500 g wacht **jede Woche** auf. Was bedeutet das für ihn?',
        zh: '冬天里，有人老是翻动那堆落叶。500 g 的刺猬**每周**都被弄醒。这对它意味着什么？',
        en: 'In winter somebody keeps rummaging in the pile of leaves. The hedgehog with 500 g wakes up **every week**. What does this mean for it?'
      },
      options: [
        { de: 'Er verbraucht sein Fett viel schneller.', zh: '它的脂肪消耗快得多。', en: 'It uses up its fat much faster.' },
        { de: 'Er spart Fett, weil er sich bewegt.', zh: '它因为活动而节省脂肪。', en: 'It saves fat because it moves.' },
        { de: 'Nichts, er schläft ja wieder ein.', zh: '没什么影响，反正它又睡着了。', en: 'Nothing, it falls asleep again after all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'vorrat', start: 500, stoer: true, woche: 0, reset: true },
      text: {
        de: 'Wie viele Wochen übersteht der **gestörte** Igel mit **500 g**? Prüfe auch den mit **700 g** bis Woche 16.',
        zh: '**受打扰**的 **500 g** 刺猬能撑几周？再看看 **700 g** 的能否到第 16 周。',
        en: 'How many weeks does the **disturbed** hedgehog with **500 g** get through? Also check the one with **700 g** up to week 16.'
      },
      goal: s => s.seen.includes('m:500:1:14') && s.seen.includes('m:700:1:16'),
      done: {
        de: 'In Woche **14** ist sein Vorrat leer, kurz vor dem Frühling. Um von 5 auf 35 °C aufzuheizen, verbrennt er jedes Mal so viel Fett wie sonst in vielen Schlaftagen. Laubhaufen also bis April liegen lassen!',
        zh: '到第 **14** 周，储备就空了，而春天已经不远。每次从 5 °C 升到 35 °C，它烧掉的脂肪相当于平时睡好多天的量。所以落叶堆要留到四月！',
        en: 'In week **14** its reserves are empty, shortly before spring. To heat up from 5 to 35 °C it burns as much fat each time as otherwise in many days of sleep. So leave piles of leaves until April!'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'puls', zustand: 'schlaf', locked: ['zustand'] },
      text: {
        de: 'Tiere überstehen den Winter auf verschiedene Weise:\n\n**Winterschlaf**: Igel, Fledermaus, Siebenschläfer. Die Temperatur sinkt stark.\n\n**Winterruhe**: Dachs, Eichhörnchen, Braunbär. Sie dösen, bleiben warm und wachen oft auf.\n\n**Winterstarre**: Frosch und Eidechse. Sie werden so kalt wie ihre Umgebung und können nicht von selbst aufwachen.',
        zh: '动物过冬各有办法：\n\n**冬眠**：刺猬、蝙蝠、睡鼠。体温大幅下降。\n\n**冬休**：獾、松鼠、棕熊。它们打盹，身体保持温暖，常常醒来。\n\n**冬僵**：青蛙和蜥蜴。身体和周围一样冷，自己醒不过来。',
        en: 'Animals get through the winter in different ways:\n\n**Hibernation**: hedgehog, bat, dormouse. The temperature falls strongly.\n\n**Winter rest**: badger, squirrel, brown bear. They doze, stay warm and often wake up.\n\n**Winter torpor**: frog and lizard. They become as cold as their surroundings and cannot wake up by themselves.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was spart dem Igel im Winterschlaf am meisten Energie?', zh: '冬眠时，什么最能帮刺猬省能量？', en: 'What saves the hedgehog most energy in hibernation?' },
          options: [
            { de: 'dass er die Augen schließt', zh: '闭上眼睛', en: 'that it closes its eyes' },
            { de: 'dass er seinen Körper kaum noch heizt', zh: '几乎不再给身体供暖', en: 'that it hardly heats its body any more' },
            { de: 'dass er auf dem Bauch liegt', zh: '趴着睡', en: 'that it lies on its belly' }
          ],
          answer: 1,
          explain: { de: '35 °C zu halten ist im Winter sehr teuer.', zh: '冬天要保持 35 °C，代价很高。', en: 'Keeping 35 °C is very expensive in winter.' }
        },
        {
          q: {
            de: 'Warum hält eine Eidechse Winterstarre und keinen Winterschlaf?',
            zh: '蜥蜴为什么是冬僵，而不是冬眠？',
            en: 'Why does a lizard go into winter torpor and not hibernation?'
          },
          options: [
            { de: 'Sie ist zu klein.', zh: '它太小了。', en: 'It is too small.' },
            { de: 'Sie frisst auch im Winter.', zh: '它冬天也吃东西。', en: 'It eats in winter too.' },
            { de: 'Sie kann ihren Körper nicht selbst heizen.', zh: '它不能自己给身体供暖。', en: 'It cannot heat its body itself.' }
          ],
          answer: 2,
          explain: { de: 'Kriechtiere sind so warm wie ihre Umgebung.', zh: '爬行动物的体温随环境变化。', en: 'Reptiles are as warm as their surroundings.' }
        },
        {
          q: {
            de: 'Du findest im Januar beim Aufräumen einen zusammengerollten, kühlen Igel im Laub. Was ist richtig?',
            zh: '一月打扫时，你在落叶里发现一只蜷成团、凉凉的刺猬。该怎么做？',
            en: 'In January while tidying up you find a curled-up, cool hedgehog in the leaves. What is right?'
          },
          options: [
            { de: 'sofort wieder zudecken und in Ruhe lassen', zh: '马上重新盖好，不要打扰', en: 'cover it up again at once and leave it in peace' },
            { de: 'ins warme Zimmer bringen und füttern', zh: '带进暖和的房间喂它', en: 'take it into a warm room and feed it' },
            { de: 'wecken, damit er sich bewegt', zh: '弄醒它，让它活动', en: 'wake it so that it moves' }
          ],
          answer: 0,
          explain: { de: 'Kühl und eingerollt ist im Winterschlaf normal.', zh: '冬眠时身体凉、蜷成团是正常的。', en: 'Cool and curled up is normal in hibernation.' }
        }
      ]
    }
  ]
});
