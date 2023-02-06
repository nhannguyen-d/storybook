# Change Log

# R1 Rules

## Project structure:

```
digi-container (r1/develop)
|--apps
  |--b2b-bo (run BO website)
  |--b2b-sf (run SF website)
  |--storybook (run storybook website)
|--docker
|--packages
  |--b2b-search (includes isolating components for searching in SF)
  |--core (includes isolating components for reusing)
    |--bo-design-system
    |--design-system
    |--helper
  |--sdk (includes endpoints of BO)
  |--sdk-sf (includes endpoints of SF)
|--patches
```

## Import Rule

Must use **Absolute import**, however these relative import _../[fileName]_ or _./[fileName]_ is accepted

## Naming convention

This section will show the syntax for naming the component, function in project

### API

The function to call API will named with the syntax below

```
Syntax: <Action><EntityName><Type> // name of function to call api
	Action: Create | Update | Delete | Get
	EntityName: String
	Type: Payload | Params | Query

Example:
	CreateCategoryPayload
	CreateCategoryParams
	CreateCategoryQuery
```

### Interface

```
Props: name of interface
<EntityName>Props: name of interface when exported
<EntityName>: name of entity

Example:
	interface Props { ... };
	export CategoryProps = Props;
	const Category = () => {
		....
	}
```

### Hooks and Context API

#### a. Hooks

```
/****Hook's name syntax****/
Syntax: use<Action><EntityName>
<Action>: Create | Get | Delete | Update
<EntityName>: name of entity

Example:
	useGetCategory => get single category api replace useCategory
	useGetCategories => get categories
	useDeleteCategory => delete category
	useCreateCategory => create category
	useUpdateCategory => update category
```

To distinguish different loading status between hooks, use the syntax below:

```
/****Hook's loading status syntax****/
Syntax: is<Action>ing<EntityName>
<Action>: Create | Get | Delete | Update
<EntityName>: name of entity

Example:
	isGettingCategory => loading status when getting category
	isGettingCategories => loading status when getting categories
	isDeletingCategory =>  loading status when deleting category
	isCreatingCategory =>  loading status when creating category
	isUpdatingCategory =>  loading status when updating category
```

#### b. Context API

```
/****Context's name syntax****/
Syntax: use<EntityName>Context
Example: useCategoryContext
```

#### c. Relationship between hooks and context API

Let's take an example with Category, the Category component will have hooks and contexts:

```
hooks:
	useCategory
	useCategories
	useCreateCategory
	useUpdateCategory
	useDeleteCategory
	useCategoryFormFields

contexts:
	CategoryContext
	CategoriesContext
	useCategoryContext
	useCategoriesContext
```

Now, look how categoryContext handle all the relative **action**

```
### CategoryContext

```

useCategoryContext

```

const getCategoryProps = useCategory()
const createCategoryProps = useCreateCategory()
const updateCategoryProps = useUpdateCategory()
const deleteCategoryProps = useDeleteCategory()

const { isGettingCategory, getCategory, category, reloadCategory } = getCategoryProps
const { isCreatingCategory, createCategory } = createCategoryProps
const { isUpdateCategory, updateCategory } = updateCategoryProps
const { isDeletingCategory, deleteCategory } = deleteCategoryProps

CategoryContext.Provider values = {
	...getCategoryProps,
	...createCategoryProps,
	...updateCategoryProps,
	...deleteCategoryProps,
}

const useCategoryContext = useContext(CategoryContext)
```

Finally, we can call every required **action** through categoryContext

```
const {isGettingCategory} = useCategoryContext()
or
const {createCategory } = useCategoryContext()
or
const {isDeletingCategory} = useCategoryContext()
```

## 4. Table

```
Syntax: <EntityName>TableData

Example: CategoryTableData
```

## 5. Form

The data type of a form will be named according to syntax below

```
Syntax: <EntityName>FormData
Example: CategoryFormData
```

In the form, we can create the form’s fields constant for each form. That constant usually includes: name, type, … and the rules to validate form

```
const categorySchema = {
    name: {
        type: ''
        name: 'name'
        label: 'Name'
        rules: {
            rule: ''
        }
    }
    description: {
        type: ''
        name: 'description'
        label: 'Description'
    }
}
```

## 6. Styled Components

The component which create with `styled-component` will be named with the syntax below:

