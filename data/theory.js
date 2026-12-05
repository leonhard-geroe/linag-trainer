// Theorie je Abschnitt: d = Definitionen, s = Sätze, g = Standard-Gegenbeispiele, f = typische Fallen.
// d/s/g: [Vorderseite, Rückseite] – daraus werden auch die Lernkarten gebaut.
window.THEORY = {
"1.1": {
 d:[["Implikation A ⇒ B","Nur falsch, wenn A wahr und B falsch ist. Insbesondere: Aus etwas Falschem folgt alles („ex falso quodlibet“)."],
    ["Äquivalenz A ⇔ B","(A ⇒ B) ∧ (B ⇒ A): beide haben denselben Wahrheitswert."],
    ["Tautologie","Aussageform, die für jede Belegung der Variablen wahr ist, z. B. A ∨ ¬A."]],
 s:[["Kontraposition","(A ⇒ B) ⇔ (¬B ⇒ ¬A). Die Umkehrung B ⇒ A ist dagegen etwas völlig anderes!"],
    ["Implikation als Oder","A ⇒ B ≡ ¬A ∨ B, daher ¬(A ⇒ B) ≡ A ∧ ¬B."],
    ["De Morgan","¬(A ∧ B) ≡ ¬A ∨ ¬B und ¬(A ∨ B) ≡ ¬A ∧ ¬B."],
    ["Quantoren verneinen","¬∀x: P(x) ≡ ∃x: ¬P(x) und ¬∃x: P(x) ≡ ∀x: ¬P(x). Bei mehreren Quantoren: alle umdrehen, Reihenfolge bleibt."]],
 g:[["„∃x ∀y: P ⇔ ∀y ∃x: P“ ist falsch","Über ℕ: ∀y ∃x: x > y ist wahr, ∃x ∀y: x > y ist falsch. Quantoren verschiedener Art darf man nicht vertauschen."]],
 f:["„∀x ∈ ∅: P(x)“ ist immer wahr, „∃x ∈ ∅: P(x)“ immer falsch.","Die Umkehrung einer wahren Implikation ist nicht automatisch wahr."]
},
"1.2": {
 d:[["Teilmenge A ⊆ B","Jedes Element von A liegt in B. A = B ⇔ A ⊆ B und B ⊆ A."],
    ["Potenzmenge 2^M","Menge aller Teilmengen von M. Hat M n Elemente, so hat 2^M genau 2^n Elemente."],
    ["Differenz A \\ B","{x ∈ A : x ∉ B}. Symmetrische Differenz A △ B = (A \\ B) ∪ (B \\ A)."]],
 s:[["Distributivgesetze","A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C), A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)."],
    ["De Morgan für Mengen","A \\ (B ∪ C) = (A \\ B) ∩ (A \\ C), A \\ (B ∩ C) = (A \\ B) ∪ (A \\ C)."],
    ["Leere Menge","∅ ⊆ M für jede Menge M; ∅ ∈ 2^M, aber ∅ ∈ M muss nicht gelten."]],
 g:[["A ∪ B = A ∪ C ⇒ B = C?","Falsch: A = {1}, B = {1}, C = ∅."],
    ["A \\ (B \\ C) = (A \\ B) \\ C?","Falsch: A = B = C = {1}: links {1}, rechts ∅."]],
 f:["∈ und ⊆ nicht verwechseln: {1} ⊆ {1,2}, aber {1} ∉ {1,2}.","∅ ≠ {∅}: die zweite Menge hat ein Element."]
},
"1.3": {
 d:[["Produktmenge A × B","Menge aller geordneten Paare (a,b) mit a ∈ A, b ∈ B. |A × B| = |A|·|B|."],
    ["Relation","Eine Relation zwischen A und B ist eine Teilmenge R ⊆ A × B; man schreibt a R b für (a,b) ∈ R."]],
 s:[["Leeres Produkt","A × B = ∅ ⇔ A = ∅ oder B = ∅."],
    ["Produkt und Durchschnitt","(A × B) ∩ (C × D) = (A ∩ C) × (B ∩ D). Für ∪ gilt das nicht!"]],
 g:[["A × B = B × A?","Falsch für A = {1}, B = {2}: (1,2) ≠ (2,1). Gilt nur, wenn A = B oder eine Menge leer ist."],
    ["(A × B) ∪ (C × D) = (A ∪ C) × (B ∪ D)?","Falsch: A = D = {1}, B = C = ∅ ⇒ links ∅, rechts {(1,1)}."]],
 f:["Aus A × B = A × C folgt B = C nur, wenn A ≠ ∅."]
},
"1.4": {
 d:[["Abbildung f : A → B","Jedem a ∈ A wird genau ein f(a) ∈ B zugeordnet."],
    ["injektiv","f(x) = f(y) ⇒ x = y (verschiedene Elemente haben verschiedene Bilder)."],
    ["surjektiv","Jedes b ∈ B hat ein Urbild: f(A) = B."],
    ["Bild und Urbild","f(M) = {f(m) : m ∈ M}, f^{-1}(N) = {a : f(a) ∈ N}. Das Urbild existiert immer, auch wenn f nicht bijektiv ist!"]],
 s:[["Bild/Urbild-Inklusionen","f(f^{-1}(N)) ⊆ N (= bei f surjektiv), f^{-1}(f(M)) ⊇ M (= bei f injektiv)."],
    ["Urbild ist brav","f^{-1}(N_1 ∩ N_2) = f^{-1}(N_1) ∩ f^{-1}(N_2), ebenso für ∪ und \\."],
    ["Bild nur halb brav","f(M_1 ∪ M_2) = f(M_1) ∪ f(M_2), aber nur f(M_1 ∩ M_2) ⊆ f(M_1) ∩ f(M_2) (= bei f injektiv)."],
    ["Endliche Mengen gleicher Größe","|A| = |B| endlich ⇒ (f injektiv ⇔ f surjektiv ⇔ f bijektiv)."]],
 g:[["f(M_1 ∩ M_2) = f(M_1) ∩ f(M_2)?","Falsch: f konstant, M_1 = {1}, M_2 = {2} ⇒ links ∅, rechts {c}."],
    ["Injektiv ⇔ surjektiv bei unendlichen Mengen?","Falsch: n ↦ n + 1 auf ℕ ist injektiv, nicht surjektiv."]],
 f:["Konstante Abbildungen und n ↦ 2n, n ↦ n+1 auf ℕ sind die Standard-Gegenbeispiele.","f^{-1}(N) ist eine Menge, keine Umkehrabbildung."]
},
"1.5": {
 d:[["Verkettung g∘f","(g∘f)(x) = g(f(x)): zuerst f, dann g. Assoziativ, aber nicht kommutativ."],
    ["Umkehrabbildung","f^{-1} mit f^{-1}∘f = id und f∘f^{-1} = id; existiert genau dann, wenn f bijektiv ist."]],
 s:[["Verkettung erbt","f, g injektiv ⇒ g∘f injektiv; f, g surjektiv ⇒ g∘f surjektiv."],
    ["Rückschlüsse","g∘f injektiv ⇒ f injektiv. g∘f surjektiv ⇒ g surjektiv. (Über das jeweils andere weiß man nichts!)"],
    ["Einseitige Inverse","f hat Linksinverse (g∘f = id) ⇔ f injektiv (A ≠ ∅). f hat Rechtsinverse (f∘g = id) ⇔ f surjektiv."],
    ["Inverse der Verkettung","(g∘f)^{-1} = f^{-1}∘g^{-1}."]],
 g:[["g∘f injektiv ⇒ g injektiv?","Falsch: f : {1} → {1,2}, 1 ↦ 1; g : {1,2} → {1} konstant. g∘f ist die Identität auf {1}, also bijektiv, g nicht injektiv."],
    ["g∘f bijektiv ⇒ f, g bijektiv?","Falsch, gleiches Beispiel: f nicht surjektiv, g nicht injektiv."]],
 f:["Reihenfolge merken: Bei g∘f ist f „innen“ (injektiv vererbt sich nach innen, surjektiv nach außen)."]
},
"1.6": {
 d:[["Familie (A_i)_{i ∈ I}","Abbildung I → Mengen, i ↦ A_i. Wiederholungen sind erlaubt."],
    ["⋃ und ⋂","x ∈ ⋃A_i ⇔ x liegt in mindestens einem A_i; x ∈ ⋂A_i ⇔ x liegt in allen A_i."]],
 s:[["De Morgan für Familien","M \\ ⋃A_i = ⋂(M \\ A_i) und M \\ ⋂A_i = ⋃(M \\ A_i)."],
    ["Leere Indexmenge","⋃ über I = ∅ ist ∅. ⋂ über I = ∅ ist (in einer Grundmenge M) ganz M."]],
 g:[["Durchschnitt absteigender nichtleerer Mengen ist nichtleer?","Falsch: A_n = {n, n+1, …} ⊆ ℕ, ⋂A_n = ∅."]],
 f:["Bei Familien auf die Indexmenge achten (leer? endlich?)."]
},
"1.7": {
 d:[["Äquivalenzrelation","Reflexiv (x ~ x), symmetrisch (x ~ y ⇒ y ~ x), transitiv (x ~ y ∧ y ~ z ⇒ x ~ z)."],
    ["Äquivalenzklasse","[x] = {y : y ~ x}. Je zwei Klassen sind gleich oder disjunkt."],
    ["Partition","Zerlegung von M in nichtleere, paarweise disjunkte Teilmengen, deren Vereinigung M ist."]],
 s:[["Klassen = Partition","Äquivalenzrelationen auf M entsprechen bijektiv den Partitionen von M."],
    ["Faser-Relation","Für f : M → N ist x ~ y :⇔ f(x) = f(y) eine Äquivalenzrelation; Klassen = nichtleere Fasern f^{-1}({b})."]],
 g:[["Symmetrisch + transitiv ⇒ reflexiv?","Falsch: leere Relation auf M = {1}. (Der „Beweis“ braucht ein y mit x ~ y.)"],
    ["Durchschnitt von Äquivalenzrelationen ist Äquiv.relation – Vereinigung auch?","Vereinigung falsch: Auf {1,2,3}: 1~2 und 2~3 als zwei Relationen ⇒ Vereinigung nicht transitiv."]],
 f:["Transitivität ist meist die Bedingung, die scheitert.","Anzahl Klassen ≠ Größe einer Klasse."]
},
"1.8": {
 d:[["Halbordnung","Reflexiv, antisymmetrisch (x ≤ y ∧ y ≤ x ⇒ x = y), transitiv."],
    ["Total-/Linearordnung","Halbordnung, in der je zwei Elemente vergleichbar sind."],
    ["Kette","Teilmenge, die durch ≤ total geordnet ist."],
    ["maximal vs. größtes","m maximal: kein x mit m < x. g größtes: x ≤ g für alle x. Größtes ⇒ maximal, nicht umgekehrt."]],
 s:[["Lemma von Zorn","Ist jede Kette einer nichtleeren Halbordnung nach oben beschränkt, so gibt es ein maximales Element."],
    ["Eindeutigkeit","Ein größtes Element ist eindeutig; maximale Elemente kann es viele geben. In einer Totalordnung gilt: maximal ⇔ größtes."]],
 g:[["(2^M, ⊆) total geordnet?","Nein für |M| ≥ 2: {a} und {b} sind unvergleichbar."],
    ["Maximal ⇒ größtes?","Falsch: in {{1},{2}} mit ⊆ sind beide maximal, keines größtes."]],
 f:["Antisymmetrisch ≠ nicht symmetrisch: Gleichheit ist symmetrisch und antisymmetrisch."]
},
"1.9": {
 d:[["Gruppe (G,·)","Assoziativ, neutrales Element e, zu jedem a ein Inverses a^{-1}. Abelsch, wenn kommutativ."],
    ["Untergruppe","U ⊆ G nichtleer mit a, b ∈ U ⇒ a·b^{-1} ∈ U."],
    ["Ordnung","Ordnung eines Elements a: kleinstes n ≥ 1 mit a^n = e (sonst ∞)."]],
 s:[["Rechenregeln","e und Inverse sind eindeutig, (a^{-1})^{-1} = a, (ab)^{-1} = b^{-1}a^{-1}, Kürzen ist erlaubt (ax = ay ⇒ x = y)."],
    ["Lagrange","Für endliches G teilt |U| die Gruppenordnung |G|; also teilt auch die Ordnung jedes Elements |G|."],
    ["Translation bijektiv","x ↦ a·x ist eine Bijektion G → G."]],
 g:[["U_1 ∪ U_2 Untergruppe?","Meist falsch: 2ℤ ∪ 3ℤ enthält 2 und 3, aber nicht 5. (Nur wenn U_1 ⊆ U_2 oder U_2 ⊆ U_1.)"],
    ["a² = e ⇒ a = e?","Falsch: 1 in (ℤ_2, +) oder jede Transposition in S_3."],
    ["Jede Gruppe ist abelsch?","Falsch: S_3 ist die kleinste nichtabelsche Gruppe."]],
 f:["U_1 ∩ U_2 ist immer eine Untergruppe, die Vereinigung fast nie.","(ab)^{-1} = a^{-1}b^{-1} gilt nur in abelschen Gruppen."]
},
"1.10": {
 d:[["Ring","(R,+) abelsche Gruppe, · assoziativ, Distributivgesetze."],
    ["Körper","Kommutativer Ring mit 1 ≠ 0, in dem jedes a ≠ 0 multiplikativ invertierbar ist."],
    ["Nullteiler","a ≠ 0, b ≠ 0 mit ab = 0."]],
 s:[["Körper sind nullteilerfrei","ab = 0 ⇒ a = 0 oder b = 0. Daraus: 0·a = 0, (−a)b = −(ab)."],
    ["ℤ_n","ℤ_n ist Körper ⇔ n prim. Sonst Nullteiler: 2·3 = 0 in ℤ_6."],
    ["Endliche Körper","Endlicher nullteilerfreier kommutativer Ring ist ein Körper. |K| ist immer eine Primzahlpotenz."]],
 g:[["Nullteilerfrei ⇒ Körper?","Falsch: ℤ ist nullteilerfrei, aber 2 hat kein Inverses."],
    ["Es gibt einen Körper mit 6 Elementen?","Falsch: Körperordnungen sind Primzahlpotenzen (4 = 2² geht, 6 nicht)."]],
 f:["Ein Körper mit 4 Elementen existiert, ist aber nicht ℤ_4 (dort 2·2 = 0)."]
},
"1.11": {
 d:[["Homomorphismus","φ(ab) = φ(a)φ(b) (bei Ringen zusätzlich φ(a+b) = φ(a)+φ(b), meist φ(1) = 1)."],
    ["Kern","ker φ = {a : φ(a) = e}; bei Ringen {a : φ(a) = 0}."],
    ["Iso-/Auto-/Endomorphismus","Iso: bijektiver Hom. Endo: G → G. Auto: bijektiver Endo."]],
 s:[["Automatisch","φ(e) = e, φ(a^{-1}) = φ(a)^{-1}; Bild und Urbild von Untergruppen sind Untergruppen."],
    ["Injektivität","φ injektiv ⇔ ker φ = {e}."],
    ["Körperhom.","Jeder Hom. von Körpern mit φ(1) = 1 ist injektiv."],
    ["Umkehrabbildung","Die Umkehrabbildung eines Isomorphismus ist wieder ein Homomorphismus."]],
 g:[["Jede Abbildung mit φ(e) = e ist Homomorphismus?","Falsch: x ↦ x² auf (ℤ,+) erfüllt 0 ↦ 0, aber (1+1)² ≠ 1²+1²."]],
 f:["Homomorphismen (ℤ,+) → (ℤ,+) sind genau x ↦ rx; nur r = ±1 sind Automorphismen."]
},
"1.12": {
 d:[["Charakteristik","char K = kleinstes n ≥ 1 mit n·1 = 1+…+1 = 0; gibt es keins, char K = 0."]],
 s:[["char ist 0 oder prim","Wäre n = ab, dann (a·1)(b·1) = 0, Widerspruch zur Nullteilerfreiheit."],
    ["Endlich ⇒ char > 0","Endliche Körper haben Primzahl-Charakteristik p; char 0 ⇒ K unendlich (ℚ ⊆ K)."],
    ["char 2","In char 2 gilt a = −a und (a+b)² = a² + b²."]],
 g:[["char p ⇒ K endlich?","Falsch: der Körper ℤ_p(x) der rationalen Funktionen ist unendlich mit char p."]],
 f:["char K = 0 bedeutet nicht 0·1 = 0 als Bedingung, sondern: kein n ≥ 1 klappt."]
},
"1.13": {
 d:[["S_n","Gruppe aller Bijektionen {1,…,n} → {1,…,n}; |S_n| = n!."],
    ["Zyklus, Transposition","(a_1 a_2 … a_k) schickt a_1 → a_2 → … → a_k → a_1. Transposition = 2-Zyklus."],
    ["Signum","sgn σ = (−1)^{Anzahl Fehlstände} = (−1)^{Anzahl Transpositionen}."]],
 s:[["sgn ist Homomorphismus","sgn(στ) = sgn σ · sgn τ; A_n = ker sgn hat n!/2 Elemente (n ≥ 2)."],
    ["Zyklus-Signum","Ein k-Zyklus hat Signum (−1)^{k−1}."],
    ["Erzeugung","Jede Permutation ist Produkt disjunkter Zyklen und Produkt von Transpositionen."]],
 g:[["S_n abelsch?","Für n ≥ 3 falsch: (1 2)(2 3) ≠ (2 3)(1 2)."]],
 f:["Ein 3-Zyklus ist gerade (sgn = +1), eine Transposition ungerade.","Verkettung von rechts nach links lesen."]
},
"2.2": {
 d:[["Vektorraum über K","(V,+) abelsche Gruppe, Skalarmultiplikation K × V → V mit 1v = v, (λμ)v = λ(μv) und beiden Distributivgesetzen."],
    ["Standardbeispiele","K^n, K^{m×n}, K^X (Abbildungen X → K), Polynome K[x]; ℂ als ℝ-Vektorraum."]],
 s:[["Rechenregeln","0·v = o, λ·o = o, (−1)v = −v, λv = o ⇒ λ = 0 oder v = o."],
    ["Größe über endlichem Körper","dim V = n über K mit |K| = q ⇒ |V| = q^n."]],
 g:[["Jede abelsche Gruppe ist ℚ-Vektorraum?","Falsch: ℤ_2 nicht (2·(½·1) müsste 1 sein, ist aber 0)."]],
 f:["Ein Vektorraum ist nie leer (o liegt drin)."]
},
"2.3": {
 d:[["Unterraum","U ⊆ V mit o ∈ U, abgeschlossen unter + und unter Skalarmultiplikation."],
    ["Lineare Hülle [M]","Menge aller Linearkombinationen von M = kleinster Unterraum, der M enthält. [∅] = {o}."]],
 s:[["Durchschnitt","Der Durchschnitt beliebig vieler Unterräume ist ein Unterraum."],
    ["Vereinigung","U_1 ∪ U_2 ist Unterraum ⇔ U_1 ⊆ U_2 oder U_2 ⊆ U_1."],
    ["Hülle monoton","M ⊆ N ⇒ [M] ⊆ [N]; [ [M] ] = [M]; [M] = M ⇔ M Unterraum."]],
 g:[["Vereinigung zweier Geraden im ℝ² Unterraum?","Falsch: (1,0) + (0,1) liegt in keiner der beiden Achsen."],
    ["{(x,y) : xy = 0} Unterraum?","Falsch, genau das Achsenkreuz von oben."],
    ["[M ∩ N] = [M] ∩ [N]?","Falsch: M = {e_1}, N = {2e_1}: links {o}, rechts [e_1]."]],
 f:["Affine Teilmengen wie {x : x_1 = 1} sind keine Unterräume (o fehlt).","Über ℤ_2 ist Abgeschlossenheit unter Skalaren automatisch – nur + prüfen."]
},
"2.4": {
 d:[["Linear unabhängig","Aus λ_1v_1 + … + λ_nv_n = o folgt λ_1 = … = λ_n = 0 (für paarweise verschiedene v_i)."],
    ["Linear abhängig","Ein Vektor ist Linearkombination der anderen ⇔ es gibt eine nichttriviale Darstellung von o."]],
 s:[["Vererbung","Teilmengen l.u. Mengen sind l.u.; Obermengen l.a. Mengen sind l.a."],
    ["Nullvektor","Jede Menge, die o enthält, ist l.a.; ∅ ist l.u."],
    ["Erweitern","S l.u., v ∉ [S] ⇒ S ∪ {v} l.u."],
    ["Zwei Vektoren","{u, v} l.a. ⇔ einer ist Vielfaches des anderen."]],
 g:[["Paarweise l.u. ⇒ l.u.?","Falsch: (1,0), (0,1), (1,1) sind paarweise l.u., zusammen l.a."],
    ["Über ℤ_2: {u, v, u+v} l.u.?","Falsch: u + v + (u+v) = o."]],
 f:["Ob linear unabhängig, hängt vom Körper ab: {1, i} ist l.u. über ℝ, l.a. über ℂ."]
},
"2.5": {
 d:[["Erzeugendensystem","[S] = V."],
    ["Basis","Linear unabhängiges Erzeugendensystem. Jedes v hat eindeutige Koordinaten."]],
 s:[["Charakterisierung","Basis ⇔ maximal linear unabhängig ⇔ minimales Erzeugendensystem."],
    ["Existenz (Zorn)","Jeder Vektorraum hat eine Basis; jede l.u. Menge lässt sich zu einer Basis ergänzen; jedes Erzeugendensystem enthält eine Basis."],
    ["Austauschsatz","Ist S l.u. und E Erzeugendensystem (endlich), so kann man |S| Vektoren aus E durch S ersetzen und erhält wieder ein Erzeugendensystem; insbesondere |S| ≤ |E|."]],
 g:[["Basis eindeutig?","Nein: {e_1, e_2} und {e_1, e_1+e_2} sind beide Basen des ℝ²."],
    ["l.u. Teilmenge eines Erzeugendensystems ist Basis?","Nur wenn maximal: {e_1} ⊆ {e_1, e_2} ist l.u., aber keine Basis."]],
 f:["Eine Basis darf nie o enthalten."]
},
"2.6": {
 d:[["Dimension","Mächtigkeit einer (jeder) Basis. dim{o} = 0."]],
 s:[["Wohldefiniert","Alle Basen haben gleich viele Elemente."],
    ["dim V = n endlich","Jede l.u. Menge hat ≤ n Elemente, jedes Erzeugendensystem ≥ n. n l.u. Vektoren bilden eine Basis, n erzeugende auch."],
    ["Unterräume","U ⊆ V ⇒ dim U ≤ dim V; bei dim V endlich: dim U = dim V ⇒ U = V."],
    ["Beispiele","dim K^n = n, dim K^{m×n} = mn, dim ℂ über ℝ = 2, K[x] unendlichdimensional."]],
 g:[["U ⊆ V, dim U = dim V ⇒ U = V?","Bei unendlicher Dimension falsch: span{x, x², …} ⊊ K[x], beide abzählbar-dim."]],
 f:["Unendlichdimensional heißt nicht „V unendlich“: ℝ ist eindimensional über ℝ, aber unendlich."]
},
"2.7": {
 d:[["Rang einer Matrix","rg A = Dimension des Zeilenraums = Dimension des Spaltenraums = Anzahl der Stufen in Zeilenstufenform."],
    ["Elementare Zeilenumformungen","Zeilen vertauschen, Zeile mit λ ≠ 0 multiplizieren, Vielfaches einer Zeile zu einer anderen addieren."]],
 s:[["Zeilenrang = Spaltenrang","rg A = rg A^T."],
    ["Umformungen erhalten","Elementare Zeilenumformungen ändern den Zeilenraum nicht, also auch den Rang nicht."],
    ["Schranken","rg A ≤ min(m, n) für A ∈ K^{m×n}."]],
 g:[["rg(A + B) = rg A + rg B?","Falsch: B = −A ⇒ links 0."]],
 f:["Spaltenumformungen ändern den Spaltenraum nicht, aber den Zeilenraum schon – der Rang bleibt trotzdem gleich."]
},
"2.8": {
 d:[["Summe U + W","{u + w : u ∈ U, w ∈ W} = [U ∪ W]."],
    ["Direkte Summe U ⊕ W","U + W mit U ∩ W = {o}; dann ist die Darstellung v = u + w eindeutig."],
    ["Komplement","W mit U ⊕ W = V."]],
 s:[["Dimensionsformel","dim(U + W) + dim(U ∩ W) = dim U + dim W."],
    ["Komplemente existieren","Jeder Unterraum hat ein Komplement (Basis von U zu Basis von V ergänzen) – aber es ist nicht eindeutig."],
    ["Mehr als zwei","U_1 + U_2 + U_3 direkt ⇔ jedes U_i ∩ (Summe der anderen) = {o}. Paarweise ∩ = {o} reicht nicht!"]],
 g:[["Komplement eindeutig?","Nein: im ℝ² sind [e_2] und [e_1+e_2] beide Komplemente von [e_1]."],
    ["Paarweise ∩ = {o} ⇒ direkt?","Falsch: drei verschiedene Geraden im ℝ²."]],
 f:["Komplement ≠ Mengenkomplement V \\ U (das ist nie ein Unterraum)."]
},
"3.2": {
 d:[["Lineare Abbildung","f(u + v) = f(u) + f(v) und f(λv) = λf(v); äquivalent f(λu + v) = λf(u) + f(v)."],
    ["Hom(V,W)","Menge der linearen Abbildungen V → W; selbst ein K-Vektorraum."]],
 s:[["Automatisch","f(o) = o, Bilder von Unterräumen und Urbilder von Unterräumen sind Unterräume."],
    ["Festlegung auf Basis","Eine lineare Abbildung ist durch die Bilder einer Basis eindeutig bestimmt; jede Wahl der Bilder ist möglich."],
    ["Fortsetzung","Eine Abbildung auf einer l.u. Menge S lässt sich linear fortsetzen; eindeutig genau dann, wenn S erzeugt (also Basis ist)."],
    ["l.u./Erzeugung","f injektiv ⇔ f bildet l.u. Mengen auf l.u. ab. f surjektiv ⇔ Bild eines Erzeugendensystems erzeugt W."]],
 g:[["x ↦ x + 1 linear?","Nein: 0 ↦ 1 ≠ 0."],
    ["Auf Erzeugendensystem frei vorgebbar?","Nein: S = {e_1, e_2, e_1+e_2}; e_1, e_2 ↦ 0 und e_1+e_2 ↦ 1 ist nicht linear fortsetzbar."]],
 f:["Bei Fortsetzung auf ein Erzeugendensystem (nicht l.u.) muss man Verträglichkeit prüfen."]
},
"3.3": {
 d:[["Darstellungsmatrix","Für Basen B von V und C von W: die j-te Spalte enthält die C-Koordinaten von f(b_j). Größe: dim W × dim V."]],
 s:[["Koordinaten","[f(v)]_C = M(f) · [v]_B."],
    ["Isomorphismus","Hom(V,W) ≅ K^{m×n} (m = dim W, n = dim V); dim Hom(V,W) = dim V · dim W."],
    ["Verkettung","M(g∘f) = M(g)·M(f) (bei passenden Basen)."]],
 g:[["Darstellungsmatrix unabhängig von der Basis?","Nein: id hat bzgl. B, B die Einheitsmatrix, bzgl. verschiedener Basen B, C aber nicht."]],
 f:["Spalten = Bilder der Basisvektoren, nicht Zeilen."]
},
"3.4": {
 d:[["Matrixprodukt","(AB)_{ik} = Σ_j a_{ij}b_{jk}; definiert für A ∈ K^{m×n}, B ∈ K^{n×p}, Ergebnis m×p."],
    ["Transponierte","(A^T)_{ij} = a_{ji}; (AB)^T = B^T A^T."]],
 s:[["Rechenregeln","Assoziativ und distributiv, aber nicht kommutativ."],
    ["Rang","rg(AB) ≤ min(rg A, rg B)."],
    ["Nullteiler","K^{n×n} hat für n ≥ 2 Nullteiler und nilpotente Elemente ≠ 0."]],
 g:[["AB = 0 ⇒ A = 0 oder B = 0?","Falsch: A = B = [[0,1;0,0]], A² = 0."],
    ["AB = BA?","Falsch: [[1,0;0,0]]·[[0,1;0,0]] = [[0,1;0,0]], andersrum 0."],
    ["A² = A ⇒ A ∈ {0, E}?","Falsch: [[1,0;0,0]]."]],
 f:["Kürzen ist nur erlaubt, wenn die Matrix regulär ist."]
},
"3.5": {
 d:[["Regulär / invertierbar","A ∈ K^{n×n} mit AB = BA = E für ein B = A^{-1}."],
    ["GL_n(K)","Gruppe der regulären n×n-Matrizen unter Multiplikation."]],
 s:[["Äquivalenzen","A regulär ⇔ rg A = n ⇔ Spalten (Zeilen) l.u. ⇔ Ax = o nur trivial ⇔ x ↦ Ax bijektiv ⇔ det A ≠ 0."],
    ["Einseitig reicht","AB = E für quadratische A, B ⇒ BA = E."],
    ["Inverse","(AB)^{-1} = B^{-1}A^{-1}, (A^T)^{-1} = (A^{-1})^T."]],
 g:[["A, B regulär ⇒ A + B regulär?","Falsch: B = −A."],
    ["GL_n(K) abelsch?","Für n ≥ 2 nein."]],
 f:["Für nicht-quadratische Matrizen kann AB = E gelten, ohne dass BA = E."]
},
"3.6": {
 d:[["Kern und Bild","ker f = f^{-1}({o}) ⊆ V, im f = f(V) ⊆ W; beide Unterräume."],
    ["Rang und Defekt","rg f = dim im f, def f = dim ker f."]],
 s:[["Rangsatz","dim V = rg f + def f (dim V endlich)."],
    ["Injektiv","f injektiv ⇔ ker f = {o}."],
    ["Gleiche Dimension","dim V = dim W endlich ⇒ (f injektiv ⇔ f surjektiv ⇔ f bijektiv)."],
    ["Größenvergleich","dim V > dim W ⇒ f nicht injektiv; dim V < dim W ⇒ f nicht surjektiv."]],
 g:[["Injektiv ⇔ surjektiv auf unendlichdim. V?","Falsch: Shift (a_1, a_2, …) ↦ (0, a_1, a_2, …) ist injektiv, nicht surjektiv; Ableitung auf K[x] surjektiv, nicht injektiv."],
    ["ker f ∩ im f = {o} für f : V → V?","Falsch: f = [[0,1;0,0]]: ker f = im f = [e_1]."]],
 f:["ker f liegt in V, im f in W – bei f : V → W nicht vergleichen!"]
},
"4.2": {
 d:[["Linearform","Lineare Abbildung V → K."],
    ["Dualraum V*","Hom(V, K), der Vektorraum aller Linearformen."]],
 s:[["Dimension","dim V endlich ⇒ dim V* = dim V. Bei unendlicher Dimension ist V* echt größer."],
    ["Trennung","Zu v ≠ o gibt es eine Linearform φ mit φ(v) ≠ 0."]],
 g:[["V ≅ V* für jedes V?","Falsch bei unendlicher Dimension."]],
 f:["Eine Linearform ≠ 0 ist immer surjektiv (Bild ist Unterraum von K ≠ {0})."]
},
"4.3": {
 d:[["Duale Basis","Zu Basis (b_1,…,b_n) die Linearformen b_i* mit b_i*(b_j) = δ_{ij}."],
    ["Koordinatenformen","b_i*(v) = i-te Koordinate von v bzgl. B."]],
 s:[["Basis von V*","(b_1*,…,b_n*) ist Basis von V* (dim V endlich)."],
    ["Abhängigkeit","b_1* hängt von der ganzen Basis ab, nicht nur von b_1!"]],
 g:[["b_1* hängt nur von b_1 ab?","Falsch: B = (e_1, e_2) gibt b_1* = x_1; B = (e_1, e_1+e_2) gibt b_1* = x_1 − x_2."]],
 f:["Bei unendlicher Dimension sind die Koordinatenformen l.u., erzeugen V* aber nicht."]
},
"4.4": {
 d:[["Basiswechselmatrix","Spalten = Koordinaten der neuen Basisvektoren bzgl. der alten Basis; regulär."]],
 s:[["Koordinatentransformation","[v]_{alt} = T·[v]_{neu}, also [v]_{neu} = T^{-1}[v]_{alt}."],
    ["Darstellungsmatrix","Neue Matrix = S^{-1}·A·T (S Wechsel im Zielraum, T im Startraum); bei Endomorphismen T^{-1}AT."]],
 g:[["Basiswechselmatrix kann singulär sein?","Nein: sie ist immer regulär."]],
 f:["Richtung genau merken: alt → neu oder neu → alt."]
},
"4.6": {
 d:[["Äquivalente Matrizen","A ~ B ⇔ B = SAT mit S, T regulär."],
    ["Ähnliche Matrizen","B = T^{-1}AT (nur quadratisch) – viel strenger als äquivalent."]],
 s:[["Normalform","A ∈ K^{m×n} mit rg A = r ist äquivalent zu [[E_r,0;0,0]]."],
    ["Klassifikation","A ~ B ⇔ gleiche Größe und rg A = rg B. Es gibt min(m,n)+1 Klassen."]],
 g:[["Gleicher Rang ⇒ ähnlich?","Falsch: [[0,1;0,0]] und [[1,0;0,0]] haben Rang 1, sind äquivalent, aber nicht ähnlich (A² = 0 vs. A² = A)."]],
 f:["Äquivalent ≠ ähnlich."]
},
"4.7": {
 d:[["LGS Ax = b","Homogen, wenn b = o. Lösungsmenge des homogenen Systems = ker A."]],
 s:[["Lösbarkeit","Ax = b lösbar ⇔ rg A = rg(A|b) ⇔ b liegt im Spaltenraum von A."],
    ["Struktur","Lösungsmenge = x_0 + ker A (x_0 spezielle Lösung) oder leer. dim ker A = n − rg A."],
    ["Mehr Unbekannte als Gleichungen","Homogenes System mit n > m hat nichttriviale Lösungen."]],
 g:[["n > m ⇒ Ax = b lösbar?","Falsch: x_1 + x_2 + x_3 = 0 und x_1 + x_2 + x_3 = 1 (3 Unbekannte, 2 Gleichungen, widersprüchlich). Lösbar für jedes b nur, wenn rg A = m."]],
 f:["Über endlichen Körpern ist die Lösungsmenge endlich: |K|^{n − rg A} Lösungen, falls lösbar."]
},
"4.8": {
 d:[["Annullator","U° = {φ ∈ V* : φ(u) = 0 für alle u ∈ U}; Unterraum von V*."]],
 s:[["Dimension","dim U° = dim V − dim U (dim V endlich)."],
    ["Regeln","U ⊆ W ⇒ W° ⊆ U°; (U + W)° = U° ∩ W°; (U ∩ W)° = U° + W°."]],
 g:[["U° = {o} für U ≠ V?","Falsch: dim U° = dim V − dim U > 0."]],
 f:["Inklusion dreht sich beim Annullator um."]
},
"4.9": {
 d:[["Transponierte (duale) Abbildung","f^T : W* → V*, φ ↦ φ∘f."]],
 s:[["Matrix","Bzgl. dualer Basen ist die Matrix von f^T die Transponierte von M(f)."],
    ["Kern und Bild","ker f^T = (im f)°, im f^T = (ker f)°; rg f^T = rg f."],
    ["Injektiv/surjektiv tauschen","f injektiv ⇔ f^T surjektiv; f surjektiv ⇔ f^T injektiv."]],
 g:[["f injektiv ⇒ f^T injektiv?","Falsch: Inklusion K → K², ihre Transponierte K²* → K* ist surjektiv, aber nicht injektiv."]],
 f:["Richtung umgekehrt: f : V → W, aber f^T : W* → V*."]
},
"5.3": {
 d:[["Nebenklasse","v + U = {v + u : u ∈ U}; v + U = w + U ⇔ v − w ∈ U."],
    ["Faktorraum V/U","Menge der Nebenklassen mit (v+U) + (w+U) = (v+w) + U, λ(v+U) = λv + U."]],
 s:[["Dimension","dim V/U = dim V − dim U; Basis von V/U: Bilder einer Basis eines Komplements."],
    ["Homomorphiesatz","V/ker f ≅ im f für lineare f : V → W."],
    ["Kanonische Abbildung","v ↦ v + U ist linear, surjektiv, Kern U."]],
 g:[["V/U ist ein Unterraum von V?","Nein: Elemente von V/U sind Mengen (Nebenklassen), keine Vektoren von V. V/U ist nur isomorph zu jedem Komplement."]],
 f:["Nebenklasse v + U ist nur ein Unterraum, wenn v ∈ U."]
},
"7.3": {
 d:[["Determinantenform","Multilinear, alternierend (= 0 bei zwei gleichen Argumenten), n-fach auf n-dim. V."],
    ["det","Eindeutige Determinantenform auf K^n mit det E = 1; Leibniz: det A = Σ_σ sgn σ · a_{1σ(1)}⋯a_{nσ(n)}."]],
 s:[["Multiplikativ","det(AB) = det A · det B, det A^{-1} = (det A)^{-1}, det A^T = det A."],
    ["Regularität","A regulär ⇔ det A ≠ 0."],
    ["Skalierung","det(λA) = λ^n det A (A ∈ K^{n×n}) – nicht λ det A!"],
    ["Raum der Formen","Determinantenformen auf n-dim. V bilden einen 1-dim. Raum."]],
 g:[["det(A + B) = det A + det B?","Falsch: A = B = E_2 ⇒ 4 ≠ 2."]],
 f:["Ähnliche Matrizen haben gleiche Determinante, gleiche Determinante ⇒ nicht ähnlich."]
},
"7.4": {
 s:[["Zeilenumformungen","Vertauschen: Vorzeichen wechselt. Zeile ·λ: det ·λ. Vielfaches addieren: det bleibt."],
    ["Dreiecksmatrix","det = Produkt der Diagonalelemente."],
    ["Laplace-Entwicklung","Nach Zeile i: det A = Σ_j (−1)^{i+j} a_{ij} det A_{ij}."],
    ["Kästchen","det [[A,B;0,D]] = det A · det D."],
    ["2×2 und 3×3","det [[a,b;c,d]] = ad − bc; 3×3: Sarrus (nur dort!)."]],
 g:[["Sarrus für 4×4?","Falsch: Sarrus gilt nur für 3×3."]],
 f:["In char 2 ist −1 = 1, Vorzeichen spielen dort keine Rolle."]
}
};
