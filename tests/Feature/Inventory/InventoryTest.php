<?php

use App\Enums\TeamRole;
use App\Models\Product;
use App\Models\Team;
use App\Models\User;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

test('team members can filter stock movement history without seeing other teams', function () {
    $owner = User::factory()->create();
    $recorder = User::factory()->create();
    $team = $owner->currentTeam;
    $team->members()->attach($recorder, ['role' => TeamRole::Member->value]);
    $product = $team->products()->create([
        'sku' => 'HISTORY-001',
        'name' => 'Printer paper',
        'unit' => 'ream',
        'cost_price' => 5,
        'sale_price' => 10,
        'is_active' => true,
    ]);
    $otherProduct = $team->products()->create([
        'sku' => 'HISTORY-002',
        'name' => 'Ink cartridge',
        'unit' => 'pcs',
        'cost_price' => 5,
        'sale_price' => 10,
        'is_active' => true,
    ]);

    $recordMovement = function (Product $product, User $user, string $type, string $date) use ($team): void {
        $movement = $product->stockMovements()->create([
            'team_id' => $team->id,
            'user_id' => $user->id,
            'type' => $type,
            'quantity' => 2,
        ]);
        $movement->created_at = Carbon::parse($date);
        $movement->save();
    };

    $recordMovement($product, $recorder, 'receipt', '2026-05-10 09:00:00');
    $recordMovement($product, $recorder, 'issue', '2026-05-10 10:00:00');
    $recordMovement($otherProduct, $recorder, 'receipt', '2026-05-10 11:00:00');
    $recordMovement($product, $owner, 'receipt', '2026-05-10 12:00:00');

    $foreignTeam = Team::factory()->create();
    $foreignProduct = $foreignTeam->products()->create([
        'sku' => 'HISTORY-003',
        'name' => 'Printer paper',
        'unit' => 'ream',
        'cost_price' => 5,
        'sale_price' => 10,
        'is_active' => true,
    ]);
    $foreignProduct->stockMovements()->create([
        'team_id' => $foreignTeam->id,
        'user_id' => $owner->id,
        'type' => 'receipt',
        'quantity' => 2,
    ]);

    $query = http_build_query([
        'search' => 'paper',
        'type' => 'receipt',
        'user' => $recorder->id,
        'from' => '2026-05-10',
        'to' => '2026-05-10',
    ]);

    $this->actingAs($recorder)
        ->get(route('inventory.movements.index', $team->slug).'?'.$query)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('inventory/movements')
            ->where('filters.search', 'paper')
            ->where('filters.type', 'receipt')
            ->where('filters.user', (string) $recorder->id)
            ->has('users', 2)
            ->has('movements.data', 1)
            ->where('movements.data.0.product.name', 'Printer paper')
            ->where('movements.data.0.userName', $recorder->name)
            ->where('movements.total', 1),
        );
});

test('stock movement history preserves filters across pages', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $product = $team->products()->create([
        'sku' => 'HISTORY-004',
        'name' => 'Packing tape',
        'unit' => 'roll',
        'cost_price' => 1,
        'sale_price' => 2,
        'is_active' => true,
    ]);

    foreach (range(1, 21) as $quantity) {
        $product->stockMovements()->create([
            'team_id' => $team->id,
            'user_id' => $user->id,
            'type' => 'receipt',
            'quantity' => $quantity,
        ]);
    }

    $this->actingAs($user)
        ->get(route('inventory.movements.index', $team->slug).'?'.http_build_query([
            'type' => 'receipt',
            'page' => 2,
        ]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('filters.type', 'receipt')
            ->where('movements.current_page', 2)
            ->where('movements.total', 21)
            ->has('movements.data', 1)
            ->where('movements.next_page_url', null),
        );
});

test('stock movement history accepts a single date boundary', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;

    foreach (['from', 'to'] as $boundary) {
        $this->actingAs($user)
            ->get(route('inventory.movements.index', $team->slug).'?'.$boundary.'=2026-05-10')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where("filters.{$boundary}", '2026-05-10'),
            );
    }
});

