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
ira 
assets 

locales
publishing 
shared 
app.vue 
i18n.js 
main.js 
pinia.js 
router.js 
style.css

dentro de practicando/server 
ira 
db.json 
routes.json star.sh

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

category.assembler.js 

publishing-api.js

tutorial.assembler.js

practicando/src/publishing/presentation

views publishing-routes.js

dentro de views

category-form.vue

category-list.vue

tutorial-form.vue

tutorial-list.vue


ahora para lo que seria las estructuras de los codigos usa estas estructuras modificalas para el caso pero no agregues nada nuevo de esa estructura 



publishing.store.js

```bash

import {PublishingApi} from "../infrastructure/publishing-api.js";
import {defineStore} from "pinia";
import {computed, ref} from "vue";
import {CategoryAssembler} from "../infrastructure/category.assembler.js";
import {TutorialAssembler} from "../infrastructure/tutorial.assembler.js";

const publishingApi = new PublishingApi();

const usePublishingStore = defineStore('publishing', () => {
    const categories = ref([]);
    const tutorials = ref([]);
    const errors = ref([]);
    const categoriesLoaded = ref(false);
    const tutorialsLoaded = ref(false);
    const categoriesCount = computed(() => categoriesLoaded ? categories.value.length : 0);
    const tutorialsCount = computed(() => tutorialsLoaded ? tutorials.value.length : 0);

    function fetchCategories() {
        return publishingApi.getCategories().then(response => {
            categories.value = CategoryAssembler.toEntitiesFromResponse(response);
            categoriesLoaded.value = true;
            console.log(categoriesLoaded.value);
            console.log(categories.value);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function fetchTutorials() {
        return publishingApi.getTutorials().then(response => {
            tutorials.value = TutorialAssembler.toEntitiesFromResponse(response);
            tutorialsLoaded.value = true;
            console.log(tutorialsLoaded.value);
            console.log(tutorials.value);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function getCategoryById(id) {
        let idNum = parseInt(id);
        return categories.value.find(category => category["id"] === idNum);
    }

    function addCategory(category) {
        publishingApi.createCategory(category).then(response => {
            const resource = response.data;
            const newCategory = CategoryAssembler.toEntityFromResource(resource);
            categories.value.push(newCategory);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function updateCategory(category) {
        publishingApi.updateCategory(category).then(response => {
            const resource = response.data;
            const updatedCategory = CategoryAssembler.toEntityFromResource(resource);
            const index = categories.value.findIndex(cat => cat['id'] === updatedCategory.id);
            if (index !== -1) categories.value[index] = updatedCategory;
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function deleteCategory(id) {
        publishingApi.deleteCategory(id).then(() => {
            const index = categories.value.findIndex(cat => cat['id'] === id);
            if (index !== -1) categories.value.splice(index, 1);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function getTutorialById(id) {
        let idNum = parseInt(id);
        return tutorials.value.find(tutorial => tutorial["id"] === idNum);
    }
    function addTutorial(tutorial) {
        publishingApi.createTutorial(tutorial).then(response => {
            const resource = response.data;
            const newTutorial = TutorialAssembler.toEntityFromResource(resource);
            tutorials.value.push(newTutorial);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function updateTutorial(tutorial) {
        publishingApi.updateTutorial(tutorial).then(response => {
            const resource = response.data;
            const updatedTutorial = TutorialAssembler.toEntityFromResource(resource);
            const index = tutorials.value.findIndex(tut => tut['id'] === updatedTutorial.id);
            if (index !== -1) tutorials.value[index] = updatedTutorial;
        }).catch(error => {
            errors.value.push(error);
        });
    }

    function deleteTutorial(id) {
        publishingApi.deleteTutorial(id).then(() => {
            const index = tutorials.value.findIndex(tut => tut['id'] === id);
            if (index !== -1) tutorials.value.splice(index, 1);
        }).catch(error => {
            errors.value.push(error);
        });
    }

    return {
        categories,
        tutorials,
        errors,
        categoriesLoaded,
        tutorialsLoaded,
        categoriesCount,
        tutorialsCount,
        fetchCategories,
        fetchTutorials,
        getCategoryById,
        addCategory,
        updateCategory,
        deleteCategory,
        getTutorialById,
        addTutorial,
        updateTutorial,
        deleteTutorial
    }
});

export default usePublishingStore;


```

category.entity.js

```bash
export class Category {
    constructor({ id = null, name = '' }) {
        this.id = id;
        this.name = name;
    }
}
```

tutorial.entity.js


