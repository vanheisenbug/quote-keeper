## Looks like I was making a mistake

# Now I learned what "code smell" means

# When I was doing the part in table controller where I inject the formController's return value

# of buildForm method that is basically a view method

# The tableController's method to handle edit is the one supposedly doing the edit

# I ended up stopping there and handing the edit behaviour to the formController

# I didn't realize at that point that it was wrong, but I had a feeling something was off

# I had been feeling the same on every other mistakes I made in the past which lead me to quit

# and start over. Now I am feeling the same

# But I previously overcame one bigger obstacle a while back regarding the circular dependency

# It felt easy to solve since I already unknowingly did a pattern that would actually solve such problem

# Now, I have to refactor my controllers again to ensure I follow separation of concern

# formController isn't supposed to the be one doing the edit in my app

# It's supposed to let a user make inputs, then it should validate, normalize and gather those inputs

# Finally, whoever calls it shall receive whatever was in the form after it was used

# This is why I felt like my form validation part was messy

# I will not rewrite this whole thing again. I'll refactor this just like what I did with the first

# scary bug I had encountered

# I promise, I will finish this app

#### And I am talking to you -> Self!!!

# I don't remember anymore when exactly did I start learning JS

# I think it was back in 2024, heck, it was likely even earlier than 2023

# Now it's 12/31/2026

# I have one day left to end 2026

# I promise 2027 will have at least a tiny positive change in my life

# I don't care if most pro devs are now switching careers and or other people keep saying it's over for coding

# All I need to do is to be able to ship something that works

# Then I'll focus on automation using AI and lowcode-no-code tools

# I'll continue learning programming regardless whether I land a job or not

# I've wasted so much time starting again and again without finishing

# I want to actually grow this time

# I will grow!
