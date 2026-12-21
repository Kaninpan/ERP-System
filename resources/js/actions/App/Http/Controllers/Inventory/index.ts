import InventoryController from './InventoryController'
import StockMovementController from './StockMovementController'

const Inventory = {
    InventoryController: Object.assign(InventoryController, InventoryController),
    StockMovementController: Object.assign(StockMovementController, StockMovementController),
}

export default Inventory