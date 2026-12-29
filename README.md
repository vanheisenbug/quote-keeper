## I did some research and watched a fiew confusing tutorials but AI gave me an idea

## It appears that I have already been doing the same pattern between my Controller and View

## Particularly, bindHandler invocation in controller which initializes the view's internal eventHandler state

## And view triggers whatever callback methods were passed from the Controller

## The tutorials I watched were kinda confusing and were advising to use leaf files

## They were old videos so probably the AI recommendation is what real world dev uses now

## Solution:

# Instead of actually creating another module or a leaf module,

# I'll just utilize my main.js as the entry point

# Since it was its job anyway

# I'll make init methods in my controllers to init them and give them their dependencies

# So this is why back then I saw init method calls in main when I viewed frontend master's source code

# Now I finally kinda understand the purpose of init. I have been using them incorrectly at some point
