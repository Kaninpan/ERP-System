<?php

namespace App\Http\Controllers\Inventory;

use App\Enums\TeamRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Inventory\SaveStockMovementRequest;
use App\Models\Product;
use App\Models\StockMovement;
use App\Models\Team;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class InventoryController extends Controller
{
    /**
     * Display products and their current stock levels.
     */
    public function index(Request $request): Response
    {
        $team = $this->currentTeam($request);
        $role = $request->user()->teamRole($team);

        return Inertia::render('inventory/index', [
            'team' => $this->teamData($team),
            'canRecordStockMovements' => $role?->isAtLeast(TeamRole::Member) ?? false,
            'canCreateProducts' => $role?->isAtLeast(TeamRole::Admin) ?? false,
            'products' => $team->products()
                ->with('category')
                ->orderBy('name')
                ->paginate(15)
                ->through(fn (Product $product) => $this->productData($product)),
        ]);
    }

    /**
     * Show the stock adjustment form and recent movements.
     */
    public function edit(Request $request, string $currentTeam, int $product): Response
    {
        $team = $this->currentTeam($request);
        $product = $team->products()->findOrFail($product);

        return Inertia::render('inventory/adjust', [
            'team' => $this->teamData($team),
            'product' => $this->productData($product),
            'movements' => $product->stockMovements()
                ->with('user')
                ->latest()
                ->limit(20)
                ->get()
                ->map(fn (StockMovement $movement) => [
                    'id' => $movement->id,
                    'type' => $movement->type,
                    'quantity' => $movement->quantity,
                    'note' => $movement->note,
                    'createdAt' => $movement->created_at?->toIso8601String(),
                    'userName' => $movement->user->name ?? 'ระบบ',
                ])
                ->all(),
        ]);
    }

    /**
     * Record a receipt or issue and update stock atomically.
     */
    public function store(
        SaveStockMovementRequest $request,
        string $currentTeam,
        int $product,
    ): RedirectResponse {
        $team = $this->currentTeam($request);
        $data = $request->validated();

        DB::transaction(function () use ($request, $team, $product, $data) {
            $stockProduct = $team->products()
                ->whereKey($product)
                ->lockForUpdate()
                ->firstOrFail();

            if ($data['type'] === 'issue') {
                $updated = $team->products()
                    ->whereKey($product)
                    ->where('stock_quantity', '>=', $data['quantity'])
                    ->decrement('stock_quantity', $data['quantity']);

                if ($updated !== 1) {
                    throw ValidationException::withMessages([
                        'quantity' => 'จำนวนคงเหลือไม่เพียงพอสำหรับการเบิก',
                    ]);
                }
            } else {
                $stockProduct->increment('stock_quantity', $data['quantity']);
            }

            $stockProduct->stockMovements()->create([
                'team_id' => $team->id,
                'user_id' => $request->user()->id,
                'type' => $data['type'],
                'quantity' => $data['quantity'],
                'note' => $data['note'] ?? null,
            ]);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'บันทึกการเคลื่อนไหวสินค้าแล้ว']);

        return to_route('inventory.index', ['current_team' => $team->slug]);
    }

    /**
     * Get the authenticated user's current team.
     */
    private function currentTeam(Request $request): Team
    {
        return $request->user()->currentTeam()->firstOrFail();
    }

    /**
     * Get the team data exposed to the page.
     *
     * @return array{name: string, slug: string}
     */
    private function teamData(Team $team): array
    {
        return [
            'name' => $team->name,
            'slug' => $team->slug,
        ];
    }

    /**
     * Get the product data exposed to the page.
     *
     * @return array{id: int, sku: string, name: string, unit: string, stockQuantity: string, categoryName: string|null}
     */
    private function productData(Product $product): array
    {
        return [
            'id' => $product->id,
            'sku' => $product->sku,
            'name' => $product->name,
            'unit' => $product->unit,
            'stockQuantity' => $product->stock_quantity,
            'categoryName' => $product->category?->name,
        ];
    }
}
