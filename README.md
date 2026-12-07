# Emissor de recibos

## Publicação no Firebase Hosting

O GitHub Actions instala as dependências e compila o Angular em pull requests e
em pushes para `main`. Para publicar no canal público do Firebase Hosting,
configure no repositório GitHub em **Settings → Secrets and variables → Actions**:

- **Variable** `FIREBASE_PROJECT_ID` com o ID do projeto que tem o Hosting ativado.
- **Secret** `FIREBASE_SERVICE_ACCOUNT` com o JSON da conta de serviço autorizada
  para deploy no Hosting. Guarde o JSON apenas no secret. Consulte a
  [configuração do Firebase para GitHub Actions](https://firebase.google.com/docs/hosting/github-integration).

Após configurar os dois valores, abra **Actions → Firebase Hosting → Run workflow**
e selecione `main` para o primeiro deploy. Os próximos pushes para `main` publicam
automaticamente. O diretório publicado é `dist/emissor-recibos/browser`.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