```bash
import {Category} from "./category.entity.js";

export class Tutorial {
    constructor({ id = null, title = '', summary = '', categoryId = null, category = null }) {
        this.id = id;
        this.title = title;
        this.summary = summary;
        this.categoryId = categoryId;
        this.category = category instanceof Category ? category : null;
    }
}
```
category.assembler.js
```bash
import {Category} from "../domain/model/category.entity.js";

export class CategoryAssembler {
    static toEntityFromResource(resource) {
        return new Category({...resource});
    }

    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}: ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array ? response.data : response.data['categories'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}
```

publishing-api.js

```bash
import {BaseApi} from "../../shared/infrastructure/base-api.js";
import {BaseEndpoint} from "../../shared/infrastructure/base-endpoint.js";

const categoriesEndpointPath = import.meta.env.VITE_CATEGORIES_ENDPOINT_PATH;
const tutorialsEndpointPath = import.meta.env.VITE_TUTORIALS_ENDPOINT_PATH;

export class PublishingApi extends BaseApi {
    #categoriesEndpoint;
    #tutorialsEndpoint;

    constructor() {
        super();
        this.#categoriesEndpoint = new BaseEndpoint(this, categoriesEndpointPath);
        this.#tutorialsEndpoint = new BaseEndpoint(this, tutorialsEndpointPath);
    }

    getCategories() {
        return this.#categoriesEndpoint.getAll();
    }

    getCategoryById(id) {
        return this.#categoriesEndpoint.getById(id);
    }

    createCategory(resource) {
        return this.#categoriesEndpoint.create(resource);
    }

    updateCategory(resource) {
        return this.#categoriesEndpoint.update(resource.id, resource);
    }

    deleteCategory(id) {
        return this.#categoriesEndpoint.delete(id);
    }

    getTutorials() {
        return this.#tutorialsEndpoint.getAll();
    }

    getTutorialById(id) {
        return this.#tutorialsEndpoint.getById(id);
    }

    createTutorial(resource) {
        return this.#tutorialsEndpoint.create(resource);
    }

    updateTutorial(resource) {
        return this.#tutorialsEndpoint.update(resource.id, resource);
    }

    deleteTutorial(id) {
        return this.#tutorialsEndpoint.delete(id);
    }
}
```

tutorial.assembler.js
```bash
import {Tutorial} from "../domain/model/tutorial.entity.js";

export class TutorialAssembler {

    static toEntityFromResource(resource) {
        return new Tutorial({...resource});
    }

    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}: ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array ? response.data : response.data['tutorials'];
        return resources.map(resource => this.toEntityFromResource(resource));
    }
}
```


category-form.vue
```bash
<script setup>
import {useI18n} from "vue-i18n";
import {useRoute, useRouter} from "vue-router";
import usePublishingStore from "../../application/publishing.store.js";
import {computed, onMounted, ref} from "vue";
import {Category} from "../../domain/model/category.entity.js";

const {t} = useI18n();
const route = useRoute();
const router = useRouter();
const store = usePublishingStore();
const {errors, addCategory, updateCategory} = store;

const form = ref({name: ''});
const isEdit = computed(() => !!route.params.id);

onMounted(() => {
  console.log(route.params.id);
  if (isEdit.value) {
    const category = getCategoryById(route.params.id);
    console.log(category);
    if (category) form.value.name = category.name; else router.push({name: 'publishing-categories'});
  }
});

function getCategoryById(id) {
  return store.getCategoryById(id);
}

const saveCategory = () => {
  const category = new Category({
    id: isEdit.value ? route.params.id : null,
    name: form.value.name,
  });
  if (isEdit.value) updateCategory(category); else addCategory(category);
  navigateBack();
};

const navigateBack = () => {
  router.push({name: 'publishing-categories'});
};
</script>

<template>
  <div class="p-4">
    <h1>{{ isEdit ? t('category.edit-title') : t('category.new-title') }}</h1>
    <form @submit.prevent="saveCategory">
      <div class="field mb-3">
        <label for="name">{{ t('category.name') }}</label>
        <pv-input-text id="name" v-model="form.name" class="w-full" required/>
      </div>
      <pv-button :label="t('category.save')" icon="pi pi-save" type="submit"/>
      <pv-button :label="t('category.cancel')" class="ml-2" severity="secondary" @click="navigateBack"/>
    </form>
    <div v-if="errors.length" class="text-red-500 mt-3">
      {{ t('errors.occurred') }}: {{ errors.map(e => e.message).join(', ') }}
    </div>
  </div>
</template>

<style scoped>

</style>
```