```
Syntax: <Component>Styled
Examples:
	- SideBarStyled
	- MyAccountStyled
	- MenuStyled
	- MenuItemStyled
	- ...
```

**NOTE: if the styled component is too short or no need to separate, we can write the code inside the component**

## 7. Folder Structure

A folder should organize like description below ⇒ make a project flexible, re-usable, clean code and reducing the complexity when we have to move this component to new project

```
Categories
|-- CategoryDetail
|-- CategoryList
|-- components
|-- hooks
|-- contexts
|-- types (TableData, FormData, Props, ...)
|-- contants
		|--routes.ts
		|--formFields
|-- styled
		|-- CategoryStyles
		|-- ParentSelectStyles
```

# Backoffice

## 1. Mapping Data

### Why?

API call can be processed with custom code, functions, formula…, otherwise something very flexible, before being used by an element?

Let’s say I’m loading data from an API that’s not in the format expected by an element (e.g. a naming convention, or may be sometime BE return another property replace for exists property).

### Implement

```
- src
    |- Category
      |- utils
        transformCategory
        transformCategories
```

Implement `transformCategory` method

```
const transformCategory = (category) => {
	const newCategory = {
		id: category.id,
	    name: category.name,
		description: category.description,
		visible: category.is_visible,
	}
    return newCategory
}
```

Implement `transformCategories` method

```
const transformCategories = (categories) => {
	const newCategories = categories.map((item)=>transformCategory(item))
    return newCategories
}
```

Before use the response of the API, we need to call the transform method

```
// Transform category
const res = await digi.category.get({id})
if(res?.data) setCategory(transformCategory(res.data))


// Transform categories
const res = await digi.category.get({id})
if(Array.isArray(res?.data)) setCategories(transformCategories(res.data))
```

Toàn bộ mapping được đặt ở sdk (Sanitize)

## 2. SDK

JavaScript Library for Digi’s API

### Your first request

The following code snippets is the most basic one to get content from Backend with this library

```
import { createClient } from '@digicommerce/<package>'

const digi = createClient({
  accessToken: '',
  baseURL: API_ENDPOINT,
})

const data = await digi.order.get({ id })

const orders = await digi.order.getMany({
  query: {
    skip: 10,
    limit: 100,
  },
})
```

### Documentation/References

To help you get the most out of this library, we've prepared reference documentation, tutorials and other examples that will help you learn and understand how to use this library.

### Configuration

The `createClient` method supports several options you may set to achieve the expected behavior:

```
const digi = createClient({
  ... your con config here....\
})
```

```
/** Access Token or an async function that returns Access Token */
accessToken: string | (() => Promise<string>);
/**
 * Requests will be made over http instead of the default https
 * @default false
 */
insecure?: boolean;
/**
 * API host
 */
host?: string;
/**
 * direct file upload host
 * @default upload.digicommercegroup.com
 */
hostUpload?: string;
/** HTTP agent for node */
httpAgent?: AxiosRequestConfig['httpAgent'];
/** HTTPS agent for node */
httpsAgent?: AxiosRequestConfig['httpsAgent'];
/** Axios adapter to handle requests */
adapter?: AxiosRequestConfig['adapter'];
/** Axios proxy config */
proxy?: AxiosRequestConfig['proxy'];
/** Gets called on every request triggered by the SDK, takes the axios request config as an argument */
requestLogger?: DefaultOptions['requestLogger'];
/** Gets called on every response, takes axios response object as an argument */
responseLogger?: DefaultOptions['responseLogger'];
/** Request interceptor */
onBeforeRequest?: (value: AxiosRequestConfig) => AxiosRequestConfig | Promise<AxiosRequestConfig>;
/** Error handler */
onError?: (error: any) => any;
/** A log handler function to process given log messages & errors. Receives the log level (error, warning & info) and the actual log data (Error object or string). */
logHandler?: DefaultOptions['logHandler'];
/** Optional additional headers */
headers?: AxiosRequestHeaders;
defaultHostname?: string;
/**
 * If we should retry on errors and 429 rate limit exceptions
 * @default true
 */
retryOnError?: boolean;
/**
 * Optional number of retries before failure
 * @default 5
 */
retryLimit?: number;
/**
 * Optional number of milliseconds before the request times out.
 * @default 30000
 */
timeout?: number;
basePath?: string;
baseURL?: string;
/**
 * Optional maximum content length in bytes
 * @default 1073741824 i.e 1GB
 */
maxContentLength?: number;
/**
 * Optional maximum body length in bytes
 * @default 1073741824 i.e 1GB
 */
maxBodyLength?: number;
/**
 * Optional maximum number of requests per second (rate-limit)
 * @desc should represent the max of your current plan's rate limit
 * @default 0 = no throttling
 * @param 1-30 (fixed number of limit), 'auto' (calculated limit based on current tier), '0%' - '100%' (calculated % limit based on tier)
 */
throttle?: 'auto' | string | number;
/**
 * Optional how often the current request has been retried
 * @default 0
 */
attempt?: number;
```

