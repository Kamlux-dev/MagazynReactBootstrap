# Dokumentacja projektu — Magazyn

Aplikacja magazynowa napisana w **React** (z użyciem **Vite**). Pozwala zarządzać stanem
produktów w magazynie: przyjmować i wydawać towar, dodawać nowe produkty, podglądać
szczegóły i historię operacji. Dane trzymane są w pamięci przeglądarki (bez bazy i backendu).

---

## 1. Wymagania projektowe (z tablicy) i jak są spełnione

| Wymaganie | Jak zrealizowane |
|---|---|
| Projekt React z użyciem Vite | Utworzony przez `npm create vite@latest magazyn` |
| Aplikacja bardziej zaawansowana niż lista To-Do | Operacje przyjęcia/wydania, walidacja stanu, badge niskiego stanu, historia, logowanie |
| Ostylowanie (nie czysty HTML) | **Bootstrap 5** + własny motyw w `index.css` (ciemny, font Poppins) |
| Jakaś logika, nie tylko wyświetlanie | Zmiana stanów magazynowych, blokady, walidacje, filtrowanie historii |
| Kilka stron z podadresami | **React Router**: `/`, `/produkty/:id`, `/operacje` |
| Baza/backend niewymagane | Dane w pliku `Dane.jsx` + stan w pamięci (`useState`) |

---

## 2. Użyte technologie

- **React 19** — biblioteka do budowy interfejsu (komponenty, hooki `useState`).
- **Vite** — narzędzie uruchamiające i budujące projekt (szybki serwer deweloperski).
- **React Router (`react-router-dom`)** — obsługa podstron (adresów URL) bez przeładowania.
- **Bootstrap 5** — gotowe style (karty, przyciski, formularze, siatka `row`/`col`).
- **Poppins** — font z Google Fonts (podłączony w `index.html`).

---

## 3. Struktura plików

```
magazyn/
├─ index.html            → strona startowa, podłączenie fontu Poppins i #root
├─ package.json          → lista zależności i skrypty (dev, build)
├─ DOKUMENTACJA.md       → ten plik
└─ src/
   ├─ main.jsx           → punkt startowy aplikacji (React + Router + Bootstrap + CSS)
   ├─ index.css          → własny motyw (ciemne tło, kolor przewodni, zaokrąglenia)
   ├─ Dane.jsx           → dane startowe produktów (tablica)
   ├─ App.jsx            → "mózg" aplikacji: stan, logika operacji, routing, pasek menu
   ├─ Logowanie.jsx      → ekran logowania (login + hasło)
   ├─ Magazyn.jsx        → strona główna "/": lista produktów + formularz operacji
   ├─ ModalDodaj.jsx     → okno (modal) dodawania nowego produktu
   ├─ Produkt.jsx        → strona "/produkty/:id": szczegóły jednego produktu
   └─ Operacje.jsx       → strona "/operacje": pełna historia operacji z filtrem
```

---

## 4. Przepływ danych (jak to działa razem)

1. **`Dane.jsx`** zawiera tablicę produktów — to dane początkowe.
2. **`App.jsx`** wczytuje te dane do stanu (`useState`) i trzyma **całą logikę**.
3. `App.jsx` przekazuje **dane i funkcje w dół** (przez *propsy*) do stron:
   `Magazyn`, `Produkt`, `Operacje`.