category-list.vue
```bash

<script setup>
import {useI18n} from "vue-i18n";
import {useRouter} from "vue-router";
import {useConfirm} from "primevue";
import usePublishingStore from "../../application/publishing.store.js";
import {onMounted} from "vue";

const {t} = useI18n();
const router = useRouter();
const confirm = useConfirm();
const store = usePublishingStore();
const {categories, categoriesLoaded, errors, fetchCategories, deleteCategory} = store;

onMounted(() => {
  if (!categoriesLoaded) fetchCategories();
  console.log(categories);
});

const navigateToNew = () => {
  router.push({name: 'publishing-category-new'});
};

const navigateToEdit = (id) => {
  router.push({name: 'publishing-category-edit', params: {id}});
};

const confirmDelete = (category) => {
  confirm.require({
    message: t('categories.confirm-delete', {name: category.name}),
    header: t('categories.delete-header'),
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      deleteCategory(category);
    },
  });
};
</script>

<template>
  <div class="p-4">
    <h1>{{ t('categories.title') }}</h1>
    <pv-button :label="t('categories.new')" class="mb-3" icon="pi pi-plus" @click="navigateToNew"/>
    <pv-data-table
        :loading="!categoriesLoaded"
        :rows="5"
        :rows-per-page-options="[5, 10, 20]"
        :value="categories"
        paginator
        striped-rows
        table-style="min-width: 50rem">
      <pv-column :header="t('categories.id')" field="id" sortable/>
      <pv-column :header="t('categories.name')" field="name" sortable/>
      <pv-column :header="t('categories.actions')">
        <template #body="slotProps">
          <pv-button icon="pi pi-pencil" rounded text @click="navigateToEdit(slotProps.data.id)"/>
          <pv-button icon="pi pi-trash" rounded severity="danger" text @click="confirmDelete(slotProps.data)"/>
        </template>
      </pv-column>
    </pv-data-table>
    <div v-if="errors.length" class="text-red-500 mt-3">
      {{ t('errors.occurred') }}: {{ errors.map(e => e.message).join(', ') }}
    </div>
    <pv-confirm-dialog/>
  </div>
</template>

<style scoped>

</style>
```

tutorial-form.vue
```bash
<script setup>
import {useRoute, useRouter} from "vue-router";
import {useI18n} from "vue-i18n";
import usePublishingStore from "../../application/publishing.store.js";
import {computed, onMounted, ref} from "vue";
import {Tutorial} from "../../domain/model/tutorial.entity.js";

const {t} = useI18n();
const route = useRoute();
const router = useRouter();
const store = usePublishingStore();
const {errors, categories, addTutorial, updateTutorial, fetchCategories} = store;

const form = ref({title: '', summary: '', categoryId: null});
const isEdit = computed(() => !!route.params.id);

onMounted(() => {
  if (!categories.length) fetchCategories();
  if (isEdit.value) {
    const tutorial = getTutorialById(route.params.id);
    if (tutorial) {
      form.value.title = tutorial.title;
      form.value.summary = tutorial.summary;
      form.value.categoryId = tutorial.categoryId;
    } else router.push({name: 'publishing-tutorials'});
  }
});

function getTutorialById(id) {
  return store.getTutorialById(id);
}

const saveTutorial = () => {
  const tutorial = new Tutorial({
    id: isEdit.value ? route.params.id : null,
    title: form.value.title,
    summary: form.value.summary,
    categoryId: form.value.categoryId,
  });
  if (isEdit.value) updateTutorial(tutorial); else addTutorial(tutorial);
  navigateBack();
};

const navigateBack = () => {
  router.push({name: 'publishing-tutorials'});
};
</script>

<template>
  <div class="p-4">
    <h1>{{ isEdit ? t('tutorial.edit-title') : t('tutorial.new-title') }}</h1>
    <form @submit.prevent="saveTutorial">
      <div class="field mb-3">
        <label for="title">{{ t('tutorial.title') }}</label>
        <pv-input-text id="title" v-model="form.title" required class="w-full" />
      </div>
      <div class="field mb-3">
        <label for="summary">{{ t('tutorial.summary') }}</label>
        <pv-textarea id="summary" v-model="form.summary" rows="4" class="w-full" />
      </div>
      <div class="field mb-3">
        <label for="category">{{ t('tutorial.category') }}</label>
        <pv-select
            id="category"
            v-model="form.categoryId"
            :options="categories"
            optionLabel="name"
            optionValue="id"
            placeholder="Select a category"
            class="w-full"
        />
      </div>
      <pv-button type="submit" :label="t('tutorial.save')" icon="pi pi-save" />
      <pv-button :label="t('tutorial.cancel')" severity="secondary" class="ml-2" @click="navigateBack" />
    </form>
    <div v-if="errors.length" class="text-red-500 mt-3">
      {{ t('errors.occurred') }}: {{ errors.map(e => e.message).join(', ') }}
    </div>
  </div>
</template>

<style scoped>

</style>
```

