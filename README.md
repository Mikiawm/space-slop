# Space Slop

Prototyp gry o zarządzaniu ekspedycjami na obcej planecie. Pierwsza wersja wyświetla tytuł na kremowym tle. Esc zamyka okno.

## Uruchomienie na macOS

Potrzebujesz narzędzi Xcode Command Line Tools i Homebrew. W katalogu repozytorium wykonaj

```sh
brew install cmake raylib
cmake -S . -B build
cmake --build build
./build/space-slop
```

Projekt używa C++17. Jeśli brakuje nlohmann/json 3.11 lub nowszej wersji z serii 3, CMake pobierze wersję 3.11.3 z GitHuba przez Git.

Tytuł, rozmiar okna i docelową liczbę klatek na sekundę zmienisz w `data/window.json`. Po zmianach wykonaj `cmake --build build`, żeby odświeżyć kopię konfiguracji przy pliku wykonywalnym.

Test konfiguracji bez otwierania okna

```sh
ctest --test-dir build --output-on-failure
```
