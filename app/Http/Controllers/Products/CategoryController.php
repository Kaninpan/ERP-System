<?php

namespace App\Http\Controllers\Products;

use App\Enums\TeamRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Products\SaveCategoryRequest;
use App\Models\Category;
use App\Models\Team;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    /**
     * Display the team's product categories.
     */
    public function index(Request $request): Response
    {
        $team = $this->currentTeam($request);

        return Inertia::render('categories/index', [
            'team' => $this->teamData($team),
            'canManageCategories' => $request->user()->teamRole($team)?->isAtLeast(TeamRole::Admin) ?? false,
            'categories' => $team->categories()
                ->withCount('products')
                ->orderBy('name')
                ->paginate(15)
                ->through(fn (Category $category) => $this->categoryData($category)),
        ]);
    }

    /**
     * Show the form for creating a category.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('categories/create', [
            'team' => $this->teamData($this->currentTeam($request)),
        ]);
    }

    /**
     * Store a newly created category.
     */
    public function store(SaveCategoryRequest $request): RedirectResponse
    {
        $team = $this->currentTeam($request);
        $team->categories()->create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'เพิ่มหมวดหมู่สินค้าแล้ว']);

        return to_route('categories.index', ['current_team' => $team->slug]);
    }

    /**
     * Show the form for editing a category.
     */
    public function edit(Request $request, string $currentTeam, int $category): Response
    {
        $team = $this->currentTeam($request);
        $category = $team->categories()->findOrFail($category);

        return Inertia::render('categories/edit', [
            'team' => $this->teamData($team),
            'category' => $this->categoryData($category),
        ]);
    }

    /**
     * Update the specified category.
     */
    public function update(SaveCategoryRequest $request, string $currentTeam, int $category): RedirectResponse
    {
        $team = $this->currentTeam($request);
        $team->categories()->findOrFail($category)->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'บันทึกหมวดหมู่สินค้าแล้ว']);

        return to_route('categories.index', ['current_team' => $team->slug]);
    }

    /**
     * Delete the specified category.
     */
    public function destroy(Request $request, string $currentTeam, int $category): RedirectResponse
    {
        $team = $this->currentTeam($request);
        $team->categories()->findOrFail($category)->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'ลบหมวดหมู่สินค้าแล้ว']);

        return to_route('categories.index', ['current_team' => $team->slug]);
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
     * Get the category data exposed to the page.
     *
     * @return array{id: int, name: string, description: string|null, productsCount: int}
     */
    private function categoryData(Category $category): array
    {
        return [
            'id' => $category->id,
            'name' => $category->name,
            'description' => $category->description,
            'productsCount' => $category->products_count ?? $category->products()->count(),
        ];
    }
}
