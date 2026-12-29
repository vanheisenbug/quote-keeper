## To properly solve this, I have to picture out how my entire app starts

1. on page load, the app needs to render one random quote so random-quote-controller
2. Then it needs to render my toolbar UI generated via JS
3. It then loads the pagination UI generated via JS
4. Then it renders the quote table which renders active quotes/trashed quotes and button UIs

Before any of the 4 renders above, it needs to consume an actual quote record
So I need to have a way to give all of these controllers access to quote-record

# Right now, my Views have no imports except for 2:

1. table-view
2. toolbar-view

They both depend on the utility modules (checker, node-builder, and formatter)
->>>> These should be injected, not imported inside these View modules

# My Models also currently depends on checker, another model and the database adapters

->>>> I guess they should be injected too

# My Controllers is where I will have to also make init methods for injecting dependencies

# Or maybe I inject them on instantation

# form, modal, table and toolbar all have multiple dependencies

###### Right now, the error happens in form-controller and table-controller due to circular dependency

# form controller imports table controller and table controller imports form controller

# toolbar controller is also another error waiting to be discovered