### How to create new endpoints

SDK Folder structure:

```
- src
    |- adapters
      |- endpoints => Where we put all endpoints
			|...
    |- ...
    |- commonTypes.ts => Where we define endpoint types
    |- createClient.ts => Where we define client types
		|...
```

**Example**: Define the `Order` endpoints (see the code bellow)
Define types in `commonTypes.ts`

```
=> commonTypes.ts
export type MR**Action**s = {
	...
	Order: {
    get: {
      params: { id: string }
      return: EntryProps<Order>
    }
    getMany: {
      params: QueryParams<{ account: string }>
      return: EntryProps<Orders, true>
    }
    create: {
      payload: CreateOrderProps
      return: EntryProps<Order>
    }
  }
	...
}

type MRInternal<UA extends boolean> = {
	...
  (opts: MROpts<'Order', 'get', UA>): MRReturn<'Order', 'get'>;
  (opts: MROpts<'Order', 'getMany', UA>): MRReturn<'Order', 'getMany'>;
  (opts: MROpts<'Order', 'create', UA>): MRReturn<'Order', 'create'>;
	...
}

export type ClientAPI = {
	...
  order: {
    get(params: { id: string }): Promise<EntryProps<Order>>;
    getMany(params: QueryParams<{ account: string }>): Promise<EntryProps<Orders, true>>;
    create(rawData: CreateOrderProps): Promise<EntryProps<Order>>;
  }
	...
}
```

Define types in `createClient.ts`

```
=> createClient.ts
const createPlainClient = (makeRequest: MakeRequest): ClientAPI => {
	...
	return{
		order: {
      get: wrap(wrapParams, 'Order', 'get'),
      getMany: wrap(wrapParams, 'Order', 'getMany'),
      create: wrap(wrapParams, 'Order', 'create'),
    },
	}
	...
}
```

Define endpoints in `/adapters/order.ts`

```
import { AxiosRequestHeaders } from 'axios';
import { EntryProps, KeyValueMap, QueryParams } from '../../commonTypes';
import { CreateOrderProps, RestEndpoint } from './types';
import { AxiosInstance } from '../../commonTypes';
import * as raw from './raw';

export const get: RestEndpoint<'Order', 'get'> = <
  T extends KeyValueMap = KeyValueMap
>(
  http: AxiosInstance,
  params: { id: string },
  headers?: AxiosRequestHeaders
) => {
  return raw.get<EntryProps<T>>(http, `/orders/${params.id}`, {
    headers: { ...headers },
  });
};

export const getMany: RestEndpoint<'Order', 'getMany'> = <
  T extends KeyValueMap = KeyValueMap
>(
  http: AxiosInstance,
  params: QueryParams<{ account: string }>,
  headers?: AxiosRequestHeaders
) => {
  return raw.get<EntryProps<T, true>>(http, `/orders`, {
    params: params.query,
    headers: { ...headers },
  });
};

export const create: RestEndpoint<'Order', 'create'> = <
  T extends KeyValueMap = KeyValueMap
>(
  http: AxiosInstance,
  rawData: CreateOrderProps,
  headers?: AxiosRequestHeaders
) => {
  return raw.post<EntryProps<T>>(http, `/orders`, rawData, {
    headers: { ...headers },
  });
};
```

Test your endpoints:

```
// create order
const data = await digi.order.create(payload)

// get order detail
const data = await digi.order.get({ id })

// get orders
const data = await digi.order.getMany({ query: { account: id } })
```

# References

- [React Pattern](https://javascriptpatterns.vercel.app/patterns/react-patterns/compound-pattern)
- [React hook form advanced](https://react-hook-form.com/advanced-usage/#AccessibilityA11y)
