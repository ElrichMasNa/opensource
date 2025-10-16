# Practicando2

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.3.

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

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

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





segun eso
podrias enviarme el codigo echo especificando los archivos que debo de crear en que direccion del archivo por ejemplo en src haz este archivo y dentro esto y ahi pon este codigo
ahora sigue esta arquitectura:
dentro de practicando/src
ira assets locales publishing shared app.vue i18n.js main.js pinia.js router.js style.css
dentro de practicando/server ira db.json routes.json star.sh
practicand/src/locales
ira en.json es.json
practicando/src/publishing
application domain/model infrastructure presentation
practicando/src/shared
infrastructure presentation
practicando/src/publishing/application
publishing.store.js (aunque aca no se cuanto variara segun el caso)
practicando/src/publishing/domain/model
category.entity.js (creo que segun el enunciado es otro nombre)
tutorial.entity.js (igualmente seguramente tendra otro nombre)
practicando/src/publishing/infrastructure
category.assembler.js publishing-api.js tutorial.assembler.js
practicando/src/publishing/presentation
views publishing-routes.js
dentro de views
category-form.vue
category-list.vue
tutorial-form.vue
tutorial-list.vue
