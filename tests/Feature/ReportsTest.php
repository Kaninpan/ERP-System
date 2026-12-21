<?php

use App\Models\Team;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('team reports summarize team data and recent stock movements', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $category = $team->categories()->create(['name' => 'Office']);
    $product = $team->products()->create([
        'category_id' => $category->id,
        'sku' => 'REPORT-001',
        'name' => 'Notebook',
        'unit' => 'pcs',
        'cost_price' => 12.5,
        'sale_price' => 20,
        'stock_quantity' => 4,
        'is_active' => true,
    ]);
    $team->products()->create([
        'sku' => 'REPORT-002',
        'name' => 'Pen',
        'unit' => 'pcs',
        'cost_price' => 5,
        'sale_price' => 10,
        'stock_quantity' => 0,
        'is_active' => true,
    ]);
    $product->stockMovements()->create([
        'team_id' => $team->id,
        'user_id' => $user->id,
        'type' => 'receipt',
        'quantity' => 4,
        'note' => 'Opening stock',
    ]);

    $this->actingAs($user)
        ->get(route('reports.index', $team->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('reports/index')
            ->where('summary.productCount', 2)
            ->where('summary.categoryCount', 1)
            ->where('summary.memberCount', 1)
            ->where('summary.inStockCount', 1)
            ->where('summary.outOfStockCount', 1)
            ->where('summary.inventoryValue', 50)
            ->has('movements', 1)
            ->where('movements.0.productName', 'Notebook')
            ->where('movements.0.userName', $user->name),
        );
});

test('reports only include data for a team the user belongs to', function () {
    $user = User::factory()->create();
    $foreignTeam = Team::factory()->create();

    $this->actingAs($user)
        ->get(route('reports.index', $foreignTeam->slug))
        ->assertForbidden();
});