tutorial-list.vue
```bash
<script setup>
import {useI18n} from "vue-i18n";
import {useRouter} from "vue-router";
import {useConfirm} from "primevue";
import usePublishingStore from "../../application/publishing.store.js";
import {onMounted} from "vue";

const { t } = useI18n();
const router = useRouter();
const confirm = useConfirm();
const store = usePublishingStore();
const { tutorials, tutorialsLoaded, errors, fetchTutorials, deleteTutorial, fetchCategories, setCategoriesForTutorials } = store;

onMounted(() => {
  if (!tutorialsLoaded) fetchTutorials();
  console.log(tutorials);
});

const navigateToNew = () => {
  router.push({ name: 'publishing-tutorial-new' });
};

const navigateToEdit = (id) => {
  console.log(id);
  router.push({ name: 'publishing-tutorial-edit', params: { id } });
};

const confirmDelete = (tutorial) => {
  confirm.require({
    message: t('tutorials.confirm-delete', { title: tutorial.title }),
    header: t('tutorials.delete-header'),
    icon: 'pi pi-exclamation-triangle',
    accept: () => { deleteTutorial(tutorial); },
  });
};
</script>

<template>
  <div class="p-4">
    <h1>{{ t('tutorials.title') }}</h1>
    <pv-button :label="t('tutorials.new')" icon="pi pi-plus" class="mb-3" @click="navigateToNew" />
    <pv-data-table
        :value="tutorials"
        :loading="!tutorialsLoaded"
        striped-rows
        table-style="min-width: 50rem"
        paginator
        :rows="5"
        :rows-per-page-options="[5, 10, 20]"
    >
      <pv-column field="id" :header="t('tutorials.id')" sortable />
      <pv-column field="title" :header="t('tutorials.title')" sortable />
      <pv-column field="summary" :header="t('tutorials.summary')" />
      <pv-column field="categoryId" :header="t('tutorials.category-id')" />
      <pv-column :header="t('tutorials.actions')">
        <template #body="slotProps">
          <pv-button icon="pi pi-pencil" text rounded @click="navigateToEdit(slotProps.data.id)" />
          <pv-button icon="pi pi-trash" text rounded severity="danger" @click="confirmDelete(slotProps.data)" />
        </template>
      </pv-column>
    </pv-data-table>
    <div v-if="errors.length" class="text-red-500 mt-3">
      {{ t('errors.occurred') }}: {{ errors.map(e => e.message).join(', ') }}
    </div>
    <pv-confirm-dialog />
  </div>
</template>

<style scoped>

</style>
```
publishing-routes.js
```bash
// Lazy-loaded components
const categoryList = () => import('./views/category-list.vue');
const categoryForm = () => import('./views/category-form.vue');
const tutorialList = () => import('./views/tutorial-list.vue');
const tutorialForm = () => import('./views/tutorial-form.vue');

const publishingRoutes = [
    { path: 'categories',           name: 'publishing-categories',      component: categoryList, meta: { title: 'Categories'}},
    { path: 'categories/new',       name: 'publishing-category-new',    component: categoryForm, meta: { title: 'New Category' }},
    { path: 'categories/:id/edit',  name: 'publishing-category-edit',   component: categoryForm, meta: { title: 'Edit Category' }},
    { path: 'tutorials',            name: 'publishing-tutorials',       component: tutorialList, meta: { title: 'Tutorials' }},
    { path: 'tutorials/new',        name: 'publishing-tutorial-new',    component: tutorialForm, meta: { title: 'New Tutorial' }},
    { path: 'tutorials/:id/edit',   name: 'publishing-tutorial-edit',   component: tutorialForm, meta: { title: 'Edit Tutorial' }}
];

export default publishingRoutes;
```
app.vue
```bash
<script setup>
import {useI18n} from "vue-i18n";
import Layout from "./shared/presentation/components/layout.vue";

const { t } = useI18n();
</script>

<template>
  <layout/>
</template>

<style scoped>

</style>
```
i18n.js
```bash
import {createI18n} from "vue-i18n";
import en from "./locales/en.json";
import es from "./locales/es.json";

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, es}
});

export default i18n;
```

