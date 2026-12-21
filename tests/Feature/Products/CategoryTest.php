<?php

use App\Enums\TeamRole;
use App\Models\Category;
use App\Models\Team;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('team members only see categories belonging to their team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $otherTeam = Team::factory()->create();
    $category = $team->categories()->create(['name' => 'Furniture']);
    $otherTeam->categories()->create(['name' => 'Private']);

    $this->actingAs($user)
        ->get(route('categories.index', $team->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('categories/index')
            ->has('categories.data', 1)
            ->where('categories.data.0.id', $category->id)
            ->where('canManageCategories', true),
        );
});

test('team owners can create update and delete categories', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;

    $this->actingAs($user)
        ->post(route('categories.store', $team->slug), [
            'name' => 'Furniture',
            'description' => 'Office furniture',
        ])
        ->assertRedirect(route('categories.index', $team->slug));

    $category = Category::query()->where('team_id', $team->id)->firstOrFail();

    $this->put(route('categories.update', [$team->slug, $category->id]), [
        'name' => 'Office furniture',
        'description' => 'Updated description',
    ])->assertRedirect(route('categories.index', $team->slug));

    $product = $team->products()->create([
        'category_id' => $category->id,
        'sku' => 'DESK-001',
        'name' => 'Office desk',
        'unit' => 'pcs',
        'cost_price' => 20,
        'sale_price' => 35,
        'is_active' => true,
    ]);

    $this->delete(route('categories.destroy', [$team->slug, $category->id]))
        ->assertRedirect(route('categories.index', $team->slug));

    $this->assertDatabaseMissing('categories', ['id' => $category->id]);
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'category_id' => null,
    ]);
});

test('team members can view but cannot manage categories', function () {
    $owner = User::factory()->create();
    $member = User::factory()->create();
    $team = $owner->currentTeam;
    $team->members()->attach($member, ['role' => TeamRole::Member->value]);

    $this->actingAs($member)
        ->get(route('categories.index', $team->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('canManageCategories', false),
        );

    $this->get(route('categories.create', $team->slug))->assertForbidden();
    $this->post(route('categories.store', $team->slug), [
        'name' => 'Unauthorized',
    ])->assertForbidden();
});

test('categories and product assignments are scoped to the current team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $otherTeam = Team::factory()->create();
    $foreignCategory = $otherTeam->categories()->create(['name' => 'Private']);

    $this->actingAs($user)
        ->get(route('categories.edit', [$team->slug, $foreignCategory->id]))
        ->assertNotFound();

    $this->from(route('products.create', $team->slug))
        ->post(route('products.store', $team->slug), [
            'sku' => 'INVALID-CATEGORY',
            'name' => 'Invalid product',
            'category_id' => $foreignCategory->id,
            'unit' => 'pcs',
            'cost_price' => '1.00',
            'sale_price' => '2.00',
            'is_active' => '1',
        ])
        ->assertSessionHasErrors('category_id');

    $this->assertDatabaseMissing('products', [
        'team_id' => $team->id,
        'sku' => 'INVALID-CATEGORY',
    ]);
});

test('category names must be unique within a team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $team->categories()->create(['name' => 'Furniture']);

    $this->actingAs($user)
        ->from(route('categories.create', $team->slug))
        ->post(route('categories.store', $team->slug), [
            'name' => 'Furniture',
        ])
        ->assertSessionHasErrors('name');

    $otherTeam = Team::factory()->create();
    $otherTeam->categories()->create(['name' => 'Furniture']);
    $this->assertDatabaseHas('categories', [
        'team_id' => $otherTeam->id,
        'name' => 'Furniture',
    ]);
});

test('products can be assigned a category from their own team', function () {
    $user = User::factory()->create();
    $team = $user->currentTeam;
    $category = $team->categories()->create(['name' => 'Chairs']);

    $this->actingAs($user)
        ->post(route('products.store', $team->slug), [
            'sku' => 'CHAIR-001',
            'name' => 'Office chair',
            'category_id' => (string) $category->id,
            'unit' => 'pcs',
            'cost_price' => '10.00',
            'sale_price' => '20.00',
            'is_active' => '1',
        ])
        ->assertRedirect(route('products.index', $team->slug));

    $this->assertDatabaseHas('products', [
        'team_id' => $team->id,
        'sku' => 'CHAIR-001',
        'category_id' => $category->id,
    ]);

    $this->actingAs($user)
        ->get(route('products.index', $team->slug))
        ->assertInertia(fn (Assert $page) => $page
            ->where('products.data.0.categoryId', $category->id)
            ->where('products.data.0.categoryName', 'Chairs'),
        );
});