test('team admins can receive and issue stock with movement history', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $product = $team->products()->create([
        'sku' => 'STOCK-001',
        'name' => 'Storage box',
        'unit' => 'pcs',
        'cost_price' => 5,
        'sale_price' => 10,
        'is_active' => true,
    ]);

    $this->actingAs($user)
        ->post(route('inventory.movements.store', [$team->slug, $product->id]), [
            'type' => 'receipt',
            'quantity' => '10',
            'note' => 'Initial delivery',
        ])
        ->assertRedirect(route('inventory.index', $team->slug));

    $this->post(route('inventory.movements.store', [$team->slug, $product->id]), [
        'type' => 'issue',
        'quantity' => '3',
        'note' => 'Order fulfillment',
    ])->assertRedirect(route('inventory.index', $team->slug));

    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_quantity' => '7.000',
    ]);
    $this->assertDatabaseCount('stock_movements', 2);
    $this->assertDatabaseHas('stock_movements', [
        'team_id' => $team->id,
        'product_id' => $product->id,
        'user_id' => $user->id,
        'type' => 'issue',
        'quantity' => '3.000',
        'note' => 'Order fulfillment',
    ]);

    $this->get(route('inventory.edit', [$team->slug, $product->id]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('inventory/adjust')
            ->where('product.stockQuantity', '7.000')
            ->has('movements', 2),
        );
});

test('stock cannot be issued beyond the available balance', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $product = $team->products()->create([
        'sku' => 'STOCK-002',
        'name' => 'Paper',
        'unit' => 'ream',
        'cost_price' => 1,
        'sale_price' => 2,
        'is_active' => true,
    ]);

    $this->actingAs($user)
        ->from(route('inventory.edit', [$team->slug, $product->id]))
        ->post(route('inventory.movements.store', [$team->slug, $product->id]), [
            'type' => 'receipt',
            'quantity' => '1.5',
        ])
        ->assertSessionHasErrors('quantity');

    $this->post(route('inventory.movements.store', [$team->slug, $product->id]), [
        'type' => 'receipt',
        'quantity' => '1',
    ])
        ->assertRedirect();

    $this->from(route('inventory.edit', [$team->slug, $product->id]))
        ->post(route('inventory.movements.store', [$team->slug, $product->id]), [
            'type' => 'issue',
            'quantity' => '2',
        ])
        ->assertSessionHasErrors('quantity');

    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_quantity' => '1.000',
    ]);
    $this->assertDatabaseCount('stock_movements', 1);
});

test('team members can receive and issue stock with movement history', function () {
    $owner = User::factory()->create();
    $member = User::factory()->create();
    $team = $owner->currentTeam;
    $team->members()->attach($member, ['role' => TeamRole::Member->value]);
    $product = $team->products()->create([
        'sku' => 'STOCK-003',
        'name' => 'Tape',
        'unit' => 'roll',
        'cost_price' => 1,
        'sale_price' => 2,
        'is_active' => true,
    ]);

    $this->actingAs($member)
        ->get(route('inventory.index', $team->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('canRecordStockMovements', true)
            ->where('canCreateProducts', false),
        );

    $this->get(route('inventory.edit', [$team->slug, $product->id]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('inventory/adjust'),
        );

    $this->post(route('inventory.movements.store', [$team->slug, $product->id]), [
        'type' => 'receipt',
        'quantity' => '5',
    ])->assertRedirect(route('inventory.index', $team->slug));

    $this->post(route('inventory.movements.store', [$team->slug, $product->id]), [
        'type' => 'issue',
        'quantity' => '2',
        'note' => 'Member issue',
    ])->assertRedirect(route('inventory.index', $team->slug));

    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_quantity' => '3.000',
    ]);
    $this->assertDatabaseHas('stock_movements', [
        'team_id' => $team->id,
        'product_id' => $product->id,
        'user_id' => $member->id,
        'type' => 'issue',
        'quantity' => '2.000',
        'note' => 'Member issue',
    ]);
});

test('inventory does not expose products from another team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $otherTeam = Team::factory()->create();
    $foreignProduct = $otherTeam->products()->create([
        'sku' => 'FOREIGN-001',
        'name' => 'Foreign product',
        'unit' => 'pcs',
        'cost_price' => 1,
        'sale_price' => 2,
        'is_active' => true,
    ]);

    $this->actingAs($user)
        ->get(route('inventory.index', $team->slug))
        ->assertInertia(fn (Assert $page) => $page
            ->has('products.data', 0),
        );

    $this->get(route('inventory.edit', [$team->slug, $foreignProduct->id]))
        ->assertNotFound();
});
