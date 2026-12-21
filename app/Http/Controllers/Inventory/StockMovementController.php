<?php

namespace App\Http\Controllers\Inventory;

use App\Http\Controllers\Controller;
use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class StockMovementController extends Controller
{
    /**
     * Display the team's stock movement history with filters.
     */
    public function index(Request $request): Response
    {
        $team = $request->user()->currentTeam()->firstOrFail();
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'type' => ['nullable', Rule::in(['receipt', 'issue'])],
            'user' => [
                'nullable',
                'integer',
                Rule::exists('stock_movements', 'user_id')->where('team_id', $team->id),
            ],
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:from'],
        ]);

        $movements = StockMovement::query()
            ->where('team_id', $team->id)
            ->with(['product:id,sku,name,unit', 'user:id,name'])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->whereHas('product', function ($productQuery) use ($search) {
                    $productQuery->where(function ($productQuery) use ($search) {
                        $productQuery
                            ->whereLike('name', "%{$search}%")
                            ->orWhereLike('sku', "%{$search}%");
                    });
                });
            })
            ->when($filters['type'] ?? null, fn ($query, string $type) => $query->where('type', $type))
            ->when($filters['user'] ?? null, fn ($query, string $userId) => $query->where('user_id', $userId))
            ->when($filters['from'] ?? null, fn ($query, string $from) => $query->whereDate('created_at', '>=', $from))
            ->when($filters['to'] ?? null, fn ($query, string $to) => $query->whereDate('created_at', '<=', $to))
            ->latest('created_at')
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (StockMovement $movement) => [
                'id' => $movement->id,
                'type' => $movement->type,
                'quantity' => $movement->quantity,
                'note' => $movement->note,
                'createdAt' => $movement->created_at?->toIso8601String(),
                'product' => [
                    'sku' => $movement->product->sku,
                    'name' => $movement->product->name,
                    'unit' => $movement->product->unit,
                ],
                'userName' => $movement->user?->name ?? 'ระบบ',
            ]);

        return Inertia::render('inventory/movements', [
            'team' => [
                'name' => $team->name,
                'slug' => $team->slug,
            ],
            'filters' => [
                'search' => $filters['search'] ?? '',
                'type' => $filters['type'] ?? '',
                'user' => $filters['user'] ?? '',
                'from' => $filters['from'] ?? '',
                'to' => $filters['to'] ?? '',
            ],
            'users' => DB::table('stock_movements')
                ->join('users', 'users.id', '=', 'stock_movements.user_id')
                ->where('stock_movements.team_id', $team->id)
                ->whereNotNull('stock_movements.user_id')
                ->select('users.id', 'users.name')
                ->distinct()
                ->orderBy('users.name')
                ->get()
                ->map(fn (object $user) => [
                    'id' => $user->id,
                    'name' => $user->name,
                ]),
            'movements' => $movements,
        ]);
    }
}
