import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:69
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
* @see app/Http/Controllers/Inventory/InventoryController.php:69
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
* @see app/Http/Controllers/Inventory/InventoryController.php:69
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
store.post = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:69
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
const storeForm = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Inventory\InventoryController::store
* @see app/Http/Controllers/Inventory/InventoryController.php:69
* @param current_team - Default: '$currentTeam'
* @route '/{current_team?}/inventory/{product}/movements'
*/
storeForm.post = (args: { current_team?: string | number, product: string | number } | [current_team: string | number, product: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

const movements = {
    store: Object.assign(store, store),
}

export default movements