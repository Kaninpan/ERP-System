import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
export const index = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/{current_team?}/products',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
index.url = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { current_team: args }
    }

    if (Array.isArray(args)) {
        args = {
            current_team: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "current_team",
    ])

    const parsedArgs = {
        current_team: args?.current_team ?? '$currentTeam',
    }

    return index.definition.url
            .replace('{current_team?}', parsedArgs.current_team?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
index.get = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
index.head = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
const indexForm = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
indexForm.get = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::index
* @see app/Http/Controllers/Products/ProductController.php:20
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
indexForm.head = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
export const create = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/{current_team?}/products/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
create.url = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { current_team: args }
    }

    if (Array.isArray(args)) {
        args = {
            current_team: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "current_team",
    ])

    const parsedArgs = {
        current_team: args?.current_team ?? '$currentTeam',
    }

    return create.definition.url
            .replace('{current_team?}', parsedArgs.current_team?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
create.get = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
create.head = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
const createForm = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
createForm.get = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::create
* @see app/Http/Controllers/Products/ProductController.php:37
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/create'
*/
createForm.head = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
export const edit = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/{current_team?}/products/{product}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
edit.url = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            current_team: args[0],
            product: args[1],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "current_team",
    ])

    const parsedArgs = {
        current_team: args.current_team ?? '$currentTeam',
        product: args.product,
    }

    return edit.definition.url
            .replace('{current_team?}', parsedArgs.current_team?.toString() ?? '')
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
edit.get = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
edit.head = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
const editForm = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
editForm.get = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Products\ProductController::edit
* @see app/Http/Controllers/Products/ProductController.php:60
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}/edit'
*/
editForm.head = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\Products\ProductController::store
* @see app/Http/Controllers/Products/ProductController.php:47
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
export const store = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/{current_team?}/products',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Products\ProductController::store
* @see app/Http/Controllers/Products/ProductController.php:47
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
store.url = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { current_team: args }
    }

    if (Array.isArray(args)) {
        args = {
            current_team: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "current_team",
    ])

    const parsedArgs = {
        current_team: args?.current_team ?? '$currentTeam',
    }

    return store.definition.url
            .replace('{current_team?}', parsedArgs.current_team?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Products\ProductController::store
* @see app/Http/Controllers/Products/ProductController.php:47
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
store.post = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Products\ProductController::store
* @see app/Http/Controllers/Products/ProductController.php:47
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
const storeForm = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Products\ProductController::store
* @see app/Http/Controllers/Products/ProductController.php:47
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products'
*/
storeForm.post = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Products\ProductController::update
* @see app/Http/Controllers/Products/ProductController.php:74
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}'
*/
export const update = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/{current_team?}/products/{product}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Products\ProductController::update
* @see app/Http/Controllers/Products/ProductController.php:74
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}'
*/
update.url = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            current_team: args[0],
            product: args[1],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "current_team",
    ])

    const parsedArgs = {
        current_team: args.current_team ?? '$currentTeam',
        product: args.product,
    }

    return update.definition.url
            .replace('{current_team?}', parsedArgs.current_team?.toString() ?? '')
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Products\ProductController::update
* @see app/Http/Controllers/Products/ProductController.php:74
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}'
*/
update.put = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Products\ProductController::update
* @see app/Http/Controllers/Products/ProductController.php:74
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}'
*/
const updateForm = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Products\ProductController::update
* @see app/Http/Controllers/Products/ProductController.php:74
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/products/{product}'
*/
updateForm.put = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const products = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    edit: Object.assign(edit, edit),
    store: Object.assign(store, store),
    update: Object.assign(update, update),
}

export default products