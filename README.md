# mypassport UI

`@besmartandpro/mypassport.network-ui` zawiera CSS, logo PNG, `signInClass()` i typy wariantów. Bez OAuth i zależności od frameworka.

```ts
import '@besmartandpro/mypassport.network-ui/sign-in.css';
import logoSrc from '@besmartandpro/mypassport.network-ui/mypassport-mark.png';
import {signInClass, signInLabel} from '@besmartandpro/mypassport.network-ui';
```

Bundler musi obsługiwać import CSS i PNG. Bez bundlera skopiuj pliki `ui/` do własnego publicznego katalogu.

Opcje: `variant: 'full' | 'icon'`, `dark`, `fullWidth`. Wariant icon ma 48×48 px i wymaga `aria-label` z nazwą usługi; komponenty React/Vue dodają je automatycznie. Href wskazuje lokalną trasę rozpoczynającą logowanie.


## Język przycisku i logowania

Etykiety przycisku są dostępne w 41 językach. `signInLabelFor("en-US")` zwraca etykietę, `ui/labels.json` zawiera cały zestaw. Regionalne kody są normalizowane; nieznany kod etykiety używa angielskiego. Wskazówka OAuth nie nadpisuje wyboru zapisanego przez użytkownika.


## Osadzony edytor adresu

`mountAddressEditor(element, {issuer, url, title, onSaved})` montuje iframe mypassport. `url` pochodzi z backendowego `POST /api/widget-sessions`; nie przekazuj tokenu do przeglądarki. Komponent sprawdza origin i źródło wiadomości, dopasowuje wysokość oraz udostępnia `destroy()` do sprzątania. `onSaved` otrzymuje tylko `{addressId, version}`; backend odczytuje adres za pomocą osobnego zakresu `addresses:read`. Edytor może wymagać zgody użytkownika na dostęp do sesji w ramce (Storage Access API). W produkcji używaj HTTPS.

## Repozytorium i wydania

Repozytorium: https://github.com/BeSmartAnd-Pro/mypassport.network-ui. Ten folder stanowi główny katalog repo. Własne GitHub Actions sprawdza paczkę na push i PR; po tagu `vX.Y.Z` tworzy wydanie. JavaScript trafia także na npm przez Trusted Publisher (sekret NPM_TOKEN można wykorzystać wyłącznie do pierwszej publikacji). Ustaw w npm Trusted Publisher owner BeSmartAnd-Pro, repo mypassport.network-ui, workflow ci.yml, bez environment.

Zależność do opublikowania wcześniej: Brak; CSS, logo i UI. CI korzysta z publicznych zależności, bez prywatnego backendu. Biblioteka rozwiązuje deklarowane zakresy zależności; lokalne lockfile testowego monorepo nie są częścią wydania.