4. Gdy użytkownik coś zrobi (np. kliknie „Zatwierdź"), strona wywołuje funkcję z `App.jsx`
   (np. `przyjmij`), która **zmienia stan**. React automatycznie **odświeża widok**.

> Zasada: **stan jest trzymany wysoko (w `App.jsx`), a komponenty-dzieci tylko go wyświetlają
> i wywołują przekazane funkcje.** To typowy wzorzec w Reakcie ("podnoszenie stanu").

---

## 5. Opis plików — co dokładnie robią

### `index.html`
Szkielet strony. Najważniejsze linie:
- podłączenie fontu **Poppins** z Google Fonts (`<link ... fonts.googleapis.com>`),
- `<div id="root"></div>` — miejsce, w które React wstawia całą aplikację,
- `<script src="/src/main.jsx">` — uruchomienie kodu.

### `src/main.jsx`
Punkt startowy. Kolejność importów jest ważna:
```js
import 'bootstrap/dist/css/bootstrap.min.css'  // najpierw style Bootstrap
import './index.css'                            // potem nasz motyw (nadpisuje Bootstrap)
```
Opakowuje aplikację w `<BrowserRouter>`, dzięki czemu działają podstrony (adresy URL).

### `src/index.css`
Własny motyw graficzny. Na górze zdefiniowane **zmienne kolorów** (`:root`):
- `--glowny: #fdca33` — kolor przewodni (żółty): pasek, przyciski, nagłówki kart,
- `--tlo: #1f1f1f` — ciemne tło strony,
- `--panel`, `--panel-ciemny`, `--obramowanie` — odcienie szarości dla kart i pól.

Reguły nadpisują wygląd Bootstrapa:
- `body` — ciemne tło, biały tekst, font Poppins,
- `.pasek` — żółty pasek menu z ciemnymi napisami,
- `.card`, `.list-group` — zaokrąglenia (`border-radius: 1rem`) i cień,
- `.form-control`, `.form-select` — ciemne, zaokrąglone pola, żółte obramowanie po kliknięciu,
- `.btn` — przyciski w kształcie pigułki (`border-radius: 3rem`),
- `.niski-stan` — czerwony kolor nazwy produktu przy niskim stanie.

### `src/Dane.jsx`
Dane startowe — zwykła tablica obiektów, eksportowana przez `export default`.
Jeden produkt wygląda tak:
```js
{ id: 1, sku: 'NAP-001', nazwa: 'Woda 0.5l', cena: 1.8, jednostka: 'szt', ilosc: 40, poziomMin: 10 }
```
Pola:
- `id` — unikalny numer,
- `sku` — symbol/kod produktu,
- `nazwa` — nazwa,
- `cena` — cena za jednostkę,
- `jednostka` — `szt`, `ml` lub `m`,
- `ilosc` — aktualny stan w magazynie,
- `poziomMin` — próg, poniżej którego produkt uznajemy za "niski stan".

### `src/App.jsx` — główny plik
Trzyma **stan** i **logikę**:

**Stan (`useState`):**
- `produkty` — lista produktów (start z `Dane.jsx`),
- `operacje` — historia operacji (start pusta tablica `[]`),
- `zalogowany` — czy użytkownik jest zalogowany (`true`/`false`).

**Funkcje (logika):**
| Funkcja | Co robi |
|---|---|
| `przyjmij(id, ilosc)` | Zwiększa `ilosc` wybranego produktu, dopisuje operację "Przyjęcie" |
| `wydaj(id, ilosc)` | Zmniejsza `ilosc` wybranego produktu, dopisuje operację "Wydanie" |
| `dopiszOperacje(typ, produktId, ilosc)` | Tworzy wpis historii (typ, nazwa, ilość, data) i dodaje na początek listy |
| `usunProdukt(id)` | Usuwa produkt z listy |
| `dodajProdukt(nowy)` | Dodaje nowy produkt (z modala), nadaje mu `id` |

**Logowanie:** jeśli `zalogowany === false`, zwracany jest tylko ekran `<Logowanie>`.
Dopiero po zalogowaniu pokazuje się pasek menu i podstrony.

**Routing (podstrony):**
```jsx
<Route path="/"              element={<Magazyn ... />} />
<Route path="/produkty/:id"  element={<Produkt ... />} />
<Route path="/operacje"      element={<Operacje ... />} />
```
Pasek menu (`<nav class="pasek">`) zawiera linki do podstron (`<Link>`) i przycisk **Wyloguj**.

### `src/Logowanie.jsx`
Ekran logowania. Pola **Login** i **Hasło** trzymane w stanie (`useState`).
Funkcja `zaloguj` sprawdza na sztywno: `login === 'admin' && haslo === 'admin'`.
- poprawne → wywołuje `onZaloguj()` (przekazane z `App.jsx` → ustawia `zalogowany = true`),
- błędne → ustawia komunikat `blad` ("Błędny login lub hasło").

> To **proste demo bez backendu** — dane logowania są w kodzie. W prawdziwej aplikacji
> hasła sprawdza się na serwerze.

### `src/Magazyn.jsx` — strona główna `/`
Najważniejsza strona. Zawiera:

**Lewa kolumna — lista produktów:**
- każdy produkt: nazwa, SKU, ilość + jednostka, cena,
- nazwa świeci się na **czerwono** (`.niski-stan`), gdy `ilosc <= poziomMin`,
- przycisk **Szczegóły** (link do `/produkty/:id`),
- przycisk **Usuń** — aktywny **tylko gdy `ilosc === 0`** (`disabled={p.ilosc !== 0}`),
- pod listą jeden wspólny komunikat: `Niski stan: [nazwy produktów po przecinku]`.

**Prawa kolumna — formularz operacji:**
- `Typ operacji` (Przyjęcie / Wydanie),
- `Produkt` (wybór z listy),
- `Ilość`,
- przycisk **Zatwierdź**.

Funkcja `zatwierdz` (walidacja):
1. nie wybrano produktu → błąd "Wybierz produkt",
2. zła ilość (puste lub ≤ 0) → błąd "Podaj poprawną ilość",
3. wydanie większe niż stan → błąd "Nie można wydać - za mało sztuk",
4. jeśli OK → wywołuje `przyjmij` lub `wydaj` z `App.jsx`.

Pod formularzem **mini-historia** (5 ostatnich operacji).
Przycisk **Dodaj produkt** otwiera modal (`pokazModal`).

### `src/ModalDodaj.jsx`
Okno (modal) do dodawania nowego produktu. Pola: **SKU, Nazwa, Cena, Jednostka
(szt/ml/m), Poziom minimalny** — każde w swoim stanie (`useState`).
Funkcja `zapisz` sprawdza dane (SKU i nazwa niepuste, cena poprawna), następnie
wywołuje `dodajProdukt` (z `App.jsx`) i zamyka okno (`zamknij`).
Nowy produkt startuje z `ilosc: 0`.

### `src/Produkt.jsx` — podstrona `/produkty/:id`
Szczegóły **jednego** produktu. Numer produktu pobierany z adresu przez `useParams()`:
```js
const { id } = useParams()
const produkt = produkty.find(p => p.id === Number(id))
```
Pokazuje SKU, cenę, jednostkę, stan i poziom minimalny. Tytuł świeci na czerwono
przy niskim stanie. Jeśli produktu nie ma — komunikat "Nie znaleziono produktu".
Przycisk **Powrót** wraca na stronę główną.

### `src/Operacje.jsx` — podstrona `/operacje`
Pełna **historia operacji** z filtrem (Wszystkie / Tylko przyjęcia / Tylko wydania).
Filtr trzymany w stanie `filtr`; lista `widoczne` to przefiltrowane `operacje`.
Każdy wpis: kolorowy badge (zielony = przyjęcie, żółty = wydanie), nazwa, ilość i data.

---

## 6. Jak uruchomić projekt

W katalogu `magazyn` w terminalu:

```bash
npm install     # instalacja zależności (tylko za pierwszym razem)
npm run dev     # uruchomienie serwera deweloperskiego
```

Następnie otworzyć w przeglądarce adres pokazany w konsoli (zwykle **http://localhost:5173/**).

**Logowanie:** login `admin`, hasło `admin`.

Budowanie wersji produkcyjnej: `npm run build` (wynik w folderze `dist/`).

---

## 7. Mapa podstron (routing)

| Adres | Komponent | Co pokazuje |
|---|---|---|
| `/` | `Magazyn` | Lista produktów + formularz operacji + mini-historia |
| `/produkty/:id` | `Produkt` | Szczegóły wybranego produktu |
| `/operacje` | `Operacje` | Pełna historia operacji z filtrem |

> `:id` w adresie to numer produktu, np. `/produkty/3` pokazuje produkt o `id === 3`.

---

## 8. Najważniejsze zasady logiki (podsumowanie)

- **Przyjęcie** dodaje sztuki, **Wydanie** odejmuje — oba zapisują wpis w historii.
- **Nie można wydać** więcej sztuk niż jest w magazynie (pojawia się komunikat).
- **Usunąć** produkt można **tylko gdy ma 0 sztuk**.
- Produkt z `ilosc <= poziomMin` jest oznaczony jako **niski stan** (czerwona nazwa + wspólny
  komunikat pod listą).
- Dane znikają po odświeżeniu strony (trzymane w pamięci) — to świadome, proste rozwiązanie
  bez bazy danych.
