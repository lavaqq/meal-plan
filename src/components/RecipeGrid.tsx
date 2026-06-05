import { useState, useMemo } from 'react';
import type { Recipe } from '@/lib/data';
import RecipeCard from './RecipeCard';

const FILTER_LABELS: Record<string, string> = {
  all:        'All',
  chicken:    '🐔 Chicken',
  beef:       '🥩 Beef',
  fish:       '🐟 Fish',
  spicy:      '🌶 Spicy',
  braised:    '🍲 Braised',
  'stir-fry': '🥄 Stir-Fry',
};

const FILTER_ORDER = ['all', 'chicken', 'beef', 'fish', 'spicy', 'braised', 'stir-fry'];

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [active, setActive] = useState('all');

  const displayed = useMemo(
    () => active === 'all' ? recipes : recipes.filter(r => r.tags.includes(active)),
    [recipes, active]
  );

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTER_ORDER.map(key => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
              active === key
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            {FILTER_LABELS[key]}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-sm text-muted-foreground mb-6">
        {displayed.length} recipe{displayed.length !== 1 ? 's' : ''}
      </p>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayed.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
