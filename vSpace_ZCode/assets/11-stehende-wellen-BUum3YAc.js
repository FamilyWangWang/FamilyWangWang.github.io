import{$ as e,B as t,C as n,Ct as r,Dt as i,Et as a,Mt as o,Nt as s,Ot as c,Q as l,R as u,S as d,St as f,V as p,W as m,Z as h,b as g,bt as _,d as v,ft as y,g as b,ht as x,jt as ee,kt as S,r as C,s as w,t as T,x as te,xt as E,y as D,yt as ne,z as re}from"./index-DcdaYE0K.js";import{a as ie,i as ae,n as oe,r as O,t as se}from"./RippleTank-l4dgykb0.js";import{t as k}from"./svg-DVEazWxw.js";import{t as A}from"./Line-BS6TJfFG.js";import{t as ce}from"./drag-LhRhTO2P.js";var le=[`1`,`2`,`3`,`4`,`5`],ue={versuch:`interferenz`,abstand:30,lambda:10,punkt:0,harmonische:`1`,teilwellen:!0,spaltbreite:1,lambdaB:3},de=[20,40],fe=[5,20],pe=[-28,28],me=.1,he=[.5,10],ge=.25,_e=[2,4],ve=.5,j={w0:-18,w1:26,u0:-30,u1:30,quelleW:-10,messW:10,nx:264,ny:360,amp:1.4,c:8},ye={x0:j.w0,x1:j.w1,y0:j.u0,y1:j.u1};function be(e,t,n=j.messW){let r=n-j.quelleW;return Math.abs(Math.hypot(r,e+t/2)-Math.hypot(r,e-t/2))}var xe=.05;function Se(e,t,n=xe){let r=e/t;return Number.isFinite(r)?Math.abs(r-Math.round(r))<=n?`maximum`:Math.abs(r-Math.floor(r)-.5)<=n?`minimum`:`dazwischen`:`dazwischen`}function Ce(e,t){return Math.max(0,Math.ceil(e/t-.5-1e-9))}function we(e,t,n){let r=n-j.quelleW;if(r<=0||!(e<t)||e<0)return null;let i=n=>Math.hypot(r,n+t/2)-Math.hypot(r,n-t/2)-e,a=0,o=Math.max(t,1);for(;i(o)<0&&o<1e6;)o*=2;if(i(o)<0)return null;for(let e=0;e<60;e++){let e=(a+o)/2;i(e)<0?a=e:o=e}return(a+o)/2}function Te(e,t,n=!1){let{quelleW:r,nx:i,ny:a,amp:o}=j,s=e=>({x:r,y:-e,amp:o,phase:0}),c=n?[s(-e/2)]:[s(-e/2),s(e/2)];return O({extent:ye,nx:i,ny:a,k:ie(t),sources:c})}var Ee=e=>oe*j.c/e,M={w0:-18,w1:22,u0:-24,u1:24,wandW:-8,nx:200,ny:240,c:6},De={x0:M.w0,x1:M.w1,y0:M.u0,y1:M.u1},Oe=(e,t)=>e*t;function ke(e,t){return ae({lambda:e,extent:De,nx:M.nx,ny:M.ny,wallX:M.wandW,slits:[[-t/2,t/2]]})}var Ae=e=>oe*M.c/e;function je(e){return e<=2?`deutlich`:e<5?`schwach`:`kaum`}function Me(e,t,n=.06){let{nx:r,ny:i,re:a,im:o,extent:s}=e,c=e=>s.x0+e*(s.x1-s.x0)/(r-1),l=(s.y0+s.y1)/2,u=[],d=[];for(let e=0;e<i;e++){let f=-(s.y0+e*(s.y1-s.y0)/(i-1)-l),p=[];for(let t=1;t<r;t++){let i=e*r+t-1,s=e*r+t,l=o[i]??0,u=o[s]??0;l*u<0&&(a[i]??0)>n&&(a[s]??0)>n&&p.push(c(t-1+l/(l-u)))}let m=[];for(let e of p){let n=-1,r=1/0;if(d.forEach((t,i)=>{let a=Math.abs((t[t.length-1]?.w??1/0)-e);a<r&&(r=a,n=i)}),n>=0&&r<.5*t){let t=d.splice(n,1)[0];t&&(t.push({w:e,u:f}),m.push(t))}else m.push([{w:e,u:f}])}u.push(...d),d=m}return u.push(...d),u.filter(e=>e.length>1)}var N={l:100,f1:110,A:5,fAnzeige:.5};function Ne(e){let t=2*N.l/e,n=N.f1*e;return{n:e,lambdaCm:t,fHz:n,baeuche:e,knotenInnen:e-1,cMs:t/100*n}}var Pe=e=>Array.from({length:e+1},(t,n)=>n*N.l/e),Fe=e=>Array.from({length:e},(t,n)=>(n+.5)*N.l/e),Ie=(e,t,n=N.A)=>2*n*Math.abs(Math.sin(t*Math.PI*e/N.l)),Le=e=>oe*N.fAnzeige*e,Re=(e,t,n,r=N.A)=>r*Math.sin(n*Math.PI*e/N.l-Le(n)*t),ze=(e,t,n,r=N.A)=>r*Math.sin(n*Math.PI*e/N.l+Le(n)*t),Be=(e,t,n,r=N.A)=>Re(e,t,n,r)+ze(e,t,n,r);function Ve(e,t){let n=be(e.punkt,e.abstand);return[e.punkt,n,n/e.lambda,t[Se(n,e.lambda)]]}function He(e){return e.versuch===`saite`&&e.harmonische===`4`}var Ue={de:{title:`Interferenz, stehende Wellen und Beugung`,short:`Was geschieht, wenn zwei Wellen aufeinandertreffen – und warum kann eine eingespannte Saite mehrere Töne?`,frage:{question:`Im Wellenbad tippt links eine Erregerkugel im gleichmäßigen Takt ins Wasser und erzeugt kreisförmige Wellen. Jetzt wird rechts eine zweite Kugel gesenkt, die im gleichen Takt tippt. Die Wellen beider Kugeln treffen überall aufeinander. An einem Ort trifft gerade ein Wellenberg der einen auf ein gleich hohes Wellental der anderen Welle. Was passiert dort – und was wird aus den beiden Wellen?`,options:[`Die beiden Wellen löschen sich gegenseitig aus und sind hinter diesem Ort verschwunden: Weiter außen gibt es keine Wellen mehr.`,`An diesem Ort heben sie sich auf, das Wasser bleibt dort ruhig. Vorbeigekommen sind sie damit aber nicht: Dahinter laufen beide Wellen unverändert weiter.`,`Berg und Tal ergeben zusammen eine mittlere Höhe: Aus den beiden wird eine einzige Welle mit halber Amplitude, die in der Mitte weiterläuft.`,`Die beiden Wellen prallen voneinander ab und laufen in die Richtung zurück, aus der sie gekommen sind.`],correct:1,explanation:`An jedem Ort addieren sich die Auslenkungen der beiden Wellen – das heißt Superposition. Wo ein Berg auf ein gleich hohes Tal trifft, ist die Summe null: Das Wasser bleibt dort dauernd ruhig, solange beide Kugeln im gleichen Takt tippen. Ausgelöscht sind damit nur die Bewegungen an diesem Ort, nicht die Wellen: Sie laufen weiter, als hätten sie sich nie getroffen. Auch die Energie ist nicht verschwunden – sie steckt in den Bereichen daneben, wo Berg auf Berg trifft und das Wasser doppelt so hoch schwingt.`},versuch:{title:`Zwei Quellen, eine Saite, ein Spalt`,safety:``,steps:[`Drücke bei der Simulation auf Start. Die Erregerkugeln S₁ und S₂ tippen im gleichen Takt ins Wasser. Wo schwingt das Wasser besonders stark, wo bleibt es dauernd ruhig? Folge einer ruhigen Linie (Knotenlinie) mit dem Finger: Wo beginnt sie, und wie verläuft sie?`,`Verändere die Wellenlänge λ: Wird das Wellenbild enger oder weiter? Zähle die ruhigen Linien auf einer Seite der Mitte nach und vergleiche mit dem Messwert. Verändere danach den Abstand d: Was geschieht nun mit der Zahl der ruhigen Linien?`,`Schiebe den Messpunkt P auf der Messlinie entlang. Der Gangunterschied Δs gibt an, um wie viel weiter P von der einen Kugel entfernt ist als von der anderen. Welchen Wert hat Δs / λ dort, wo das Wasser ruhig bleibt – und wo es am stärksten schwingt?`,`Wechsle zur Ansicht „Saite“. Die Saite schwingt im Grundton (n = 1) mit einem Schwingungsbauch. Stelle nacheinander n = 2 und n = 3 ein: Wie viele Schwingungsbäuche siehst du, und wo liegen die Punkte, die sich nicht bewegen (Schwingungsknoten)? Blende die Teilwellen aus und wieder ein: Wie entsteht die stehende Welle aus ihnen?`,`Wechsle zur Ansicht „Beugung“. Gerade Wellen laufen gegen eine Wand mit einem Spalt. Mache den Spalt schmal (b = 0,5 λ): Wie sieht die Welle dahinter aus? Mache ihn dann Schritt für Schritt breiter: Ab welchem Verhältnis b / λ läuft sie fast nur noch geradeaus (Messwert „Beugung“)? Ändere zuletzt die Wellenlänge: Wovon hängt die Beugung ab – von b allein oder von b / λ?`]},messung:{title:`Messe nach`,text:`Wechsle zur Ansicht „Interferenz“ und lass Abstand d und Wellenlänge λ während der ganzen Messung unverändert. Schiebe dann den Messpunkt P entlang der Messlinie und suche Orte, an denen das Wasser am stärksten schwingt (Maximum), und solche, an denen es ruhig bleibt (Minimum) – nimm von beiden mindestens zwei auf. Die Tabelle trägt die Position von P, den Gangunterschied Δs, Δs / λ und die Überlagerung ein.`,disabled:``,hintAnsicht:`Den Messpunkt P gibt es nur in der Ansicht „Interferenz“. Wechsle die Ansicht, dann kannst du aufnehmen.`,min:4},ergebnis:{title:`Das gilt`,law:`Wellen überlagern sich: An jedem Ort addieren sich ihre Auslenkungen, danach läuft jede Welle ungestört weiter. Konstruktiv ist die Überlagerung bei Δs = k · λ, destruktiv bei Δs = (k + ½) · λ. Zwei gleiche, entgegengerichtete Wellen bilden eine stehende Welle; auf der an beiden Enden fest eingespannten Saite passt nur λ = 2 l / n. Beugung ist deutlich, wenn Spaltbreite und Wellenlänge vergleichbar sind.`,formula:`Δs = k · λ  bzw.  (k + ½) · λ`,text:`In deiner Messreihe war Δs / λ überall dort annähernd eine ganze Zahl (0; 1,0; 2,0 …, um weniger als 0,05 daneben), wo das Wasser am stärksten schwingt, und annähernd eine halbzahlige (0,5; 1,5 …), wo es ruhig bleibt.

Das ist kein Zufall: Beide Kugeln tippen im gleichen Takt, also kommt die Erregung der einen Kugel an jedem Ort um immer dieselbe Zeit früher oder später an als die der anderen – der Gangunterschied Δs bleibt dort unverändert.

Ist er genau λ, 2 λ, 3 λ …, trifft zu jedem Zeitpunkt Berg auf Berg: Das Wasser schwingt mit der doppelten Amplitude (konstruktive Interferenz). Beträgt er 0,5 λ, 1,5 λ …, trifft immer Berg auf Tal: Die Summe ist zu jedem Zeitpunkt null (destruktive Interferenz).

Die ruhigen Linien sind also Orte dauernder Auslöschung – aber keine „ausgelöschten Wellen“: Links und rechts einer solchen Linie laufen beide Wellen munter weiter, und die Energie steckt in den verstärkten Bereichen daneben.

Wird die Welle kürzer, passen mehr halbe Wellenlängen in den Abstand d: Das Muster wird enger.`,extended:`Auf der Saite läuft die Welle bis zum rechten Steg, wird dort zurückgeworfen und läuft zurück: Zwei gleiche Wellen in entgegengesetzter Richtung überlagern sich. Ihre Summe ist y = 2 A · sin(k x) · cos(ω t): Jeder Punkt schwingt mit einer festen, vom Ort abhängigen Amplitude – null an den Schwingungsknoten, doppelt so groß wie die Teilwelle an den Schwingungsbäuchen.

Die Welle wandert dabei nicht; „stehend“ heißt: Knoten und Bäuche bleiben, wo sie sind, und benachbarte Knoten liegen λ / 2 auseinander.

Weil eine eingespannte Saite an beiden Enden still sein muss, passen nur die Wellenlängen λ = 2 l / n auf die Saite – der Grundton (n = 1) und die Obertöne mit der n-fachen Frequenz. So entstehen die Töne von Gitarre, Klavier und Geige: Greift man die Saite halb so lang, schwingt sie doppelt so schnell.

Am Spalt gilt dieselbe Superposition: Nach dem Prinzip von Huygens sendet jeder Punkt der Wellenfront eine Elementarwelle aus, und hinter dem Spalt addieren sich alle.

Ist der Spalt viel schmaler als die Wellenlänge, sind sie in jede Richtung fast im Gleichtakt – die Welle breitet sich hinter dem Spalt fast halbkreisförmig aus.

Ist er etwa so breit wie die Wellenlänge oder breiter, löschen sie sich nach den Seiten hin mehr und mehr gegenseitig aus, und nur geradeaus bleiben sie im Gleichtakt: Die Welle läuft geradlinig weiter, nur an den Rändern gebogen.

Als Faustregel: Deutlich ist die Beugung, solange die Spaltbreite höchstens einige Wellenlängen beträgt. Das gilt für jede Welle, nicht nur für Licht. Auch Schall wird gebeugt – deshalb hört man jemanden auch um eine Ecke: Sprachlaute haben Wellenlängen von etwa 0,1 m bis 3 m, ähnlich groß wie Türen.`},frei:{title:`Freies Experiment`,text:`Stelle Abstand, Wellenlänge, Spaltbreite und Schwingung selbst ein und vergleiche die drei Ansichten: Immer geht es um dieselbe Überlagerung von Wellen.`,challenge:`Wechsle zur Ansicht „Saite“ und stelle sie so ein, dass genau vier Schwingungsbäuche auf ihr zu sehen sind.`,success:`Vier Schwingungsbäuche: das ist n = 4, der dritte Oberton. Dazwischen liegen drei Schwingungsknoten, die Wellenlänge ist λ = 2 l / 4 = 50 cm, und die Saite schwingt mit 440 Hz – viermal so schnell wie der Grundton. Das ist der Kammerton a′.`,newTarget:``},aufbau:{title:`Der Aufbau`,intro:`Drei virtuelle Versuche zum Überlagern von Wellen: ein Wellenbad mit zwei Erregerkugeln, eine Saite und ein Wellenbad mit Spalt.`,items:[{name:`Wellenbad (Interferenz)`,text:`Eine flache Wanne mit Wasser, von oben gesehen. Wellenberge erscheinen hell, Wellentäler dunkel. Das Bild rechnet der Computer als Summe der beiden Kreiswellen – Punkt für Punkt. Reflexionen am Rand fehlen, und die Welle läuft in Zeitlupe (rund 8 cm/s statt etwa 20 cm/s).`},{name:`Erregerkugeln S₁ und S₂`,text:`Zwei kleine Kugeln an einer Halterung, die im gleichen Takt ins Wasser tippen. Ihren Abstand d stellst du von 20 cm bis 40 cm ein, die Wellenlänge λ von 5 cm bis 20 cm. Die Ausbreitungsgeschwindigkeit bleibt dabei gleich: Eine kürzere Welle gehört zu einer schneller schwingenden Kugel (c = λ · f).`},{name:`Messpunkt P und Messlinie`,text:`Ein kleiner Peiler, den du auf einer Linie quer über die Wanne verschiebst. Die Zahl gibt an, wie weit P von der Mittelsenkrechten entfernt ist (0 = Mitte, positiv auf der Seite von S₂). Die Wege von P zu beiden Kugeln werden eingezeichnet und ihr Gangunterschied Δs angezeigt. Als „Maximum“ bzw. „Minimum“ zählt ein Ort, wenn Δs / λ um weniger als 0,05 von einer ganzen bzw. einer halbzahligen Zahl abweicht – sonst steht dort „dazwischen“.`},{name:`Saite (Monochord)`,text:`Eine 1,00 m lange Stahlsaite, an beiden Enden über zwei Stegen auf einem Resonanzkasten fest eingespannt. Sie schwingt im Grundton mit 110 Hz, so tief wie die A-Saite einer Gitarre. Die Zahlen sind so gewählt, dass sie gut rechnen: Die Ausbreitungsgeschwindigkeit auf der Saite ist c = 220 m/s. Die Schwingungsamplitude ist stark vergrößert und läuft in Zeitlupe.`},{name:`Teilwellen`,text:`Hinter und vor der Saite sind die beiden Wellen gezeichnet, aus denen die stehende Welle entsteht: die nach rechts laufende Welle (blau) und die nach links laufende (rot). An jeder Stelle ist die Auslenkung der Saite (in der Mitte) die Summe der beiden. Mit dem Schalter kannst du sie ausblenden.`},{name:`Wand mit Spalt (Beugung)`,text:`Eine Erregerlatte am hinteren Rand erzeugt gerade Wellenfronten. Sie treffen auf eine Wand mit einem Spalt in der Mitte. Seine Breite b stellst du in Vielfachen der Wellenlänge ein (0,5 λ bis 10 λ), die Wellenlänge λ von 2 cm bis 4 cm. Auch hier läuft die Welle in Zeitlupe (rund 6 cm/s). Die Einteilung „deutlich / schwach / kaum“ ist eine Faustregel, kein Naturgesetz.`}]},diagram:{title:`So zeichnest du es`,caption:`Die Zeichnung gehört zur gewählten Ansicht und folgt den Reglern.`,legend:[]},formeln:{title:`Formeln`,items:[{name:`Verstärken (Maximum)`,formula:`Δs = k · λ`,note:`Δs ist der Gangunterschied: um so viel länger ist der Weg der einen Welle zum betrachteten Ort als der der anderen. k = 0, 1, 2, 3 … Voraussetzung: Die beiden Quellen schwingen im gleichen Takt.`,symbols:[{s:`Δs`,m:`Gangunterschied der beiden Wellen`},{s:`k`,m:`ganze Zahl (0, 1, 2, 3 …)`},{s:`λ`,m:`Wellenlänge`}]},{name:`Auslöschen (Minimum)`,formula:`Δs = (k + ½) · λ`,note:`Auf dem Weg der einen Welle passt eine halbe Wellenlänge mehr (oder weniger) als auf dem der anderen: Berg trifft auf Tal. k = 0, 1, 2, 3 …`,symbols:[]},{name:`Amplitude bei der Überlagerung`,formula:`A = 2 · A_{1} · |cos(π · Δs / λ)|`,note:`Auslenkungsamplitude an einem Ort mit dem Gangunterschied Δs, wenn zwei gleiche Wellen mit der Amplitude A₁ zusammentreffen: am Maximum 2 · A₁, am Minimum 0.`,symbols:[{s:`A`,m:`Amplitude der Überlagerung an diesem Ort`},{s:`A_{1}`,m:`Amplitude einer einzelnen Welle`},{s:`Δs`,m:`Gangunterschied`},{s:`λ`,m:`Wellenlänge`}]},{name:`Stehende Welle auf der Saite`,formula:`λ_{n} = 2 l / n`,note:`An beiden Enden muss ein Schwingungsknoten liegen. Darum passen nur ganze Halbwellen auf die Saite: l = n · λ / 2. Zwischen benachbarten Knoten liegt λ / 2.`,symbols:[{s:`l`,m:`Länge der schwingenden Saite`},{s:`n`,m:`ganze Zahl (1, 2, 3 …)`},{s:`λ_{n}`,m:`Wellenlänge der n-ten Harmonischen`}]},{name:`Grundton und Obertöne`,formula:`f_{n} = n · f_{1}`,note:`n = 1 ist der Grundton, n = 2 der erste Oberton usw. Die Grundfrequenz ist f₁ = c / (2 l). Die Ausbreitungsgeschwindigkeit c auf der Saite hängt von ihrer Spannung und ihrer Masse ab, nicht von n.`,symbols:[{s:`f_{n}`,m:`Frequenz der n-ten Harmonischen`},{s:`f_{1}`,m:`Grundfrequenz (Grundton)`}]},{name:`Welle allgemein`,formula:`c = λ · f`,note:`Gilt für jede Welle. Bleibt c gleich (gleiche Wanne, gleiche Saite), gehört zur kürzeren Welle die höhere Frequenz.`,symbols:[{s:`c`,m:`Ausbreitungsgeschwindigkeit`},{s:`λ`,m:`Wellenlänge`},{s:`f`,m:`Frequenz`}]}]},columns:[`P in cm`,`Δs in cm`,`Δs / λ`,`Überlagerung`],controls:{versuch:`Ansicht`,abstand:`Abstand d der Erreger`,lambda:`Wellenlänge λ`,punkt:`Messpunkt P auf der Messlinie`,harmonische:`Schwingung n`,teilwellen:`Teilwellen zeigen`,spaltbreite:`Spaltbreite b`,lambdaB:`Wellenlänge λ`},ansichten:{interferenz:`Interferenz`,saite:`Saite`,beugung:`Beugung`},toene:{1:`Grundton (n = 1)`,2:`1. Oberton (n = 2)`,3:`2. Oberton (n = 3)`,4:`3. Oberton (n = 4)`,5:`4. Oberton (n = 5)`},kinds:{maximum:`Maximum`,minimum:`Minimum`,dazwischen:`dazwischen`},beugungen:{deutlich:`deutlich`,schwach:`schwach`,kaum:`kaum`},readouts:{ds:`Gangunterschied Δs an P`,verhaeltnis:`Δs / λ`,art:`Überlagerung an P`,linien:`Ruhige Linien je Seite`,lambdaS:`Wellenlänge λ auf der Saite`,f:`Frequenz f`,ton:`Schwingung`,baeuche:`Schwingungsbäuche`,c:`c = λ · f auf der Saite`,b:`Spaltbreite b`,verhaeltnisB:`b / λ`,beugung:`Beugung`},labels:{s1:`S₁`,s2:`S₂`,d:`Abstand d`,messlinie:`Messlinie`,stark:`stark`,ruhig:`ruhig`,latte:`Erregerlatte`,wand:`Wand mit Spalt`,rechts:`Welle nach rechts`,links:`Welle nach links`,summe:`stehende Welle (Summe)`,knoten:`Schwingungsknoten`,bauch:`Schwingungsbauch`},dg:{interferenz:{zeilen:[`Von oben wie im Bild: Erreger hinten, Messlinie vorne.`,`Kreise: Berge durchgezogen, Täler gestrichelt (λ / 2).`,`Knotenlinien: Berg auf Tal, Δs / λ halbzahlig. Mitte: Δs = 0.`],legend:[`Wellenberg`,`Wellental`,`Knotenlinie`],mitte:`Mittelsenkrechte`,linien1:`ruhige Linien`,linien2:`je Seite`,frage:[`Nur S₁ tippt ins Wasser – S₂ wird gerade gesenkt.`],start:[`Von oben wie im Bild: Erreger S₁ und S₂, Abstand d.`]},saite:{zeilen:[`Hinten Welle nach rechts, Mitte nach links, vorne die Summe:`,`die stehende Welle. Sie wandert nicht; Knoten und Bäuche`,`bleiben. Gestrichelt: Hüllkurve. Knotenabstand λ / 2.`],legend:[`→ rechts`,`← links`,`Summe`,`Hüllkurve`],bauch:`Bauch`,knoten:`Knoten`},beugung:{zeilen:[`Jeder Punkt der Wellenfront im Spalt sendet eine`,`Elementarwelle aus (huygenssches Prinzip); hinter dem Spalt`,`addieren sie sich. Gestrichelt: geometrischer Schatten.`],legend:[`Wellenfront`,`Elementarwelle`,`Wand`,`Schatten`]}}},en:{title:`Interference, standing waves and diffraction`,short:`What happens when two waves meet – and why can a clamped string sound several notes?`,frage:{question:`In a ripple tank a dipper on the left dips into the water at a steady rate and makes circular waves. Now a second dipper is lowered into the water on the right; it dips at the same rate. The waves of the two dippers meet everywhere. At one place a crest of one wave meets a trough of the other wave of exactly the same height. What happens at that place – and what becomes of the two waves?`,options:[`The two waves cancel each other and are gone behind that place: further on there are no waves at all.`,`At that place they cancel, so the water stays calm there. But that does not get rid of them: behind it both waves carry on unchanged.`,`Crest and trough add up to an average height: the two become a single wave of half the amplitude, which carries on in the middle.`,`The two waves bounce off each other and travel back the way they came.`],correct:1,explanation:`At every place the displacements of the two waves add up – this is called superposition. Where a crest meets a trough of the same height the sum is zero: the water stays calm there for as long as both dippers dip in step. Only the motion at that place is cancelled, not the waves: they carry on as if they had never met. The energy is not lost either – it is in the regions next door, where crest meets crest and the water swings twice as high.`},versuch:{title:`Two sources, one string, one slit`,safety:``,steps:[`Press Start in the simulation. The dippers S₁ and S₂ dip into the water in step. Where does the water swing particularly strongly, where does it stay calm all the time? Follow one calm line (a nodal line) with your finger: where does it begin and how does it run?`,`Change the wavelength λ: does the wave pattern get tighter or wider? Count the calm lines on one side of the middle and compare with the reading. Then change the distance d: what happens now to the number of calm lines?`,`Slide the measuring point P along the measuring line. The path difference Δs says how much further P is from one dipper than from the other. What value does Δs / λ have where the water stays calm – and where it swings most strongly?`,`Switch to the view “String”. The string vibrates at its fundamental (n = 1) with one antinode. Set n = 2 and then n = 3: how many antinodes do you see, and where are the points that do not move (nodes)? Switch the partial waves off and on again: how does the standing wave arise from them?`,`Switch to the view “Diffraction”. Straight waves run towards a wall with a slit. Make the slit narrow (b = 0.5 λ): what does the wave look like behind it? Then widen it step by step: from which ratio b / λ does it carry on almost only straight ahead (reading “Diffraction”)? Finally change the wavelength: what does the diffraction depend on – on b alone or on b / λ?`]},messung:{title:`Measure it`,text:`Switch to the view “Interference” and leave the distance d and the wavelength λ unchanged for the whole measurement. Then slide the measuring point P along the measuring line and look for places where the water swings most strongly (maximum) and places where it stays calm (minimum) – record at least two of each. The table enters the position of P, the path difference Δs, Δs / λ and the superposition.`,disabled:``,hintAnsicht:`The measuring point P exists only in the view “Interference”. Switch the view, then you can record.`,min:4},ergebnis:{title:`The rule`,law:`Waves superpose: at every place their displacements add up, and afterwards each wave carries on undisturbed. The superposition is constructive for Δs = k · λ, destructive for Δs = (k + ½) · λ. Two identical waves travelling in opposite directions form a standing wave; on a string clamped at both ends only λ = 2 l / n fits. Diffraction is clear when slit width and wavelength are comparable.`,formula:`Δs = k · λ  or  (k + ½) · λ`,text:`In your table Δs / λ was close to a whole number (0, 1.0, 2.0 …, less than 0.05 away) wherever the water swung most strongly, and close to a half-integer (0.5, 1.5 …) wherever it stayed calm.

That is no accident: both dippers dip in step, so at every place the disturbance from one dipper always arrives the same amount of time earlier or later than the one from the other – the path difference Δs stays the same there.

If it is exactly λ, 2 λ, 3 λ …, crest meets crest at every instant: the water swings with twice the amplitude (constructive interference). If it is 0.5 λ, 1.5 λ …, crest always meets trough: the sum is zero at every instant (destructive interference).

The calm lines are therefore places of lasting cancellation – but not “cancelled waves”: to the left and right of such a line both waves carry on happily, and the energy is in the reinforced regions next to them.

A shorter wave fits more half wavelengths into the distance d: the pattern gets tighter.`,extended:`On the string the wave runs to the right bridge, is reflected there and runs back: two identical waves in opposite directions superpose. Their sum is y = 2 A · sin(k x) · cos(ω t): every point oscillates with a fixed amplitude that depends on position – zero at the nodes, twice the partial wave at the antinodes.

The wave does not travel; “standing” means: nodes and antinodes stay where they are, and neighbouring nodes are λ / 2 apart.

Because a clamped string must be still at both ends, only the wavelengths λ = 2 l / n fit on it – the fundamental (n = 1) and the overtones with n times the frequency. This is how the notes of a guitar, a piano and a violin arise: stop the string at half its length and it vibrates twice as fast.

At the slit the same superposition applies: by Huygens’ principle every point of the wavefront sends out an elementary wave, and behind the slit they all add up.

If the slit is much narrower than the wavelength, they are almost in step in every direction – the wave spreads out behind the slit almost semicircularly.

If it is about as wide as the wavelength or wider, they cancel each other more and more towards the sides, and only straight ahead are they in step: the wave carries on in a straight line, bent only at the edges.

Rule of thumb: the diffraction is clear as long as the slit is at most a few wavelengths wide. This holds for every wave, not only for light. Sound is diffracted too – which is why you can hear someone around a corner: speech has wavelengths of about 0.1 m to 3 m, similar to the size of doors.`},frei:{title:`Free experiment`,text:`Set distance, wavelength, slit width and vibration yourself and compare the three views: it is always the same superposition of waves.`,challenge:`Switch to the view “String” and set it so that exactly four antinodes can be seen on the string.`,success:`Four antinodes: that is n = 4, the third overtone. Between them lie three nodes, the wavelength is λ = 2 l / 4 = 50 cm, and the string vibrates at 440 Hz – four times as fast as the fundamental. That is the concert pitch A.`,newTarget:``},aufbau:{title:`The set-up`,intro:`Three virtual experiments on superposing waves: a ripple tank with two dippers, a string and a ripple tank with a slit.`,items:[{name:`Ripple tank (interference)`,text:`A shallow tray of water, seen from above. Crests appear bright, troughs dark. The computer calculates the picture as the sum of the two circular waves – point by point. There are no reflections at the rim, and the wave runs in slow motion (about 8 cm/s instead of about 20 cm/s).`},{name:`Dippers S₁ and S₂`,text:`Two small balls on a holder that dip into the water in step. You set their distance d from 20 cm to 40 cm and the wavelength λ from 5 cm to 20 cm. The wave speed stays the same: a shorter wave belongs to a faster oscillating dipper (c = λ · f).`},{name:`Measuring point P and measuring line`,text:`A small probe that you move along a line across the tank. The number says how far P is from the perpendicular bisector (0 = middle, positive on the side of S₂). The paths from P to both dippers are drawn in and their path difference Δs is shown. A place counts as “maximum” or “minimum” when Δs / λ is less than 0.05 away from a whole or a half number – otherwise it says “in between”.`},{name:`String (monochord)`,text:`A steel string 1.00 m long, clamped at both ends over two bridges on a sound box. Its fundamental is 110 Hz, as low as the A string of a guitar. The numbers are chosen so that they are easy to work with: the wave speed on the string is c = 220 m/s. The amplitude is drawn greatly enlarged and runs in slow motion.`},{name:`Partial waves`,text:`Behind and in front of the string the two waves are drawn that make the standing wave: the wave travelling to the right (blue) and the one travelling to the left (red). At every place the displacement of the string (in the middle) is the sum of the two. You can hide them with the switch.`},{name:`Wall with a slit (diffraction)`,text:`A paddle at the back edge produces straight wavefronts. They meet a wall with a slit in the middle. You set its width b in multiples of the wavelength (0.5 λ to 10 λ) and the wavelength λ from 2 cm to 4 cm. Here too the wave runs in slow motion (about 6 cm/s). The grading “clear / weak / hardly” is a rule of thumb, not a law of nature.`}]},diagram:{title:`How to draw it`,caption:`The drawing belongs to the selected view and follows the sliders.`,legend:[]},formeln:{title:`Formulas`,items:[{name:`Reinforcement (maximum)`,formula:`Δs = k · λ`,note:`Δs is the path difference: by this much the path of one wave to the place in question is longer than that of the other. k = 0, 1, 2, 3 … Condition: the two sources oscillate in step.`,symbols:[{s:`Δs`,m:`path difference of the two waves`},{s:`k`,m:`whole number (0, 1, 2, 3 …)`},{s:`λ`,m:`wavelength`}]},{name:`Cancellation (minimum)`,formula:`Δs = (k + ½) · λ`,note:`Half a wavelength more (or less) fits onto the path of one wave than onto that of the other: crest meets trough. k = 0, 1, 2, 3 …`,symbols:[]},{name:`Amplitude of the superposition`,formula:`A = 2 · A_{1} · |cos(π · Δs / λ)|`,note:`Displacement amplitude at a place with the path difference Δs when two equal waves of amplitude A₁ meet: 2 · A₁ at a maximum, 0 at a minimum.`,symbols:[{s:`A`,m:`amplitude of the superposition at this place`},{s:`A_{1}`,m:`amplitude of one wave alone`},{s:`Δs`,m:`path difference`},{s:`λ`,m:`wavelength`}]},{name:`Standing wave on the string`,formula:`λ_{n} = 2 l / n`,note:`A node must lie at both ends. So only whole half wavelengths fit on the string: l = n · λ / 2. Neighbouring nodes are λ / 2 apart.`,symbols:[{s:`l`,m:`length of the vibrating string`},{s:`n`,m:`whole number (1, 2, 3 …)`},{s:`λ_{n}`,m:`wavelength of the nth harmonic`}]},{name:`Fundamental and overtones`,formula:`f_{n} = n · f_{1}`,note:`n = 1 is the fundamental, n = 2 the first overtone and so on. The fundamental frequency is f₁ = c / (2 l). The wave speed c on the string depends on its tension and its mass, not on n.`,symbols:[{s:`f_{n}`,m:`frequency of the nth harmonic`},{s:`f_{1}`,m:`fundamental frequency`}]},{name:`Waves in general`,formula:`c = λ · f`,note:`Holds for every wave. If c stays the same (same tank, same string), the shorter wave has the higher frequency.`,symbols:[{s:`c`,m:`wave speed`},{s:`λ`,m:`wavelength`},{s:`f`,m:`frequency`}]}]},columns:[`P in cm`,`Δs in cm`,`Δs / λ`,`Superposition`],controls:{versuch:`View`,abstand:`Distance d of the dippers`,lambda:`Wavelength λ`,punkt:`Measuring point P on the measuring line`,harmonische:`Vibration n`,teilwellen:`Show partial waves`,spaltbreite:`Slit width b`,lambdaB:`Wavelength λ`},ansichten:{interferenz:`Interference`,saite:`String`,beugung:`Diffraction`},toene:{1:`fundamental (n = 1)`,2:`1st overtone (n = 2)`,3:`2nd overtone (n = 3)`,4:`3rd overtone (n = 4)`,5:`4th overtone (n = 5)`},kinds:{maximum:`maximum`,minimum:`minimum`,dazwischen:`in between`},beugungen:{deutlich:`clear`,schwach:`weak`,kaum:`hardly`},readouts:{ds:`Path difference Δs at P`,verhaeltnis:`Δs / λ`,art:`Superposition at P`,linien:`Calm lines per side`,lambdaS:`Wavelength λ on the string`,f:`Frequency f`,ton:`Vibration`,baeuche:`Antinodes`,c:`c = λ · f on the string`,b:`Slit width b`,verhaeltnisB:`b / λ`,beugung:`Diffraction`},labels:{s1:`S₁`,s2:`S₂`,d:`Distance d`,messlinie:`measuring line`,stark:`strong`,ruhig:`calm`,latte:`paddle`,wand:`wall with slit`,rechts:`wave to the right`,links:`wave to the left`,summe:`standing wave (sum)`,knoten:`node`,bauch:`antinode`},dg:{interferenz:{zeilen:[`Top view as in the picture: sources at the back, line in front.`,`Circles: crests solid, troughs dashed (λ / 2 apart). Nodal lines:`,`crest on trough, Δs / λ a half number. Middle: Δs = 0.`],legend:[`crest`,`trough`,`nodal line`],mitte:`perpendicular bisector`,linien1:`calm lines`,linien2:`per side`,frage:[`Only S₁ dips into the water – S₂ is just being lowered.`],start:[`Top view as in the picture: dippers S₁ and S₂, distance d.`]},saite:{zeilen:[`Back: wave to the right, middle: wave to the left,`,`front: the sum. The standing wave does not travel; nodes and`,`antinodes stay. Dashed: envelope. Nodes λ / 2 apart.`],legend:[`→ right`,`← left`,`sum`,`envelope`],bauch:`antinode`,knoten:`node`},beugung:{zeilen:[`Every point of the wavefront in the slit sends out`,`an elementary wave (Huygens’ principle); behind the slit`,`they add up. Dashed: geometrical shadow.`],legend:[`wavefront`,`elementary wave`,`wall`,`shadow`]}}},zh:{title:`干涉、驻波与衍射`,short:`两列波相遇时会发生什么？为什么两端固定的弦能发出不同的音？`,frage:{question:`水波槽里，左边一个小球以均匀的节奏点水，产生一圈圈圆形波。现在把右边第二个小球也放进水里，它以同样的节奏点水。两列波到处相遇。在某一处，一列波的波峰正好遇上另一列波同样高的波谷。那里会发生什么？这两列波后来怎样？`,options:[`两列波互相抵消，过了这个地方就不见了：再往外就没有波了。`,`在这个地方它们互相抵消，水面保持平静。但波并没有消失：过了这里，两列波都原样继续传播。`,`波峰和波谷相加得到一个中等高度：两列波变成一列振幅减半的波，在中间继续传播。`,`两列波互相弹开，沿着来的方向返回。`],correct:1,explanation:`在每一个位置，两列波的位移相加——这叫叠加。波峰遇上同样高的波谷时，和为零：只要两个小球始终同步点水，那里的水面就一直平静。被抵消的只是那个位置的运动，而不是波：它们继续传播，就像从未相遇过一样。能量也没有消失——它在旁边波峰遇波峰、水面振动加倍的地方。`},versuch:{title:`两个波源、一根弦、一条缝`,safety:``,steps:[`按仿真里的“开始”。小球 S₁ 和 S₂ 同步点水。哪里水面振动特别强，哪里始终平静？用手指沿着一条平静的线（节线）走一走：它从哪里开始，怎样延伸？`,`改变波长 λ：图样变密还是变疏？数一数中线一侧平静线的条数，和读数比较。然后改变间距 d：平静线的条数现在怎样变化？`,`沿测量线来回移动测点 P。波程差 Δs 表示 P 到一个小球的距离比到另一个远多少。在水面平静的地方 Δs / λ 是多少？在振动最强的地方呢？`,`切换到“弦”视图。弦以基频（n = 1）振动，有一个波腹。依次设成 n = 2 和 n = 3：你看到几个波腹？不动的点（波节）在哪里？把两列分波关掉再打开：驻波是怎样由它们合成的？`,`切换到“衍射”视图。直线波射向带一条缝的挡板。把缝调窄（b = 0.5 λ）：缝后的波是什么样子？再一步一步加宽：比值 b / λ 到多大时，波几乎只沿直线前进（读数“衍射”）？最后改变波长：衍射取决于什么——只取决于 b，还是 b / λ？`]},messung:{title:`测一测`,text:`切换到“干涉”视图，整个测量过程保持间距 d 和波长 λ 不变。然后沿测量线移动测点 P，找出水面振动最强的地方（相长）和保持平静的地方（相消）——两种各至少记录两个。表格会记下 P 的位置、波程差 Δs、Δs / λ 和叠加结果。`,disabled:``,hintAnsicht:`测点 P 只在“干涉”视图里有。先切换视图，然后就可以记录了。`,min:4},ergebnis:{title:`规律`,law:`波会叠加：在每个位置位移相加，之后每列波都不受干扰地继续传播。Δs = k · λ 时相长，Δs = (k + ½) · λ 时相消。两列相同的、反向传播的波形成驻波；两端固定的弦上只能容纳 λ = 2 l / n。缝宽和波长相当时，衍射明显。`,formula:`Δs = k · λ  或  (k + ½) · λ`,text:`在你的记录里，水面振动最强的地方 Δs / λ 都接近整数（0、1.0、2.0……，偏差小于 0.05），平静的地方都接近半整数（0.5、1.5……）。

这不是巧合：两个小球同步点水，所以在每个位置，一个小球传来的扰动总是比另一个早到或晚到同样的时间——那里的波程差 Δs 保持不变。

它正好是 λ、2 λ、3 λ……时，任何时刻都是波峰遇波峰：水面以两倍的振幅振动（相长干涉）。它是 0.5 λ、1.5 λ……时，总是波峰遇波谷：任何时刻和都为零（相消干涉）。

所以平静的线是持续相消的位置——但不是“被抵消掉的波”：这样的线左右两边，两列波都照常继续传播，能量就在旁边加强的区域里。

波长变短时，间距 d 里能放下更多个半波长：图样变密。`,extended:`在弦上，波传到右边的琴桥就被反射回来：两列相同的波反向传播并叠加。它们的和是 y = 2 A · sin(k x) · cos(ω t)：每个点都以一个固定的、由位置决定的振幅振动——波节处为零，波腹处是分波的两倍。

波形并不向前移动；“驻”的意思是：波节和波腹留在原地，相邻波节相距 λ / 2。

因为固定的弦两端必须静止，弦上只能容纳波长 λ = 2 l / n 的振动——基频（n = 1）和频率为 n 倍的泛音。吉他、钢琴和小提琴的声音就是这样来的：把弦按住一半长，它振动快一倍。

在缝处也是同样的叠加：按照惠更斯原理，波前上的每一点都发出子波，缝后所有子波相加。

如果缝比波长短得多，它们在各个方向上几乎同相——波在缝后几乎呈半圆形向外扩展。

如果缝和波长相差不多或者更宽，它们朝侧面越来越多地互相抵消，只有正前方同相：波沿直线前进，只在边缘弯曲。

经验法则：只要缝宽不超过几个波长，衍射就明显。这对一切波都成立，不只是光。声波也会衍射——所以隔着墙角也能听见别人说话：语音的波长大约 0.1 m 到 3 m，和门的尺寸差不多。`},frei:{title:`自由探索`,text:`自己设置间距、波长、缝宽和弦的振动，比较三个视图：它们都是同一件事——波的叠加。`,challenge:`切换到“弦”视图，把弦调成恰好能看到四个波腹。`,success:`四个波腹：这是 n = 4，第三泛音。它们之间有三个波节，波长 λ = 2 l / 4 = 50 cm，弦以 440 Hz 振动——是基频的四倍。这就是标准音 a¹。`,newTarget:``},aufbau:{title:`器材`,intro:`三个关于波叠加的虚拟实验：有两个点源的水波槽、一根弦、带一条缝的水波槽。`,items:[{name:`水波槽（干涉）`,text:`一个浅水槽，俯视。波峰显示为亮色，波谷为暗色。画面由计算机逐点计算两列圆形波之和。没有边缘反射，波以慢动作传播（约 8 cm/s，而不是约 20 cm/s）。`},{name:`小球 S₁ 和 S₂`,text:`支架上的两个小球，同步点水。间距 d 可在 20 cm 到 40 cm 之间设置，波长 λ 在 5 cm 到 20 cm 之间。波速保持不变：波长短的波对应振动更快的小球（c = λ · f）。`},{name:`测点 P 和测量线`,text:`一个小探测器，可以沿着横过水槽的一条线移动。数字表示 P 离中垂线多远（0 = 中间，正值在 S₂ 一侧）。图中画出 P 到两个小球的路径，并显示它们的波程差 Δs。当 Δs / λ 与整数或半整数相差不到 0.05 时，这个位置算作“相长”或“相消”，否则显示“介于两者之间”。`},{name:`弦（单弦琴）`,text:`一根 1.00 m 长的钢弦，两端通过共鸣箱上的两个琴桥固定。它的基频是 110 Hz，和吉他的 A 弦一样低。数字是选来方便计算的：弦上的波速为 c = 220 m/s。振幅画得大大放大了，而且是慢动作。`},{name:`分波`,text:`弦的前后画着合成驻波的两列波：向右传播的波（蓝色）和向左传播的波（红色）。在每个位置，弦（中间）的位移都是这两者之和。可以用开关把它们隐藏。`},{name:`带缝的挡板（衍射）`,text:`后缘的起波板产生平直的波前，射向中间开了一条缝的挡板。缝宽 b 以波长为单位设置（0.5 λ 到 10 λ），波长 λ 在 2 cm 到 4 cm 之间。这里的波也是慢动作（约 6 cm/s）。“明显 / 较弱 / 几乎没有”的划分是经验法则，不是自然规律。`}]},diagram:{title:`怎样画`,caption:`图解对应所选的视图，并跟着滑块变化。`,legend:[]},formeln:{title:`公式`,items:[{name:`相长（极大）`,formula:`Δs = k · λ`,note:`Δs 是波程差：一列波到所考察位置的路程比另一列长多少。k = 0、1、2、3…… 前提：两个波源同步振动。`,symbols:[{s:`Δs`,m:`两列波的波程差`},{s:`k`,m:`整数（0、1、2、3……）`},{s:`λ`,m:`波长`}]},{name:`相消（极小）`,formula:`Δs = (k + ½) · λ`,note:`一列波的路程比另一列多（或少）半个波长：波峰遇上波谷。k = 0、1、2、3……`,symbols:[]},{name:`叠加后的振幅`,formula:`A = 2 · A_{1} · |cos(π · Δs / λ)|`,note:`振幅都是 A₁ 的两列相同的波在波程差为 Δs 的位置相遇时的位移振幅：相长处为 2 · A₁，相消处为 0。`,symbols:[{s:`A`,m:`该处叠加的振幅`},{s:`A_{1}`,m:`单列波的振幅`},{s:`Δs`,m:`波程差`},{s:`λ`,m:`波长`}]},{name:`弦上的驻波`,formula:`λ_{n} = 2 l / n`,note:`两端都必须是波节，所以弦上只能容纳整数个半波长：l = n · λ / 2。相邻波节相距 λ / 2。`,symbols:[{s:`l`,m:`振动部分的弦长`},{s:`n`,m:`整数（1、2、3……）`},{s:`λ_{n}`,m:`第 n 个谐波的波长`}]},{name:`基频与泛音`,formula:`f_{n} = n · f_{1}`,note:`n = 1 是基频，n = 2 是第一泛音，依此类推。基频为 f₁ = c / (2 l)。弦上的波速 c 取决于弦的张力和质量，与 n 无关。`,symbols:[{s:`f_{n}`,m:`第 n 个谐波的频率`},{s:`f_{1}`,m:`基频`}]},{name:`波的普遍关系`,formula:`c = λ · f`,note:`对一切波都成立。c 不变时（同一个水槽、同一根弦），波长短的波频率高。`,symbols:[{s:`c`,m:`波速`},{s:`λ`,m:`波长`},{s:`f`,m:`频率`}]}]},columns:[`P 位置 cm`,`Δs cm`,`Δs / λ`,`叠加`],controls:{versuch:`视图`,abstand:`波源间距 d`,lambda:`波长 λ`,punkt:`测量线上的测点 P`,harmonische:`振动 n`,teilwellen:`显示分波`,spaltbreite:`缝宽 b`,lambdaB:`波长 λ`},ansichten:{interferenz:`干涉`,saite:`弦`,beugung:`衍射`},toene:{1:`基频（n = 1）`,2:`第 1 泛音（n = 2）`,3:`第 2 泛音（n = 3）`,4:`第 3 泛音（n = 4）`,5:`第 4 泛音（n = 5）`},kinds:{maximum:`相长`,minimum:`相消`,dazwischen:`介于两者之间`},beugungen:{deutlich:`明显`,schwach:`较弱`,kaum:`几乎没有`},readouts:{ds:`P 处的波程差 Δs`,verhaeltnis:`Δs / λ`,art:`P 处的叠加`,linien:`每侧的平静线条数`,lambdaS:`弦上的波长 λ`,f:`频率 f`,ton:`振动`,baeuche:`波腹数`,c:`弦上的 c = λ · f`,b:`缝宽 b`,verhaeltnisB:`b / λ`,beugung:`衍射`},labels:{s1:`S₁`,s2:`S₂`,d:`间距 d`,messlinie:`测量线`,stark:`强`,ruhig:`平静`,latte:`起波板`,wand:`带缝的挡板`,rechts:`向右的波`,links:`向左的波`,summe:`驻波（和）`,knoten:`波节`,bauch:`波腹`},dg:{interferenz:{zeilen:[`俯视图，与画面一致：波源在后，测量线在前。`,`圆：实线是波峰，虚线是波谷（相距 λ / 2）。`,`节线：波峰遇波谷，Δs / λ 为半整数。中线：Δs = 0。`],legend:[`波峰`,`波谷`,`节线`],mitte:`中垂线`,linien1:`平静线`,linien2:`每侧`,frage:[`只有 S₁ 在点水——S₂ 正要放下。`],start:[`俯视图，与画面一致：小球 S₁ 和 S₂，间距 d。`]},saite:{zeilen:[`后面：向右的波；中间：向左的波；前面：它们的和，`,`即驻波。驻波不向前移动，波节和波腹留在原地。`,`虚线：包络线（振幅）。相邻波节相距 λ / 2。`],legend:[`→ 向右`,`← 向左`,`和`,`包络线`],bauch:`波腹`,knoten:`波节`},beugung:{zeilen:[`缝里波前上的每一点都发出子波（惠更斯原理），`,`缝后所有子波相加，就是缝后的波。`,`虚线：几何阴影。`],legend:[`波前`,`子波`,`挡板`,`阴影`]}}}},P=s(o(),1),F=a(),We=`var(--amber)`,I=`var(--blue)`,Ge=`var(--red)`,L=`var(--ink)`,R=`var(--ink-3)`,Ke=`var(--surface-2)`,qe=`var(--line-strong)`,Je={fill:`var(--ink)`,fontSize:11,stroke:`var(--surface-2)`,strokeWidth:3,paintOrder:`stroke`};function Ye({zeilen:e,items:t}){let n=6,r=t.map(e=>{let t=n;return n+=e.label.length*5.4+28,{...e,left:t}});return(0,F.jsxs)(`g`,{children:[e.map((e,t)=>(0,F.jsx)(`text`,{x:6,y:186+t*13,fontSize:11,fill:`var(--ink-2)`,children:e},t)),(0,F.jsx)(`g`,{fontSize:10.5,children:r.map(e=>(0,F.jsxs)(`g`,{children:[(0,F.jsx)(`line`,{x1:e.left,x2:e.left+16,y1:224,y2:224,stroke:e.stroke,strokeWidth:2,strokeDasharray:e.dash}),(0,F.jsx)(`text`,{x:e.left+21,y:227.5,fill:`var(--ink-2)`,children:e.label})]},e.label))})]})}function Xe({d:e,lambda:t,punkt:n,t:r,frage:a,zeigen:o,zeigeP:s}){let l=i[ee(e=>e.lang)],u=(0,P.useId)().replace(/:/g,``),d=3.6,f=e=>8+(e-j.u0)*d,p=e=>2+(e-j.w0)*d,m=j.quelleW,h=[f(-e/2),p(m)],g=[f(e/2),p(m)],_=[f(n),p(j.messW)],v=j.messW-m,y=Math.hypot(v,n+e/2),b=Math.hypot(v,n-e/2),x=Math.abs(y-b),C=Se(x,t),w=y>1e-9?b/y:0,T=[_[0]+(h[0]-_[0])*w,_[1]+(h[1]-_[1])*w],te=Math.atan2(h[1]-_[1],h[0]-_[0]),E=Math.atan2(g[1]-_[1],g[0]-_[0]),D=b*d,ne=`M`+(_[0]+D*Math.cos(E)).toFixed(1)+` `+(_[1]+D*Math.sin(E)).toFixed(1)+` A`+D.toFixed(1)+` `+D.toFixed(1)+` 0 0 `+ +(te>E)+` `+T[0].toFixed(1)+` `+T[1].toFixed(1),re=Math.hypot(j.w1-m,j.u1-e/2),ie=Array.from({length:Math.floor(re/t)},(e,n)=>(n+1)*t),ae=Array.from({length:Math.floor(re/t+.5)},(e,n)=>(n+.5)*t),oe=(0,P.useMemo)(()=>{let n=[];for(let r=0;r<Ce(e,t);r++)for(let i of[-1,1]){let a=[];for(let n=m+.05;n<=j.w1;n+=.5){let o=we((r+.5)*t,e,n);if(o===null||o>j.u1-.3)break;a.push([f(o*i),p(n)])}a.length>1&&n.push(a.map(e=>e[0].toFixed(1)+`,`+e[1].toFixed(1)).join(` `))}return n},[e,t]),O=r.dg.interferenz,se=a?[h]:[h,g],A=a?O.frage:o?O.zeilen:O.start,ce=[{y:20,text:`s_{1} = `+S(y,`cm`,1,l),klasse:``},{y:36,text:`s_{2} = `+S(b,`cm`,1,l),klasse:``},{y:54,text:`Δs = `+S(x,`cm`,1,l),klasse:`dg-value`},{y:70,text:`d = `+S(e,`cm`,0,l),klasse:``},{y:86,text:`λ = `+S(t,`cm`,0,l),klasse:``}];return(0,F.jsxs)(`svg`,{className:`diagram`,viewBox:`0 0 340 232`,role:`img`,"aria-label":A.join(` `),children:[(0,F.jsx)(`defs`,{children:(0,F.jsx)(`clipPath`,{id:u,children:(0,F.jsx)(`rect`,{x:f(j.u0),y:p(j.w0),width:(j.u1-j.u0)*d,height:(j.w1-j.w0)*d})})}),(0,F.jsx)(`rect`,{x:f(j.u0),y:p(j.w0),width:(j.u1-j.u0)*d,height:(j.w1-j.w0)*d,fill:Ke,stroke:qe}),(0,F.jsxs)(`g`,{clipPath:`url(#`+u+`)`,fill:`none`,children:[se.map((e,t)=>(0,F.jsxs)(`g`,{children:[ae.map(t=>(0,F.jsx)(`circle`,{cx:e[0],cy:e[1],r:t*d,stroke:I,strokeWidth:.8,strokeDasharray:`4 3`,opacity:.8},`t`+t)),ie.map(t=>(0,F.jsx)(`circle`,{cx:e[0],cy:e[1],r:t*d,stroke:We,strokeWidth:.9,opacity:.85},`k`+t))]},t)),o&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`line`,{x1:f(0),x2:f(0),y1:p(m),y2:p(j.w1),stroke:L,strokeWidth:1.6,opacity:.9}),oe.map((e,t)=>(0,F.jsx)(`polyline`,{points:e,stroke:L,strokeWidth:1.4,strokeDasharray:`5 3`,opacity:.85},t))]}),s&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`line`,{x1:f(-28),x2:f(28),y1:p(j.messW),y2:p(j.messW),stroke:R,strokeWidth:1}),(0,F.jsx)(`path`,{d:ne,stroke:R,strokeWidth:1,strokeDasharray:`3 2`}),(0,F.jsx)(`line`,{x1:_[0],y1:_[1],x2:T[0],y2:T[1],stroke:R,strokeWidth:1.6}),(0,F.jsx)(`line`,{x1:_[0],y1:_[1],x2:g[0],y2:g[1],stroke:R,strokeWidth:1.6}),(0,F.jsx)(`line`,{x1:T[0],y1:T[1],x2:h[0],y2:h[1],stroke:We,strokeWidth:3.2,strokeLinecap:`round`})]})]}),se.map((e,t)=>(0,F.jsx)(`circle`,{cx:e[0],cy:e[1],r:3,fill:L},t)),(0,F.jsx)(`text`,{x:h[0]-8,y:h[1]-6,textAnchor:`end`,className:`dg-value`,fontSize:11,children:(0,F.jsx)(k,{text:`S_{1}`})}),!a&&(0,F.jsx)(`text`,{x:g[0]+8,y:g[1]-6,textAnchor:`start`,className:`dg-value`,fontSize:11,children:(0,F.jsx)(k,{text:`S_{2}`})}),!a&&!o&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`path`,{d:`M`+h[0].toFixed(1)+` `+(h[1]+9)+` V `+(h[1]+15)+` M`+g[0].toFixed(1)+` `+(g[1]+9)+` V `+(g[1]+15)+` M`+h[0].toFixed(1)+` `+(h[1]+12)+` H `+g[0].toFixed(1),fill:`none`,stroke:R,strokeWidth:1}),(0,F.jsx)(`text`,{x:(h[0]+g[0])/2,y:h[1]+28,textAnchor:`middle`,className:`dg-value`,...Je,children:`d = `+S(e,`cm`,0,l)})]}),o&&(0,F.jsx)(`text`,{x:f(0)+4,y:p(j.w1)-5,fontSize:10,fill:R,children:O.mitte}),s&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`circle`,{cx:_[0],cy:_[1],r:4,fill:`#ffffff`,stroke:L,strokeWidth:1.5}),(0,F.jsx)(`text`,{x:_[0]-6,y:_[1]-7,textAnchor:`end`,className:`dg-value`,fontSize:11,children:`P`}),(0,F.jsx)(`text`,{x:(_[0]+g[0])/2+6,y:(_[1]+g[1])/2,...Je,children:(0,F.jsx)(k,{text:`s_{2}`})}),(0,F.jsx)(`text`,{x:(_[0]+h[0])/2-6,y:(_[1]+h[1])/2,textAnchor:`end`,...Je,children:(0,F.jsx)(k,{text:`s_{1}`})}),(0,F.jsx)(`text`,{x:(T[0]+h[0])/2-7,y:(T[1]+h[1])/2,textAnchor:`end`,className:`dg-amber`,...Je,children:`Δs`}),(0,F.jsxs)(`g`,{fontSize:11,children:[ce.map(e=>(0,F.jsx)(`text`,{x:228,y:e.y,className:e.klasse,children:(0,F.jsx)(k,{text:e.text})},e.y)),(0,F.jsx)(`text`,{x:228,y:106,className:`dg-value`,children:(0,F.jsx)(k,{text:`Δs / λ = `+c(x/t,2,l)})}),(0,F.jsx)(`text`,{x:228,y:124,className:C===`maximum`?`dg-amber`:`dg-value`,fontSize:12,fontWeight:600,children:r.kinds[C]})]})]}),o&&(0,F.jsxs)(`g`,{fontSize:11,children:[(0,F.jsx)(`text`,{x:228,y:146,fill:`var(--ink-2)`,fontSize:10,children:O.linien1}),(0,F.jsx)(`text`,{x:228,y:159,fill:`var(--ink-2)`,fontSize:10,children:O.linien2+`: `+c(Ce(e,t),0,l)})]}),(0,F.jsx)(Ye,{zeilen:A,items:a?[]:o?[{label:O.legend[0]??``,stroke:We},{label:O.legend[1]??``,stroke:I,dash:`4 3`},{label:O.legend[2]??``,stroke:L,dash:`5 3`}]:[{label:O.legend[0]??``,stroke:We},{label:O.legend[1]??``,stroke:I,dash:`4 3`}]})]})}function Ze({n:e,t,zeit:n}){let r=i[ee(e=>e.lang)],a=e=>64+e/N.l*264,o={rechts:22,links:62,summe:122},s=(e,t)=>{let n=``;for(let r=0;r<=100;r++){let i=r/100*N.l;n+=(r===0?`M`:`L`)+a(i).toFixed(1)+` `+(t-e(i)/N.A*9).toFixed(1)}return n},c=t.dg.saite,l=Pe(e).filter(e=>e>1e-9&&e<N.l-1e-9),u=a(Fe(e)[0]??0),d=l[0]??N.l,f=l[1]??N.l,p=l.length>=2?a(d):a(0),m=l.length>=2?a(f):l.length===1?a(d):328,h=e=>`M`+(e-4)+` `+(o.summe+6)+` L`+e+` `+(o.summe-3)+` L`+(e+4)+` `+(o.summe+6)+` Z`;return(0,F.jsxs)(`svg`,{className:`diagram`,viewBox:`0 0 340 232`,role:`img`,"aria-label":c.zeilen.join(` `),children:[[o.rechts,o.links,o.summe].map(e=>(0,F.jsx)(`line`,{x1:61,x2:331,y1:e,y2:e,stroke:R,strokeWidth:.8},e)),(0,F.jsx)(`path`,{d:h(64)+h(328),fill:L}),(0,F.jsx)(`path`,{d:s(t=>Ie(t,e),o.summe),fill:`none`,stroke:R,strokeWidth:1,strokeDasharray:`4 3`}),(0,F.jsx)(`path`,{d:s(t=>-Ie(t,e),o.summe),fill:`none`,stroke:R,strokeWidth:1,strokeDasharray:`4 3`}),(0,F.jsx)(`path`,{d:s(t=>Re(t,n,e),o.rechts),fill:`none`,stroke:I,strokeWidth:1.6,strokeLinejoin:`round`}),(0,F.jsx)(`path`,{d:s(t=>ze(t,n,e),o.links),fill:`none`,stroke:Ge,strokeWidth:1.6,strokeLinejoin:`round`}),(0,F.jsx)(`path`,{d:s(t=>Be(t,n,e),o.summe),fill:`none`,stroke:L,strokeWidth:2.2,strokeLinejoin:`round`}),l.map(e=>(0,F.jsx)(`circle`,{cx:a(e),cy:o.summe,r:2.6,fill:Ke,stroke:L,strokeWidth:1.5},e)),(0,F.jsxs)(`g`,{fontSize:10.5,children:[(0,F.jsx)(`text`,{x:58,y:o.rechts-11,textAnchor:`end`,fill:I,fontWeight:600,children:c.legend[0]}),(0,F.jsx)(`text`,{x:58,y:o.links-11,textAnchor:`end`,fill:Ge,fontWeight:600,children:c.legend[1]}),(0,F.jsx)(`text`,{x:58,y:o.summe-21,textAnchor:`end`,className:`dg-value`,fontWeight:600,children:c.legend[2]}),(0,F.jsx)(`text`,{x:u,y:o.summe-22,textAnchor:`middle`,className:`dg-amber`,children:c.bauch}),(0,F.jsx)(`text`,{x:l.length>0?a(d):328,y:153,textAnchor:l.length>0?`middle`:`end`,fill:`var(--ink-2)`,children:c.knoten})]}),(0,F.jsx)(`path`,{d:`M`+p+` 158 V 164 M`+m+` 158 V 164 M`+p+` 161 H `+m,fill:`none`,stroke:R,strokeWidth:1}),(0,F.jsx)(`text`,{x:(p+m)/2,y:173,textAnchor:`middle`,fontSize:10.5,fill:`var(--ink-2)`,children:l.length===0?`λ / 2 = l`:`λ / 2`}),(0,F.jsx)(`text`,{x:328,y:173,textAnchor:`end`,fontSize:10.5,fill:`var(--ink-2)`,children:`l = `+S(1,`m`,2,r)}),(0,F.jsx)(Ye,{zeilen:c.zeilen,items:[{label:c.legend[0]??``,stroke:I},{label:c.legend[1]??``,stroke:Ge},{label:c.legend[2]??``,stroke:L},{label:c.legend[3]??``,stroke:R,dash:`4 3`}]})]})}function Qe({lambda:e,b:t,verhaeltnis:n,t:r}){let a=i[ee(e=>e.lang)],o=(0,P.useId)().replace(/:/g,``),s=3.8,l=e=>79+(e-M.u0)*s,u=e=>4+(e-M.w0)*s,d=M.wandW,f=(0,P.useMemo)(()=>ke(e,t),[e,t]),p=(0,P.useMemo)(()=>Me(f,e).map(e=>e.map(e=>l(e.u).toFixed(1)+`,`+u(e.w).toFixed(1)).join(` `)),[f,e]),m=Math.min(13,Math.max(3,Math.floor(t/(e/2))+1)),h=Array.from({length:m},(e,n)=>-t/2+t*n/(m-1)),g=[1,2,3,4,5,6].map(t=>t*e).filter(e=>e<=M.w1-d+3),_=h.flatMap(e=>g.map(t=>`M`+(l(e)-t*s).toFixed(1)+` `+u(d).toFixed(1)+` A`+(t*s).toFixed(1)+` `+(t*s).toFixed(1)+` 0 0 0 `+(l(e)+t*s).toFixed(1)+` `+u(d).toFixed(1))).join(` `),v=l(-t/2)-l(M.u0),y=l(M.u1)-l(t/2),b=je(n),x=r.dg.beugung,C=u(d),w=l(M.u1)+5;return(0,F.jsxs)(`svg`,{className:`diagram`,viewBox:`0 0 340 232`,role:`img`,"aria-label":x.zeilen.join(` `),children:[(0,F.jsx)(`defs`,{children:(0,F.jsx)(`clipPath`,{id:o,children:(0,F.jsx)(`rect`,{x:l(M.u0),y:u(M.w0),width:(M.u1-M.u0)*s,height:(M.w1-M.w0)*s})})}),(0,F.jsx)(`rect`,{x:l(M.u0),y:u(M.w0),width:(M.u1-M.u0)*s,height:(M.w1-M.w0)*s,fill:Ke,stroke:qe}),(0,F.jsxs)(`g`,{clipPath:`url(#`+o+`)`,fill:`none`,children:[(0,F.jsx)(`line`,{x1:l(M.u0)+2,x2:l(M.u1)-2,y1:u(M.w0+.7),y2:u(M.w0+.7),stroke:`var(--ink-2)`,strokeWidth:3,strokeLinecap:`round`}),(0,F.jsx)(`path`,{d:_,stroke:I,strokeWidth:.7,opacity:.55}),p.map((e,t)=>(0,F.jsx)(`polyline`,{points:e,stroke:We,strokeWidth:1.3},t))]}),v>.5&&(0,F.jsx)(`rect`,{x:l(M.u0),y:C-2.5,width:v,height:5,fill:L}),y>.5&&(0,F.jsx)(`rect`,{x:l(t/2),y:C-2.5,width:y,height:5,fill:L}),h.map(e=>(0,F.jsx)(`circle`,{cx:l(e),cy:C,r:1.8,fill:I},e)),[-1,1].map(e=>t/2<=M.u1?(0,F.jsx)(`line`,{x1:l(e*t/2),x2:l(e*t/2),y1:C,y2:u(M.w1),stroke:R,strokeWidth:1,strokeDasharray:`4 3`},e):null),(0,F.jsx)(`path`,{d:`M`+l(-t/2).toFixed(1)+` `+(C-6)+` V `+(C-10)+` M`+l(t/2).toFixed(1)+` `+(C-6)+` V `+(C-10)+` M`+l(-t/2).toFixed(1)+` `+(C-8)+` H `+l(t/2).toFixed(1),fill:`none`,stroke:L,strokeWidth:1}),(0,F.jsx)(`text`,{x:l(0),y:C-12,textAnchor:`middle`,className:`dg-value`,...Je,children:`b`}),(0,F.jsx)(`text`,{x:l(M.u0)+5,y:u(M.w0)+12,...Je,children:r.labels.latte}),(0,F.jsxs)(`g`,{fontSize:11,children:[(0,F.jsx)(`text`,{x:4,y:C-4,fill:`var(--ink-2)`,fontSize:10,children:x.legend[2]}),(0,F.jsx)(`text`,{x:4,y:C+10,className:`dg-value`,children:(0,F.jsx)(k,{text:`b / λ = `+c(n,2,a)})}),(0,F.jsx)(`text`,{x:w,y:C-4,className:`dg-value`,children:(0,F.jsx)(k,{text:`λ = `+S(e,`cm`,1,a)})}),(0,F.jsx)(`text`,{x:w,y:C+10,className:`dg-value`,children:(0,F.jsx)(k,{text:`b = `+S(t,`cm`,1,a)})}),(0,F.jsx)(`text`,{x:w,y:C+28,fill:`var(--ink-2)`,fontSize:10,children:r.readouts.beugung}),(0,F.jsx)(`text`,{x:w,y:C+41,className:b===`deutlich`?`dg-amber`:`dg-value`,fontSize:12,fontWeight:600,children:r.beugungen[b]})]}),(0,F.jsx)(Ye,{zeilen:x.zeilen,items:[{label:x.legend[0]??``,stroke:We},{label:x.legend[1]??``,stroke:I},{label:x.legend[2]??``,stroke:L},{label:x.legend[3]??``,stroke:R,dash:`4 3`}]})]})}function $e({params:e,t,live:n,step:r,sub:i=0}){let a=r<T.VERSUCH,o=!a&&(r!==T.VERSUCH||i!==0),s=o&&(r>T.VERSUCH||i>=2);return e.versuch===`saite`?(0,F.jsx)(Ze,{n:Number(e.harmonische),t,zeit:n.t??0}):e.versuch===`beugung`?(0,F.jsx)(Qe,{lambda:e.lambdaB,b:Oe(e.lambdaB,e.spaltbreite),verhaeltnis:e.spaltbreite,t}):(0,F.jsx)(Xe,{d:e.abstand,lambda:e.lambda,punkt:e.punkt,t,frage:a,zeigen:o,zeigeP:s})}var et=new n,tt=new E,nt=class extends re{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new u([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new u([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new t(n,6,1);return this.setAttribute(`instanceStart`,new p(r,3,0)),this.setAttribute(`instanceEnd`,new p(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new t(n,6,1);return this.setAttribute(`instanceColorStart`,new p(r,3,0)),this.setAttribute(`instanceColorEnd`,new p(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new r(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new n);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),et.setFromBufferAttribute(t),this.boundingBox.union(et))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new x),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)tt.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(tt)),tt.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(tt));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};d.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},te.line={uniforms:ne.merge([d.common,d.fog,d.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var rt=class extends y{constructor(e){super({type:`LineMaterial`,uniforms:ne.clone(te.line.uniforms),vertexShader:te.line.vertexShader,fragmentShader:te.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},it=new f,at=new E,ot=new E,z=new f,B=new f,V=new f,st=new E,ct=new l,H=new m,lt=new E,ut=new n,dt=new x,U=new f,W,G;function ft(e,t,n){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=G/n.width,U.y=G/n.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function pt(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){H.start.fromBufferAttribute(i,r),H.end.fromBufferAttribute(a,r),H.applyMatrix4(n);let o=new E,s=new E;W.distanceSqToSegment(H.start,H.end,s,o),s.distanceTo(o)<G*.5&&t.push({point:s,pointOnLine:o,distance:W.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function mt(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;W.at(1,V),V.w=1,V.applyMatrix4(t.matrixWorldInverse),V.applyMatrix4(r),V.multiplyScalar(1/V.w),V.x*=i.x/2,V.y*=i.y/2,V.z=0,st.copy(V),ct.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(z.fromBufferAttribute(s,t),B.fromBufferAttribute(c,t),z.w=1,B.w=1,z.applyMatrix4(ct),B.applyMatrix4(ct),z.z>u&&B.z>u)continue;if(z.z>u){let e=z.z-B.z,t=(z.z-u)/e;z.lerp(B,t)}else if(B.z>u){let e=B.z-z.z,t=(B.z-u)/e;B.lerp(z,t)}z.applyMatrix4(r),B.applyMatrix4(r),z.multiplyScalar(1/z.w),B.multiplyScalar(1/B.w),z.x*=i.x/2,z.y*=i.y/2,B.x*=i.x/2,B.y*=i.y/2,H.start.copy(z),H.start.z=0,H.end.copy(B),H.end.z=0;let o=H.closestPointToPointParameter(st,!0);H.at(o,lt);let l=h.lerp(z.z,B.z,o),d=l>=-1&&l<=1,f=st.distanceTo(lt)<G*.5;if(d&&f){H.start.fromBufferAttribute(s,t),H.end.fromBufferAttribute(c,t),H.start.applyMatrix4(a),H.end.applyMatrix4(a);let r=new E,i=new E;W.distanceSqToSegment(H.start,H.end,i,r),n.push({point:i,pointOnLine:r,distance:W.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var ht=class extends e{constructor(e=new nt,t=new rt({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,n=e.attributes.instanceStart,r=e.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let e=0,t=0,a=n.count;e<a;e++,t+=2)at.fromBufferAttribute(n,e),ot.fromBufferAttribute(r,e),i[t]=t===0?0:i[t-1],i[t+1]=i[t]+at.distanceTo(ot);let a=new t(i,2,1);return e.setAttribute(`instanceDistanceStart`,new p(a,1,0)),e.setAttribute(`instanceDistanceEnd`,new p(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;W=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;G=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),dt.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?G*.5:ft(r,Math.max(r.near,dt.distanceToPoint(W.origin)),s.resolution),dt.radius+=c,W.intersectsSphere(dt)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ut.copy(o.boundingBox).applyMatrix4(a);let l;l=n?G*.5:ft(r,Math.max(r.near,ut.distanceToPoint(W.origin)),s.resolution),ut.expandByScalar(l),W.intersectsBox(ut)!==!1&&(n?pt(this,t):mt(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(it),this.material.uniforms.resolution.value.set(it.z,it.w))}},gt=class extends nt{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let r=0;r<t;r++)n[6*r]=e[r].x,n[6*r+1]=e[r].y,n[6*r+2]=e[r].z||0,n[6*r+3]=e[r+1].x,n[6*r+4]=e[r+1].y,n[6*r+5]=e[r+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},_t=class extends ht{constructor(e=new gt,t=new rt({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},vt=19.4,yt=`#f1eee6`;function bt({w:e,d:t}){return(0,F.jsxs)(`group`,{children:[(0,F.jsxs)(`mesh`,{position:[0,16.6,0],castShadow:!0,receiveShadow:!0,children:[(0,F.jsx)(`boxGeometry`,{args:[e,2,t]}),(0,F.jsx)(`meshStandardMaterial`,{color:`#8f7250`,roughness:.75})]}),[-1,1].flatMap(n=>[-1,1].map(r=>(0,F.jsxs)(`mesh`,{position:[n*(e/2-5),7.8,r*(t/2-5)],castShadow:!0,children:[(0,F.jsx)(`boxGeometry`,{args:[3.4,15.6,3.4]}),(0,F.jsx)(`meshStandardMaterial`,{color:w.steelDark,metalness:.4,roughness:.5})]},`${n}${r}`)))]})}var K=1.5,xt=-3,St=(j.w0+j.w1)/2,q=(e,t,n)=>[t*K,n,(e-St)*K+xt],J=q(j.quelleW,0,0)[2],Y=q(j.messW,0,0)[2];function Ct(e,t){let n=[];for(let r=0;r<Ce(e,t);r++)for(let i of[-1,1]){let a=[];for(let n=j.quelleW+.05;n<=j.w1;n+=.5){let o=we((r+.5)*t,e,n);if(o===null||o>j.u1-.3)break;a.push(q(n,i*o,19.7))}a.length>1&&n.push(a)}return n}function wt(e,t){let n=6;for(let r=0;r<Ce(e,t);r++){let i=we((r+.5)*t,e,22);if(i===null||i>j.u1-1||(n=i,i*K>=16))break}return n}function Tt({d:e,omega:t,sim:n,autoRun:r,single:i}){let a=(0,P.useRef)(null),o=(0,P.useRef)(0),s=r||!!n?.running;C({running:s,speed:n?.speed??1,reset:n?.reset??0,step:e=>{o.current+=t*e},onReset:()=>{o.current=0}}),D(()=>{a.current&&(a.current.position.y=vt+.9*Math.cos(o.current))});let c=e/2*K,l={color:w.steelDark,metalness:.4,roughness:.5};return(0,F.jsxs)(`group`,{children:[[-1,1].map(e=>(0,F.jsxs)(`mesh`,{position:[e*(c+6),26.5,J],castShadow:!0,children:[(0,F.jsx)(`boxGeometry`,{args:[1.6,35.4-17.6,1.6]}),(0,F.jsx)(`meshStandardMaterial`,{...l})]},e)),(0,F.jsxs)(`mesh`,{position:[0,35.4,J],castShadow:!0,children:[(0,F.jsx)(`boxGeometry`,{args:[2*c+13.6,1.8,1.8]}),(0,F.jsx)(`meshStandardMaterial`,{...l})]}),(0,F.jsx)(`group`,{ref:a,position:[0,vt,J],children:[-c,c].map((e,t)=>{let n=i&&t===1?9:0;return(0,F.jsxs)(`group`,{position:[e,n,0],children:[(0,F.jsxs)(`mesh`,{position:[0,(16-n)/2,0],children:[(0,F.jsx)(`cylinderGeometry`,{args:[.28,.28,16-n,10]}),(0,F.jsx)(`meshStandardMaterial`,{color:w.steel,metalness:.5,roughness:.4})]}),(0,F.jsxs)(`mesh`,{castShadow:!0,children:[(0,F.jsx)(`sphereGeometry`,{args:[1.3,20,16]}),(0,F.jsx)(`meshStandardMaterial`,{color:yt,roughness:.4})]})]},t)})})]})}function Et({params:e,update:t,t:n,locale:r,sim:i,frage:a,zeigen:o,zeigeP:s}){let l=e.abstand,u=e.lambda,d=(0,P.useMemo)(()=>Te(l,u,a),[l,u,a]),f=(0,P.useMemo)(()=>o?Ct(l,u):[],[l,u,o]),p=ce({planeY:vt,value:()=>e.punkt,apply:e=>t({punkt:e}),map:e=>e.x/K,clamp:pe,step:me}),m=l/2*K,h=e.punkt*K,g=be(e.punkt,l),_=Se(g,u),v=wt(l,u),y=(0,P.useMemo)(()=>[[[h,19.799999999999997,Y],[-m,19.799999999999997,J]],[[h,19.799999999999997,Y],[m,19.799999999999997,J]]],[h,m]),x=[];for(let e=-25;e<=25;e+=5)x.push([e*K,19.65,Y]);return(0,F.jsxs)(`group`,{children:[(0,F.jsx)(bt,{w:106,d:86}),(0,F.jsx)(`group`,{"rotation-y":-Math.PI/2,"position-z":xt,children:(0,F.jsx)(se,{field:d,lambda:u,omega:Ee(u),scale:K,y:vt,sim:i,autoRun:a,paddle:!1})}),(0,F.jsx)(Tt,{d:l,omega:Ee(u),sim:i,autoRun:a,single:a}),o&&(0,F.jsxs)(F.Fragment,{children:[f.map((e,t)=>(0,F.jsx)(A,{points:e,color:yt,lineWidth:1.3,dashed:!0,dashSize:1.6,gapSize:1.6,transparent:!0,opacity:.7},t)),(0,F.jsx)(A,{points:[q(j.quelleW+.5,0,19.7),q(j.w1-.5,0,19.7)],color:w.amberHot,lineWidth:1.6,dashed:!0,dashSize:2,gapSize:1.6,transparent:!0,opacity:.75})]}),s&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`mesh`,{position:[0,19.65,Y],children:[(0,F.jsx)(`boxGeometry`,{args:[2*pe[1]*K,.1,.4]}),(0,F.jsx)(`meshBasicMaterial`,{color:yt,transparent:!0,opacity:.8,toneMapped:!1})]}),x.map((e,t)=>(0,F.jsxs)(`mesh`,{position:e,children:[(0,F.jsx)(`boxGeometry`,{args:[.18,.1,t%2==1?2.2:1.3]}),(0,F.jsx)(`meshBasicMaterial`,{color:yt,transparent:!0,opacity:.8,toneMapped:!1})]},t)),y.map((e,t)=>(0,F.jsx)(A,{points:e,color:yt,lineWidth:1.4,transparent:!0,opacity:.65},t)),(0,F.jsxs)(`group`,{position:[h,19.849999999999998,Y],onPointerDown:p.onPointerDown,onPointerMove:p.onPointerMove,onPointerUp:p.onPointerUp,onPointerCancel:p.onPointerCancel,onPointerOver:p.onPointerOver,onPointerOut:p.onPointerOut,children:[(0,F.jsxs)(`mesh`,{"rotation-x":-Math.PI/2,children:[(0,F.jsx)(`ringGeometry`,{args:[1.5,2.3,32]}),(0,F.jsx)(`meshBasicMaterial`,{color:_===`maximum`?w.amberHot:`#ffffff`,toneMapped:!1,side:2})]}),(0,F.jsxs)(`mesh`,{"rotation-x":-Math.PI/2,children:[(0,F.jsx)(`circleGeometry`,{args:[4,24]}),(0,F.jsx)(`meshBasicMaterial`,{transparent:!0,opacity:0,depthWrite:!1})]})]})]}),(0,F.jsx)(b,{position:[-m,40.4,J],children:n.labels.s1}),(0,F.jsx)(b,{position:[m,40.4,J],children:n.labels.s2}),(0,F.jsx)(b,{position:[-(m+6)-15,25.4,J],tone:`value`,children:`${n.labels.d}: ${S(l,`cm`,0,r)}`}),o&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(b,{position:q(21,0,22.9),tone:`amber`,minor:!0,children:n.labels.stark}),(0,F.jsx)(b,{position:q(22,v,22.9),tone:`ghost`,minor:!0,children:n.labels.ruhig})]}),s&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(b,{position:q(j.messW,-31.5,22.4),minor:!0,children:n.labels.messlinie}),(0,F.jsx)(b,{position:[h,26.4,Y-4],tone:`value`,children:`P:  Δs = ${S(g,`cm`,1,r)}`}),(0,F.jsx)(b,{position:[h,28.4,Y-20],tone:_===`maximum`?`amber`:_===`minimum`?`ghost`:`default`,children:`${c(g/u,2,r)} λ · ${n.kinds[_]}`})]})]})}var Dt=32.4,X=-N.l/2,Ot=-9,kt=0,Z=9,At=100;function jt({art:e,n:t,timeRef:n,z:r,colour:i,width:a,opacity:o}){let s=g(e=>e.size),c=(0,P.useMemo)(()=>{let e=new gt;e.setPositions(Array(303).fill(0));let t=new rt({color:i,linewidth:a});t.transparent=!0,t.opacity=o,t.depthWrite=!1;let n=new _t(e,t);return n.frustumCulled=!1,n},[i,a,o]);(0,P.useEffect)(()=>{c.material.resolution.set(s.width,s.height)},[c,s.width,s.height]),(0,P.useEffect)(()=>()=>{c.geometry.dispose(),c.material.dispose()},[c]);let l=(0,P.useMemo)(()=>Array(303).fill(0),[]);return D(()=>{let r=n.current;for(let n=0;n<=At;n++){let i=n/At*N.l,a=e===`rechts`?Re(i,r,t):e===`links`?ze(i,r,t):Be(i,r,t);l[n*3]=X+i,l[n*3+1]=Dt+a}c.geometry.setPositions(l)}),(0,F.jsx)(`primitive`,{object:c,"position-z":r})}function Mt({params:e,t,locale:n,live:r,sim:i}){let a=Number(e.harmonische),o=Ne(a),s=(0,P.useRef)(0);C({running:!!i?.running,speed:i?.speed??1,reset:i?.reset??0,step:e=>{s.current+=e,r.current.t=s.current},onReset:()=>{s.current=0,r.current.t=0}}),(0,P.useLayoutEffect)(()=>{r.current.t=s.current},[r]);let c=(0,P.useMemo)(()=>{let e=[],t=[];for(let n=0;n<=At;n++){let r=n/At*N.l,i=Ie(r,a);e.push([X+r,Dt+i,Z]),t.push([X+r,Dt-i,Z])}return[e,t]},[a]),l=(0,P.useMemo)(()=>Pe(a).filter(e=>e>1e-9&&e<N.l-1e-9),[a]),u=X+(Fe(a)[0]??0),d=X+(l[l.length-1]??N.l);return(0,F.jsxs)(`group`,{children:[(0,F.jsx)(bt,{w:132,d:56}),(0,F.jsxs)(`mesh`,{position:[0,19,0],castShadow:!0,receiveShadow:!0,children:[(0,F.jsx)(`boxGeometry`,{args:[114,6,30]}),(0,F.jsx)(`meshStandardMaterial`,{color:`#a9743f`,roughness:.6})]}),(0,F.jsxs)(`mesh`,{position:[0,22.05,0],children:[(0,F.jsx)(`boxGeometry`,{args:[114,.1,30]}),(0,F.jsx)(`meshStandardMaterial`,{color:`#c9975c`,roughness:.5})]}),[-1,1].map(e=>(0,F.jsxs)(`mesh`,{position:[e*N.l/2,27,0],castShadow:!0,children:[(0,F.jsx)(`boxGeometry`,{args:[2.4,10,24]}),(0,F.jsx)(`meshStandardMaterial`,{color:w.steelDark,metalness:.5,roughness:.45})]},e)),c.map((e,t)=>(0,F.jsx)(A,{points:e,color:`#ffffff`,lineWidth:1.7,dashed:!0,dashSize:1.6,gapSize:1.6,transparent:!0,opacity:.9},t)),e.teilwellen&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(jt,{art:`rechts`,n:a,timeRef:s,z:Ot,colour:`#4f9be8`,width:3,opacity:.9}),(0,F.jsx)(jt,{art:`links`,n:a,timeRef:s,z:kt,colour:`#e8584a`,width:3,opacity:.9})]}),(0,F.jsx)(jt,{art:`summe`,n:a,timeRef:s,z:Z,colour:w.amberHot,width:4.5,opacity:1}),l.map(e=>(0,F.jsxs)(`mesh`,{position:[X+e,Dt,Z],children:[(0,F.jsx)(`sphereGeometry`,{args:[.8,16,12]}),(0,F.jsx)(`meshBasicMaterial`,{color:`#ffffff`,toneMapped:!1})]},e)),e.teilwellen&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(b,{position:[X-12,Dt,Ot],minor:!0,children:t.labels.rechts}),(0,F.jsx)(b,{position:[X-12,Dt,kt],minor:!0,children:t.labels.links})]}),(0,F.jsx)(b,{position:[X+N.l,37,Z],minor:!0,children:t.labels.summe}),(0,F.jsx)(b,{position:[6,47,Z],tone:`value`,children:`λ = ${S(o.lambdaCm,`cm`,1,n)}`}),(0,F.jsx)(b,{position:[50,47,Z],tone:`value`,children:`f = ${S(o.fHz,`Hz`,0,n)}`}),(0,F.jsx)(b,{position:[0,17,28],tone:`value`,minor:!0,children:`l = ${S(1,`m`,2,n)}`}),(0,F.jsx)(b,{position:[u,18,12],tone:`amber`,minor:!0,children:t.labels.bauch}),(0,F.jsx)(b,{position:[d,l.length>0?14:24,Z],tone:`ghost`,minor:!0,children:t.labels.knoten})]})}var Nt=1.6,Pt=-2,Ft=(M.w0+M.w1)/2,It=(e,t,n)=>[t*Nt,n,(e-Ft)*Nt+Pt];function Lt({params:e,t,locale:n,sim:r,frage:i}){let a=Oe(e.lambdaB,e.spaltbreite),o=(0,P.useMemo)(()=>ke(e.lambdaB,a),[e.lambdaB,a]),s=je(e.spaltbreite);return(0,F.jsxs)(`group`,{children:[(0,F.jsx)(bt,{w:92,d:80}),(0,F.jsx)(`group`,{"rotation-y":-Math.PI/2,"position-z":Pt,children:(0,F.jsx)(se,{field:o,lambda:e.lambdaB,omega:Ae(e.lambdaB),scale:Nt,y:vt,sim:r,autoRun:i,wall:{x:M.wandW,slits:[[-a/2,a/2]]}})}),(0,F.jsx)(b,{position:It(M.w0+1,-20,25.4),minor:!0,children:t.labels.latte}),(0,F.jsx)(b,{position:It(M.wandW,29,25.4),tone:`ghost`,minor:!0,children:t.labels.wand}),(0,F.jsx)(b,{position:It(M.wandW,29,31.9),tone:`value`,children:`b = ${S(a,`cm`,1,n)}`}),(0,F.jsx)(b,{position:It(18,19,24.4),tone:s===`deutlich`?`amber`:`ghost`,children:t.beugungen[s]})]})}var Rt=(0,P.memo)(function({params:e,update:t,t:n,step:r,sub:a,live:o,sim:s}){let c=i[ee(e=>e.lang)],l=r<T.VERSUCH,u=!l&&(r!==T.VERSUCH||a!==0),d=u&&(r>T.VERSUCH||a>=2);return(0,F.jsxs)(`group`,{children:[(0,F.jsx)(v,{position:[40,150,90],intensity:2.4,extent:150}),e.versuch===`interferenz`&&(0,F.jsx)(Et,{params:e,update:t,t:n,locale:c,sim:s,frage:l,zeigen:u,zeigeP:d}),e.versuch===`saite`&&(0,F.jsx)(Mt,{params:e,t:n,locale:c,live:o,sim:s}),e.versuch===`beugung`&&(0,F.jsx)(Lt,{params:e,t:n,locale:c,sim:s,frage:l})]})}),Q=e=>e.versuch===`interferenz`,$=e=>e.versuch===`saite`,zt=e=>e.versuch===`beugung`,Bt={id:`stehende-wellen`,defaultParams:ue,camera:{position:[9,123,120],target:[0,17,0],minDistance:60,maxDistance:520,fitAspect:1.7},controls:[{kind:`segment`,key:`versuch`,label:e=>e.controls.versuch,options:[{value:`interferenz`,label:e=>e.ansichten.interferenz},{value:`saite`,label:e=>e.ansichten.saite},{value:`beugung`,label:e=>e.ansichten.beugung}],gate:{step:T.VERSUCH,sub:3}},{kind:`slider`,key:`abstand`,min:de[0],max:de[1],step:2,unit:`cm`,digits:0,label:e=>e.controls.abstand,gate:{step:T.VERSUCH,sub:0},showIf:Q},{kind:`slider`,key:`lambda`,min:fe[0],max:fe[1],step:1,unit:`cm`,digits:0,label:e=>e.controls.lambda,gate:{step:T.VERSUCH,sub:1},showIf:Q},{kind:`slider`,key:`punkt`,min:pe[0],max:pe[1],step:me,unit:`cm`,digits:1,label:e=>e.controls.punkt,gate:{step:T.VERSUCH,sub:2},showIf:Q},{kind:`segment`,key:`harmonische`,label:e=>e.controls.harmonische,options:le.map(e=>({value:e,label:()=>`n = `+e})),gate:{step:T.VERSUCH,sub:3},showIf:$},{kind:`toggle`,key:`teilwellen`,label:e=>e.controls.teilwellen,gate:{step:T.VERSUCH,sub:3},showIf:$},{kind:`slider`,key:`spaltbreite`,min:he[0],max:he[1],step:ge,unit:`λ`,digits:2,label:e=>e.controls.spaltbreite,gate:{step:T.VERSUCH,sub:4},showIf:zt},{kind:`slider`,key:`lambdaB`,min:_e[0],max:_e[1],step:ve,unit:`cm`,digits:1,label:e=>e.controls.lambdaB,gate:{step:T.VERSUCH,sub:4},showIf:zt}],readouts:[{id:`linien`,label:e=>e.readouts.linien,value:e=>Ce(e.abstand,e.lambda),unit:``,digits:0,showIf:Q,gate:{step:T.VERSUCH,sub:1}},{id:`ds`,label:e=>e.readouts.ds,value:e=>be(e.punkt,e.abstand),unit:`cm`,digits:1,showIf:Q,gate:{step:T.VERSUCH,sub:2}},{id:`verhaeltnis`,label:e=>e.readouts.verhaeltnis,value:e=>be(e.punkt,e.abstand)/e.lambda,unit:``,digits:2,showIf:Q,gate:{step:T.VERSUCH,sub:2}},{id:`art`,label:e=>e.readouts.art,text:(e,t,n)=>n.kinds[Se(be(e.punkt,e.abstand),e.lambda)],wide:!0,showIf:Q,gate:{step:T.VERSUCH,sub:2}},{id:`lambdaS`,label:e=>e.readouts.lambdaS,value:e=>Ne(Number(e.harmonische)).lambdaCm,unit:`cm`,digits:1,showIf:$,gate:{step:T.VERSUCH,sub:3}},{id:`f`,label:e=>e.readouts.f,value:e=>Ne(Number(e.harmonische)).fHz,unit:`Hz`,digits:0,showIf:$,gate:{step:T.VERSUCH,sub:3}},{id:`ton`,label:e=>e.readouts.ton,text:(e,t,n)=>n.toene[e.harmonische],wide:!0,showIf:$,gate:{step:T.VERSUCH,sub:3}},{id:`baeuche`,label:e=>e.readouts.baeuche,value:e=>Ne(Number(e.harmonische)).baeuche,unit:``,digits:0,showIf:$,gate:{step:T.VERSUCH,sub:3}},{id:`c`,label:e=>e.readouts.c,value:e=>Ne(Number(e.harmonische)).cMs,unit:`m/s`,digits:0,showIf:$,gate:{step:T.VERSUCH,sub:3}},{id:`b`,label:e=>e.readouts.b,value:e=>Oe(e.lambdaB,e.spaltbreite),unit:`cm`,digits:1,showIf:zt,gate:{step:T.VERSUCH,sub:4}},{id:`verhaeltnisB`,label:e=>e.readouts.verhaeltnisB,value:e=>e.spaltbreite,unit:`λ`,digits:2,showIf:zt,gate:{step:T.VERSUCH,sub:4}},{id:`beugung`,label:e=>e.readouts.beugung,text:(e,t,n)=>n.beugungen[je(e.spaltbreite)],wide:!0,showIf:zt,gate:{step:T.VERSUCH,sub:4}}],capture:{row:(e,t,n)=>Ve(e,n.kinds),digits:[1,1,2],enabled:Q,hint:(e,t,n)=>Q(e)?``:n.messung.hintAnsicht,min:4},challenge:{solved:He},sim:{},Scene:Rt,Diagram:$e,texts:Ue};export{Bt as default};