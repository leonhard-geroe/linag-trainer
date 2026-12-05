// Begriffslexikon = Lernkarten. Je Eintrag: [Begriff, Definition, Anschaulich/Worauf achten, Beispiel]
window.GLOSSARY = {
"1.1": [
 ["Aussage","Ein sprachliches Gebilde, das entweder wahr oder falsch ist (nicht beides).","„x > 3“ allein ist keine Aussage, weil x offen ist – das ist eine Aussageform. Erst mit Quantor („für alle x“, „es gibt ein x“) oder konkretem x wird es eine Aussage.","„2 ist gerade“ ist eine (wahre) Aussage; „7 ist durch 2 teilbar“ eine (falsche)."],
 ["Implikation A ⇒ B","„Wenn A, dann B“. Sie ist nur dann falsch, wenn A wahr und B falsch ist.","Eine Implikation macht nur eine Aussage über den Fall, dass A gilt. Ist A falsch, ist A ⇒ B automatisch wahr.","„Wenn 1 = 2, dann ist der Mond aus Käse“ ist wahr (Voraussetzung falsch)."],
 ["Kontraposition","Die Aussage ¬B ⇒ ¬A. Sie ist gleichwertig zu A ⇒ B.","Statt „aus A folgt B“ zeigt man „wenn B nicht gilt, kann A nicht gelten“. Nicht verwechseln mit der Umkehrung B ⇒ A, die etwas anderes aussagt!","„f injektiv ⇒ ker f = {o}“ ist gleichwertig zu „ker f ≠ {o} ⇒ f nicht injektiv“."],
 ["Allquantor ∀ / Existenzquantor ∃","∀x: P(x) heißt: P gilt für jedes x. ∃x: P(x) heißt: P gilt für mindestens ein x.","Verneinen: ∀ wird zu ∃ und umgekehrt, die Bedingung wird verneint. Reihenfolge verschiedener Quantoren ist wichtig!","¬(∀x: x > 0) ist ∃x: x ≤ 0."],
 ["Tautologie","Eine zusammengesetzte Aussage, die für jede Belegung der Teilaussagen wahr ist.","Prüfen mit Wahrheitstafel: in jeder Zeile „wahr“.","A ∨ ¬A, (A ∧ B) ⇒ A."]
],
"1.2": [
 ["Teilmenge","A ⊆ B, wenn jedes Element von A auch in B liegt.","Zwei Mengen sind gleich, wenn jede Teilmenge der anderen ist. Die leere Menge ist Teilmenge jeder Menge.","{1} ⊆ {1,2}, ∅ ⊆ {1,2}, aber {1} ∉ {1,2}."],
 ["Potenzmenge","2^M ist die Menge aller Teilmengen von M.","Die Elemente der Potenzmenge sind selbst Mengen. Bei n Elementen gibt es 2^n Teilmengen (jedes Element: drin oder nicht).","Für M = {1,2}: 2^M = {∅, {1}, {2}, {1,2}}."],
 ["Differenz / Komplement einer Menge","A \\ B = alle Elemente von A, die nicht in B liegen. Ist A die Grundmenge, heißt A \\ B auch Komplement von B.","Nicht verwechseln mit dem Komplement eines Unterraums (Abschnitt 2.8) – das ist etwas ganz anderes!","{1,2,3} \\ {2,5} = {1,3}."],
 ["Disjunkt","A und B sind disjunkt, wenn A ∩ B = ∅.","Sie haben kein gemeinsames Element.","{1,2} und {3} sind disjunkt; {1,2} und {2,3} nicht."]
],
"1.3": [
 ["Geordnetes Paar","(a,b) – zwei Elemente mit fester Reihenfolge.","(a,b) = (c,d) genau dann, wenn a = c und b = d. Also (1,2) ≠ (2,1), obwohl {1,2} = {2,1}.","Punkte im ℝ² sind geordnete Paare."],
 ["Produktmenge A × B","Menge aller Paare (a,b) mit a ∈ A und b ∈ B.","Stell dir ein Gitter vor: Zeilen = A, Spalten = B. Ist eine der Mengen leer, ist das Produkt leer.","{1,2} × {x} = {(1,x), (2,x)}."],
 ["Relation","Eine Teilmenge R ⊆ A × B. Man schreibt a R b, wenn (a,b) ∈ R.","Eine Relation sagt, welche Paare „in Beziehung stehen“. Jede Teilmenge ist erlaubt, auch ∅.","≤ auf ℕ ist die Relation {(m,n) : m ≤ n}."]
],
"1.4": [
 ["Abbildung","f : A → B ordnet jedem a ∈ A genau ein f(a) ∈ B zu.","Jedes Element links hat genau einen Pfeil. Rechts dürfen Elemente keinen oder mehrere Pfeile bekommen.","f : ℝ → ℝ, x ↦ x²."],
 ["Injektiv","Aus f(x) = f(y) folgt x = y. Verschiedene Elemente haben verschiedene Bilder.","Rechts kommt bei jedem Element höchstens ein Pfeil an. Nachweis: f(x) = f(y) annehmen und x = y folgern.","x ↦ 2x auf ℤ ist injektiv; x ↦ x² auf ℝ nicht (1 und −1 ↦ 1)."],
 ["Surjektiv","Jedes b ∈ B ist ein Bild: es gibt a mit f(a) = b.","Rechts kommt bei jedem Element mindestens ein Pfeil an. Hängt von der Zielmenge B ab!","x ↦ x³ auf ℝ ist surjektiv; x ↦ x² : ℝ → ℝ nicht (−1 kein Bild)."],
 ["Bijektiv","Injektiv und surjektiv. Dann gibt es die Umkehrabbildung f^{-1}.","Jedes Element rechts bekommt genau einen Pfeil – eine perfekte Paarung.","x ↦ x + 1 auf ℤ."],
 ["Bild f(M)","f(M) = {f(m) : m ∈ M} – alle Werte, die f auf M annimmt.","Eine Teilmenge von B.","f(x) = x², f({−1,1,2}) = {1,4}."],
 ["Urbild f^{-1}(N)","f^{-1}(N) = {a ∈ A : f(a) ∈ N} – alle Elemente, die nach N abgebildet werden.","Existiert für jede Abbildung, auch nicht-bijektive! Das Zeichen f^{-1} heißt hier nicht Umkehrabbildung.","f(x) = x², f^{-1}({4}) = {−2, 2}, f^{-1}({−1}) = ∅."]
],
"1.5": [
 ["Verkettung g∘f","Die Abbildung x ↦ g(f(x)): erst f, dann g.","Wird von rechts nach links gelesen. Im Allgemeinen ist g∘f ≠ f∘g.","f(x) = x + 1, g(x) = 2x: (g∘f)(x) = 2x + 2, (f∘g)(x) = 2x + 1."],
 ["Identität id_A","Die Abbildung A → A, x ↦ x.","Das neutrale Element der Verkettung: f∘id = f, id∘f = f.","—"],
 ["Umkehrabbildung","Die Abbildung f^{-1} : B → A mit f^{-1}∘f = id_A und f∘f^{-1} = id_B.","Gibt es genau dann, wenn f bijektiv ist. Sie „macht f rückgängig“.","f(x) = 2x + 1 auf ℝ, f^{-1}(y) = (y − 1)/2."],
 ["Linksinverse / Rechtsinverse","g heißt Linksinverse von f, wenn g∘f = id; Rechtsinverse, wenn f∘g = id.","Linksinverse ⇔ f injektiv, Rechtsinverse ⇔ f surjektiv. Sie sind meist nicht eindeutig.","n ↦ n + 1 auf ℕ hat die Linksinverse n ↦ max(n − 1, 0)."]
],
"1.6": [
 ["Familie","Eine durch eine Indexmenge I „nummerierte“ Sammlung (A_i)_{i ∈ I}, formal eine Abbildung i ↦ A_i.","Anders als bei einer Menge dürfen Einträge mehrfach vorkommen und haben eine Nummer.","(A_n)_{n ∈ ℕ} mit A_n = {n, n+1, …}."],
 ["Vereinigung / Durchschnitt einer Familie","⋃A_i = alle x, die in mindestens einem A_i liegen; ⋂A_i = alle x, die in jedem A_i liegen.","Bei unendlich vielen Mengen kann der Durchschnitt leer sein, obwohl jeder endliche Durchschnitt nicht leer ist.","⋂_{n} {n, n+1, …} = ∅."]
],
"1.7": [
 ["Reflexiv","x ~ x für alle x.","Jedes Element steht mit sich selbst in Relation.","= und ≤ sind reflexiv, < nicht."],
 ["Symmetrisch","Aus x ~ y folgt y ~ x.","Die Relation hat keine Richtung.","„hat dieselbe Farbe wie“."],
 ["Transitiv","Aus x ~ y und y ~ z folgt x ~ z.","Man kann „Ketten“ abkürzen. Bei Gegenbeispielen fast immer die Eigenschaft, die scheitert.","≤ ist transitiv; „unterscheidet sich um höchstens 1“ nicht (1~2, 2~3, aber nicht 1~3)."],
 ["Äquivalenzrelation","Eine Relation, die reflexiv, symmetrisch und transitiv ist.","Sie fasst „gleichwertige“ Elemente zusammen und zerlegt die Menge in Klassen.","x ~ y :⇔ x − y gerade (auf ℤ): Klassen = gerade und ungerade Zahlen."],
 ["Äquivalenzklasse","[x] = {y : y ~ x}, alle zu x äquivalenten Elemente.","Zwei Klassen sind entweder gleich oder disjunkt. Jedes Element der Klasse ist ein „Vertreter“.","Bei „gleicher Rest mod 3“: [1] = {…, −2, 1, 4, 7, …}."],
 ["Partition","Eine Zerlegung von M in nichtleere, paarweise disjunkte Teilmengen, deren Vereinigung M ist.","Wie ein Puzzle: jedes Element liegt in genau einem Teil. Entspricht genau einer Äquivalenzrelation.","{{1,2},{3}} ist eine Partition von {1,2,3}."]
],
"1.8": [
 ["Antisymmetrisch","Aus x ≤ y und y ≤ x folgt x = y.","Zwei verschiedene Elemente stehen nie „in beide Richtungen“ in Relation. Nicht dasselbe wie „nicht symmetrisch“!","⊆ ist antisymmetrisch; „teilt“ auf ℤ nicht (2 | −2 und −2 | 2)."],
 ["Halbordnung","Reflexiv, antisymmetrisch und transitiv.","Nicht alle Elemente müssen vergleichbar sein.","(2^M, ⊆), (ℕ, teilt)."],
 ["Totalordnung","Halbordnung, in der je zwei Elemente vergleichbar sind (x ≤ y oder y ≤ x).","Alles liegt „auf einer Linie“.","(ℝ, ≤)."],
 ["Kette","Teilmenge einer Halbordnung, in der je zwei Elemente vergleichbar sind.","Eine total geordnete Teilmenge.","{∅, {1}, {1,2}} in (2^M, ⊆) mit M = {1,2}."],
 ["Obere Schranke","s mit x ≤ s für alle x der Teilmenge T. s muss nicht in T liegen.","—","{1,2} ist obere Schranke von {{1}, {2}} in (2^M, ⊆) mit M = {1,2}."],
 ["Maximales Element","m, über dem nichts liegt: aus m ≤ x folgt x = m.","Es kann mehrere geben, und m muss nicht mit allen vergleichbar sein.","In {{1}, {2}} (mit ⊆) sind beide maximal."],
 ["Größtes Element","g mit x ≤ g für alle x.","Ist eindeutig und auch maximal. Umgekehrt nicht!","In (2^M, ⊆) ist M das größte Element."],
 ["Lemma von Zorn","Ist in einer nichtleeren Halbordnung jede Kette nach oben beschränkt, gibt es ein maximales Element.","Werkzeug für unendliche Fälle, z. B. Existenz einer Basis in jedem Vektorraum.","—"]
],
"1.9": [
 ["Gruppe","Menge G mit Verknüpfung ·, die assoziativ ist, ein neutrales Element e hat und in der jedes a ein Inverses a^{-1} hat (a·a^{-1} = e).","Man kann immer „rückgängig machen“: Gleichungen a·x = b haben genau eine Lösung x = a^{-1}b.","(ℤ, +), (ℚ \\ {0}, ·), S_n."],
 ["Abelsche Gruppe","Gruppe, in der a·b = b·a für alle a, b gilt.","Kommutativ. Nicht jede Gruppe ist abelsch!","(ℤ, +) ist abelsch, S_3 nicht."],
 ["Neutrales Element","e mit e·a = a·e = a für alle a.","Ist eindeutig.","0 bei +, 1 bei ·, id bei Verkettung."],
 ["Inverses Element","Zu a das Element a^{-1} mit a·a^{-1} = a^{-1}·a = e.","Ist eindeutig; (ab)^{-1} = b^{-1}a^{-1} (Reihenfolge dreht sich!).","In (ℤ,+): Inverses von 3 ist −3."],
 ["Untergruppe","Nichtleere Teilmenge U ⊆ G, die mit der gleichen Verknüpfung selbst eine Gruppe ist. Test: a, b ∈ U ⇒ a·b^{-1} ∈ U.","Muss e enthalten und abgeschlossen sein.","2ℤ ⊆ ℤ; {id, (1 2)} ⊆ S_3."],
 ["Ordnung eines Elements","Kleinstes n ≥ 1 mit a^n = e (bei + : n·a = 0). Gibt es keins: unendlich.","Teilt in endlichen Gruppen die Gruppenordnung.","In ℤ_6 hat 2 die Ordnung 3 (2+2+2 = 0)."]
],
"1.10": [
 ["Ring","Menge mit + und ·: (R,+) abelsche Gruppe, · assoziativ, Distributivgesetze.","Man kann addieren, subtrahieren, multiplizieren – aber nicht unbedingt dividieren.","ℤ, ℤ_n, K^{n×n}, K[x]."],
 ["Körper","Kommutativer Ring mit 1 ≠ 0, in dem jedes Element ≠ 0 ein multiplikatives Inverses hat.","Man kann durch alles außer 0 teilen. Das ist der „Zahlbereich“ für Vektorräume.","ℚ, ℝ, ℂ, ℤ_p (p prim)."],
 ["Nullteiler","Elemente a ≠ 0, b ≠ 0 mit a·b = 0.","Gibt es in Körpern nie. Typisch für ℤ_n mit n nicht prim und für Matrizen.","In ℤ_6: 2·3 = 0."],
 ["ℤ_n","Die Reste {0, 1, …, n−1} mit Addition und Multiplikation modulo n.","Ein Ring; genau dann ein Körper, wenn n eine Primzahl ist.","In ℤ_5: 3·2 = 6 = 1, also 3^{-1} = 2."]
],
"1.11": [
 ["Homomorphismus","Abbildung zwischen Gruppen (Ringen), die die Verknüpfung respektiert: φ(a·b) = φ(a)·φ(b).","„Strukturerhaltend“: Erst verknüpfen und dann abbilden ist dasselbe wie erst abbilden und dann verknüpfen.","exp : (ℝ,+) → (ℝ_{>0},·), da e^{a+b} = e^a e^b."],
 ["Kern eines Homomorphismus","ker φ = {a : φ(a) = e} (bei Ringen: φ(a) = 0).","Misst, wie viel „verloren geht“. φ injektiv ⇔ Kern nur e.","sgn : S_n → {±1} hat den Kern A_n."],
 ["Isomorphismus","Bijektiver Homomorphismus. Dann sind die Strukturen „gleich gebaut“.","Die Umkehrabbildung ist automatisch wieder ein Homomorphismus.","(ℤ_2, +) ≅ ({±1}, ·)."],
 ["Endo- / Automorphismus","Endomorphismus: Homomorphismus G → G. Automorphismus: bijektiver Endomorphismus.","—","x ↦ −x ist ein Automorphismus von (ℤ, +)."]
],
"1.12": [
 ["Charakteristik","Kleinstes n ≥ 1 mit 1 + 1 + … + 1 (n-mal) = 0. Gibt es keins, ist die Charakteristik 0.","Bei Körpern ist sie 0 oder eine Primzahl. „In char 2 ist 1 + 1 = 0“, also a = −a.","char ℚ = 0, char ℤ_5 = 5."]
],
"1.13": [
 ["Permutation","Eine bijektive Abbildung {1,…,n} → {1,…,n}.","Eine Umordnung von n Objekten. Alle zusammen bilden die Gruppe S_n mit n! Elementen.","σ = (1 ↦ 2, 2 ↦ 3, 3 ↦ 1)."],
 ["Zyklus","(a_1 a_2 … a_k): a_1 ↦ a_2 ↦ … ↦ a_k ↦ a_1, alle anderen Zahlen bleiben fest. k heißt Länge.","Die Elemente werden „im Kreis“ weitergeschoben. Ein k-Zyklus hat Ordnung k und Signum (−1)^{k−1}.","(1 3 2) schickt 1 ↦ 3, 3 ↦ 2, 2 ↦ 1."],
 ["Transposition","Ein Zyklus der Länge 2: (a b) vertauscht a und b.","Jede Permutation ist ein Produkt von Transpositionen. Signum −1.","(1 2) ∈ S_3."],
 ["Fehlstand","Ein Paar i < j mit σ(i) > σ(j).","Zählt, wie „durcheinander“ σ ist.","σ = (2,1,3) in Bildschreibweise hat 1 Fehlstand."],
 ["Signum","sgn σ = (−1)^{Anzahl der Fehlstände} = (−1)^{Anzahl Transpositionen in einer Zerlegung}.","+1: gerade Permutation, −1: ungerade. sgn(στ) = sgn σ · sgn τ.","sgn((1 2 3)) = +1, sgn((1 2)) = −1."]
],
"2.2": [
 ["Vektorraum","Eine Menge V mit Addition (abelsche Gruppe) und Multiplikation mit Skalaren aus einem Körper K, für die die üblichen Rechenregeln gelten (Distributivgesetze, (λμ)v = λ(μv), 1·v = v).","Alles, womit man „linear kombinieren“ kann. Der Körper gehört dazu: ℂ über ℝ ist etwas anderes als ℂ über ℂ.","K^n, Matrizen, Polynome, Funktionen ℝ → ℝ."],
 ["Nullvektor o","Das neutrale Element der Addition in V.","Liegt in jedem Vektorraum und jedem Unterraum. 0·v = o.","In K^n: (0,…,0)."],
 ["Skalar","Ein Element des Körpers K, mit dem man Vektoren multipliziert.","—","In ℝ^3 über ℝ sind Skalare reelle Zahlen."]
],
"2.3": [
 ["Unterraum","Teilmenge U ⊆ V, die selbst ein Vektorraum ist. Test: o ∈ U, u + w ∈ U und λu ∈ U für alle u, w ∈ U, λ ∈ K.","Geht durch den Ursprung und ist „gerade/flach“: Geraden und Ebenen durch o im ℝ³.","{(x,y) : y = 2x} ⊆ ℝ²; nicht: {(x,y) : y = 2x + 1}."],
 ["Linearkombination","Ein Ausdruck λ_1v_1 + … + λ_nv_n mit endlich vielen Vektoren und Skalaren.","Immer nur endlich viele Summanden, auch wenn die Menge unendlich ist.","(3,5) = 3·(1,0) + 5·(0,1)."],
 ["Lineare Hülle [M]","Menge aller Linearkombinationen von Vektoren aus M; der kleinste Unterraum, der M enthält.","„Alles, was man aus M bauen kann.“ [∅] = {o}.","[{(1,0)}] = x-Achse im ℝ²."]
],
"2.4": [
 ["Linear unabhängig","v_1, …, v_n sind l.u., wenn λ_1v_1 + … + λ_nv_n = o nur mit λ_1 = … = λ_n = 0 geht.","Keiner der Vektoren lässt sich aus den anderen bauen – keiner ist überflüssig. Eine unendliche Menge ist l.u., wenn jede endliche Teilmenge l.u. ist.","(1,0), (0,1) im ℝ²."],
 ["Linear abhängig","Es gibt eine Linearkombination = o, bei der nicht alle Koeffizienten 0 sind.","Mindestens ein Vektor ist Linearkombination der anderen. Jede Menge mit o ist l.a.","(1,2), (2,4) sind l.a., da 2·(1,2) − (2,4) = o."]
],
"2.5": [
 ["Erzeugendensystem","Eine Menge S ⊆ V mit [S] = V.","Jeder Vektor lässt sich aus S bauen. Darf überflüssige Vektoren enthalten.","{(1,0), (0,1), (1,1)} erzeugt ℝ²."],
 ["Basis","Ein linear unabhängiges Erzeugendensystem.","Genug Vektoren, um alles zu bauen, und keiner zu viel. Jeder Vektor hat eindeutige Koordinaten.","{(1,0), (0,1)} oder {(1,1), (1,−1)} im ℝ²."],
 ["Koordinaten","Die eindeutigen Koeffizienten λ_i mit v = Σ λ_ib_i bzgl. einer Basis B.","Hängen von der gewählten Basis (und ihrer Reihenfolge) ab.","v = (3,1) bzgl. B = ((1,1),(1,−1)): Koordinaten (2, 1)."],
 ["Standardbasis","e_1 = (1,0,…,0), …, e_n = (0,…,0,1) im K^n.","—","—"]
],
"2.6": [
 ["Dimension","Anzahl der Elemente einer Basis (alle Basen sind gleich groß).","Die „Anzahl der Freiheitsgrade“. dim{o} = 0.","dim ℝ³ = 3, dim K^{m×n} = mn, dim ℂ über ℝ = 2."],
 ["Endlich- / unendlichdimensional","V ist endlichdimensional, wenn es eine endliche Basis hat.","Unendlichdimensional heißt nicht „unendlich viele Vektoren“: ℝ ist unendlich, aber eindimensional.","K[x] ist unendlichdimensional (Basis 1, x, x², …)."]
],
"2.7": [
 ["Rang einer Matrix","rg A = maximale Zahl linear unabhängiger Zeilen = maximale Zahl l.u. Spalten.","Ablesen: auf Zeilenstufenform bringen, Stufen (Nicht-Null-Zeilen) zählen.","rg [[1,2;2,4]] = 1."],
 ["Zeilenstufenform","Matrix, in der jede Zeile mit mehr Nullen beginnt als die darüber; Nullzeilen stehen unten.","Erreicht man mit elementaren Zeilenumformungen (Gauß).","[[1,2,3;0,1,4;0,0,0]]."],
 ["Elementare Zeilenumformung","Zwei Zeilen vertauschen; Zeile mit λ ≠ 0 multiplizieren; Vielfaches einer Zeile zu einer anderen addieren.","Ändern den Zeilenraum und den Rang nicht.","—"],
 ["Zeilen- / Spaltenraum","Die lineare Hülle der Zeilen bzw. Spalten einer Matrix.","Beide haben die Dimension rg A.","—"]
],
"2.8": [
 ["Summe von Unterräumen","U + W = {u + w : u ∈ U, w ∈ W}, der kleinste Unterraum, der U und W enthält.","Nicht die Vereinigung! U ∪ W ist meist kein Unterraum, U + W schon.","x-Achse + y-Achse = ℝ²."],
 ["Direkte Summe U ⊕ W","Eine Summe U + W mit U ∩ W = {o}.","Dann lässt sich jeder Vektor eindeutig als u + w schreiben. dim(U ⊕ W) = dim U + dim W.","ℝ² = x-Achse ⊕ y-Achse."],
 ["Komplement (eines Unterraums)","Ein Unterraum W mit U ⊕ W = V, also U + W = V und U ∩ W = {o}.","W „ergänzt“ U zu ganz V, ohne Überschneidung. Es gibt meist viele Komplemente. Nicht verwechseln mit der Mengendifferenz V \\ U (die ist kein Unterraum).","Im ℝ² ist jede Gerade durch o außer der x-Achse selbst ein Komplement der x-Achse."],
 ["Dimensionsformel","dim(U + W) = dim U + dim W − dim(U ∩ W).","Wie beim Zählen von Mengen: den Durchschnitt nicht doppelt zählen.","Zwei verschiedene Ebenen im ℝ³: 3 = 2 + 2 − 1."]
],
"3.2": [
 ["Lineare Abbildung","f : V → W mit f(u + v) = f(u) + f(v) und f(λv) = λf(v).","Verträgt sich mit Linearkombinationen. Bildet o auf o ab, Geraden auf Geraden oder Punkte.","Drehungen und Spiegelungen im ℝ² (am Ursprung), Ableiten von Polynomen."],
 ["Hom(V, W)","Menge aller linearen Abbildungen V → W; selbst ein Vektorraum.","dim Hom(V,W) = dim V · dim W (endlichdim.).","—"],
 ["Endomorphismus / Isomorphismus","Endomorphismus: lineare Abbildung V → V. Isomorphismus: bijektive lineare Abbildung.","Isomorphe Räume (V ≅ W) sind „gleich gebaut“; endlichdim.: V ≅ W ⇔ dim V = dim W.","K^n ≅ jeder n-dim. K-Vektorraum."],
 ["Lineare Fortsetzung","Zu Bildern auf einer Basis gibt es genau eine lineare Abbildung, die diese Werte annimmt.","Eine lineare Abbildung ist durch die Bilder einer Basis festgelegt.","f(e_1) = (1,1), f(e_2) = (0,2) legt f : ℝ² → ℝ² fest."]
],
"3.3": [
 ["Darstellungsmatrix","Matrix von f bzgl. Basen B von V und C von W: in Spalte j stehen die C-Koordinaten von f(b_j).","So „rechnet“ man f mit Zahlen: Koordinaten von v mal Matrix = Koordinaten von f(v).","Drehung um 90° im ℝ² (Standardbasis): [[0,−1;1,0]]."]
],
"3.4": [
 ["Matrixprodukt","(AB)_{ik} = Σ_j a_{ij}b_{jk}: Zeile i von A mal Spalte k von B.","Nur definiert, wenn Spaltenzahl von A = Zeilenzahl von B. Entspricht der Verkettung der Abbildungen. Nicht kommutativ.","[[1,1;0,1]]·[[1,0;1,1]] = [[2,1;1,1]]."],
 ["Transponierte Matrix","A^T: Zeilen und Spalten vertauscht, (A^T)_{ij} = a_{ji}.","(AB)^T = B^T A^T.","[[1,2;3,4]]^T = [[1,3;2,4]]."],
 ["Einheitsmatrix E","Quadratische Matrix mit Einsen auf der Diagonale, sonst 0.","Neutrales Element der Multiplikation: AE = EA = A.","—"],
 ["Nilpotente Matrix","A mit A^k = 0 für ein k.","Zeigt, dass es bei Matrizen Nullteiler gibt.","[[0,1;0,0]]² = 0."]
],
"3.5": [
 ["Reguläre (invertierbare) Matrix","Quadratische Matrix A, zu der es A^{-1} mit AA^{-1} = A^{-1}A = E gibt.","Gleichwertig: rg A = n, Spalten l.u., det A ≠ 0, Ax = o hat nur die Lösung o.","[[1,1;0,1]] mit Inverser [[1,−1;0,1]]."],
 ["Singuläre Matrix","Quadratische Matrix, die nicht regulär ist.","rg A < n, det A = 0, es gibt x ≠ o mit Ax = o.","[[1,2;2,4]]."],
 ["GL_n(K)","Die Gruppe aller regulären n×n-Matrizen über K mit der Matrixmultiplikation.","Für n ≥ 2 nicht abelsch. Abgeschlossen unter ·, aber nicht unter +.","—"]
],
"3.6": [
 ["Kern","ker f = {v ∈ V : f(v) = o}.","Alles, was von f „vernichtet“ wird. Ein Unterraum von V. f injektiv ⇔ ker f = {o}.","f(x,y) = x + y: ker f = {(t, −t)}."],
 ["Bild","im f = f(V) = {f(v) : v ∈ V}.","Alles, was herauskommen kann. Ein Unterraum von W; bei Matrizen = Spaltenraum.","f(x,y) = (x, 0): im f = x-Achse."],
 ["Rang einer linearen Abbildung","rg f = dim im f.","Bei einer Matrix: Rang der Darstellungsmatrix.","—"],
 ["Defekt","def f = dim ker f.","Wie viele Dimensionen „verloren gehen“.","—"],
 ["Rangsatz","dim V = rg f + def f.","Jede Dimension von V landet entweder im Bild oder im Kern.","f : ℝ³ → ℝ², rg 2 ⇒ Kern ist eine Gerade."]
],
"4.2": [
 ["Linearform","Eine lineare Abbildung V → K (Werte im Körper).","Ordnet jedem Vektor eine Zahl zu, linear.","(x,y,z) ↦ 2x − z."],
 ["Dualraum V*","Der Vektorraum aller Linearformen auf V.","dim V* = dim V für endlichdim. V.","—"]
],
"4.3": [
 ["Duale Basis","Zur Basis (b_1, …, b_n) die Linearformen b_1*, …, b_n* mit b_i*(b_j) = 1 für i = j, sonst 0.","b_i* liest die i-te Koordinate bzgl. B ab – hängt also von der ganzen Basis ab.","Zur Standardbasis: e_i*(x) = x_i."]
],
"4.4": [
 ["Basiswechselmatrix (Transformationsmatrix)","Matrix, deren Spalten die Koordinaten der neuen Basisvektoren bzgl. der alten Basis sind.","Rechnet Koordinaten zwischen zwei Basen um. Immer regulär.","—"]
],
"4.6": [
 ["Äquivalente Matrizen","A und B (gleiches Format) mit B = SAT, S und T regulär.","Gleiche Abbildung bei anderer Basiswahl in Start- und Zielraum. Äquivalent ⇔ gleicher Rang.","—"],
 ["Ähnliche Matrizen","Quadratische A, B mit B = T^{-1}AT.","Gleicher Endomorphismus bzgl. anderer Basis (dieselbe Basis in Start und Ziel). Viel strenger als äquivalent.","[[0,1;0,0]] und [[1,0;0,0]] sind äquivalent, aber nicht ähnlich."]
],
"4.7": [
 ["Lineares Gleichungssystem","Ax = b mit A ∈ K^{m×n}, gesucht x ∈ K^n. Homogen, wenn b = o.","Lösbar ⇔ rg A = rg(A|b). Lösungen = eine spezielle Lösung + ker A.","—"],
 ["Erweiterte Koeffizientenmatrix","(A|b): A mit b als zusätzlicher Spalte.","—","—"]
],
"4.8": [
 ["Annullator","U° = alle Linearformen, die auf ganz U null sind.","Ein Unterraum von V*; dim U° = dim V − dim U.","U = x-Achse im ℝ²: U° = [e_2*]."]
],
"4.9": [
 ["Transponierte (duale) Abbildung","Zu f : V → W die Abbildung f^T : W* → V*, φ ↦ φ∘f.","Geht in die Gegenrichtung. Ihre Matrix (bzgl. dualer Basen) ist die transponierte Matrix.","—"]
],
"5.3": [
 ["Nebenklasse","v + U = {v + u : u ∈ U} für einen Unterraum U.","Eine „parallel verschobene“ Kopie von U. v + U = w + U ⇔ v − w ∈ U.","U = x-Achse: (0,3) + U ist die Gerade y = 3."],
 ["Faktorraum V/U","Menge aller Nebenklassen v + U, mit (v+U) + (w+U) = (v+w) + U und λ(v+U) = λv + U.","Man „identifiziert“ Vektoren, die sich nur um etwas aus U unterscheiden. dim V/U = dim V − dim U.","ℝ²/x-Achse ≅ ℝ (nur die y-Koordinate zählt)."]
],
"7.3": [
 ["Determinantenform","Eine Abbildung, die n Vektoren eine Zahl zuordnet, linear in jedem Argument und 0, wenn zwei Argumente gleich sind.","Misst das orientierte Volumen. Bis auf einen Faktor eindeutig.","—"],
 ["Determinante","det A: die Determinantenform auf den Spalten mit det E = 1.","det A ≠ 0 ⇔ A regulär. det(AB) = det A · det B.","det [[a,b;c,d]] = ad − bc."]
],
"7.4": [
 ["Laplace-Entwicklung","det A = Σ_j (−1)^{i+j} a_{ij} det A_{ij}, Entwicklung nach Zeile i (A_{ij}: Zeile i und Spalte j gestrichen).","Am besten nach einer Zeile/Spalte mit vielen Nullen entwickeln.","—"]
]
};
