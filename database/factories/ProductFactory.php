<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\Team;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'team_id' => Team::factory(),
            'sku' => fake()->unique()->bothify('PRD-####'),
            'name' => fake()->words(3, true),
            'description' => fake()->optional()->sentence(),
            'unit' => 'pcs',
            'cost_price' => fake()->randomFloat(2, 0, 1000),
            'sale_price' => fake()->randomFloat(2, 0, 2000),
            'is_active' => true,
        ];
    }
}
