// Kapitel 4: Aufgaben (Wahr/Falsch) und Multiple Choice. Format siehe README.
AUFGABEN.push(
{"id":"p250117-6","src":"Prüfung 17.1.2025 · Frage 6","sec":"4.8",
 "stem":"Sei $V$ ein Vektorraum, $S\\subseteq V$ und $T\\coloneqq \\{f\\in V^{*}\\mid \\forall s\\in S\\;\\allowbreak (f(s)=0)\\}$.",
 "s":[
  {"t":"$T$ ist ein Unterraum des $V^{*}$.","a":1,"w":"Die Nullform liegt in $T$. Für $f,g\\in T$ und $s\\in S$ ist $(f+g)(s)=0+0=0$ und $(\\lambda f)(s)=\\lambda\\cdot0=0$. Also ist $T$ ein Unterraum. $T$ heißt der Annullator von $S$.","h":"Seien $f,g\\in T$. Welchen Wert hat $f+g$ auf $s\\in S$?"},
  {"t":"Die Dimension von $T$ ist kleiner als jene von $[S]$.","a":0,"w":"Je kleiner $S$ ist, desto größer ist $T$.\nGegenbeispiel: $S=\\{0\\}$. Dann ist $\\dim[S]=0$, und keine Dimension ist kleiner als 0. Tatsächlich ist hier $T=V^*$.","h":"Probiere ein sehr kleines $S$."},
  {"t":"Ist $T$ ein Unterraum des $V^{*}$, so gilt $[S]=S$.","a":0,"w":"$T$ ist immer ein Unterraum, egal wie $S$ aussieht. Daraus folgt also nichts über $S$.\nGegenbeispiel: $S=\\{v\\}$ mit $v\\ne0$. $S$ enthält 0 nicht, also ist $[S]\\ne S$.","h":"$T$ ist immer ein Unterraum. Sagt das etwas über $S$ aus?"}
 ]},
{"id":"p250117-10","src":"Prüfung 17.1.2025 · Frage 10","sec":"4.3",
 "stem":"Sei $V$ ein Vektorraum, $B$ eine Basis von $V$ und $B^{*}\\subseteq V^{*}$ die Menge der zu $B$ gehörigen Koordinatenformen. Sei $f\\in V^{*}$ und $U\\coloneqq \\{b\\in B\\mid f(b)=0\\}$.",
 "s":[
  {"t":"$U$ ist ein Unterraum von $V$.","a":0,"w":"$U$ besteht nur aus Basisvektoren. Der Nullvektor ist nie Teil einer Basis, also fehlt er in $U$. Ohne Nullvektor ist $U$ kein Unterraum.","h":"Kann der Nullvektor in einer Basis liegen?"},
  {"t":"Hat $[U]$ ein endlichdimensionales Komplement in $V$, so gilt $f\\in [B^{*}]$.","a":1,"w":"$[B\\setminus U]$ ist ein Komplement von $[U]$. Alle Komplemente haben dieselbe Dimension, also ist $B\\setminus U$ endlich. $f$ ist daher nur auf endlich vielen Basisvektoren ungleich 0. Damit ist $f=\\sum_{b\\in B\\setminus U}f(b)\\,b^*$ eine endliche Summe, denn beide Seiten stimmen auf der Basis überein.","h":"$[B\\setminus U]$ ist ein Komplement von $[U]$. Auf wie vielen Basisvektoren ist $f$ also ungleich 0?"},
  {"t":"Ist $U$ endlich, so gilt $f\\in [B^{*}]$.","a":0,"w":"Eine Linearkombination von Koordinatenformen ist nur auf endlich vielen Basisvektoren ungleich 0.\nGegenbeispiel: $B$ sei unendlich und $f(b)=1$ für alle $b\\in B$. Dann ist $U=\\emptyset$ endlich, aber $f$ ist auf unendlich vielen Basisvektoren ungleich 0. Also liegt $f$ nicht in $[B^*]$.","h":"Auf wie vielen Basisvektoren darf eine Linearkombination von Koordinatenformen ungleich 0 sein?"}
 ]},
{"id":"p250117-15","src":"Prüfung 17.1.2025 · Frage 15","sec":"4.3",
 "stem":"Sei $V\\coloneqq \\Q^{\\langle \\N\\rangle}$ (Funktionen $\\N\\to \\Q$, fast überall 0). $\\varphi \\colon V\\to \\Q$, $\\varphi (f)\\coloneqq \\sum_{n\\in \\N}f(n)$. Für $j\\in \\N$ sei $\\varphi_j\\colon V\\to \\Q$, $\\varphi_j(f)\\coloneqq (j+1)\\cdot f(j)$.",
 "s":[
  {"t":"$\\varphi$ ist eine surjektive Linearform von $V$.","a":1,"w":"Die Summe ist endlich, weil fast alle $f(n)$ gleich 0 sind. Summen und Vielfache werden gliedweise gebildet, also ist $\\varphi$ linear. Es ist $\\varphi(1,0,0,\\dots)=1\\ne0$, und eine Linearform $\\ne0$ ist immer surjektiv.","h":"Die Summe ist endlich. Welche Werte erreicht $\\varphi$?"},
  {"t":"$\\varphi$ läßt sich als Linearkombination über $\\{\\varphi_j\\mid j\\in \\N\\}$ darstellen.","a":0,"w":"Eine Linearkombination benutzt nur endlich viele $\\varphi_j$. Sei $e_n$ die Folge mit einer 1 an der Stelle $n$. Es ist $\\varphi_j(e_n)=0$ für $n\\ne j$, also ist die Linearkombination auf fast allen $e_n$ gleich 0. Aber $\\varphi(e_n)=1$ für jedes $n$.","h":"Auf wie vielen Einheitsvektoren ist eine Linearkombination der $\\varphi_j$ ungleich 0?"},
  {"t":"Die Menge $\\{\\varphi_j\\mid j\\in \\N\\}$ ist eine linear unabhängige Teilmenge des $V^{*}$.","a":1,"w":"Sei $\\sum_j\\lambda_j\\varphi_j=0$ eine endliche Linearkombination. Setze die Folge $e_n$ ein, die an der Stelle $n$ eine 1 hat und sonst 0 ist. Es bleibt nur $\\lambda_n(n+1)=0$. In $\\Q$ ist $n+1\\ne0$, also $\\lambda_n=0$ für jedes $n$.","h":"Setze in $\\sum\\lambda_j\\varphi_j=0$ einen Einheitsvektor ein."}
 ]},
{"id":"p250131-8","src":"Prüfung 31.1.2025 · Frage 8","sec":"4.6","fam":"p190131-9",
 "stem":"Gegeben seien $A\\coloneqq \\m{1&1\\\\1&1\\\\1&1}$, $B\\coloneqq \\m{1&1\\\\-1&-1\\\\0&0}\\in \\Q^{3\\times 2}$.",
 "s":[
  {"t":"Es existiert eine reguläre Matrix $C\\in \\Q^{2\\times 2}$ sodaß $B=A\\cdot C$.","a":0,"w":"Jede Spalte von $A\\cdot C$ ist eine Linearkombination der Spalten von $A$, also ein Vielfaches von $(1,1,1)^T$. Die Spalten von $B$ sind $(1,-1,0)^T$, und das ist kein solches Vielfaches.","h":"Welche Spalten kann $A\\cdot C$ haben?"},
  {"t":"Die beiden Matrizen sind äquivalent.","a":1,"w":"Zwei Matrizen gleicher Größe sind genau dann äquivalent, wenn sie denselben Rang haben. Bei $A$ und bei $B$ sind jeweils beide Spalten gleich und nicht 0. Beide haben also Rang 1.","h":"Vergleiche die Ränge."},
  {"t":"Es existiert eine reguläre Matrix $C\\in \\Q^{3\\times 3}$ sodaß $B=C\\cdot A$.","a":1,"w":"Multiplikation mit einer regulären Matrix von links bedeutet Zeilenumformungen. Beide Matrizen lassen sich durch Zeilenumformungen auf dieselbe Form bringen: Zieht man bei $A$ die erste Zeile von den anderen ab, bleibt $\\m{1&1\\\\0&0\\\\0&0}$. Addiert man bei $B$ die erste Zeile zur zweiten, erhält man dasselbe. Also geht $A$ auch in $B$ über.","h":"Welche Zeilen haben $A$ und $B$? Multiplizieren von links macht Zeilenumformungen."}
 ]},
{"id":"p250131-11","src":"Prüfung 31.1.2025 · Frage 11","sec":"4.7","fam":"p190131-12",
 "stem":"Über $\\Z_2$ seien $A\\coloneqq \\m{1&1&1&1\\\\1&1&1&1\\\\1&0&0&0\\\\0&1&1&1}$ und $t\\coloneqq \\m{1\\\\1\\\\1\\\\1}$.",
 "s":[
  {"t":"$t$ ist ein Element des Kernes der durch $A$ definierten linearen Abbildung.","a":0,"w":"Rechne über $\\Z_2$ nach: Zeile 1 und 2 geben $1+1+1+1=0$, Zeile 3 gibt $1$ und Zeile 4 gibt $1+1+1=1$. Also ist $A\\cdot t=(0,0,1,1)^T\\ne0$.","h":"Berechne $A\\cdot t$ über $\\Z_2$."},
  {"t":"Der Lösungsraum des durch $A$ definierten homogenen LGS ist zweidimensional.","a":1,"w":"Zeile 2 ist gleich Zeile 1, und Zeile 4 ist über $\\Z_2$ die Summe von Zeile 1 und Zeile 3. Übrig bleiben zwei linear unabhängige Zeilen, der Rang ist 2. Der Lösungsraum hat Dimension $4-2=2$.","h":"Welche Zeilen sind über $\\Z_2$ überflüssig?"},
  {"t":"$t$ ist ein Element des Bildes der durch $A$ definierten linearen Abbildung.","a":0,"w":"Zeile 1 und Zeile 2 von $A$ sind gleich, und Zeile 4 ist Zeile 1 plus Zeile 3. Für jeden Vektor $y=A\\cdot x$ gilt deshalb $y_4=y_1+y_3$. Bei $t=(1,1,1,1)^T$ ist aber $1+1=0\\ne1$.","h":"Welche Beziehung gilt zwischen den Zeilen von $A$? Sie gilt dann auch für die Einträge von $A\\cdot x$."}
 ]},
{"id":"p250131-14","src":"Prüfung 31.1.2025 · Frage 14","sec":"4.3","fam":"p190131-15",
 "stem":"Sei $V\\le \\Q^{\\Q}$ aufgespannt von $g_j\\colon x\\mapsto x^j\\;\\allowbreak (j=0,1,2,\\dots)$. $\\xi \\colon V\\to \\Q$, $\\xi (a_0g_0+\\dots+a_ng_n)\\coloneqq a_1+2a_2+\\dots+na_n$.",
 "s":[
  {"t":"$\\xi$ ist in der Hülle der Linearformen $g^{*}_0$, $g^{*}_1$, … enthalten.","a":0,"w":"Eine Linearkombination benutzt nur endlich viele $g^*_j$ und ist daher nur auf endlich vielen $g_j$ ungleich 0. Aber $\\xi(g_j)=j$ ist für alle $j\\ge1$ ungleich 0, das sind unendlich viele. Also liegt $\\xi$ nicht in der Hülle.","h":"Welche Werte hat $\\xi$ auf den $g_j$? Auf wie vielen $g_j$ darf eine Linearkombination der $g^*_i$ ungleich 0 sein?"},
  {"t":"$\\xi$ ist linear und surjektiv.","a":1,"w":"Der Wert $a_1+2a_2+\\dots+na_n$ hängt linear von den Koeffizienten ab, also ist $\\xi$ linear. Es ist $\\xi(g_1)=1\\ne0$, und eine Linearform $\\ne0$ ist immer surjektiv.\nMerke: $\\xi(p)$ ist die Ableitung an der Stelle 1.","h":"Hängt $\\xi$ linear von den Koeffizienten ab? Berechne $\\xi(g_1)$."},
  {"t":"Die Linearformen $g^{*}_0$, $g^{*}_1$, … sind linear unabhängig.","a":1,"w":"Sei $\\sum_j\\lambda_jg^*_j=0$ eine endliche Linearkombination. Setzt man $g_k$ ein, bleibt nur $\\lambda_k\\cdot1=0$, denn $g^*_j(g_k)=0$ für $j\\ne k$. Also sind alle Koeffizienten 0.","h":"Setze in $\\sum\\lambda_jg^*_j=0$ ein $g_k$ ein."}
 ]},
{"id":"p250131-15","src":"Prüfung 31.1.2025 · Frage 15","sec":"4.8",
 "stem":"Für $S\\subseteq V$ und $T\\subseteq V^{*}$ sei $S^+\\coloneqq \\{f\\in V^{*}\\mid \\forall v\\in S\\;\\allowbreak f(v)=0\\}$ und $T^+\\coloneqq \\{v\\in V\\mid \\forall f\\in T\\;\\allowbreak f(v)=0\\}$.",
 "s":[
  {"t":"Ist $S$ ein Unterraum von $V$, so gilt $(S^+)^+=S$.","a":1,"w":"$S\\subseteq(S^+)^+$ ist klar: Jedes $f\\in S^+$ verschwindet auf $S$.\nUmgekehrt sei $v\\notin S$. Ergänze eine Basis von $S$ zusammen mit $v$ zu einer Basis von $V$. Dann gibt es eine Linearform, die auf $S$ gleich 0 und auf $v$ gleich 1 ist. Sie liegt in $S^+$, also liegt $v$ nicht in $(S^+)^+$.","h":"Gibt es zu $v\\notin S$ eine Linearform, die auf $S$ verschwindet, aber nicht auf $v$?"},
  {"t":"Für beliebiges $S\\subseteq V$ gilt $(S^+)^+\\subseteq S$.","a":0,"w":"$(S^+)^+$ ist die lineare Hülle $[S]$, und die ist meistens größer als $S$.\nGegenbeispiel: $S=\\{v\\}$ mit $v\\ne0$. Jede Linearform, die auf $v$ verschwindet, verschwindet auch auf 0. Also liegt 0 in $(S^+)^+$, aber nicht in $S$.","h":"Probiere $S=\\{v\\}$. Welche Vektoren liegen in $(S^+)^+$?"},
  {"t":"Für beliebiges $S\\subseteq V$ ist $(S^+)^+$ ein Unterraum von $V$.","a":1,"w":"$(S^+)^+$ ist der Durchschnitt der Kerne aller $f\\in S^+$. Kerne sind Unterräume, und ein Durchschnitt von Unterräumen ist wieder ein Unterraum.","h":"Schreibe $(S^+)^+$ als Durchschnitt von Kernen."}
 ]},
{"id":"p250307-7","src":"Prüfung 7.3.2025 · Frage 7","sec":"4.3",
 "stem":"Sei $V\\coloneqq (\\Z_3)^{\\langle \\Z\\rangle}$, $\\varphi \\colon V\\to \\Z_3$, $\\varphi (f)\\coloneqq \\sum_{x\\in \\Z}x^2\\cdot f(x)$. Für $j\\in \\Z$ sei $g_j(x)\\coloneqq1$ falls $j=x$, sonst 0.",
 "s":[
  {"t":"$\\varphi$ ist linear.","a":1,"w":"Die Summe ist endlich, weil $f$ fast überall 0 ist. Es ist $\\varphi(f+g)=\\sum x^2\\big(f(x)+g(x)\\big)=\\varphi(f)+\\varphi(g)$ und $\\varphi(\\lambda f)=\\sum x^2\\lambda f(x)=\\lambda\\varphi(f)$. Der Faktor $x^2$ ist für jedes $x$ eine feste Zahl und stört die Linearität nicht.","h":"Die Summe ist endlich. Berechne $\\varphi(f+g)$."},
  {"t":"$\\varphi$ läßt sich als Linearkombination der Koordinatenformen $\\{g^{*}_j\\mid j\\in \\Z\\}$ darstellen.","a":0,"w":"Eine Linearkombination benutzt nur endlich viele $g^*_j$ und ist deshalb nur auf endlich vielen $g_x$ ungleich 0.\nEs ist aber $\\varphi(g_x)=x^2$, und das ist in $\\Z_3$ gleich 1 für jedes $x$, das nicht durch 3 teilbar ist. Das sind unendlich viele $x$.","h":"Welchen Wert hat $\\varphi$ auf $g_x$? Bei wie vielen $x$ ist er nicht 0?"},
  {"t":"$\\varphi$ ist injektiv.","a":0,"w":"Injektiv heißt, dass nur die Nullfunktion auf 0 geht.\nGegenbeispiel: $g_0$ ist nicht die Nullfunktion, aber $\\varphi(g_0)=0^2\\cdot1=0$.","h":"Suche ein $g_j$, das auf 0 geschickt wird."}
 ]},
{"id":"p250307-12","src":"Prüfung 7.3.2025 · Frage 12","sec":"4.2","fam":"p230317-6",
 "stem":"Sei $V$ ein unendlichdimensionaler Vektorraum, $U\\subseteq V$ ein endlichdimensionaler Unterraum, $W$ ein Komplement von $U$. Seien $a^{*}\\in U^{*}$, $b^{*}\\in W^{*}$.",
 "s":[
  {"t":"Es existiert genau eine Linearform $c^{*}\\in V^{*}$, welche $a^{*}$ und $b^{*}$ fortsetzt.","a":1,"w":"Jedes $v\\in V$ hat eine eindeutige Darstellung $v=u+w$ mit $u\\in U$, $w\\in W$. Eine lineare Fortsetzung muss deshalb $c^*(v)=a^*(u)+b^*(w)$ erfüllen. Diese Vorschrift ist tatsächlich linear, also gibt es genau eine solche Linearform.","h":"Schreibe $v=u+w$. Was muss $c^*(v)$ sein?"},
  {"t":"Es existieren unendlich viele Linearformen $c^{*}\\in V^{*}$, welche $a^{*}$ fortsetzen.","a":1,"w":"Durch $a^*$ sind nur die Werte auf $U$ festgelegt. Auf dem Komplement $W$ darf man jede Linearform aus $W^*$ wählen. $W$ ist unendlichdimensional, weil $U$ endlichdimensional ist und $V$ nicht. Also hat $W^*$ unendlich viele Elemente, und jedes gibt eine andere Fortsetzung.","h":"Welche Werte sind auf $W$ noch frei?"},
  {"t":"Es existieren unendlich viele Linearformen $c^{*}\\in V^{*}$, welche $b^{*}$ fortsetzen.","a":0,"w":"Frei wählbar sind nur noch die Werte auf $U$, und $U$ ist klein.\nGegenbeispiel: $U=\\{0\\}$ ist endlichdimensional, und dann ist $W=V$. Die einzige Fortsetzung von $b^*$ ist $b^*$ selbst. Auch über $K=\\Z_2$ mit $\\dim U=1$ gibt es nur 2 Fortsetzungen.","h":"Welche Werte sind auf $U$ noch frei? Probiere ein sehr kleines $U$."}
 ]},
{"id":"p230317-1","src":"Prüfung 17.3.2023 · Frage 1","sec":"4.9","fam":"p230131-1",
 "stem":"Seien $V$, $W$ Vektorräume über $K$, $f\\in L(V,W)$ und $a^{*}\\in V^{*}$.",
 "s":[
  {"t":"Wenn der Kern von $a^{*}$ in jenem von $f$ enthalten ist, so existiert $b^{*}\\in W^{*}$ mit $a^{*}=b^{*}\\circ f$.","a":0,"w":"Aus $a^*=b^*\\circ f$ folgt: Was $f$ auf 0 schickt, schickt auch $a^*$ auf 0. Also braucht man $\\ker f\\subseteq\\ker a^*$, die umgekehrte Richtung reicht nicht.\nGegenbeispiel: $f=0$ und $a^*\\ne0$. Dann ist $\\ker a^*\\subseteq V=\\ker f$, aber $b^*\\circ f=0\\ne a^*$ für jedes $b^*$.","h":"Was macht $b^*\\circ f$ mit Vektoren aus $\\ker f$? Welcher Kern muss also im anderen liegen?"},
  {"t":"Wenn der Kern von $a^{*}$ jenen von $f$ enthält, so existiert $b^{*}\\in W^{*}$ mit $a^{*}=b^{*}\\circ f$.","a":1,"w":"Setze auf dem Bild von $f$: $b^*(f(v))=a^*(v)$. Das ist eindeutig, denn aus $f(v)=f(v')$ folgt $v-v'\\in\\ker f\\subseteq\\ker a^*$, also $a^*(v)=a^*(v')$. Dieses $b^*$ setzt man vom Unterraum $f(V)$ auf ganz $W$ fort, zum Beispiel mit 0 auf einem Komplement.","h":"Setze $b^*(f(v))=a^*(v)$. Ist das eindeutig?"},
  {"t":"Ist $f$ injektiv, so liegt $a^{*}$ im Bild der zu $f$ transponierten Abbildung.","a":1,"w":"Die transponierte Abbildung ist $f^T(b^*)=b^*\\circ f$. Gesucht ist also ein $b^*$ mit $b^*\\circ f=a^*$.\nWeil $f$ injektiv ist, kann man auf dem Bild $b^*(f(v))=a^*(v)$ setzen, jedes $f(v)$ gehört ja zu genau einem $v$. Dieses $b^*$ setzt man auf ganz $W$ fort.","h":"Gesucht ist $b^*$ mit $b^*\\circ f=a^*$. Setze es zuerst auf dem Bild von $f$ fest."}
 ]},
{"id":"p230317-4","src":"Prüfung 17.3.2023 · Frage 4","sec":"4.7","fam":"p230113-3",
 "stem":"Seien $n,m\\ge 1$, $A\\in (\\Z_5)^{m\\times n}$, $a\\in (\\Z_5)^m$, $U\\coloneqq \\{b\\in (\\Z_5)^n\\mid A\\cdot b=a\\}\\ne \\emptyset$.",
 "s":[
  {"t":"$U$ ist ein affiner Unterraum des $(\\Z_5)^n$.","a":1,"w":"Wegen $U\\ne\\emptyset$ gibt es eine Lösung $x_0$. Alle anderen Lösungen unterscheiden sich davon um eine Lösung von $A\\cdot x=0$. Also ist $U=x_0+\\ker A$, ein verschobener Unterraum.","h":"Wie unterscheiden sich zwei Lösungen voneinander?"},
  {"t":"$U$ ist ein Unterraum des $(\\Z_5)^n$.","a":0,"w":"Ein Unterraum enthält immer den Nullvektor. Der Nullvektor löst $A\\cdot b=a$ aber nur, wenn $a=0$ ist, denn $A\\cdot0=0$.\nGegenbeispiel: $A=\\m{1}$ und $a=1$. Dann ist $U=\\{1\\}$, und das ist kein Unterraum.","h":"Liegt der Nullvektor in $U$?"},
  {"t":"Sind $x,y,z\\in U$, so ist auch $x+2\\cdot y+3\\cdot z\\in U$.","a":1,"w":"Einsetzen: $A(x+2y+3z)=a+2a+3a=6a$. In $\\Z_5$ ist $6=1$, also kommt wieder $a$ heraus.\nMerke: Eine Kombination von Lösungen ist wieder eine Lösung, wenn die Summe der Koeffizienten 1 ist.","h":"Wende $A$ auf $x+2y+3z$ an und rechne in $\\Z_5$."}
 ]},
{"id":"p230317-6","src":"Prüfung 17.3.2023 · Frage 6","sec":"4.2","auch":["3.5.2019","11.10.2019"],"fam":"p230317-6",
 "stem":"Sei $U\\subseteq V$ ein Unterraum, $W$ ein Komplement von $U$ in $V$, $a^{*}\\in U^{*}$ und $b^{*}\\in W^{*}$.",
 "s":[
  {"t":"Es existiert genau eine Linearform $c^{*}\\in V^{*}$, welche sowohl $a^{*}$ als auch $b^{*}$ fortsetzt.","a":1,"w":"Jedes $v\\in V$ ist eindeutig $v=u+w$ mit $u\\in U$, $w\\in W$. Eine lineare Fortsetzung muss $c^*(v)=a^*(u)+b^*(w)$ erfüllen, und diese Vorschrift ist linear. Also gibt es genau eine.","h":"Schreibe $v=u+w$. Was muss $c^*(v)$ sein?"},
  {"t":"Es existieren mindestens zwei verschiedene $c^{*}$, $d^{*}\\in V^{*}$, welche beide fortsetzen.","a":0,"w":"Weil $V=U\\oplus W$ ist, legen die Werte auf $U$ und auf $W$ alles fest: Für $v=u+w$ muss $c^*(v)=a^*(u)+b^*(w)=d^*(v)$ sein. Also ist $c^*=d^*$, zwei verschiedene kann es nicht geben.","h":"Schreibe $v=u+w$. Bleibt noch ein Wert frei?"},
  {"t":"Es existiert höchstens eine Linearform $c^{*}\\in V^{*}$, welche $a^{*}$ und $b^{*}$ fortsetzt.","a":1,"w":"Setzen $c^*$ und $d^*$ beide $a^*$ und $b^*$ fort, dann ist für $v=u+w$ immer $c^*(v)=a^*(u)+b^*(w)=d^*(v)$. Also ist $c^*=d^*$. Es gibt höchstens eine, tatsächlich sogar genau eine.","h":"Schreibe $v=u+w$. Bleibt noch ein Wert frei?"}
 ]},
{"id":"p230317-10","src":"Prüfung 17.3.2023 · Frage 10","sec":"4.8",
 "stem":"Sei $V$ ein Vektorraum, $^\\circ$ bezeichnet den Annullator.",
 "s":[
  {"t":"Sind $A$, $B$ disjunkte Teilmengen von $V$, so gilt $A^\\circ \\cap B^\\circ=(A\\cap B)^\\circ$.","a":0,"w":"Im Allgemeinen ist $A^\\circ\\cap B^\\circ=(A\\cup B)^\\circ$, mit Vereinigung statt Durchschnitt.\nGegenbeispiel: $V=\\R^2$, $A=\\{e_1\\}$ und $B=\\{e_2\\}$. $A\\cap B=\\emptyset$, also ist $(A\\cap B)^\\circ=V^*$. Aber $A^\\circ\\cap B^\\circ$ enthält nur Linearformen, die auf $e_1$ und $e_2$ verschwinden, also nur 0.","h":"Wann verschwindet eine Linearform auf $A$ und auf $B$?"},
  {"t":"Gilt $A\\subseteq B\\subseteq V$, so ist $A^\\circ \\subseteq B^\\circ$.","a":0,"w":"Es ist umgekehrt: Je mehr Vektoren eine Linearform auf 0 schicken muss, desto weniger solche Formen gibt es. Aus $A\\subseteq B$ folgt $B^\\circ\\subseteq A^\\circ$.\nGegenbeispiel: $V=\\R$, $A=\\emptyset$, $B=\\{1\\}$. Dann ist $A^\\circ=V^*$, aber $B^\\circ=\\{0\\}$.","h":"Ist es leichter, auf einer kleinen oder auf einer großen Menge zu verschwinden?"},
  {"t":"Ist $T$ ein Unterraum von $V$ und $B$ eine Basis von $T$, so gilt $B^\\circ=T^\\circ$.","a":1,"w":"Verschwindet $f$ auf $T$, dann auch auf $B\\subseteq T$. Verschwindet $f$ auf $B$, dann ist für jede Linearkombination $f(\\sum\\lambda_ib_i)=\\sum\\lambda_if(b_i)=0$. Weil $B$ ganz $T$ erzeugt, verschwindet $f$ auf $T$.","h":"Wenn eine Linearform auf $B$ verschwindet, was gilt dann für Linearkombinationen?"}
 ]},
{"id":"p230317-14","src":"Prüfung 17.3.2023 · Frage 14 (auch 3.5.2019)","sec":"4.2","auch":["3.5.2019"],"fam":"p230113-10",
 "stem":"Sei $\\Z_2^{\\langle \\N\\rangle}$ der Raum der fast überall verschwindenden $\\Z_2$-Folgen, $U\\coloneqq \\{f\\mid \\sum_{n\\in \\N}f(n)=1\\}$ (Summe in $\\Z_2$).",
 "s":[
  {"t":"$U$ ist der Kern einer Linearform des $\\Z_2^{\\langle \\N\\rangle}$.","a":0,"w":"Ein Kern enthält immer den Nullvektor. Die Nullfolge hat aber die Summe $0\\ne1$, liegt also nicht in $U$.","h":"Liegt die Nullfolge in $U$?"},
  {"t":"$\\Z_2^{\\langle \\N\\rangle}\\setminus U$ ist der Kern einer Linearform.","a":1,"w":"Eine Summe in $\\Z_2$ ist entweder 0 oder 1. Außerhalb von $U$ liegen also genau die Folgen mit Summe 0. Das ist der Kern der Linearform $f\\mapsto\\sum_{n}f(n)$. Die Summe ist erlaubt, weil fast alle Glieder 0 sind.\nMerke: Das klappt nur in $\\Z_2$. In $\\Z_3$ gibt es drei mögliche Summen.","h":"Welche Summen sind in $\\Z_2$ möglich?"},
  {"t":"Es gibt eine Linearform, deren Kern weder $U$ noch $\\Z_2^{\\langle \\N\\rangle}\\setminus U$ enthält.","a":1,"w":"Es reicht ein Beispiel: $\\varphi(f)=f(0)$. Sei $e_i$ die Folge mit einer 1 an der Stelle $i$ und sonst Nullen.\n$e_0$ hat Summe 1, liegt also in $U$, aber $\\varphi(e_0)=1$. $e_0+e_1$ hat Summe 0, liegt also nicht in $U$, und auch hier ist $\\varphi(e_0+e_1)=1$. Der Kern enthält daher keine der beiden Mengen ganz.","h":"Probiere die Linearform, die nur ein einziges Folgenglied abliest."}
 ]},
{"id":"p230131-1","src":"Prüfung 31.1.2023 · Frage 1","sec":"4.9","fam":"p230131-1",
 "stem":"Seien $V$, $W$ Vektorräume über $K$, $f\\in L(V,W)$ und $a^{*}\\in V^{*}$.",
 "s":[
  {"t":"Es existiert $b^{*}\\in W^{*}$, sodass $a^{*}=b^{*}\\circ f$.","a":0,"w":"$f$ kann Information verlieren, die $a^*$ noch braucht.\nGegenbeispiel: $f=0$ und $a^*\\ne0$. Für jedes $b^*$ ist $b^*\\circ f=0$, also nie $a^*$.","h":"Probiere $f=0$."},
  {"t":"Wenn der Kern von $a^{*}$ in jenem von $f$ enthalten ist, so liegt $a^{*}$ im Bild der zu $f$ transponierten Abbildung.","a":0,"w":"Im Bild der transponierten Abbildung liegen die Formen $b^*\\circ f$. Diese verschwinden auf $\\ker f$. Man braucht also $\\ker f\\subseteq\\ker a^*$, und die Aussage hat die falsche Richtung.\nGegenbeispiel: $f=0$ und $a^*\\ne0$. Dann ist $\\ker a^*\\subseteq V=\\ker f$, aber $f^T=0$ hat nur 0 im Bild.","h":"Was macht $b^*\\circ f$ mit Vektoren aus $\\ker f$? Welcher Kern muss also im anderen liegen?"},
  {"t":"Wenn der Kern von $a^{*}$ jenen von $f$ enthält, so liegt $a^{*}$ im Bild der zu $f$ transponierten Abbildung.","a":1,"w":"Gesucht ist $b^*\\in W^*$ mit $f^T(b^*)=b^*\\circ f=a^*$. Setze auf dem Bild $b^*(f(v))=a^*(v)$. Das ist eindeutig: Aus $f(v)=f(v')$ folgt $v-v'\\in\\ker f\\subseteq\\ker a^*$, also $a^*(v)=a^*(v')$. Dann setzt man $b^*$ auf ganz $W$ fort.","h":"Setze $b^*(f(v))=a^*(v)$. Ist das eindeutig?"}
 ]},
{"id":"p230131-4","src":"Prüfung 31.1.2023 · Frage 4","sec":"4.7","fam":"p230113-3",
 "stem":"Sei $K$ ein Körper, $A\\in K^{m\\times n}$, $a\\in K^m$, $U\\coloneqq \\{b\\in K^n\\mid A\\cdot b=a\\}\\ne \\emptyset$.",
 "s":[
  {"t":"$U$ ist ein affiner Unterraum des $K^n$.","a":1,"w":"Wegen $U\\ne\\emptyset$ gibt es eine Lösung $x_0$. Alle anderen Lösungen unterscheiden sich davon um eine Lösung von $A\\cdot x=0$. Also ist $U=x_0+\\ker A$, ein verschobener Unterraum.","h":"Wie unterscheiden sich zwei Lösungen voneinander?"},
  {"t":"$U$ ist ein Unterraum des $K^n$.","a":0,"w":"Ein Unterraum enthält immer den Nullvektor. Der Nullvektor löst $A\\cdot b=a$ aber nur, wenn $a=0$ ist, denn $A\\cdot0=0$.\nGegenbeispiel: $A=\\m{1}$ und $a=1$. Dann ist $U=\\{1\\}$, und das ist kein Unterraum.","h":"Liegt der Nullvektor in $U$?"},
  {"t":"Sind $x,y,z,u,v\\in U$, so ist auch $x+y+z+u-3\\cdot v\\in U\\;\\allowbreak (3\\coloneqq 1+1+1)$.","a":1,"w":"Einsetzen: $A(x+y+z+u-3v)=a+a+a+a-3a=a$. Das gilt in jedem Körper.\nMerke: Eine Kombination von Lösungen ist wieder eine Lösung, wenn die Summe der Koeffizienten 1 ist. Hier ist sie $1+1+1+1-3=1$.","h":"Wende $A$ auf die Kombination an. Was ist die Summe der Koeffizienten?"}
 ]},
{"id":"p230131-9","src":"Prüfung 31.1.2023 · Frage 9","sec":"4.8",
 "stem":"Sei $B\\subseteq V$ eine Basis, die disjunkte Vereinigung zweier nichtleerer Teilmengen $B_1$, $B_2$ ist.",
 "s":[
  {"t":"$B_1^\\circ \\cap B_2^\\circ$ enthält nur konstante Funktionen.","a":1,"w":"Eine Linearform aus $B_1^\\circ\\cap B_2^\\circ$ verschwindet auf $B_1$ und auf $B_2$, also auf der ganzen Basis $B$. Dann ist sie die Nullform, und die ist konstant.","h":"Auf welchen Basisvektoren verschwindet so eine Linearform?"},
  {"t":"$B_1^\\circ \\cup B_2^\\circ=V^{*}$.","a":0,"w":"Eine Vereinigung enthält nur Linearformen, die auf ganz $B_1$ oder auf ganz $B_2$ verschwinden.\nGegenbeispiel: Wähle $b_1\\in B_1$ und $b_2\\in B_2$. Die Form $b_1^*+b_2^*$ hat auf $b_1$ und auf $b_2$ den Wert 1 und liegt in keinem der beiden Annullatoren.","h":"Gibt es eine Linearform, die weder auf $B_1$ noch auf $B_2$ verschwindet?"},
  {"t":"$B_1^\\circ$ enthält alle Koordinatenformen von Basisvektoren in $B_2$.","a":1,"w":"Sei $b\\in B_2$. Die Koordinatenform $b^*$ ist auf $b$ gleich 1 und auf allen anderen Basisvektoren gleich 0. Die Vektoren aus $B_1$ sind alle von $b$ verschieden, also verschwindet $b^*$ auf $B_1$.","h":"Welche Werte hat $b^*$ auf den anderen Basisvektoren?"}
 ]},
{"id":"p230131-10","src":"Prüfung 31.1.2023 · Frage 10","sec":"4.6","fam":"p230113-8",
 "stem":"Über $\\Z_2$ seien $A\\coloneqq \\m{1&1&1\\\\1&1&1\\\\1&0&1}$, $B\\coloneqq \\m{1&1&0\\\\1&0&1\\\\0&1&1}\\in \\Z_2^{3\\times 3}$, $f_A$, $f_B$ die zugehörigen Abbildungen.",
 "s":[
  {"t":"Der Defekt von $f_A$ ist gleich jenem von $f_B$.","a":1,"w":"In $A$ sind die Zeilen 1 und 2 gleich, Zeile 3 ist verschieden, also ist der Rang 2. In $B$ ist über $\\Z_2$ Zeile 1 plus Zeile 2 gleich $(0,1,1)$, also Zeile 3. Auch hier ist der Rang 2. Beide Abbildungen haben Defekt $3-2=1$.","h":"Bestimme beide Ränge über $\\Z_2$. Suche Zeilen, die sich als Summe anderer ergeben."},
  {"t":"$A$ und $B$ haben denselben Zeilenrang.","a":1,"w":"In $A$ sind die Zeilen 1 und 2 gleich, Zeile 3 ist kein Vielfaches davon: Rang 2. In $B$ ist über $\\Z_2$ die Summe der ersten beiden Zeilen $(0,1,1)$, also Zeile 3, und die ersten beiden sind verschieden: Rang 2.","h":"Bestimme beide Ränge über $\\Z_2$. Suche Zeilen, die sich als Summe anderer ergeben."},
  {"t":"Es existiert eine reguläre $D\\in \\Z_2^{3\\times 3}$ sodaß $B=A\\cdot D$.","a":0,"w":"Zeile $i$ von $A\\cdot D$ ist Zeile $i$ von $A$ mal $D$. In $A$ sind die Zeilen 1 und 2 gleich, also auch in $A\\cdot D$. In $B$ sind die ersten beiden Zeilen $(1,1,0)$ und $(1,0,1)$ aber verschieden.","h":"In $A$ sind zwei Zeilen gleich. Was heißt das für $A\\cdot D$?"}
 ]},
{"id":"p230131-13","src":"Prüfung 31.1.2023 · Frage 13","sec":"4.2","fam":"p230113-7",
 "stem":"Sei $V$ der Raum der Polynomfunktionen $\\R\\to \\R$, $\\xi \\colon V\\to V$ die Ableitung und $v_0\\colon V\\to \\R$ die Auswertung an der Stelle 0.",
 "s":[
  {"t":"Der Kern von $\\xi$ hat unendliche Dimension.","a":0,"w":"Im Kern der Ableitung liegen genau die konstanten Funktionen. Sie sind alle Vielfache der Funktion 1, also ist die Dimension 1.","h":"Welche Polynome haben Ableitung 0?"},
  {"t":"$\\xi$ ist surjektiv.","a":1,"w":"Zu jedem Polynom gibt es ein Polynom als Stammfunktion: Für $p=\\sum a_kx^k$ ist $P=\\sum\\frac{a_k}{k+1}x^{k+1}$, und $\\xi(P)=p$.","h":"Hat jedes Polynom eine Stammfunktion, die wieder ein Polynom ist?"},
  {"t":"Der Kern von $v_0\\circ \\xi$ hat ein eindimensionales Komplement.","a":1,"w":"$v_0\\circ\\xi$ schickt $p$ auf $p'(0)$. Das ist eine Linearform, und sie ist nicht 0, denn $p(x)=x$ hat den Wert 1.\nDer Kern einer Linearform $\\ne0$ ist immer eine Hyperebene. Ein Komplement ist hier $[x]$: Jedes $p$ ist $p=\\big(p-p'(0)\\,x\\big)+p'(0)\\,x$, und der erste Teil liegt im Kern.","h":"$v_0\\circ\\xi$ ist eine Linearform. Ist sie die Nullform?"}
 ]},
{"id":"p230131-14","src":"Prüfung 31.1.2023 · Frage 14","sec":"4.2","fam":"p230113-10",
 "stem":"Wir betrachten $\\C^{\\langle \\N\\rangle}$ als Vektorraum über $\\R$. $U\\coloneqq \\{f\\in \\C^{\\langle \\N\\rangle}\\mid \\sum_{n\\in \\N}f(n)\\in \\R\\}$.",
 "s":[
  {"t":"$U$ ist ein Unterraum des $\\C^{\\langle \\N\\rangle}$.","a":1,"w":"Es sind nur reelle Skalare erlaubt. Die Nullfolge hat die reelle Summe 0. Sind die Summen von $f$ und $g$ reell, dann auch die von $f+g$ und von $\\lambda f$ mit $\\lambda\\in\\R$.\nMerke: Über $\\C$ wäre es falsch, denn Multiplikation mit $i$ macht eine reelle Summe imaginär.","h":"Welche Skalare sind erlaubt? Bleibt die Summe damit reell?"},
  {"t":"$U$ ist der Kern einer Linearform des $\\C^{\\langle \\N\\rangle}$.","a":1,"w":"Eine Zahl ist genau dann reell, wenn ihr Imaginärteil 0 ist. Die Abbildung $f\\mapsto\\operatorname{Im}\\big(\\sum_nf(n)\\big)$ geht nach $\\R$ und ist linear über $\\R$. Ihr Kern ist genau $U$.","h":"Wann ist eine komplexe Zahl reell? Drücke das mit „$=0$“ aus."},
  {"t":"Es gibt eine Linearform, deren Kern weder $U$ noch $\\C^{\\langle \\N\\rangle}\\setminus U$ enthält.","a":1,"w":"Es reicht ein Beispiel: $\\varphi(f)=\\operatorname{Re}f(0)$. Sei $e_0=(1,0,0,\\dots)$.\n$e_0$ hat die reelle Summe 1, liegt also in $U$, aber $\\varphi(e_0)=1$. $(1+i)e_0$ hat die Summe $1+i$, liegt also nicht in $U$, und auch hier ist $\\varphi=1$. Der Kern enthält daher keine der beiden Mengen ganz.","h":"Probiere eine Linearform, die nur ein einziges Folgenglied benutzt."}
 ]},
{"id":"p230113-3","src":"Prüfung 13.1.2023 · Frage 3","sec":"4.7","fam":"p230113-3",
 "stem":"Sei $A\\in K^{m\\times n}$, $a\\in K^m$, $U\\coloneqq \\{b\\in K^n\\mid A\\cdot b=a\\}\\ne \\emptyset$.",
 "s":[
  {"t":"$U$ ist ein Unterraum des $K^n$.","a":0,"w":"Ein Unterraum enthält immer den Nullvektor. Der Nullvektor löst $A\\cdot b=a$ aber nur, wenn $a=0$ ist, denn $A\\cdot0=0$.\nGegenbeispiel: $A=\\m{1}$ und $a=1$. Dann ist $U=\\{1\\}$, und das ist kein Unterraum.","h":"Liegt der Nullvektor in $U$?"},
  {"t":"Es existiert $c\\in K^n$, sodass $U-c\\coloneqq \\{b-c\\mid b\\in U\\}$ ein Unterraum ist.","a":1,"w":"Nimm irgendeine Lösung $c\\in U$. Für jedes $b\\in U$ ist $A(b-c)=a-a=0$. Umgekehrt ist $c$ plus eine Lösung von $A\\cdot x=0$ wieder in $U$. Also ist $U-c=\\ker A$, und das ist ein Unterraum.","h":"Nimm für $c$ eine Lösung. Was ist $A\\cdot(b-c)$?"},
  {"t":"Sind $x,y,z\\in U$, so ist auch $x-y+z\\in U$.","a":1,"w":"Einsetzen: $A(x-y+z)=a-a+a=a$. Die Summe der Koeffizienten ist $1-1+1=1$, deshalb kommt wieder $a$ heraus.","h":"Wende $A$ auf $x-y+z$ an."}
 ]},
{"id":"p230113-8","src":"Prüfung 13.1.2023 · Frage 8","sec":"4.6","fam":"p230113-8",
 "stem":"Über $\\Z_3$ seien $A\\coloneqq \\m{1&1&1\\\\1&2&1\\\\1&0&1}$, $B\\coloneqq \\m{1&2&0\\\\2&0&1\\\\0&1&2}$, $f_A$, $f_B$ die zugehörigen Abbildungen $\\Z_3^3\\to \\Z_3^3$.",
 "s":[
  {"t":"Der Defekt von $f_A$ ist gleich jenem von $f_B$.","a":1,"w":"Über $\\Z_3$ gilt in beiden Matrizen: Zeile 3 $=2\\cdot$ Zeile 1 $+\\,2\\cdot$ Zeile 2. Die ersten beiden Zeilen sind jeweils linear unabhängig. Beide Matrizen haben also Rang 2 und Defekt $3-2=1$.\nProbe bei $A$: $2(1,1,1)+2(1,2,1)=(4,6,4)=(1,0,1)$. Bei $B$: $2(1,2,0)+2(2,0,1)=(6,4,2)=(0,1,2)$.","h":"Bestimme beide Ränge über $\\Z_3$."},
  {"t":"$A$ und $B$ haben unterschiedlichen Zeilenrang.","a":0,"w":"Über $\\Z_3$ ist in beiden Matrizen Zeile 3 $=2\\cdot$ Zeile 1 $+\\,2\\cdot$ Zeile 2, und die ersten beiden Zeilen sind linear unabhängig. Der Zeilenrang ist also beide Male 2.","h":"Bestimme beide Ränge über $\\Z_3$."},
  {"t":"Es existiert eine reguläre $D\\in \\Z_3^{3\\times 3}$ sodaß $B=A\\cdot D$.","a":1,"w":"$B=A\\cdot D$ mit regulärem $D$ bedeutet: $B$ entsteht aus $A$ durch Spaltenumformungen. Das geht genau dann, wenn beide denselben Spaltenraum haben.\nDer Spaltenraum von $A$ wird von $u=(1,1,1)^T$ und $v=(1,2,0)^T$ erzeugt. Die Spalten von $B$ sind $v$, $\\;(2,0,1)^T=u+v$ und $(0,1,2)^T=2u+v$, gerechnet in $\\Z_3$. Sie liegen im selben zweidimensionalen Raum und erzeugen ihn, also ist der Spaltenraum gleich.","h":"Multiplizieren von rechts macht Spaltenumformungen. Vergleiche die Spaltenräume."}
 ]},
{"id":"p230113-10","src":"Prüfung 13.1.2023 · Frage 10","sec":"4.2","fam":"p230113-10",
 "stem":"Sei $\\Z_3^{\\langle \\N\\rangle}$ der Raum der fast überall verschwindenden $\\Z_3$-Folgen, $U\\coloneqq \\{f\\mid \\sum f(n)=1\\}$ (in $\\Z_3$).",
 "s":[
  {"t":"$U$ ist der Kern einer Linearform.","a":0,"w":"Ein Kern enthält immer den Nullvektor. Die Nullfolge hat aber die Summe $0\\ne1$, liegt also nicht in $U$.","h":"Liegt die Nullfolge in $U$?"},
  {"t":"$\\Z_3^{\\langle \\N\\rangle}\\setminus U$ ist der Kern einer Linearform.","a":0,"w":"Außerhalb von $U$ liegen die Folgen mit Summe 0 und die mit Summe 2. Diese Menge ist kein Unterraum, ein Kern wäre aber einer.\nGegenbeispiel: $2e_0$ hat Summe 2 und liegt nicht in $U$. Aber $2e_0+2e_0=4e_0=e_0$ hat Summe 1 und liegt in $U$.","h":"Welche Summen haben die Folgen außerhalb von $U$? Ist diese Menge ein Unterraum?"},
  {"t":"Es gibt eine Linearform, deren Kern weder $U$ noch das Komplement enthält.","a":1,"w":"Es reicht ein Beispiel: $\\varphi(f)=f(0)$. $e_0=(1,0,0,\\dots)$ hat Summe 1, liegt also in $U$, aber $\\varphi(e_0)=1\\ne0$. $2e_0$ hat Summe 2, liegt also nicht in $U$, und $\\varphi(2e_0)=2\\ne0$. Der Kern enthält daher keine der beiden Mengen ganz.","h":"Probiere die Linearform, die nur ein einziges Folgenglied abliest."}
 ]},
{"id":"p210209-4","src":"Prüfung 9.2.2021 · Frage 4","sec":"4.3",
 "stem":"Sei $\\{b_1,b_2\\}$ Basis von $V$, $c_1\\coloneqq b_1+b_2$, $c_2\\coloneqq b_2$. $b^{*}_i$, $c^{*}_i$ die Koordinatenformen.",
 "s":[
  {"t":"$c^{*}_1(b_1)\\ne 0$.","a":1,"w":"$c^*_1(b_1)$ ist der Koeffizient von $c_1$, wenn man $b_1$ durch $c_1,c_2$ ausdrückt. Es ist $b_1=(b_1+b_2)-b_2=1\\cdot c_1-1\\cdot c_2$. Der Koeffizient ist $1\\ne0$.","h":"Drücke $b_1$ durch $c_1$ und $c_2$ aus."},
  {"t":"$c^{*}_2(b_1)\\ne 0$.","a":1,"w":"Es ist $b_1=(b_1+b_2)-b_2=1\\cdot c_1-1\\cdot c_2$. Der Koeffizient von $c_2$ ist $-1$, und der ist in jedem Körper ungleich 0.\nMerke: $c^*_2$ und $b^*_2$ sind verschieden, obwohl $c_2=b_2$ ist. Eine Koordinatenform hängt von der ganzen Basis ab.","h":"Drücke $b_1$ durch $c_1$ und $c_2$ aus."},
  {"t":"$c^{*}_1$ und $b^{*}_2$ sind linear abhängig.","a":0,"w":"Drücke $v=xb_1+yb_2$ durch die neue Basis aus: $v=x\\,c_1+(y-x)\\,c_2$. Also ist $c^*_1(v)=x$, das heißt $c^*_1=b^*_1$. Die Koordinatenformen $b^*_1$ und $b^*_2$ derselben Basis sind linear unabhängig.","h":"Drücke $xb_1+yb_2$ durch $c_1,c_2$ aus und lies $c^*_1$ ab."}
 ]},
{"id":"p210209-5","src":"Prüfung 9.2.2021 · Frage 5","sec":"4.2",
 "stem":"In $(\\Z_2)^{\\langle \\N\\rangle}$ sei $f_i$ die Folge mit genau einer 1 an Stelle $i$, $g_i$ jene mit 1 genau an den Stellen $i$ und $i+1$.",
 "s":[
  {"t":"Es existiert eine Linearform $\\varphi$ mit $\\varphi (f_i)=1$ genau dann, wenn $i$ gerade ist.","a":1,"w":"Die Folgen $f_0,f_1,f_2,\\dots$ sind die Einheitsvektoren und bilden eine Basis. Auf einer Basis darf man die Werte einer linearen Abbildung beliebig vorgeben, also auch 1 bei geradem und 0 bei ungeradem $i$.","h":"Bilden die $f_i$ eine Basis? Was darf man dann?"},
  {"t":"Es existiert eine Linearform $\\varphi$ mit $\\varphi (f_i)=1$ und $\\varphi (g_i)=0$ für alle $i$.","a":1,"w":"Auf der Basis $f_0,f_1,\\dots$ darf man überall den Wert 1 vorgeben. Es ist $g_i=f_i+f_{i+1}$, also $\\varphi(g_i)=1+1=0$ in $\\Z_2$. Die zweite Bedingung ist damit automatisch erfüllt.","h":"Schreibe $g_i$ mit den $f_j$ und rechne in $\\Z_2$."},
  {"t":"Es existiert $\\varphi$ mit $\\varphi (g_i)=0$ für alle $i$ und $\\varphi (f_i)=1$ genau für gerade $i$.","a":0,"w":"Die beiden Bedingungen widersprechen sich. Es ist $g_i=f_i+f_{i+1}$. Aus $\\varphi(g_i)=0$ folgt $\\varphi(f_i)+\\varphi(f_{i+1})=0$, in $\\Z_2$ also $\\varphi(f_i)=\\varphi(f_{i+1})$. Damit haben alle $f_i$ denselben Wert, und gerade und ungerade $i$ lassen sich nicht unterscheiden.","h":"Schreibe $g_i$ mit den $f_j$. Was folgt aus $\\varphi(g_i)=0$ für zwei benachbarte Werte?"}
 ]},
{"id":"p210209-6","src":"Prüfung 9.2.2021 · Frage 6","sec":"4.7",
 "stem":"Seien $A$, $B\\in K^{m\\times n}$, sodass $A\\cdot x=0$ und $B\\cdot x=0$ dieselben Lösungen haben.",
 "s":[
  {"t":"Es existiert $C\\in K^{n\\times n}$ mit $B=A\\cdot C$.","a":0,"w":"Gleiche Lösungsmengen bedeuten gleiche Zeilenräume, nicht gleiche Spaltenräume.\nGegenbeispiel: $A=\\m{1&0\\\\0&0}$ und $B=\\m{0&0\\\\1&0}$. Beide Systeme haben die Lösungen $x_1=0$. Die Spalten von $A\\cdot C$ sind aber Vielfache von $e_1$, und $B$ hat die Spalte $e_2$.","h":"Gleiche Lösungen heißt gleicher Zeilenraum. Was ändert Multiplizieren von rechts?"},
  {"t":"Es existiert $C\\in K^{m\\times m}$ mit $B=C\\cdot A$.","a":1,"w":"Haben zwei homogene Systeme dieselben Lösungen, dann haben $A$ und $B$ denselben Zeilenraum. Jede Zeile von $B$ ist also eine Linearkombination der Zeilen von $A$. Die Koeffizienten dieser Linearkombinationen schreibt man in die Zeilen von $C$, dann ist $B=C\\cdot A$.","h":"Gleiche Lösungen heißt gleicher Zeilenraum. Was steht in den Zeilen von $C\\cdot A$?"},
  {"t":"Die Kerne der durch $A$ und $B$ bestimmten Abbildungen sind identisch.","a":1,"w":"Der Kern der Abbildung $x\\mapsto A\\cdot x$ ist definiert als die Menge aller $x$ mit $A\\cdot x=0$. Das ist genau die Lösungsmenge. Gleiche Lösungsmengen heißt also gleiche Kerne.","h":"Wie ist der Kern der Abbildung $x\\mapsto A\\cdot x$ definiert?"}
 ]},
{"id":"p210209-7","src":"Prüfung 9.2.2021 · Frage 7","sec":"4.7",
 "stem":"Seien $A\\in K^{m\\times n}$, $s\\in K^m$.",
 "s":[
  {"t":"Hat $A\\cdot x=s$ eine Lösung, so ist die Lösungsmenge ein Unterraum des $K^n$.","a":0,"w":"Ein Unterraum enthält immer den Nullvektor. Der Nullvektor löst $A\\cdot x=s$ aber nur, wenn $s=0$ ist, denn $A\\cdot0=0$.\nGegenbeispiel: $x_1=1$ im $\\R^1$ hat nur die Lösung 1, und $\\{1\\}$ ist kein Unterraum.","h":"Liegt der Nullvektor in der Lösungsmenge?"},
  {"t":"Ist $a$ eine Lösung, so ist für alle $c\\in K$ auch $c\\cdot a+(1-c)\\cdot a$ eine Lösung.","a":1,"w":"Man kann $a$ herausheben: $c\\cdot a+(1-c)\\cdot a=\\big(c+1-c\\big)\\cdot a=a$. Es ist also derselbe Vektor, und der ist nach Voraussetzung eine Lösung.","h":"Vereinfache $c\\cdot a+(1-c)\\cdot a$."},
  {"t":"Sind $a_1,\\dots,a_k$ linear unabhängige Lösungen von $A\\cdot x=s$, so ist $k\\le m$.","a":0,"w":"$m$ ist die Anzahl der Gleichungen. Lösungen leben im $K^n$ und können viel mehr sein.\nGegenbeispiel: $m=1$, $n=3$ und die Gleichung $x_1+x_2+x_3=1$. Die Vektoren $e_1,e_2,e_3$ sind drei linear unabhängige Lösungen, und $3>1$.","h":"Betrachte eine einzige Gleichung mit drei Unbekannten."}
 ]},
{"id":"p210209-15","src":"Prüfung 9.2.2021 · Frage 15","sec":"4.6",
 "stem":"Seien $n$, $m\\ge 1$ und $A\\in K^{m\\times n}$.",
 "s":[
  {"t":"Es existiert reguläres $B\\in K^{n\\times n}$, sodass die von 0 verschiedenen Spalten von $A\\cdot B$ linear unabhängig sind.","a":1,"w":"Multiplikation mit regulärem $B$ von rechts bedeutet Spaltenumformungen. Mit dem Gauß-Verfahren auf den Spalten erreicht man eine Stufenform. Dort sind die Spalten $\\ne0$ linear unabhängig, weil jede ihre führende Stelle an einer anderen Zeile hat.","h":"Multiplizieren von rechts macht Spaltenumformungen. Wie weit kann man $A$ damit vereinfachen?"},
  {"t":"Es existiert reguläres $C\\in K^{m\\times m}$, sodass die von 0 verschiedenen Spalten von $C\\cdot A$ linear unabhängig sind.","a":0,"w":"Multiplikation von links macht Zeilenumformungen. Abhängigkeiten zwischen den Spalten bleiben dabei bestehen.\nGegenbeispiel: $A=\\m{1&0&1\\\\0&1&1}$. Die dritte Spalte ist die Summe der ersten beiden. Das gilt auch in $C\\cdot A$ für jedes reguläre $C$, und dort ist weiterhin keine Spalte 0.","h":"Multiplizieren von links macht Zeilenumformungen. Können Spalten dadurch linear unabhängig werden?"},
  {"t":"Für $n=m$ existieren reguläre $B$, $C$, sodass $D\\coloneqq C\\cdot A\\cdot B$ symmetrisch ist.","a":1,"w":"Mit Zeilen- und Spaltenumformungen bringt man $A$ auf die Normalform $\\m{E_r&0\\\\0&0}$. Das ist $C\\cdot A\\cdot B$ mit regulären $C,B$. Für $n=m$ ist das eine Diagonalmatrix und damit symmetrisch.","h":"Auf welche Normalform kann man $A$ bringen?"}
 ]},
{"id":"p210225-1","src":"Prüfung 25.2.2021 · Frage 1","sec":"4.7","off":0,
 "stem":"Sei $s\\in (\\Z_3)^m\\setminus \\{0\\}$, $A\\in (\\Z_3)^{m\\times n}$, $U$ die Lösungsmenge von $A\\cdot x=s$ und $V$ jene von $A\\cdot x=0$.",
 "s":[
  {"t":"$U\\cap V$ ist die leere Menge.","a":1,"w":"Angenommen, $x$ liegt in beiden Mengen. Dann ist $A\\cdot x=s$ und $A\\cdot x=0$, also $s=0$. Das ist ausgeschlossen.","h":"Angenommen, $x$ liegt in beiden Mengen. Was ist $A\\cdot x$?"},
  {"t":"Wenn $a,b,c\\in U$, dann ist $a+b+c\\in U$.","a":0,"w":"Einsetzen: $A(a+b+c)=s+s+s=3s$. In $\\Z_3$ ist $3=0$, also kommt 0 heraus und nicht $s\\ne0$.\nGegenbeispiel: $A=\\m{1}$, $s=1$ und $a=b=c=1$. Dann ist $a+b+c=3=0$, und 0 liegt nicht in $U=\\{1\\}$.","h":"Berechne $A\\cdot(a+b+c)$ und rechne in $\\Z_3$."},
  {"t":"Wenn $a,b,c\\in V$, dann ist $a+b+c\\in V$.","a":1,"w":"$V$ ist die Lösungsmenge eines homogenen Systems und damit ein Unterraum: $A(a+b+c)=0+0+0=0$.","h":"Die Lösungen eines homogenen Systems bilden einen Unterraum."}
 ]},
{"id":"p210225-10","src":"Prüfung 25.2.2021 · Frage 10","sec":"4.6","off":0,
 "stem":"Sei $m<n$, beide $\\ge2$. Auf $K^{m\\times n}$ gelte $R(A,B)$ genau dann, wenn $A$ durch elementare Zeilen- und Spaltenumformungen in $B$ übergeht.",
 "s":[
  {"t":"Es existieren paarweise verschiedene $A_1,\\dots,A_m$ mit $R(A_i,A_j)\\Leftrightarrow i=j$.","a":1,"w":"$R(A,B)$ gilt genau dann, wenn $A$ und $B$ denselben Rang haben. In $K^{m\\times n}$ mit $m<n$ gibt es die Ränge $0,1,\\dots,m$, also $m+1$ Möglichkeiten. Man wählt $m$ Matrizen mit verschiedenen Rängen.","h":"$R(A,B)$ heißt gleicher Rang. Welche Ränge gibt es?"},
  {"t":"$R$ ist eine Halbordnung.","a":0,"w":"Die Antisymmetrie fehlt: Zwei verschiedene Matrizen mit gleichem Rang stehen in beide Richtungen in Relation.\nGegenbeispiel: Die Matrizen mit einer einzigen 1 an der Stelle $(1,1)$ beziehungsweise $(1,2)$ haben beide Rang 1, sind aber verschieden.","h":"Gibt es zwei verschiedene Matrizen mit gleichem Rang?"},
  {"t":"Es existieren paarweise verschiedene $A_1,\\dots,A_n$ mit $R(A_i,A_j)\\Leftrightarrow i=j$.","a":0,"w":"$R(A,B)$ gilt genau dann, wenn der Rang gleich ist. Es gibt nur die Ränge $0,1,\\dots,m$, also höchstens $m+1$ Matrizen, von denen keine zwei in Relation stehen.\nGegenbeispiel: Für $m=2$ und $n=4$ gibt es nur 3 verschiedene Ränge, man bräuchte aber 4 Matrizen.","h":"Wie viele verschiedene Ränge gibt es? Vergleiche mit $n$, zum Beispiel für $m=2$ und $n=4$."}
 ]},
{"id":"p210225-12","src":"Prüfung 25.2.2021 · Frage 12","sec":"4.2","off":0,
 "stem":"Betrachte $(\\Z_2)^3$ mit $a\\coloneqq\\m{1\\\\1\\\\1}$, $b\\coloneqq\\m{1\\\\0\\\\1}$, $c\\coloneqq\\m{0\\\\1\\\\0}$.",
 "s":[
  {"t":"Es existiert eine Linearform, welche $a$, $b$ und $c$ auf 1 abbildet.","a":0,"w":"Es ist $a=b+c$. Eine Linearform mit $\\varphi(b)=\\varphi(c)=1$ hat daher $\\varphi(a)=1+1=0$ in $\\Z_2$. Der Wert 1 bei $a$ ist unmöglich.","h":"Wie hängen $a$, $b$ und $c$ zusammen?"},
  {"t":"Es existieren genau zwei verschiedene Linearformen, welche $a$ und $b$ auf 0 abbilden.","a":1,"w":"$a$ und $b$ sind linear unabhängig. Ergänze sie mit einem dritten Vektor zu einer Basis. Auf $a$ und $b$ ist der Wert 0 vorgeschrieben, auf dem dritten Vektor darf er 0 oder 1 sein. Das sind genau zwei Linearformen.","h":"Ergänze $a,b$ zu einer Basis. Welche Werte sind auf dem dritten Vektor möglich?"},
  {"t":"Es existiert genau eine Linearform, welche $b$ auf 1 und $c$ auf 0 abbildet.","a":0,"w":"$b$ und $c$ sind linear unabhängig, aber noch keine Basis. Auf einem dritten Basisvektor ist der Wert frei: 0 oder 1. Es gibt also genau zwei solche Linearformen, nicht eine.","h":"Ergänze $b,c$ zu einer Basis. Welche Werte sind auf dem dritten Vektor möglich?"}
 ]},
{"id":"p210225-15","src":"Prüfung 25.2.2021 · Frage 15","sec":"4.3","off":0,"fam":"p190308-15",
 "stem":"In $\\Q^{\\langle \\N\\rangle}$ sei $e_j$ der $j$-te Einheitsvektor; für festes $f\\in \\Q^{\\langle \\N\\rangle}\\setminus \\{0\\}$ sei $\\xi_f(g)\\coloneqq \\sum_{n\\in \\N}f(n)g(n)$.",
 "s":[
  {"t":"Der Kern von $\\xi_f$ hat endliche Dimension.","a":0,"w":"Der Kern einer Linearform $\\ne0$ hat ein eindimensionales Komplement. Hätte der Kern endliche Dimension $d$, dann hätte der ganze Raum Dimension $d+1$. $\\Q^{\\langle\\N\\rangle}$ ist aber unendlichdimensional.","h":"Welche Dimension hat ein Komplement des Kerns einer Linearform $\\ne0$?"},
  {"t":"$\\xi_f$ ist in der Hülle der Koordinatenformen $e^{*}_0$, $e^{*}_1$, … enthalten.","a":1,"w":"$e^*_n(g)=g(n)$ liest das $n$-te Folgenglied ab. Also ist $\\xi_f=\\sum_nf(n)\\,e^*_n$. Diese Summe ist endlich, weil $f$ fast überall 0 ist. Damit ist $\\xi_f$ eine Linearkombination der $e^*_n$.","h":"Schreibe $\\xi_f$ mit den Koordinatenformen $e^*_n$. Wie viele Summanden sind es?"},
  {"t":"$\\xi_f$ ist surjektiv.","a":1,"w":"Wegen $f\\ne0$ gibt es ein $n$ mit $f(n)\\ne0$. Dann ist $\\xi_f(e_n)=f(n)\\ne0$. Eine Linearform $\\ne0$ ist immer surjektiv.","h":"Berechne $\\xi_f(e_n)$ für ein $n$ mit $f(n)\\ne0$."}
 ]},
{"id":"p190308-7","src":"Prüfung 8.3.2019 · Aufgabe 7","sec":"4.6","off":0,"fam":"p190131-9",
 "stem":"Gegeben $A\\coloneqq \\m{1&1\\\\1&-1\\\\1&1}$, $B\\coloneqq \\m{2&2\\\\-2&-4\\\\0&0}\\in \\Q^{3\\times 2}$.",
 "s":[
  {"t":"Die beiden Matrizen sind äquivalent.","a":1,"w":"Zwei Matrizen gleicher Größe sind genau dann äquivalent, wenn sie denselben Rang haben. Die Zeilen $(1,1),(1,-1)$ von $A$ sind linear unabhängig, ebenso $(2,2),(-2,-4)$ von $B$. Beide haben also Rang 2.","h":"Vergleiche die Ränge."},
  {"t":"Es existiert eine reguläre Matrix $C\\in \\Q^{3\\times 3}$ sodaß $B=C\\cdot A$.","a":1,"w":"Multiplikation mit einer regulären Matrix von links bedeutet Zeilenumformungen. Beide Matrizen haben Rang 2 und nur 2 Spalten. Also bringt man beide durch Zeilenumformungen auf $\\m{1&0\\\\0&1\\\\0&0}$. Damit geht auch $A$ in $B$ über.","h":"Multiplizieren von links macht Zeilenumformungen. Welchen Zeilenraum haben beide?"},
  {"t":"Es existiert eine reguläre Matrix $D\\in \\Q^{2\\times 2}$ sodaß $B=A\\cdot D$.","a":0,"w":"Die Spalten von $A\\cdot D$ sind Linearkombinationen der Spalten von $A$. In $A$ sind Zeile 1 und Zeile 3 gleich, also hat jede solche Linearkombination gleiche 1. und 3. Komponente. Die erste Spalte von $B$ ist $(2,-2,0)^T$, und hier ist $2\\ne0$.","h":"In $A$ sind zwei Zeilen gleich. Was heißt das für $A\\cdot D$?"}
 ]},
{"id":"p190308-12","src":"Prüfung 8.3.2019 · Aufgabe 12","sec":"4.7","off":0,"fam":"p190131-12",
 "stem":"Über $\\Z_2\\colon A\\coloneqq \\m{1&1&0&0\\\\0&0&1&1\\\\0&1&1&1}$, $t\\coloneqq \\m{1\\\\1\\\\1}$, $u\\coloneqq \\m{0\\\\0\\\\1\\\\1}$.",
 "s":[
  {"t":"Der Lösungsraum des homogenen LGS $A\\cdot x=0$ ist zweidimensional.","a":0,"w":"Die drei Zeilen $(1,1,0,0)$, $(0,0,1,1)$, $(0,1,1,1)$ sind über $\\Z_2$ linear unabhängig: Zeile 3 plus Zeile 2 ist $(0,1,0,0)$, und das liegt nicht in der Hülle der ersten beiden. Der Rang ist 3, der Lösungsraum hat Dimension $4-3=1$.","h":"Bestimme den Rang über $\\Z_2$. Der Lösungsraum hat Dimension 4 minus Rang."},
  {"t":"$t$ ist ein Element des Bildes der durch $A$ definierten Abbildung.","a":1,"w":"Der Rang von $A$ ist 3, denn die drei Zeilen sind linear unabhängig. Das Bild ist also ein dreidimensionaler Unterraum von $(\\Z_2)^3$, und das ist der ganze Raum. Jeder Vektor liegt im Bild, auch $t$.","h":"Welche Dimension hat das Bild? Vergleiche mit $(\\Z_2)^3$."},
  {"t":"Die durch die Zeilen von $A$ gegebenen Linearformen liegen im Annullator von $\\{u\\}$.","a":1,"w":"Im Annullator von $\\{u\\}$ liegen die Linearformen, die $u$ auf 0 schicken. Rechne jede Zeile mal $u=(0,0,1,1)^T$: Zeile 1 gibt 0, Zeile 2 gibt $1+1=0$, Zeile 3 gibt $1+1=0$. Alle drei liegen darin.","h":"Berechne jede Zeile mal $u$."}
 ]},
{"id":"p190308-13","src":"Prüfung 8.3.2019 · Aufgabe 13 (auch 11.10.2019)","sec":"4.8","off":0,"auch":["11.10.2019"],
 "stem":"Sei $\\dim V=3$ und $a$, $b$, $c\\in V$ linear unabhängig.",
 "s":[
  {"t":"Sind $u$, $v$ verschiedene Elemente des Annullators von $\\{a,b\\}$, so sind sie linear abhängig.","a":1,"w":"$a,b$ sind linear unabhängig, also hat $[\\{a,b\\}]$ Dimension 2. Der Annullator hat dann Dimension $3-2=1$. In einem eindimensionalen Raum sind zwei Vektoren immer linear abhängig.","h":"Welche Dimension hat der Annullator von $\\{a,b\\}$?"},
  {"t":"Ist $u\\in \\{a,b\\}^\\circ$, $v\\in \\{a,c\\}^\\circ$, $w\\in \\{b,c\\}^\\circ$, so ist $\\{u,v,w\\}$ linear abhängig.","a":0,"w":"Weil $a,b,c$ eine Basis von $V$ ist, gibt es die Koordinatenformen $a^*,b^*,c^*$.\nGegenbeispiel: $u=c^*$ verschwindet auf $a,b$, $\\;v=b^*$ auf $a,c$ und $w=a^*$ auf $b,c$. Koordinatenformen einer Basis sind linear unabhängig.","h":"Denk an die Koordinatenformen der Basis $a,b,c$."},
  {"t":"Liegen $u$, $v$ in $\\{a,b\\}^\\circ$ und in $\\{b,c\\}^\\circ$, so gilt $u=v$.","a":1,"w":"Liegt $u$ in beiden Annullatoren, dann verschwindet $u$ auf $a$, $b$ und $c$. Das ist eine Basis von $V$, also ist $u=0$. Genauso ist $v=0$, also $u=v$.","h":"Auf welchen Vektoren verschwinden $u$ und $v$ insgesamt?"}
 ]},
{"id":"p190308-15","src":"Prüfung 8.3.2019 · Aufgabe 15","sec":"4.3","off":0,"fam":"p190308-15",
 "stem":"In $\\Q^{\\langle \\N\\rangle}$ sei $e_j$ der $j$-te Einheitsvektor. Für festes $f\\in \\Q^{\\langle \\N\\rangle}$ sei $\\xi (g)\\coloneqq \\sum f(n)g(n)$.",
 "s":[
  {"t":"$\\xi$ ist surjektiv.","a":0,"w":"$f$ darf hier auch die Nullfolge sein.\nGegenbeispiel: Für $f=0$ ist $\\xi(g)=0$ für alle $g$, also ist $\\xi$ nicht surjektiv. Für $f\\ne0$ wäre die Aussage richtig.","h":"Welche Folge $f$ ist hier auch erlaubt?"},
  {"t":"$\\xi$ ist in der Hülle der Koordinatenformen $e^{*}_0$, $e^{*}_1$, … enthalten.","a":1,"w":"$e^*_n(g)=g(n)$ liest das $n$-te Folgenglied ab. Also ist $\\xi=\\sum_nf(n)\\,e^*_n$. Diese Summe ist endlich, weil $f$ fast überall 0 ist.","h":"Schreibe $\\xi$ mit den Koordinatenformen $e^*_n$. Wie viele Summanden sind es?"},
  {"t":"$\\xi$ ist im Annullator einer unendlichen Teilmenge von $\\{e_j\\mid j\\in \\N\\}$ enthalten.","a":1,"w":"$\\xi(e_j)=f(j)$. Weil $f$ fast überall 0 ist, gibt es unendlich viele $j$ mit $f(j)=0$. Auf diesen $e_j$ verschwindet $\\xi$, liegt also im Annullator dieser unendlichen Menge.","h":"Für wie viele $j$ ist $\\xi(e_j)=f(j)=0$?"}
 ]},
{"id":"p190503-5","src":"Prüfung 3.5.2019 · Aufgabe 5","sec":"4.9","off":0,"fam":"p190503-5",
 "stem":"Seien $V$, $W$ Vektorräume, $f\\colon V\\to W$ linear, $f^T\\colon W^{*}\\to V^{*}$ die transponierte Abbildung.",
 "s":[
  {"t":"Ist $f$ injektiv, so ist $f^T$ auch injektiv.","a":0,"w":"Beim Transponieren vertauschen sich injektiv und surjektiv: $f^T$ ist genau dann injektiv, wenn $f$ surjektiv ist.\nGegenbeispiel: $f:K\\to K^2$, $x\\mapsto(x,0)$ ist injektiv. Die Form $b^*(x,y)=y$ ist nicht 0, aber $b^*\\circ f=0$. Also ist $f^T$ nicht injektiv.","h":"Beim Transponieren tauschen injektiv und surjektiv die Rollen."},
  {"t":"Ist $f$ surjektiv, so ist $f^T$ injektiv.","a":1,"w":"Sei $f^T(b^*)=b^*\\circ f=0$. Dann ist $b^*(f(v))=0$ für alle $v$. Weil $f$ surjektiv ist, sind die $f(v)$ schon alle Elemente von $W$. Also ist $b^*=0$, der Kern von $f^T$ ist $\\{0\\}$.","h":"Angenommen, $b^*\\circ f=0$. Was folgt, wenn $f$ jedes $w\\in W$ trifft?"},
  {"t":"Ist $f$ nicht injektiv, so ist $f^T$ auch nicht injektiv.","a":0,"w":"Ob $f^T$ injektiv ist, hängt davon ab, ob $f$ surjektiv ist, nicht ob $f$ injektiv ist.\nGegenbeispiel: $f:K^2\\to K$, $(x,y)\\mapsto x$ ist nicht injektiv, aber surjektiv. Also ist $f^T$ injektiv.","h":"Wovon hängt ab, ob $f^T$ injektiv ist?"}
 ]},
{"id":"p190503-7","src":"Prüfung 3.5.2019 · Aufgabe 7","sec":"4.4","off":0,
 "stem":"Sei $n\\ge1$. Auf $K^{n\\times n}$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}\\exists C\\in\\GL_n(K)\\;\\allowbreak(B=C^{-1}\\cdot A\\cdot C)$. Man nennt $A$ und $B$ dann ähnlich.",
 "s":[
  {"t":"$\\exists A\\;\\allowbreak \\forall B\\;\\allowbreak (R(A,B))$.","a":0,"w":"Eine solche Matrix $A$ wäre gleichzeitig zu $0$ und zu $E$ ähnlich. Zu $0$ ähnlich ist nur $0$ selbst, denn aus $C^{-1}AC=0$ folgt $A=C\\,0\\,C^{-1}=0$. Dann wäre $E=C^{-1}\\,0\\,C=0$, und das ist falsch.","h":"Welche Matrizen sind zur Nullmatrix ähnlich?"},
  {"t":"$\\forall A\\;\\allowbreak \\exists B\\;\\allowbreak (R(A,B))$.","a":1,"w":"Man nimmt $B=A$. Mit $C=E$ ist $E^{-1}AE=A$, also gilt $R(A,A)$.","h":"Für jedes $A$ darfst du ein eigenes $B$ wählen."},
  {"t":"$R$ ist transitiv.","a":1,"w":"Sei $B=D^{-1}AD$ und $G=C^{-1}BC$. Einsetzen gibt $G=C^{-1}D^{-1}A\\,D\\,C=(DC)^{-1}A\\,(DC)$. $DC$ ist als Produkt regulärer Matrizen regulär, also gilt $R(A,G)$.","h":"Seien $B=D^{-1}AD$ und $G=C^{-1}BC$. Setze ein und fasse die Matrizen links und rechts von $A$ zusammen."}
 ]},
{"id":"p190503-8","src":"Prüfung 3.5.2019 · Aufgabe 8","sec":"4.4","off":0,
 "stem":"Sei $n\\ge1$. Auf $K^{n\\times n}$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}\\exists C\\in\\GL_n(K)\\;\\allowbreak(B=C^{-1}\\cdot A\\cdot C)$. Man nennt $A$ und $B$ dann ähnlich.",
 "s":[
  {"t":"$R$ ist eine Äquivalenzrelation.","a":1,"w":"Reflexiv: Mit $C=E$ ist $E^{-1}AE=A$.\nSymmetrisch: Aus $B=C^{-1}AC$ folgt $A=CBC^{-1}$, also dieselbe Form mit der Matrix $C^{-1}$.\nTransitiv: Aus $B=D^{-1}AD$ und $G=C^{-1}BC$ folgt $G=(DC)^{-1}A(DC)$.","h":"Prüfe reflexiv, symmetrisch und transitiv. $C$ ist regulär."},
  {"t":"$R$ ist eine Halbordnung.","a":0,"w":"Die Antisymmetrie fehlt für $n\\ge2$: Verschiedene Matrizen können in beide Richtungen in Relation stehen.\nGegenbeispiel: $A=\\m{1&0\\\\0&0}$ und $B=\\m{0&0\\\\0&1}$. Vertauscht man die beiden Basisvektoren, geht $A$ in $B$ über und umgekehrt. Aber $A\\ne B$.","h":"Gibt es zwei verschiedene ähnliche Matrizen?"},
  {"t":"$\\exists C_1,\\dots,C_n\\in K^{n\\times n}\\;\\allowbreak \\forall i\\ne j\\colon \\lnot R(C_i,C_j)$.","a":1,"w":"Ähnliche Matrizen haben denselben Rang. In $K^{n\\times n}$ gibt es Matrizen mit Rang $0,1,\\dots,n$. Wählt man $C_i$ mit Rang $i-1$ für $i=1,\\dots,n$, dann sind je zwei davon nicht ähnlich.","h":"Ähnliche Matrizen haben denselben Rang. Welche Ränge gibt es?"}
 ]},
{"id":"p190503-11","src":"Prüfung 3.5.2019 · Aufgabe 11","sec":"4.6","off":0,
 "stem":"Seien $A\\coloneqq \\m{1&1\\\\1&1\\\\1&1}$, $B\\coloneqq \\m{2&2\\\\4&4\\\\0&0}\\in \\R^{3\\times 2}$ und $f_A$, $f_B\\colon \\R^2\\to \\R^3$ die zugehörigen linearen Abbildungen $x\\mapsto A\\cdot x$ und $x\\mapsto B\\cdot x$.",
 "s":[
  {"t":"Der Defekt von $f_A$ ist gleich jenem von $f_B$.","a":1,"w":"In $A$ sind beide Spalten gleich, in $B$ auch. Beide Matrizen haben also Rang 1. Nach dem Rangsatz ist der Defekt jeweils $2-1=1$.","h":"Bestimme die Ränge beider Matrizen."},
  {"t":"$A$ und $B$ sind äquivalent.","a":1,"w":"Zwei Matrizen gleicher Größe sind genau dann äquivalent, wenn sie denselben Rang haben. Bei $A$ und bei $B$ sind jeweils beide Spalten gleich und nicht 0, der Rang ist also beide Male 1.","h":"Vergleiche die Ränge."},
  {"t":"Es existiert reguläres $D\\in \\R^{2\\times 2}$ mit $B=A\\cdot D$.","a":0,"w":"Jede Spalte von $A\\cdot D$ ist ein Vielfaches von $(1,1,1)^T$. Die Spalten von $B$ sind $(2,4,0)^T$, und das ist kein solches Vielfaches.","h":"Welche Spalten kann $A\\cdot D$ haben?"}
 ]},
{"id":"p191011-12","src":"Prüfung 11.10.2019 · Aufgabe 12","sec":"4.3","off":0,"auch":["10.1.2019"],
 "stem":"Sei $V\\coloneqq (\\Z_2)^{\\langle \\N\\rangle}$, $\\varphi (f)\\coloneqq \\sum f(n)$ (in $\\Z_2$), $g_j$ die Einheitsvektoren.",
 "s":[
  {"t":"$\\varphi$ ist eine surjektive Linearform von $V$.","a":1,"w":"Die Summe ist endlich und wird gliedweise gebildet, also ist $\\varphi$ linear. Für den Einheitsvektor $g_0$ ist $\\varphi(g_0)=1$. Damit werden 0 und 1 getroffen, das ist ganz $\\Z_2$.","h":"Die Summe ist endlich. Welche Werte erreicht $\\varphi$?"},
  {"t":"$\\varphi$ ist in der linearen Hülle von $\\{g^{*}_j\\}$ enthalten.","a":0,"w":"Eine Linearkombination benutzt nur endlich viele $g^*_j$ und ist deshalb nur auf endlich vielen $g_j$ ungleich 0. Aber $\\varphi(g_j)=1$ für jedes $j$. Also liegt $\\varphi$ nicht in der Hülle.","h":"Auf wie vielen $g_j$ ist $\\varphi$ ungleich 0?"},
  {"t":"$\\varphi$ ist injektiv.","a":0,"w":"Injektiv heißt, dass nur die Nullfolge auf 0 geht.\nGegenbeispiel: $g_0+g_1=(1,1,0,0,\\dots)$ ist nicht 0, aber $\\varphi(g_0+g_1)=1+1=0$ in $\\Z_2$.","h":"Suche eine Folge $\\ne0$ mit Summe 0 in $\\Z_2$."}
 ]},
{"id":"p191011-14","src":"Prüfung 11.10.2019 · Aufgabe 14","sec":"4.9","off":0,"fam":"p190503-5",
 "stem":"Seien $V$, $W$ Vektorräume und $f\\colon V\\to W$ linear.",
 "s":[
  {"t":"Ist $f$ injektiv, so ist $f^T$ auch injektiv.","a":0,"w":"Beim Transponieren vertauschen sich injektiv und surjektiv: $f^T$ ist genau dann injektiv, wenn $f$ surjektiv ist.\nGegenbeispiel: $f:K\\to K^2$, $x\\mapsto(x,0)$ ist injektiv. Die Form $b^*(x,y)=y$ ist nicht 0, aber $b^*\\circ f=0$. Also ist $f^T$ nicht injektiv.","h":"Beim Transponieren tauschen injektiv und surjektiv die Rollen."},
  {"t":"Ist $f$ surjektiv, so ist $f^T$ injektiv.","a":1,"w":"Sei $f^T(b^*)=b^*\\circ f=0$. Dann ist $b^*(f(v))=0$ für alle $v$. Weil $f$ surjektiv ist, sind die $f(v)$ schon alle Elemente von $W$. Also ist $b^*=0$, der Kern von $f^T$ ist $\\{0\\}$.","h":"Angenommen, $b^*\\circ f=0$. Was folgt, wenn $f$ jedes $w\\in W$ trifft?"},
  {"t":"Ist $f^T$ injektiv, so ist auch $f$ injektiv.","a":0,"w":"Aus „$f^T$ injektiv“ folgt, dass $f$ surjektiv ist. Injektiv muss $f$ nicht sein.\nGegenbeispiel: $f:K^2\\to K$, $(x,y)\\mapsto x$ ist surjektiv, also ist $f^T$ injektiv. Aber $f(0,1)=0$, also ist $f$ nicht injektiv.","h":"Welche Eigenschaft von $f$ gehört zu „$f^T$ ist injektiv“?"}
 ]},
{"id":"n4.2-1","src":"Neu · Linearformen","sec":"4.2",
 "stem":"Sei $V$ ein Vektorraum und $a^{*}\\in V^{*}\\setminus \\{0\\}$.",
 "s":[
  {"t":"$a^{*}$ ist surjektiv.","a":1,"w":"Das Bild ist ein Unterraum von $K$. $K$ hat Dimension 1, also gibt es nur die Unterräume $\\{0\\}$ und $K$. Wegen $a^*\\ne0$ ist das Bild nicht $\\{0\\}$, also ganz $K$.","h":"Welche Unterräume hat $K$?"},
  {"t":"$\\ker a^{*}$ hat ein eindimensionales Komplement.","a":1,"w":"Wähle ein $v$ mit $a^*(v)=1$. Jedes $x\\in V$ ist $x=\\big(x-a^*(x)\\,v\\big)+a^*(x)\\,v$, und der erste Teil liegt im Kern. Außerdem liegt $\\lambda v$ nur für $\\lambda=0$ im Kern. Also ist $[v]$ ein Komplement mit Dimension 1.","h":"Wähle ein $v$ mit $a^*(v)=1$ und zerlege $x$ mit Hilfe von $a^*(x)\\cdot v$."},
  {"t":"$a^{*}$ ist injektiv.","a":0,"w":"Das stimmt nur für $\\dim V=1$.\nGegenbeispiel: $a^*:\\R^2\\to\\R$, $(x,y)\\mapsto x$ ist nicht 0, schickt aber $(0,1)$ auf 0.","h":"Vergleiche die Dimensionen von $V$ und $K$."}
 ]},
{"id":"n4.3-1","src":"Neu · Duale Basis","sec":"4.3",
 "stem":"Sei $B=(b_1,\\,b_2,\\,\\dots)$ eine Basis von $V$ und $B^{*}$ die Menge der Koordinatenformen.",
 "s":[
  {"t":"$b^{*}_i(b_j)=\\delta_{ij}$.","a":1,"w":"$b^*_i(v)$ ist der Koeffizient von $b_i$, wenn man $v$ durch die Basis ausdrückt. Für $v=b_j$ ist dieser Koeffizient 1, falls $i=j$ ist, und sonst 0. Genau das bedeutet $\\delta_{ij}$.","h":"Schreibe $b_j$ als Linearkombination der Basis."},
  {"t":"Ist $\\dim V$ endlich, so ist $B^{*}$ eine Basis von $V^{*}$.","a":1,"w":"Die Koordinatenformen sind linear unabhängig: Setzt man $b_j$ in $\\sum\\lambda_ib^*_i=0$ ein, bleibt $\\lambda_j=0$. Sie erzeugen $V^*$: Jede Linearform ist $f=\\sum_if(b_i)\\,b^*_i$, und bei endlicher Dimension ist das eine endliche Summe.","h":"Sind die Koordinatenformen linear unabhängig? Wie viele sind es?"},
  {"t":"Ist $\\dim V$ unendlich, so ist $B^{*}$ eine Basis von $V^{*}$.","a":0,"w":"Mit endlichen Summen von Koordinatenformen erreicht man nicht alle Linearformen.\nGegenbeispiel: Die Linearform $f$ mit $f(b_i)=1$ für alle $i$. Eine Linearkombination der $b^*_i$ ist nur auf endlich vielen $b_i$ ungleich 0, $f$ aber auf allen.","h":"Betrachte die Linearform, die auf allen $b_i$ den Wert 1 hat."}
 ]},
{"id":"n4.4-1","src":"Neu · Basiswechsel","sec":"4.4",
 "stem":"Sei $\\dim V=n$, $B$, $B'$ Basen und $T$ die Übergangsmatrix.",
 "s":[
  {"t":"$T$ ist regulär.","a":1,"w":"Beide Basen lassen sich durcheinander ausdrücken. Ist $T'$ die Übergangsmatrix zurück, dann ist $T\\cdot T'=E$, denn hin und zurück ändert nichts. Also ist $T$ regulär mit $T^{-1}=T'$.","h":"Kann man die Umrechnung rückgängig machen?"},
  {"t":"Zu $B$ und jeder regulären Matrix $T$ gibt es eine Basis $B'$ mit Übergangsmatrix $T$.","a":1,"w":"Lies die Spalten von $T$ als Koordinaten bezüglich $B$. Das gibt $n$ Vektoren. Sie sind linear unabhängig, weil $T$ regulär ist, und in Dimension $n$ sind $n$ linear unabhängige Vektoren eine Basis $B'$.","h":"Lies die Spalten von $T$ als Koordinaten bezüglich $B$."},
  {"t":"Ähnliche Matrizen sind gleich.","a":0,"w":"Ähnliche Matrizen beschreiben dieselbe lineare Abbildung, aber in verschiedenen Basen. Dabei ändern sich die Einträge.\nGegenbeispiel: $\\m{1&0\\\\0&0}$ und $\\m{0&0\\\\0&1}$ sind ähnlich, man muss nur die Basisvektoren vertauschen. Gleich sind sie nicht.","h":"Ähnliche Matrizen beschreiben dieselbe Abbildung in verschiedenen Basen."}
 ]},
{"id":"n4.7-1","src":"Neu · LGS","sec":"4.7",
 "stem":"Sei $A\\in K^{m\\times n}$, $b\\in K^m$.",
 "s":[
  {"t":"$A\\cdot x=b$ ist genau dann lösbar, wenn $\\Rang A=\\Rang(A|b)$ ist.","a":1,"w":"$A\\cdot x$ ist eine Linearkombination der Spalten von $A$. Das System ist also genau dann lösbar, wenn $b$ im Spaltenraum von $A$ liegt. Dann ändert das Anhängen von $b$ den Rang nicht. Liegt $b$ nicht darin, wird der Rang um 1 größer.","h":"$A\\cdot x$ ist eine Linearkombination der Spalten von $A$. Wo muss $b$ also liegen?"},
  {"t":"Ist $m<n$, so hat $A\\cdot x=0$ eine nichttriviale Lösung.","a":1,"w":"Der Rang ist höchstens die Anzahl der Zeilen, also höchstens $m$. Der Lösungsraum hat Dimension $n-\\Rang A\\ge n-m>0$. Er enthält daher einen Vektor $\\ne0$.","h":"Wie groß kann der Rang höchstens sein? Welche Dimension hat der Lösungsraum?"},
  {"t":"Ist $m>n$, so ist $A\\cdot x=b$ unlösbar.","a":0,"w":"Mehr Gleichungen als Unbekannte heißt nicht, dass es keine Lösung gibt.\nGegenbeispiel: Für $b=0$ ist $x=0$ immer eine Lösung, egal wie viele Gleichungen es sind.","h":"Probiere eine sehr einfache rechte Seite."}
 ]},
{"id":"n4.8-1","src":"Neu · Annullator","sec":"4.8",
 "stem":"Sei $\\dim V=n<\\infty$, $U$, $W$ Unterräume, $\\dim U=k$.",
 "s":[
  {"t":"$\\dim U^\\circ=n-k$.","a":1,"w":"Ergänze eine Basis $b_1,\\dots,b_k$ von $U$ zu einer Basis $b_1,\\dots,b_n$ von $V$. Eine Linearform $\\sum\\lambda_ib^*_i$ verschwindet genau dann auf $U$, wenn $\\lambda_1=\\dots=\\lambda_k=0$ ist. Also ist $b^*_{k+1},\\dots,b^*_n$ eine Basis von $U^\\circ$, das sind $n-k$ Formen.","h":"Ergänze eine Basis von $U$ zu einer Basis von $V$. Welche Koordinatenformen verschwinden auf $U$?"},
  {"t":"$U^\\circ=V^{*}\\Leftrightarrow U=\\{0\\}$.","a":1,"w":"Ist $U=\\{0\\}$, dann verschwindet jede Linearform auf $U$, denn $f(0)=0$. Enthält $U$ dagegen ein $u\\ne0$, dann ergänze $u$ zu einer Basis. Es gibt eine Linearform mit $f(u)=1$, und die liegt nicht in $U^\\circ$.","h":"Gibt es zu einem $u\\ne0$ eine Linearform mit Wert 1 auf $u$?"},
  {"t":"$(U\\cap W)^\\circ=U^\\circ \\cap W^\\circ$.","a":0,"w":"Richtig ist $(U\\cap W)^\\circ=U^\\circ+W^\\circ$. Der Durchschnitt der Annullatoren gehört zur Summe: $U^\\circ\\cap W^\\circ=(U+W)^\\circ$.\nGegenbeispiel: Im $\\R^2$ seien $U=[e_1]$ und $W=[e_2]$. Dann ist $(U\\cap W)^\\circ=\\{0\\}^\\circ=V^*$, aber $U^\\circ\\cap W^\\circ=\\{0\\}$.","h":"Wie hängen $U^\\circ\\cap W^\\circ$ und $U+W$ zusammen?"}
 ]},
{"id":"n4.9-1","src":"Neu · Transponierte Abbildung","sec":"4.9",
 "stem":"Seien $f\\in L(U,V)$, $g\\in L(V,W)$, alle endlichdimensional.",
 "s":[
  {"t":"$\\Rang f^T=\\Rang f$.","a":1,"w":"Hat $f$ die Matrix $A$, dann hat $f^T$ bezüglich der dualen Basen die Matrix $A^T$. Der Rang von $A^T$ ist der Zeilenrang von $A$, und der ist gleich dem Spaltenrang.","h":"Welche Matrix hat $f^T$ bezüglich der dualen Basen?"},
  {"t":"$(g\\circ f)^T=g^T\\circ f^T$.","a":0,"w":"Die Reihenfolge dreht sich um: $(g\\circ f)^T=f^T\\circ g^T$. Denn $(g\\circ f)^T(c^*)=c^*\\circ g\\circ f=f^T(c^*\\circ g)=f^T(g^T(c^*))$. Die Formel in der Aussage ergibt meist nicht einmal Sinn, weil $f^T$ nach $U^*$ geht, $g^T$ aber auf $W^*$ definiert ist.","h":"Berechne $c^*\\circ g\\circ f$ Schritt für Schritt. Welche Transponierte kommt zuerst?"},
  {"t":"$(\\id_V)^T=\\id_{V^{*}}$.","a":1,"w":"$(\\id_V)^T$ schickt $a^*$ auf $a^*\\circ\\id_V=a^*$. Jede Linearform bleibt also gleich, und das ist die Identität auf $V^*$.","h":"Was ist $a^*\\circ\\id_V$?"}
 ]},
{"id":"p190131-9","src":"Prüfung 31.1.2019 · Frage 9","sec":"4.6","off":0,"fam":"p190131-9",
 "stem":"Gegeben seien $A\\coloneqq\\m{1&1\\\\1&1\\\\1&1}$, $B\\coloneqq\\m{1&2\\\\-2&-4\\\\0&0}\\in\\Q^{3\\times2}$.",
 "s":[
  {"t":"Die beiden Matrizen sind äquivalent.","a":1,"w":"Zwei Matrizen gleicher Größe sind genau dann äquivalent, wenn sie denselben Rang haben. In $A$ sind beide Spalten gleich. In $B$ ist die zweite Spalte das Doppelte der ersten. Beide haben also Rang 1.","h":"Vergleiche die Ränge."},
  {"t":"Es existiert eine reguläre Matrix $C\\in\\Q^{3\\times3}$ sodass $B=C\\cdot A$.","a":0,"w":"Multiplizieren von links ändert nur Zeilen: Jede Zeile von $C\\cdot A$ ist eine Linearkombination der Zeilen von $A$, also ein Vielfaches von $(1,1)$. Die erste Zeile von $B$ ist $(1,2)$, und die ist kein Vielfaches davon.","h":"Welche Zeilen kann $C\\cdot A$ haben?"},
  {"t":"Es existiert eine reguläre Matrix $C\\in\\Q^{2\\times2}$ sodass $B=A\\cdot C$.","a":0,"w":"Multiplizieren von rechts ändert nur Spalten: Jede Spalte von $A\\cdot C$ ist ein Vielfaches von $(1,1,1)^T$. Die erste Spalte von $B$ ist $(1,-2,0)^T$, und die ist kein Vielfaches davon.","h":"Welche Spalten kann $A\\cdot C$ haben?"}
 ]},
{"id":"p190131-12","src":"Prüfung 31.1.2019 · Frage 12","sec":"4.7","off":0,"fam":"p190131-12",
 "stem":"Über $\\Z_2$ seien $A\\coloneqq\\m{1&1&1&1\\\\1&0&0&0\\\\0&1&1&1\\\\1&1&1&1}$ und $t\\coloneqq\\m{1\\\\1\\\\1\\\\1}$.",
 "s":[
  {"t":"Der Lösungsraum des durch $A$ definierten homogenen linearen Gleichungssystems ist eindimensional.","a":0,"w":"Zeile 4 ist gleich Zeile 1, und Zeile 1 ist die Summe von Zeile 2 und Zeile 3. Zeile 2 und 3 sind linear unabhängig, also ist der Rang 2. Der Lösungsraum hat Dimension $4-2=2$.","h":"Welche Zeilen sind über $\\Z_2$ überflüssig?"},
  {"t":"$t$ ist ein Element des Bildes der durch $A$ definierten linearen Abbildung.","a":0,"w":"Gesucht ist $x$ mit $A\\cdot x=t$. Zeile 2 verlangt $x_1=1$, Zeile 3 verlangt $x_2+x_3+x_4=1$. Zusammen ist $x_1+x_2+x_3+x_4=1+1=0$. Zeile 1 verlangt aber, dass diese Summe 1 ist. Also gibt es keine Lösung.","h":"Welche Beziehung gilt zwischen den Zeilen von $A$? Sie gilt dann auch für die Einträge von $A\\cdot x$."},
  {"t":"Die durch die Zeilen von $A$ gegebenen Linearformen von $(\\Z_2)^4$ sind Elemente des Annullators von $\\{t\\}$.","a":0,"w":"Im Annullator von $\\{t\\}$ liegen die Linearformen, die $t$ auf 0 abbilden. Zeile 2 ergibt auf $t$ aber $1\\cdot1+0+0+0=1\\ne0$. Schon eine Zeile, die nicht passt, macht die Aussage falsch.","h":"Berechne jede Zeile mal $t$ über $\\Z_2$.","sec":"4.8"}
 ]},
{"id":"p190131-15","src":"Prüfung 31.1.2019 · Frage 15","sec":"4.3","off":0,"fam":"p190131-15",
 "stem":"Sei $V\\le\\Q^{\\Q}$ aufgespannt von $g_j\\colon x\\mapsto x^j$ für $j=0,1,2,\\dots$ Sei $\\xi\\colon V\\to\\Q$, $\\xi(a_0g_0+\\dots+a_ng_n)\\coloneqq a_1+2a_2+\\dots+na_n$.",
 "s":[
  {"t":"$\\xi$ ist im Annullator der Menge $\\{g_0,g_1,\\dots\\}$ enthalten.","a":0,"w":"Dafür müsste $\\xi(g_j)=0$ für alle $j$ sein. Es ist aber $\\xi(g_1)=1$. Allgemein ist $\\xi(g_j)=j$.\nMerke: Die $g_j$ sind eine Basis von $V$. Auf einer ganzen Basis 0 ist nur die Nullform.","h":"Berechne $\\xi(g_1)$.","sec":"4.8"},
  {"t":"Die Linearformen $g^*_0,g^*_1,\\dots$ sind linear unabhängig.","a":1,"w":"$g^*_j$ liest den Koeffizienten $a_j$ ab. Sei $\\lambda_0g^*_0+\\dots+\\lambda_ng^*_n=0$. Einsetzen von $g_k$ lässt nur $\\lambda_k$ übrig, also ist $\\lambda_k=0$ für jedes $k$.","h":"Setze in $\\sum\\lambda_jg^*_j=0$ ein $g_k$ ein."},
  {"t":"$\\xi$ ist in der Hülle der Linearformen $g^*_0,g^*_1,\\dots$ enthalten.","a":0,"w":"Eine Linearkombination benutzt nur endlich viele $g^*_j$ und ist deshalb nur auf endlich vielen $g_k$ ungleich 0. Aber $\\xi(g_k)=k\\ne0$ für jedes $k\\ge1$, das sind unendlich viele.","h":"Auf wie vielen $g_k$ ist $\\xi$ ungleich 0?"}
 ]}
);
MC.push(
{"id":"m4.7-1","sec":"4.7","q":"Ein homogenes lineares Gleichungssystem hat 3 Gleichungen, 5 Unbekannte und Rang 3. Welche Dimension hat der Lösungsraum?","o":["2","3","5","0"],"c":[0],"h":"Die Dimension ist die Anzahl der Unbekannten minus Rang.","w":"Die Dimension des Lösungsraums ist die Anzahl der Unbekannten minus Rang: $5-3=2$."},
{"id":"m4.8-1","sec":"4.8","q":"Sei $\\dim V=6$ und $\\dim U=2$. Was ist $\\dim U^\\circ$?","o":["2","4","6","8"],"c":[1],"h":"$\\dim U$ und $\\dim U^\\circ$ ergeben zusammen $\\dim V$.","w":"Im Annullator $U^\\circ$ liegen die Linearformen, die auf $U$ verschwinden. Seine Dimension ist $\\dim V-\\dim U=6-2=4$."},
{"id":"m2-4.2-1","sec":"4.2","q":"Sei $\\varphi(x,y,z)=x+y+z$ auf $\\R^3$. Was ist $\\dim\\ker\\varphi$?","o":["2","1","3","0"],"c":[0],"h":"Welchen Rang hat eine Linearform $\\ne0$?","w":"$\\varphi$ ist eine Linearform und nicht 0, hat also Rang 1. Nach dem Rangsatz ist $\\dim\\ker\\varphi=3-1=2$. Der Kern ist die Ebene $x+y+z=0$."},
{"id":"m2-4.3-1","sec":"4.3","q":"Sei $b_1=(1,0)$, $b_2=(1,1)$ eine Basis des $\\R^2$. Was ist $b^*_1(x,y)$?","o":["$x-y$","$x$","$y$","$x+y$"],"c":[0],"h":"$b^*_1$ liest den Koeffizienten von $b_1$ in der Darstellung von $(x,y)$ ab.","w":"$b^*_1(x,y)$ ist der Koeffizient von $b_1$ in der Darstellung von $(x,y)$. Aus $(x,y)=\\alpha(1,0)+\\beta(1,1)$ folgt $\\beta=y$ und $\\alpha=x-y$."},
{"id":"m2-4.6-1","sec":"4.6","q":"Wie viele Einsen hat die Normalform einer $3\\times 4$-Matrix vom Rang 2?","o":["2","3","4","6"],"c":[0],"h":"Die Normalform hängt nur vom Rang ab.","w":"Die Normalform einer Matrix vom Rang $r$ hat links oben die Einheitsmatrix $E_r$ und sonst nur Nullen. Die Anzahl der Einsen ist also der Rang, hier 2."},
{"id":"m2-4.7-1","sec":"4.7","q":"Was ist die Lösungsmenge von $x+y=1$, $x+y=2$ über $\\R$?","o":["$\\emptyset$","eine Gerade","ein Punkt","$\\R^2$"],"c":[0],"h":"Ziehe die Gleichungen voneinander ab.","w":"Zieht man die Gleichungen voneinander ab, bleibt $0=1$. Das ist unmöglich, also gibt es keine Lösung."},
{"id":"m2-4.7-2","sec":"4.7","q":"Was ist die Lösungsmenge von $x+2y=3$ über $\\R$?","o":["eine affine Gerade (kein Unterraum)","ein Unterraum","leer","ganz $\\R^2$"],"c":[0],"h":"Ist $(0,0)$ eine Lösung?","w":"Eine Lösung ist $(3,0)$, und die homogene Gleichung $x+2y=0$ hat die Lösungen $[(-2,1)]$. Die Lösungsmenge ist also die Gerade $(3,0)+[(-2,1)]$. Durch 0 geht sie nicht, denn $0+0\\ne3$."},
{"id":"m2-4.9-1","sec":"4.9","q":"$f$ hat bezüglich der Basen $B$, $C$ die Matrix $A$. Welche Matrix hat $f^T$ bezüglich der dualen Basen?","o":["$A^T$","$A^{-1}$","$A$","$-A$"],"c":[0],"h":"Probiere $f\\colon\\R^2\\to\\R^3$. Welches Format muss die Matrix von $f^T$ haben?","w":"Bezüglich der dualen Basen gehört zu $f^T$ genau die transponierte Matrix $A^T$. Daher kommt der Name „transponierte Abbildung“."}
);
