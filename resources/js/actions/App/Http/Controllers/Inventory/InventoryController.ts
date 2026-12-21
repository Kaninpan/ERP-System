import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
*/
export const index = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/{current_team?}/inventory',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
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
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
*/
index.get = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
*/
index.head = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
*/
const indexForm = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
*/
indexForm.get = (args?: { current_team?: string | number } | [current_team: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::index
* @see app/Http/Controllers/Inventory/InventoryController.php:23
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory'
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
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
*/
export const edit = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/{current_team?}/inventory/{product}/adjust',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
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
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
*/
edit.get = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
*/
edit.head = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
*/
const editForm = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
*/
editForm.get = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::edit
* @see app/Http/Controllers/Inventory/InventoryController.php:43
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/adjust'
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
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:71
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
export const store = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/{current_team?}/inventory/{product}/movements',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:71
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
store.url = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{current_team?}', parsedArgs.current_team?.toString() ?? '')
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:71
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
store.post = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:71
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
const storeForm = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:71
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
storeForm.post = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

const InventoryController = { index, edit, store }

export default InventoryController