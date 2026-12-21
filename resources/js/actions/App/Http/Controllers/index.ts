import DashboardController from './DashboardController'
import Products from './Products'
import Inventory from './Inventory'
import Teams from './Teams'
import Settings from './Settings'

const Controllers = {
    DashboardController: Object.assign(DashboardController, DashboardController),
    Products: Object.assign(Products, Products),
    Inventory: Object.assign(Inventory, Inventory),
    Teams: Object.assign(Teams, Teams),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers