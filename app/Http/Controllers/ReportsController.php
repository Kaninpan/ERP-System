<?php

namespace App\Http\Controllers;

use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ReportsController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $team = $request->user()->currentTeam()->firstOrFail();
        $products = $team->products();

        return Inertia::render('reports/index', [
            'team' => [
                'name' => $team->name,
                'slug' => $team->slug,
            ],
            'summary' => [
                'productCount' => (clone $products)->count(),
                'categoryCount' => $team->categories()->count(),
                'memberCount' => $team->members()->count(),
                'inStockCount' => (clone $products)->where('stock_quantity', '>', 0)->count(),
                'outOfStockCount' => (clone $products)->where('stock_quantity', '<=', 0)->count(),
                'inventoryValue' => (float) (clone $products)->sum(DB::raw('stock_quantity * cost_price')),
            ],
            'movements' => StockMovement::query()
                ->where('team_id', $team->id)
                ->with(['product:id,sku,name', 'user:id,name'])
                ->latest()
                ->limit(10)
                ->get()
                ->map(fn (StockMovement $movement) => [
                    'id' => $movement->id,
                    'type' => $movement->type,
                    'quantity' => $movement->quantity,
                    'note' => $movement->note,
                    'createdAt' => $movement->created_at?->toIso8601String(),
                    'productName' => $movement->product->name,
                    'sku' => $movement->product->sku,
                    'userName' => $movement->user?->name ?? 'ระบบ',
                ]),
        ]);
    }
}
