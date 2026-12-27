/* Y-C03 · Impfen / 接种疫苗 / Vaccination */
Lab.lesson({
  id: 'Y-C03',
  requires: [{ src: 'sims/impfung3d.js', module: true }],
  sim: () => Sims.impfung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { impf: false, erreger: 'gleich', t: 64, reset: true, locked: ['impf', 'erreger', 't'] },
      text: {
        de: 'Du siehst ein Stück Körpergewebe, stark vergrößert. Am Tag 60 sind **Viren** eingedrungen (rot, mit Stacheln). Sie vermehren sich in den Körperzellen.\n\nDein [[immunsystem]] kann passende Gegenmittel bauen, die [[antikoerper]]. Beim ersten Mal muss es aber erst herausfinden, welche passen. Das dauert etwa eine Woche.',
        zh: '你看到的是放大了很多倍的一块身体组织。第 60 天，**病毒**（红色，有刺）侵入了。它们在身体细胞里繁殖。\n\n你的[[immunsystem]]能制造相匹配的武器，叫[[antikoerper]]。但第一次遇到时，它要先找出哪种匹配，这大约需要一周。',
        en: 'You see a piece of body tissue, strongly enlarged. On day 60 **viruses** have entered (red, with spikes). They multiply in the body cells.\n\nYour [[immunsystem]] can build matching weapons, the [[antikoerper|antibodies]]. But the first time it has to find out which ones match. This takes about a week.'
      }
    },
    {
      type: 'task',
      sim: { impf: false, erreger: 'gleich', t: 0, reset: true, locked: ['impf', 'erreger'] },
      text: {
        de: 'Schiebe den Tag langsam bis 90. Die Person ist nicht geimpft und steckt sich am Tag 60 an. Wann wird sie krank, wann kommen die Antikörper?',
        zh: '把日期慢慢推到第 90 天。这个人没有接种疫苗，第 60 天感染。他什么时候患病？抗体什么时候出现？',
        en: 'Move the day slowly to 90. The person is not vaccinated and gets infected on day 60. When do they fall ill, when do the antibodies come?'
      },
      goal: s => s.seen.includes('e:0:gleich'),
      done: {
        de: 'Die Viren haben rund eine Woche Vorsprung, und in dieser Zeit wird die Person krank. Danach steigen die Antikörper, und die Viren verschwinden. Übrig bleiben [[gedaechtniszelle]]n (grün).',
        zh: '病毒领先了大约一周，这段时间里人患病了。之后抗体增多，病毒消失。留下来的是[[gedaechtniszelle]]（绿色）。',
        en: 'The viruses have a head start of about a week, and in this time the person falls ill. Then the antibodies rise, and the viruses disappear. What remains are [[gedaechtniszelle]]s (green).'
      }
    },
    {
      type: 'predict',
      sim: { impf: true, erreger: 'gleich', t: 0, hide: true, reset: true, locked: ['impf', 'erreger', 't'] },
      text: {
        de: 'Jetzt wird jemand am Tag 0 geimpft. Der Impfstoff enthält nur ungefährliche Teile des Virus. Was passiert bei der echten Ansteckung am Tag 60?',
        zh: '现在有人在第 0 天接种了疫苗。疫苗里只有病毒的无害部分。第 60 天真正感染时会怎样？',
        en: 'Now someone is vaccinated on day 0. The vaccine contains only harmless parts of the virus. What happens at the real infection on day 60?'
      },
      options: [
        { de: 'Es läuft genauso ab wie ohne Impfung.', zh: '和没接种时一样。', en: 'It runs just as without vaccination.' },
        {
          de: 'Der Körper reagiert schneller und stärker als beim ersten Mal.',
          zh: '身体的反应比第一次更快、更强。',
          en: 'The body reacts faster and more strongly than the first time.'
        },
        { de: 'Das Virus kann gar nicht in den Körper eindringen.', zh: '病毒根本无法进入身体。', en: 'The virus cannot get into the body at all.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { impf: true, erreger: 'gleich', t: 0, reset: true, locked: ['impf', 'erreger'] },
      text: {
        de: 'Gehe den ganzen Verlauf bis Tag 90 durch. Vergleiche die Höhe der blauen und roten Kurve mit dem ersten Versuch.',
        zh: '看完到第 90 天的全过程。把蓝线和红线的高度与第一次实验比较。',
        en: 'Go through the whole course up to day 90. Compare the height of the blue and red curves with the first experiment.'
      },
      goal: s => s.seen.includes('e:1:gleich'),
      done: {
        de: 'Schon zwei Tage nach der Ansteckung steigen die Antikörper, und zwar auf das Zehnfache. Die Viren bleiben unter der Krankheitsgrenze. Die Person merkt kaum etwas.',
        zh: '感染后仅两天，抗体就开始上升，而且达到 10 倍。病毒一直低于患病的界线。这个人几乎没有感觉。',
        en: 'Just two days after the infection the antibodies rise, and to ten times the level. The viruses stay below the illness limit. The person hardly notices anything.'
      }
    },
    {
      type: 'predict',
      sim: { impf: true, erreger: 'anders', t: 0, hide: true, reset: true, locked: ['impf', 'erreger', 't'] },
      text: {
        de: 'Dieselbe geimpfte Person trifft am Tag 60 auf ein ganz **anderes** Virus. Was ist zu erwarten?',
        zh: '同一个接种过疫苗的人，第 60 天遇到完全**不同**的病毒。会怎样？',
        en: 'The same vaccinated person meets a quite **different** virus on day 60. What can be expected?'
      },
      options: [
        { de: 'Sie wird krank wie ohne Impfung.', zh: '和没接种一样会患病。', en: 'They fall ill as without vaccination.' },
        {
          de: 'Sie bleibt gesund, denn eine Impfung schützt vor allen Viren.',
          zh: '保持健康，因为疫苗能防所有病毒。',
          en: 'They stay healthy, because a vaccination protects against all viruses.'
        },
        { de: 'Sie wird viel schwerer krank als ohne Impfung.', zh: '病得比没接种时严重得多。', en: 'They fall much more seriously ill than without vaccination.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { impf: true, erreger: 'anders', t: 0, reset: true, locked: ['impf'] },
      text: { de: 'Prüfe es: Lass das andere Virus kommen und gehe bis Tag 90.', zh: '检验一下：让另一种病毒入侵，一直看到第 90 天。', en: 'Check it: let the other virus come and go to day 90.' },
      goal: s => s.seen.includes('e:1:anders'),
      done: {
        de: 'Die vorhandenen Gedächtniszellen passen nicht. Der Körper beginnt von vorn. Deshalb gibt es gegen verschiedene Krankheiten verschiedene Impfungen.',
        zh: '已有的记忆细胞不匹配，身体要从头开始。所以不同的疾病要用不同的疫苗。',
        en: 'The memory cells that are there do not match. The body starts from scratch. That is why there are different vaccinations against different diseases.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum bekommt man Windpocken fast immer nur einmal?', zh: '水痘为什么几乎总是一生只得一次？', en: 'Why do you almost always get chickenpox only once?' },
          options: [
            { de: 'Weil das Virus danach ausgestorben ist.', zh: '因为病毒之后就灭绝了。', en: 'Because the virus has died out afterwards.' },
            {
              de: 'Weil Gedächtniszellen das Virus beim nächsten Mal sofort erkennen.',
              zh: '因为下一次记忆细胞会马上认出这种病毒。',
              en: 'Because memory cells recognise the virus at once the next time.'
            },
            { de: 'Weil nur Kinder Viren aufnehmen können.', zh: '因为只有儿童会感染病毒。', en: 'Because only children can take in viruses.' }
          ],
          answer: 1,
          explain: {
            de: 'Eine überstandene Krankheit wirkt ähnlich wie eine Impfung, nur mit dem vollen Risiko der Krankheit.',
            zh: '得过病的效果与接种疫苗相似，只是要承担患病的全部风险。',
            en: 'Having had the disease works like a vaccination, only with the full risk of the disease.'
          }
        },
        {
          q: { de: 'Was enthält ein Impfstoff?', zh: '疫苗里含有什么？', en: 'What does a vaccine contain?' },
          options: [
            { de: 'ein Medikament, das Viren sofort abtötet', zh: '能马上杀死病毒的药', en: 'a medicine that kills viruses at once' },
            { de: 'eine große Menge gefährlicher Erreger', zh: '大量危险的病原体', en: 'a large amount of dangerous germs' },
            {
              de: 'abgeschwächte Erreger, Teile davon oder den Bauplan für ein solches Teil',
              zh: '减弱的病原体、它的一部分，或制造这一部分的蓝图',
              en: 'weakened germs, parts of them or the blueprint for such a part'
            }
          ],
          answer: 2,
          explain: {
            de: 'Das Immunsystem lernt daran, ohne dass die Krankheit ausbricht.',
            zh: '免疫系统借此学习，却不会发病。',
            en: 'The immune system learns from it without the disease breaking out.'
          }
        },
        {
          q: { de: 'Warum muss die Grippeimpfung jedes Jahr erneuert werden?', zh: '流感疫苗为什么每年都要重新接种？', en: 'Why does the flu vaccination have to be renewed every year?' },
          options: [
            {
              de: 'Grippeviren verändern ihre Oberfläche schnell, und der Schutz lässt nach.',
              zh: '流感病毒的表面变化很快，保护力也会下降。',
              en: 'Flu viruses change their surface quickly, and the protection wears off.'
            },
            { de: 'Der Impfstoff wird im Sommer durch Wärme zerstört.', zh: '疫苗在夏天会被热破坏。', en: 'The vaccine is destroyed by heat in summer.' },
            { de: 'Das Immunsystem vergisst jeden Winter alles.', zh: '免疫系统每个冬天都会忘记一切。', en: 'The immune system forgets everything each winter.' }
          ],
          answer: 0,
          explain: {
            de: 'Die alten Gedächtniszellen erkennen die neue Variante nur noch schlecht.',
            zh: '旧的记忆细胞已经不太认得新的变种。',
            en: 'The old memory cells recognise the new variant only badly.'
          }
        }
      ]
    }
  ]
});
