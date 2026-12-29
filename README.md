## Finally fixed the circular dependency issue

# What I learned:

1. Since I was using one instance for almost every module (factory functions),
2. I had to use a method that acts as a wrapper that takes in the dependency
3. That each factories depend.
4. Now, instead of imports inside every modules, they are in one place which is in main.js
5. Right now, I have redundancy because every modules uses the same logic
6. Where I make an init and checkIsInitialized methods that does the same thing:
7. The init takes in params that represents the dependency objects or variables
8. init checks if init method is not yet invoked to ensure there is only one invocation of init
9. init then checks the passed params (right now, the check is basic)
10. init then assigns the internal variables/states that are originally initialized with null values
11. After reassigning, it mutates the internal flag isInitialized to true
12. Then it logs on success so I can check if it worked

Will probably refactor them into one utility or helper where I can just pass in the dependencies. But for now, I will stick with what I have!
