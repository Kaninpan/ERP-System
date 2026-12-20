<?php

use App\Enums\TeamRole;
use App\Models\Product;
use App\Models\Team;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when visiting products', function () {
    $user = User::factory()->create();

    $response = $this->get(route('products.index', $user->currentTeam->slug));

    $response->assertRedirect(route('login'));
});

test('team members only see products belonging to their team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $otherTeam = Team::factory()->create();

    $team->products()->create([
        'sku' => 'OWN-001',
        'name' => 'Team product',
        'unit' => 'pcs',
        'cost_price' => 10,
        'sale_price' => 15,
        'is_active' => true,
    ]);

    $otherTeam->products()->create([
        'sku' => 'OTHER-001',
        'name' => 'Other team product',
        'unit' => 'pcs',
        'cost_price' => 10,
        'sale_price' => 15,
        'is_active' => true,
    ]);

    $response = $this
        ->actingAs($user)
        ->get(route('products.index', $team->slug));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('products/index')
        ->has('products.data', 1)
        ->where('products.data.0.sku', 'OWN-001')
        ->where('team.slug', $team->slug),
    );
});

test('team owners can create and update products', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $productData = [
        'sku' => 'CHAIR-001',
        'name' => 'Office chair',
        'description' => 'Ergonomic chair',
        'unit' => 'pcs',
        'cost_price' => '45.50',
        'sale_price' => '79.90',
        'is_active' => '1',
    ];

    $this->actingAs($user)
        ->post(route('products.store', $team->slug), $productData)
        ->assertRedirect(route('products.index', $team->slug));

    $product = Product::query()->where('team_id', $team->id)->firstOrFail();

    $this->assertSame('45.50', $product->cost_price);

    $this->actingAs($user)
        ->put(route('products.update', [$team->slug, $product->id]), [
            ...$productData,
            'name' => 'Office chair - updated',
            'is_active' => '0',
        ])
        ->assertRedirect(route('products.index', $team->slug));

    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'team_id' => $team->id,
        'name' => 'Office chair - updated',
        'is_active' => false,
    ]);
});

test('a team member cannot create products', function () {
    $owner = User::factory()->create();
    $member = User::factory()->create();
    $team = $owner->currentTeam;
    $team->members()->attach($member, ['role' => TeamRole::Member->value]);

    $this->actingAs($member)
        ->get(route('products.index', $team->slug))
        ->assertInertia(fn (Assert $page) => $page
            ->where('canManageProducts', false),
        );

    $this->get(route('products.create', $team->slug))
        ->assertForbidden();

    $response = $this->post(route('products.store', $team->slug), [
        'sku' => 'MEMBER-001',
        'name' => 'Unauthorized product',
        'unit' => 'pcs',
        'cost_price' => '0.00',
        'sale_price' => '0.00',
        'is_active' => '1',
    ]);

    $response->assertForbidden();
    $this->assertDatabaseMissing('products', [
        'team_id' => $team->id,
        'sku' => 'MEMBER-001',
    ]);
});

test('team members cannot edit products belonging to another team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $otherTeam = Team::factory()->create();
    $product = $otherTeam->products()->create([
        'sku' => 'PRIVATE-001',
        'name' => 'Private product',
        'unit' => 'pcs',
        'cost_price' => 10,
        'sale_price' => 15,
        'is_active' => true,
    ]);

    $this->actingAs($user)
        ->get(route('products.edit', [$team->slug, $product->id]))
        ->assertNotFound();
});

test('product sku must be unique within its team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $team->products()->create([
        'sku' => 'DUPLICATE-001',
        'name' => 'Existing product',
        'unit' => 'pcs',
        'cost_price' => 1,
        'sale_price' => 2,
        'is_active' => true,
    ]);

    $response = $this->actingAs($user)
        ->from(route('products.create', $team->slug))
        ->post(route('products.store', $team->slug), [
            'sku' => 'DUPLICATE-001',
            'name' => 'Duplicate product',
            'unit' => 'pcs',
            'cost_price' => '1.00',
            'sale_price' => '2.00',
            'is_active' => '1',
        ]);

    $response->assertSessionHasErrors('sku');
});
