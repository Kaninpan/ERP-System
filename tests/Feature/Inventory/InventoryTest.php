<?php

use App\Enums\TeamRole;
use App\Models\Team;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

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

test('team members can view inventory but cannot adjust stock', function () {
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
            ->where('canManageInventory', false),
        );

    $this->get(route('inventory.edit', [$team->slug, $product->id]))
        ->assertForbidden();

    $this->post(route('inventory.movements.store', [$team->slug, $product->id]), [
        'type' => 'receipt',
        'quantity' => '1',
    ])->assertForbidden();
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
