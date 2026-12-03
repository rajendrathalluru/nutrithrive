import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Check, ChefHat, Lightbulb, Snowflake, UtensilsCrossed, X } from 'lucide-react';
import { SeasonalRecipe, WINTER_SEASONAL_RECIPES } from '../data/seasonalRecipes';

interface SeasonalRecipesSectionProps {
  onStartChat?: () => void;
}

const SeasonalRecipesSection: React.FC<SeasonalRecipesSectionProps> = ({ onStartChat }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<SeasonalRecipe | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedRecipe) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedRecipe(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedRecipe]);

  const openRecipe = (recipe: SeasonalRecipe, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedRecipe(recipe);
  };

  const toggleIngredient = (key: string) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="seasonal-highlights"
      className="home-seasonal home-container"
      aria-labelledby="home-seasonal-heading"
    >
      <div className="home-seasonal-header">
        <div>
          <p className="home-eyebrow">
            <Snowflake size={13} strokeWidth={1.8} aria-hidden="true" className="home-seasonal-flake" />
            Winter seasonal highlight
          </p>
          <h2 id="home-seasonal-heading">
            Cozy, nourishing plates<br />
            <em>for the season.</em>
          </h2>
        </div>
        <p className="home-seasonal-subtitle">
          Three handpicked winter recipes rich in whole grains, vegetables, and plant-forward flavor—ready to cook tonight or customize in chat.
        </p>
      </div>

      <div className="home-seasonal-grid">
        {WINTER_SEASONAL_RECIPES.map(recipe => (
          <article key={recipe.id} className="home-seasonal-card">
            <div className="home-seasonal-media">
              <img
                src={recipe.image}
                alt={recipe.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <div className="home-seasonal-media-overlay" aria-hidden="true" />
              <div className="home-seasonal-badges">
                <span className={`home-difficulty-pill home-difficulty-${recipe.difficultyTone}`}>
                  <ChefHat size={12} aria-hidden="true" />
                  {recipe.difficulty}
                </span>
                <span className="home-yield-pill">{recipe.servingsLabel}</span>
              </div>
              <span className="home-seasonal-img-note">AI-created image</span>
            </div>

            <div className="home-seasonal-body">
              <p className="home-seasonal-source">{recipe.source}</p>
              <h3>{recipe.title}</h3>
              <p className="home-seasonal-summary">{recipe.summary}</p>

              <div className="home-seasonal-tags" aria-label="Recipe highlights">
                {recipe.highlights.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="home-seasonal-footer">
                <span className="home-seasonal-meta">
                  <UtensilsCrossed size={13} aria-hidden="true" />
                  {recipe.directions.length} steps
                </span>
                <button
                  type="button"
                  className="home-seasonal-cta"
                  onClick={event => openRecipe(recipe, event.currentTarget)}
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>View recipe</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedRecipe && (
        <div
          className="home-recipe-modal-backdrop"
          role="presentation"
          onClick={event => {
            if (event.target === event.currentTarget) setSelectedRecipe(null);
          }}
        >
          <div
            className="home-recipe-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="seasonal-modal-title"
          >
            <div className="home-recipe-modal-hero">
              <img src={selectedRecipe.image} alt={selectedRecipe.imageAlt} />
              <div className="home-recipe-modal-hero-scrim" aria-hidden="true" />
              <button
                ref={closeButtonRef}
                type="button"
                className="home-recipe-modal-close"
                aria-label="Close recipe"
                onClick={() => setSelectedRecipe(null)}
              >
                <X size={19} aria-hidden="true" />
              </button>
              <div className="home-recipe-modal-hero-copy">
                <div className="home-recipe-modal-pills">
                  <span className="home-modal-season-pill">
                    <Snowflake size={12} aria-hidden="true" />
                    {selectedRecipe.seasonLabel}
                  </span>
                  <span className={`home-difficulty-pill home-difficulty-${selectedRecipe.difficultyTone}`}>
                    <ChefHat size={12} aria-hidden="true" />
                    Difficulty: {selectedRecipe.difficulty}
                  </span>
                  <span className="home-yield-pill">{selectedRecipe.servingsLabel}</span>
                </div>
                <h2 id="seasonal-modal-title">{selectedRecipe.title}</h2>
                <p className="home-recipe-modal-source">Recipe provided by {selectedRecipe.source}</p>
              </div>
            </div>

            <div className="home-recipe-modal-content">
              <div className="home-recipe-modal-ingredients">
                <div className="home-modal-col-heading">
                  <h3>Ingredients</h3>
                  <small>Tap items to check off as you prep</small>
                </div>
                {selectedRecipe.ingredientGroups.map((group, groupIndex) => (
                  <div key={group.heading || groupIndex} className="home-ingredient-group">
                    {group.heading && <h4>{group.heading}</h4>}
                    <ul>
                      {group.items.map((item, itemIndex) => {
                        const key = `${selectedRecipe.id}-${groupIndex}-${itemIndex}`;
                        const isChecked = Boolean(checkedItems[key]);
                        return (
                          <li key={key}>
                            <label className={isChecked ? 'is-checked' : ''}>
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleIngredient(key)}
                              />
                              <span className="home-checkbox-box" aria-hidden="true">
                                {isChecked && <Check size={11} strokeWidth={2.5} />}
                              </span>
                              <span>{item}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}

                {selectedRecipe.tips && selectedRecipe.tips.length > 0 && (
                  <div className="home-recipe-modal-tips">
                    <h4>
                      <Lightbulb size={14} aria-hidden="true" />
                      Kitchen tips
                    </h4>
                    <ul>
                      {selectedRecipe.tips.map(tip => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="home-recipe-modal-directions">
                <div className="home-modal-col-heading">
                  <h3>Directions</h3>
                  <small>{selectedRecipe.directions.length} steps</small>
                </div>
                <ol>
                  {selectedRecipe.directions.map((step, idx) => (
                    <li key={idx}>
                      <span className="home-step-num" aria-hidden="true">{idx + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="home-recipe-modal-footer">
              <p>Want to adjust ingredients, texture, or seasonings?</p>
              <div className="home-recipe-modal-actions">
                <button
                  type="button"
                  className="home-modal-secondary"
                  onClick={() => setSelectedRecipe(null)}
                >
                  Close
                </button>
                {onStartChat && (
                  <button
                    type="button"
                    className="home-button home-modal-primary"
                    onClick={() => {
                      setSelectedRecipe(null);
                      onStartChat();
                    }}
                  >
                    Customize in Thrivewell <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SeasonalRecipesSection;
