# expo-json-schema-form

Insurance-style dynamic form app rebuilt from Ionic reference. Multi-page form wizard driven by a remote JSON schema with text, radio, date and file-upload fields. Request history with document download.

## Stack

- React Native + Expo (managed) + Expo Router
- TypeScript strict mode
- Zustand for store
- expo-image-picker + expo-document-picker for uploads
- AsyncStorage for offline draft + request history
- Remote schema fetched from REST endpoint, fallback to bundled schema

## Layout

```
app/
  _layout.tsx            root stack
  index.tsx              home (new request / history)
  wizard/[stepIndex].tsx wizard renderer
  request/[id].tsx       request detail + document download
src/
  schema/                JSON-schema parser + validator
  renderer/              field renderers (text, radio, date, file)
  store/                 zustand request store + draft cache
  api/                   request submit + fetch schema
schemas/
  insurance-claim.json   example remote schema
__tests__/
  schema.test.ts         schema parser + validator tests
```

## Keywords

React Native, Expo, TypeScript, iOS, Android, Cross-platform, Expo Router, JSON Schema, Dynamic Form, Form Wizard, Multi-page Form, Remote Config, File Upload, Document Upload, Document Download, expo-document-picker, expo-image-picker, expo-file-system, Insurance, REST API, Validation, Draft Cache, Offline-first, Request History, Zustand, AsyncStorage, Mobile, Ionic Rewrite