main.js
```bash
import { createApp } from 'vue'
import './style.css'
import App from './app.vue'
import i18n from "./i18n.js";
import PrimeVue from 'primevue/config';
import Material from '@primeuix/themes/material';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import {
    Button,
    Card,
    Checkbox,
    Column,
    ConfirmationService,
    ConfirmDialog, DataTable, Dialog,
    DialogService, Drawer, FileUpload, FloatLabel, IconField, InputIcon, InputNumber, InputText, Menu,
    Rating, Row, Select, SelectButton, Tag, Textarea, Toast,
    ToastService, Toolbar, Tooltip
} from "primevue";
import router from "./router.js";
import pinia from "./pinia.js";


// noinspection JSCheckFunctionSignatures
createApp(App)
    .use(i18n) 
    .use(PrimeVue, { theme: { preset: Material}, ripple: true })
    .use(ConfirmationService)
    .use(DialogService)
    .use(ToastService)
    .component('pv-button', Button)
    .component('pv-card', Card)
    .component('pv-column', Column)
    .component('pv-confirm-dialog', ConfirmDialog)
    .component('pv-checkbox', Checkbox)
    .component('pv-data-table', DataTable)
    .component('pv-dialog', Dialog)
    .component('pv-select', Select)
    .component('pv-select-button', SelectButton)
    .component('pv-file-upload', FileUpload)
    .component('pv-float-label', FloatLabel)
    .component('pv-icon-field', IconField)
    .component('pv-input-icon', InputIcon)
    .component('pv-input-text', InputText)
    .component('pv-input-number', InputNumber)
    .component('pv-menu', Menu)
    .component('pv-rating', Rating)
    .component('pv-row', Row)
    .component('pv-drawer', Drawer)
    .component('pv-tag', Tag)
    .component('pv-textarea', Textarea)
    .component('pv-toolbar', Toolbar)
    .component('pv-toast', Toast)
    .directive('tooltip', Tooltip)
    .use(router)
    .use(pinia)
    .mount('#app')
```
router.js
```bash
import Home from "./shared/presentation/views/home.vue";
import {createRouter, createWebHistory} from "vue-router";
import publishingRoutes from "./publishing/presentation/publishing-routes.js";

const about = () => import('./shared/presentation/views/about.vue');
const pageNotFound = () => import('./shared/presentation/views/page-not-found.vue');

const routes = [
    { path: '/home',            name: 'home',           component: Home, meta: { title: 'Home' } },
    { path: '/about',           name: 'about',          component: about, meta: { title: 'About' } },
    { path: '/publishing',      name: 'publishing',     children: publishingRoutes },
    { path: '/',                redirect: '/home' },
    { path: '/:pathMatch(.*)*', name: 'not-found',      component: pageNotFound, meta: { title: 'Page not found' } }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: routes
});

router.beforeEach((to, from, next) => {
    let baseTitle = 'ACME Learning Center';
    document.title = `${to.meta["title"]} | ${baseTitle}`;
    next();
});

export default router;
```
style.css
```bash
:root {
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}
a:hover {
  color: #535bf2;
}

body {
  margin: 0;
  display: flex;
  place-items: flex-start;
  min-width: 320px;
  min-height: 100vh;
}

h1 {
  font-size: 3.2em;
  line-height: 1.1;
}

button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;
}
button:hover {
  border-color: #646cff;
}
button:focus,
button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}

.card {
  padding: 2em;
}

#app {
  /*max-width: 1280px;*/
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

@media (prefers-color-scheme: light) {
  :root {
    color: #213547;
    background-color: #ffffff;
  }
  a:hover {
    color: #747bff;
  }
  button {
    background-color: #f9f9f9;
  }
}
```

.env.development
```bash
# Environment: Development
# Description: Environment variables for development environment
# Note: Do not commit sensitive information to version control
VITE_LEARNING_PLATFORM_API_URL="http://localhost:3000/api/v1"
VITE_CATEGORIES_ENDPOINT_PATH="/categories"
VITE_TUTORIALS_ENDPOINT_PATH="/tutorials"
```

.env.production

```bash
# Environment: Production
# Description: Environment variables for production environment
# Note: Do not commit sensitive information to version control
VITE_LEARNING_PLATFORM_API_URL="http://localhost:3000/api/v1"
VITE_CATEGORIES_ENDPOINT_PATH="/categories"
VITE_TUTORIALS_ENDPOINT_PATH="/tutorials"
```
