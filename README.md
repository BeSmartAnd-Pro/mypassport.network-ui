# mypassport UI

`@besmartandpro/mypassport.network-ui` zawiera CSS, logo PNG, `signInClass()` i typy wariantów.

```sh
pnpm add @besmartandpro/mypassport.network-ui
```

```ts
import '@besmartandpro/mypassport.network-ui/sign-in.css';
import logoSrc from '@besmartandpro/mypassport.network-ui/mypassport-mark.png';
import {signInClass, signInLabel} from '@besmartandpro/mypassport.network-ui';
```

Bundler musi obsługiwać import CSS i PNG. Bez bundlera skopiuj pliki `ui/` do własnego publicznego katalogu.

Opcje: `variant: 'full' | 'icon'`, `dark`, `fullWidth`. Wariant icon ma 48×48 px i wymaga `aria-label` z nazwą usługi; komponenty React/Vue dodają je automatycznie. Href wskazuje lokalną trasę rozpoczynającą logowanie.

## Język przycisku

Etykiety przycisku są dostępne w 41 językach. `signInLabelFor("en-US")` zwraca etykietę, `ui/labels.json` zawiera cały zestaw. Regionalne kody są normalizowane; nieznany kod etykiety używa angielskiego.

## Osadzony edytor adresu

`mountAddressEditor(element, {issuer, url, title, onSaved})` montuje iframe mypassport. `url` pochodzi z backendowego `POST /api/widget-sessions`; nie przekazuj tokenu do przeglądarki. Komponent sprawdza origin i źródło wiadomości, dopasowuje wysokość oraz udostępnia `destroy()` do sprzątania. `onSaved` otrzymuje tylko `{addressId, version}`; backend odczytuje adres za pomocą osobnego zakresu `addresses:read`. Edytor może wymagać zgody użytkownika na dostęp do sesji w ramce (Storage Access API). W produkcji używaj HTTPS.
