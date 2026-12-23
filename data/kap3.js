// Kapitel 3: Aufgaben (Wahr/Falsch) und Multiple Choice. Format siehe README.
AUFGABEN.push(
{"id":"p250117-2","src":"Prüfung 17.1.2025 · Frage 2","sec":"3.5","auch":["10.1.2019"],
 "stem":"Sei $K$ ein Körper, $\\{b_1,b_2,b_3\\}$ und $\\{c_1,c_2,c_3\\}$ zwei Basen des $K^3$. $B\\in K^{3\\times 3}$ habe die Spalten $b_1,b_2,b_3$, $C\\in K^{3\\times 3}$ die Spalten $c_1,c_2,c_3$.",
 "s":[
  {"t":"$B$ ist regulär.","a":1,"w":"Die Spalten von $B$ sind eine Basis des $K^3$, also linear unabhängig. Eine $3\\times3$-Matrix mit drei linear unabhängigen Spalten hat Rang 3 und ist damit regulär.","h":"Was weißt du über die Spalten von $B$?"},
  {"t":"$\\exists D\\in K^{3\\times 3}\\;\\allowbreak (C=B\\cdot D)$.","a":1,"w":"Die Spalten von $B$ sind eine Basis, also ist $B$ regulär und $B^{-1}$ existiert. Mit $D=B^{-1}C$ ist $B\\cdot D=B\\,B^{-1}C=C$. Anschaulich: In den Spalten von $D$ stehen die Koordinaten der $c_i$ bezüglich der $b_i$.","h":"Gibt es $B^{-1}$? Löse $C=B\\cdot D$ nach $D$ auf."},
  {"t":"$B\\cdot C$ ist nicht regulär.","a":0,"w":"In $B$ und in $C$ stehen Basen als Spalten, beide Matrizen sind also regulär. Das Produkt regulärer Matrizen ist wieder regulär, die Inverse ist $(BC)^{-1}=C^{-1}B^{-1}$.","h":"Was weiß man über das Produkt zweier regulärer Matrizen?"}
 ]},
{"id":"p250117-3","src":"Prüfung 17.1.2025 · Frage 3","sec":"3.2","auch":["10.1.2019"],"fam":"p190308-4",
 "stem":"Sei $X$ ein unendlichdimensionaler Vektorraum über $\\R$, $S$ eine endliche linear unabhängige Teilmenge von $X$ und $f\\colon S\\to \\R^3$ eine Funktion.",
 "s":[
  {"t":"$f$ läßt sich zu einer linearen Abbildung von $X$ nach $\\R^3$ fortsetzen.","a":1,"w":"$S$ ist linear unabhängig, also kann man $S$ zu einer Basis $B$ von $X$ ergänzen. Auf einer Basis darf man die Werte einer linearen Abbildung beliebig vorgeben. Nimm auf $S$ die Werte von $f$ und auf den ergänzten Vektoren zum Beispiel 0. Dazu gibt es genau eine lineare Abbildung, und sie setzt $f$ fort.","h":"Ergänze $S$ zu einer Basis von $X$."},
  {"t":"$f$ läßt sich eindeutig zu einer linearen Abbildung von $X$ nach $\\R^3$ fortsetzen.","a":0,"w":"Eindeutig wäre die Fortsetzung nur, wenn $S$ schon ganz $X$ erzeugt. $S$ ist aber endlich und $X$ unendlichdimensional.\nGegenbeispiel: Ergänze $S$ zu einer Basis und wähle einen ergänzten Vektor $b$. Eine Fortsetzung schickt $b$ auf $0$, eine andere schickt $b$ auf $e_1$.","h":"Kann eine endliche Menge $S$ ganz $X$ erzeugen?"},
  {"t":"Es gibt unendlich viele paarweise verschiedene Fortsetzungen von $f$ zu einer linearen Abbildung $X\\to \\R^3$.","a":1,"w":"Ergänze $S$ zu einer Basis und wähle einen ergänzten Vektor $b$. Den gibt es, weil $S$ endlich und $X$ unendlichdimensional ist. Für jedes $t\\in\\R$ gibt es eine Fortsetzung, die $b$ auf $t\\cdot e_1$ schickt. Verschiedene $t$ geben verschiedene Abbildungen, also unendlich viele.","h":"Welche Werte darf man auf einem ergänzten Basisvektor wählen?"}
 ]},
{"id":"p250117-5","src":"Prüfung 17.1.2025 · Frage 5","sec":"3.4","auch":["10.1.2019"],"fam":"p191011-5",
 "stem":"Sei $K$ ein Körper. Auf $K^{5\\times 5}$ definieren wir $R(A,B)\\mathrel{:\\Leftrightarrow}\\exists C\\in K^{5\\times 5}\\;\\allowbreak (A=C\\cdot B)$.",
 "s":[
  {"t":"$R$ ist reflexiv.","a":1,"w":"Gesucht ist zu jedem $A$ ein $C$ mit $A=C\\cdot A$. Die Einheitsmatrix $C=E$ leistet das.","h":"Welches $C$ erfüllt $A=C\\cdot A$?"},
  {"t":"$R$ ist symmetrisch.","a":0,"w":"Aus $A=C\\cdot B$ folgt nur dann $B=C'\\cdot A$, wenn man $C$ rückgängig machen kann.\nGegenbeispiel: $R(0,E)$ gilt mit $C=0$. $R(E,0)$ hieße $E=C\\cdot0=0$, und das ist falsch.","h":"Probiere die Nullmatrix und die Einheitsmatrix in beide Richtungen."},
  {"t":"$R$ ist transitiv.","a":1,"w":"Sei $A=C\\cdot B$ und $B=D\\cdot G$. Einsetzen gibt $A=C\\cdot(D\\cdot G)=(C\\cdot D)\\cdot G$. Also gilt $R(A,G)$ mit der Matrix $C\\cdot D$.","h":"Seien $A=C\\cdot B$ und $B=D\\cdot G$. Setze das zweite in das erste ein."}
 ]},
{"id":"p250117-7","src":"Prüfung 17.1.2025 · Frage 7","sec":"3.6","auch":["10.1.2019","31.1.2019"],"fam":"p190308-9",
 "stem":"Sei $V$ ein Vektorraum über $\\Z_2$ mit Basis $\\{b_1,b_2,b_3\\}$ und $f\\in L(V,(\\Z_2)^2)$ mit $f(b_1)=\\m{0\\\\1}$, $f(b_2)=\\m{1\\\\0}$, $f(b_3)=\\m{1\\\\1}$.",
 "s":[
  {"t":"$f$ ist injektiv.","a":0,"w":"Der Zielraum hat nur Dimension 2, also ist der Rang höchstens 2. Nach dem Rangsatz ist der Defekt mindestens $3-2=1$. Der Kern enthält also einen Vektor $\\ne0$.\nMerke: Eine lineare Abbildung in einen Raum kleinerer Dimension ist nie injektiv.","h":"Vergleiche die Dimensionen von $V$ und vom Zielraum."},
  {"t":"Der Rang von $f$ beträgt 1.","a":0,"w":"Der Rang ist die Anzahl linear unabhängiger Bilder der Basisvektoren. $f(b_1)=(0,1)^T$ und $f(b_2)=(1,0)^T$ sind linear unabhängig. Der Rang ist also 2.","h":"Wie viele der drei Bilder sind linear unabhängig?"},
  {"t":"$f$ ist surjektiv.","a":1,"w":"$f(b_1)=(0,1)^T$ und $f(b_2)=(1,0)^T$ erzeugen zusammen schon ganz $(\\Z_2)^2$. Also ist das Bild der ganze Zielraum.","h":"Erzeugen die Bilder der Basisvektoren den ganzen Zielraum?"}
 ]},
{"id":"p250117-8","src":"Prüfung 17.1.2025 · Frage 8","sec":"3.6","auch":["10.1.2019"],
 "stem":"Sei $V$ ein Vektorraum über $\\Z_2$ mit Basis $\\{b_1,b_2,b_3\\}$ und $f\\in L(V,(\\Z_2)^2)$ mit $f(b_1)=\\m{0\\\\1}$, $f(b_2)=\\m{1\\\\0}$, $f(b_3)=\\m{1\\\\1}$.",
 "s":[
  {"t":"$f(b_1+b_2)=\\m{0\\\\0}$.","a":0,"w":"Weil $f$ linear ist, gilt $f(b_1+b_2)=f(b_1)+f(b_2)=\\m{0\\\\1}+\\m{1\\\\0}=\\m{1\\\\1}$.","h":"$f$ ist linear, also ist $f(b_1+b_2)=f(b_1)+f(b_2)$."},
  {"t":"Der Defekt von $f$ beträgt 2.","a":0,"w":"$f(b_1)$ und $f(b_2)$ sind linear unabhängig, der Rang ist also 2. Nach dem Rangsatz ist der Defekt $3-2=1$.","h":"Bestimme zuerst den Rang, dann hilft der Rangsatz."},
  {"t":"Der Kern von $f$ enthält genau 2 Elemente.","a":1,"w":"Der Rang ist 2, der Defekt also $3-2=1$. Ein eindimensionaler Raum über $\\Z_2$ hat genau $2^1=2$ Elemente. Konkret besteht der Kern aus $0$ und $b_1+b_2+b_3$, denn $f(b_1+b_2+b_3)=(0+1+1,\\;1+0+1)^T=(0,0)^T$.","h":"Bestimme den Defekt. Wie viele Elemente hat ein Raum dieser Dimension über $\\Z_2$?"}
 ]},
{"id":"p250117-9","src":"Prüfung 17.1.2025 · Frage 9","sec":"3.5","fam":"p190110-9",
 "stem":"Sei $\\{b_1,b_2\\}$ eine Basis des $\\R^2$ und $c_1\\coloneqq b_1-b_2$, $c_2\\coloneqq-b_1+2b_2$.",
 "s":[
  {"t":"$\\{c_1,c_2\\}$ ist linear unabhängig.","a":1,"w":"Setze eine Linearkombination gleich 0 und sortiere nach $b_1,b_2$:\n$\\lambda c_1+\\mu c_2=(\\lambda-\\mu)\\,b_1+(-\\lambda+2\\mu)\\,b_2=0$.\nWeil $b_1,b_2$ linear unabhängig sind, müssen beide Klammern 0 sein. Aus $\\lambda=\\mu$ und $\\lambda=2\\mu$ folgt $\\mu=0$ und damit $\\lambda=0$.","h":"Setze $\\lambda c_1+\\mu c_2=0$ an und sortiere nach $b_1,b_2$.","sec":"2.4"},
  {"t":"$\\{c_1,b_1\\}$ ist linear unabhängig.","a":1,"w":"Setze $\\lambda c_1+\\mu b_1=0$ an. Mit $c_1=b_1-b_2$ wird daraus $(\\lambda+\\mu)\\,b_1-\\lambda\\,b_2=0$. Da $b_1,b_2$ linear unabhängig sind, folgt $\\lambda=0$ und dann $\\mu=0$.","h":"Setze $\\lambda c_1+\\mu b_1=0$ an und sortiere nach $b_1,b_2$.","sec":"2.4"},
  {"t":"Die Matrix $\\m{1&-1\\\\-1&2}$ ist regulär.","a":1,"w":"Eine $2\\times2$-Matrix ist regulär, wenn ihre Zeilen keine Vielfachen voneinander sind. Aus $(-1,2)=\\lambda(1,-1)$ würde $\\lambda=-1$ und zugleich $\\lambda=-2$ folgen, das geht nicht. Auch die Determinante zeigt es: $1\\cdot2-(-1)\\cdot(-1)=1\\ne0$.","h":"Berechne die Determinante oder vergleiche die Zeilen."}
 ]},
{"id":"p250131-3","src":"Prüfung 31.1.2025 · Frage 3","sec":"3.2","auch":["31.1.2019"],"fam":"p190308-4",
 "stem":"Sei $X$ ein unendlichdimensionaler Vektorraum über $\\Q$, $S$ ein Erzeugendensystem von $X$ und $f\\colon S\\to \\Q^4$ eine Funktion.",
 "s":[
  {"t":"$f$ hat höchstens endlich viele paarweise verschiedene Fortsetzungen zu einer linearen Abbildung $X\\to \\Q^4$.","a":1,"w":"Eine lineare Abbildung ist durch ihre Werte auf einem Erzeugendensystem vollständig festgelegt, denn jeder Vektor ist eine Linearkombination davon. Also gibt es höchstens eine Fortsetzung. Damit sind es insbesondere höchstens endlich viele.","h":"Wodurch ist eine lineare Abbildung eindeutig festgelegt?"},
  {"t":"$f$ läßt sich zu einer linearen Abbildung von $X$ nach $\\Q^4$ fortsetzen.","a":0,"w":"$S$ kann linear abhängig sein. Dann sind die Werte nicht frei wählbar.\nGegenbeispiel: $S$ enthalte $s\\ne0$ und $2s$, und es sei $f(s)=e_1$, $f(2s)=0$. Eine lineare Fortsetzung $g$ müsste $g(2s)=2g(s)=2e_1\\ne0$ erfüllen.","h":"Darf $S$ linear abhängig sein? Was gilt dann für die Werte?"},
  {"t":"Wenn $g$, $h$ zwei lineare Fortsetzungen von $f$ auf $X$ sind, so gilt $g=h$.","a":1,"w":"Jedes $x\\in X$ ist eine Linearkombination $x=\\sum\\lambda_is_i$ mit $s_i\\in S$. Also ist $g(x)=\\sum\\lambda_if(s_i)=h(x)$. Zwei lineare Abbildungen, die auf einem Erzeugendensystem übereinstimmen, sind gleich.","h":"Schreibe $x$ als Linearkombination von Vektoren aus $S$ und wende $g$ und $h$ an."}
 ]},
{"id":"p250131-4","src":"Prüfung 31.1.2025 · Frage 4","sec":"3.2","auch":["31.1.2019"],"fam":"p250131-4",
 "stem":"Sei $f$ eine lineare Abbildung $V\\to V$, $B$ eine Basis von $\\ker f$, und $b$, $c\\in V\\setminus [B]$ verschieden.",
 "s":[
  {"t":"Wenn $\\{b,c\\}$ linear abhängig ist, so gilt $f(b)\\ne f(c)$.","a":1,"w":"$b$ und $c$ liegen nicht in $[B]=\\ker f$, sind also beide $\\ne0$ mit $f(b)\\ne0$. Sind sie linear abhängig, dann ist $c=\\lambda b$, und wegen $b\\ne c$ ist $\\lambda\\ne1$. Damit ist $f(c)-f(b)=(\\lambda-1)f(b)\\ne0$.","h":"Schreibe $c=\\lambda b$. Was gilt für $\\lambda$ und für $f(b)$?"},
  {"t":"Wenn $\\{b,c\\}$ linear unabhängig ist, so gilt $f(b)\\ne f(c)$.","a":0,"w":"Zwei Vektoren haben dasselbe Bild, sobald sie sich um einen Kernvektor unterscheiden.\nGegenbeispiel: $f:\\R^2\\to\\R^2$, $(x,y)\\mapsto(x,0)$ mit Kern $[e_2]$. Für $b=e_1$ und $c=e_1+e_2$ ist $\\{b,c\\}$ linear unabhängig, aber $f(b)=f(c)=e_1$.","h":"Was passiert, wenn sich $b$ und $c$ um einen Kernvektor unterscheiden?"},
  {"t":"Wenn $\\{b,c\\}\\cup B$ linear unabhängig ist, so gilt $f(b)\\ne f(c)$.","a":1,"w":"Angenommen $f(b)=f(c)$. Dann ist $f(b-c)=0$, also liegt $b-c$ in $\\ker f=[B]$. Damit ist $b-c$ eine Linearkombination von $B$, und $\\{b,c\\}\\cup B$ wäre linear abhängig. Das widerspricht der Voraussetzung.","h":"Angenommen, $f(b)=f(c)$. Wo liegt $b-c$?"}
 ]},
{"id":"p250131-7","src":"Prüfung 31.1.2025 · Frage 7","sec":"3.6","fam":"p190308-9",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=3$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^2)$ mit $f(b_1)=\\m{0\\\\1}$, $f(b_2)=\\m{1\\\\1+1}$, $f(b_3)=\\m{1+1\\\\1+1+1}$.",
 "s":[
  {"t":"$f$ ist surjektiv.","a":1,"w":"In Charakteristik 3 ist $1+1=2$ und $1+1+1=0$. Also ist $f(b_1)=(0,1)^T$ und $f(b_2)=(1,2)^T$. Diese beiden sind linear unabhängig, weil $f(b_2)$ wegen der ersten Komponente kein Vielfaches von $f(b_1)$ ist. Zwei linear unabhängige Vektoren erzeugen $K^2$.","h":"Rechne zuerst $1+1$ und $1+1+1$ in Charakteristik 3 aus."},
  {"t":"Der Defekt von $f$ beträgt 1.","a":1,"w":"$f(b_1)=(0,1)^T$ und $f(b_2)=(1,2)^T$ sind linear unabhängig, also ist der Rang $2=\\dim K^2$. Nach dem Rangsatz ist der Defekt $3-2=1$.","h":"Wie viele der drei Bilder sind linear unabhängig? Dann Rangsatz."},
  {"t":"Der Rang von $f$ beträgt 1.","a":0,"w":"$f(b_1)=(0,1)^T$ und $f(b_2)=(1,2)^T$ sind linear unabhängig. Damit ist der Rang mindestens 2, und mehr als $\\dim K^2=2$ geht nicht. Der Rang ist also 2.","h":"Sind $f(b_1)$ und $f(b_2)$ Vielfache voneinander?"}
 ]},
{"id":"p250131-9","src":"Prüfung 31.1.2025 · Frage 9","sec":"3.3","fam":"p190131-10",
 "stem":"Sei $f\\colon \\Q^2\\to \\Q^3$, $(x,y)^T\\mapsto (x+y)\\cdot \\m{1\\\\1\\\\1}+y\\cdot \\m{1\\\\0\\\\1}$. $e_1,e_2,e_3$ kanonisch, $e'_1\\coloneqq e_1$, $e'_2\\coloneqq e_2$, $e'_3\\coloneqq e_1+e_2+e_3$.",
 "s":[
  {"t":"Der Vektor mit den Koordinaten $(1,1,1)^T$ bezüglich $(e'_1,e'_2,e'_3)$ ist im Bild von $f$ enthalten.","a":0,"w":"Zuerst $f$ ausrechnen: $f(x,y)=(x+2y,\\;x+y,\\;x+2y)^T$. Im Bild sind also erste und dritte Komponente immer gleich.\nDie Koordinaten $(1,1,1)$ bezüglich der neuen Basis bedeuten $e'_1+e'_2+e'_3=(1,0,0)+(0,1,0)+(1,1,1)=(2,2,1)$. Hier ist $2\\ne1$, der Vektor liegt also nicht im Bild.","h":"Rechne den Vektor $e'_1+e'_2+e'_3$ aus. Was haben alle Vektoren im Bild gemeinsam?"},
  {"t":"$f((1,1)^T)$, koordinatisiert nach $(e_1,e_2,e_3)$, ist gleich $(3,2,3)^T$.","a":1,"w":"Einsetzen: $f((1,1)^T)=2\\cdot(1,1,1)^T+1\\cdot(1,0,1)^T=(3,2,3)^T$. Bezüglich der kanonischen Basis sind die Koordinaten einfach die Einträge.","h":"Setze $x=y=1$ ein."},
  {"t":"$f((1,1)^T)$, koordinatisiert nach $(e'_1,e'_2,e'_3)$, ist gleich $(0,0,2)^T$.","a":0,"w":"Es ist $f((1,1)^T)=(3,2,3)^T$. Gesucht sind $a,b,c$ mit $a\\,e'_1+b\\,e'_2+c\\,e'_3=(a+c,\\;b+c,\\;c)^T=(3,2,3)^T$. Von unten gelesen: $c=3$, $b=-1$, $a=0$. Die Koordinaten sind also $(0,-1,3)^T$ und nicht $(0,0,2)^T$.","h":"Setze $a\\,e'_1+b\\,e'_2+c\\,e'_3$ gleich $f((1,1)^T)$ und beginne mit der letzten Komponente."}
 ]},
{"id":"p250307-4","src":"Prüfung 7.3.2025 · Frage 4","sec":"3.4","auch":["10.1.2019"],"fam":"p191011-5",
 "stem":"Sei $K$ ein Körper. Auf $K^{7\\times 7}$ sei $R(A,B)\\mathrel{:\\Leftrightarrow}\\exists C\\in K^{7\\times 7}\\;\\allowbreak (A=C\\cdot B)$.",
 "s":[
  {"t":"$R$ ist eine Äquivalenzrelation.","a":0,"w":"Die Symmetrie fehlt.\nGegenbeispiel: $R(0,E)$ gilt wegen $0=0\\cdot E$. $R(E,0)$ hieße $E=C\\cdot0=0$, und das ist falsch.","h":"Probiere die Nullmatrix und die Einheitsmatrix in beide Richtungen."},
  {"t":"$R$ ist eine Halbordnung.","a":0,"w":"Die Antisymmetrie fehlt: Zwei verschiedene Matrizen können sich gegenseitig erreichen.\nGegenbeispiel: Sei $P$ die Matrix, die aus $E$ durch Vertauschen der ersten beiden Zeilen entsteht. Dann ist $P\\cdot P=E$. Also gilt $P=P\\cdot E$ und $E=P\\cdot P$, das heißt $R(P,E)$ und $R(E,P)$. Aber $P\\ne E$.","h":"Gibt es zwei verschiedene Matrizen mit $A=C\\cdot B$ und $B=C'\\cdot A$? Denk an Zeilenvertauschungen."},
  {"t":"Es existiert ein $D\\in K^{7\\times 7}$ sodass für alle $A$ die Relation $R(A,D)$ gilt.","a":1,"w":"$D=E$ geht für alle $A$ gleichzeitig: $A=A\\cdot E$, man nimmt also $C=A$.","h":"Welches $D$ passt für jedes $A$? Du darfst $C$ passend zu $A$ wählen."}
 ]},
{"id":"p250307-8","src":"Prüfung 7.3.2025 · Frage 8","sec":"3.6","fam":"p190308-2",
 "stem":"Sei $V$ ein Vektorraum endlicher Dimension $\\ge 2$.",
 "s":[
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Kern gleich ihrem Bild ist.","a":0,"w":"Die Aussage müsste für jedes $V$ mit $\\dim V\\ge2$ stimmen. Ist $\\ker f=f(V)$, dann haben beide dieselbe Dimension $d$, und nach dem Rangsatz ist $\\dim V=d+d=2d$, also gerade.\nGegenbeispiel: $V=\\R^3$ über $\\R$. Für $3=2d$ gibt es keine ganze Zahl $d$, also gibt es hier keine solche Abbildung.","h":"Was sagt der Rangsatz über $\\dim V$, wenn Kern und Bild gleich sind?"},
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Bild gleich einem Komplement ihres Kernes ist.","a":1,"w":"Es reicht ein Beispiel. Für $f=\\id$ ist der Kern $\\{0\\}$ und das Bild $V$. Wegen $\\{0\\}\\oplus V=V$ ist $V$ ein Komplement von $\\{0\\}$.","h":"Es reicht ein Beispiel. Probiere eine sehr einfache Abbildung."},
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Kern genau Dimension 2 hat.","a":1,"w":"Wähle eine Basis $b_1,\\dots,b_n$. Wegen $n\\ge2$ kann man $b_1,b_2$ auf 0 schicken und alle anderen auf sich selbst.\nFür $v=x_1b_1+\\dots+x_nb_n$ ist dann $f(v)=x_3b_3+\\dots+x_nb_n$. Weil die $b_i$ linear unabhängig sind, ist das genau dann 0, wenn $x_3=\\dots=x_n=0$ ist. Der Kern ist also genau $[\\{b_1,b_2\\}]$ und hat Dimension 2.","h":"Auf einer Basis darf man die Bilder frei wählen."}
 ]},
{"id":"p250307-9","src":"Prüfung 7.3.2025 · Frage 9","sec":"3.2","auch":["11.10.2019"],"fam":"p250131-4",
 "stem":"Sei $f\\colon V\\to V$ linear, $B$ eine Basis von $\\ker f$ und $u$, $v\\in V\\setminus [B]$ verschieden.",
 "s":[
  {"t":"Wenn $f(u)=f(v)$, so ist $\\{u,v\\}$ linear abhängig.","a":0,"w":"Es ist genau umgekehrt: Aus $f(u)=f(v)$ folgt, dass $\\{u,v\\}$ linear unabhängig ist. Wäre nämlich $v=\\lambda u$, dann wäre $\\lambda\\ne1$ wegen $u\\ne v$ und $f(v)=\\lambda f(u)\\ne f(u)$, denn $f(u)\\ne0$.\nGegenbeispiel: $f(x,y)=(x,0)$ mit Kern $[e_2]$, $u=e_1$ und $v=e_1+e_2$. Es ist $f(u)=f(v)$, aber $\\{u,v\\}$ ist linear unabhängig.","h":"Angenommen, $v=\\lambda u$. Was folgt aus $f(u)=f(v)$ für $\\lambda$?"},
  {"t":"Wenn $f(u)=f(v)$, so ist $\\{u,v\\}\\cup B$ linear abhängig.","a":1,"w":"Aus $f(u)=f(v)$ folgt $f(u-v)=0$, also $u-v\\in\\ker f=[B]$. Es gibt daher Koeffizienten mit $u-v=\\sum\\lambda_ib_i$. Umgestellt ist $1\\cdot u-1\\cdot v-\\sum\\lambda_ib_i=0$ eine Linearkombination, in der nicht alle Koeffizienten 0 sind.","h":"Wo liegt $u-v$?"},
  {"t":"Wenn $f(u)=f(v)$, so ist $\\{u,v\\}$ linear unabhängig.","a":1,"w":"Angenommen, $\\{u,v\\}$ wäre linear abhängig. $u$ liegt nicht im Kern, also ist $u\\ne0$ und $v=\\lambda u$. Wegen $u\\ne v$ ist $\\lambda\\ne1$. Dann ist $f(v)=\\lambda f(u)\\ne f(u)$, weil $f(u)\\ne0$ ist. Das widerspricht $f(u)=f(v)$.","h":"Angenommen, $v=\\lambda u$ mit $\\lambda\\ne1$. Kann dann $f(u)=f(v)$ sein?"}
 ]},
{"id":"p250307-10","src":"Prüfung 7.3.2025 · Frage 10","sec":"3.5",
 "stem":"Sei $U$ eine Untergruppe von $\\GL_3(\\Q)$ und $V\\coloneqq \\{A\\in \\GL_3(\\Q)\\mid \\forall B\\in U\\;\\allowbreak (A\\cdot B=B\\cdot A)\\}$.",
 "s":[
  {"t":"$V$ ist eine Untergruppe der $\\GL_3(\\Q)$.","a":1,"w":"$E$ vertauscht mit allem, also $E\\in V$.\nProdukt: Vertauschen $A$ und $A'$ mit jedem $B\\in U$, dann ist $(AA')B=A(A'B)=A(BA')=(AB)A'=(BA)A'=B(AA')$. Also ist $AA'\\in V$.\nInverse: Aus $AB=BA$ folgt durch Multiplikation mit $A^{-1}$ von links und von rechts $BA^{-1}=A^{-1}B$. Also liegt auch $A^{-1}$ in $V$.","h":"Prüfe $E$, Produkte und Inverse. Forme $A\\cdot B=B\\cdot A$ um."},
  {"t":"$V$ ist eine kommutative Untergruppe der $\\GL_3(\\Q)$.","a":0,"w":"Die Matrizen in $V$ vertauschen mit denen aus $U$, aber nicht unbedingt untereinander.\nGegenbeispiel: $U=\\{E\\}$. Mit $E$ vertauscht jede Matrix, also ist $V=\\GL_3(\\Q)$, und diese Gruppe ist nicht kommutativ.","h":"Probiere $U=\\{E\\}$. Welche Matrizen liegen dann in $V$?"},
  {"t":"Gilt $V=\\GL_3(\\Q)$, so hat $U$ nur ein Element.","a":0,"w":"Auch andere Matrizen als $E$ vertauschen mit allen.\nGegenbeispiel: $U=\\{E,-E\\}$ ist eine Untergruppe mit zwei Elementen. Es ist $A(-E)=-A=(-E)A$ für jedes $A$, also $V=\\GL_3(\\Q)$.","h":"Welche Matrizen außer $E$ vertauschen noch mit allen?"}
 ]},
{"id":"p250307-13","src":"Prüfung 7.3.2025 · Frage 13","sec":"3.6","fam":"p190308-9",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=3$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^3)$ mit $f(b_1)=\\m{0\\\\1\\\\1}$, $f(b_2)=\\m{1\\\\1\\\\0}$, $f(b_3)=f(b_1)+2\\cdot f(b_2)$.",
 "s":[
  {"t":"$f$ ist injektiv.","a":0,"w":"$f(b_3)=f(b_1)+2f(b_2)$ heißt $f(b_3-b_1-2b_2)=0$. Der Vektor $b_3-b_1-2b_2$ ist nicht 0, weil $b_1,b_2,b_3$ eine Basis ist. Der Kern ist also größer als $\\{0\\}$.","h":"Bringe in $f(b_3)=f(b_1)+2f(b_2)$ alles auf eine Seite."},
  {"t":"Der Rang von $f$ beträgt 2.","a":1,"w":"$f(b_1)=(0,1,1)^T$ und $f(b_2)=(1,1,0)^T$ sind keine Vielfachen voneinander, also linear unabhängig. $f(b_3)$ ist eine Linearkombination davon und bringt nichts Neues. Der Rang ist 2.","h":"Welches der drei Bilder ist überflüssig?"},
  {"t":"$f$ ist surjektiv.","a":0,"w":"Das Bild wird von $f(b_1)$ und $f(b_2)$ erzeugt, weil $f(b_3)$ eine Linearkombination davon ist. Es hat höchstens Dimension 2, aber $K^3$ hat Dimension 3.","h":"Welche Dimension hat das Bild höchstens, welche der Zielraum?"}
 ]},
{"id":"p230317-3","src":"Prüfung 17.3.2023 · Frage 3","sec":"3.2","fam":"p230113-15",
 "stem":"Sei $\\C^{\\N}$ der $\\C$-Vektorraum aller komplexen Folgen. $\\varphi \\colon \\C^{\\N}\\to \\C^{\\N}$, $\\varphi (f)(n)\\coloneqq \\overline{f(n+1)}$ (konjugiertes $(n+1)$-tes Folgenglied).",
 "s":[
  {"t":"$\\varphi$ ist linear.","a":0,"w":"Die Additivität stimmt, aber beim Herausziehen komplexer Skalare stört die Konjugation.\nGegenbeispiel: Sei $f$ die konstante Folge 1. Dann ist $\\varphi(f)$ konstant 1, aber $\\varphi(i\\cdot f)$ ist konstant $\\overline{i}=-i$. Linear wäre $i\\cdot\\varphi(f)$, also konstant $i$.","h":"Ziehe einen komplexen Skalar wie $i$ durch die Konjugation."},
  {"t":"$\\varphi$ ist injektiv.","a":0,"w":"Das nullte Folgenglied $f(0)$ kommt im Ergebnis nicht vor und geht verloren.\nGegenbeispiel: Die Folge $(1,0,0,\\dots)$ und die Nullfolge werden beide auf die Nullfolge abgebildet.","h":"Was passiert mit dem Folgenglied $f(0)$?"},
  {"t":"$\\varphi$ ist surjektiv.","a":1,"w":"Zu einer gegebenen Folge $g$ braucht man ein $f$ mit $\\overline{f(n+1)}=g(n)$. Setze $f(n+1)=\\overline{g(n)}$ und $f(0)$ beliebig. Dann ist $\\varphi(f)(n)=\\overline{\\overline{g(n)}}=g(n)$.","h":"Gib zu einer Folge $g$ ein passendes $f$ an. $f(0)$ darf beliebig sein."}
 ]},
{"id":"p230317-5","src":"Prüfung 17.3.2023 · Frage 5","sec":"3.6","fam":"p230113-2",
 "stem":"Seien $V$, $W$ endlichdimensionale Vektorräume, $\\dim W=m\\ge1$ und $f\\in L(V,W)$.",
 "s":[
  {"t":"Ist $f$ injektiv auf einer Basis von $V$, so ist $f$ injektiv.","a":0,"w":"Dass die Basisvektoren verschiedene Bilder haben, reicht nicht. Die Bilder müssten linear unabhängig sein.\nGegenbeispiel: $f:\\R^2\\to\\R$ mit $f(e_1)=1$ und $f(e_2)=2$. Die Bilder sind verschieden, aber $f(2e_1-e_2)=2-2=0$.","h":"Reicht es, wenn die Bilder der Basisvektoren verschieden sind? Was müssen sie sein?"},
  {"t":"Ist $T$ ein Komplement des Kernes von $f$, so ist die Einschränkung von $f$ auf $T$ injektiv.","a":1,"w":"Der Kern der Einschränkung besteht aus den Vektoren, die in $T$ und im Kern von $f$ liegen. Weil $T$ ein Komplement von $\\ker f$ ist, ist das nur die 0. Eine lineare Abbildung mit Kern $\\{0\\}$ ist injektiv.","h":"Welche Vektoren aus $T$ werden auf 0 geschickt?"},
  {"t":"Existieren $m$ verschiedene linear unabhängige Vektoren im Bild von $f$, so ist $\\dim V\\ge \\dim W$.","a":1,"w":"$m$ linear unabhängige Vektoren im Bild heißen: Der Rang ist mindestens $m=\\dim W$. Nach dem Rangsatz ist $\\dim V=\\text{Rang}+\\text{Defekt}\\ge m$.","h":"Was heißt das für den Rang? Dann Rangsatz."}
 ]},
{"id":"p230317-11","src":"Prüfung 17.3.2023 · Frage 11","sec":"3.6","auch":["3.5.2019"],"fam":"p230113-9",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=2$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^3)$ mit $f(b_1)=\\m{0\\\\1\\\\1}$, $f(b_2)=\\m{1\\\\1\\\\0}$, $f(b_3)=f(b_1)+f(b_2)$.",
 "s":[
  {"t":"$f(b_1)$ ist ein Element des von $f(b_3)$ erzeugten Unterraumes von $K^3$.","a":0,"w":"In Charakteristik 2 ist $f(b_3)=(0,1,1)^T+(1,1,0)^T=(1,1+1,1)^T=(1,0,1)^T$. Alle Vielfachen davon haben die Form $(\\lambda,0,\\lambda)^T$. $f(b_1)=(0,1,1)^T$ hat in der Mitte eine 1 und ist nicht dabei.","h":"Berechne $f(b_3)$ in Charakteristik 2 und vergleiche die Komponenten."},
  {"t":"Der Defekt von $f$ beträgt 1.","a":1,"w":"$f(b_1)=(0,1,1)^T$ und $f(b_2)=(1,1,0)^T$ sind linear unabhängig, $f(b_3)$ ist ihre Summe. Der Rang ist also 2 und der Defekt $3-2=1$.","h":"Wie viele der drei Bilder sind linear unabhängig? Dann Rangsatz."},
  {"t":"Der Kern von $f$ enthält den Vektor $b_1+b_2+b_3$.","a":1,"w":"$f(b_1+b_2+b_3)=f(b_1)+f(b_2)+\\big(f(b_1)+f(b_2)\\big)=2\\,\\big(f(b_1)+f(b_2)\\big)$. In Charakteristik 2 ist das 0.","h":"Setze $f(b_3)=f(b_1)+f(b_2)$ ein. Was ist $1+1$ in Charakteristik 2?"}
 ]},
{"id":"p230317-13","src":"Prüfung 17.3.2023 · Frage 13 (auch 3.5.2019, 7.3.2025)","sec":"3.2","auch":["3.5.2019","7.3.2025"],"fam":"p230113-7",
 "stem":"Sei $V$ der Vektorraum aller Polynomfunktionen $\\R\\to \\R$ und $\\xi \\colon V\\to V$ die Ableitung.",
 "s":[
  {"t":"Der Kern von $\\xi$ hat unendliche Dimension.","a":0,"w":"Im Kern liegen die Polynome mit Ableitung 0. Das sind genau die konstanten Funktionen, also ist $\\ker\\xi=[1]$ mit Dimension 1.","h":"Welche Polynome haben Ableitung 0?"},
  {"t":"$\\xi$ ist surjektiv.","a":1,"w":"Jedes Polynom hat ein Polynom als Stammfunktion: Zu $p=\\sum a_kx^k$ nimmt man $P=\\sum\\frac{a_k}{k+1}x^{k+1}$. Dann ist $\\xi(P)=p$.","h":"Hat jedes Polynom eine Stammfunktion, die wieder ein Polynom ist?"},
  {"t":"$\\xi$ ist injektiv.","a":0,"w":"Die Ableitung vergisst die Konstante.\nGegenbeispiel: $1$ und die Nullfunktion haben beide die Ableitung 0.\nMerke: Diese Abbildung $V\\to V$ ist surjektiv, aber nicht injektiv. Das geht nur, weil $V$ unendlichdimensional ist.","h":"Haben zwei verschiedene Polynome dieselbe Ableitung?"}
 ]},
{"id":"p230131-2","src":"Prüfung 31.1.2023 · Frage 2","sec":"3.5","fam":"p230131-2",
 "stem":"",
 "s":[
  {"t":"$\\Z_9$ bildet mit Addition und Multiplikation modulo 9 einen Körper.","a":0,"w":"$\\Z_n$ ist genau dann ein Körper, wenn $n$ eine Primzahl ist, und $9=3\\cdot3$ ist keine.\nGegenbeispiel: In $\\Z_9$ ist $3\\ne0$, aber $3\\cdot3=9=0$. Hätte 3 ein Inverses, dann wäre $3=3^{-1}\\cdot3\\cdot3=3^{-1}\\cdot0=0$, ein Widerspruch. Also ist 3 nicht invertierbar.","h":"Ist 9 eine Primzahl? Suche Nullteiler.","sec":"1.10"},
  {"t":"Die regulären $2\\times 2$-Matrizen über $\\Z_2$ bilden mit üblicher Addition und Multiplikation einen Körper.","a":0,"w":"Ein Körper muss die 0 enthalten und unter Addition abgeschlossen sein.\nGegenbeispiel: $E$ ist regulär, aber über $\\Z_2$ ist $E+E=0$, und die Nullmatrix ist nicht regulär. Außerdem ist die Multiplikation von $2\\times2$-Matrizen nicht kommutativ.","h":"Liegt die Summe zweier regulärer Matrizen wieder in der Menge? Probiere $E+E$ über $\\Z_2$."},
  {"t":"Wenn $K$ ein Körper ist, $a,b\\in K$ und $a\\cdot b=0$, so ist $a=0$ oder $b=0$.","a":1,"w":"Angenommen $a\\ne0$. Dann gibt es $a^{-1}$, und es folgt $b=a^{-1}(ab)=a^{-1}\\cdot0=0$. Es ist also immer $a=0$ oder $b=0$.\nMerke: Körper haben keine Nullteiler. In Ringen wie $\\Z_6$ ist das anders: $2\\cdot3=0$.","h":"Angenommen, $a\\ne0$. Womit darf man multiplizieren?","sec":"1.10"}
 ]},
{"id":"p230131-3","src":"Prüfung 31.1.2023 · Frage 3","sec":"3.2","fam":"p230113-15",
 "stem":"Sei $V=\\R^{\\N}$ (reelle Folgen) und $\\varphi \\colon V\\to V$, $\\varphi (f)(n)\\coloneqq f(n+1)$ (Linksshift).",
 "s":[
  {"t":"$\\varphi$ ist linear.","a":1,"w":"Summe und Vielfache werden bei Folgen gliedweise gebildet, und das Verschieben ändert daran nichts: $\\varphi(f+g)(n)=f(n+1)+g(n+1)=\\varphi(f)(n)+\\varphi(g)(n)$ und $\\varphi(\\lambda f)(n)=\\lambda f(n+1)=\\lambda\\varphi(f)(n)$.","h":"Folgen addiert man gliedweise. Ist es egal, ob man vorher oder nachher verschiebt?"},
  {"t":"$\\varphi$ ist injektiv.","a":0,"w":"Beim Linksshift fällt das nullte Glied weg.\nGegenbeispiel: $(1,0,0,\\dots)$ wird auf die Nullfolge abgebildet. Der Kern ist also nicht $\\{0\\}$.","h":"Was passiert mit dem Folgenglied $f(0)$?"},
  {"t":"$\\varphi$ ist surjektiv.","a":1,"w":"Zu $g$ nimmt man die Folge $f=(0,g(0),g(1),\\dots)$. Schiebt man sie nach links, fällt die 0 weg und es bleibt $g$.","h":"Verschiebe die gewünschte Folge nach rechts. Was kommt an die Stelle 0?"}
 ]},
{"id":"p230131-5","src":"Prüfung 31.1.2023 · Frage 5","sec":"3.6","fam":"p230113-2",
 "stem":"Sei $\\dim V=n\\ge 1$, $\\dim W=m\\ge 1$, $f\\in L(V,W)$.",
 "s":[
  {"t":"Existieren $n$ verschiedene linear unabhängige Vektoren im Bild von $f$, so ist $f$ injektiv.","a":1,"w":"$n$ linear unabhängige Vektoren im Bild heißen: Der Rang ist mindestens $n$. Mehr als $\\dim V=n$ geht nicht, also ist der Rang $n$. Der Defekt ist $n-n=0$, und $f$ ist injektiv.","h":"Was heißt das für den Rang? Dann Rangsatz."},
  {"t":"Existieren $m$ verschiedene linear unabhängige Vektoren in $W\\setminus f(V)$, so ist $f$ konstant.","a":0,"w":"Dass viele Vektoren nicht im Bild liegen, heißt nicht, dass das Bild nur aus 0 besteht.\nGegenbeispiel: $f:\\R^2\\to\\R^2$, $(x,y)\\mapsto(x,0)$ mit Bild $[e_1]$. Die $m=2$ Vektoren $e_2$ und $e_1+e_2$ liegen nicht im Bild und sind linear unabhängig. $f$ ist aber nicht konstant.","h":"Wie groß darf das Bild trotzdem sein? Probiere eine Projektion."},
  {"t":"Existieren $m$ verschiedene linear unabhängige Vektoren im Bild von $f$, so ist $f$ injektiv.","a":0,"w":"$m$ linear unabhängige Vektoren im Bild bedeuten wegen $m=\\dim W$, dass $f$ surjektiv ist. Über Injektivität sagt das nichts.\nGegenbeispiel: $f:\\R^2\\to\\R$, $(x,y)\\mapsto x$ mit $m=1$. Das Bild ist $\\R$, aber der Kern ist $[e_2]$.","h":"Was sagt $\\Rang f=m$ über $f$ aus: injektiv oder surjektiv?"}
 ]},
{"id":"p230131-7","src":"Prüfung 31.1.2023 · Frage 7","sec":"3.5","fam":"p230113-14",
 "stem":"Sei $n\\ge 2$, $K$ ein Körper, $M\\coloneqq \\{A\\in \\GL_n(K)\\mid \\forall B\\in \\GL_n(K)\\colon A\\cdot B=B\\cdot A\\}$ (Zentrum).",
 "s":[
  {"t":"$M$ ist unter Multiplikation abgeschlossen.","a":1,"w":"Seien $A,A'\\in M$ und $B$ regulär. Dann ist $(AA')B=A(A'B)=A(BA')=(AB)A'=(BA)A'=B(AA')$. Also vertauscht auch $AA'$ mit jedem $B$.","h":"Seien $A,A'\\in M$. Schiebe $B$ Schritt für Schritt durch $A\\cdot A'$."},
  {"t":"$M$ ist unter Inversen abgeschlossen.","a":1,"w":"Sei $AB=BA$. Multipliziert man von links und von rechts mit $A^{-1}$, erhält man $BA^{-1}=A^{-1}B$. Das gilt für jedes $B$, also liegt $A^{-1}$ in $M$.","h":"Multipliziere $A\\cdot B=B\\cdot A$ von beiden Seiten mit $A^{-1}$."},
  {"t":"$M$ ist unter Transposition abgeschlossen.","a":1,"w":"Sei $A\\in M$ und $B$ regulär. Dann ist auch $B^T$ regulär, also $AB^T=B^TA$. Transponieren beider Seiten gibt $BA^T=A^TB$. Also liegt auch $A^T$ in $M$.\nMerke: Tatsächlich besteht $M$ genau aus den Matrizen $\\lambda E$ mit $\\lambda\\ne0$.","h":"Mit $B$ ist auch $B^T$ regulär. Transponiere $A\\cdot B^T=B^T\\cdot A$."}
 ]},
{"id":"p230131-11","src":"Prüfung 31.1.2023 · Frage 11","sec":"3.6","fam":"p230113-9",
 "stem":"Sei $V$ ein Vektorraum über $\\Z_3$ mit Basis $\\{b_1,b_2,b_3\\}$ und $f\\in L(V,\\Z_3^3)$ mit $f(b_1)=\\m{0\\\\1\\\\2}$, $f(b_2)=\\m{0\\\\2\\\\1}$, $f(b_3)=f(b_1)-2\\cdot f(b_2)$.",
 "s":[
  {"t":"$f(b_1)$ ist ein Element des von $f(b_3)$ erzeugten Unterraumes.","a":0,"w":"Alles in $\\Z_3$ rechnen: $2f(b_1)=(0,2,4)^T=(0,2,1)^T=f(b_2)$. Damit ist $f(b_3)=f(b_1)-2\\cdot2f(b_1)=-3f(b_1)=0$. Der von $f(b_3)$ erzeugte Unterraum ist also $\\{0\\}$, und $f(b_1)\\ne0$ liegt nicht darin.","h":"Rechne in $\\Z_3$. Vergleiche $f(b_2)$ mit $2f(b_1)$ und berechne dann $f(b_3)$."},
  {"t":"Der Defekt von $f$ beträgt 1.","a":0,"w":"In $\\Z_3$ ist $f(b_2)=(0,2,1)^T=2f(b_1)$. Also ist auch $f(b_3)$ ein Vielfaches von $f(b_1)$. Das Bild ist $[f(b_1)]$ mit Dimension 1, und der Defekt ist $3-1=2$.","h":"Rechne in $\\Z_3$. Sind $f(b_1)$ und $f(b_2)$ Vielfache voneinander?"},
  {"t":"Der Kern von $f$ enthält den Vektor mit Koordinaten $(2,2,1)^T$ bezüglich $(b_1,b_2,b_3)$.","a":1,"w":"Gemeint ist der Vektor $2b_1+2b_2+b_3$. In $\\Z_3$ ist $f(b_2)=2f(b_1)$ und deshalb $f(b_3)=f(b_1)-4f(b_1)=0$. Also ist $f(2b_1+2b_2+b_3)=2f(b_1)+4f(b_1)+0=6f(b_1)=0$.","h":"Berechne $2f(b_1)+2f(b_2)+f(b_3)$ in $\\Z_3$."}
 ]},
{"id":"p230131-15","src":"Prüfung 31.1.2023 · Frage 15 (auch 3.5.2019)","sec":"3.6","auch":["3.5.2019"],"fam":"p190308-1",
 "stem":"Sei $X$ ein endlichdimensionaler Vektorraum und $f$, $g\\in L(X,X)$.",
 "s":[
  {"t":"Das Bild von $g$ ist eine Teilmenge des Bildes von $f\\circ g$.","a":0,"w":"Richtig ist nur: Das Bild von $f\\circ g$ liegt im Bild von $f$, denn $f$ wird zuletzt angewendet.\nGegenbeispiel: $X=\\R$, $f=0$ und $g=\\id$. Das Bild von $g$ ist $\\R$, das Bild von $f\\circ g$ ist $\\{0\\}$.","h":"Welche der beiden Abbildungen wird zuletzt angewendet?"},
  {"t":"Der Kern von $g$ ist eine Teilmenge des Kernes von $f\\circ g$.","a":1,"w":"Sei $g(x)=0$. Dann ist $f(g(x))=f(0)=0$. Was $g$ schon auf 0 schickt, bleibt danach 0.","h":"Sei $g(x)=0$. Was ist $f(g(x))$?"},
  {"t":"Wenn $f\\circ g$ injektiv ist, dann sind auch $f$ und $g$ injektiv.","a":1,"w":"$g$ ist injektiv, denn aus $g(x)=g(y)$ folgt $f(g(x))=f(g(y))$ und damit $x=y$.\nFür $f$ braucht man die endliche Dimension: $g:X\\to X$ ist injektiv, also auch surjektiv und damit bijektiv. Dann ist $f=(f\\circ g)\\circ g^{-1}$ eine Verkettung injektiver Abbildungen und selbst injektiv.","h":"Für $g$ hilft $g(x)=g(y)$. Für $f$ braucht man die endliche Dimension."}
 ]},
{"id":"p230113-2","src":"Prüfung 13.1.2023 · Frage 2","sec":"3.6","fam":"p230113-2",
 "stem":"Sei $\\dim V=n\\ge 1$ und $f\\in L(V,V)$.",
 "s":[
  {"t":"Existieren $n$ verschiedene linear unabhängige Vektoren im Kern von $f$, so ist $f$ die Nullabbildung.","a":1,"w":"Der Kern enthält $n$ linear unabhängige Vektoren, hat also mindestens Dimension $n=\\dim V$. Damit ist $\\ker f=V$, und $f$ schickt alles auf 0.","h":"Vergleiche $\\dim\\ker f$ mit $\\dim V$."},
  {"t":"Existieren $n$ verschiedene Vektoren im Kern von $f$, so ist $f$ die Nullabbildung.","a":0,"w":"Verschieden ist viel schwächer als linear unabhängig.\nGegenbeispiel: $V=\\R^3$ und $f(x,y,z)=(x,y,0)$. Der Kern ist die $z$-Achse und enthält die drei verschiedenen Vektoren $0,\\ e_3,\\ 2e_3$. Trotzdem ist $f\\ne0$.","h":"Ist „verschieden“ dasselbe wie „linear unabhängig“?"},
  {"t":"Existieren $n$ verschiedene linear unabhängige Vektoren im Bild von $f$, so existiert für jedes $v\\in V$ genau ein $w\\in V$ mit $f(w)=v$.","a":1,"w":"$n$ linear unabhängige Vektoren im Bild heißen Rang $n$, also ist $f$ surjektiv. Der Defekt ist $n-n=0$, also ist $f$ auch injektiv. Bijektiv heißt genau: Zu jedem $v$ gibt es genau ein $w$ mit $f(w)=v$.","h":"Welchen Rang hat $f$? Was folgt für surjektiv und injektiv?"}
 ]},
{"id":"p230113-5","src":"Prüfung 13.1.2023 · Frage 5","sec":"3.6",
 "stem":"Seien $V$, $W$ unendlichdimensionale Vektorräume. Auf $L(V,W)$ gelte $R(f,g)\\mathrel{:\\Leftrightarrow}\\exists$ lineare Bijektionen $p\\in L(V,V)$, $q\\in L(W,W)$ mit $f=q\\circ g\\circ p$.",
 "s":[
  {"t":"$R$ ist transitiv.","a":1,"w":"Sei $f=q\\circ g\\circ p$ und $g=q'\\circ h\\circ p'$. Einsetzen gibt $f=(q\\circ q')\\circ h\\circ(p'\\circ p)$. Verkettungen von linearen Bijektionen sind wieder lineare Bijektionen, also gilt $R(f,h)$.","h":"Seien $f=q\\circ g\\circ p$ und $g=q'\\circ h\\circ p'$. Setze das zweite in das erste ein."},
  {"t":"$R$ ist symmetrisch.","a":1,"w":"Aus $f=q\\circ g\\circ p$ folgt $g=q^{-1}\\circ f\\circ p^{-1}$. Die Umkehrungen von linearen Bijektionen sind wieder lineare Bijektionen, also gilt $R(g,f)$.","h":"Löse $f=q\\circ g\\circ p$ nach $g$ auf."},
  {"t":"Es existiert eine unendliche Menge $U\\subseteq L(V,W)$ mit $\\lnot R(f,g)$ für alle $f\\ne g$ in $U$.","a":1,"w":"Sei $f=q\\circ g\\circ p$. Weil $p$ surjektiv ist, ist $f(V)=q(g(V))$. Weil $q$ injektiv ist, haben $q(g(V))$ und $g(V)$ dieselbe Dimension. Abbildungen in Relation haben also denselben Rang.\n$V$ und $W$ sind unendlichdimensional, daher gibt es Abbildungen mit Rang $0,1,2,3,\\dots$ Wähle zu jedem Rang eine. Das sind unendlich viele, und keine zwei stehen in Relation.","h":"Was machen Bijektionen mit der Dimension des Bildes?"}
 ]},
{"id":"p230113-7","src":"Prüfung 13.1.2023 · Frage 7","sec":"3.2","fam":"p230113-7",
 "stem":"Sei $V$ der Raum der Polynomfunktionen $\\R\\to \\R$ und $\\xi \\colon V\\to \\R$, $\\xi (f)\\coloneqq \\int_{-1}^{1}f(x)\\,dx$.",
 "s":[
  {"t":"Der Kern von $\\xi$ hat unendliche Dimension.","a":1,"w":"Für ungerade Funktionen heben sich die Flächen links und rechts von 0 auf. Also liegen $x,x^3,x^5,\\dots$ im Kern. Das sind unendlich viele linear unabhängige Vektoren.","h":"Was ergibt das Integral über $x$, $x^3$, $x^5$?"},
  {"t":"$\\xi$ ist surjektiv.","a":1,"w":"Für eine Konstante $c$ ist $\\int_{-1}^1c\\,dx=2c$. Jede reelle Zahl $r$ wird also von der konstanten Funktion $\\frac r2$ getroffen.","h":"Welche Werte liefern konstante Funktionen?"},
  {"t":"$\\xi$ ist injektiv.","a":0,"w":"Injektiv heißt, dass der Kern nur aus der Nullfunktion besteht.\nGegenbeispiel: $f(x)=x$ ist nicht die Nullfunktion, aber $\\int_{-1}^1x\\,dx=0$.","h":"Suche eine Funktion $\\ne0$ mit Integral 0."}
 ]},
{"id":"p230113-9","src":"Prüfung 13.1.2023 · Frage 9","sec":"3.6","fam":"p230113-9",
 "stem":"Sei $V$ ein Vektorraum über $\\Z_5$ mit Basis $\\{b_1,b_2,b_3\\}$, $f\\in L(V,\\Z_5^3)$ mit $f(b_1)=\\m{0\\\\1\\\\2}$, $f(b_2)=\\m{0\\\\3\\\\1}$, $f(b_3)=f(b_1)-f(b_2)$.",
 "s":[
  {"t":"$f(b_1)$ ist ein Element des von $f(b_3)$ erzeugten Unterraumes.","a":1,"w":"Alles in $\\Z_5$ rechnen: $3f(b_1)=(0,3,6)^T=(0,3,1)^T=f(b_2)$. Also ist $f(b_3)=f(b_1)-3f(b_1)=-2f(b_1)=3f(b_1)$. Wegen $2\\cdot3=6=1$ ist umgekehrt $f(b_1)=2f(b_3)$, also liegt $f(b_1)$ in $[f(b_3)]$.","h":"Rechne in $\\Z_5$. Vergleiche $f(b_2)$ mit den Vielfachen von $f(b_1)$."},
  {"t":"Der Defekt von $f$ beträgt 1.","a":0,"w":"In $\\Z_5$ ist $f(b_2)=(0,3,1)^T=3f(b_1)$, und auch $f(b_3)$ ist ein Vielfaches von $f(b_1)$. Der Rang ist also 1 und der Defekt $3-1=2$.","h":"Rechne in $\\Z_5$. Wie viele der Bilder sind linear unabhängig?"},
  {"t":"Der Kern von $f$ enthält den Vektor $b_1-b_2-b_3$.","a":1,"w":"$f(b_1-b_2-b_3)=f(b_1)-f(b_2)-\\big(f(b_1)-f(b_2)\\big)=0$. Das folgt direkt aus der Definition von $f(b_3)$ und braucht die konkreten Zahlen nicht.","h":"Setze $f(b_3)=f(b_1)-f(b_2)$ ein."}
 ]},
{"id":"p230113-11","src":"Prüfung 13.1.2023 · Frage 11","sec":"3.5","fam":"p191011-5",
 "stem":"Sei $n\\ge2$. Auf $\\GL_n(K)$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}A\\cdot B=B\\cdot A$.",
 "s":[
  {"t":"$R$ ist reflexiv.","a":1,"w":"$R(A,A)$ heißt $A\\cdot A=A\\cdot A$, und das stimmt immer.","h":"Setze $B=A$ ein."},
  {"t":"$R$ ist symmetrisch.","a":1,"w":"$R(A,B)$ heißt $AB=BA$. Liest man die Gleichung von rechts nach links, steht da $BA=AB$, also $R(B,A)$.","h":"Lies die Gleichung von rechts nach links."},
  {"t":"$R$ ist transitiv.","a":0,"w":"$E$ vertauscht mit jeder Matrix. Wäre $R$ transitiv, dann würde aus $R(A,E)$ und $R(E,B)$ folgen, dass alle regulären Matrizen vertauschen.\nGegenbeispiel: Für $n=2$ ist $\\m{1&1\\\\0&1}\\m{1&0\\\\1&1}\\ne\\m{1&0\\\\1&1}\\m{1&1\\\\0&1}$. Links oben steht einmal $1+1$ und einmal $1$.","h":"Welche Matrix vertauscht mit allen? Verbinde damit zwei Matrizen, die nicht vertauschen."}
 ]},
{"id":"p230113-14","src":"Prüfung 13.1.2023 · Frage 14","sec":"3.5","fam":"p230113-14",
 "stem":"Sei $n\\ge 2$ und $S\\subseteq \\GL_n(K)$ die Menge der regulären oberen Dreiecksmatrizen.",
 "s":[
  {"t":"$S$ ist eine Untergruppe der $\\GL_n(K)$.","a":1,"w":"$E$ ist eine obere Dreiecksmatrix.\nProdukt: Unter der Diagonale hat jeder Summand von $\\sum_ja_{ij}b_{jk}$ einen Faktor 0, also bleibt die Dreiecksform.\nInverse: Sei $U_k=[e_1,\\dots,e_k]$. Eine obere Dreiecksmatrix $A$ schickt $U_k$ in sich selbst, denn in den ersten $k$ Spalten steht unter Zeile $k$ nur 0. Weil $A$ injektiv ist, hat das Bild wieder Dimension $k$, ist also ganz $U_k$. Daher schickt auch $A^{-1}$ jedes $U_k$ auf sich selbst. Die $k$-te Spalte $A^{-1}e_k$ liegt also in $U_k$ und hat unter Zeile $k$ nur Nullen.","h":"Prüfe $E$, Produkte und Inverse."},
  {"t":"$S$ ist unter Multiplikation abgeschlossen.","a":1,"w":"Das Produkt oberer Dreiecksmatrizen ist eine obere Dreiecksmatrix: Unter der Diagonale ($i>k$) hat jeder Summand von $\\sum_ja_{ij}b_{jk}$ einen Faktor 0, denn für $j<i$ ist $a_{ij}=0$ und für $j\\ge i>k$ ist $b_{jk}=0$. Das Produkt regulärer Matrizen ist außerdem regulär.","h":"Welche Einträge stehen im Produkt unter der Diagonale?"},
  {"t":"$S$ ist unter Addition abgeschlossen.","a":0,"w":"Die Summe behält die Dreiecksform, kann aber die Regularität verlieren.\nGegenbeispiel: $E$ und $-E$ liegen in $S$, aber $E+(-E)=0$ ist nicht regulär.","h":"Bleibt die Summe regulär? Probiere $E$ und $-E$."}
 ]},
{"id":"p230113-15","src":"Prüfung 13.1.2023 · Frage 15","sec":"3.2","fam":"p230113-15",
 "stem":"Sei $V=\\R^{\\N}$ und $\\varphi \\colon V\\to V$ mit $\\varphi (f)(n)\\coloneqq f(n-1)$ für $n\\ge 1$, $\\varphi (f)(0)\\coloneqq 0$ (Rechtsshift).",
 "s":[
  {"t":"$\\varphi$ ist linear.","a":1,"w":"Für $n\\ge1$ ist $\\varphi(f+g)(n)=f(n-1)+g(n-1)$ und $\\varphi(\\lambda f)(n)=\\lambda f(n-1)$. An der Stelle 0 steht immer 0, und das passt zu Summen und Vielfachen. Also ist $\\varphi$ linear.","h":"Ist es egal, ob man zuerst addiert oder zuerst verschiebt? Prüfe auch die Stelle 0."},
  {"t":"Das Bild von $\\varphi$ ist ein Unterraum von $V$ und isomorph zu $V$.","a":1,"w":"Das Bild einer linearen Abbildung ist immer ein Unterraum. $\\varphi$ ist injektiv: Ist $\\varphi(f)=0$, dann ist $f(n-1)=0$ für alle $n\\ge1$, also $f=0$. Eine injektive lineare Abbildung ist ein Isomorphismus auf ihr Bild, also $V\\cong\\varphi(V)$.\nMerke: Ein unendlichdimensionaler Raum kann zu einem echten Unterraum isomorph sein.","h":"Ist $\\varphi$ injektiv? Was heißt das für $\\varphi\\colon V\\to\\varphi(V)$?"},
  {"t":"$\\varphi$ ist surjektiv.","a":0,"w":"Jede Folge im Bild hat an der Stelle 0 den Wert 0.\nGegenbeispiel: $(1,0,0,\\dots)$ hat dort eine 1 und wird nicht getroffen.","h":"Welchen Wert haben alle Bilder an der Stelle 0?"}
 ]},
{"id":"p210209-9","src":"Prüfung 9.2.2021 · Frage 9","sec":"3.5",
 "stem":"Sei $n\\ge 2$ und $A$, $B\\in K^{n\\times n}$.",
 "s":[
  {"t":"Sind $A$, $B$ regulär, so auch $A+B$.","a":0,"w":"Bei der Addition kann sich alles aufheben.\nGegenbeispiel: Sei $A$ regulär und $B=-A$. Auch $B$ ist regulär, aber $A+B=0$ nicht.","h":"Probiere $B=-A$."},
  {"t":"Sind $A$, $B$ regulär, so auch $A\\cdot B$.","a":1,"w":"Man kann die Inverse angeben: $(AB)(B^{-1}A^{-1})=A\\,(BB^{-1})\\,A^{-1}=E$. Also ist $AB$ regulär mit der Inversen $B^{-1}A^{-1}$.","h":"Kannst du die Inverse von $A\\cdot B$ angeben?"},
  {"t":"Die regulären Matrizen bilden mit Addition und Multiplikation einen Körper.","a":0,"w":"Es fehlen mehrere Körpereigenschaften. Die Nullmatrix ist nicht regulär, also gibt es kein Nullelement. Die Summe regulärer Matrizen muss nicht regulär sein, etwa $A+(-A)=0$. Und für $n\\ge2$ ist die Multiplikation nicht kommutativ.","h":"Liegt die Nullmatrix in der Menge? Vertauschen reguläre Matrizen?"}
 ]},
{"id":"p210209-13","src":"Prüfung 9.2.2021 · Frage 13","sec":"3.3",
 "stem":"Sei $\\dim V=n\\ge 2$, $B=\\{b_1,\\dots,b_n\\}$, $C=\\{c_1,\\dots,c_n\\}$ Basen, $f\\in L(V,V)$, $A\\coloneqq \\langle C^{*},\\,f(B)\\rangle$ die Matrix von $f$ bezüglich $B$ und $C$.",
 "s":[
  {"t":"Ist $A$ nicht die Einheitsmatrix, so existiert $v\\in V$ mit $f(v)\\ne v$.","a":0,"w":"Die Matrix hängt von beiden Basen ab, nicht nur von $f$.\nGegenbeispiel: $f=\\id$ und $C\\ne B$, etwa $B=\\{e_1,e_2\\}$ und $C=\\{e_1,\\,e_1+e_2\\}$. Die Spalten von $A$ sind die $C$-Koordinaten von $e_1$ und $e_2=-e_1+(e_1+e_2)$, also $A=\\m{1&-1\\\\0&1}\\ne E$. Trotzdem ist $f(v)=v$ für alle $v$.","h":"Die Matrix hängt auch von den Basen ab. Probiere $f=\\id$ mit $B\\ne C$."},
  {"t":"Ist $A$ eine Diagonalmatrix, so existieren $i$ und $c\\in K$ mit $f(b_i)=c\\cdot b_i$.","a":0,"w":"Diagonalgestalt bezüglich $B$ und $C$ heißt $f(b_i)=a_{ii}\\,c_i$. Das ist ein Vielfaches von $c_i$, nicht von $b_i$.\nGegenbeispiel: $n=2$, $f$ vertauscht $b_1$ und $b_2$, und $c_1=b_2$, $c_2=b_1$. Dann ist $f(b_1)=c_1$ und $f(b_2)=c_2$, also $A=E$. Aber $f(b_1)=b_2$ ist kein Vielfaches von $b_1$ und $f(b_2)=b_1$ keines von $b_2$.","h":"Die Spalten enthalten Koordinaten bezüglich $C$, nicht bezüglich $B$."},
  {"t":"$A$ ist regulär genau dann, wenn $f(b_i)\\ne 0$ für alle $i$.","a":0,"w":"Aus „$A$ regulär“ folgt zwar $f(b_i)\\ne0$ für alle $i$, aber die Umkehrung stimmt nicht. Die Bilder müssen linear unabhängig sein, nicht nur $\\ne0$.\nGegenbeispiel: $f(b_i)=c_1$ für alle $i$. Kein Bild ist 0, aber $A$ hat lauter gleiche Spalten und damit Rang $1<n$.","h":"Reicht es, dass die Bilder nicht 0 sind? Was müssen sie sein?"}
 ]},
{"id":"p210225-2","src":"Prüfung 25.2.2021 · Frage 2","sec":"3.6","off":0,
 "stem":"Seien $f$, $g\\colon V\\to W$ linear mit demselben Kern.",
 "s":[
  {"t":"Ist $\\dim V$ endlich, so existiert eine lineare Bijektion $h\\colon W\\to W$ mit $g=h\\circ f$.","a":1,"w":"Zuerst auf dem Bild von $f$: Setze $h(f(v))=g(v)$. Wegen $\\ker f=\\ker g$ ist $f(v)=f(v')$ gleichwertig mit $g(v)=g(v')$. Also ist $h\\colon f(V)\\to g(V)$ eindeutig festgelegt und bijektiv.\nBeide Bilder haben dieselbe endliche Dimension. Im endlichdimensionalen Raum $Z=f(V)+g(V)$ haben deshalb auch ihre Komplemente dieselbe Dimension, und $h$ lässt sich zu einer Bijektion $Z\\to Z$ fortsetzen. Auf einem Komplement von $Z$ in $W$ sei $h$ die Identität. Zusammen ist $h\\colon W\\to W$ bijektiv, und es gilt $g=h\\circ f$.","h":"Setze $h(f(v))=g(v)$. Vergleiche dann die Dimensionen der beiden Bilder."},
  {"t":"Es existiert eine lineare Abbildung $h\\colon V\\to V$ mit $g=f\\circ h$.","a":0,"w":"Aus $g=f\\circ h$ folgt, dass das Bild von $g$ im Bild von $f$ liegt. Der gleiche Kern garantiert das nicht.\nGegenbeispiel: $V=\\R$, $W=\\R^2$, $f(x)=(x,0)$ und $g(x)=(0,x)$. Beide Kerne sind $\\{0\\}$, aber $(0,1)$ liegt im Bild von $g$ und nicht im Bild von $f$.","h":"Wo liegt das Bild von $f\\circ h$?"},
  {"t":"Es existiert eine lineare Abbildung $h\\colon W\\to W$ mit $g=h\\circ f$.","a":1,"w":"Setze $h(f(v))=g(v)$ auf dem Bild von $f$. Das ist eindeutig: Aus $f(v)=f(v')$ folgt $v-v'\\in\\ker f=\\ker g$, also $g(v)=g(v')$. Auf einem Komplement von $f(V)$ in $W$ setzt man $h$ zum Beispiel auf 0. Dann ist $h$ linear und $g=h\\circ f$.","h":"Setze $h(f(v))=g(v)$. Ist das eindeutig? Und was macht man außerhalb des Bildes?"}
 ]},
{"id":"p210225-3","src":"Prüfung 25.2.2021 · Frage 3","sec":"3.3","off":0,
 "stem":"Sei $V$ ein Vektorraum über $\\Q$ mit Dimension $n\\ge 1$ und Basis $\\{b_1,\\dots,b_n\\}$, und sei $f\\colon V\\to V$ linear mit $f(b_i)=i\\cdot b_i$.",
 "s":[
  {"t":"Für jede Basis $C$ ist die Matrix $\\langle C^{*},\\,f(C)\\rangle$ eine Diagonalmatrix.","a":0,"w":"In der Basis $B$ ist die Matrix diagonal, in einer anderen meistens nicht.\nGegenbeispiel: $n=2$ und $C=\\{b_1+b_2,\\;b_2\\}$. Es ist $f(b_1+b_2)=b_1+2b_2=1\\cdot(b_1+b_2)+1\\cdot b_2$. Die erste Spalte ist also $(1,1)^T$, und die Matrix ist nicht diagonal.","h":"Probiere eine Basis, die $b_1+b_2$ enthält."},
  {"t":"Es existiert eine Basis $C$, sodass $\\langle C^{*},\\,f(C)\\rangle$ eine Diagonalmatrix ist.","a":1,"w":"Man nimmt $C=B$. Wegen $f(b_i)=i\\cdot b_i$ ist die Matrix dann $\\operatorname{diag}(1,2,\\dots,n)$.","h":"Es reicht eine einzige Basis."},
  {"t":"$f$ ist bijektiv.","a":1,"w":"Die Bilder $1\\cdot b_1,\\,2\\cdot b_2,\\dots,n\\cdot b_n$ sind Vielfache der Basisvektoren mit Faktoren, die in $\\Q$ nicht 0 sind. Also bilden sie wieder eine Basis. Eine lineare Abbildung, die eine Basis auf eine Basis schickt, ist bijektiv.","h":"Sind die Bilder $1\\cdot b_1,\\,2\\cdot b_2,\\dots$ wieder eine Basis?"}
 ]},
{"id":"p210225-14","src":"Prüfung 25.2.2021 · Frage 14","sec":"3.2","off":0,"fam":"p190308-4",
 "stem":"Sei $V$ ein unendlichdimensionaler Vektorraum über $\\Q$, $M\\subseteq V$ endlich und linear unabhängig und $f\\colon M\\to \\Q^2$ eine Funktion.",
 "s":[
  {"t":"Es gibt unendlich viele paarweise verschiedene lineare Fortsetzungen von $f$ auf $V$.","a":1,"w":"Ergänze $M$ zu einer Basis von $V$. Weil $M$ endlich und $V$ unendlichdimensional ist, kommt mindestens ein Vektor $b$ dazu. Man darf $b$ auf $t\\cdot e_1$ für jedes $t\\in\\Q$ schicken. Das gibt unendlich viele verschiedene Fortsetzungen.","h":"Ergänze $M$ zu einer Basis. Welche Werte darf man auf den neuen Vektoren wählen?"},
  {"t":"$f$ läßt sich zu einer linearen Abbildung $V\\to \\Q^2$ fortsetzen.","a":1,"w":"$M$ ist linear unabhängig und lässt sich zu einer Basis von $V$ ergänzen. Auf der Basis sind die Werte frei wählbar: auf $M$ die Werte von $f$, auf den anderen Vektoren zum Beispiel 0. Dazu gibt es genau eine lineare Abbildung.","h":"Auf einer Basis darf man die Werte frei wählen."},
  {"t":"$f$ läßt sich eindeutig fortsetzen.","a":0,"w":"$M$ ist endlich und erzeugt $V$ nicht. Auf den Vektoren, die man zu einer Basis ergänzt, sind die Werte frei.\nGegenbeispiel: Für einen ergänzten Vektor $b$ gibt es eine Fortsetzung mit $b\\mapsto0$ und eine andere mit $b\\mapsto e_1$.","h":"Erzeugt $M$ ganz $V$?"}
 ]},
{"id":"p190308-1","src":"Prüfung 8.3.2019 · Aufgabe 1","sec":"3.6","off":0,"fam":"p190308-1",
 "stem":"Sei $X$ ein endlichdimensionaler Vektorraum und $f$, $g\\in L(X,X)$.",
 "s":[
  {"t":"Der Kern von $f\\circ g$ ist eine Teilmenge des Kernes von $f$.","a":0,"w":"Hier wird zuerst $g$ angewendet. Was im Kern von $f\\circ g$ liegt, kann schon von $g$ auf 0 geschickt worden sein.\nGegenbeispiel: $X=\\R$, $f=\\id$ und $g=0$. Der Kern von $f\\circ g$ ist $\\R$, der Kern von $f$ ist $\\{0\\}$.","h":"Was kann $g$ schon vorher auf 0 schicken?"},
  {"t":"Das Bild von $f$ ist eine Teilmenge des Bildes von $f\\circ g$.","a":0,"w":"Richtig ist nur die andere Richtung: Das Bild von $f\\circ g$ liegt im Bild von $f$.\nGegenbeispiel: $X=\\R$, $f=\\id$ und $g=0$. Das Bild von $f$ ist $\\R$, das Bild von $f\\circ g$ ist $\\{0\\}$.","h":"Was passiert mit $g=0$?"},
  {"t":"Wenn $f\\circ g$ surjektiv ist, dann sind auch $f$ und $g$ surjektiv.","a":1,"w":"$f$ ist surjektiv, denn jedes $y=f(g(x))$ ist auch ein Bild unter $f$.\nFür $g$ braucht man die endliche Dimension: $f:X\\to X$ ist surjektiv, also bijektiv. Dann ist $g=f^{-1}\\circ(f\\circ g)$ eine Verkettung surjektiver Abbildungen und selbst surjektiv.","h":"Für $f$ ist es direkt klar. Für $g$ braucht man die endliche Dimension."}
 ]},
{"id":"p190308-2","src":"Prüfung 8.3.2019 · Aufgabe 2","sec":"3.6","off":0,"fam":"p190308-2",
 "stem":"Sei $V$ ein Vektorraum und $U\\subseteq V$ ein Unterraum.",
 "s":[
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Kern gleich $U$ ist.","a":1,"w":"Wähle ein Komplement $W$ von $U$, also $V=U\\oplus W$. Die Projektion $u+w\\mapsto w$ schickt genau die Vektoren aus $U$ auf 0.","h":"Wähle ein Komplement $W$ und schreibe $v=u+w$."},
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Bild gleich $U$ ist.","a":1,"w":"Wähle ein Komplement $W$ von $U$, also $V=U\\oplus W$. Die Projektion $u+w\\mapsto u$ hat genau $U$ als Bild.","h":"Wähle ein Komplement $W$ und schreibe $v=u+w$."},
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Kern und Bild gleich $U$ sind.","a":0,"w":"Kern und Bild sind durch den Rangsatz aneinander gekoppelt.\nGegenbeispiel: $U=\\{0\\}$ und $V\\ne\\{0\\}$. Ist der Kern $\\{0\\}$, dann ist $f$ injektiv und das Bild kann nicht $\\{0\\}$ sein.","h":"Probiere $U=\\{0\\}$."}
 ]},
{"id":"p190308-4","src":"Prüfung 8.3.2019 · Aufgabe 4","sec":"3.2","off":0,"fam":"p190308-4",
 "stem":"Sei $X$ ein unendlichdimensionaler Vektorraum, $U$ ein endlichdimensionaler Unterraum und $f\\colon U\\to X$ linear.",
 "s":[
  {"t":"$f$ läßt sich zu einer linearen Abbildung $X\\to X$ fortsetzen.","a":1,"w":"Ergänze eine Basis von $U$ zu einer Basis von $X$. Auf der Basis von $U$ nimmt man die Werte von $f$, auf den ergänzten Vektoren zum Beispiel 0. Die zugehörige lineare Abbildung $X\\to X$ stimmt auf $U$ mit $f$ überein.","h":"Ergänze eine Basis von $U$ zu einer Basis von $X$."},
  {"t":"Sind $g$, $h$ zwei lineare Fortsetzungen von $f$ auf $X$, so gilt $g=h$.","a":0,"w":"$U$ ist endlichdimensional, $X$ nicht. Es gibt also Basisvektoren außerhalb von $U$, deren Bild man frei wählen kann.\nGegenbeispiel: Für einen ergänzten Basisvektor $b$ sei $g(b)=0$ und $h(b)=x$ mit $x\\ne0$. Beide setzen $f$ fort, sind aber verschieden.","h":"Darf man das Bild eines ergänzten Basisvektors frei wählen?"},
  {"t":"$f$ hat höchstens endlich viele paarweise verschiedene Fortsetzungen.","a":0,"w":"Man kann einen ergänzten Basisvektor $b$ auf jeden Vektor von $X$ schicken. $X$ ist unendlichdimensional und hat deshalb unendlich viele Elemente, egal über welchem Körper. Also gibt es unendlich viele Fortsetzungen.","h":"Wie viele Möglichkeiten gibt es für das Bild eines ergänzten Basisvektors?"}
 ]},
{"id":"p190308-5","src":"Prüfung 8.3.2019 · Aufgabe 5","sec":"3.2","off":0,"fam":"p190308-5",
 "stem":"Sei $f\\in L(V,V)$ und $b$, $c\\in V\\setminus \\ker f$ verschieden.",
 "s":[
  {"t":"Wenn $f(b)$, $f(c)$ linear abhängig sind, dann enthält $[\\{b,c\\}]\\cap \\ker f$ nicht nur den Nullvektor.","a":0,"w":"$f(b)$ und $f(c)$ können auch deshalb linear abhängig sein, weil schon $b$ und $c$ linear abhängig sind.\nGegenbeispiel: Über $\\R$ sei $f=\\id$ und $c=2b$ mit $b\\ne0$. Dann ist $f(c)=2f(b)$, aber $\\ker f=\\{0\\}$.","h":"Dürfen $b$ und $c$ selbst schon linear abhängig sein?"},
  {"t":"Wenn $[\\{b,c\\}]\\cap \\ker f$ nicht nur den Nullvektor enthält, dann sind $f(b)$, $f(c)$ linear abhängig.","a":1,"w":"Sei $0\\ne\\alpha b+\\beta c\\in\\ker f$. Dann sind $\\alpha,\\beta$ nicht beide 0, und es ist $\\alpha f(b)+\\beta f(c)=f(\\alpha b+\\beta c)=0$. Das ist genau die lineare Abhängigkeit von $f(b)$ und $f(c)$.\nAchtung: Gemeint ist das Paar $(f(b),f(c))$. Auch wenn $f(b)=f(c)$ ist, gilt es wegen $1\\cdot f(b)-1\\cdot f(c)=0$ als linear abhängig.","h":"Nimm $\\alpha b+\\beta c\\ne0$ im Kern und wende $f$ an."},
  {"t":"Es gilt $f(b)=f(c)$ genau dann, wenn $b-c$ im Kern von $f$ liegt.","a":1,"w":"Weil $f$ linear ist, gilt $f(b)-f(c)=f(b-c)$. Die linke Seite ist genau dann 0, wenn $f(b)=f(c)$ ist. Die rechte Seite ist genau dann 0, wenn $b-c\\in\\ker f$ ist.","h":"Berechne $f(b-c)$."}
 ]},
{"id":"p190308-9","src":"Prüfung 8.3.2019 · Aufgabe 9","sec":"3.6","off":0,"fam":"p190308-9",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=3$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^4)$ mit $f(b_1)=\\m{0\\\\1\\\\1\\\\1}$, $f(b_2)=\\m{1\\\\1+1\\\\0\\\\1}$, $f(b_3)=\\m{1\\\\1\\\\0\\\\1}$.",
 "s":[
  {"t":"$f$ ist injektiv.","a":1,"w":"In Charakteristik 3 ist $f(b_2)=(1,2,0,1)^T$. Setze $\\alpha f(b_1)+\\beta f(b_2)+\\gamma f(b_3)=0$.\n3. Komponente: $\\alpha=0$. 1. Komponente: $\\beta+\\gamma=0$. 2. Komponente: $2\\beta+\\gamma=0$. Die Differenz der letzten beiden ist $\\beta=0$, also auch $\\gamma=0$.\nDie drei Bilder sind linear unabhängig. Damit ist der Rang $3=\\dim V$ und der Defekt 0.","h":"Setze $\\alpha f(b_1)+\\beta f(b_2)+\\gamma f(b_3)=0$ und beginne mit der dritten Komponente."},
  {"t":"Der Rang von $f$ beträgt 2.","a":0,"w":"Die drei Bilder $(0,1,1,1)^T$, $(1,2,0,1)^T$ und $(1,1,0,1)^T$ sind linear unabhängig: Nur der erste hat eine 3. Komponente $\\ne0$, und die anderen beiden sind keine Vielfachen voneinander. Der Rang ist also 3.","h":"Wie viele der drei Bilder sind linear unabhängig? Beachte, dass $1+1\\ne1$ ist."},
  {"t":"$f$ ist surjektiv.","a":0,"w":"Der Rang ist höchstens $\\dim V=3$, der Zielraum $K^4$ hat aber Dimension 4.\nMerke: Eine lineare Abbildung in einen Raum größerer Dimension ist nie surjektiv.","h":"Vergleiche die Dimensionen von $V$ und $K^4$."}
 ]},
{"id":"p190308-10","src":"Prüfung 8.3.2019 · Aufgabe 10","sec":"3.6","off":0,"fam":"p190131-8",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=3$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^4)$ mit $f(b_1)=\\m{0\\\\1\\\\1\\\\1}$, $f(b_2)=\\m{1\\\\1+1\\\\0\\\\1}$, $f(b_3)=\\m{1\\\\1\\\\0\\\\1}$.",
 "s":[
  {"t":"$f(b_1+b_2)$ ist ein Element des von $f(b_3)$ erzeugten Unterraumes von $K^4$.","a":0,"w":"In Charakteristik 3 ist $f(b_1+b_2)=(0+1,\\;1+2,\\;1+0,\\;1+1)^T=(1,0,1,2)^T$. Alle Vielfachen von $f(b_3)=(1,1,0,1)^T$ haben als dritte Komponente 0, hier steht dort aber 1.","h":"Vergleiche die dritten Komponenten."},
  {"t":"Der Defekt von $f$ beträgt 1.","a":0,"w":"Setze $\\alpha f(b_1)+\\beta f(b_2)+\\gamma f(b_3)=0$. Die 3. Komponente gibt $\\alpha=0$. Dann bleiben aus der 1. Komponente $\\beta+\\gamma=0$ und aus der 2. Komponente $2\\beta+\\gamma=0$. Die Differenz ist $\\beta=0$, also auch $\\gamma=0$.\nDie drei Bilder sind linear unabhängig. Der Rang ist 3 und der Defekt $3-3=0$.","h":"Bestimme zuerst den Rang, dann hilft der Rangsatz."},
  {"t":"Der Kern von $f$ hat ein eindimensionales Komplement in $V$.","a":0,"w":"Die drei Bilder sind linear unabhängig, der Kern ist also $\\{0\\}$. Das einzige Komplement von $\\{0\\}$ ist $V$ selbst, und das hat Dimension 3.","h":"Bestimme den Kern. Welche Dimension hat dann ein Komplement?"}
 ]},
{"id":"p190308-11","src":"Prüfung 8.3.2019 · Aufgabe 11","sec":"3.3","off":0,"fam":"p190131-10",
 "stem":"Sei $f\\colon \\Q^2\\to \\Q^2$, $(x,y)^T\\mapsto (y,x)^T$; $e_1,e_2$ kanonisch, $e'_1\\coloneqq e_2$, $e'_2\\coloneqq e_1$.",
 "s":[
  {"t":"$f(e_1)$, koordinatisiert nach $(e'_1,e'_2)$, ist gleich $(0,1)^T$.","a":0,"w":"$f(e_1)=f((1,0)^T)=(0,1)^T=e_2$, und $e_2$ ist der erste Vektor $e'_1$ der neuen Basis. Die Koordinaten sind also $(1,0)^T$.","h":"Welcher Vektor ist $f(e_1)$? Welcher der neuen Basisvektoren ist das?"},
  {"t":"$f((1,1)^T)$, koordinatisiert nach $(e'_1,e'_2)$, ist gleich $(1,1)^T$.","a":1,"w":"$f((1,1)^T)=(1,1)^T=e_1+e_2=e'_2+e'_1$. Beide neuen Basisvektoren kommen mit Koeffizient 1 vor, also sind die Koordinaten $(1,1)^T$.","h":"Schreibe $(1,1)^T$ mit $e'_1$ und $e'_2$."},
  {"t":"Der Vektor mit Koordinaten $(1,2)^T$ bezüglich $(e'_1,e'_2)$ ist im Bild von $f$.","a":1,"w":"$f$ vertauscht die beiden Einträge. Zweimal vertauschen ergibt den Ausgangsvektor, also ist $f$ bijektiv. Damit liegt jeder Vektor im Bild, egal in welcher Basis er angegeben ist.","h":"Welche Vektoren trifft $f$ überhaupt?"}
 ]},
{"id":"p190503-3","src":"Prüfung 3.5.2019 · Aufgabe 3 (auch 11.10.2019)","sec":"3.6","off":0,"auch":["11.10.2019"],"fam":"p190308-2",
 "stem":"Sei $V$ ein Vektorraum.",
 "s":[
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Kern gleich ihrem Bild ist.","a":0,"w":"Die Aussage müsste für jeden Vektorraum $V$ stimmen. Ist $\\ker f=f(V)$, dann haben beide dieselbe Dimension $d$. In endlicher Dimension sagt der Rangsatz dann $\\dim V=d+d=2d$, also ist $\\dim V$ gerade.\nGegenbeispiel: $V=\\R$ über $\\R$. Für $1=2d$ gibt es keine ganze Zahl $d$, also gibt es hier keine solche Abbildung.","h":"Was sagt der Rangsatz über $\\dim V$, wenn Kern und Bild gleich sind?"},
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Bild ein Komplement ihres Kernes ist.","a":1,"w":"Es reicht ein Beispiel. Für $f=\\id$ ist der Kern $\\{0\\}$ und das Bild $V$, und $V$ ist ein Komplement von $\\{0\\}$.","h":"Es reicht ein Beispiel. Probiere eine sehr einfache Abbildung."},
  {"t":"Es existiert eine lineare Abbildung $f\\colon V\\to V$ deren Bild in ihrem Kern enthalten ist.","a":1,"w":"Es reicht ein Beispiel. Für $f=0$ ist das Bild $\\{0\\}$ und der Kern ganz $V$, also liegt das Bild im Kern.","h":"Es reicht ein Beispiel. Probiere eine sehr einfache Abbildung."}
 ]},
{"id":"p190503-6","src":"Prüfung 3.5.2019 · Aufgabe 6","sec":"3.2","off":0,"fam":"p190308-5",
 "stem":"Sei $f\\in L(V,V)$, $b_1$, $b_2\\in V\\setminus \\ker f$ linear unabhängig.",
 "s":[
  {"t":"Ist $(f(b_1),\\,f(b_2))$ linear abhängig, so enthält $[\\{b_1,b_2\\}]\\cap \\ker f$ nicht nur den Nullvektor.","a":1,"w":"Sei $\\alpha f(b_1)+\\beta f(b_2)=0$ mit $\\alpha,\\beta$ nicht beide 0. Dann ist $f(\\alpha b_1+\\beta b_2)=0$, also liegt $\\alpha b_1+\\beta b_2$ im Kern. Dieser Vektor ist nicht 0, weil $b_1,b_2$ linear unabhängig sind.","h":"Schreibe eine Linearkombination $\\alpha f(b_1)+\\beta f(b_2)=0$ als $f(\\dots)=0$."},
  {"t":"Enthält $[\\{b_1,b_2\\}]\\cap \\ker f$ nicht nur 0, so ist $(f(b_1),\\,f(b_2))$ linear abhängig.","a":1,"w":"Sei $0\\ne\\alpha b_1+\\beta b_2\\in\\ker f$. Dann sind $\\alpha,\\beta$ nicht beide 0. Anwenden von $f$ gibt $\\alpha f(b_1)+\\beta f(b_2)=0$, also sind die Bilder linear abhängig.","h":"Nimm $\\alpha b_1+\\beta b_2\\ne0$ im Kern und wende $f$ an."},
  {"t":"Es gilt $f(b_1)=f(b_2)$ genau dann, wenn $b_1+b_2$ im Kern von $f$ liegt.","a":0,"w":"Es muss die Differenz im Kern liegen, nicht die Summe: $f(b_1)=f(b_2)\\Leftrightarrow b_1-b_2\\in\\ker f$.\nGegenbeispiel: $f:\\R^2\\to\\R^2$, $(x,y)\\mapsto(x+y,0)$ mit $b_1=e_1$, $b_2=e_2$. Es ist $f(e_1)=f(e_2)=(1,0)$, aber $f(e_1+e_2)=(2,0)\\ne0$.","h":"Forme $f(b_1)=f(b_2)$ um. Welcher Vektor liegt dann im Kern?"}
 ]},
{"id":"p190503-9","src":"Prüfung 3.5.2019 · Aufgabe 9","sec":"3.6","off":0,"fam":"p190308-9",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=2$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^3)$ mit $f(b_1)=\\m{0\\\\1\\\\1}$, $f(b_2)=\\m{1\\\\1\\\\0}$, $f(b_3)=f(b_1)+f(b_2)$.",
 "s":[
  {"t":"$f$ ist injektiv.","a":0,"w":"$f(b_3)=f(b_1)+f(b_2)$ heißt $f(b_3-b_1-b_2)=0$. Der Vektor $b_3-b_1-b_2$ ist nicht 0, weil $b_1,b_2,b_3$ eine Basis ist. Der Kern ist also größer als $\\{0\\}$.","h":"Bringe in $f(b_3)=f(b_1)+f(b_2)$ alles auf eine Seite."},
  {"t":"Der Rang von $f$ beträgt 2.","a":1,"w":"$f(b_1)=(0,1,1)^T$ und $f(b_2)=(1,1,0)^T$ sind keine Vielfachen voneinander, also linear unabhängig. $f(b_3)$ ist ihre Summe und bringt nichts Neues. Der Rang ist 2.","h":"Welches der drei Bilder ist überflüssig?"},
  {"t":"$f$ ist surjektiv.","a":0,"w":"Das Bild wird schon von $f(b_1)$ und $f(b_2)$ erzeugt, weil $f(b_3)$ ihre Summe ist. Es hat höchstens Dimension 2, aber $K^3$ hat Dimension 3.","h":"Welche Dimension hat das Bild höchstens, welche der Zielraum?"}
 ]},
{"id":"p191011-5","src":"Prüfung 11.10.2019 · Aufgabe 5","sec":"3.4","off":0,"fam":"p191011-5",
 "stem":"Auf $K^{5\\times 5}$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}\\exists C\\in K^{5\\times 5}\\;\\allowbreak (A=C\\cdot B\\cdot C^T)$.",
 "s":[
  {"t":"$R$ ist reflexiv.","a":1,"w":"Mit $C=E$ ist $E\\cdot A\\cdot E^T=A$. Also gilt $R(A,A)$ für jedes $A$.","h":"Welches $C$ erfüllt $A=C\\cdot A\\cdot C^T$?"},
  {"t":"$R$ ist symmetrisch.","a":0,"w":"Die Symmetrie fehlt, weil $C$ nicht regulär sein muss.\nGegenbeispiel: $R(0,E)$ gilt mit $C=0$. $R(E,0)$ hieße $E=C\\cdot0\\cdot C^T=0$, und das ist falsch.","h":"Probiere die Nullmatrix und die Einheitsmatrix in beide Richtungen."},
  {"t":"$R$ ist transitiv.","a":1,"w":"Sei $A=CBC^T$ und $B=DGD^T$. Einsetzen gibt $A=C\\,D\\,G\\,D^TC^T=(CD)\\,G\\,(CD)^T$, denn $(CD)^T=D^TC^T$. Also gilt $R(A,G)$ mit der Matrix $CD$.","h":"Seien $A=C\\cdot B\\cdot C^T$ und $B=D\\cdot G\\cdot D^T$. Setze ein. Was ist $(C\\cdot D)^T$?"}
 ]},
{"id":"p191011-6","src":"Prüfung 11.10.2019 · Aufgabe 6","sec":"3.4","off":0,"fam":"p191011-5",
 "stem":"Auf $K^{5\\times 5}$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}\\exists C\\in K^{5\\times 5}\\;\\allowbreak (A=C\\cdot B\\cdot C^T)$.",
 "s":[
  {"t":"$R$ ist eine Äquivalenzrelation.","a":0,"w":"Die Symmetrie fehlt.\nGegenbeispiel: $R(0,E)$ gilt mit $C=0$. $R(E,0)$ hieße $E=C\\cdot0\\cdot C^T=0$, und das ist falsch.","h":"Probiere die Nullmatrix und die Einheitsmatrix in beide Richtungen."},
  {"t":"$R$ ist eine Halbordnung.","a":0,"w":"Die Antisymmetrie fehlt.\nGegenbeispiel: Sei $A=\\operatorname{diag}(1,0,0,0,0)$, $B=\\operatorname{diag}(0,1,0,0,0)$ und $P$ die Matrix, die die ersten beiden Koordinaten vertauscht. Dann ist $PAP^T=B$ und $PBP^T=A$. Also gilt $R(B,A)$ und $R(A,B)$, aber $A\\ne B$.","h":"Gibt es zwei verschiedene Matrizen, die sich gegenseitig erreichen? Denk an Vertauschungsmatrizen."},
  {"t":"Es existiert $A$, sodass $R(A,B)$ für alle $B$ gilt.","a":1,"w":"$A=0$ leistet das: Mit $C=0$ ist $0=C\\cdot B\\cdot C^T$ für jedes $B$.","h":"$C$ darf auch die Nullmatrix sein."}
 ]},
{"id":"p191011-9","src":"Prüfung 11.10.2019 · Aufgabe 9","sec":"3.6","off":0,"fam":"p190308-9",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=3$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^4)$ mit $f(b_1)=\\m{0\\\\1\\\\1\\\\0}$, $f(b_2)=\\m{0\\\\1\\\\0\\\\1}$, $f(b_3)=\\m{1\\\\1\\\\0\\\\1}$.",
 "s":[
  {"t":"$f$ ist injektiv.","a":1,"w":"Setze $\\alpha f(b_1)+\\beta f(b_2)+\\gamma f(b_3)=0$. 1. Komponente: $\\gamma=0$. 3. Komponente: $\\alpha=0$. 4. Komponente: $\\beta+\\gamma=0$, also $\\beta=0$. Die Bilder sind linear unabhängig, damit ist der Rang $3=\\dim V$ und der Defekt 0.","h":"Setze $\\alpha f(b_1)+\\beta f(b_2)+\\gamma f(b_3)=0$ und beginne mit der ersten Komponente."},
  {"t":"Der Rang von $f$ beträgt 3.","a":1,"w":"Die Bilder $(0,1,1,0)^T$, $(0,1,0,1)^T$ und $(1,1,0,1)^T$ sind linear unabhängig: Nur das dritte hat eine 1. Komponente $\\ne0$, und die ersten beiden sind keine Vielfachen voneinander. Also ist der Rang 3.","h":"Wie viele der drei Bilder sind linear unabhängig?"},
  {"t":"$f$ ist surjektiv.","a":0,"w":"Der Rang ist höchstens $\\dim V=3$, der Zielraum $K^4$ hat aber Dimension 4. Das Bild kann ihn nicht ausfüllen.","h":"Vergleiche die Dimensionen von $V$ und $K^4$."}
 ]},
{"id":"p191011-10","src":"Prüfung 11.10.2019 · Aufgabe 10","sec":"3.3","off":0,"fam":"p190131-10",
 "stem":"Sei $f\\colon \\Q^2\\to \\Q^3$, $(x,y)^T\\mapsto (x-y)\\cdot \\m{1\\\\1\\\\1}$; $e_i$ kanonisch, $e'_1\\coloneqq e_1$, $e'_2\\coloneqq e_2$, $e'_3\\coloneqq e_1+e_2+e_3$.",
 "s":[
  {"t":"$f((2,1)^T)$, koordinatisiert nach $(e_1,e_2,e_3)$, ist $(1,1,1)^T$.","a":1,"w":"Einsetzen: $f((2,1)^T)=(2-1)\\cdot(1,1,1)^T=(1,1,1)^T$. Bezüglich der kanonischen Basis sind die Koordinaten einfach die Einträge.","h":"Setze $x=2$ und $y=1$ ein."},
  {"t":"$f((2,1)^T)$, koordinatisiert nach $(e'_1,e'_2,e'_3)$, ist $(0,0,2)^T$.","a":0,"w":"$f((2,1)^T)=(1,1,1)^T=e_1+e_2+e_3$, und das ist genau $e'_3$. Die Koordinaten bezüglich $(e'_1,e'_2,e'_3)$ sind also $(0,0,1)^T$.","h":"Berechne zuerst $f((2,1)^T)$. Wie schreibt man das mit $e'_3$?"},
  {"t":"$f$ ist linear.","a":1,"w":"$(x,y)\\mapsto x-y$ ist linear, und das Ergebnis wird mit einem festen Vektor multipliziert. Summen und Vielfache bleiben dabei erhalten. Die Matrix ist $\\m{1&-1\\\\1&-1\\\\1&-1}$.","h":"Ist $(x,y)\\mapsto x-y$ linear?"}
 ]},
{"id":"n3.2-1","src":"Neu · Lineare Abbildungen","sec":"3.2",
 "stem":"Sei $f\\colon V\\to W$ linear.",
 "s":[
  {"t":"$f(0)=0$.","a":1,"w":"$f(0)=f(0+0)=f(0)+f(0)$. Zieht man $f(0)$ ab, bleibt $f(0)=0$.\nMerke: Schneller Test: Ist $f(0)\\ne0$, kann $f$ nicht linear sein.","h":"Schreibe 0 als $0+0$."},
  {"t":"$f(V)$ ist ein Unterraum von $W$.","a":1,"w":"$0=f(0)$ liegt im Bild. Zwei Elemente des Bildes haben die Form $f(v),f(w)$, und $f(v)+f(w)=f(v+w)$ sowie $\\lambda f(v)=f(\\lambda v)$ liegen wieder im Bild.","h":"Nimm $f(v)$ und $f(w)$. Woher kommt ihre Summe?"},
  {"t":"Das Bild einer linear unabhängigen Menge unter $f$ ist linear unabhängig.","a":0,"w":"$f$ kann verschiedene Vektoren zusammenwerfen oder auf 0 schicken.\nGegenbeispiel: Die Nullabbildung schickt $\\{e_1\\}$ auf $\\{0\\}$, und $\\{0\\}$ ist linear abhängig. Für injektive $f$ wäre die Aussage richtig.","h":"Was macht die Nullabbildung mit einer linear unabhängigen Menge?"}
 ]},
{"id":"n3.2-2","src":"Neu · Linearität prüfen (vgl. A 3.2.1)","sec":"3.2",
 "stem":"Betrachte Abbildungen $\\R^2\\to\\R$.",
 "s":[
  {"t":"$(x,y)\\mapsto x+y$ ist linear.","a":1,"w":"Man prüft beide Bedingungen: $(x+x')+(y+y')=(x+y)+(x'+y')$ und $\\lambda x+\\lambda y=\\lambda(x+y)$. Als Matrix ist das $\\m{1&1}$.","h":"Prüfe Summen und Vielfache. Kommt es auf die Reihenfolge an?"},
  {"t":"$(x,y)\\mapsto x\\cdot y$ ist linear.","a":0,"w":"Bei Verdopplung müsste sich der Wert verdoppeln.\nGegenbeispiel: $(1,1)\\mapsto1$, aber $(2,2)\\mapsto4\\ne2\\cdot1$.\nMerke: Produkte von Variablen sind nie linear.","h":"Vergleiche die Werte bei $(1,1)$ und $(2,2)$."},
  {"t":"$(x,y)\\mapsto x+1$ ist linear.","a":0,"w":"Eine lineare Abbildung schickt 0 auf 0.\nGegenbeispiel: $(0,0)\\mapsto0+1=1\\ne0$.","h":"Was kommt bei $(0,0)$ heraus?"}
 ]},
{"id":"n3.3-1","src":"Neu · Abbildungsmatrix","sec":"3.3",
 "stem":"Sei $f\\colon \\R^2\\to \\R^2$, $(x,y)^T\\mapsto (x+y,\\,y)^T$, $E$ die kanonische Basis.",
 "s":[
  {"t":"Die Matrix von $f$ bezüglich $E$ ist $\\m{1&1\\\\0&1}$.","a":1,"w":"In den Spalten stehen die Bilder der Basisvektoren: $f(e_1)=(1,0)^T$ und $f(e_2)=(1,1)^T$. Das ergibt $\\m{1&1\\\\0&1}$.","h":"In Spalte $j$ steht $f(e_j)$."},
  {"t":"$f$ ist bijektiv.","a":1,"w":"Man kann $f$ rückgängig machen: Aus $(u,v)=(x+y,\\,y)$ folgt $y=v$ und $x=u-v$. Die Umkehrabbildung ist $(u,v)^T\\mapsto(u-v,\\,v)^T$.","h":"Löse $(u,v)=(x+y,\\,y)$ nach $x$ und $y$ auf."},
  {"t":"$f\\circ f=\\id$.","a":0,"w":"Zweimal anwenden addiert $y$ zweimal: $f(f(x,y))=f(x+y,\\,y)=(x+2y,\\,y)$.\nGegenbeispiel: $(0,1)$ geht auf $(2,1)$ und nicht auf $(0,1)$.","h":"Berechne $f(f(0,1))$."}
 ]},
{"id":"n3.4-1","src":"Neu · Matrizenrechnung","sec":"3.4",
 "stem":"Seien $A$, $B\\in K^{n\\times n}$, $n\\ge 2$.",
 "s":[
  {"t":"$A\\cdot B=B\\cdot A$.","a":0,"w":"Bei Matrizen kommt es auf die Reihenfolge an.\nGegenbeispiel: Für $A=\\m{1&0\\\\0&0}$ und $B=\\m{0&1\\\\0&0}$ ist $AB=\\m{0&1\\\\0&0}$, aber $BA=\\m{0&0\\\\0&0}$.","h":"Probiere Matrizen mit nur einer 1."},
  {"t":"$(A\\cdot B)^T=B^T\\cdot A^T$.","a":1,"w":"Der Eintrag $(i,k)$ von $(AB)^T$ ist der Eintrag $(k,i)$ von $AB$, also $\\sum_ja_{kj}b_{ji}$. Der Eintrag $(i,k)$ von $B^TA^T$ ist Zeile $i$ von $B^T$ mal Spalte $k$ von $A^T$, also $\\sum_jb_{ji}a_{kj}$. Das ist dasselbe.\nMerke: Beim Transponieren dreht sich die Reihenfolge um, wie beim Invertieren.","h":"Vergleiche auf beiden Seiten den Eintrag in Zeile $i$ und Spalte $k$."},
  {"t":"$A\\cdot B=0\\Rightarrow A=0$ oder $B=0$.","a":0,"w":"Der Matrizenring hat Nullteiler.\nGegenbeispiel: Für $A=B=\\m{0&1\\\\0&0}$ ist $A\\cdot B=\\m{0&0\\\\0&0}$, aber beide Faktoren sind $\\ne0$.","h":"Gibt es eine Matrix $A\\ne0$ mit $A\\cdot A=0$?"}
 ]},
{"id":"n3.5-1","src":"Neu · Regularität","sec":"3.5",
 "stem":"Sei $A\\in K^{n\\times n}$.",
 "s":[
  {"t":"$A$ ist regulär $\\Leftrightarrow \\Rang A=n$.","a":1,"w":"$A$ regulär heißt, dass $x\\mapsto Ax$ bijektiv ist. Rang $n$ heißt, dass das Bild ganz $K^n$ ist, die Abbildung also surjektiv ist. Bei quadratischen Matrizen sind surjektiv, injektiv und bijektiv gleichwertig.","h":"Was bedeutet Rang $n$ für die Abbildung $x\\mapsto A\\cdot x$?"},
  {"t":"$A$ ist regulär $\\Leftrightarrow$ die Spalten von $A$ sind linear unabhängig.","a":1,"w":"Der Rang ist die maximale Anzahl linear unabhängiger Spalten. Sind alle $n$ Spalten linear unabhängig, ist der Rang $n$, und das heißt regulär. Umgekehrt genauso.","h":"Wie hängt der Rang mit den Spalten zusammen?"},
  {"t":"$A$ ist regulär $\\Leftrightarrow A$ hat keine Nullzeile.","a":0,"w":"Eine reguläre Matrix hat keine Nullzeile, aber die Umkehrung stimmt nicht.\nGegenbeispiel: $\\m{1&1\\\\1&1}$ hat keine Nullzeile. Die beiden Zeilen sind aber gleich, der Rang ist 1.","h":"Prüfe beide Richtungen, zum Beispiel an $\\m{1&1\\\\1&1}$."}
 ]},
{"id":"n3.6-1","src":"Neu · Rangsatz","sec":"3.6",
 "stem":"Sei $f\\colon V\\to W$ linear, $\\dim V=n<\\infty$.",
 "s":[
  {"t":"$\\dim \\ker f+\\dim f(V)=n$.","a":1,"w":"Das ist der Rangsatz. Beweisidee: Ergänze eine Basis $k_1,\\dots,k_d$ des Kerns mit $u_1,\\dots,u_r$ zu einer Basis von $V$, also $d+r=n$. Wegen $f(k_i)=0$ erzeugen schon $f(u_1),\\dots,f(u_r)$ das Bild.\nSie sind linear unabhängig: Aus $\\sum a_jf(u_j)=0$ folgt $\\sum a_ju_j\\in\\ker f$. Dieser Vektor ist also auch eine Linearkombination der $k_i$. Weil alle $k_i$ und $u_j$ zusammen linear unabhängig sind, ist jedes $a_j=0$. Also ist $\\dim f(V)=r=n-d$.","h":"Ergänze eine Basis des Kerns zu einer Basis von $V$. Welche Bilder bleiben übrig?"},
  {"t":"$f$ ist injektiv $\\Leftrightarrow \\ker f=\\{0\\}$.","a":1,"w":"$f(x)=f(y)$ heißt $f(x-y)=0$, also $x-y\\in\\ker f$. Enthält der Kern nur die 0, folgt $x=y$, und $f$ ist injektiv. Enthält er ein $k\\ne0$, haben $k$ und $0$ dasselbe Bild, und $f$ ist nicht injektiv.","h":"Aus $f(x)=f(y)$ folgt $f(x-y)=0$."},
  {"t":"Ist $\\dim V=\\dim W$, so ist $f$ bijektiv.","a":0,"w":"Gleiche Dimension heißt nur, dass es irgendeine Bijektion gibt.\nGegenbeispiel: Die Nullabbildung $\\R^2\\to\\R^2$ ist weder injektiv noch surjektiv.\nMerke: Bei gleicher endlicher Dimension gilt: injektiv $\\Leftrightarrow$ surjektiv.","h":"Denk an die Nullabbildung."}
 ]},
{"id":"n3.6-2","src":"Neu · Nilpotenz (vgl. A 3.5.4)","sec":"3.6",
 "stem":"Sei $V\\ne \\{0\\}$ und $f\\in L(V,V)$ nilpotent, d. h. $f^k=0$ für ein $k\\ge 1$.",
 "s":[
  {"t":"$f$ ist nicht injektiv.","a":1,"w":"Wäre $f$ injektiv, dann wäre auch die Verkettung $f^k$ injektiv. $f^k$ ist aber die Nullabbildung, und die ist auf $V\\ne\\{0\\}$ nicht injektiv.","h":"Verkettungen injektiver Abbildungen sind injektiv. Was ist $f^k$?"},
  {"t":"$\\id_V-f$ ist bijektiv.","a":1,"w":"Man kann die Umkehrabbildung angeben: $(\\id-f)\\circ(\\id+f+f^2+\\dots+f^{k-1})=\\id-f^k=\\id$, weil sich alle Zwischenglieder aufheben. In der anderen Reihenfolge klappt es genauso.","h":"Multipliziere $\\id-f$ mit $\\id+f+f^2+\\dots+f^{k-1}$."},
  {"t":"$f=0$.","a":0,"w":"Nilpotent heißt nur, dass irgendeine Potenz 0 ist.\nGegenbeispiel: Die Abbildung $f$ zu $\\m{0&1\\\\0&0}$ schickt $e_2$ auf $e_1$ und $e_1$ auf 0. Wegen $f(e_2)=e_1$ ist $f\\ne0$. Wendet man $f$ zweimal an, wird aus $e_2$ zuerst $e_1$ und dann 0. Also ist $f^2=0$.","h":"Muss schon die erste Potenz 0 sein?"}
 ]},
{"id":"n3.6-3","src":"Neu · Projektionen (vgl. A 3.6.1)","sec":"3.6",
 "stem":"Sei $f\\in L(V,V)$ mit $f\\circ f=f$.",
 "s":[
  {"t":"$V=\\ker f\\oplus f(V)$.","a":1,"w":"Summe: Schreibe $v=(v-f(v))+f(v)$. Der erste Teil liegt im Kern, denn $f(v-f(v))=f(v)-f(f(v))=0$. Der zweite liegt im Bild.\nSchnitt: Sei $v=f(w)$ und $f(v)=0$. Dann ist $v=f(w)=f(f(w))=f(v)=0$. Also ist die Summe direkt.","h":"Schreibe $v=(v-f(v))+f(v)$."},
  {"t":"Für alle $v\\in f(V)$ gilt $f(v)=v$.","a":1,"w":"$v\\in f(V)$ heißt $v=f(w)$ für ein $w$. Dann ist $f(v)=f(f(w))=f(w)=v$. Eine Projektion lässt ihr Bild fest.","h":"Ein $v$ im Bild hat die Form $f(w)$."},
  {"t":"$f=\\id$ oder $f=0$.","a":0,"w":"Es gibt viele Projektionen dazwischen.\nGegenbeispiel: $f(x,y)=(x,0)$ erfüllt $f\\circ f=f$. Es ist $f(e_1)=e_1\\ne0$ und $f(e_2)=0\\ne e_2$, also weder $f=0$ noch $f=\\id$.","h":"Betrachte $f(x,y)=(x,0)$."}
 ]},
{"id":"n2-3.2-1","src":"Neu · ℝ³ → ℝ²","sec":"3.6",
 "stem":"Sei $f\\colon \\R^3\\to \\R^2$ linear.",
 "s":[
  {"t":"$f$ ist nicht injektiv.","a":1,"w":"Das Bild liegt im $\\R^2$, der Rang ist also höchstens 2. Nach dem Rangsatz ist $\\dim\\ker f\\ge3-2=1$. Der Kern enthält daher einen Vektor $\\ne0$.","h":"Dimensionsformel: $\\dim\\ker f=3-\\Rang f$."},
  {"t":"$f$ ist surjektiv.","a":0,"w":"Der Rang kann kleiner als 2 sein.\nGegenbeispiel: Die Nullabbildung ist linear, ihr Bild ist aber nur $\\{0\\}$.","h":"Muss der Rang so groß sein, wie er höchstens sein kann?"},
  {"t":"$\\dim \\ker f\\ge 1$.","a":1,"w":"Rangsatz: $\\dim\\ker f=3-\\text{Rang}$, und der Rang ist höchstens $\\dim\\R^2=2$. Also ist $\\dim\\ker f\\ge1$.","h":"Wie groß kann der Rang höchstens sein?"}
 ]},
{"id":"n2-3.2-2","src":"Neu · Raum der linearen Abbildungen","sec":"3.2",
 "stem":"Seien $V$, $W$ Vektorräume über $K$, $f$, $g\\in L(V,W)$, $\\lambda \\in K$.",
 "s":[
  {"t":"$f+g$ ist linear.","a":1,"w":"$(f+g)(x+y)=f(x)+f(y)+g(x)+g(y)=(f+g)(x)+(f+g)(y)$, und $(f+g)(\\mu x)=\\mu f(x)+\\mu g(x)=\\mu\\,(f+g)(x)$. Beide Bedingungen sind erfüllt.","h":"Rechne $(f+g)(\\lambda x+\\mu y)$ aus."},
  {"t":"$\\lambda \\cdot f$ ist linear.","a":1,"w":"$(\\lambda f)(x+y)=\\lambda f(x)+\\lambda f(y)$, und $(\\lambda f)(\\mu x)=\\lambda\\mu f(x)=\\mu\\,(\\lambda f)(x)$. Im letzten Schritt benutzt man, dass die Multiplikation in $K$ kommutativ ist.","h":"Rechne $(\\lambda f)(\\alpha x+\\beta y)$ aus."},
  {"t":"Die injektiven Abbildungen bilden einen Unterraum von $L(V,V)$.","a":0,"w":"Ein Unterraum muss die Nullabbildung enthalten.\nGegenbeispiel: Für $V\\ne\\{0\\}$ ist die Nullabbildung nicht injektiv. Auch die Summe geht schief: $\\id$ und $-\\id$ sind injektiv, $\\id+(-\\id)=0$ ist es nicht.","h":"Enthält die Menge die Nullabbildung?"}
 ]},
{"id":"n2-3.2-3","src":"Neu · Bilder & Urbilder","sec":"3.2",
 "stem":"Sei $f\\colon V\\to W$ linear, $U$, $U'$ Unterräume von $V$ und $Y$ ein Unterraum von $W$.",
 "s":[
  {"t":"$f(U)$ ist ein Unterraum von $W$.","a":1,"w":"$U$ enthält 0, also liegt $0=f(0)$ in $f(U)$. Für $u,u'\\in U$ sind $f(u)+f(u')=f(u+u')$ und $\\lambda f(u)=f(\\lambda u)$ wieder Bilder von Vektoren aus $U$.","h":"Nimm zwei Elemente $f(u)$ und $f(u')$ aus dem Bild. Woher kommt ihre Summe?"},
  {"t":"$f^{-1}(Y)$ ist ein Unterraum von $V$ und enthält $\\ker f$.","a":1,"w":"Für $x,y$ mit $f(x),f(y)\\in Y$ liegen auch $f(x+y)=f(x)+f(y)$ und $f(\\lambda x)=\\lambda f(x)$ in $Y$. Also ist das Urbild ein Unterraum. Jeder Kernvektor wird auf $0\\in Y$ geschickt und liegt daher ebenfalls darin.","h":"Nimm $x,x'$ mit $f(x),f(x')\\in Y$. Was ist $f(x+x')$?"},
  {"t":"$f(U\\cap U')=f(U)\\cap f(U')$.","a":0,"w":"Es gilt nur $f(U\\cap U')\\subseteq f(U)\\cap f(U')$. Ein Bild kann aus $U$ und aus $U'$ kommen, aber von verschiedenen Vektoren.\nGegenbeispiel: $f:\\R^2\\to\\R$, $(x,y)\\mapsto x+y$, $U=[e_1]$, $U'=[e_2]$. Links steht $f(\\{0\\})=\\{0\\}$, rechts $\\R\\cap\\R=\\R$.","h":"Was kann passieren, wenn $f$ nicht injektiv ist?"}
 ]},
{"id":"n2-3.3-1","src":"Neu · Abbildungsmatrix","sec":"3.3",
 "stem":"Sei $f\\colon \\R^2\\to \\R^2$, $(x,y)^T\\mapsto (2x,\\,x+y)^T$.",
 "s":[
  {"t":"Die Matrix von $f$ bezüglich der kanonischen Basis ist $\\m{2&1\\\\0&1}$.","a":0,"w":"In den Spalten stehen die Bilder der Basisvektoren: $f(e_1)=(2,1)^T$ und $f(e_2)=(0,1)^T$. Richtig ist also $\\m{2&0\\\\1&1}$. In der Aussage stehen die Bilder in den Zeilen.","h":"Wohin gehören die Bilder der Basisvektoren, in die Zeilen oder in die Spalten?"},
  {"t":"$f(e_1)=(2,1)^T$.","a":1,"w":"Einsetzen von $x=1$, $y=0$: $(2\\cdot1,\\;1+0)^T=(2,1)^T$.","h":"Setze $x=1$ und $y=0$ ein."},
  {"t":"$f$ ist bijektiv.","a":1,"w":"Die Bilder $f(e_1)=(2,1)^T$ und $f(e_2)=(0,1)^T$ sind linear unabhängig, also eine Basis des $\\R^2$. Damit ist $f$ bijektiv. Die Umkehrung ist $(u,v)^T\\mapsto(\\frac u2,\\;v-\\frac u2)^T$.","h":"Bestimme den Rang oder die Determinante der Matrix."}
 ]},
{"id":"n2-3.3-2","src":"Neu · Koordinaten","sec":"3.3",
 "stem":"Sei $(b_1,b_2)$ eine Basis eines reellen Vektorraums $V$, $v\\coloneqq3b_1-b_2$ und $B'\\coloneqq(b_1+b_2,\\,b_2)$.",
 "s":[
  {"t":"Die Koordinaten von $v$ bezüglich $(b_1,b_2)$ sind $(3,-1)^T$.","a":1,"w":"Koordinaten sind die Koeffizienten vor den Basisvektoren. In $v=3b_1+(-1)b_2$ kann man sie direkt ablesen.","h":"Lies die Koeffizienten vor $b_1$ und $b_2$ ab."},
  {"t":"Die Koordinaten von $v$ bezüglich $B'$ sind $(3,-4)^T$.","a":1,"w":"Ansatz: $v=\\alpha(b_1+b_2)+\\beta b_2=\\alpha b_1+(\\alpha+\\beta)b_2$. Vergleich mit $3b_1-b_2$ gibt $\\alpha=3$ und $\\alpha+\\beta=-1$, also $\\beta=-4$.","h":"Setze $\\alpha(b_1+b_2)+\\beta b_2=3b_1-b_2$ an und vergleiche die Koeffizienten."},
  {"t":"Die Koordinaten von $v$ bezüglich $B'$ sind $(3,-1)^T$.","a":0,"w":"Koordinaten ändern sich beim Basiswechsel.\nGegenbeispiel: $3(b_1+b_2)-1\\cdot b_2=3b_1+2b_2$, und das ist nicht $v=3b_1-b_2$. Richtig wären die Koordinaten $(3,-4)^T$.","h":"Setze $(3,-1)$ ein und rechne nach."}
 ]},
{"id":"n2-3.4-1","src":"Neu · Rang von Produkten","sec":"3.4",
 "stem":"Seien $A\\in K^{m\\times n}$ und $B\\in K^{n\\times p}$.",
 "s":[
  {"t":"$A\\cdot B\\in K^{m\\times p}$.","a":1,"w":"$(m\\times n)\\cdot(n\\times p)$: Die inneren Zahlen müssen übereinstimmen, die äußeren geben das Format des Ergebnisses.","h":"Zeilen kommen vom linken Faktor, Spalten vom rechten."},
  {"t":"$\\Rang(A\\cdot B)\\le \\Rang A$.","a":1,"w":"Jede Spalte von $AB$ ist $A$ mal eine Spalte von $B$, also eine Linearkombination der Spalten von $A$. Der Spaltenraum von $AB$ liegt daher im Spaltenraum von $A$ und kann keine größere Dimension haben.","h":"Wo liegen die Spalten von $A\\cdot B$?"},
  {"t":"$\\Rang(A\\cdot B)=\\min (\\Rang A,\\,\\Rang B)$.","a":0,"w":"Das Minimum ist nur eine obere Schranke.\nGegenbeispiel: $A=\\m{1&0}$ und $B=\\m{0\\\\1}$ haben beide Rang 1. Aber $AB=1\\cdot0+0\\cdot1=0$ hat Rang 0.","h":"Probiere die Zeile $(1,0)$ mal die Spalte $(0,1)^T$."}
 ]},
{"id":"n2-3.4-2","src":"Neu · Nilpotente Matrix","sec":"3.4",
 "stem":"Sei $N\\coloneqq \\m{0&1\\\\0&0}\\in \\R^{2\\times 2}$.",
 "s":[
  {"t":"$N^2=0$.","a":1,"w":"Nachrechnen: $\\m{0&1\\\\0&0}\\cdot\\m{0&1\\\\0&0}=\\m{0\\cdot0+1\\cdot0&0\\cdot1+1\\cdot0\\\\0&0}=\\m{0&0\\\\0&0}$. Als Abbildung schickt $N$ den Vektor $e_2$ auf $e_1$ und $e_1$ auf 0. Nach zwei Schritten ist alles 0.","h":"Einmal ausmultiplizieren genügt."},
  {"t":"$N\\ne 0$, also hat der Matrizenring Nullteiler.","a":1,"w":"Ein Nullteiler ist ein Element $\\ne0$, das mit einem anderen Element $\\ne0$ multipliziert 0 ergibt. Hier ist $N\\ne0$, aber $N\\cdot N=0$. In einem Körper kann das nicht passieren.","h":"Was ist ein Nullteiler?"},
  {"t":"$N+N^T$ ist nilpotent.","a":0,"w":"Nilpotent heißt, dass eine Potenz 0 ist. Hier ist $N+N^T=\\m{0&1\\\\1&0}$, und das Quadrat davon ist $E$. Die Potenzen sind also abwechselnd $N+N^T$ und $E$, nie 0.\nMerke: $N$ und $N^T$ sind beide nilpotent, ihre Summe ist es nicht.","h":"Berechne $(N+N^T)^2$."}
 ]},
{"id":"n2-3.5-1","src":"Neu · Inverse","sec":"3.5",
 "stem":"Seien $A$, $B\\in \\GL_n(K)$, $n\\ge 2$.",
 "s":[
  {"t":"$(A\\cdot B)^{-1}=A^{-1}\\cdot B^{-1}$.","a":0,"w":"Beim Invertieren dreht sich die Reihenfolge um: $(AB)^{-1}=B^{-1}A^{-1}$, denn $(AB)(B^{-1}A^{-1})=A\\,E\\,A^{-1}=E$. Die Formel in der Aussage stimmt nur, wenn $A$ und $B$ vertauschen, und das ist für $n\\ge2$ nicht immer so.","h":"Zuerst Socken, dann Schuhe. In welcher Reihenfolge zieht man sie wieder aus?"},
  {"t":"$(A^T)^{-1}=(A^{-1})^T$.","a":1,"w":"Man prüft, ob $(A^{-1})^T$ die Inverse von $A^T$ ist: $A^T\\,(A^{-1})^T=(A^{-1}A)^T=E^T=E$. Also darf man Invertieren und Transponieren vertauschen.","h":"Nutze $(XY)^T=Y^TX^T$."},
  {"t":"$A^{-1}\\in \\GL_n(K)$.","a":1,"w":"$A^{-1}$ hat selbst eine Inverse, nämlich $A$, denn $A^{-1}A=AA^{-1}=E$. Also ist $A^{-1}$ regulär.","h":"Ist die Inverse selbst invertierbar?"}
 ]},
{"id":"n2-3.5-2","src":"Neu · A² = 0","sec":"3.5",
 "stem":"Sei $A\\in K^{n\\times n}$ mit $A^2=0$.",
 "s":[
  {"t":"$A$ ist nicht regulär.","a":1,"w":"Angenommen, $A$ wäre regulär. Dann könnte man $A^2=0$ mit $A^{-1}$ multiplizieren und erhielte $A=0$. Die Nullmatrix ist aber nicht regulär, ein Widerspruch.","h":"Was passiert, wenn man $A^2=0$ mit $A^{-1}$ multipliziert?"},
  {"t":"$E-A$ ist regulär.","a":1,"w":"Man kann die Inverse angeben: $(E-A)(E+A)=E+A-A-A^2=E-A^2=E$. Also ist $E+A$ die Inverse von $E-A$.","h":"Binomische Formel: $(E-A)(E+A)$."},
  {"t":"$A=0$.","a":0,"w":"Bei Matrizen folgt aus $A^2=0$ nicht $A=0$.\nGegenbeispiel: $A=\\m{0&1\\\\0&0}$ ist nicht 0, aber $A^2=0$.","h":"Bei Zahlen folgt aus $a^2=0$ sofort $a=0$. Gilt das auch für Matrizen?"}
 ]},
{"id":"n2-3.5-3","src":"Neu · Elementarmatrizen","sec":"3.5",
 "stem":"Elementare Zeilenumformungen und Elementarmatrizen über $K$:",
 "s":[
  {"t":"Jede elementare Zeilenumformung entspricht der Multiplikation von links mit einer regulären Matrix.","a":1,"w":"Wendet man die Umformung auf $E$ an, entsteht eine Matrix $F$. Die Zeilen von $F\\cdot A$ sind Linearkombinationen der Zeilen von $A$, und die Koeffizienten stehen in den Zeilen von $F$.\nAddiert man zum Beispiel $\\lambda$ mal Zeile $j$ zu Zeile $i$, dann hat Zeile $i$ von $F$ eine 1 an der Stelle $i$ und $\\lambda$ an der Stelle $j$. Zeile $i$ von $F\\cdot A$ ist also Zeile $i$ plus $\\lambda$ mal Zeile $j$ von $A$. Vertauschen und Vervielfachen gehen genauso.\n$F$ ist regulär, weil sich jede elementare Umformung rückgängig machen lässt.","h":"Wende die Umformung auf $E$ an."},
  {"t":"Jede reguläre Matrix ist ein Produkt von Elementarmatrizen.","a":1,"w":"Mit dem Gauß-Jordan-Verfahren bringt man eine reguläre Matrix $A$ durch Zeilenumformungen auf $E$. Das heißt $F_k\\cdots F_1A=E$ mit Elementarmatrizen $F_i$. Also ist $A=F_1^{-1}\\cdots F_k^{-1}$, und die Inversen von Elementarmatrizen sind wieder Elementarmatrizen.","h":"Bringe die Matrix mit Zeilenumformungen bis zur Einheitsmatrix."},
  {"t":"Das Produkt zweier Elementarmatrizen ist wieder eine Elementarmatrix.","a":0,"w":"Eine Elementarmatrix gehört zu genau einer Umformung. Zwei nacheinander sind meist nicht durch eine einzige ersetzbar.\nGegenbeispiel: Vertausche erst die Zeilen 1 und 2, dann die Zeilen 2 und 3. Dabei ändern alle drei Zeilen ihren Platz. Das ist kein Tausch von zwei Zeilen, kein Skalieren und kein Addieren eines Vielfachen.","h":"Wie viele Stellen von $E$ ändert eine einzelne Elementarmatrix, wie viele ändern zwei?"}
 ]},
{"id":"n2-3.6-1","src":"Neu · Rang 3 im 5-dim. Raum","sec":"3.6",
 "stem":"Sei $\\dim V=5$ und $f\\in L(V,V)$ mit $\\Rang f=3$.",
 "s":[
  {"t":"$\\dim \\ker f=2$.","a":1,"w":"Nach dem Rangsatz ist $\\dim\\ker f=\\dim V-\\text{Rang}=5-3=2$.","h":"Dimensionsformel für $f$."},
  {"t":"$\\Rang(f\\circ f)\\ge 1$.","a":1,"w":"Sei $U=f(V)$, also $\\dim U=3$. Dann ist $f(U)$ das Bild von $f\\circ f$.\nDer Rangsatz für $f$ auf $U$ sagt $\\dim f(U)=3-\\dim(U\\cap\\ker f)$. Der ganze Kern von $f$ hat Dimension $5-3=2$, also ist $\\dim(U\\cap\\ker f)\\le2$. Damit ist $\\Rang(f\\circ f)\\ge3-2=1$.","h":"Betrachte die Einschränkung von $f$ auf das Bild von $f$. Wie viele Dimensionen können dabei höchstens verloren gehen?"},
  {"t":"$\\ker f\\subseteq \\Bild f$.","a":0,"w":"Kern und Bild können sich auch nur in 0 treffen.\nGegenbeispiel: $f$ lässt $b_1,b_2,b_3$ fest und schickt $b_4,b_5$ auf 0. Das Bild ist $[b_1,b_2,b_3]$, der Kern $[b_4,b_5]$. $b_4$ liegt im Kern, aber nicht im Bild.","h":"Denk an eine Projektion."}
 ]},
{"id":"n2-3.6-2","src":"Neu · Verkettung","sec":"3.6",
 "stem":"Seien $f\\colon V\\to W$ und $g\\colon W\\to X$ linear.",
 "s":[
  {"t":"$\\ker f\\subseteq \\ker (g\\circ f)$.","a":1,"w":"Sei $f(v)=0$. Dann ist $g(f(v))=g(0)=0$. Was $f$ auf 0 schickt, bleibt danach 0.","h":"Was ist $g(0)$?"},
  {"t":"$\\Bild(g\\circ f)\\subseteq \\Bild g$.","a":1,"w":"Jedes Element von $\\Bild(g\\circ f)$ hat die Form $g(f(v))$. Das ist der Wert von $g$ an der Stelle $f(v)$, liegt also im Bild von $g$.","h":"Jedes $g(f(v))$ ist ein Wert von $g$."},
  {"t":"Ist $g\\circ f$ injektiv, so ist $g$ injektiv.","a":0,"w":"Injektiv sein muss nur die innere Abbildung $f$. $g$ darf außerhalb des Bildes von $f$ etwas auf 0 schicken.\nGegenbeispiel: $f:\\R\\to\\R^2$, $x\\mapsto(x,0)$ und $g:\\R^2\\to\\R$, $(x,y)\\mapsto x$. Dann ist $g\\circ f=\\id$ injektiv, aber $g(0,1)=0$.","h":"Welche Vektoren aus $W$ bekommt $g$ in $g\\circ f$ überhaupt zu sehen?"}
 ]},
{"id":"n2-3.6-3","src":"Neu · Gleiche Dimension","sec":"3.6",
 "stem":"Seien $\\dim V=\\dim W=n<\\infty$ und $f\\in L(V,W)$.",
 "s":[
  {"t":"Ist $f$ injektiv, so ist $f$ surjektiv.","a":1,"w":"Injektiv heißt Defekt 0. Nach dem Rangsatz ist der Rang dann $n-0=n=\\dim W$. Das Bild ist also ganz $W$.","h":"Dimensionsformel für $f$, mit $\\dim V=\\dim W$."},
  {"t":"Ist $\\Rang f=n$, so ist $f$ bijektiv.","a":1,"w":"Rang $n=\\dim W$ heißt surjektiv. Nach dem Rangsatz ist der Defekt $\\dim V-n=0$, also ist $f$ auch injektiv.","h":"Der Rang ist die Dimension des Bildes. Was heißt das hier für das Bild in $W$?"},
  {"t":"Ist $\\ker f\\ne \\{0\\}$, so ist $f=0$.","a":0,"w":"Ein Kern $\\ne\\{0\\}$ heißt nur, dass $f$ nicht injektiv ist.\nGegenbeispiel: $f:\\R^2\\to\\R^2$, $(x,y)\\mapsto(x,0)$. Der Kern ist $[e_2]$, aber $f(e_1)=e_1\\ne0$.","h":"Muss ein Kern $\\ne\\{0\\}$ gleich ganz $V$ sein?"}
 ]},
{"id":"n2-3.2-4","src":"Neu · Unendliche Dimension","sec":"3.2",
 "stem":"Sei $V$ ein unendlichdimensionaler Vektorraum und $f\\in L(V,V)$.",
 "s":[
  {"t":"Ist $f$ injektiv, so ist $f$ surjektiv.","a":0,"w":"Diese Regel gilt nur in endlicher Dimension.\nGegenbeispiel: Der Rechtsshift $(a_0,a_1,\\dots)\\mapsto(0,a_0,a_1,\\dots)$ auf $\\R^{\\N}$ ist injektiv. Die Folge $(1,0,0,\\dots)$ wird aber nie getroffen.","h":"Die Dimensionsformel hilft hier nicht. Denk an Räume von Folgen."},
  {"t":"Ist $f$ surjektiv, so ist $f$ injektiv.","a":0,"w":"Diese Regel gilt nur in endlicher Dimension.\nGegenbeispiel: Der Linksshift $(a_0,a_1,\\dots)\\mapsto(a_1,a_2,\\dots)$ auf $\\R^{\\N}$ ist surjektiv. Er schickt aber $(1,0,0,\\dots)$ auf die Nullfolge.","h":"Verschiebe eine Folge nach links."},
  {"t":"Ist $f$ bijektiv, so ist $f^{-1}$ linear.","a":1,"w":"Seien $x=f(u)$ und $y=f(w)$. Dann ist $f(u+w)=x+y$, also $f^{-1}(x+y)=u+w=f^{-1}(x)+f^{-1}(y)$. Genauso ist $f(\\lambda u)=\\lambda x$ und damit $f^{-1}(\\lambda x)=\\lambda f^{-1}(x)$. Die Dimension spielt keine Rolle.","h":"Wende $f$ auf $f^{-1}(x)+f^{-1}(y)$ an."}
 ]},
{"id":"p190110-9","src":"Prüfung 10.1.2019 · Frage 9","sec":"3.5","off":0,"fam":"p190110-9",
 "stem":"Sei $\\{b_1,b_2\\}$ eine Basis des $\\R^2$ und $c_1\\coloneqq b_1-b_2$, $c_2\\coloneqq-b_1+2b_2$.",
 "s":[
  {"t":"$\\{c_1,c_2\\}$ ist linear unabhängig.","a":1,"w":"Setze eine Linearkombination gleich 0 und sortiere nach $b_1,b_2$:\n$\\lambda c_1+\\mu c_2=(\\lambda-\\mu)\\,b_1+(-\\lambda+2\\mu)\\,b_2=0$.\nWeil $b_1,b_2$ linear unabhängig sind, sind beide Klammern 0. Aus $\\lambda=\\mu$ und $\\lambda=2\\mu$ folgt $\\mu=0$ und $\\lambda=0$.","h":"Setze $\\lambda c_1+\\mu c_2=0$ an und sortiere nach $b_1,b_2$."},
  {"t":"$b_1=(-2)c_1+(-1)c_2$.","a":0,"w":"Einsetzen: $-2c_1-c_2=-2b_1+2b_2+b_1-2b_2=-b_1$. Das Vorzeichen stimmt nicht.\nRichtig ist $b_1=2c_1+c_2$.\nMerke: Behauptete Darstellungen immer durch Einsetzen prüfen, das geht am schnellsten.","h":"Setze $c_1$ und $c_2$ ein und rechne nach."},
  {"t":"Die Matrix $\\m{1&-1\\\\-1&2}$ ist regulär.","a":1,"w":"Die Determinante ist $1\\cdot2-(-1)\\cdot(-1)=1\\ne0$. Ohne Determinante: In den Spalten stehen die Koordinaten von $c_1$ und $c_2$ bezüglich $b_1,b_2$. Weil $c_1,c_2$ linear unabhängig sind, hat die Matrix Rang 2.","h":"Berechne die Determinante oder vergleiche die Zeilen."}
 ]},
{"id":"p190131-8","src":"Prüfung 31.1.2019 · Frage 8","sec":"3.6","off":0,"fam":"p190131-8",
 "stem":"Sei $V$ ein Vektorraum über $K$ mit $\\ch K=3$ und Basis $\\{b_1,b_2,b_3\\}$, und sei $f\\in L(V,K^2)$ mit $f(b_1)=\\m{0\\\\1}$, $f(b_2)=\\m{1\\\\1+1}$, $f(b_3)=\\m{1\\\\1}$.",
 "s":[
  {"t":"$f(b_1+b_2)$ ist ein Element des von $f(b_3)$ erzeugten Unterraumes von $K^2$.","a":0,"w":"In Charakteristik 3 ist $1+1+1=0$. Also ist $f(b_1+b_2)=\\m{0\\\\1}+\\m{1\\\\1+1}=\\m{1\\\\0}$. Die Vielfachen von $f(b_3)$ sind die Vektoren $\\m{\\lambda\\\\\\lambda}$ mit zwei gleichen Einträgen. $\\m{1\\\\0}$ ist nicht dabei.","h":"Berechne $f(b_1+b_2)$ in Charakteristik 3. Ist es ein Vielfaches von $f(b_3)$?"},
  {"t":"Der Defekt von $f$ beträgt 2.","a":0,"w":"$f(b_1)$ und $f(b_3)$ sind keine Vielfachen voneinander, also ist der Rang 2. Mehr geht im $K^2$ nicht. Der Defekt ist $3-2=1$.","h":"Bestimme zuerst den Rang, dann hilft der Rangsatz."},
  {"t":"Der Kern von $f$ hat ein eindimensionales Komplement in $V$.","a":0,"w":"Der Rang ist 2, der Kern hat also Dimension $3-2=1$. Jedes Komplement des Kerns hat Dimension $3-1=2$.\nMerke: Die Dimension eines Komplements des Kerns ist immer der Rang.","h":"Welche Dimension hat der Kern? Dann rechne die Dimension des Komplements aus."}
 ]},
{"id":"p190131-10","src":"Prüfung 31.1.2019 · Frage 10","sec":"3.3","off":0,"fam":"p190131-10",
 "stem":"Sei $f\\colon\\Q^2\\to\\Q^3$, $(x,y)^T\\mapsto(x+y)\\cdot\\m{1\\\\1\\\\1}$. Sei $e_1,e_2,e_3$ die kanonische Basis des $\\Q^3$ und $e'_1\\coloneqq e_1$, $e'_2\\coloneqq e_2$, $e'_3\\coloneqq e_1+e_2+e_3$.",
 "s":[
  {"t":"$f((1,1)^T)$, koordinatisiert nach $(e_1,e_2,e_3)$, ist gleich $(1,1,1)^T$.","a":0,"w":"Hier ist $x+y=1+1=2$. Also ist $f((1,1)^T)=2\\cdot(1,1,1)^T=(2,2,2)^T$, und das sind auch die Koordinaten bezüglich der kanonischen Basis.","h":"Setze $x=y=1$ ein."},
  {"t":"$f((1,1)^T)$, koordinatisiert nach $(e'_1,e'_2,e'_3)$, ist gleich $(0,0,2)^T$.","a":1,"w":"$f((1,1)^T)=(2,2,2)^T=2\\,(e_1+e_2+e_3)=0\\,e'_1+0\\,e'_2+2\\,e'_3$. Die Koordinaten sind also $(0,0,2)^T$.","h":"Berechne zuerst $f((1,1)^T)$ und schreibe es mit $e'_3$."},
  {"t":"Der Vektor aus $\\Q^3$ mit den Koordinaten $(1,1,1)^T$ bezüglich $(e'_1,e'_2,e'_3)$ ist im Bild von $f$ enthalten.","a":0,"w":"Zuerst den Vektor ausrechnen: $e'_1+e'_2+e'_3=e_1+e_2+(e_1+e_2+e_3)=(2,2,1)^T$. Das Bild von $f$ besteht aus den Vielfachen von $(1,1,1)^T$, dort sind alle drei Einträge gleich. $(2,2,1)^T$ gehört nicht dazu.\nAchtung: Die Koordinaten $(1,1,1)^T$ sehen aus wie ein Vektor im Bild, gehören aber zu einer anderen Basis.","h":"Rechne den Vektor $e'_1+e'_2+e'_3$ aus. Wie sehen die Vektoren im Bild aus?"}
 ]},
{"id":"n3-3.3-1","src":"Neu","sec":"3.3",
 "stem":"Sei $V$ der Raum der Polynomfunktionen $\\R\\to\\R$ vom Grad höchstens 2 mit der Basis $B=(1,\\,x,\\,x^2)$. Die Abbildung $f\\colon V\\to V$ schickt $p(x)$ auf $p(x+1)$.",
 "s":[
  {"t":"$f$ ist linear.","a":1,"w":"Es ist egal, ob man zuerst addiert und dann $x+1$ einsetzt oder umgekehrt: $(p+q)(x+1)=p(x+1)+q(x+1)$. Genauso ist $(\\lambda p)(x+1)=\\lambda\\cdot p(x+1)$.\nAchtung: Das $+1$ steht im Argument, nicht beim Ergebnis. Die Abbildung $p\\mapsto p+1$ wäre nicht linear.","h":"Setze in $p+q$ die Zahl $x+1$ ein."},
  {"t":"Die Matrix von $f$ bezüglich $B$ ist $\\m{1&0&0\\\\1&1&0\\\\1&2&1}$.","a":0,"w":"In den Spalten stehen die Koordinaten der Bilder: $1\\mapsto1$, $x\\mapsto1+x$ und $x^2\\mapsto(x+1)^2=1+2x+x^2$. Die Matrix ist also $\\m{1&1&1\\\\0&1&2\\\\0&0&1}$. In der Matrix aus der Aussage stehen die Bilder in den Zeilen statt in den Spalten.","h":"Berechne $f(x^2)$. Wohin gehören die Koordinaten?"},
  {"t":"$f$ ist bijektiv.","a":1,"w":"Die Abbildung, die $p(x)$ auf $p(x-1)$ schickt, macht $f$ rückgängig. Also hat $f$ eine Umkehrabbildung und ist bijektiv.","h":"Wie macht man das Verschieben um 1 rückgängig?"}
 ]}
);
MC.push(
{"id":"m3.2-1","sec":"3.2","q":"Welche Abbildung $\\R^2\\to \\R^2$ ist linear?","o":["$(x,y)\\mapsto (y,\\,x-y)$","$(x,y)\\mapsto (x^2,\\,y)$","$(x,y)\\mapsto (x+1,\\,y)$","$(x,y)\\mapsto (|x|,\\,y)$"],"c":[0],"h":"Teste $f(0)=0$ und $f(-v)=-f(v)$.","w":"$(x,y)\\mapsto(y,\\,x-y)$ hat die Matrix $\\m{0&1\\\\1&-1}$ und ist damit linear. $x^2$ ist nicht additiv. $x+1$ schickt 0 nicht auf 0. Bei $|x|$ müsste $|-1|=-|1|$ gelten."},
{"id":"m3.2-2","sec":"3.2","q":"Wie viele lineare Abbildungen $(\\Z_2)^2\\to (\\Z_2)^2$ gibt es?","o":["4","8","16","256"],"c":[2],"h":"Eine lineare Abbildung ist durch ihre Matrix bestimmt.","w":"Eine lineare Abbildung $(\\Z_2)^2\\to(\\Z_2)^2$ ist durch ihre $2\\times2$-Matrix festgelegt. Die Matrix hat 4 Einträge mit je 2 möglichen Werten, das sind $2^4=16$."},
{"id":"m3.3-1","sec":"3.3","q":"Welche Matrix hat die Ableitung auf den Polynomen vom Grad höchstens 2 bezüglich der Basis $(1,\\,x,\\,x^2)$?","o":["$\\m{0&1&0\\\\0&0&2\\\\0&0&0}$","$\\m{0&0&0\\\\1&0&0\\\\0&2&0}$","$\\m{0&1&2\\\\0&0&0\\\\0&0&0}$","$\\m{1&0&0\\\\0&2&0\\\\0&0&0}$"],"c":[0],"h":"In Spalte $j$ stehen die Koordinaten der Ableitung des $j$-ten Basisvektors.","w":"In Spalte $j$ stehen die Koordinaten der Ableitung des $j$-ten Basisvektors. Die Ableitungen von $1,x,x^2$ sind $0,\\,1,\\,2x$. Das gibt die Spalten $(0,0,0)^T$, $(1,0,0)^T$ und $(0,2,0)^T$."},
{"id":"m3.3-2","sec":"3.3","q":"Sei $f(x,y)=(x+y,\\,x-y)$. Welche Koordinaten hat $f(e_1)$ bezüglich der Basis $(e_1+e_2,\\,e_1-e_2)$?","o":["$(1,0)^T$","$(0,1)^T$","$(1,1)^T$","$(\\tfrac12,\\tfrac12)^T$"],"c":[0],"h":"Berechne $f(e_1)$ und drücke es in der neuen Basis aus.","w":"$f(e_1)=(1+0,\\,1-0)=(1,1)$, und das ist genau $e_1+e_2$, also der erste Vektor der neuen Basis. Die Koordinaten sind $(1,0)^T$."},
{"id":"m3.4-1","sec":"3.4","q":"Was ist $\\m{1&2\\\\0&1}\\cdot\\m{1&0\\\\3&1}$?","o":["$\\m{7&2\\\\3&1}$","$\\m{1&2\\\\3&7}$","$\\m{7&3\\\\2&1}$","$\\m{1&0\\\\3&1}$"],"c":[0],"h":"Der Eintrag $(i,j)$ ist Zeile $i$ der linken mal Spalte $j$ der rechten Matrix.","w":"Der Eintrag $(i,k)$ ist Zeile $i$ der linken Matrix mal Spalte $k$ der rechten. Oben links: $1\\cdot1+2\\cdot3=7$. Oben rechts: $1\\cdot0+2\\cdot1=2$. Unten: $0\\cdot1+1\\cdot3=3$ und $0\\cdot0+1\\cdot1=1$."},
{"id":"m3.4-2","sec":"3.4","q":"Sei $A\\in K^{2\\times3}$ und $B\\in K^{3\\times4}$. Welches Produkt ist definiert?","o":["$A\\cdot B\\in K^{2\\times 4}$","$B\\cdot A\\in K^{3\\times 3}$","$A\\cdot B\\in K^{4\\times 2}$","$A\\cdot B\\in K^{3\\times 3}$"],"c":[0],"h":"Die Spaltenzahl links muss zur Zeilenzahl rechts passen.","w":"Ein Produkt $(m\\times n)\\cdot(n\\times p)$ ist definiert, wenn die inneren Zahlen gleich sind, und hat das Format $m\\times p$. Bei $A\\cdot B$ passt das: $(2\\times3)\\cdot(3\\times4)$ gibt $2\\times4$. Bei $B\\cdot A$ stehen innen 4 und 2."},
{"id":"m3.5-1","sec":"3.5","q":"Was ist die Inverse von $\\m{2&1\\\\1&1}$?","o":["$\\m{1&-1\\\\-1&2}$","$\\m{1&1\\\\1&2}$","$\\m{2&-1\\\\-1&1}$","$\\m{-1&1\\\\1&-2}$"],"c":[0],"h":"Bei $2\\times2$: Diagonale vertauschen, Nebendiagonale negieren, durch die Determinante teilen.","w":"Für $2\\times2$-Matrizen gilt $\\m{a&b\\\\c&d}^{-1}=\\frac1{ad-bc}\\m{d&-b\\\\-c&a}$. Hier ist $ad-bc=2-1=1$, also ist die Inverse $\\m{1&-1\\\\-1&2}$. Probe: Das Produkt mit $\\m{2&1\\\\1&1}$ ist $E$."},
{"id":"m3.5-2","sec":"3.5","q":"Für welche $t\\in\\R$ ist $\\m{1&t\\\\t&4}$ nicht regulär?","o":["nur $t=2$","$t=\\pm 2$","$t=4$","für kein $t$"],"c":[1],"h":"Nicht regulär heißt, dass die Determinante 0 ist.","w":"Nicht regulär heißt, dass die Determinante 0 ist. $\\det\\m{1&t\\\\t&4}=4-t^2$ ist genau für $t=2$ und $t=-2$ gleich 0."},
{"id":"m3.5-3","sec":"3.5","q":"Wie viele Elemente hat $\\GL_2(\\Z_2)$?","o":["4","6","8","16"],"c":[1],"h":"Zähle Spalte für Spalte. Die beiden Spalten müssen linear unabhängig sein.","w":"Die Spalten müssen linear unabhängig sein. Die erste Spalte darf alles außer 0 sein, das sind 3 Möglichkeiten. Die zweite darf nicht 0 und nicht die erste sein, da bleiben 2. Zusammen $3\\cdot2=6$."},
{"id":"m3.6-1","sec":"3.6","q":"Sei $f\\colon\\R^5\\to\\R^3$ linear mit Rang 2. Was ist $\\dim\\ker f$?","o":["1","2","3","5"],"c":[2],"h":"Dimensionsformel. Es zählt die Dimension des Definitionsraums.","w":"Nach dem Rangsatz ist $\\dim\\ker f=\\dim\\R^5-\\text{Rang}=5-2=3$. Man zieht vom Startraum ab, die Dimension des Zielraums spielt keine Rolle."},
{"id":"m3.6-2","sec":"3.6","q":"Sei $f\\colon\\R^4\\to\\R^4$ linear mit $\\dim\\ker f=1$. Was ist $\\Rang f$?","o":["1","2","3","4"],"c":[2],"h":"Dimensionsformel für $f$.","w":"Nach dem Rangsatz ist der Rang $\\dim\\R^4-\\dim\\ker f=4-1=3$."},
{"id":"m3.6-3","sec":"3.6","q":"Welche Abbildung ist injektiv?","o":["$\\R^2\\to \\R^3$, $(x,y)\\mapsto (x,\\,y,\\,x+y)$","$\\R^3\\to \\R^2$, $(x,y,z)\\mapsto (x,y)$","$\\R^2\\to \\R^2$, $(x,y)\\mapsto (x+y,\\,x+y)$","$\\R^2\\to \\R$, $(x,y)\\mapsto x$"],"c":[0],"h":"Bestimme jeweils den Kern.","w":"Bei $(x,y)\\mapsto(x,\\,y,\\,x+y)$ folgt aus dem Bild 0 sofort $x=y=0$, der Kern ist also $\\{0\\}$.\n$\\R^3\\to\\R^2$ und $\\R^2\\to\\R$ können nie injektiv sein, weil der Zielraum kleiner ist. Bei $(x+y,\\,x+y)$ liegt $(1,-1)$ im Kern."},
{"id":"m3.6-4","sec":"3.6","q":"Sei $f\\in L(V,V)$ und $\\dim V=n<\\infty$. Was ist äquivalent zu „$f$ ist bijektiv“?","o":["$\\ker f=\\{0\\}$","$\\Rang f=n$","$f$ ist surjektiv","$f\\ne 0$"],"c":[0,1,2],"multi":1,"h":"Dimensionsformel. Teste jede Bedingung auch an einer Projektion.","w":"Für lineare Abbildungen $V\\to V$ mit endlicher Dimension sind injektiv, surjektiv und bijektiv gleichwertig. $\\ker f=\\{0\\}$ heißt injektiv, Rang $n$ heißt surjektiv.\n$f\\ne0$ reicht nicht: Die Projektion $(x,y)\\mapsto(x,0)$ ist nicht 0, aber auch nicht injektiv."},
{"id":"m2-3.2-1","sec":"3.2","q":"Welche Abbildungen sind linear?","o":["Ableitung auf Polynomfunktionen","$\\R^{\\R}\\to \\R$, $f\\mapsto f(0)$","$\\R^{\\R}\\to \\R$, $f\\mapsto f(0)+1$","$K^{n\\times n}\\to K^{n\\times n}$, $A\\mapsto A^T$"],"c":[0,1,3],"multi":1,"h":"Prüfe zuerst $f(0)=0$, dann die Additivität.","w":"Ableiten, an einer Stelle auswerten und transponieren vertragen sich mit Summen und Vielfachen. $f\\mapsto f(0)+1$ schickt die Nullfunktion auf 1 und ist deshalb nicht linear."},
{"id":"m2-3.2-2","sec":"3.2","q":"Sei $f\\colon\\R^2\\to\\R^2$ linear mit $f(1,0)=(2,1)$ und $f(0,1)=(1,1)$. Was ist $f(3,2)$?","o":["$(8,5)$","$(6,2)$","$(5,3)$","$(7,5)$"],"c":[0],"h":"$(3,2)=3e_1+2e_2$.","w":"$(3,2)=3e_1+2e_2$. Weil $f$ linear ist, gilt $f(3,2)=3\\,(2,1)+2\\,(1,1)=(6,3)+(2,2)=(8,5)$."},
{"id":"m2-3.2-3","sec":"3.2","q":"Sei $f$ linear mit $f(1,1)=(3,0)$ und $f(1,-1)=(1,2)$. Was ist $f(1,0)$?","o":["$(2,1)$","$(4,2)$","$(1,-1)$","$(3,0)$"],"c":[0],"h":"Schreibe $(1,0)$ als Linearkombination von $(1,1)$ und $(1,-1)$.","w":"$(1,0)$ ist die halbe Summe von $(1,1)$ und $(1,-1)$. Also ist $f(1,0)=\\frac12\\big((3,0)+(1,2)\\big)=\\frac12(4,2)=(2,1)$."},
{"id":"m2-3.2-4","sec":"3.2","q":"Was ist der Kern der Ableitung auf den Polynomfunktionen $\\R\\to\\R$?","o":["konstante Funktionen","$\\{0\\}$","alle Polynome","lineare Polynome"],"c":[0],"h":"Welche Funktionen haben Ableitung 0?","w":"Die Ableitung ist genau dann 0, wenn alle Koeffizienten außer dem konstanten 0 sind. Der Kern besteht also aus den konstanten Funktionen und ist eindimensional."},
{"id":"m2-3.2-5","sec":"3.2","q":"Welche Abbildung $\\R\\to \\R$ ist linear?","o":["$x\\mapsto-5x$","$x\\mapsto 5x+1$","$x\\mapsto x^2$","$x\\mapsto |x|$"],"c":[0],"h":"Der Graph muss durch den Ursprung gehen, und $f$ muss additiv sein.","w":"Lineare Abbildungen $\\R\\to\\R$ haben immer die Form $x\\mapsto ax$. $5x+1$ schickt 0 auf 1. Bei $x^2$ und $|x|$ stimmt $f(-1)=-f(1)$ nicht."},
{"id":"m2-3.2-6","sec":"3.2","q":"Wodurch ist eine lineare Abbildung $f\\colon\\R^3\\to W$ eindeutig festgelegt?","o":["durch die Bilder einer Basis","durch das Bild eines Vektors $\\ne0$","durch ihren Kern","durch ihr Bild"],"c":[0],"h":"Denk an die lineare Fortsetzung.","w":"Zu jeder Wahl von Bildern der Basisvektoren gibt es genau eine lineare Abbildung. Das Bild eines einzelnen Vektors, der Kern oder das Bild von $f$ reichen nicht: $\\id$ und $2\\cdot\\id$ haben denselben Kern und dasselbe Bild."},
{"id":"m2-3.3-1","sec":"3.3","q":"Welche Matrix hat die Spiegelung $(x,y)\\mapsto(x,\\,-y)$ bezüglich der kanonischen Basis?","o":["$\\m{1&0\\\\0&-1}$","$\\m{-1&0\\\\0&1}$","$\\m{0&1\\\\1&0}$","$\\m{1&0\\\\0&1}$"],"c":[0],"h":"In den Spalten stehen die Bilder von $e_1$ und $e_2$.","w":"In den Spalten stehen die Bilder der Basisvektoren: $e_1\\mapsto(1,0)$ und $e_2\\mapsto(0,-1)$."},
{"id":"m2-3.3-2","sec":"3.3","q":"Welche Matrix hat die Drehung um $90^\\circ$ gegen den Uhrzeigersinn im $\\R^2$?","o":["$\\m{0&-1\\\\1&0}$","$\\m{0&1\\\\-1&0}$","$\\m{1&0\\\\0&1}$","$\\m{-1&0\\\\0&-1}$"],"c":[0],"h":"Wohin wird $e_1=(1,0)$ gedreht?","w":"In den Spalten stehen die Bilder der Basisvektoren. Bei einer Vierteldrehung gegen den Uhrzeigersinn geht $e_1$ auf $(0,1)$ und $e_2$ auf $(-1,0)$."},
{"id":"m2-3.3-3","sec":"3.3","q":"Welches Format hat die Matrix einer linearen Abbildung $\\R^3\\to \\R^2$?","o":["$2\\times 3$","$3\\times 2$","$3\\times 3$","$2\\times 2$"],"c":[0],"h":"$A\\cdot x$ mit $x\\in \\R^3$ muss in $\\R^2$ landen.","w":"Die Matrix wird mit Vektoren aus $\\R^3$ multipliziert, braucht also 3 Spalten. Das Ergebnis liegt in $\\R^2$, also hat sie 2 Zeilen."},
{"id":"m2-3.3-4","sec":"3.3","q":"Welche Matrix hat $f(x,y,z)=(x+2z,\\,y-z)$ bezüglich der kanonischen Basen?","o":["$\\m{1&0&2\\\\0&1&-1}$","$\\m{1&0\\\\0&1\\\\2&-1}$","$\\m{1&2\\\\1&-1}$","$\\m{1&0&2\\\\0&-1&1}$"],"c":[0],"h":"In der ersten Zeile stehen die Koeffizienten von $x,y,z$ in $x+2z$.","w":"In den Spalten stehen die Bilder der Basisvektoren: $f(e_1)=(1,0)$, $f(e_2)=(0,1)$ und $f(e_3)=(2,-1)$."},
{"id":"m2-3.3-5","sec":"3.3","q":"Welche Matrix hat $\\id_{\\R^2}$ bezüglich der Basis $B=((1,1),(0,1))$ im Definitionsraum und der kanonischen Basis im Zielraum?","o":["$\\m{1&0\\\\1&1}$","$\\m{1&1\\\\0&1}$","$\\m{1&0\\\\0&1}$","$\\m{1&0\\\\-1&1}$"],"c":[0],"h":"In Spalte $j$ steht das Bild des $j$-ten Vektors von $B$ in kanonischen Koordinaten.","w":"In Spalte $j$ steht das Bild des $j$-ten Vektors von $B$ in kanonischen Koordinaten. Die Identität ändert nichts, also stehen dort einfach $(1,1)^T$ und $(0,1)^T$."},
{"id":"m2-3.4-1","sec":"3.4","q":"Was ist $\\m{1&2\\\\3&4}\\cdot\\m{0&1\\\\1&0}$?","o":["$\\m{2&1\\\\4&3}$","$\\m{3&4\\\\1&2}$","$\\m{0&2\\\\3&0}$","$\\m{1&2\\\\3&4}$"],"c":[0],"h":"Multiplizieren von rechts wirkt auf die Spalten.","w":"Multiplikation von rechts mit $\\m{0&1\\\\1&0}$ vertauscht die beiden Spalten. Aus $\\m{1&2\\\\3&4}$ wird $\\m{2&1\\\\4&3}$. Von links würden die Zeilen vertauscht."},
{"id":"m2-3.4-2","sec":"3.4","q":"Was ist $\\m{1&1\\\\0&1}^3$ über $\\R$?","o":["$\\m{1&3\\\\0&1}$","$\\m{1&1\\\\0&1}$","$\\m{3&3\\\\0&3}$","$\\m{1&0\\\\3&1}$"],"c":[0],"h":"Berechne zuerst das Quadrat.","w":"Es ist $\\m{1&a\\\\0&1}\\cdot\\m{1&b\\\\0&1}=\\m{1&a+b\\\\0&1}$. Die Einträge rechts oben addieren sich also. Dreimal 1 ergibt 3."},
{"id":"m2-3.4-3","sec":"3.4","q":"Was gilt für alle $A$, $B$, $C\\in K^{n\\times n}$?","o":["$(AB)^T=B^T\\;\\allowbreak A^T$","$A(B+C)=AB+AC$","$AB=BA$","$(A+B)^2=A^2+2AB+B^2$"],"c":[0,1],"multi":1,"h":"Prüfe jede Regel an zwei einfachen $2\\times2$-Matrizen.","w":"$(AB)^T=B^TA^T$ und das Distributivgesetz gelten immer. $AB=BA$ gilt nicht immer.\nDeshalb ist auch $(A+B)^2=A^2+AB+BA+B^2$, und $AB+BA$ darf man nur dann zu $2AB$ zusammenfassen, wenn $AB=BA$ ist."},
{"id":"m2-3.4-4","sec":"3.4","q":"Was ist die Zeile $(1,2,3)$ mal die Spalte $(1,1,1)^T$?","o":["6","$\\m{1&1&1\\\\2&2&2\\\\3&3&3}$","$(1,2,3)$","3"],"c":[0],"h":"Format: $(1\\times3)\\cdot(3\\times1)$ ergibt $1\\times1$.","w":"$(1\\times3)\\cdot(3\\times1)$ gibt eine $1\\times1$-Matrix, also eine Zahl: $1+2+3=6$. Spalte mal Zeile wäre dagegen eine $3\\times3$-Matrix."},
{"id":"m2-3.4-5","sec":"3.4","q":"Was ist die Spalte $(1,2)^T$ mal die Zeile $(3,4)$ über $\\R$?","o":["eine $2\\times 2$-Matrix vom Rang 1","eine Zahl","nicht definiert","eine $2\\times 2$-Matrix vom Rang 2"],"c":[0],"h":"Format: $(2\\times1)\\cdot(1\\times2)$ ergibt $2\\times2$.","w":"$(2\\times1)\\cdot(1\\times2)$ gibt eine $2\\times2$-Matrix, nämlich $\\m{3&4\\\\6&8}$. Zeile 2 ist das Doppelte von Zeile 1, also ist der Rang 1."},
{"id":"m2-3.4-6","sec":"3.4","q":"Sei $n\\ge2$ und $A\\in K^{n\\times n}$ mit $A\\cdot B=B\\cdot A$ für alle $B\\in K^{n\\times n}$. Was ist $A$?","o":["ein Vielfaches $\\lambda E$","eine beliebige Diagonalmatrix","eine obere Dreiecksmatrix","nur $E$"],"c":[0],"h":"Teste mit $B=E_{12}$ und $B=E_{21}$.","w":"Vergleicht man $A\\cdot E_{ij}$ mit $E_{ij}\\cdot A$ für alle Matrixeinheiten, folgt: Außerhalb der Diagonale ist alles 0, und alle Diagonaleinträge sind gleich. Also ist $A=\\lambda E$.\nEine beliebige Diagonalmatrix reicht nicht: $\\m{1&0\\\\0&2}$ vertauscht nicht mit $\\m{0&1\\\\0&0}$."},
{"id":"m2-3.5-1","sec":"3.5","q":"Welche Matrizen sind regulär (über $\\R$)?","o":["$\\m{1&2\\\\3&4}$","$\\m{1&2\\\\2&4}$","$\\m{0&1\\\\1&0}$","$\\m{0&0\\\\0&1}$"],"c":[0,2],"multi":1,"h":"Bei $2\\times2$ reicht die Prüfung $ad-bc\\ne0$.","w":"Eine $2\\times2$-Matrix ist genau dann regulär, wenn $ad-bc\\ne0$ ist. Die Werte sind der Reihe nach $4-6=-2$, $\\;4-4=0$, $\\;0-1=-1$ und $0-0=0$."},
{"id":"m2-3.5-2","sec":"3.5","q":"Was ist die Inverse von $\\m{1&1\\\\0&1}$?","o":["$\\m{1&-1\\\\0&1}$","$\\m{1&0\\\\-1&1}$","$\\m{-1&1\\\\0&-1}$","$\\m{1&1\\\\0&1}$"],"c":[0],"h":"$\\m{1&a\\\\0&1}\\cdot \\m{1&b\\\\0&1}=\\m{1&a+b\\\\0&1}$.","w":"Die Matrix schickt $(x,y)$ auf $(x+y,\\,y)$. Rückgängig macht man das, indem man $y$ von der ersten Komponente abzieht: $\\m{1&-1\\\\0&1}$."},
{"id":"m2-3.5-3","sec":"3.5","q":"Was ist die Inverse der reellen Diagonalmatrix $\\operatorname{diag}(2,\\,4,\\,5)$?","o":["$\\operatorname{diag}(1/2,\\,1/4,\\,1/5)$","$\\operatorname{diag}(-2,\\,-4,\\,-5)$","$\\operatorname{diag}(5,\\,4,\\,2)$","$\\operatorname{diag}(2,\\,4,\\,5)$"],"c":[0],"h":"Diagonalmatrizen multipliziert man Eintrag für Eintrag.","w":"Diagonalmatrizen multipliziert man Eintrag für Eintrag. Damit $E$ herauskommt, braucht man in jeder Stelle den Kehrwert."},
{"id":"m2-3.5-4","sec":"3.5","q":"Seien $A,B\\in\\GL_n(\\R)$. Welche Matrizen sind sicher regulär?","o":["$A\\cdot B$","$A^T$","$A+B$","$A^{-1}\\cdot B$"],"c":[0,1,3],"multi":1,"h":"Bezüglich welcher Verknüpfung ist $\\GL_n(\\R)$ eine Gruppe?","w":"$A\\cdot B$ hat die Inverse $B^{-1}A^{-1}$, $A^T$ hat die Inverse $(A^{-1})^T$, und $A^{-1}\\cdot B$ ist ein Produkt regulärer Matrizen.\nBei der Summe geht es schief: Für $B=-A$ ist $A+B=0$."},
{"id":"m2-3.5-5","sec":"3.5","q":"Was ist die Inverse von $\\m{0&1\\\\1&0}$?","o":["$\\m{0&1\\\\1&0}$","$\\m{1&0\\\\0&1}$","$\\m{0&-1\\\\-1&0}$","existiert nicht"],"c":[0],"h":"Quadriere die Matrix.","w":"Die Matrix vertauscht die beiden Koordinaten. Zweimal vertauschen ergibt wieder den Ausgangsvektor. Die Matrix ist also ihre eigene Inverse."},
{"id":"m2-3.5-6","sec":"3.5","q":"Ist $\\m{1&1\\\\1&0}$ über $\\Z_2$ regulär?","o":["Ja","Nein","Nur über $\\R$","Nur über $\\Q$"],"c":[0],"h":"Berechne $ad-bc$ in $\\Z_2$.","w":"Die Determinante ist $1\\cdot0-1\\cdot1=-1$, und in $\\Z_2$ ist $-1=1\\ne0$. Also ist die Matrix regulär. Die Inverse ist $\\m{0&1\\\\1&1}$."},
{"id":"m2-3.5-7","sec":"3.5","q":"Ist $\\m{1&1\\\\1&1}$ über $\\Z_2$ regulär?","o":["Nein","Ja","Nur über $\\Z_3$","Hängt von $n$ ab"],"c":[0],"h":"Sind die Spalten linear unabhängig?","w":"Beide Zeilen sind gleich, der Rang ist also 1 statt 2. Das gilt über jedem Körper."},
{"id":"m2-3.6-1","sec":"3.6","q":"Sei $f\\colon\\R^3\\to\\R^3$, $(x,y,z)\\mapsto(x,\\,y,\\,0)$. Was sind Rang und Defekt?","o":["Rang 2, Defekt 1","Rang 1, Defekt 2","Rang 3, Defekt 0","Rang 2, Defekt 2"],"c":[0],"h":"Bild und Kern kann man direkt ablesen.","w":"Das Bild ist die Ebene $z=0$ mit Dimension 2, der Kern ist die $z$-Achse mit Dimension 1. Probe mit dem Rangsatz: $2+1=3$."},
{"id":"m2-3.6-2","sec":"3.6","q":"Was ist der Kern von $\\m{1&1\\\\1&1}$ als Abbildung $\\R^2\\to\\R^2$?","o":["$[(1,-1)]$","$[(1,1)]$","$\\{0\\}$","$\\R^2$"],"c":[0],"h":"Löse $x+y=0$.","w":"Die Matrix schickt $(x,y)$ auf $(x+y,\\,x+y)$. Das ist genau dann 0, wenn $y=-x$ ist. Der Kern ist also $[(1,-1)]$."},
{"id":"m2-3.6-3","sec":"3.6","q":"Sei $f\\colon\\R^4\\to\\R^2$ linear und surjektiv. Was ist $\\dim\\ker f$?","o":["2","0","4","6"],"c":[0],"h":"Welchen Rang hat eine surjektive Abbildung nach $\\R^2$?","w":"Surjektiv heißt, dass der Rang $\\dim\\R^2=2$ ist. Nach dem Rangsatz ist $\\dim\\ker f=4-2=2$."},
{"id":"m2-3.6-4","sec":"3.6","q":"Welche Kombinationen sind für eine lineare Abbildung $f\\colon\\R^5\\to\\R^5$ möglich?","o":["Rang 2, Defekt 3","Rang 5, Defekt 0","Rang 3, Defekt 3","Rang 0, Defekt 5"],"c":[0,1,3],"multi":1,"h":"Was müssen Rang und Defekt zusammen ergeben?","w":"Nach dem Rangsatz müssen Rang und Defekt zusammen 5 ergeben. Das passt bei $2+3$, $5+0$ und $0+5$, aber nicht bei $3+3$."},
{"id":"m2-3.6-5","sec":"3.6","q":"Was ist das Bild von $\\m{1&2\\\\2&4}$ als Abbildung $\\R^2\\to\\R^2$?","o":["$[(1,2)]$","$[(2,1)]$","$\\R^2$","$\\{0\\}$"],"c":[0],"h":"Das Bild ist der Spaltenraum.","w":"Das Bild wird von den Spalten erzeugt. $(2,4)$ ist das Doppelte von $(1,2)$, also ist das Bild die Gerade $[(1,2)]$."},
{"id":"m2-3.6-6","sec":"3.6","q":"Sei $f\\colon V\\to W$ linear mit $\\dim V=4$ und $\\dim W=6$. Kann $f$ surjektiv sein?","o":["Nein, der Rang ist höchstens 4","Ja, immer","Ja, wenn $f$ injektiv ist","Nur wenn $f=0$"],"c":[0],"h":"Wie groß kann das Bild höchstens sein?","w":"Nach dem Rangsatz ist der Rang höchstens $\\dim V=4$. Für surjektiv bräuchte man Rang 6. Eine lineare Abbildung in einen größeren Raum ist nie surjektiv."},
{"id":"m2-3.6-7","sec":"3.6","q":"Sei $f\\colon\\R^3\\to\\R^3$ linear und nilpotent, also $f^k=0$ für ein $k$. Was gilt sicher?","o":["$f$ ist nicht injektiv","$f^3=0$","$f=0$","$\\Rang f\\le 2$"],"c":[0,1,3],"multi":1,"h":"Solange $\\Bild f^j\\ne\\{0\\}$ ist, ist $\\Bild f^{j+1}$ echt kleiner.","w":"Wäre $f$ injektiv, dann auch jede Potenz, aber eine Potenz ist 0. Also ist $f$ nicht injektiv und der Rang höchstens 2.\nDer Rang sinkt mit jeder Potenz, bis er 0 ist: Wäre $\\Bild f^{j+1}=\\Bild f^j\\ne\\{0\\}$, dann würde $f$ diesen Raum auf sich selbst abbilden, und keine Potenz könnte 0 werden. Aus höchstens 2, dann höchstens 1, dann 0 folgt $f^3=0$.\n$f=0$ muss nicht sein, zum Beispiel wenn $f$ die Vektoren $e_3\\mapsto e_2\\mapsto e_1\\mapsto0$ schickt."},
{"id":"m2-3.6-8","sec":"3.6","q":"Sei $P\\in L(V,V)$ mit $P\\circ P=P$ und $v\\in\\Bild P$. Was ist $P(v)$?","o":["$v$","0","$-v$","$2v$"],"c":[0],"h":"Schreibe $v=P(w)$.","w":"$v$ liegt im Bild, also ist $v=P(w)$ für ein $w$. Dann ist $P(v)=P(P(w))=P(w)=v$. Eine Projektion lässt ihr Bild fest."},
{"id":"m2-3.6-9","sec":"3.6","q":"Seien $f,g\\in L(\\R^3,\\R^3)$ mit $\\Rang f=2$ und $g$ bijektiv. Was ist $\\Rang(g\\circ f)$?","o":["2","3","1","nicht bestimmbar"],"c":[0],"h":"Was macht eine Bijektion mit der Dimension von $\\Bild f$?","w":"Das Bild von $g\\circ f$ ist $g$ angewendet auf das Bild von $f$. Eine Bijektion ändert die Dimension eines Unterraums nicht, also bleibt der Rang 2."}
);
