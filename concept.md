# AfriTable

## Goals

General recipe platforms either omit African cuisine or flatten it into a single undifferentiated category, losing the distinctions between, say, Senegalese thieboudienne and Ethiopian doro wat. Even when a recipe is listed, it rarely accounts for the fact that a key ingredient — egusi, injera, cassava leaves — may not be available to a cook outside the region, and it almost never teaches anything about where the dish or its ingredients actually come from. AfriTable's goal is to make African cuisine as browsable, cookable, and understandable as any other cuisine on a modern recipe app — organized by region and country, with practical substitutions for hard-to-source ingredients — while turning that browsing into a light, playful way to learn about the continent itself: what each country grows, what it's known for, and how that connects to the food on the plate. The expected benefit is twofold — a user can find and actually cook a specific regional African dish, even without specialty ingredients, and come away knowing something real about the country it's from.

## Context

Two categories of existing product cover part of this problem, and neither covers all of it.

Dedicated African recipe apps exist, but are thin: [African Recipes: Offline Food](https://play.google.com/store/apps/details?id=com.eduven.cc.african) is a static offline recipe catalog with no substitution engine, scaling, or regional taxonomy beyond a flat list, and [African food Recipes by Congomonde](https://play.google.com/store/apps/details?id=com.congomonde.recipes) is similar — single-cuisine and content-first, with minimal search or tagging and no cultural-context layer.

General recipe platforms, by contrast, have the modern app pattern down: [Yummly, Whisk (Samsung Food), and Tasty](https://www.foodieprep.ai/blog/best-recipe-apps-2026) all offer strong search, tagging, scaling, and meal planning. But African dishes sit as a minor tag inside a global catalog, with no substitution guidance tuned to the region's ingredients and no space for cultural context.

The need, then, is for a product that has the interaction quality of the general platforms but the depth and specificity of a dedicated one — which is what this project aims to build.

## Novelty

Where dedicated African recipe apps are static content collections and general recipe apps have the interaction pattern (search, tagging, scaling) but not the depth, AfriTable combines both: the searchable, taggable, scalable recipe-app pattern applied to a single cuisine, organized by region and country rather than as one flat category, with features neither category currently offers together — substitution suggestions for ingredients that are hard to find outside Africa or diaspora communities, short cultural context notes per dish, and a playful, game-like layer (the Culinary Passport and a country-guessing quiz, below) that turns exploring the map into a way of learning what each country grows and is known for. No existing recipe app — dedicated or general — pairs regional cuisine with this kind of lightweight geography-and-agriculture teaching mechanic.

## Functionality

- **Browse by region/country** — top-level regions (West, East, North, Central, Southern Africa) drilling into individual countries or specific cuisines.
- **Recipe detail view** — ingredient list, numbered preparation steps, and serving size.
- **Serving-size scaling** — adjusting the number of servings recomputes ingredient quantities.
- **Substitution suggestions** — for ingredients that are hard to find outside the region, one or more stand-ins with a short note on how each changes the dish.
- **Cultural context notes** — a short note per recipe on the dish's origin, typical occasion, or significance.
- **Search & tagging** — search and filter by ingredient, region, diet (e.g. vegetarian), spice level, or occasion.
- **Favorites/save** — users can save recipes they want to return to.
- **Culinary Passport** — a visual map of Africa where each country "stamps" once a user has viewed or cooked a recipe from it, turning region browsing into a completion goal. Each stamp is paired with the country's signature crop or ingredient (e.g. Nigeria — yam, Ethiopia — coffee, Ghana — cocoa), so unlocking a stamp teaches a real fact about that country's agriculture, not just its food.
- **Guess-the-Country quiz** — a lightweight, optional game per dish: show the dish photo and a multiple-choice list of countries; if the guess is wrong or skipped, reveal a hint (first, the country's first letter; then, its flag); regardless of outcome, end with an answer card showing the dish, country name, flag, capital city, and signature crop/export. Flags, names, and capitals are pulled from a free public country-data source (e.g. the REST Countries API) rather than hand-typed, keeping this feature's content cost low.

## Audience

The primary audience is home cooks curious about a cuisine that's new to them, and members of the African diaspora looking to cook dishes from home. A third group falls out naturally from the playful, teaching-oriented framing: people with a general interest in geography or culture — including students or anyone using the app casually to learn something about Africa — who may never cook a recipe at all but engage with the Culinary Passport and quiz purely to explore. These groups benefit differently: a newcomer gets the cultural context and framing needed to approach an unfamiliar cuisine with confidence; a diaspora cook — who may not have a family recipe on hand for every dish — gets accurate, substitution-aware recipes that account for what's actually available where they live; and the casual/curious user gets a low-stakes, game-like way to pick up real facts about the continent's countries. The main usability goal across all three is the same: someone should be able to find a dish, understand it, and either cook it or simply learn something real from it, without needing outside knowledge the app doesn't provide.

## Challenges

- **Source accuracy** — verifying that recipes and cultural notes are correct and respectfully presented, not assumed or stereotyped, likely means sourcing from named cookbooks, community contributors, or cited sites rather than guessing.
- **Substitution data** — building a credible ingredient-substitution mapping takes real per-ingredient research, not a one-line guess.
- **Taxonomy design** — Africa spans 54 countries with overlapping regional cuisines; deciding how deep the region/country structure goes, and keeping it consistent, is a real design problem on its own.
- **Scope vs. semester length** — content volume (how many recipes, how many regions) is the most likely thing to blow up the timeline, so a concrete content cutoff needs to be set early.
- **Keeping the game layer light** — the Culinary Passport and quiz need to stay simple (multiple-choice answers, hints derived from data already on hand, facts pulled from a public API) so they add teaching value without turning into a second project. It would be easy to over-scope this into a full game engine, which isn't the goal.

## Measures

Success will be measured against both content and functionality targets:

- A minimum number of fully-detailed recipes (ingredients, steps, scaling) across a minimum number of regions — for example, at least 3 recipes each from 4+ regions — each including at least one substitution note and one cultural context note.
- Core functionality working end-to-end: browsing by region/country, search and filtering, serving-size scaling, and substitution suggestions all functioning against the full recipe set, not just a demo subset.
- Basic usability check — a handful of test users can find and follow a recipe for a dish they've never made, without external help.

## Motivation

*[This section is yours to write — a generic answer here is easy for a reader to spot, so work through it in your own words rather than reusing this text. The assignment asks specifically for: why this project is important to you, why you selected it, and how you hope/expect it will enhance your career. Prompts to work through:]*

- *Why this idea over the other directions you considered — what made it stick?*
- *Do you have a personal or family connection to African cuisine, or is the pull more about the representation gap itself?*
- *How do you hope or expect this project will enhance your career — a specific kind of engineering role, an interest in a certain area of development, a portfolio piece for a particular field?*

## Future Extensions

- User-submitted recipes with a moderation step, so the catalog can grow past what one person can source.
- Grocery-list export, grouped by which items need a specialty or diaspora grocer.
- A store-locator layer pointing to diaspora grocers that carry a given ingredient, as an alternative to substituting it.
- Multi-language recipe text for diaspora communities whose first language isn't English.

## Other (Optional)

*[Optional — use this space for anything that strengthens the proposal but doesn't fit cleanly above: e.g. early sketches or wireframes, a sample data model for a recipe record, or a short note on how you plan to source recipes responsibly (named cookbooks, community contributors, cited sites). Leave it out entirely if you don't have anything to add.]*
