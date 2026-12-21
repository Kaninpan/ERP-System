<?php

namespace App\Http\Controllers\Products;

use App\Enums\TeamRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Products\SaveProductRequest;
use App\Models\Product;
use App\Models\Team;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display the team's products.
     */
    public function index(Request $request): Response
    {
        $team = $this->currentTeam($request);

        return Inertia::render('products/index', [
            'team' => $this->teamData($team),
            'canManageProducts' => $request->user()->teamRole($team)?->isAtLeast(TeamRole::Admin) ?? false,
            'products' => $team->products()
                ->with('category')
                ->orderBy('name')
                ->paginate(15)
                ->through(fn (Product $product) => $this->productData($product)),
        ]);
    }

    /**
     * Show the form for creating a product.
     */
    public function create(Request $request): Response
    {
        $team = $this->currentTeam($request);

        return Inertia::render('products/create', [
            'team' => $this->teamData($team),
            'categories' => $this->categoryOptions($team),
        ]);
    }

    /**
     * Store a newly created product.
     */
    public function store(SaveProductRequest $request): RedirectResponse
    {
        $team = $this->currentTeam($request);
        $team->products()->create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Product created.')]);

        return to_route('products.index', ['current_team' => $team->slug]);
    }

    /**
     * Show the form for editing a product.
     */
    public function edit(Request $request, string $currentTeam, int $product): Response
    {
        $team = $this->currentTeam($request);
        $product = $team->products()->findOrFail($product);

        return Inertia::render('products/edit', [
            'team' => $this->teamData($team),
            'product' => $this->productData($product),
            'categories' => $this->categoryOptions($team),
        ]);
    }

    /**
     * Update the specified product.
     */
    public function update(SaveProductRequest $request, string $currentTeam, int $product): RedirectResponse
    {
        $team = $this->currentTeam($request);
        $team->products()->findOrFail($product)->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Product updated.')]);

        return to_route('products.index', ['current_team' => $team->slug]);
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
     * @return array{id: int, categoryId: int|null, categoryName: string|null, sku: string, name: string, description: string|null, unit: string, costPrice: string, salePrice: string, isActive: bool}
     */
    private function productData(Product $product): array
    {
        return [
            'id' => $product->id,
            'categoryId' => $product->category_id,
            'categoryName' => $product->category?->name,
            'sku' => $product->sku,
            'name' => $product->name,
            'description' => $product->description,
            'unit' => $product->unit,
            'costPrice' => $product->cost_price,
            'salePrice' => $product->sale_price,
            'isActive' => $product->is_active,
        ];
    }

    /**
     * Get the categories available to products in the team.
     *
     * @return array<int, array{id: int, name: string}>
     */
    private function categoryOptions(Team $team): array
    {
        return $team->categories()
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn ($category) => [
                'id' => $category->id,
                'name' => $category->name,
            ])
            ->all();
    }
}
