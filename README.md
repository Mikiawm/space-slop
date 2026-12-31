# Space Slop

Trzy równoległe wyprawy odkrywają cztery tereny. Kliknij Świat lub Ekspedycję, żeby zmienić drużynę. W panelu Ekspedytorzy możesz rozpocząć leczenie, a w DNA dopasować fragmenty. Zamknij okno, aby czas znów płynął. Odświeżenie resetuje postęp. Pozostałe moduły są szkicem.

## Uruchomienie

Z katalogu repozytorium uruchom lokalny serwer HTTP z Pythonem 3.

```sh
python3 -m http.server 8117 --bind 127.0.0.1
```

Otwórz http://127.0.0.1:8117/ i odśwież stronę po zmianach w kodzie. Ctrl+C zatrzymuje serwer. Moduły JS i JSON wymagają serwera HTTP.

## Gdzie wprowadzać zmiany

- `src/render.js` rysuje planszę w p5.js. Początek układu współrzędnych znajduje się w lewym górnym rogu.
- `src/simulation.js` odmierza czas niezależnie od grafiki.
- `src/main.js` ładuje konfigurację, obsługuje pauzę i wywołuje rysowanie.
- `data/window.json` określa rozdzielczość planszy 1400 × 820 i docelowy FPS.
- `index.html` i `style.css` definiują interfejs.
- `vendor/` zawiera [p5.js 1.11.3](https://github.com/processing/p5.js/tree/v1.11.3) i licencję LGPL 2.1.
