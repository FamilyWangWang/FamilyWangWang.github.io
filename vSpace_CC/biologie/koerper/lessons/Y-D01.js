/* Y-D01 · Aktionspotenzial / 动作电位 / Action potential */
Lab.lesson({
  id: 'Y-D01',
  requires: [{ src: 'sims/aktion3d.js', module: true }],
  sim: () => Sims.aktion3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { reiz: 0, na: 100, zeit: 0, reset: true, locked: ['reiz', 'na', 'zeit'] },
      text: {
        de: 'Ein Stück Membran einer Nervenfaser. Außen ist viel Natrium (Na⁺), innen viel Kalium (K⁺). In Ruhe ist die Innenseite gegenüber der Außenseite negativ, hier **−70 mV**. Das ist das [[ruhepotenzial]].\n\nIn der Membran sitzen Kanäle für Natrium (rot) und Kalium (violett). Sie öffnen sich je nach Spannung. Gerechnet wird mit dem berühmten Modell von Hodgkin und Huxley für die Riesenfaser des Tintenfischs bei 6 °C.',
        zh: '这是神经纤维的一小片膜。外面钠（Na⁺）多，里面钾（K⁺）多。静息时，内侧相对外侧为负，这里是 **−70 mV**。这叫[[ruhepotenzial]]。\n\n膜上有钠通道（红色）和钾通道（紫色），它们随电压打开。计算用的是霍奇金和赫胥黎的著名模型，对象是 6 °C 时枪乌贼的巨大神经纤维。',
        en: 'A piece of the membrane of a nerve fibre. Outside there is a lot of sodium (Na⁺), inside a lot of potassium (K⁺). At rest the inside is negative compared with the outside, here **−70 mV**. This is the [[ruhepotenzial]].\n\nIn the membrane there are channels for sodium (red) and potassium (violet). They open depending on the voltage. The calculation uses the famous model by Hodgkin and Huxley for the giant fibre of the squid at 6 °C.'
      }
    },
    {
      type: 'task',
      sim: { reiz: 0, na: 100, zeit: 0, reset: true, locked: ['na', 'zeit'] },
      text: {
        de: 'Ein kurzer Reiz macht die Innenseite plötzlich etwas weniger negativ. Finde die kleinste ganzzahlige Reizstärke, die ein Aktionspotenzial auslöst, und zeige, dass 1 mV weniger nicht genügt.',
        zh: '短暂的刺激使内侧突然变得没那么负。找出能引发动作电位的最小整数刺激强度，并证明少 1 mV 就不够。',
        en: 'A short stimulus suddenly makes the inside a little less negative. Find the smallest whole-number stimulus that triggers an action potential, and show that 1 mV less is not enough.'
      },
      goal: s => s.seen.includes('r:6:100') && s.seen.includes('r:7:100'),
      done: {
        de: '6 mV verpuffen, 7 mV lösen den vollen Ausschlag aus. Dazwischen liegt die [[schwelle]]. Bei vielen Nervenzellen von Säugetieren liegt sie etwas höher, oft um −55 mV.',
        zh: '6 mV 没有效果，7 mV 就引发完整的电位变化。两者之间就是[[schwelle]]。许多哺乳动物神经细胞的阈值稍高，常在 −55 mV 左右。',
        en: '6 mV fizzle out, 7 mV trigger the full swing. Between them lies the [[schwelle]]. In many nerve cells of mammals it is somewhat higher, often around −55 mV.'
      }
    },
    {
      type: 'predict',
      sim: { reiz: 15, na: 100, zeit: 0, hide: true, reset: true, locked: ['reiz', 'na', 'zeit'] },
      text: {
        de: 'Ein Reiz von 15 mV lässt die Spannung bis etwa +35 mV ansteigen. Nun wird der Reiz auf 30 mV verdoppelt. Wie hoch steigt sie jetzt?',
        zh: '15 mV 的刺激使电压升到约 +35 mV。现在把刺激加倍到 30 mV，电压会升到多高？',
        en: 'A stimulus of 15 mV makes the voltage rise to about +35 mV. Now the stimulus is doubled to 30 mV. How high does it rise now?'
      },
      options: [
        { de: 'auf etwa +70 mV', zh: '约 +70 mV', en: 'to about +70 mV' },
        { de: 'auf etwa +50 mV', zh: '约 +50 mV', en: 'to about +50 mV' },
        { de: 'fast genauso hoch wie vorher', zh: '几乎和之前一样高', en: 'almost as high as before' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { reiz: 15, na: 100, zeit: 0, reset: true, locked: ['na'] },
      text: {
        de: 'Prüfe es mit 30 mV. Verschiebe dann die Zeit: Finde einen Moment, in dem alle drei Natriumkanäle offen sind, und einen, in dem nur noch die Kaliumkanäle offen sind.',
        zh: '用 30 mV 检验。然后移动时间：找一个三个钠通道全开的时刻，再找一个只有钾通道开着的时刻。',
        en: 'Check it with 30 mV. Then move the time: find a moment when all three sodium channels are open, and one when only the potassium channels are still open.'
      },
      goal: s => s.seen.includes('r:30:100') && s.seen.includes('na-offen') && s.seen.includes('k-offen'),
      done: {
        de: 'Alles oder nichts: Die Spitze liegt immer bei rund +35 mV. Erst strömt Na⁺ ein und macht das Innere positiv. Dann schließen sich diese Kanäle, K⁺ strömt aus, und die Spannung fällt sogar kurz unter den Ruhewert.',
        zh: '要么全有，要么全无：峰值总在 +35 mV 左右。先是 Na⁺ 流入，使内侧变正。然后钠通道关闭，K⁺ 流出，电压甚至短暂低于静息值。',
        en: 'All or nothing: the peak is always around +35 mV. First Na⁺ flows in and makes the inside positive. Then these channels close, K⁺ flows out, and the voltage even falls briefly below the resting value.'
      }
    },
    {
      type: 'predict',
      sim: { reiz: 15, na: 100, zeit: 0, hide: true, reset: true, locked: ['reiz', 'na', 'zeit'] },
      text: {
        de: 'Forscher ersetzten im Bad um die Faser die **Hälfte des Natriums** durch einen Stoff, der nicht durch die Kanäle passt. Der Reiz bleibt bei 15 mV. Was ändert sich?',
        zh: '研究者把纤维周围溶液中**一半的钠**换成一种不能通过通道的物质。刺激仍是 15 mV。会有什么变化？',
        en: 'In the bath around the fibre researchers replaced **half of the sodium** by a substance that does not fit through the channels. The stimulus stays at 15 mV. What changes?'
      },
      options: [
        { de: 'Die Spitze wird niedriger.', zh: '峰值变低。', en: 'The peak gets lower.' },
        { de: 'Die Spitze wird höher.', zh: '峰值变高。', en: 'The peak gets higher.' },
        { de: 'Nichts, denn der Reiz ist gleich.', zh: '没有变化，因为刺激相同。', en: 'Nothing, because the stimulus is the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { reiz: 15, na: 100, zeit: 0, reset: true, locked: ['reiz', 'zeit'] },
      text: { de: 'Vergleiche 100 %, 50 % und 20 % Natrium außen.', zh: '比较膜外钠为 100 %、50 % 和 20 % 的情况。', en: 'Compare 100 %, 50 % and 20 % sodium outside.' },
      goal: s => [100, 50, 20].every(x => s.seen.includes('r:15:' + x)),
      done: {
        de: 'Die Spitze sinkt von +35 auf +19 und schließlich auf −4 mV. So wurde um 1949 bewiesen, dass einströmendes Natrium die Ursache ist. Die Höhe hängt also vom Natrium ab und nicht vom Reiz.',
        zh: '峰值从 +35 降到 +19，最后到 −4 mV。1949 年前后，人们就这样证明了原因是钠的流入。所以高度取决于钠，而不是刺激。',
        en: 'The peak falls from +35 to +19 and finally to −4 mV. This is how it was proved around 1949 that inflowing sodium is the cause. So the height depends on the sodium and not on the stimulus.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie meldet ein Nerv, dass eine Berührung stärker ist?', zh: '神经怎样报告触碰变强了？', en: 'How does a nerve report that a touch is stronger?' },
          options: [
            { de: 'durch höhere Aktionspotenziale', zh: '用更高的动作电位', en: 'by higher action potentials' },
            { de: 'durch mehr Aktionspotenziale pro Sekunde', zh: '用每秒更多的动作电位', en: 'by more action potentials per second' },
            { de: 'durch schnellere Aktionspotenziale', zh: '用传得更快的动作电位', en: 'by faster action potentials' }
          ],
          answer: 1,
          explain: {
            de: 'Jedes einzelne sieht gleich aus. Die Information steckt in der Häufigkeit und in der Zahl der beteiligten Fasern.',
            zh: '每一个都一样。信息在于频率和参与的纤维数目。',
            en: 'Each single one looks the same. The information lies in the frequency and in the number of fibres involved.'
          }
        },
        {
          q: { de: 'Was beendet den steilen Anstieg der Spannung?', zh: '什么使电压停止急剧上升？', en: 'What ends the steep rise of the voltage?' },
          options: [
            { de: 'Das Natrium außen ist aufgebraucht.', zh: '膜外的钠用完了。', en: 'The sodium outside is used up.' },
            { de: 'Die Pumpe schaltet sich ein.', zh: '钠钾泵启动了。', en: 'The pump switches on.' },
            {
              de: 'Die Natriumkanäle schließen sich von selbst, und Kaliumkanäle öffnen sich.',
              zh: '钠通道自动关闭，钾通道打开。',
              en: 'The sodium channels close by themselves, and potassium channels open.'
            }
          ],
          answer: 2,
          explain: { de: 'Pro Impuls wandert nur ein winziger Bruchteil der Ionen.', zh: '每次冲动只有极小一部分离子移动。', en: 'Only a tiny fraction of the ions moves in each impulse.' }
        },
        {
          q: {
            de: 'Das Gift des Kugelfischs verstopft Natriumkanäle. Was ist die Folge?',
            zh: '河豚的毒素会堵住钠通道。后果是什么？',
            en: 'The poison of the puffer fish blocks sodium channels. What is the result?'
          },
          options: [
            {
              de: 'Nerven leiten keine Signale mehr, die Muskeln werden gelähmt.',
              zh: '神经不再传导信号，肌肉瘫痪。',
              en: 'Nerves no longer conduct signals, the muscles are paralysed.'
            },
            { de: 'Nerven feuern ununterbrochen, es kommt zu Krämpfen.', zh: '神经不停放电，发生痉挛。', en: 'Nerves fire without a break, cramps follow.' },
            { de: 'Nur das Ruhepotenzial wird positiv.', zh: '只有静息电位变成正的。', en: 'Only the resting potential becomes positive.' }
          ],
          answer: 0,
          explain: {
            de: 'Ohne Natriumeinstrom gibt es kein Aktionspotenzial. Gefährlich wird die Lähmung der Atemmuskeln.',
            zh: '没有钠流入，就没有动作电位。危险在于呼吸肌瘫痪。',
            en: 'Without sodium inflow there is no action potential. The danger is the paralysis of the breathing muscles.'
          }
        }
      ]
    }
  ]
});
