/* K-C05 · Wissen: Röntgenbilder – warum Knochen hell erscheinen / X 光片 / X-ray images */
Lab.deep({
  id: 'K-C05',
  lead: {
    de: 'Röntgenstrahlung geht durch den Körper, wird dabei aber teilweise **absorbiert** – von Knochen viel stärker als von Weichgewebe. Hinter dem Knochen kommt deshalb weniger an. Auf dem klassischen Röntgenbild (Film oder Detektor wird dort dunkel, wo Strahlung ankommt) bleibt diese Stelle hell: Der Knochen erscheint als heller Schatten. Wie stark die Strahlung abnimmt, beschreibt die [[halbwertsdicke]].',
    zh: 'X 射线能穿过人体，但途中会被部分**吸收**——骨头吸收得比软组织强得多。所以在骨头后面到达的辐射更少。在经典的 X 光片上（有辐射到达的地方胶片或探测器变暗），这个位置保持明亮：骨头就显示为一块亮的影子。辐射减弱得有多快，由[[halbwertsdicke]]描述。',
    en: 'X-rays pass through the body but are partly **absorbed** on the way – bone much more strongly than soft tissue. So less arrives behind the bone. On the classic X-ray image (film or detector darkens where radiation arrives) that spot stays bright: the bone shows up as a bright shadow. How fast the radiation weakens is described by the [[halbwertsdicke]].'
  },
  seen: {
    de: `Im Modell steht hinter dem Körper ein Detektor. Oben im Bild liest du ab, wie viel Prozent der Strahlung durch das Gewebe und wie viel durch den Knochen kommen. Dazu der **Kontrast**: das Verhältnis der beiden Anteile. In diesem Modell beträgt die Halbwertsdicke für Gewebe 3 cm, für Knochen 1 cm.

Zuerst standen 8 cm Gewebe im Weg. Dann hast du die Dicke des Knochens b verändert, der im Gewebe steckt. Das Gewebe daneben lässt immer 15,7 % durch. So könnte deine Tabelle aussehen:

<table><tr><th>Knochen b</th><th>durch Gewebe</th><th>durch Knochen</th><th>Kontrast</th></tr><tr><td>1 cm</td><td>15,7 %</td><td>9,9 %</td><td>1,59 : 1</td></tr><tr><td>1,5 cm</td><td>15,7 %</td><td>7,9 %</td><td>2,00 : 1</td></tr></table>

**Vorhersage:** Wird das Gewebe um den Knochen dicker, nimmt zwar überall die Strahlung ab – der Kontrast bleibt aber gleich. Bei 2 cm Knochen ist er in 8 cm und in 12 cm Gewebe jeweils 2,52 : 1.

**Aufgabe 1:** Ein Knochenstück gilt als gut sichtbar bei mindestens 2 : 1. Das schafft erst 1,5 cm Knochen; bei 1 cm sind es nur 1,59 : 1.

**Aufgabe 2:** Bei 9 cm Gewebe kommen 12,5 % durch, bei 10 cm nur 9,9 %. Mit der Forderung „mindestens 10 %“ sind also 9 cm die größte erlaubte Dicke.`,
    zh: `模型里人体后面有一个探测器。图像上方会显示穿过软组织的辐射百分比和穿过骨头的百分比。再加上**对比度**：两个比例之比。在这个模型中，软组织的半值层为 3 cm，骨头为 1 cm。

一开始路径上有 8 cm 软组织。然后你改变了嵌在软组织里的骨头厚度 b。旁边的软组织始终让 15.7 % 的辐射通过。你的表格大概是这样的：

<table><tr><th>骨头 b</th><th>穿过软组织</th><th>穿过骨头</th><th>对比度</th></tr><tr><td>1 cm</td><td>15.7 %</td><td>9.9 %</td><td>1.59 : 1</td></tr><tr><td>1.5 cm</td><td>15.7 %</td><td>7.9 %</td><td>2.00 : 1</td></tr></table>

**预测：** 骨头周围的软组织变厚时，各处的辐射都会减少——但对比度不变。骨头厚 2 cm 时，无论软组织是 8 cm 还是 12 cm，对比度都是 2.52 : 1。

**任务 1：** 骨片对比度至少为 2 : 1 时才算清晰可见。要 1.5 cm 厚的骨头才做得到；1 cm 时只有 1.59 : 1。

**任务 2：** 9 cm 软组织时有 12.5 % 通过，10 cm 时只有 9.9 %。要求“至少 10 %”，所以最大允许厚度是 9 cm。`,
    en: `In the model there is a detector behind the body. At the top of the picture you read what percentage of the radiation gets through the tissue and through the bone. Then the **contrast**: the ratio of the two shares. In this model the half-value thickness is 3 cm for tissue and 1 cm for bone.

First there were 8 cm of tissue in the way. Then you changed the thickness b of the bone embedded in it. The tissue beside it always lets 15.7 % through. Your table could look like this:

<table><tr><th>bone b</th><th>through tissue</th><th>through bone</th><th>contrast</th></tr><tr><td>1 cm</td><td>15.7 %</td><td>9.9 %</td><td>1.59 : 1</td></tr><tr><td>1.5 cm</td><td>15.7 %</td><td>7.9 %</td><td>2.00 : 1</td></tr></table>

**Prediction:** if the tissue around the bone gets thicker, the radiation drops everywhere – but the contrast stays the same. With 2 cm of bone it is 2.52 : 1 in 8 cm of tissue and in 12 cm of tissue.

**Task 1:** a bone fragment counts as clearly visible at 2 : 1 or more. Only 1.5 cm of bone manages that; at 1 cm it is just 1.59 : 1.

**Task 2:** with 9 cm of tissue 12.5 % get through, with 10 cm only 9.9 %. With the requirement "at least 10 %", 9 cm is the greatest allowed thickness.`
  },
  why: {
    de: `Röntgenstrahlung ist wie Licht eine elektromagnetische Strahlung, aber sehr energiereich. Sie entsteht nicht durch radioaktiven Zerfall, sondern in einer **Röntgenröhre**: Dort werden Elektronen mit hoher Spannung auf ein Metall geschossen und abgebremst. Sie dringt tief in Stoffe ein. Auf dem Weg gibt sie an die Atome Energie ab und geht dabei verloren: Sie wird **absorbiert**. Je mehr Materie im Weg liegt, desto weniger kommt hinten an.

Die Abnahme folgt einem festen Muster: Nach jeder Schicht der Dicke einer Halbwertsdicke ist nur noch **die Hälfte** übrig. Nach der ersten Schicht 50 %, nach der zweiten 25 %, nach der dritten 12,5 %. Die Strahlung wird also nie ganz null, sie halbiert sich immer weiter.

Knochen enthalten viel Calcium. Seine Atome haben eine viel höhere Ordnungszahl (mehr Protonen und Elektronen) als die von Wasserstoff, Kohlenstoff und Sauerstoff, aus denen Weichgewebe hauptsächlich besteht; sie absorbieren Röntgenstrahlung viel stärker. Dazu ist Knochen dichter, auf dem gleichen Weg liegen also mehr Atome. Darum ist die Halbwertsdicke von Knochen (im Modell 1 cm) kleiner als die von Gewebe (3 cm): Knochen halbiert die Strahlung schon nach einem Drittel der Strecke.

Ein Röntgenbild ist ein **Schattenbild**. Beim klassischen Röntgenbild schwärzt die Strahlung den Film (oder den Detektor): Wo wenig Strahlung auftrifft, bleibt das Bild hell – das ist hinter dem Knochen. Wo viel ankommt, wird es dunkel, zum Beispiel neben dem Körper. Der Knochen leuchtet also nicht selbst und spiegelt auch nichts; er wirft nur einen stärkeren Schatten.

Warum bleibt der Kontrast bei dickerem Gewebe gleich? Steckt ein Knochen der Dicke b im Gewebe, ersetzt er ein Stück Gewebe gleicher Dicke. Der Strahl wird dadurch zusätzlich gedämpft, und zwar um immer denselben Faktor, egal wie dick das Gewebe sonst ist. Bei einem dickeren Körperteil kommt dagegen insgesamt weniger Strahlung am Detektor an. Das Bild wird schwächer, und man braucht mehr Strahlung, um es zu belichten. Das heißt: höhere Dosis.

Der Körper nimmt dabei einen Teil der Strahlung auf. Genau deshalb sollen Aufnahmen nicht öfter oder stärker sein als nötig: Absorbierte Strahlung kann Körperzellen schädigen. Die Dosis zu begrenzen ist darum ein Grundsatz des Strahlenschutzes.`,
    zh: `X 射线和光一样是电磁辐射，但能量很高。它不是由放射性衰变产生的，而是在**X 射线管**中产生：高电压把电子加速后射向金属并使其减速。它能深深穿入物质。它在途中把能量交给原子而损失掉：被**吸收**。路上的物质越多，后面到达的就越少。

减弱遵循固定的规律：每经过一层相当于一个半值层的厚度，就只剩下**一半**。第一层之后 50 %，第二层之后 25 %，第三层之后 12.5 %。所以辐射永远不会变成零，只是一次又一次地减半。

骨头含有大量钙。钙原子的原子序数（质子和电子数）比软组织的主要成分氢、碳、氧高得多，吸收 X 射线强得多。此外骨头密度更大，同样长的路径上原子更多。所以骨头的半值层（模型中为 1 cm）比软组织的（3 cm）小：骨头只走三分之一的路程就把辐射减半。

X 光片是一种**影子图像**。探测器上在经典的 X 光片上，辐射会使胶片（或探测器）变黑：到达的辐射少的地方，图像保持明亮——就在骨头后面。到达多的地方变暗，例如身体旁边。所以骨头自己并不发光，也不反射什么；它只是投下更浓的影子。

为什么软组织变厚时对比度不变？嵌在软组织里的、厚度为 b 的骨头，取代了同样厚度的一段软组织。射线因此额外被减弱，而且总是减弱同一个倍数，不管其余的软组织有多厚。身体部位越厚，到达探测器的辐射总共就越少。图像变弱，要曝光就需要更多的辐射，也就是更高的剂量。

身体会吸收其中一部分辐射。正因如此，拍片不应比必要的更频繁或更强：被吸收的辐射可能损伤身体细胞。所以限制剂量是辐射防护的基本原则。`,
    en: `X-rays are electromagnetic radiation like light, but with very high energy. They are not made by radioactive decay but in an **X-ray tube**: there electrons are shot at a metal under high voltage and slowed down. They penetrate deep into matter. On the way they give energy to atoms and are lost: they are **absorbed**. The more matter in the way, the less arrives at the back.

The decrease follows a fixed pattern: after each layer one half-value thickness thick, only **half** is left. After the first layer 50 %, after the second 25 %, after the third 12.5 %. The radiation never becomes exactly zero; it keeps halving.

Bones contain a lot of calcium. Its atoms have a much higher atomic number (more protons and electrons) than those of hydrogen, carbon and oxygen, which soft tissue mostly consists of; they absorb X-rays much more strongly. Bone is also denser, so there are more atoms along the same path. That is why the half-value thickness of bone (1 cm in the model) is smaller than that of tissue (3 cm): bone halves the radiation after only a third of the distance.

An X-ray image is a **shadow image**. On the classic X-ray image radiation darkens the film (or detector): where little radiation hits it, the image stays bright – that is behind the bone. Where a lot arrives, it turns dark, for example beside the body. So the bone does not glow itself and does not reflect anything; it just casts a stronger shadow.

Why does the contrast stay the same with thicker tissue? A bone of thickness b inside the tissue replaces a piece of tissue of the same thickness. This weakens the beam additionally, and always by the same factor, however thick the rest of the tissue is. With a thicker body part, less radiation arrives at the detector overall. The image gets weaker, and more radiation is needed to expose it. That means a higher dose.

The body takes up part of that radiation. Exactly for this reason exposures should not be more frequent or stronger than necessary: absorbed radiation can damage body cells. Limiting the dose is therefore a basic principle of radiation protection.`
  },
  formula: {
    intro: {
      de: 'Jede Halbwertsdicke halbiert die Strahlung. Hat die Schicht die Dicke d und die Halbwertsdicke d½, dann halbiert sie sich d / d½ Mal.',
      zh: '每经过一个半值层，辐射就减半。如果一层的厚度为 d，半值层为 d½，那么它减半 d / d½ 次。',
      en: 'Each half-value thickness halves the radiation. If the layer has thickness d and half-value thickness d½, it is halved d / d½ times.'
    },
    eq: 'I / I₀ = (1/2)^(d / d½)',
    read: {
      de: 'Der durchgelassene Anteil I durch I null ist ein halb hoch d durch Halbwertsdicke.',
      zh: '透过的比例 I 除以 I₀ 等于二分之一的 d 除以半值层次方。',
      en: 'the transmitted share I over I zero is one half to the power d over half-value thickness.'
    },
    symbols: [
      ['I / I₀', { de: 'durchgelassener Anteil (1 = 100 %)', zh: '透过的比例（1 = 100 %）', en: 'transmitted share (1 = 100 %)' }],
      ['d', { de: 'Dicke der Schicht in cm', zh: '层的厚度，单位 cm', en: 'thickness of the layer in cm' }],
      ['d½', { de: 'Halbwertsdicke in cm (Gewebe 3 cm, Knochen 1 cm im Modell)', zh: '半值层，单位 cm（模型中软组织 3 cm，骨头 1 cm）', en: 'half-value thickness in cm (tissue 3 cm, bone 1 cm in the model)' }]
    ],
    example: {
      de: `**Nur Gewebe, 8 cm:** 8 / 3 = 2,67 Halbierungen, also (1/2)^2,67 = 0,157 = **15,7 %**.

**Gewebe mit 1,5 cm Knochen:** Der Strahl durchläuft 6,5 cm Gewebe und 1,5 cm Knochen. Halbierungen: 6,5 / 3 + 1,5 / 1 = 2,17 + 1,5 = 3,67. Also (1/2)^3,67 = 0,079 = **7,9 %**.

**Kontrast:** 15,7 % : 7,9 % = **2,00 : 1** – genau wie im Experiment.

**Noch ein Beispiel (3 cm Knochen, 9 cm Gewebe):** daneben 9 / 3 = 3 Halbierungen, also 12,5 %. Durch den Knochen 6 / 3 + 3 / 1 = 5 Halbierungen, also (1/2)^5 = 1/32 = **3,1 %**. Kontrast: 12,5 % : 3,1 % = **4 : 1**.`,
      zh: `**只有软组织，8 cm：** 8 / 3 = 2.67 次减半，所以 (1/2)^2.67 = 0.157 = **15.7 %**。

**软组织中有 1.5 cm 骨头：** 射线穿过 6.5 cm 软组织和 1.5 cm 骨头。减半次数：6.5 / 3 + 1.5 / 1 = 2.17 + 1.5 = 3.67。所以 (1/2)^3.67 = 0.079 = **7.9 %**。

**对比度：** 15.7 % : 7.9 % = **2.00 : 1**——和实验中完全一致。

**再举一例（3 cm 骨头，9 cm 软组织）：** 旁边 9 / 3 = 3 次减半，即 12.5 %。穿过骨头路径：6 / 3 + 3 / 1 = 5 次减半，所以 (1/2)^5 = 1/32 = **3.1 %**。对比度：12.5 % : 3.1 % = **4 : 1**。`,
      en: `**Tissue only, 8 cm:** 8 / 3 = 2.67 halvings, so (1/2)^2.67 = 0.157 = **15.7 %**.

**Tissue with 1.5 cm of bone:** the beam passes 6.5 cm of tissue and 1.5 cm of bone. Halvings: 6.5 / 3 + 1.5 / 1 = 2.17 + 1.5 = 3.67. So (1/2)^3.67 = 0.079 = **7.9 %**.

**Contrast:** 15.7 % : 7.9 % = **2.00 : 1** – exactly as in the experiment.

**Another example (3 cm of bone, 9 cm of tissue):** beside it 9 / 3 = 3 halvings, so 12.5 %. Through the bone path 6 / 3 + 3 / 1 = 5 halvings, so (1/2)^5 = 1/32 = **3.1 %**. Contrast: 12.5 % : 3.1 % = **4 : 1**.`
    },
    deeper: {
      de: 'Wie groß ist der Kontrast allgemein? Gewebe: (1/2)^(T/3). Mit Knochen: (1/2)^((T − b)/3 + b). Das Verhältnis ist 2^(b − b/3) = 2^(2b/3). Die Gewebedicke T kürzt sich heraus – nur die Knochendicke zählt. Für b = 1,5 cm: 2^1 = 2; für b = 3 cm: 2^2 = 4.',
      zh: '对比度一般是多少？软组织：(1/2)^(T/3)。有骨头时：(1/2)^((T − b)/3 + b)。比值为 2^(b − b/3) = 2^(2b/3)。软组织厚度 T 约掉了——只有骨头厚度起作用。b = 1.5 cm 时：2^1 = 2；b = 3 cm 时：2^2 = 4。',
      en: 'What is the contrast in general? Tissue: (1/2)^(T/3). With bone: (1/2)^((T − b)/3 + b). The ratio is 2^(b − b/3) = 2^(2b/3). The tissue thickness T cancels out – only the bone thickness counts. For b = 1.5 cm: 2^1 = 2; for b = 3 cm: 2^2 = 4.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Knochen leuchten im Röntgenlicht selbst.“', zh: '“骨头在 X 射线下自己会发光。”', en: '"Bones glow themselves in X-ray light."' },
      fix: {
        de: 'Sie senden nichts aus. Knochen absorbieren nur mehr Strahlung als Gewebe, also kommt dahinter weniger am Detektor an. Das Bild ist ein Schattenbild: hell heißt „viel absorbiert“.',
        zh: '骨头不发出任何东西。它只是比软组织吸收更多的辐射，所以后面到达探测器的更少。图像是影子图像：亮表示“吸收得多”。',
        en: 'They emit nothing. Bones just absorb more radiation than tissue, so less reaches the detector behind them. The image is a shadow image: bright means "much absorbed".'
      }
    },
    {
      claim: { de: '„Nach zwei Halbwertsdicken ist die Strahlung ganz weg.“', zh: '“经过两个半值层，辐射就全没了。”', en: '"After two half-value thicknesses the radiation is gone completely."' },
      fix: {
        de: 'Nach einer Halbwertsdicke ist die **Hälfte** übrig, nach zwei Halbwertsdicken ein **Viertel**. Es wird immer wieder halbiert, nie ganz null. Im Modell: nach 6 cm Gewebe kommen noch 25 % an.',
        zh: '经过一个半值层剩下**一半**，经过两个半值层剩下**四分之一**。每次都再减半，永远不会变成零。模型中：经过 6 cm 软组织还有 25 % 到达。',
        en: 'After one half-value thickness **half** is left, after two a **quarter**. It is halved again and again, never exactly zero. In the model: after 6 cm of tissue 25 % still arrive.'
      }
    },
    {
      claim: { de: '„Bei dickerem Gewebe wird der Knochen im Bild schlechter erkennbar.“', zh: '“软组织越厚，骨头在图像里越难分辨。”', en: '"With thicker tissue the bone is harder to recognise in the image."' },
      fix: {
        de: 'Im Modell bleibt der Kontrast gleich (bei 2 cm Knochen immer 2,52 : 1). Was wirklich schwieriger wird: Es kommt insgesamt weniger Strahlung an. Dann braucht man mehr Strahlung, also eine höhere Dosis, um dasselbe Bild zu bekommen.',
        zh: '在模型中对比度不变（骨头 2 cm 时始终是 2.52 : 1）。真正更难的是：总共到达的辐射更少。这时需要更多辐射，也就是更高的剂量，才能得到同样的图像。',
        en: 'In the model the contrast stays the same (with 2 cm of bone always 2.52 : 1). What really gets harder: less radiation arrives overall. Then you need more radiation, so a higher dose, to get the same image.'
      }
    },
    {
      claim: { de: '„Röntgenstrahlung kommt von radioaktiven Stoffen im Gerät.“', zh: '“X 射线来自设备里的放射性物质。”', en: '"X-rays come from radioactive material in the device."' },
      fix: {
        de: 'Eine Röntgenröhre erzeugt sie elektrisch: Beschleunigte Elektronen werden in einem Metall abgebremst. Ohne Strom entsteht keine Strahlung; einen radioaktiven Zerfall kann man dagegen nicht abschalten.',
        zh: 'X 射线管用电来产生它：被加速的电子在金属中减速。没有电就没有辐射；而放射性衰变则无法被关掉。',
        en: 'An X-ray tube makes them electrically: accelerated electrons are slowed down in a metal. Without current there is no radiation; radioactive decay, by contrast, cannot be switched off.'
      }
    }
  ],
  life: {
    de: `**Beim Arzt:** Ein Bruch ist auf dem Röntgenbild gut zu erkennen, weil Knochen deutlich mehr absorbieren als das Gewebe darum. Ein dickeres Körperteil, etwa die Hüfte, verlangt mehr Strahlung als ein Finger. Darum soll jede Aufnahme nur so viel Strahlung verwenden, wie für ein brauchbares Bild nötig ist.

**Strahlenschutz:** Blei absorbiert Röntgenstrahlung sehr stark. Darum tragen Personal und manchmal auch Patienten Bleischürzen, oder das Personal verlässt den Raum. Abschirmung und Abstand halten die eigene Dosis klein.

**Wie es weitergeht:** Röntgenstrahlung wird in einer Röntgenröhre erzeugt, nicht im Atomkern. Die nächste Lektion heißt „Kernspaltung und Kernfusion“ (D01); dort geht es um Energie, die aus dem Atomkern selbst kommt.`,
    zh: `**在医院：** X 光片上骨折很容易看出来，因为骨头比周围的软组织吸收多得多。身体越厚的部位，比如髋部，需要的辐射比手指多。所以每次拍片只应使用得到可用图像所需的辐射量。

**辐射防护：** 铅对 X 射线吸收极强。所以工作人员，有时也包括患者，会穿铅围裙，或者工作人员离开房间。屏蔽和保持距离能让自己受到的剂量保持很小。

**接下来：** X 射线产生于 X 射线管，而不是原子核。下一课是“核裂变与核聚变”（D01），讲的是来自原子核本身的能量。`,
    en: `**At the doctor's:** a fracture is easy to see in an X-ray image because bone absorbs clearly more than the tissue around it. A thicker body part, such as the hip, needs more radiation than a finger. So each exposure should use only as much radiation as a usable image requires.

**Radiation protection:** lead absorbs X-rays very strongly. That is why staff, and sometimes patients, wear lead aprons, or the staff leave the room. Shielding and keeping distance keep one's own dose small.

**What comes next:** X-rays are made in an X-ray tube, not in the atomic nucleus. The next lesson is "Fission and fusion" (D01); it is about energy that comes from the atomic nucleus itself.`
  },
  quiz: [
    {
      q: { de: 'Gewebe hat die Halbwertsdicke 3 cm. Welcher Anteil der Strahlung kommt nach 6 cm Gewebe noch an?', zh: '软组织的半值层为 3 cm。经过 6 cm 软组织后，还有多大比例的辐射到达？', en: 'Tissue has a half-value thickness of 3 cm. What share of the radiation still arrives after 6 cm of tissue?' },
      options: [
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '50 %', zh: '50 %', en: '50 %' },
        { de: '12,5 %', zh: '12.5 %', en: '12.5 %' },
        { de: '0 %', zh: '0 %', en: '0 %' }
      ],
      answer: 0,
      explain: { de: '6 cm sind zwei Halbwertsdicken: 1/2 · 1/2 = 1/4 = 25 %. 50 % wären nur 3 cm, 12,5 % wären 9 cm.', zh: '6 cm 是两个半值层：1/2 · 1/2 = 1/4 = 25 %。50 % 对应 3 cm，12.5 % 对应 9 cm。', en: '6 cm are two half-value thicknesses: 1/2 · 1/2 = 1/4 = 25 %. 50 % would be only 3 cm, 12.5 % would be 9 cm.' }
    },
    {
      q: { de: 'Im Modell (Gewebe 3 cm, Knochen 1 cm Halbwertsdicke) steckt ein 3 cm dicker Knochen in dickem Gewebe. Welchen Kontrast zeigt das Bild zwischen Gewebe daneben und Knochen?', zh: '在模型中（软组织半值层 3 cm，骨头 1 cm），一块 3 cm 厚的骨头嵌在厚的软组织中。图像中旁边的软组织与骨头之间的对比度是多少？', en: 'In the model (half-value thickness 3 cm for tissue, 1 cm for bone) a 3 cm thick bone sits in thick tissue. What contrast does the image show between the tissue beside it and the bone?' },
      options: [
        { de: '4 : 1', zh: '4 : 1', en: '4 : 1' },
        { de: '2 : 1', zh: '2 : 1', en: '2 : 1' },
        { de: '3 : 1', zh: '3 : 1', en: '3 : 1' },
        { de: '1 : 1', zh: '1 : 1', en: '1 : 1' }
      ],
      answer: 0,
      explain: { de: '3 cm Knochen = 3 Halbierungen, die gleichen 3 cm Gewebe nur 1. Zwei Halbierungen mehr: 2 · 2 = 4, also 4 : 1.', zh: '3 cm 骨头 = 减半 3 次，同样 3 cm 软组织只减半 1 次。多减半两次：2 · 2 = 4，即 4 : 1。', en: '3 cm of bone = 3 halvings, the same 3 cm of tissue only 1. Two more halvings: 2 · 2 = 4, so 4 : 1.' }
    },
    {
      q: { de: 'Ein Körperteil aus reinem Gewebe (Halbwertsdicke 3 cm) ist 12 cm statt 6 cm dick, die Strahlung vor dem Körper bleibt gleich. Wie ändert sich der Anteil, der durchkommt?', zh: '一个纯软组织的身体部位（半值层 3 cm）厚 12 cm 而不是 6 cm，身体前的辐射不变。透过的比例怎样变化？', en: 'A body part of pure tissue (half-value thickness 3 cm) is 12 cm instead of 6 cm thick, the radiation in front of the body stays the same. How does the share that gets through change?' },
      options: [
        { de: 'Er sinkt auf ein Viertel.', zh: '降到四分之一。', en: 'It falls to a quarter.' },
        { de: 'Er sinkt auf die Hälfte.', zh: '降到一半。', en: 'It falls to a half.' },
        { de: 'Er bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Er sinkt auf null.', zh: '降到零。', en: 'It falls to zero.' }
      ],
      answer: 0,
      explain: { de: '6 cm mehr sind zwei weitere Halbierungen: 25 % → 6,25 %, also ein Viertel von vorher.', zh: '多 6 cm 就是再减半两次：25 % → 6.25 %，即原来的四分之一。', en: '6 cm more are two further halvings: 25 % → 6.25 %, so a quarter of before.' }
    }
  ],
  ledger: [
    { v: 3.1, calc: () => 100 * Math.pow(0.5, 6 / 3 + 3), note: 'T=9, b=3: through bone, %' },
    { v: 5, calc: () => 6 / 3 + 3 / 1, note: 'halvings on bone path, T=9, b=3' },
    { v: 32, calc: () => Math.pow(2, 5), note: '2^5' },
    { v: 4, calc: () => Math.pow(0.5, 9 / 3) / Math.pow(0.5, 6 / 3 + 3), note: 'contrast b=3, T=9' },
    { v: 15.7, calc: () => 100 * Math.pow(0.5, 8 / 3), note: 'through 8 cm tissue, %' },
    { v: 9.9, calc: () => 100 * Math.pow(0.5, 7 / 3 + 1), note: 'T=8, b=1: through bone, %' },
    { v: 7.9, calc: () => 100 * Math.pow(0.5, 6.5 / 3 + 1.5), note: 'T=8, b=1.5: through bone, %' },
    { v: 1.59, calc: () => Math.pow(0.5, 8 / 3) / Math.pow(0.5, 7 / 3 + 1), note: 'contrast b=1' },
    { v: 2, calc: () => Math.pow(0.5, 8 / 3) / Math.pow(0.5, 6.5 / 3 + 1.5), note: 'contrast b=1.5 (2.00)' },
    { v: 2.52, calc: () => Math.pow(0.5, 8 / 3) / Math.pow(0.5, 6 / 3 + 2), note: 'contrast b=2, T=8' },
    { v: 2.52, calc: () => Math.pow(0.5, 12 / 3) / Math.pow(0.5, 10 / 3 + 2), note: 'contrast b=2, T=12' },
    { v: 12.5, calc: () => 100 * Math.pow(0.5, 9 / 3), note: 'through 9 cm tissue, %' },
    { v: 9.9, calc: () => 100 * Math.pow(0.5, 10 / 3), note: 'through 10 cm tissue, %' },
    { v: 25, calc: () => 100 * Math.pow(0.5, 6 / 3), note: 'through 6 cm tissue, %' },
    { v: 2.67, calc: () => 8 / 3, note: 'halvings in 8 cm tissue' },
    { v: 0.157, calc: () => Math.pow(0.5, 8 / 3), note: 'share through 8 cm' },
    { v: 6.5, calc: () => 8 - 1.5, note: 'tissue thickness beside the bone, cm' },
    { v: 2.17, calc: () => 6.5 / 3, note: 'halvings in 6.5 cm tissue' },
    { v: 3.67, calc: () => 6.5 / 3 + 1.5, note: 'total halvings' },
    { v: 0.079, calc: () => Math.pow(0.5, 6.5 / 3 + 1.5), note: 'share through bone path' },
    { v: 4, calc: () => Math.pow(2, 2 * 3 / 3), note: 'contrast b=3' },
    { v: 50, calc: () => 100 * 0.5, note: 'after one half-value layer, %' },
    { v: 100, calc: () => 100 * 1, note: 'no layer, %' },
    { v: 1.5, calc: () => 1.5 / 1, note: 'halvings in 1.5 cm bone' },
    { v: 6.25, calc: () => 100 * Math.pow(0.5, 12 / 3), note: 'through 12 cm tissue, %' }
  ]
});
